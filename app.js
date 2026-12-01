(()=>{var zM=Object.create;var J0=Object.defineProperty;var FM=Object.getOwnPropertyDescriptor;var HM=Object.getOwnPropertyNames;var VM=Object.getPrototypeOf,kM=Object.prototype.hasOwnProperty;var Ms=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var GM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of HM(t))!kM.call(e,s)&&s!==n&&J0(e,s,{get:()=>t[s],enumerable:!(i=FM(t,s))||i.enumerable});return e};var Q0=(e,t,n)=>(n=e!=null?zM(VM(e)):{},GM(t||!e||!e.__esModule?J0(n,"default",{value:e,enumerable:!0}):n,e));var cg=Ms(jt=>{"use strict";var qf=Symbol.for("react.transitional.element"),XM=Symbol.for("react.portal"),WM=Symbol.for("react.fragment"),qM=Symbol.for("react.strict_mode"),YM=Symbol.for("react.profiler"),ZM=Symbol.for("react.consumer"),KM=Symbol.for("react.context"),JM=Symbol.for("react.forward_ref"),QM=Symbol.for("react.suspense"),jM=Symbol.for("react.memo"),ig=Symbol.for("react.lazy"),j0=Symbol.iterator;function $M(e){return e===null||typeof e!="object"?null:(e=j0&&e[j0]||e["@@iterator"],typeof e=="function"?e:null)}var sg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ag=Object.assign,rg={};function ir(e,t,n){this.props=e,this.context=t,this.refs=rg,this.updater=n||sg}ir.prototype.isReactComponent={};ir.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ir.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function og(){}og.prototype=ir.prototype;function Yf(e,t,n){this.props=e,this.context=t,this.refs=rg,this.updater=n||sg}var Zf=Yf.prototype=new og;Zf.constructor=Yf;ag(Zf,ir.prototype);Zf.isPureReactComponent=!0;var $0=Array.isArray,Oe={H:null,A:null,T:null,S:null,V:null},lg=Object.prototype.hasOwnProperty;function Kf(e,t,n,i,s,a){return n=a.ref,{$$typeof:qf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function tS(e,t){return Kf(e.type,t,void 0,void 0,void 0,e.props)}function Jf(e){return typeof e=="object"&&e!==null&&e.$$typeof===qf}function eS(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var tg=/\/+/g;function Wf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?eS(""+e.key):t.toString(36)}function eg(){}function nS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(eg,eg):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function nr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case qf:case XM:r=!0;break;case ig:return r=e._init,nr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Wf(e,0):i,$0(s)?(n="",r!=null&&(n=r.replace(tg,"$&/")+"/"),nr(s,t,n,"",function(c){return c})):s!=null&&(Jf(s)&&(s=tS(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(tg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if($0(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Wf(i,l),r+=nr(i,t,n,a,s);else if(l=$M(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Wf(i,l++),r+=nr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return nr(nS(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Sc(e,t,n){if(e==null)return e;var i=[],s=0;return nr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function iS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ng=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function sS(){}jt.Children={map:Sc,forEach:function(e,t,n){Sc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Sc(e,function(){t++}),t},toArray:function(e){return Sc(e,function(t){return t})||[]},only:function(e){if(!Jf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};jt.Component=ir;jt.Fragment=WM;jt.Profiler=YM;jt.PureComponent=Yf;jt.StrictMode=qM;jt.Suspense=QM;jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};jt.cache=function(e){return function(){return e.apply(null,arguments)}};jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=ag({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!lg.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Kf(e.type,s,void 0,void 0,a,i)};jt.createContext=function(e){return e={$$typeof:KM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:ZM,_context:e},e};jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)lg.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Kf(e,a,void 0,void 0,null,s)};jt.createRef=function(){return{current:null}};jt.forwardRef=function(e){return{$$typeof:JM,render:e}};jt.isValidElement=Jf;jt.lazy=function(e){return{$$typeof:ig,_payload:{_status:-1,_result:e},_init:iS}};jt.memo=function(e,t){return{$$typeof:jM,type:e,compare:t===void 0?null:t}};jt.startTransition=function(e){var t=Oe.T,n={};Oe.T=n;try{var i=e(),s=Oe.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(sS,ng)}catch(a){ng(a)}finally{Oe.T=t}};jt.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};jt.use=function(e){return Oe.H.use(e)};jt.useActionState=function(e,t,n){return Oe.H.useActionState(e,t,n)};jt.useCallback=function(e,t){return Oe.H.useCallback(e,t)};jt.useContext=function(e){return Oe.H.useContext(e)};jt.useDebugValue=function(){};jt.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};jt.useEffect=function(e,t,n){var i=Oe.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};jt.useId=function(){return Oe.H.useId()};jt.useImperativeHandle=function(e,t,n){return Oe.H.useImperativeHandle(e,t,n)};jt.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};jt.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};jt.useMemo=function(e,t){return Oe.H.useMemo(e,t)};jt.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};jt.useReducer=function(e,t,n){return Oe.H.useReducer(e,t,n)};jt.useRef=function(e){return Oe.H.useRef(e)};jt.useState=function(e){return Oe.H.useState(e)};jt.useSyncExternalStore=function(e,t,n){return Oe.H.useSyncExternalStore(e,t,n)};jt.useTransition=function(){return Oe.H.useTransition()};jt.version="19.1.1"});var bc=Ms((gR,ug)=>{"use strict";ug.exports=cg()});var xg=Ms(Pe=>{"use strict";function td(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Ec(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Di(e){return e.length===0?null:e[0]}function Ac(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Ec(o,n))l<s&&0>Ec(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Ec(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Ec(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Pe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hg=performance,Pe.unstable_now=function(){return hg.now()}):(Qf=Date,fg=Qf.now(),Pe.unstable_now=function(){return Qf.now()-fg});var hg,Qf,fg,Wi=[],Ss=[],aS=1,ti=null,mn=3,ed=!1,Oo=!1,Po=!1,nd=!1,mg=typeof setTimeout=="function"?setTimeout:null,gg=typeof clearTimeout=="function"?clearTimeout:null,dg=typeof setImmediate<"u"?setImmediate:null;function Tc(e){for(var t=Di(Ss);t!==null;){if(t.callback===null)Ac(Ss);else if(t.startTime<=e)Ac(Ss),t.sortIndex=t.expirationTime,td(Wi,t);else break;t=Di(Ss)}}function id(e){if(Po=!1,Tc(e),!Oo)if(Di(Wi)!==null)Oo=!0,ar||(ar=!0,sr());else{var t=Di(Ss);t!==null&&sd(id,t.startTime-e)}}var ar=!1,Bo=-1,vg=5,yg=-1;function _g(){return nd?!0:!(Pe.unstable_now()-yg<vg)}function jf(){if(nd=!1,ar){var e=Pe.unstable_now();yg=e;var t=!0;try{t:{Oo=!1,Po&&(Po=!1,gg(Bo),Bo=-1),ed=!0;var n=mn;try{e:{for(Tc(e),ti=Di(Wi);ti!==null&&!(ti.expirationTime>e&&_g());){var i=ti.callback;if(typeof i=="function"){ti.callback=null,mn=ti.priorityLevel;var s=i(ti.expirationTime<=e);if(e=Pe.unstable_now(),typeof s=="function"){ti.callback=s,Tc(e),t=!0;break e}ti===Di(Wi)&&Ac(Wi),Tc(e)}else Ac(Wi);ti=Di(Wi)}if(ti!==null)t=!0;else{var a=Di(Ss);a!==null&&sd(id,a.startTime-e),t=!1}}break t}finally{ti=null,mn=n,ed=!1}t=void 0}}finally{t?sr():ar=!1}}}var sr;typeof dg=="function"?sr=function(){dg(jf)}:typeof MessageChannel<"u"?($f=new MessageChannel,pg=$f.port2,$f.port1.onmessage=jf,sr=function(){pg.postMessage(null)}):sr=function(){mg(jf,0)};var $f,pg;function sd(e,t){Bo=mg(function(){e(Pe.unstable_now())},t)}Pe.unstable_IdlePriority=5;Pe.unstable_ImmediatePriority=1;Pe.unstable_LowPriority=4;Pe.unstable_NormalPriority=3;Pe.unstable_Profiling=null;Pe.unstable_UserBlockingPriority=2;Pe.unstable_cancelCallback=function(e){e.callback=null};Pe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vg=0<e?Math.floor(1e3/e):5};Pe.unstable_getCurrentPriorityLevel=function(){return mn};Pe.unstable_next=function(e){switch(mn){case 1:case 2:case 3:var t=3;break;default:t=mn}var n=mn;mn=t;try{return e()}finally{mn=n}};Pe.unstable_requestPaint=function(){nd=!0};Pe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=mn;mn=e;try{return t()}finally{mn=n}};Pe.unstable_scheduleCallback=function(e,t,n){var i=Pe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:aS++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,td(Ss,e),Di(Wi)===null&&e===Di(Ss)&&(Po?(gg(Bo),Bo=-1):Po=!0,sd(id,n-i))):(e.sortIndex=s,td(Wi,e),Oo||ed||(Oo=!0,ar||(ar=!0,sr()))),e};Pe.unstable_shouldYield=_g;Pe.unstable_wrapCallback=function(e){var t=mn;return function(){var n=mn;mn=t;try{return e.apply(this,arguments)}finally{mn=n}}}});var Sg=Ms((yR,Mg)=>{"use strict";Mg.exports=xg()});var Eg=Ms(Tn=>{"use strict";var rS=bc();function bg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function bs(){}var En={d:{f:bs,r:function(){throw Error(bg(522))},D:bs,C:bs,L:bs,m:bs,X:bs,S:bs,M:bs},p:0,findDOMNode:null},oS=Symbol.for("react.portal");function lS(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oS,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var zo=rS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function wc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=En;Tn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(bg(299));return lS(e,t,null,n)};Tn.flushSync=function(e){var t=zo.T,n=En.p;try{if(zo.T=null,En.p=2,e)return e()}finally{zo.T=t,En.p=n,En.d.f()}};Tn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,En.d.C(e,t))};Tn.prefetchDNS=function(e){typeof e=="string"&&En.d.D(e)};Tn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=wc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?En.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&En.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Tn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=wc(t.as,t.crossOrigin);En.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&En.d.M(e)};Tn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=wc(n,t.crossOrigin);En.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Tn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=wc(t.as,t.crossOrigin);En.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else En.d.m(e)};Tn.requestFormReset=function(e){En.d.r(e)};Tn.unstable_batchedUpdates=function(e,t){return e(t)};Tn.useFormState=function(e,t,n){return zo.H.useFormState(e,t,n)};Tn.useFormStatus=function(){return zo.H.useHostTransitionStatus()};Tn.version="19.1.1"});var wg=Ms((xR,Ag)=>{"use strict";function Tg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tg)}catch(e){console.error(e)}}Tg(),Ag.exports=Eg()});var Rx=Ms(Ku=>{"use strict";var nn=Sg(),Kv=bc(),cS=wg();function ot(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Jv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Tl(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Qv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Cg(e){if(Tl(e)!==e)throw Error(ot(188))}function uS(e){var t=e.alternate;if(!t){if(t=Tl(e),t===null)throw Error(ot(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Cg(s),e;if(a===i)return Cg(s),t;a=a.sibling}throw Error(ot(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(ot(189))}}if(n.alternate!==i)throw Error(ot(190))}if(n.tag!==3)throw Error(ot(188));return n.stateNode.current===n?e:t}function jv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=jv(e),t!==null)return t;e=e.sibling}return null}var Le=Object.assign,hS=Symbol.for("react.element"),Cc=Symbol.for("react.transitional.element"),Yo=Symbol.for("react.portal"),fr=Symbol.for("react.fragment"),$v=Symbol.for("react.strict_mode"),Pd=Symbol.for("react.profiler"),fS=Symbol.for("react.provider"),ty=Symbol.for("react.consumer"),Ji=Symbol.for("react.context"),Up=Symbol.for("react.forward_ref"),Bd=Symbol.for("react.suspense"),zd=Symbol.for("react.suspense_list"),Lp=Symbol.for("react.memo"),As=Symbol.for("react.lazy");Symbol.for("react.scope");var Fd=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var dS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Rg=Symbol.iterator;function Fo(e){return e===null||typeof e!="object"?null:(e=Rg&&e[Rg]||e["@@iterator"],typeof e=="function"?e:null)}var pS=Symbol.for("react.client.reference");function Hd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fr:return"Fragment";case Pd:return"Profiler";case $v:return"StrictMode";case Bd:return"Suspense";case zd:return"SuspenseList";case Fd:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Yo:return"Portal";case Ji:return(e.displayName||"Context")+".Provider";case ty:return(e._context.displayName||"Context")+".Consumer";case Up:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Lp:return t=e.displayName||null,t!==null?t:Hd(e.type)||"Memo";case As:t=e._payload,e=e._init;try{return Hd(e(t))}catch{}}return null}var Zo=Array.isArray,qt=Kv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=cS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ga={pending:!1,data:null,method:null,action:null},Vd=[],dr=-1;function Bi(e){return{current:e}}function cn(e){0>dr||(e.current=Vd[dr],Vd[dr]=null,dr--)}function ze(e,t){dr++,Vd[dr]=e.current,e.current=t}var Ii=Bi(null),hl=Bi(null),Ps=Bi(null),su=Bi(null);function au(e,t){switch(ze(Ps,t),ze(hl,e),ze(Ii,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ov(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ov(t),e=vx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}cn(Ii),ze(Ii,e)}function Lr(){cn(Ii),cn(hl),cn(Ps)}function kd(e){e.memoizedState!==null&&ze(su,e);var t=Ii.current,n=vx(t,e.type);t!==n&&(ze(hl,e),ze(Ii,n))}function ru(e){hl.current===e&&(cn(Ii),cn(hl)),su.current===e&&(cn(su),Ml._currentValue=ga)}var Gd=Object.prototype.hasOwnProperty,Np=nn.unstable_scheduleCallback,ad=nn.unstable_cancelCallback,mS=nn.unstable_shouldYield,gS=nn.unstable_requestPaint,Oi=nn.unstable_now,vS=nn.unstable_getCurrentPriorityLevel,ey=nn.unstable_ImmediatePriority,ny=nn.unstable_UserBlockingPriority,ou=nn.unstable_NormalPriority,yS=nn.unstable_LowPriority,iy=nn.unstable_IdlePriority,_S=nn.log,xS=nn.unstable_setDisableYieldValue,Al=null,Xn=null;function Ls(e){if(typeof _S=="function"&&xS(e),Xn&&typeof Xn.setStrictMode=="function")try{Xn.setStrictMode(Al,e)}catch{}}var Wn=Math.clz32?Math.clz32:bS,MS=Math.log,SS=Math.LN2;function bS(e){return e>>>=0,e===0?32:31-(MS(e)/SS|0)|0}var Rc=256,Dc=4194304;function da(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Iu(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=da(i):(r&=o,r!==0?s=da(r):n||(n=o&~e,n!==0&&(s=da(n))))):(o=i&~a,o!==0?s=da(o):r!==0?s=da(r):n||(n=i&~e,n!==0&&(s=da(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ES(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sy(){var e=Rc;return Rc<<=1,(Rc&4194048)===0&&(Rc=256),e}function ay(){var e=Dc;return Dc<<=1,(Dc&62914560)===0&&(Dc=4194304),e}function rd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function TS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-Wn(n),d=1<<f;o[f]=0,l[f]=-1;var h=c[f];if(h!==null)for(c[f]=null,f=0;f<h.length;f++){var p=h[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&ry(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function ry(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Wn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function oy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Wn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Ip(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Op(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ly(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:wx(e.type))}function AS(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Ys=Math.random().toString(36).slice(2),gn="__reactFiber$"+Ys,In="__reactProps$"+Ys,Gr="__reactContainer$"+Ys,Xd="__reactEvents$"+Ys,wS="__reactListeners$"+Ys,CS="__reactHandles$"+Ys,Dg="__reactResources$"+Ys,Rl="__reactMarker$"+Ys;function Pp(e){delete e[gn],delete e[In],delete e[Xd],delete e[wS],delete e[CS]}function pr(e){var t=e[gn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Gr]||n[gn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=zv(e);e!==null;){if(n=e[gn])return n;e=zv(e)}return t}e=n,n=e.parentNode}return null}function Xr(e){if(e=e[gn]||e[Gr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Ko(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(ot(33))}function Er(e){var t=e[Dg];return t||(t=e[Dg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function on(e){e[Rl]=!0}var cy=new Set,uy={};function wa(e,t){Nr(e,t),Nr(e+"Capture",t)}function Nr(e,t){for(uy[e]=t,e=0;e<t.length;e++)cy.add(t[e])}var RS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ug={},Lg={};function DS(e){return Gd.call(Lg,e)?!0:Gd.call(Ug,e)?!1:RS.test(e)?Lg[e]=!0:(Ug[e]=!0,!1)}function Wc(e,t,n){if(DS(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Uc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function qi(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var od,Ng;function cr(e){if(od===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);od=t&&t[1]||"",Ng=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+od+e+Ng}var ld=!1;function cd(e,t){if(!e||ld)return"";ld=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var h=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){h=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){h=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&h&&typeof p.stack=="string")return[p.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{ld=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?cr(n):""}function US(e){switch(e.tag){case 26:case 27:case 5:return cr(e.type);case 16:return cr("Lazy");case 13:return cr("Suspense");case 19:return cr("SuspenseList");case 0:case 15:return cd(e.type,!1);case 11:return cd(e.type.render,!1);case 1:return cd(e.type,!0);case 31:return cr("Activity");default:return""}}function Ig(e){try{var t="";do t+=US(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function hy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LS(e){var t=hy(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function lu(e){e._valueTracker||(e._valueTracker=LS(e))}function fy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=hy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function cu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var NS=/[\n"\\]/g;function ai(e){return e.replace(NS,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Wd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?qd(e,r,ni(t)):n!=null?qd(e,r,ni(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ni(o):e.removeAttribute("name")}function dy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+ni(n):"",t=t!=null?""+ni(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function qd(e,t,n){t==="number"&&cu(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Tr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ni(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function py(e,t,n){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ni(n):""}function my(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(ot(92));if(Zo(i)){if(1<i.length)throw Error(ot(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ni(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var IS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Og(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||IS.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function gy(e,t,n){if(t!=null&&typeof t!="object")throw Error(ot(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&Og(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&Og(e,a,t[a])}function Bp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var OS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qc(e){return PS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Yd=null;function zp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mr=null,Ar=null;function Pg(e){var t=Xr(e);if(t&&(e=t.stateNode)){var n=e[In]||null;t:switch(e=t.stateNode,t.type){case"input":if(Wd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ai(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[In]||null;if(!s)throw Error(ot(90));Wd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&fy(i)}break t;case"textarea":py(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Tr(e,!!n.multiple,t,!1)}}}var ud=!1;function vy(e,t,n){if(ud)return e(t,n);ud=!0;try{var i=e(t);return i}finally{if(ud=!1,(mr!==null||Ar!==null)&&(Xu(),mr&&(t=mr,e=Ar,Ar=mr=null,Pg(t),e)))for(t=0;t<e.length;t++)Pg(e[t])}}function fl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[In]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(ot(231,t,typeof n));return n}var is=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zd=!1;if(is)try{rr={},Object.defineProperty(rr,"passive",{get:function(){Zd=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{Zd=!1}var rr,Ns=null,Fp=null,Yc=null;function yy(){if(Yc)return Yc;var e,t=Fp,n=t.length,i,s="value"in Ns?Ns.value:Ns.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Yc=s.slice(e,1<i?1-i:void 0)}function Zc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Lc(){return!0}function Bg(){return!1}function On(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Lc:Bg,this.isPropagationStopped=Bg,this}return Le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Lc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Lc)},persist:function(){},isPersistent:Lc}),t}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ou=On(Ca),Dl=Le({},Ca,{view:0,detail:0}),BS=On(Dl),hd,fd,Ho,Pu=Le({},Dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ho&&(Ho&&e.type==="mousemove"?(hd=e.screenX-Ho.screenX,fd=e.screenY-Ho.screenY):fd=hd=0,Ho=e),hd)},movementY:function(e){return"movementY"in e?e.movementY:fd}}),zg=On(Pu),zS=Le({},Pu,{dataTransfer:0}),FS=On(zS),HS=Le({},Dl,{relatedTarget:0}),dd=On(HS),VS=Le({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),kS=On(VS),GS=Le({},Ca,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XS=On(GS),WS=Le({},Ca,{data:0}),Fg=On(WS),qS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function KS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ZS[e])?!!t[e]:!1}function Hp(){return KS}var JS=Le({},Dl,{key:function(e){if(e.key){var t=qS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Zc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?YS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hp,charCode:function(e){return e.type==="keypress"?Zc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),QS=On(JS),jS=Le({},Pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hg=On(jS),$S=Le({},Dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hp}),tb=On($S),eb=Le({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),nb=On(eb),ib=Le({},Pu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sb=On(ib),ab=Le({},Ca,{newState:0,oldState:0}),rb=On(ab),ob=[9,13,27,32],Vp=is&&"CompositionEvent"in window,Qo=null;is&&"documentMode"in document&&(Qo=document.documentMode);var lb=is&&"TextEvent"in window&&!Qo,_y=is&&(!Vp||Qo&&8<Qo&&11>=Qo),Vg=" ",kg=!1;function xy(e,t){switch(e){case"keyup":return ob.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function My(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function cb(e,t){switch(e){case"compositionend":return My(t);case"keypress":return t.which!==32?null:(kg=!0,Vg);case"textInput":return e=t.data,e===Vg&&kg?null:e;default:return null}}function ub(e,t){if(gr)return e==="compositionend"||!Vp&&xy(e,t)?(e=yy(),Yc=Fp=Ns=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _y&&t.locale!=="ko"?null:t.data;default:return null}}var hb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hb[e.type]:t==="textarea"}function Sy(e,t,n,i){mr?Ar?Ar.push(i):Ar=[i]:mr=i,t=wu(t,"onChange"),0<t.length&&(n=new Ou("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var jo=null,dl=null;function fb(e){px(e,0)}function Bu(e){var t=Ko(e);if(fy(t))return e}function Xg(e,t){if(e==="change")return t}var by=!1;is&&(is?(Ic="oninput"in document,Ic||(pd=document.createElement("div"),pd.setAttribute("oninput","return;"),Ic=typeof pd.oninput=="function"),Nc=Ic):Nc=!1,by=Nc&&(!document.documentMode||9<document.documentMode));var Nc,Ic,pd;function Wg(){jo&&(jo.detachEvent("onpropertychange",Ey),dl=jo=null)}function Ey(e){if(e.propertyName==="value"&&Bu(dl)){var t=[];Sy(t,dl,e,zp(e)),vy(fb,t)}}function db(e,t,n){e==="focusin"?(Wg(),jo=t,dl=n,jo.attachEvent("onpropertychange",Ey)):e==="focusout"&&Wg()}function pb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bu(dl)}function mb(e,t){if(e==="click")return Bu(t)}function gb(e,t){if(e==="input"||e==="change")return Bu(t)}function vb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zn=typeof Object.is=="function"?Object.is:vb;function pl(e,t){if(Zn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Gd.call(t,s)||!Zn(e[s],t[s]))return!1}return!0}function qg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yg(e,t){var n=qg(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=qg(n)}}function Ty(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ty(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ay(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=cu(e.document)}return t}function kp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var yb=is&&"documentMode"in document&&11>=document.documentMode,vr=null,Kd=null,$o=null,Jd=!1;function Zg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jd||vr==null||vr!==cu(i)||(i=vr,"selectionStart"in i&&kp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$o&&pl($o,i)||($o=i,i=wu(Kd,"onSelect"),0<i.length&&(t=new Ou("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=vr)))}function fa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},md={},wy={};is&&(wy=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Ra(e){if(md[e])return md[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wy)return md[e]=t[n];return e}var Cy=Ra("animationend"),Ry=Ra("animationiteration"),Dy=Ra("animationstart"),_b=Ra("transitionrun"),xb=Ra("transitionstart"),Mb=Ra("transitioncancel"),Uy=Ra("transitionend"),Ly=new Map,Qd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qd.push("scrollEnd");function xi(e,t){Ly.set(e,t),wa(t,[e])}var Kg=new WeakMap;function ri(e,t){if(typeof e=="object"&&e!==null){var n=Kg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ig(t)},Kg.set(e,t),t)}return{value:e,source:t,stack:Ig(t)}}var ei=[],_r=0,Gp=0;function zu(){for(var e=_r,t=Gp=_r=0;t<e;){var n=ei[t];ei[t++]=null;var i=ei[t];ei[t++]=null;var s=ei[t];ei[t++]=null;var a=ei[t];if(ei[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Ny(n,s,a)}}function Fu(e,t,n,i){ei[_r++]=e,ei[_r++]=t,ei[_r++]=n,ei[_r++]=i,Gp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Xp(e,t,n,i){return Fu(e,t,n,i),uu(e)}function Wr(e,t){return Fu(e,null,null,t),uu(e)}function Ny(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Wn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function uu(e){if(50<cl)throw cl=0,yp=null,Error(ot(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xr={};function Sb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(e,t,n,i){return new Sb(e,t,n,i)}function Wp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function es(e,t){var n=e.alternate;return n===null?(n=Gn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Iy(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Kc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Wp(e)&&(r=1);else if(typeof e=="string")r=SE(e,n,Ii.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Fd:return e=Gn(31,n,t,s),e.elementType=Fd,e.lanes=a,e;case fr:return va(n.children,s,a,t);case $v:r=8,s|=24;break;case Pd:return e=Gn(12,n,t,s|2),e.elementType=Pd,e.lanes=a,e;case Bd:return e=Gn(13,n,t,s),e.elementType=Bd,e.lanes=a,e;case zd:return e=Gn(19,n,t,s),e.elementType=zd,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fS:case Ji:r=10;break t;case ty:r=9;break t;case Up:r=11;break t;case Lp:r=14;break t;case As:r=16,i=null;break t}r=29,n=Error(ot(130,e===null?"null":typeof e,"")),i=null}return t=Gn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function va(e,t,n,i){return e=Gn(7,e,i,t),e.lanes=n,e}function gd(e,t,n){return e=Gn(6,e,null,t),e.lanes=n,e}function vd(e,t,n){return t=Gn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Mr=[],Sr=0,hu=null,fu=0,ii=[],si=0,ya=null,Qi=1,ji="";function pa(e,t){Mr[Sr++]=fu,Mr[Sr++]=hu,hu=e,fu=t}function Oy(e,t,n){ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,ya=e;var i=Qi;e=ji;var s=32-Wn(i)-1;i&=~(1<<s),n+=1;var a=32-Wn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Qi=1<<32-Wn(t)+s|n<<s|i,ji=a+e}else Qi=1<<a|n<<s|i,ji=e}function qp(e){e.return!==null&&(pa(e,1),Oy(e,1,0))}function Yp(e){for(;e===hu;)hu=Mr[--Sr],Mr[Sr]=null,fu=Mr[--Sr],Mr[Sr]=null;for(;e===ya;)ya=ii[--si],ii[si]=null,ji=ii[--si],ii[si]=null,Qi=ii[--si],ii[si]=null}var An=null,Xe=null,ge=!1,_a=null,Li=!1,jd=Error(ot(519));function ba(e){var t=Error(ot(418,""));throw ml(ri(t,e)),jd}function Jg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[gn]=e,t[In]=i,n){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(n=0;n<yl.length;n++)ie(yl[n],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),dy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),lu(t);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),my(t,i.value,i.defaultValue,i.children),lu(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||gx(t.textContent,n)?(i.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),i.onScroll!=null&&ie("scroll",t),i.onScrollEnd!=null&&ie("scrollend",t),i.onClick!=null&&(t.onclick=Yu),t=!0):t=!1,t||ba(e)}function Qg(e){for(An=e.return;An;)switch(An.tag){case 5:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:An=An.return}}function Vo(e){if(e!==An)return!1;if(!ge)return Qg(e),ge=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Ep(e.type,e.memoizedProps)),n=!n),n&&Xe&&ba(e),Qg(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Xe=_i(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Xe=null}}else t===27?(t=Xe,Zs(e.type)?(e=wp,wp=null,Xe=e):Xe=t):Xe=An?_i(e.stateNode.nextSibling):null;return!0}function Ul(){Xe=An=null,ge=!1}function jg(){var e=_a;return e!==null&&(Nn===null?Nn=e:Nn.push.apply(Nn,e),_a=null),e}function ml(e){_a===null?_a=[e]:_a.push(e)}var $d=Bi(null),Da=null,$i=null;function Cs(e,t,n){ze($d,t._currentValue),t._currentValue=n}function ns(e){e._currentValue=$d.current,cn($d)}function tp(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function ep(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),tp(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(ot(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),tp(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Ll(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(ot(387));if(r=r.memoizedProps,r!==null){var o=s.type;Zn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===su.current){if(r=s.alternate,r===null)throw Error(ot(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ml):e=[Ml])}s=s.return}e!==null&&ep(t,e,n,i),t.flags|=262144}function du(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ea(e){Da=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return Py(Da,e)}function Oc(e,t){return Da===null&&Ea(e),Py(e,t)}function Py(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(ot(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var bb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Eb=nn.unstable_scheduleCallback,Tb=nn.unstable_NormalPriority,tn={$$typeof:Ji,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zp(){return{controller:new bb,data:new Map,refCount:0}}function Nl(e){e.refCount--,e.refCount===0&&Eb(Tb,function(){e.controller.abort()})}var tl=null,np=0,Or=0,wr=null;function Ab(e,t){if(tl===null){var n=tl=[];np=0,Or=vm(),wr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return np++,t.then($g,$g),t}function $g(){if(--np===0&&tl!==null){wr!==null&&(wr.status="fulfilled");var e=tl;tl=null,Or=0,wr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function wb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var tv=qt.S;qt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Ab(e,t),tv!==null&&tv(e,t)};var xa=Bi(null);function Kp(){var e=xa.current;return e!==null?e:Ue.pooledCache}function Jc(e,t){t===null?ze(xa,xa.current):ze(xa,t.pool)}function By(){var e=Kp();return e===null?null:{parent:tn._currentValue,pool:e}}var Il=Error(ot(460)),zy=Error(ot(474)),Hu=Error(ot(542)),ip={then:function(){}};function ev(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Pc(){}function Fy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Pc,Pc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iv(e),e;default:if(typeof t.status=="string")t.then(Pc,Pc);else{if(e=Ue,e!==null&&100<e.shellSuspendCounter)throw Error(ot(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iv(e),e}throw el=t,Il}}var el=null;function nv(){if(el===null)throw Error(ot(459));var e=el;return el=null,e}function iv(e){if(e===Il||e===Hu)throw Error(ot(483))}var ws=!1;function Jp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Bs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function zs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Me&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=uu(e),Ny(e,null,n),t}return Fu(e,i,t,n),uu(e)}function nl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,oy(e,n)}}function yd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ap=!1;function il(){if(ap){var e=wr;if(e!==null)throw e}}function sl(e,t,n,i){ap=!1;var s=e.updateQueue;ws=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?(ue&h)===h:(i&h)===h){h!==0&&h===Or&&(ap=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,b=o;h=t;var m=n;switch(b.tag){case 1:if(g=b.payload,typeof g=="function"){d=g.call(m,d,h);break t}d=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=b.payload,h=typeof g=="function"?g.call(m,d,h):g,h==null)break t;d=Le({},d,h);break t;case 2:ws=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),qs|=r,e.lanes=r,e.memoizedState=d}}function Hy(e,t){if(typeof e!="function")throw Error(ot(191,e));e.call(t)}function Vy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Hy(n[e],t)}var Pr=Bi(null),pu=Bi(0);function sv(e,t){e=rs,ze(pu,e),ze(Pr,t),rs=e|t.baseLanes}function rp(){ze(pu,rs),ze(Pr,Pr.current)}function Qp(){rs=pu.current,cn(Pr),cn(pu)}var Xs=0,te=null,Te=null,Je=null,mu=!1,Cr=!1,Ta=!1,gu=0,gl=0,Rr=null,Cb=0;function qe(){throw Error(ot(321))}function jp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zn(e[n],t[n]))return!1;return!0}function $p(e,t,n,i,s,a){return Xs=a,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qt.H=e===null||e.memoizedState===null?y_:__,Ta=!1,a=n(i,s),Ta=!1,Cr&&(a=Gy(t,n,i,s)),ky(e),a}function ky(e){qt.H=vu;var t=Te!==null&&Te.next!==null;if(Xs=0,Je=Te=te=null,mu=!1,gl=0,Rr=null,t)throw Error(ot(300));e===null||ln||(e=e.dependencies,e!==null&&du(e)&&(ln=!0))}function Gy(e,t,n,i){te=e;var s=0;do{if(Cr&&(Rr=null),gl=0,Cr=!1,25<=s)throw Error(ot(301));if(s+=1,Je=Te=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}qt.H=Ob,a=t(n,i)}while(Cr);return a}function Rb(){var e=qt.H,t=e.useState()[0];return t=typeof t.then=="function"?Ol(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(te.flags|=1024),t}function tm(){var e=gu!==0;return gu=0,e}function em(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nm(e){if(mu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mu=!1}Xs=0,Je=Te=te=null,Cr=!1,gl=gu=0,Rr=null}function Un(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?te.memoizedState=Je=e:Je=Je.next=e,Je}function Qe(){if(Te===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Je===null?te.memoizedState:Je.next;if(t!==null)Je=t,Te=e;else{if(e===null)throw te.alternate===null?Error(ot(467)):Error(ot(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Je===null?te.memoizedState=Je=e:Je=Je.next=e}return Je}function im(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ol(e){var t=gl;return gl+=1,Rr===null&&(Rr=[]),e=Fy(Rr,e,t),t=te,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,qt.H=t===null||t.memoizedState===null?y_:__),e}function Vu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ol(e);if(e.$$typeof===Ji)return vn(e)}throw Error(ot(438,String(e)))}function sm(e){var t=null,n=te.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=te.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=im(),te.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=dS;return t.index++,n}function ss(e,t){return typeof t=="function"?t(e):t}function Qc(e){var t=Qe();return am(t,Te,e)}function am(e,t,n){var i=e.queue;if(i===null)throw Error(ot(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ue&d)===d:(Xs&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Or&&(f=!0);else if((Xs&h)===h){c=c.next,h===Or&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,te.lanes|=h,qs|=h;d=c.action,Ta&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else h={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,te.lanes|=d,qs|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Zn(a,e.memoizedState)&&(ln=!0,f&&(n=wr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function _d(e){var t=Qe(),n=t.queue;if(n===null)throw Error(ot(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Zn(a,t.memoizedState)||(ln=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Xy(e,t,n){var i=te,s=Qe(),a=ge;if(a){if(n===void 0)throw Error(ot(407));n=n()}else n=t();var r=!Zn((Te||s).memoizedState,n);r&&(s.memoizedState=n,ln=!0),s=s.queue;var o=Yy.bind(null,i,s,e);if(Pl(2048,8,o,[e]),s.getSnapshot!==t||r||Je!==null&&Je.memoizedState.tag&1){if(i.flags|=2048,Br(9,ku(),qy.bind(null,i,s,n,t),null),Ue===null)throw Error(ot(349));a||(Xs&124)!==0||Wy(i,t,n)}return n}function Wy(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=te.updateQueue,t===null?(t=im(),te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function qy(e,t,n,i){t.value=n,t.getSnapshot=i,Zy(t)&&Ky(e)}function Yy(e,t,n){return n(function(){Zy(t)&&Ky(e)})}function Zy(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zn(e,n)}catch{return!0}}function Ky(e){var t=Wr(e,2);t!==null&&Yn(t,e,2)}function op(e){var t=Un();if(typeof e=="function"){var n=e;if(e=n(),Ta){Ls(!0);try{n()}finally{Ls(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:e},t}function Jy(e,t,n,i){return e.baseState=n,am(e,Te,typeof i=="function"?i:ss)}function Db(e,t,n,i,s){if(Gu(e))throw Error(ot(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};qt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Qy(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Qy(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=qt.T,r={};qt.T=r;try{var o=n(s,i),l=qt.S;l!==null&&l(r,o),av(e,t,o)}catch(c){lp(e,t,c)}finally{qt.T=a}}else try{a=n(s,i),av(e,t,a)}catch(c){lp(e,t,c)}}function av(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){rv(e,t,i)},function(i){return lp(e,t,i)}):rv(e,t,n)}function rv(e,t,n){t.status="fulfilled",t.value=n,jy(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Qy(e,n)))}function lp(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,jy(t),t=t.next;while(t!==i)}e.action=null}function jy(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $y(e,t){return t}function ov(e,t){if(ge){var n=Ue.formState;if(n!==null){t:{var i=te;if(ge){if(Xe){e:{for(var s=Xe,a=Li;s.nodeType!==8;){if(!a){s=null;break e}if(s=_i(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Xe=_i(s.nextSibling),i=s.data==="F!";break t}}ba(i)}i=!1}i&&(t=n[0])}}return n=Un(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$y,lastRenderedState:t},n.queue=i,n=m_.bind(null,te,i),i.dispatch=n,i=op(!1),a=cm.bind(null,te,!1,i.queue),i=Un(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Db.bind(null,te,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function lv(e){var t=Qe();return t_(t,Te,e)}function t_(e,t,n){if(t=am(e,t,$y)[0],e=Qc(ss)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Ol(t)}catch(r){throw r===Il?Hu:r}else i=t;t=Qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(te.flags|=2048,Br(9,ku(),Ub.bind(null,s,n),null)),[i,a,e]}function Ub(e,t){e.action=t}function cv(e){var t=Qe(),n=Te;if(n!==null)return t_(t,n,e);Qe(),t=t.memoizedState,n=Qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Br(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=te.updateQueue,t===null&&(t=im(),te.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function ku(){return{destroy:void 0,resource:void 0}}function e_(){return Qe().memoizedState}function jc(e,t,n,i){var s=Un();i=i===void 0?null:i,te.flags|=e,s.memoizedState=Br(1|t,ku(),n,i)}function Pl(e,t,n,i){var s=Qe();i=i===void 0?null:i;var a=s.memoizedState.inst;Te!==null&&i!==null&&jp(i,Te.memoizedState.deps)?s.memoizedState=Br(t,a,n,i):(te.flags|=e,s.memoizedState=Br(1|t,a,n,i))}function uv(e,t){jc(8390656,8,e,t)}function n_(e,t){Pl(2048,8,e,t)}function i_(e,t){return Pl(4,2,e,t)}function s_(e,t){return Pl(4,4,e,t)}function a_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function r_(e,t,n){n=n!=null?n.concat([e]):null,Pl(4,4,a_.bind(null,t,e),n)}function rm(){}function o_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&jp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function l_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&jp(t,i[1]))return i[0];if(i=e(),Ta){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i}function om(e,t,n){return n===void 0||(Xs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=j_(),te.lanes|=e,qs|=e,n)}function c_(e,t,n,i){return Zn(n,t)?n:Pr.current!==null?(e=om(e,n,i),Zn(e,t)||(ln=!0),e):(Xs&42)===0?(ln=!0,e.memoizedState=n):(e=j_(),te.lanes|=e,qs|=e,t)}function u_(e,t,n,i,s){var a=ve.p;ve.p=a!==0&&8>a?a:8;var r=qt.T,o={};qt.T=o,cm(e,!1,t,n);try{var l=s(),c=qt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=wb(l,i);al(e,t,f,qn(e))}else al(e,t,i,qn(e))}catch(d){al(e,t,{then:function(){},status:"rejected",reason:d},qn())}finally{ve.p=a,qt.T=r}}function Lb(){}function cp(e,t,n,i){if(e.tag!==5)throw Error(ot(476));var s=h_(e).queue;u_(e,s,t,ga,n===null?Lb:function(){return f_(e),n(i)})}function h_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ga,baseState:ga,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:ga},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function f_(e){var t=h_(e).next.queue;al(e,t,{},qn())}function lm(){return vn(Ml)}function d_(){return Qe().memoizedState}function p_(){return Qe().memoizedState}function Nb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=qn();e=Bs(n);var i=zs(t,e,n);i!==null&&(Yn(i,t,n),nl(i,t,n)),t={cache:Zp()},e.payload=t;return}t=t.return}}function Ib(e,t,n){var i=qn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Gu(e)?g_(t,n):(n=Xp(e,t,n,i),n!==null&&(Yn(n,e,i),v_(n,t,i)))}function m_(e,t,n){var i=qn();al(e,t,n,i)}function al(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gu(e))g_(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Zn(o,r))return Fu(e,t,s,0),Ue===null&&zu(),!1}catch{}finally{}if(n=Xp(e,t,s,i),n!==null)return Yn(n,e,i),v_(n,t,i),!0}return!1}function cm(e,t,n,i){if(i={lane:2,revertLane:vm(),action:i,hasEagerState:!1,eagerState:null,next:null},Gu(e)){if(t)throw Error(ot(479))}else t=Xp(e,n,i,2),t!==null&&Yn(t,e,2)}function Gu(e){var t=e.alternate;return e===te||t!==null&&t===te}function g_(e,t){Cr=mu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function v_(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,oy(e,n)}}var vu={readContext:vn,use:Vu,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe},y_={readContext:vn,use:Vu,useCallback:function(e,t){return Un().memoizedState=[e,t===void 0?null:t],e},useContext:vn,useEffect:uv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,jc(4194308,4,a_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return jc(4194308,4,e,t)},useInsertionEffect:function(e,t){jc(4,2,e,t)},useMemo:function(e,t){var n=Un();t=t===void 0?null:t;var i=e();if(Ta){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Un();if(n!==void 0){var s=n(t);if(Ta){Ls(!0);try{n(t)}finally{Ls(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Ib.bind(null,te,e),[i.memoizedState,e]},useRef:function(e){var t=Un();return e={current:e},t.memoizedState=e},useState:function(e){e=op(e);var t=e.queue,n=m_.bind(null,te,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:rm,useDeferredValue:function(e,t){var n=Un();return om(n,e,t)},useTransition:function(){var e=op(!1);return e=u_.bind(null,te,e.queue,!0,!1),Un().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=te,s=Un();if(ge){if(n===void 0)throw Error(ot(407));n=n()}else{if(n=t(),Ue===null)throw Error(ot(349));(ue&124)!==0||Wy(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,uv(Yy.bind(null,i,a,e),[e]),i.flags|=2048,Br(9,ku(),qy.bind(null,i,a,n,t),null),n},useId:function(){var e=Un(),t=Ue.identifierPrefix;if(ge){var n=ji,i=Qi;n=(i&~(1<<32-Wn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=gu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=Cb++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:lm,useFormState:ov,useActionState:ov,useOptimistic:function(e){var t=Un();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cm.bind(null,te,!0,n),n.dispatch=t,[e,t]},useMemoCache:sm,useCacheRefresh:function(){return Un().memoizedState=Nb.bind(null,te)}},__={readContext:vn,use:Vu,useCallback:o_,useContext:vn,useEffect:n_,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:s_,useMemo:l_,useReducer:Qc,useRef:e_,useState:function(){return Qc(ss)},useDebugValue:rm,useDeferredValue:function(e,t){var n=Qe();return c_(n,Te.memoizedState,e,t)},useTransition:function(){var e=Qc(ss)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Ol(e),t]},useSyncExternalStore:Xy,useId:d_,useHostTransitionStatus:lm,useFormState:lv,useActionState:lv,useOptimistic:function(e,t){var n=Qe();return Jy(n,Te,e,t)},useMemoCache:sm,useCacheRefresh:p_},Ob={readContext:vn,use:Vu,useCallback:o_,useContext:vn,useEffect:n_,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:s_,useMemo:l_,useReducer:_d,useRef:e_,useState:function(){return _d(ss)},useDebugValue:rm,useDeferredValue:function(e,t){var n=Qe();return Te===null?om(n,e,t):c_(n,Te.memoizedState,e,t)},useTransition:function(){var e=_d(ss)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Ol(e),t]},useSyncExternalStore:Xy,useId:d_,useHostTransitionStatus:lm,useFormState:cv,useActionState:cv,useOptimistic:function(e,t){var n=Qe();return Te!==null?Jy(n,Te,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:sm,useCacheRefresh:p_},Dr=null,vl=0;function Bc(e){var t=vl;return vl+=1,Dr===null&&(Dr=[]),Fy(Dr,e,t)}function ko(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zc(e,t){throw t.$$typeof===hS?Error(ot(525)):(e=Object.prototype.toString.call(t),Error(ot(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hv(e){var t=e._init;return t(e._payload)}function x_(e){function t(u,v){if(e){var M=u.deletions;M===null?(u.deletions=[v],u.flags|=16):M.push(v)}}function n(u,v){if(!e)return null;for(;v!==null;)t(u,v),v=v.sibling;return null}function i(u){for(var v=new Map;u!==null;)u.key!==null?v.set(u.key,u):v.set(u.index,u),u=u.sibling;return v}function s(u,v){return u=es(u,v),u.index=0,u.sibling=null,u}function a(u,v,M){return u.index=M,e?(M=u.alternate,M!==null?(M=M.index,M<v?(u.flags|=67108866,v):M):(u.flags|=67108866,v)):(u.flags|=1048576,v)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,v,M,x){return v===null||v.tag!==6?(v=gd(M,u.mode,x),v.return=u,v):(v=s(v,M),v.return=u,v)}function l(u,v,M,x){var _=M.type;return _===fr?f(u,v,M.props.children,x,M.key):v!==null&&(v.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===As&&hv(_)===v.type)?(v=s(v,M.props),ko(v,M),v.return=u,v):(v=Kc(M.type,M.key,M.props,null,u.mode,x),ko(v,M),v.return=u,v)}function c(u,v,M,x){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=vd(M,u.mode,x),v.return=u,v):(v=s(v,M.children||[]),v.return=u,v)}function f(u,v,M,x,_){return v===null||v.tag!==7?(v=va(M,u.mode,x,_),v.return=u,v):(v=s(v,M),v.return=u,v)}function d(u,v,M){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=gd(""+v,u.mode,M),v.return=u,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Cc:return M=Kc(v.type,v.key,v.props,null,u.mode,M),ko(M,v),M.return=u,M;case Yo:return v=vd(v,u.mode,M),v.return=u,v;case As:var x=v._init;return v=x(v._payload),d(u,v,M)}if(Zo(v)||Fo(v))return v=va(v,u.mode,M,null),v.return=u,v;if(typeof v.then=="function")return d(u,Bc(v),M);if(v.$$typeof===Ji)return d(u,Oc(u,v),M);zc(u,v)}return null}function h(u,v,M,x){var _=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return _!==null?null:o(u,v,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Cc:return M.key===_?l(u,v,M,x):null;case Yo:return M.key===_?c(u,v,M,x):null;case As:return _=M._init,M=_(M._payload),h(u,v,M,x)}if(Zo(M)||Fo(M))return _!==null?null:f(u,v,M,x,null);if(typeof M.then=="function")return h(u,v,Bc(M),x);if(M.$$typeof===Ji)return h(u,v,Oc(u,M),x);zc(u,M)}return null}function p(u,v,M,x,_){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return u=u.get(M)||null,o(v,u,""+x,_);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Cc:return u=u.get(x.key===null?M:x.key)||null,l(v,u,x,_);case Yo:return u=u.get(x.key===null?M:x.key)||null,c(v,u,x,_);case As:var E=x._init;return x=E(x._payload),p(u,v,M,x,_)}if(Zo(x)||Fo(x))return u=u.get(M)||null,f(v,u,x,_,null);if(typeof x.then=="function")return p(u,v,M,Bc(x),_);if(x.$$typeof===Ji)return p(u,v,M,Oc(v,x),_);zc(v,x)}return null}function g(u,v,M,x){for(var _=null,E=null,w=v,R=v=0,T=null;w!==null&&R<M.length;R++){w.index>R?(T=w,w=null):T=w.sibling;var S=h(u,w,M[R],x);if(S===null){w===null&&(w=T);break}e&&w&&S.alternate===null&&t(u,w),v=a(S,v,R),E===null?_=S:E.sibling=S,E=S,w=T}if(R===M.length)return n(u,w),ge&&pa(u,R),_;if(w===null){for(;R<M.length;R++)w=d(u,M[R],x),w!==null&&(v=a(w,v,R),E===null?_=w:E.sibling=w,E=w);return ge&&pa(u,R),_}for(w=i(w);R<M.length;R++)T=p(w,u,R,M[R],x),T!==null&&(e&&T.alternate!==null&&w.delete(T.key===null?R:T.key),v=a(T,v,R),E===null?_=T:E.sibling=T,E=T);return e&&w.forEach(function(D){return t(u,D)}),ge&&pa(u,R),_}function b(u,v,M,x){if(M==null)throw Error(ot(151));for(var _=null,E=null,w=v,R=v=0,T=null,S=M.next();w!==null&&!S.done;R++,S=M.next()){w.index>R?(T=w,w=null):T=w.sibling;var D=h(u,w,S.value,x);if(D===null){w===null&&(w=T);break}e&&w&&D.alternate===null&&t(u,w),v=a(D,v,R),E===null?_=D:E.sibling=D,E=D,w=T}if(S.done)return n(u,w),ge&&pa(u,R),_;if(w===null){for(;!S.done;R++,S=M.next())S=d(u,S.value,x),S!==null&&(v=a(S,v,R),E===null?_=S:E.sibling=S,E=S);return ge&&pa(u,R),_}for(w=i(w);!S.done;R++,S=M.next())S=p(w,u,R,S.value,x),S!==null&&(e&&S.alternate!==null&&w.delete(S.key===null?R:S.key),v=a(S,v,R),E===null?_=S:E.sibling=S,E=S);return e&&w.forEach(function(I){return t(u,I)}),ge&&pa(u,R),_}function m(u,v,M,x){if(typeof M=="object"&&M!==null&&M.type===fr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Cc:t:{for(var _=M.key;v!==null;){if(v.key===_){if(_=M.type,_===fr){if(v.tag===7){n(u,v.sibling),x=s(v,M.props.children),x.return=u,u=x;break t}}else if(v.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===As&&hv(_)===v.type){n(u,v.sibling),x=s(v,M.props),ko(x,M),x.return=u,u=x;break t}n(u,v);break}else t(u,v);v=v.sibling}M.type===fr?(x=va(M.props.children,u.mode,x,M.key),x.return=u,u=x):(x=Kc(M.type,M.key,M.props,null,u.mode,x),ko(x,M),x.return=u,u=x)}return r(u);case Yo:t:{for(_=M.key;v!==null;){if(v.key===_)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){n(u,v.sibling),x=s(v,M.children||[]),x.return=u,u=x;break t}else{n(u,v);break}else t(u,v);v=v.sibling}x=vd(M,u.mode,x),x.return=u,u=x}return r(u);case As:return _=M._init,M=_(M._payload),m(u,v,M,x)}if(Zo(M))return g(u,v,M,x);if(Fo(M)){if(_=Fo(M),typeof _!="function")throw Error(ot(150));return M=_.call(M),b(u,v,M,x)}if(typeof M.then=="function")return m(u,v,Bc(M),x);if(M.$$typeof===Ji)return m(u,v,Oc(u,M),x);zc(u,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,v!==null&&v.tag===6?(n(u,v.sibling),x=s(v,M),x.return=u,u=x):(n(u,v),x=gd(M,u.mode,x),x.return=u,u=x),r(u)):n(u,v)}return function(u,v,M,x){try{vl=0;var _=m(u,v,M,x);return Dr=null,_}catch(w){if(w===Il||w===Hu)throw w;var E=Gn(29,w,null,u.mode);return E.lanes=x,E.return=u,E}finally{}}}var zr=x_(!0),M_=x_(!1),li=Bi(null),Pi=null;function Rs(e){var t=e.alternate;ze(en,en.current&1),ze(li,e),Pi===null&&(t===null||Pr.current!==null||t.memoizedState!==null)&&(Pi=e)}function S_(e){if(e.tag===22){if(ze(en,en.current),ze(li,e),Pi===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Pi=e)}}else Ds(e)}function Ds(){ze(en,en.current),ze(li,li.current)}function ts(e){cn(li),Pi===e&&(Pi=null),cn(en)}var en=Bi(0);function yu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||Ap(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function xd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Le({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var up={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qn(),i=Bs(n);i.tag=2,t!=null&&(i.callback=t),t=zs(e,i,n),t!==null&&(Yn(t,e,n),nl(t,e,n))}};function fv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!pl(n,i)||!pl(s,a):!0}function dv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&up.enqueueReplaceState(t,t.state,null)}function Aa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Le({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var _u=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function b_(e){_u(e)}function E_(e){console.error(e)}function T_(e){_u(e)}function xu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function pv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function hp(e,t,n){return n=Bs(n),n.tag=3,n.payload={element:null},n.callback=function(){xu(e,t)},n}function A_(e){return e=Bs(e),e.tag=3,e}function w_(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){pv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){pv(t,n,i),typeof s!="function"&&(Fs===null?Fs=new Set([this]):Fs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Pb(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ll(t,n,s,!0),n=li.current,n!==null){switch(n.tag){case 13:return Pi===null?_p():n.alternate===null&&We===0&&(We=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ip?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ud(e,i,s)),!1;case 22:return n.flags|=65536,i===ip?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ud(e,i,s)),!1}throw Error(ot(435,n.tag))}return Ud(e,i,s),_p(),!1}if(ge)return t=li.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==jd&&(e=Error(ot(422),{cause:i}),ml(ri(e,n)))):(i!==jd&&(t=Error(ot(423),{cause:i}),ml(ri(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ri(i,n),s=hp(e.stateNode,i,s),yd(e,s),We!==4&&(We=2)),!1;var a=Error(ot(520),{cause:i});if(a=ri(a,n),ll===null?ll=[a]:ll.push(a),We!==4&&(We=2),t===null)return!0;i=ri(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=hp(n.stateNode,i,e),yd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Fs===null||!Fs.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=A_(s),w_(s,e,n,i),yd(n,s),!1}n=n.return}while(n!==null);return!1}var C_=Error(ot(461)),ln=!1;function fn(e,t,n,i){t.child=e===null?M_(t,null,n,i):zr(t,e.child,n,i)}function mv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ea(t),i=$p(e,t,n,r,a,s),o=tm(),e!==null&&!ln?(em(e,t,s),as(e,t,s)):(ge&&o&&qp(t),t.flags|=1,fn(e,t,i,s),t.child)}function gv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Wp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,R_(e,t,a,i,s)):(e=Kc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!um(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:pl,n(r,i)&&e.ref===t.ref)return as(e,t,s)}return t.flags|=1,e=es(a,i),e.ref=t.ref,e.return=t,t.child=e}function R_(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(pl(a,i)&&e.ref===t.ref)if(ln=!1,t.pendingProps=i=a,um(e,s))(e.flags&131072)!==0&&(ln=!0);else return t.lanes=e.lanes,as(e,t,s)}return fp(e,t,n,i,s)}function D_(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return vv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Jc(t,a!==null?a.cachePool:null),a!==null?sv(t,a):rp(),S_(t);else return t.lanes=t.childLanes=536870912,vv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(Jc(t,a.cachePool),sv(t,a),Ds(t),t.memoizedState=null):(e!==null&&Jc(t,null),rp(),Ds(t));return fn(e,t,s,n),t.child}function vv(e,t,n,i){var s=Kp();return s=s===null?null:{parent:tn._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Jc(t,null),rp(),S_(t),e!==null&&Ll(e,t,i,!0),null}function $c(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ot(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function fp(e,t,n,i,s){return Ea(t),n=$p(e,t,n,i,void 0,s),i=tm(),e!==null&&!ln?(em(e,t,s),as(e,t,s)):(ge&&i&&qp(t),t.flags|=1,fn(e,t,n,s),t.child)}function yv(e,t,n,i,s,a){return Ea(t),t.updateQueue=null,n=Gy(t,i,n,s),ky(e),i=tm(),e!==null&&!ln?(em(e,t,a),as(e,t,a)):(ge&&i&&qp(t),t.flags|=1,fn(e,t,n,a),t.child)}function _v(e,t,n,i,s){if(Ea(t),t.stateNode===null){var a=xr,r=n.contextType;typeof r=="object"&&r!==null&&(a=vn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=up,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Jp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?vn(r):xr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(xd(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&up.enqueueReplaceState(a,a.state,null),sl(t,i,a,s),il(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Aa(n,o);a.props=l;var c=a.context,f=n.contextType;r=xr,typeof f=="object"&&f!==null&&(r=vn(f));var d=n.getDerivedStateFromProps;f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&dv(t,a,i,r),ws=!1;var h=t.memoizedState;a.state=h,sl(t,i,a,s),il(),c=t.memoizedState,o||h!==c||ws?(typeof d=="function"&&(xd(t,n,d,i),c=t.memoizedState),(l=ws||fv(t,n,l,i,h,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,sp(e,t),r=t.memoizedProps,f=Aa(n,r),a.props=f,d=t.pendingProps,h=a.context,c=n.contextType,l=xr,typeof c=="object"&&c!==null&&(l=vn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||h!==l)&&dv(t,a,i,l),ws=!1,h=t.memoizedState,a.state=h,sl(t,i,a,s),il();var p=t.memoizedState;r!==d||h!==p||ws||e!==null&&e.dependencies!==null&&du(e.dependencies)?(typeof o=="function"&&(xd(t,n,o,i),p=t.memoizedState),(f=ws||fv(t,n,f,i,h,p,l)||e!==null&&e.dependencies!==null&&du(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,$c(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=zr(t,e.child,null,s),t.child=zr(t,null,n,s)):fn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=as(e,t,s),e}function xv(e,t,n,i){return Ul(),t.flags|=256,fn(e,t,n,i),t.child}var Md={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sd(e){return{baseLanes:e,cachePool:By()}}function bd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function U_(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(en.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ge){if(s?Rs(t):Ds(t),ge){var o=Xe,l;if(l=o){t:{for(l=o,o=Li;l.nodeType!==8;){if(!o){o=null;break t}if(l=_i(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:ya!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},l=Gn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,An=t,Xe=null,l=!0):l=!1}l||ba(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Ap(o)?t.lanes=32:t.lanes=536870912,null;ts(t)}return o=i.children,i=i.fallback,s?(Ds(t),s=t.mode,o=Mu({mode:"hidden",children:o},s),i=va(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=Sd(n),s.childLanes=bd(e,r,n),t.memoizedState=Md,i):(Rs(t),dp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Rs(t),t.flags&=-257,t=Ed(e,t,n)):t.memoizedState!==null?(Ds(t),t.child=e.child,t.flags|=128,t=null):(Ds(t),s=i.fallback,o=t.mode,i=Mu({mode:"visible",children:i.children},o),s=va(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,zr(t,e.child,null,n),i=t.child,i.memoizedState=Sd(n),i.childLanes=bd(e,r,n),t.memoizedState=Md,t=s);else if(Rs(t),Ap(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ot(419)),i.stack="",i.digest=r,ml({value:i,source:null,stack:null}),t=Ed(e,t,n)}else if(ln||Ll(e,t,n,!1),r=(n&e.childLanes)!==0,ln||r){if(r=Ue,r!==null&&(i=n&-n,i=(i&42)!==0?1:Ip(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Wr(e,i),Yn(r,e,i),C_;o.data==="$?"||_p(),t=Ed(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Xe=_i(o.nextSibling),An=t,ge=!0,_a=null,Li=!1,e!==null&&(ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,Qi=e.id,ji=e.overflow,ya=t),t=dp(t,i.children),t.flags|=4096);return t}return s?(Ds(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=es(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=es(c,s):(s=va(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=Sd(n):(l=o.cachePool,l!==null?(c=tn._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=By(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=bd(e,r,n),t.memoizedState=Md,i):(Rs(t),n=e.child,e=n.sibling,n=es(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function dp(e,t){return t=Mu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Mu(e,t){return e=Gn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Ed(e,t,n){return zr(t,e.child,null,n),e=dp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),tp(e.return,t,n)}function Td(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function L_(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(fn(e,t,i.children,n),i=en.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mv(e,n,t);else if(e.tag===19)Mv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(ze(en,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&yu(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Td(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&yu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Td(t,!0,n,null,a);break;case"together":Td(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function as(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ll(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(ot(153));if(t.child!==null){for(e=t.child,n=es(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=es(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function um(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&du(e)))}function Bb(e,t,n){switch(t.tag){case 3:au(t,t.stateNode.containerInfo),Cs(t,tn,e.memoizedState.cache),Ul();break;case 27:case 5:kd(t);break;case 4:au(t,t.stateNode.containerInfo);break;case 10:Cs(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Rs(t),t.flags|=128,null):(n&t.child.childLanes)!==0?U_(e,t,n):(Rs(t),e=as(e,t,n),e!==null?e.sibling:null);Rs(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Ll(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return L_(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),ze(en,en.current),i)break;return null;case 22:case 23:return t.lanes=0,D_(e,t,n);case 24:Cs(t,tn,e.memoizedState.cache)}return as(e,t,n)}function N_(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ln=!0;else{if(!um(e,n)&&(t.flags&128)===0)return ln=!1,Bb(e,t,n);ln=(e.flags&131072)!==0}else ln=!1,ge&&(t.flags&1048576)!==0&&Oy(t,fu,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Wp(i)?(e=Aa(i,e),t.tag=1,t=_v(null,t,i,e,n)):(t.tag=0,t=fp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Up){t.tag=11,t=mv(null,t,i,e,n);break t}else if(s===Lp){t.tag=14,t=gv(null,t,i,e,n);break t}}throw t=Hd(i)||i,Error(ot(306,t,""))}}return t;case 0:return fp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Aa(i,t.pendingProps),_v(e,t,i,s,n);case 3:t:{if(au(t,t.stateNode.containerInfo),e===null)throw Error(ot(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,sp(e,t),sl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Cs(t,tn,i),i!==a.cache&&ep(t,[tn],n,!0),il(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=xv(e,t,i,n);break t}else if(i!==s){s=ri(Error(ot(424)),t),ml(s),t=xv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=_i(e.firstChild),An=t,ge=!0,_a=null,Li=!0,n=M_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ul(),i===s){t=as(e,t,n);break t}fn(e,t,i,n)}t=t.child}return t;case 26:return $c(e,t),e===null?(n=Hv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ge||(n=t.type,e=t.pendingProps,i=Cu(Ps.current).createElement(n),i[gn]=t,i[In]=e,pn(i,n,e),on(i),t.stateNode=i):t.memoizedState=Hv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return kd(t),e===null&&ge&&(i=t.stateNode=_x(t.type,t.pendingProps,Ps.current),An=t,Li=!0,s=Xe,Zs(t.type)?(wp=s,Xe=_i(i.firstChild)):Xe=s),fn(e,t,t.pendingProps.children,n),$c(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ge&&((s=i=Xe)&&(i=cE(i,t.type,t.pendingProps,Li),i!==null?(t.stateNode=i,An=t,Xe=_i(i.firstChild),Li=!1,s=!0):s=!1),s||ba(t)),kd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Ep(s,a)?i=null:r!==null&&Ep(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=$p(e,t,Rb,null,null,n),Ml._currentValue=s),$c(e,t),fn(e,t,i,n),t.child;case 6:return e===null&&ge&&((e=n=Xe)&&(n=uE(n,t.pendingProps,Li),n!==null?(t.stateNode=n,An=t,Xe=null,e=!0):e=!1),e||ba(t)),null;case 13:return U_(e,t,n);case 4:return au(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=zr(t,null,i,n):fn(e,t,i,n),t.child;case 11:return mv(e,t,t.type,t.pendingProps,n);case 7:return fn(e,t,t.pendingProps,n),t.child;case 8:return fn(e,t,t.pendingProps.children,n),t.child;case 12:return fn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Cs(t,t.type,i.value),fn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ea(t),s=vn(s),i=i(s),t.flags|=1,fn(e,t,i,n),t.child;case 14:return gv(e,t,t.type,t.pendingProps,n);case 15:return R_(e,t,t.type,t.pendingProps,n);case 19:return L_(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=Mu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=es(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return D_(e,t,n);case 24:return Ea(t),i=vn(tn),e===null?(s=Kp(),s===null&&(s=Ue,a=Zp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Jp(t),Cs(t,tn,s)):((e.lanes&n)!==0&&(sp(e,t),sl(t,null,null,n),il()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Cs(t,tn,i)):(i=a.cache,Cs(t,tn,i),i!==s.cache&&ep(t,[tn],n,!0))),fn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(ot(156,t.tag))}function Yi(e){e.flags|=4}function Sv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sx(t)){if(t=li.current,t!==null&&((ue&4194048)===ue?Pi!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Pi))throw el=ip,zy;e.flags|=8192}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ay():536870912,e.lanes|=t,Fr|=t)}function Go(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function zb(e,t,n){var i=t.pendingProps;switch(Yp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Ve(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ns(tn),Lr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Vo(t)?Yi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,jg())),Ve(t),null;case 26:return n=t.memoizedState,e===null?(Yi(t),n!==null?(Ve(t),Sv(t,n)):(Ve(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Yi(t),Ve(t),Sv(t,n)):(Ve(t),t.flags&=-16777217):(e.memoizedProps!==i&&Yi(t),Ve(t),t.flags&=-16777217),null;case 27:ru(t),n=Ps.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ve(t),null}e=Ii.current,Vo(t)?Jg(t,e):(e=_x(s,i,n),t.stateNode=e,Yi(t))}return Ve(t),null;case 5:if(ru(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ve(t),null}if(e=Ii.current,Vo(t))Jg(t,e);else{switch(s=Cu(Ps.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[gn]=t,e[In]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(pn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Yi(t)}}return Ve(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(ot(166));if(e=Ps.current,Vo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=An,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[gn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||gx(e.nodeValue,n)),e||ba(t)}else e=Cu(e).createTextNode(i),e[gn]=t,t.stateNode=e}return Ve(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Vo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(ot(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ot(317));s[gn]=t}else Ul(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),s=!1}else s=jg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ts(t),t):(ts(t),null)}if(ts(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),Ve(t),null;case 4:return Lr(),e===null&&ym(t.stateNode.containerInfo),Ve(t),null;case 10:return ns(t.type),Ve(t),null;case 19:if(cn(en),s=t.memoizedState,s===null)return Ve(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Go(s,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=yu(e),a!==null){for(t.flags|=128,Go(s,!1),e=a.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Iy(n,e),n=n.sibling;return ze(en,en.current&1|2),t.child}e=e.sibling}s.tail!==null&&Oi()>bu&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304)}else{if(!i)if(e=yu(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Go(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ge)return Ve(t),null}else 2*Oi()-s.renderingStartTime>bu&&n!==536870912&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Oi(),t.sibling=null,e=en.current,ze(en,i?e&1|2:e&1),t):(Ve(t),null);case 22:case 23:return ts(t),Qp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&cn(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ns(tn),Ve(t),null;case 25:return null;case 30:return null}throw Error(ot(156,t.tag))}function Fb(e,t){switch(Yp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ns(tn),Lr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ru(t),null;case 13:if(ts(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(ot(340));Ul()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return cn(en),null;case 4:return Lr(),null;case 10:return ns(t.type),null;case 22:case 23:return ts(t),Qp(),e!==null&&cn(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ns(tn),null;case 25:return null;default:return null}}function I_(e,t){switch(Yp(t),t.tag){case 3:ns(tn),Lr();break;case 26:case 27:case 5:ru(t);break;case 4:Lr();break;case 13:ts(t);break;case 19:cn(en);break;case 10:ns(t.type);break;case 22:case 23:ts(t),Qp(),e!==null&&cn(xa);break;case 24:ns(tn)}}function Bl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){De(t,t.return,o)}}function Ws(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){De(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){De(t,t.return,f)}}function O_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Vy(t,n)}catch(i){De(e,e.return,i)}}}function P_(e,t,n){n.props=Aa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){De(e,t,i)}}function rl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){De(e,t,s)}}function Ni(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){De(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){De(e,t,s)}else n.current=null}function B_(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){De(e,e.return,s)}}function Ad(e,t,n){try{var i=e.stateNode;sE(i,e.type,n,t),i[In]=t}catch(s){De(e,e.return,s)}}function z_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zs(e.type)||e.tag===4}function wd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||z_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Yu));else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(pp(e,t,n),e=e.sibling;e!==null;)pp(e,t,n),e=e.sibling}function Su(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Su(e,t,n),e=e.sibling;e!==null;)Su(e,t,n),e=e.sibling}function F_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);pn(t,i,n),t[gn]=e,t[In]=n}catch(a){De(e,e.return,a)}}var Ki=!1,Ye=!1,Cd=!1,bv=typeof WeakSet=="function"?WeakSet:Set,rn=null;function Hb(e,t){if(e=e.containerInfo,Sp=Lu,e=Ay(e),kp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=e,h=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===e)break e;if(h===n&&++c===s&&(o=r),h===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(bp={focusedElem:e,selectionRange:n},Lu=!1,rn=t;rn!==null;)if(t=rn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,rn=e;else for(;rn!==null;){switch(t=rn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var g=Aa(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(g,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(b){De(n,n.return,b)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Tp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(ot(163))}if(e=t.sibling,e!==null){e.return=t.return,rn=e;break}rn=t.return}}function H_(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Es(e,n),i&4&&Bl(5,n);break;case 1:if(Es(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){De(n,n.return,r)}else{var s=Aa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){De(n,n.return,r)}}i&64&&O_(n),i&512&&rl(n,n.return);break;case 3:if(Es(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Vy(e,t)}catch(r){De(n,n.return,r)}}break;case 27:t===null&&i&4&&F_(n);case 26:case 5:Es(e,n),t===null&&i&4&&B_(n),i&512&&rl(n,n.return);break;case 12:Es(e,n);break;case 13:Es(e,n),i&4&&G_(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Kb.bind(null,n),hE(e,n))));break;case 22:if(i=n.memoizedState!==null||Ki,!i){t=t!==null&&t.memoizedState!==null||Ye,s=Ki;var a=Ye;Ki=i,(Ye=t)&&!a?Ts(e,n,(n.subtreeFlags&8772)!==0):Es(e,n),Ki=s,Ye=a}break;case 30:break;default:Es(e,n)}}function V_(e){var t=e.alternate;t!==null&&(e.alternate=null,V_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,Ln=!1;function Zi(e,t,n){for(n=n.child;n!==null;)k_(e,t,n),n=n.sibling}function k_(e,t,n){if(Xn&&typeof Xn.onCommitFiberUnmount=="function")try{Xn.onCommitFiberUnmount(Al,n)}catch{}switch(n.tag){case 26:Ye||Ni(n,t),Zi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ye||Ni(n,t);var i=Be,s=Ln;Zs(n.type)&&(Be=n.stateNode,Ln=!1),Zi(e,t,n),ul(n.stateNode),Be=i,Ln=s;break;case 5:Ye||Ni(n,t);case 6:if(i=Be,s=Ln,Be=null,Zi(e,t,n),Be=i,Ln=s,Be!==null)if(Ln)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(n.stateNode)}catch(a){De(n,t,a)}else try{Be.removeChild(n.stateNode)}catch(a){De(n,t,a)}break;case 18:Be!==null&&(Ln?(e=Be,Bv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),El(e)):Bv(Be,n.stateNode));break;case 4:i=Be,s=Ln,Be=n.stateNode.containerInfo,Ln=!0,Zi(e,t,n),Be=i,Ln=s;break;case 0:case 11:case 14:case 15:Ye||Ws(2,n,t),Ye||Ws(4,n,t),Zi(e,t,n);break;case 1:Ye||(Ni(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&P_(n,t,i)),Zi(e,t,n);break;case 21:Zi(e,t,n);break;case 22:Ye=(i=Ye)||n.memoizedState!==null,Zi(e,t,n),Ye=i;break;default:Zi(e,t,n)}}function G_(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{El(e)}catch(n){De(t,t.return,n)}}function Vb(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new bv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new bv),t;default:throw Error(ot(435,e.tag))}}function Rd(e,t){var n=Vb(e);t.forEach(function(i){var s=Jb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Hn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Zs(o.type)){Be=o.stateNode,Ln=!1;break t}break;case 5:Be=o.stateNode,Ln=!1;break t;case 3:case 4:Be=o.stateNode.containerInfo,Ln=!0;break t}o=o.return}if(Be===null)throw Error(ot(160));k_(a,r,s),Be=null,Ln=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)X_(t,e),t=t.sibling}var yi=null;function X_(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Hn(t,e),Vn(e),i&4&&(Ws(3,e,e.return),Bl(3,e),Ws(5,e,e.return));break;case 1:Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),i&64&&Ki&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=yi;if(Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Rl]||a[gn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),pn(a,i,n),a[gn]=e,on(a),i=a;break t;case"link":var r=kv("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=kv("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;default:throw Error(ot(468,i))}a[gn]=e,on(a),i=a}e.stateNode=i}else Gv(s,e.type,e.stateNode);else e.stateNode=Vv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Gv(s,e.type,e.stateNode):Vv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ad(e,e.memoizedProps,n.memoizedProps)}break;case 27:Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),n!==null&&i&4&&Ad(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),e.flags&32){s=e.stateNode;try{Ir(s,"")}catch(p){De(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Ad(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Cd=!0);break;case 6:if(Hn(t,e),Vn(e),i&4){if(e.stateNode===null)throw Error(ot(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){De(e,e.return,p)}}break;case 3:if(nu=null,s=yi,yi=Ru(t.containerInfo),Hn(t,e),yi=s,Vn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{El(t.containerInfo)}catch(p){De(e,e.return,p)}Cd&&(Cd=!1,W_(e));break;case 4:i=yi,yi=Ru(e.stateNode.containerInfo),Hn(t,e),Vn(e),yi=i;break;case 12:Hn(t,e),Vn(e);break;case 13:Hn(t,e),Vn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(mm=Oi()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Rd(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ki,f=Ye;if(Ki=c||s,Ye=f||l,Hn(t,e),Ye=f,Ki=c,Vn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Ki||Ye||ma(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,h=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(p){De(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){De(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Rd(e,n))));break;case 19:Hn(t,e),Vn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Rd(e,i)));break;case 30:break;case 21:break;default:Hn(t,e),Vn(e)}}function Vn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(z_(i)){n=i;break}i=i.return}if(n==null)throw Error(ot(160));switch(n.tag){case 27:var s=n.stateNode,a=wd(e);Su(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Ir(r,""),n.flags&=-33);var o=wd(e);Su(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=wd(e);pp(e,c,l);break;default:throw Error(ot(161))}}catch(f){De(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function W_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;W_(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Es(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)H_(e,t.alternate,t),t=t.sibling}function ma(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ws(4,t,t.return),ma(t);break;case 1:Ni(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&P_(t,t.return,n),ma(t);break;case 27:ul(t.stateNode);case 26:case 5:Ni(t,t.return),ma(t);break;case 22:t.memoizedState===null&&ma(t);break;case 30:ma(t);break;default:ma(t)}e=e.sibling}}function Ts(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ts(s,a,n),Bl(4,a);break;case 1:if(Ts(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){De(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)Hy(l[s],o)}catch(c){De(i,i.return,c)}}n&&r&64&&O_(a),rl(a,a.return);break;case 27:F_(a);case 26:case 5:Ts(s,a,n),n&&i===null&&r&4&&B_(a),rl(a,a.return);break;case 12:Ts(s,a,n);break;case 13:Ts(s,a,n),n&&r&4&&G_(s,a);break;case 22:a.memoizedState===null&&Ts(s,a,n),rl(a,a.return);break;case 30:break;default:Ts(s,a,n)}t=t.sibling}}function hm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Nl(n))}function fm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e))}function Ui(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)q_(e,t,n,i),t=t.sibling}function q_(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Ui(e,t,n,i),s&2048&&Bl(9,t);break;case 1:Ui(e,t,n,i);break;case 3:Ui(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e)));break;case 12:if(s&2048){Ui(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){De(t,t.return,l)}}else Ui(e,t,n,i);break;case 13:Ui(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Ui(e,t,n,i):ol(e,t):a._visibility&2?Ui(e,t,n,i):(a._visibility|=2,ur(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&hm(r,t);break;case 24:Ui(e,t,n,i),s&2048&&fm(t.alternate,t);break;default:Ui(e,t,n,i)}}function ur(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ur(a,r,o,l,s),Bl(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?ur(a,r,o,l,s):ol(a,r):(f._visibility|=2,ur(a,r,o,l,s)),s&&c&2048&&hm(r.alternate,r);break;case 24:ur(a,r,o,l,s),s&&c&2048&&fm(r.alternate,r);break;default:ur(a,r,o,l,s)}t=t.sibling}}function ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ol(n,i),s&2048&&hm(i.alternate,i);break;case 24:ol(n,i),s&2048&&fm(i.alternate,i);break;default:ol(n,i)}t=t.sibling}}var Jo=8192;function or(e){if(e.subtreeFlags&Jo)for(e=e.child;e!==null;)Y_(e),e=e.sibling}function Y_(e){switch(e.tag){case 26:or(e),e.flags&Jo&&e.memoizedState!==null&&EE(yi,e.memoizedState,e.memoizedProps);break;case 5:or(e);break;case 3:case 4:var t=yi;yi=Ru(e.stateNode.containerInfo),or(e),yi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Jo,Jo=16777216,or(e),Jo=t):or(e));break;default:or(e)}}function Z_(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,J_(i,e)}Z_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)K_(e),e=e.sibling}function K_(e){switch(e.tag){case 0:case 11:case 15:Xo(e),e.flags&2048&&Ws(9,e,e.return);break;case 3:Xo(e);break;case 12:Xo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,tu(e)):Xo(e);break;default:Xo(e)}}function tu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,J_(i,e)}Z_(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ws(8,t,t.return),tu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,tu(t));break;default:tu(t)}e=e.sibling}}function J_(e,t){for(;rn!==null;){var n=rn;switch(n.tag){case 0:case 11:case 15:Ws(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Nl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,rn=i;else t:for(n=e;rn!==null;){i=rn;var s=i.sibling,a=i.return;if(V_(i),i===n){rn=null;break t}if(s!==null){s.return=a,rn=s;break t}rn=a}}}var kb={getCacheForType:function(e){var t=vn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Gb=typeof WeakMap=="function"?WeakMap:Map,Me=0,Ue=null,se=null,ue=0,xe=0,kn=null,Is=!1,qr=!1,dm=!1,rs=0,We=0,qs=0,Ma=0,pm=0,oi=0,Fr=0,ll=null,Nn=null,mp=!1,mm=0,bu=1/0,Eu=null,Fs=null,dn=0,Hs=null,Hr=null,Ur=0,gp=0,vp=null,Q_=null,cl=0,yp=null;function qn(){if((Me&2)!==0&&ue!==0)return ue&-ue;if(qt.T!==null){var e=Or;return e!==0?e:vm()}return ly()}function j_(){oi===0&&(oi=(ue&536870912)===0||ge?sy():536870912);var e=li.current;return e!==null&&(e.flags|=32),oi}function Yn(e,t,n){(e===Ue&&(xe===2||xe===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),Os(e,ue,oi,!1)),Cl(e,n),((Me&2)===0||e!==Ue)&&(e===Ue&&((Me&2)===0&&(Ma|=n),We===4&&Os(e,ue,oi,!1)),zi(e))}function $_(e,t,n){if((Me&6)!==0)throw Error(ot(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||wl(e,t),s=i?qb(e,t):Dd(e,t,!0),a=i;do{if(s===0){qr&&!i&&Os(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Xb(n)){s=Dd(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=ll;var l=o.current.memoizedState.isDehydrated;if(l&&(Vr(o,r).flags|=256),r=Dd(o,r,!1),r!==2){if(dm&&!l){o.errorRecoveryDisabledLanes|=a,Ma|=a,s=4;break t}a=Nn,Nn=s,a!==null&&(Nn===null?Nn=a:Nn.push.apply(Nn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Vr(e,0),Os(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(ot(345));case 4:if((t&4194048)!==t)break;case 6:Os(i,t,oi,!Is);break t;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(ot(329))}if((t&62914560)===t&&(s=mm+300-Oi(),10<s)){if(Os(i,t,oi,!Is),Iu(i,0,!0)!==0)break t;i.timeoutHandle=yx(Ev.bind(null,i,n,Nn,Eu,mp,t,oi,Ma,Fr,Is,a,2,-0,0),s);break t}Ev(i,n,Nn,Eu,mp,t,oi,Ma,Fr,Is,a,0,-0,0)}}break}while(!0);zi(e)}function Ev(e,t,n,i,s,a,r,o,l,c,f,d,h,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(xl={stylesheets:null,count:0,unsuspend:bE},Y_(t),d=TE(),d!==null)){e.cancelPendingCommit=d(Av.bind(null,e,t,a,n,i,s,r,o,l,f,1,h,p)),Os(e,a,r,!c);return}Av(e,t,a,n,i,s,r,o,l)}function Xb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Zn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Os(e,t,n,i){t&=~pm,t&=~Ma,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Wn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&ry(e,n,t)}function Xu(){return(Me&6)===0?(zl(0,!1),!1):!0}function gm(){if(se!==null){if(xe===0)var e=se.return;else e=se,$i=Da=null,nm(e),Dr=null,vl=0,e=se;for(;e!==null;)I_(e.alternate,e),e=e.return;se=null}}function Vr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,rE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),gm(),Ue=e,se=n=es(e.current,null),ue=t,xe=0,kn=null,Is=!1,qr=wl(e,t),dm=!1,Fr=oi=pm=Ma=qs=We=0,Nn=ll=null,mp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Wn(i),a=1<<s;t|=e[s],i&=~a}return rs=t,zu(),n}function tx(e,t){te=null,qt.H=vu,t===Il||t===Hu?(t=nv(),xe=3):t===zy?(t=nv(),xe=4):xe=t===C_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,kn=t,se===null&&(We=1,xu(e,ri(t,e.current)))}function ex(){var e=qt.H;return qt.H=vu,e===null?vu:e}function nx(){var e=qt.A;return qt.A=kb,e}function _p(){We=4,Is||(ue&4194048)!==ue&&li.current!==null||(qr=!0),(qs&134217727)===0&&(Ma&134217727)===0||Ue===null||Os(Ue,ue,oi,!1)}function Dd(e,t,n){var i=Me;Me|=2;var s=ex(),a=nx();(Ue!==e||ue!==t)&&(Eu=null,Vr(e,t)),t=!1;var r=We;t:do try{if(xe!==0&&se!==null){var o=se,l=kn;switch(xe){case 8:gm(),r=6;break t;case 3:case 2:case 9:case 6:li.current===null&&(t=!0);var c=xe;if(xe=0,kn=null,br(e,o,l,c),n&&qr){r=0;break t}break;default:c=xe,xe=0,kn=null,br(e,o,l,c)}}Wb(),r=We;break}catch(f){tx(e,f)}while(!0);return t&&e.shellSuspendCounter++,$i=Da=null,Me=i,qt.H=s,qt.A=a,se===null&&(Ue=null,ue=0,zu()),r}function Wb(){for(;se!==null;)ix(se)}function qb(e,t){var n=Me;Me|=2;var i=ex(),s=nx();Ue!==e||ue!==t?(Eu=null,bu=Oi()+500,Vr(e,t)):qr=wl(e,t);t:do try{if(xe!==0&&se!==null){t=se;var a=kn;e:switch(xe){case 1:xe=0,kn=null,br(e,t,a,1);break;case 2:case 9:if(ev(a)){xe=0,kn=null,Tv(t);break}t=function(){xe!==2&&xe!==9||Ue!==e||(xe=7),zi(e)},a.then(t,t);break t;case 3:xe=7;break t;case 4:xe=5;break t;case 7:ev(a)?(xe=0,kn=null,Tv(t)):(xe=0,kn=null,br(e,t,a,7));break;case 5:var r=null;switch(se.tag){case 26:r=se.memoizedState;case 5:case 27:var o=se;if(!r||Sx(r)){xe=0,kn=null;var l=o.sibling;if(l!==null)se=l;else{var c=o.return;c!==null?(se=c,Wu(c)):se=null}break e}}xe=0,kn=null,br(e,t,a,5);break;case 6:xe=0,kn=null,br(e,t,a,6);break;case 8:gm(),We=6;break t;default:throw Error(ot(462))}}Yb();break}catch(f){tx(e,f)}while(!0);return $i=Da=null,qt.H=i,qt.A=s,Me=n,se!==null?0:(Ue=null,ue=0,zu(),We)}function Yb(){for(;se!==null&&!mS();)ix(se)}function ix(e){var t=N_(e.alternate,e,rs);e.memoizedProps=e.pendingProps,t===null?Wu(e):se=t}function Tv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yv(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=yv(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:nm(t);default:I_(n,t),t=se=Iy(t,rs),t=N_(n,t,rs)}e.memoizedProps=e.pendingProps,t===null?Wu(e):se=t}function br(e,t,n,i){$i=Da=null,nm(t),Dr=null,vl=0;var s=t.return;try{if(Pb(e,s,t,n,ue)){We=1,xu(e,ri(n,e.current)),se=null;return}}catch(a){if(s!==null)throw se=s,a;We=1,xu(e,ri(n,e.current)),se=null;return}t.flags&32768?(ge||i===1?e=!0:qr||(ue&536870912)!==0?e=!1:(Is=e=!0,(i===2||i===9||i===3||i===6)&&(i=li.current,i!==null&&i.tag===13&&(i.flags|=16384))),sx(t,e)):Wu(t)}function Wu(e){var t=e;do{if((t.flags&32768)!==0){sx(t,Is);return}e=t.return;var n=zb(t.alternate,t,rs);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);We===0&&(We=5)}function sx(e,t){do{var n=Fb(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);We=6,se=null}function Av(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do qu();while(dn!==0);if((Me&6)!==0)throw Error(ot(327));if(t!==null){if(t===e.current)throw Error(ot(177));if(a=t.lanes|t.childLanes,a|=Gp,TS(e,n,a,r,o,l),e===Ue&&(se=Ue=null,ue=0),Hr=t,Hs=e,Ur=n,gp=a,vp=s,Q_=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Qb(ou,function(){return cx(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=qt.T,qt.T=null,s=ve.p,ve.p=2,r=Me,Me|=4;try{Hb(e,t,n)}finally{Me=r,ve.p=s,qt.T=i}}dn=1,ax(),rx(),ox()}}function ax(){if(dn===1){dn=0;var e=Hs,t=Hr,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=qt.T,qt.T=null;var i=ve.p;ve.p=2;var s=Me;Me|=4;try{X_(t,e);var a=bp,r=Ay(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ty(o.ownerDocument.documentElement,o)){if(l!==null&&kp(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),g=o.textContent.length,b=Math.min(l.start,g),m=l.end===void 0?b:Math.min(l.end,g);!p.extend&&b>m&&(r=m,m=b,b=r);var u=Yg(o,b),v=Yg(o,m);if(u&&v&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var M=d.createRange();M.setStart(u.node,u.offset),p.removeAllRanges(),b>m?(p.addRange(M),p.extend(v.node,v.offset)):(M.setEnd(v.node,v.offset),p.addRange(M))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var x=d[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Lu=!!Sp,bp=Sp=null}finally{Me=s,ve.p=i,qt.T=n}}e.current=t,dn=2}}function rx(){if(dn===2){dn=0;var e=Hs,t=Hr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=qt.T,qt.T=null;var i=ve.p;ve.p=2;var s=Me;Me|=4;try{H_(e,t.alternate,t)}finally{Me=s,ve.p=i,qt.T=n}}dn=3}}function ox(){if(dn===4||dn===3){dn=0,gS();var e=Hs,t=Hr,n=Ur,i=Q_;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dn=5:(dn=0,Hr=Hs=null,lx(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Fs=null),Op(n),t=t.stateNode,Xn&&typeof Xn.onCommitFiberRoot=="function")try{Xn.onCommitFiberRoot(Al,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=qt.T,s=ve.p,ve.p=2,qt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{qt.T=t,ve.p=s}}(Ur&3)!==0&&qu(),zi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===yp?cl++:(cl=0,yp=e):cl=0,zl(0,!1)}}function lx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Nl(t)))}function qu(e){return ax(),rx(),ox(),cx(e)}function cx(){if(dn!==5)return!1;var e=Hs,t=gp;gp=0;var n=Op(Ur),i=qt.T,s=ve.p;try{ve.p=32>n?32:n,qt.T=null,n=vp,vp=null;var a=Hs,r=Ur;if(dn=0,Hr=Hs=null,Ur=0,(Me&6)!==0)throw Error(ot(331));var o=Me;if(Me|=4,K_(a.current),q_(a,a.current,r,n),Me=o,zl(0,!1),Xn&&typeof Xn.onPostCommitFiberRoot=="function")try{Xn.onPostCommitFiberRoot(Al,a)}catch{}return!0}finally{ve.p=s,qt.T=i,lx(e,t)}}function wv(e,t,n){t=ri(n,t),t=hp(e.stateNode,t,2),e=zs(e,t,2),e!==null&&(Cl(e,2),zi(e))}function De(e,t,n){if(e.tag===3)wv(e,e,n);else for(;t!==null;){if(t.tag===3){wv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fs===null||!Fs.has(i))){e=ri(n,e),n=A_(2),i=zs(t,n,2),i!==null&&(w_(n,i,t,e),Cl(i,2),zi(i));break}}t=t.return}}function Ud(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Gb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(dm=!0,s.add(n),e=Zb.bind(null,e,t,n),t.then(e,e))}function Zb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ue===e&&(ue&n)===n&&(We===4||We===3&&(ue&62914560)===ue&&300>Oi()-mm?(Me&2)===0&&Vr(e,0):pm|=n,Fr===ue&&(Fr=0)),zi(e)}function ux(e,t){t===0&&(t=ay()),e=Wr(e,t),e!==null&&(Cl(e,t),zi(e))}function Kb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ux(e,n)}function Jb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(ot(314))}i!==null&&i.delete(t),ux(e,n)}function Qb(e,t){return Np(e,t)}var Tu=null,hr=null,xp=!1,Au=!1,Ld=!1,Sa=0;function zi(e){e!==hr&&e.next===null&&(hr===null?Tu=hr=e:hr=hr.next=e),Au=!0,xp||(xp=!0,$b())}function zl(e,t){if(!Ld&&Au){Ld=!0;do for(var n=!1,i=Tu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Wn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Cv(i,a))}else a=ue,a=Iu(i,i===Ue?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||wl(i,a)||(n=!0,Cv(i,a));i=i.next}while(n);Ld=!1}}function jb(){hx()}function hx(){Au=xp=!1;var e=0;Sa!==0&&(aE()&&(e=Sa),Sa=0);for(var t=Oi(),n=null,i=Tu;i!==null;){var s=i.next,a=fx(i,t);a===0?(i.next=null,n===null?Tu=s:n.next=s,s===null&&(hr=n)):(n=i,(e!==0||(a&3)!==0)&&(Au=!0)),i=s}zl(e,!1)}function fx(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Wn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=ES(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ue,n=ue,n=Iu(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(xe===2||xe===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ad(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||wl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ad(i),Op(n)){case 2:case 8:n=ny;break;case 32:n=ou;break;case 268435456:n=iy;break;default:n=ou}return i=dx.bind(null,e),n=Np(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ad(i),e.callbackPriority=2,e.callbackNode=null,2}function dx(e,t){if(dn!==0&&dn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(qu(!0)&&e.callbackNode!==n)return null;var i=ue;return i=Iu(e,e===Ue?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:($_(e,i,t),fx(e,Oi()),e.callbackNode!=null&&e.callbackNode===n?dx.bind(null,e):null)}function Cv(e,t){if(qu())return null;$_(e,t,!0)}function $b(){oE(function(){(Me&6)!==0?Np(ey,jb):hx()})}function vm(){return Sa===0&&(Sa=sy()),Sa}function Rv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qc(""+e)}function Dv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function tE(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Rv((s[In]||null).action),r=i.submitter;r&&(t=(t=r[In]||null)?Rv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Ou("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Sa!==0){var l=r?Dv(s,r):new FormData(s);cp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Dv(s,r):new FormData(s),cp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Hc=0;Hc<Qd.length;Hc++)Vc=Qd[Hc],Uv=Vc.toLowerCase(),Lv=Vc[0].toUpperCase()+Vc.slice(1),xi(Uv,"on"+Lv);var Vc,Uv,Lv,Hc;xi(Cy,"onAnimationEnd");xi(Ry,"onAnimationIteration");xi(Dy,"onAnimationStart");xi("dblclick","onDoubleClick");xi("focusin","onFocus");xi("focusout","onBlur");xi(_b,"onTransitionRun");xi(xb,"onTransitionStart");xi(Mb,"onTransitionCancel");xi(Uy,"onTransitionEnd");Nr("onMouseEnter",["mouseout","mouseover"]);Nr("onMouseLeave",["mouseout","mouseover"]);Nr("onPointerEnter",["pointerout","pointerover"]);Nr("onPointerLeave",["pointerout","pointerover"]);wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wa("onBeforeInput",["compositionend","keypress","textInput","paste"]);wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function px(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_u(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_u(f)}s.currentTarget=null,a=l}}}}function ie(e,t){var n=t[Xd];n===void 0&&(n=t[Xd]=new Set);var i=e+"__bubble";n.has(i)||(mx(t,e,2,!1),n.add(i))}function Nd(e,t,n){var i=0;t&&(i|=4),mx(n,e,i,t)}var kc="_reactListening"+Math.random().toString(36).slice(2);function ym(e){if(!e[kc]){e[kc]=!0,cy.forEach(function(n){n!=="selectionchange"&&(eE.has(n)||Nd(n,!1,e),Nd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[kc]||(t[kc]=!0,Nd("selectionchange",!1,t))}}function mx(e,t,n,i){switch(wx(t)){case 2:var s=CE;break;case 8:s=RE;break;default:s=Sm}n=s.bind(null,t,n,e),s=void 0,!Zd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Id(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=pr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}vy(function(){var c=a,f=zp(n),d=[];t:{var h=Ly.get(e);if(h!==void 0){var p=Ou,g=e;switch(e){case"keypress":if(Zc(n)===0)break t;case"keydown":case"keyup":p=QS;break;case"focusin":g="focus",p=dd;break;case"focusout":g="blur",p=dd;break;case"beforeblur":case"afterblur":p=dd;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=zg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=FS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=tb;break;case Cy:case Ry:case Dy:p=kS;break;case Uy:p=nb;break;case"scroll":case"scrollend":p=BS;break;case"wheel":p=sb;break;case"copy":case"cut":case"paste":p=XS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Hg;break;case"toggle":case"beforetoggle":p=rb}var b=(t&4)!==0,m=!b&&(e==="scroll"||e==="scrollend"),u=b?h!==null?h+"Capture":null:h;b=[];for(var v=c,M;v!==null;){var x=v;if(M=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||M===null||u===null||(x=fl(v,u),x!=null&&b.push(_l(v,x,M))),m)break;v=v.return}0<b.length&&(h=new p(h,g,null,n,f),d.push({event:h,listeners:b}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==Yd&&(g=n.relatedTarget||n.fromElement)&&(pr(g)||g[Gr]))break t;if((p||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?pr(g):null,g!==null&&(m=Tl(g),b=g.tag,g!==m||b!==5&&b!==27&&b!==6)&&(g=null)):(p=null,g=c),p!==g)){if(b=zg,x="onMouseLeave",u="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(b=Hg,x="onPointerLeave",u="onPointerEnter",v="pointer"),m=p==null?h:Ko(p),M=g==null?h:Ko(g),h=new b(x,v+"leave",p,n,f),h.target=m,h.relatedTarget=M,x=null,pr(f)===c&&(b=new b(u,v+"enter",g,n,f),b.target=M,b.relatedTarget=m,x=b),m=x,p&&g)e:{for(b=p,u=g,v=0,M=b;M;M=lr(M))v++;for(M=0,x=u;x;x=lr(x))M++;for(;0<v-M;)b=lr(b),v--;for(;0<M-v;)u=lr(u),M--;for(;v--;){if(b===u||u!==null&&b===u.alternate)break e;b=lr(b),u=lr(u)}b=null}else b=null;p!==null&&Nv(d,h,p,b,!1),g!==null&&m!==null&&Nv(d,m,g,b,!0)}}t:{if(h=c?Ko(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var _=Xg;else if(Gg(h))if(by)_=gb;else{_=pb;var E=db}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&Bp(c.elementType)&&(_=Xg):_=mb;if(_&&(_=_(e,c))){Sy(d,_,n,f);break t}E&&E(e,h,c),e==="focusout"&&c&&h.type==="number"&&c.memoizedProps.value!=null&&qd(h,"number",h.value)}switch(E=c?Ko(c):window,e){case"focusin":(Gg(E)||E.contentEditable==="true")&&(vr=E,Kd=c,$o=null);break;case"focusout":$o=Kd=vr=null;break;case"mousedown":Jd=!0;break;case"contextmenu":case"mouseup":case"dragend":Jd=!1,Zg(d,n,f);break;case"selectionchange":if(yb)break;case"keydown":case"keyup":Zg(d,n,f)}var w;if(Vp)t:{switch(e){case"compositionstart":var R="onCompositionStart";break t;case"compositionend":R="onCompositionEnd";break t;case"compositionupdate":R="onCompositionUpdate";break t}R=void 0}else gr?xy(e,n)&&(R="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(_y&&n.locale!=="ko"&&(gr||R!=="onCompositionStart"?R==="onCompositionEnd"&&gr&&(w=yy()):(Ns=f,Fp="value"in Ns?Ns.value:Ns.textContent,gr=!0)),E=wu(c,R),0<E.length&&(R=new Fg(R,e,null,n,f),d.push({event:R,listeners:E}),w?R.data=w:(w=My(n),w!==null&&(R.data=w)))),(w=lb?cb(e,n):ub(e,n))&&(R=wu(c,"onBeforeInput"),0<R.length&&(E=new Fg("onBeforeInput","beforeinput",null,n,f),d.push({event:E,listeners:R}),E.data=w)),tE(d,e,c,n,f)}px(d,t)})}function _l(e,t,n){return{instance:e,listener:t,currentTarget:n}}function wu(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=fl(e,n),s!=null&&i.unshift(_l(e,s,a)),s=fl(e,t),s!=null&&i.push(_l(e,s,a))),e.tag===3)return i;e=e.return}return[]}function lr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Nv(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=fl(n,a),c!=null&&r.unshift(_l(n,c,l))):s||(c=fl(n,a),c!=null&&r.push(_l(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var nE=/\r\n?/g,iE=/\u0000|\uFFFD/g;function Iv(e){return(typeof e=="string"?e:""+e).replace(nE,`
`).replace(iE,"")}function gx(e,t){return t=Iv(t),Iv(e)===t}function Yu(){}function Ee(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ir(e,""+i);break;case"className":Uc(e,"class",i);break;case"tabIndex":Uc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Uc(e,n,i);break;case"style":gy(e,i,a);break;case"data":if(t!=="object"){Uc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Ee(e,t,"name",s.name,s,null),Ee(e,t,"formEncType",s.formEncType,s,null),Ee(e,t,"formMethod",s.formMethod,s,null),Ee(e,t,"formTarget",s.formTarget,s,null)):(Ee(e,t,"encType",s.encType,s,null),Ee(e,t,"method",s.method,s,null),Ee(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Yu);break;case"onScroll":i!=null&&ie("scroll",e);break;case"onScrollEnd":i!=null&&ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=qc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Wc(e,"popover",i);break;case"xlinkActuate":qi(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":qi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":qi(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":qi(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":qi(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":qi(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":qi(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":qi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":qi(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Wc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=OS.get(n)||n,Wc(e,n,i))}}function Mp(e,t,n,i,s,a){switch(n){case"style":gy(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&Ir(e,""+i);break;case"onScroll":i!=null&&ie("scroll",e);break;case"onScrollEnd":i!=null&&ie("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Yu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!uy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[In]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Wc(e,n,i)}}}function pn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:Ee(e,t,a,r,n,null)}}s&&Ee(e,t,"srcSet",n.srcSet,n,null),i&&Ee(e,t,"src",n.src,n,null);return;case"input":ie("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ot(137,t));break;default:Ee(e,t,i,f,n,null)}}dy(e,a,o,l,c,r,s,!1),lu(e);return;case"select":ie("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Ee(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Tr(e,!!i,t,!1):n!=null&&Tr(e,!!i,n,!0);return;case"textarea":ie("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ot(91));break;default:Ee(e,t,r,o,n,null)}my(e,i,s,a),lu(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ee(e,t,l,i,n,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(i=0;i<yl.length;i++)ie(yl[i],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:Ee(e,t,c,i,n,null)}return;default:if(Bp(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Mp(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ee(e,t,o,i,n,null))}function sE(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Ee(e,t,p,null,i,d)}}for(var h in i){var p=i[h];if(d=n[h],i.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(ot(137,t));break;default:p!==d&&Ee(e,t,h,p,i,d)}}Wd(e,r,o,l,c,f,a,s);return;case"select":p=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Ee(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":h=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Ee(e,t,s,a,i,l)}t=o,n=r,i=p,h!=null?Tr(e,!!n,h,!1):!!i!=!!n&&(t!=null?Tr(e,!!n,t,!0):Tr(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":h=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(ot(91));break;default:s!==a&&Ee(e,t,r,s,i,a)}py(e,h,p);return;case"option":for(var g in n)if(h=n[g],n.hasOwnProperty(g)&&h!=null&&!i.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:Ee(e,t,g,null,i,h)}for(l in i)if(h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null))switch(l){case"selected":e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:Ee(e,t,l,h,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)h=n[b],n.hasOwnProperty(b)&&h!=null&&!i.hasOwnProperty(b)&&Ee(e,t,b,null,i,h);for(c in i)if(h=i[c],p=n[c],i.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(ot(137,t));break;default:Ee(e,t,c,h,i,p)}return;default:if(Bp(t)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&Mp(e,t,m,void 0,i,h);for(f in i)h=i[f],p=n[f],!i.hasOwnProperty(f)||h===p||h===void 0&&p===void 0||Mp(e,t,f,h,i,p);return}}for(var u in n)h=n[u],n.hasOwnProperty(u)&&h!=null&&!i.hasOwnProperty(u)&&Ee(e,t,u,null,i,h);for(d in i)h=i[d],p=n[d],!i.hasOwnProperty(d)||h===p||h==null&&p==null||Ee(e,t,d,h,i,p)}var Sp=null,bp=null;function Cu(e){return e.nodeType===9?e:e.ownerDocument}function Ov(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ep(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Od=null;function aE(){var e=window.event;return e&&e.type==="popstate"?e===Od?!1:(Od=e,!0):(Od=null,!1)}var yx=typeof setTimeout=="function"?setTimeout:void 0,rE=typeof clearTimeout=="function"?clearTimeout:void 0,Pv=typeof Promise=="function"?Promise:void 0,oE=typeof queueMicrotask=="function"?queueMicrotask:typeof Pv<"u"?function(e){return Pv.resolve(null).then(e).catch(lE)}:yx;function lE(e){setTimeout(function(){throw e})}function Zs(e){return e==="head"}function Bv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&ul(r.documentElement),n&2&&ul(r.body),n&4)for(n=r.head,ul(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Rl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),El(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);El(t)}function Tp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tp(n),Pp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function cE(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Rl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=_i(e.nextSibling),e===null)break}return null}function uE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_i(e.nextSibling),e===null))return null;return e}function Ap(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function hE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function _i(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var wp=null;function zv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function _x(e,t,n){switch(t=Cu(n),e){case"html":if(e=t.documentElement,!e)throw Error(ot(452));return e;case"head":if(e=t.head,!e)throw Error(ot(453));return e;case"body":if(e=t.body,!e)throw Error(ot(454));return e;default:throw Error(ot(451))}}function ul(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pp(e)}var ci=new Map,Fv=new Set;function Ru(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var os=ve.d;ve.d={f:fE,r:dE,D:pE,C:mE,L:gE,m:vE,X:_E,S:yE,M:xE};function fE(){var e=os.f(),t=Xu();return e||t}function dE(e){var t=Xr(e);t!==null&&t.tag===5&&t.type==="form"?f_(t):os.r(e)}var Yr=typeof document>"u"?null:document;function xx(e,t,n){var i=Yr;if(i&&typeof t=="string"&&t){var s=ai(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Fv.has(s)||(Fv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function pE(e){os.D(e),xx("dns-prefetch",e,null)}function mE(e,t){os.C(e,t),xx("preconnect",e,t)}function gE(e,t,n){os.L(e,t,n);var i=Yr;if(i&&e&&t){var s='link[rel="preload"][as="'+ai(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ai(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ai(n.imageSizes)+'"]')):s+='[href="'+ai(e)+'"]';var a=s;switch(t){case"style":a=kr(e);break;case"script":a=Zr(e)}ci.has(a)||(e=Le({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ci.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Fl(a))||t==="script"&&i.querySelector(Hl(a))||(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function vE(e,t){os.m(e,t);var n=Yr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ai(i)+'"][href="'+ai(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Zr(e)}if(!ci.has(a)&&(e=Le({rel:"modulepreload",href:e},t),ci.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Hl(a)))return}i=n.createElement("link"),pn(i,"link",e),on(i),n.head.appendChild(i)}}}function yE(e,t,n){os.S(e,t,n);var i=Yr;if(i&&e){var s=Er(i).hoistableStyles,a=kr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Fl(a)))o.loading=5;else{e=Le({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ci.get(a))&&_m(e,n);var l=r=i.createElement("link");on(l),pn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,eu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function _E(e,t){os.X(e,t);var n=Yr;if(n&&e){var i=Er(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Hl(s)),a||(e=Le({src:e,async:!0},t),(t=ci.get(s))&&xm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function xE(e,t){os.M(e,t);var n=Yr;if(n&&e){var i=Er(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Hl(s)),a||(e=Le({src:e,async:!0,type:"module"},t),(t=ci.get(s))&&xm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Hv(e,t,n,i){var s=(s=Ps.current)?Ru(s):null;if(!s)throw Error(ot(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=kr(n.href),n=Er(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=kr(n.href);var a=Er(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Fl(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ci.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ci.set(e,n),a||ME(s,e,n,r.state))),t&&i===null)throw Error(ot(528,""));return r}if(t&&i!==null)throw Error(ot(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Zr(n),n=Er(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ot(444,e))}}function kr(e){return'href="'+ai(e)+'"'}function Fl(e){return'link[rel="stylesheet"]['+e+"]"}function Mx(e){return Le({},e,{"data-precedence":e.precedence,precedence:null})}function ME(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),pn(t,"link",n),on(t),e.head.appendChild(t))}function Zr(e){return'[src="'+ai(e)+'"]'}function Hl(e){return"script[async]"+e}function Vv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ai(n.href)+'"]');if(i)return t.instance=i,on(i),i;var s=Le({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),on(i),pn(i,"style",s),eu(i,n.precedence,e),t.instance=i;case"stylesheet":s=kr(n.href);var a=e.querySelector(Fl(s));if(a)return t.state.loading|=4,t.instance=a,on(a),a;i=Mx(n),(s=ci.get(s))&&_m(i,s),a=(e.ownerDocument||e).createElement("link"),on(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",i),t.state.loading|=4,eu(a,n.precedence,e),t.instance=a;case"script":return a=Zr(n.src),(s=e.querySelector(Hl(a)))?(t.instance=s,on(s),s):(i=n,(s=ci.get(a))&&(i=Le({},n),xm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),on(s),pn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(ot(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,eu(i,n.precedence,e));return t.instance}function eu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function _m(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function xm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nu=null;function kv(e,t,n){if(nu===null){var i=new Map,s=nu=new Map;s.set(n,i)}else s=nu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Rl]||a[gn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Gv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function SE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Sx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var xl=null;function bE(){}function EE(e,t,n){if(xl===null)throw Error(ot(475));var i=xl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=kr(n.href),a=e.querySelector(Fl(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Du.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,on(a);return}a=e.ownerDocument||e,n=Mx(n),(s=ci.get(s))&&_m(n,s),a=a.createElement("link"),on(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Du.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function TE(){if(xl===null)throw Error(ot(475));var e=xl;return e.stylesheets&&e.count===0&&Cp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Cp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Du(){if(this.count--,this.count===0){if(this.stylesheets)Cp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Uu=null;function Cp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Uu=new Map,t.forEach(AE,e),Uu=null,Du.call(e))}function AE(e,t){if(!(t.state.loading&4)){var n=Uu.get(e);if(n)var i=n.get(null);else{n=new Map,Uu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Du.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ml={$$typeof:Ji,Provider:null,Consumer:null,_currentValue:ga,_currentValue2:ga,_threadCount:0};function wE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rd(0),this.hiddenUpdates=rd(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function bx(e,t,n,i,s,a,r,o,l,c,f,d){return e=new wE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Gn(3,null,null,t),e.current=a,a.stateNode=e,t=Zp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Jp(a),e}function Ex(e){return e?(e=xr,e):xr}function Tx(e,t,n,i,s,a){s=Ex(s),i.context===null?i.context=s:i.pendingContext=s,i=Bs(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=zs(e,i,t),n!==null&&(Yn(n,e,t),nl(n,e,t))}function Xv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mm(e,t){Xv(e,t),(e=e.alternate)&&Xv(e,t)}function Ax(e){if(e.tag===13){var t=Wr(e,67108864);t!==null&&Yn(t,e,67108864),Mm(e,67108864)}}var Lu=!0;function CE(e,t,n,i){var s=qt.T;qt.T=null;var a=ve.p;try{ve.p=2,Sm(e,t,n,i)}finally{ve.p=a,qt.T=s}}function RE(e,t,n,i){var s=qt.T;qt.T=null;var a=ve.p;try{ve.p=8,Sm(e,t,n,i)}finally{ve.p=a,qt.T=s}}function Sm(e,t,n,i){if(Lu){var s=Rp(i);if(s===null)Id(e,t,i,Nu,n),Wv(e,i);else if(UE(s,e,t,n,i))i.stopPropagation();else if(Wv(e,i),t&4&&-1<DE.indexOf(e)){for(;s!==null;){var a=Xr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=da(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Wn(r);o.entanglements[1]|=l,r&=~l}zi(a),(Me&6)===0&&(bu=Oi()+500,zl(0,!1))}}break;case 13:o=Wr(a,2),o!==null&&Yn(o,a,2),Xu(),Mm(a,2)}if(a=Rp(i),a===null&&Id(e,t,i,Nu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Id(e,t,i,null,n)}}function Rp(e){return e=zp(e),bm(e)}var Nu=null;function bm(e){if(Nu=null,e=pr(e),e!==null){var t=Tl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Qv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Nu=e,null}function wx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vS()){case ey:return 2;case ny:return 8;case ou:case yS:return 32;case iy:return 268435456;default:return 32}default:return 32}}var Dp=!1,Vs=null,ks=null,Gs=null,Sl=new Map,bl=new Map,Us=[],DE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(e,t){switch(e){case"focusin":case"focusout":Vs=null;break;case"dragenter":case"dragleave":ks=null;break;case"mouseover":case"mouseout":Gs=null;break;case"pointerover":case"pointerout":Sl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(t.pointerId)}}function Wo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Xr(t),t!==null&&Ax(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function UE(e,t,n,i,s){switch(t){case"focusin":return Vs=Wo(Vs,e,t,n,i,s),!0;case"dragenter":return ks=Wo(ks,e,t,n,i,s),!0;case"mouseover":return Gs=Wo(Gs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Sl.set(a,Wo(Sl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,bl.set(a,Wo(bl.get(a)||null,e,t,n,i,s)),!0}return!1}function Cx(e){var t=pr(e.target);if(t!==null){var n=Tl(t);if(n!==null){if(t=n.tag,t===13){if(t=Qv(n),t!==null){e.blockedOn=t,AS(e.priority,function(){if(n.tag===13){var i=qn();i=Ip(i);var s=Wr(n,i);s!==null&&Yn(s,n,i),Mm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function iu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rp(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Yd=i,n.target.dispatchEvent(i),Yd=null}else return t=Xr(n),t!==null&&Ax(t),e.blockedOn=n,!1;t.shift()}return!0}function qv(e,t,n){iu(e)&&n.delete(t)}function LE(){Dp=!1,Vs!==null&&iu(Vs)&&(Vs=null),ks!==null&&iu(ks)&&(ks=null),Gs!==null&&iu(Gs)&&(Gs=null),Sl.forEach(qv),bl.forEach(qv)}function Gc(e,t){e.blockedOn===t&&(e.blockedOn=null,Dp||(Dp=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,LE)))}var Xc=null;function Yv(e){Xc!==e&&(Xc=e,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Xc===e&&(Xc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(bm(i||n)===null)continue;break}var a=Xr(n);a!==null&&(e.splice(t,3),t-=3,cp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function El(e){function t(l){return Gc(l,e)}Vs!==null&&Gc(Vs,e),ks!==null&&Gc(ks,e),Gs!==null&&Gc(Gs,e),Sl.forEach(t),bl.forEach(t);for(var n=0;n<Us.length;n++){var i=Us[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Us.length&&(n=Us[0],n.blockedOn===null);)Cx(n),n.blockedOn===null&&Us.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[In]||null;if(typeof a=="function")r||Yv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[In]||null)o=r.formAction;else if(bm(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Yv(n)}}}function Em(e){this._internalRoot=e}Zu.prototype.render=Em.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(ot(409));var n=t.current,i=qn();Tx(n,i,e,t,null,null)};Zu.prototype.unmount=Em.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),Xu(),t[Gr]=null}};function Zu(e){this._internalRoot=e}Zu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ly();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Us.length&&t!==0&&t<Us[n].priority;n++);Us.splice(n,0,e),n===0&&Cx(e)}};var Zv=Kv.version;if(Zv!=="19.1.1")throw Error(ot(527,Zv,"19.1.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ot(188)):(e=Object.keys(e).join(","),Error(ot(268,e)));return e=uS(t),e=e!==null?jv(e):null,e=e===null?null:e.stateNode,e};var NE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:qt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(qo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!qo.isDisabled&&qo.supportsFiber))try{Al=qo.inject(NE),Xn=qo}catch{}var qo;Ku.createRoot=function(e,t){if(!Jv(e))throw Error(ot(299));var n=!1,i="",s=b_,a=E_,r=T_,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=bx(e,1,!1,null,null,n,i,s,a,r,o,null),e[Gr]=t.current,ym(e),new Em(t)};Ku.hydrateRoot=function(e,t,n){if(!Jv(e))throw Error(ot(299));var i=!1,s="",a=b_,r=E_,o=T_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=bx(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=Ex(null),n=t.current,i=qn(),i=Ip(i),s=Bs(i),s.callback=null,zs(n,s,i),n=i,t.current.lanes=n,Cl(t,n),zi(t),e[Gr]=t.current,ym(e),new Zu(t)};Ku.version="19.1.1"});var Lx=Ms((SR,Ux)=>{"use strict";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(e){console.error(e)}}Dx(),Ux.exports=Rx()});var ut=Q0(bc()),BM=Q0(Lx());var $x=0,e0=1,t1=2;var n0=1,e1=2,pi=3,ps=0,Dn=1,Pn=2,vs=0,Ba=1,i0=2,s0=3,a0=4,n1=5,ia=100,i1=101,s1=102,a1=103,r1=104,o1=200,l1=201,c1=202,u1=203,mh=204,gh=205,h1=206,f1=207,d1=208,p1=209,m1=210,g1=211,v1=212,y1=213,_1=214,zh=0,Fh=1,Hh=2,za=3,Vh=4,kh=5,Gh=6,Xh=7,Wh=0,x1=1,M1=2,ys=0,S1=1,b1=2,E1=3,T1=4,A1=5,w1=6,C1=7;var r0=300,Ga=301,Xa=302,qh=303,Yh=304,fc=306,vh=1e3,na=1001,yh=1002,fi=1003,R1=1004;var dc=1005;var Ti=1006,Zh=1007;var la=1008;var wi=1009,o0=1010,l0=1011,yo=1012,Kh=1013,ca=1014,Vi=1015,_o=1016,Jh=1017,Qh=1018,xo=1020,c0=35902,u0=35899,h0=1021,f0=1022,mi=1023,co=1026,Mo=1027,d0=1028,jh=1029,p0=1030,$h=1031;var tf=1033,pc=33776,mc=33777,gc=33778,vc=33779,ef=35840,nf=35841,sf=35842,af=35843,rf=36196,of=37492,lf=37496,cf=37808,uf=37809,hf=37810,ff=37811,df=37812,pf=37813,mf=37814,gf=37815,vf=37816,yf=37817,_f=37818,xf=37819,Mf=37820,Sf=37821,bf=36492,Ef=36494,Tf=36495,Af=36283,wf=36284,Cf=36285,Rf=36286;var Yl=2300,_h=2301,ph=2302,Ym=2400,Zm=2401,Km=2402;var D1=3200,U1=3201;var m0=0,L1=1,_s="",Cn="srgb",Fa="srgb-linear",Zl="linear",Se="srgb";var Oa=7680;var Jm=519,N1=512,I1=513,O1=514,g0=515,P1=516,B1=517,z1=518,F1=519,Qm=35044,v0=35048;var y0="300 es",Ei=2e3,Kl=2001;var ms=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nx=1234567,Wl=Math.PI/180,uo=180/Math.PI;function So(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[e&255]+yn[e>>8&255]+yn[e>>16&255]+yn[e>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[n&63|128]+yn[n>>8&255]+"-"+yn[n>>16&255]+yn[n>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function _0(e,t){return(e%t+t)%t}function IE(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function OE(e,t,n){return e!==t?(n-e)/(t-e):0}function ql(e,t,n){return(1-n)*e+n*t}function PE(e,t,n,i){return ql(e,t,1-Math.exp(-n*i))}function BE(e,t=1){return t-Math.abs(_0(e,t*2)-t)}function zE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function FE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function HE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function VE(e,t){return e+Math.random()*(t-e)}function kE(e){return e*(.5-Math.random())}function GE(e){e!==void 0&&(Nx=e);let t=Nx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function XE(e){return e*Wl}function WE(e){return e*uo}function qE(e){return(e&e-1)===0&&e!==0}function YE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ZE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function KE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),d=a((t-i)/2),h=r((t-i)/2),p=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*d,l*h,o*c);break;case"YZY":e.set(l*h,o*f,l*d,o*c);break;case"ZXZ":e.set(l*d,l*h,o*f,o*c);break;case"XZX":e.set(o*f,l*g,l*p,o*c);break;case"YXY":e.set(l*p,o*f,l*g,o*c);break;case"ZYZ":e.set(l*g,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function wn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var x0={DEG2RAD:Wl,RAD2DEG:uo,generateUUID:So,clamp:oe,euclideanModulo:_0,mapLinear:IE,inverseLerp:OE,lerp:ql,damp:PE,pingpong:BE,smoothstep:zE,smootherstep:FE,randInt:HE,randFloat:VE,randFloatSpread:kE,seededRandom:GE,degToRad:XE,radToDeg:WE,isPowerOfTwo:qE,ceilPowerOfTwo:YE,floorPowerOfTwo:ZE,setQuaternionFromProperEuler:KE,normalize:wn,denormalize:oo},he=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=a[r+0],p=a[r+1],g=a[r+2],b=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d;return}if(o===1){t[n+0]=h,t[n+1]=p,t[n+2]=g,t[n+3]=b;return}if(d!==b||l!==h||c!==p||f!==g){let m=1-o,u=l*h+c*p+f*g+d*b,v=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let _=Math.sqrt(M),E=Math.atan2(_,u*v);m=Math.sin(m*E)/_,o=Math.sin(o*E)/_}let x=o*v;if(l=l*m+h*x,c=c*m+p*x,f=f*m+g*x,d=d*m+b*x,m===1-o){let _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=a[r],h=a[r+1],p=a[r+2],g=a[r+3];return t[n]=o*g+f*d+l*p-c*h,t[n+1]=l*g+f*h+c*d-o*p,t[n+2]=c*g+f*p+o*h-l*d,t[n+3]=f*g-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(a/2),h=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*f*d+c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d-h*p*g;break;case"YXZ":this._x=h*f*d+c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d+h*p*g;break;case"ZXY":this._x=h*f*d-c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d-h*p*g;break;case"ZYX":this._x=h*f*d-c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d+h*p*g;break;case"YZX":this._x=h*f*d+c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d-h*p*g;break;case"XZY":this._x=h*f*d-c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-n)*f)/c,h=Math.sin(n*f)/c;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ix.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ix.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*f,this.y=i+l*f+o*c-a*d,this.z=s+l*d+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tm.copy(this).projectOnVector(t),this.sub(Tm)}reflect(t){return this.sub(Tm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tm=new Z,Ix=new gs,Jt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],p=i[5],g=i[8],b=s[0],m=s[3],u=s[6],v=s[1],M=s[4],x=s[7],_=s[2],E=s[5],w=s[8];return a[0]=r*b+o*v+l*_,a[3]=r*m+o*M+l*E,a[6]=r*u+o*x+l*w,a[1]=c*b+f*v+d*_,a[4]=c*m+f*M+d*E,a[7]=c*u+f*x+d*w,a[2]=h*b+p*v+g*_,a[5]=h*m+p*M+g*E,a[8]=h*u+p*x+g*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*r-o*c,h=o*l-f*a,p=c*a-r*l,g=n*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*c-f*i)*b,t[2]=(o*i-s*r)*b,t[3]=h*b,t[4]=(f*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=p*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Am.makeScale(t,n)),this}rotate(t){return this.premultiply(Am.makeRotation(-t)),this}translate(t,n){return this.premultiply(Am.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Am=new Jt;function M0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Jl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function H1(){let e=Jl("canvas");return e.style.display="block",e}var Ox={};function ho(e){e in Ox||(Ox[e]=!0,console.warn(e))}function V1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Px=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bx=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JE(){let e={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Se&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Se&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Zl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Fa]:{primaries:t,whitePoint:i,transfer:Zl,toXYZ:Px,fromXYZ:Bx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Px,fromXYZ:Bx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}var fe=JE();function ds(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Kr,xh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Jl("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Jl("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ds(n[i]/255)*255):n[i]=ds(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},QE=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wm(s[r].image)):a.push(wm(s[r]))}else a=wm(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function wm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jE=0,Cm=new Z,Qn=class e extends ms{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=na,s=na,a=Ti,r=la,o=mi,l=wi,c=e.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=So(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cm).x}get height(){return this.source.getSize(Cm).y}get depth(){return this.source.getSize(Cm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==r0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=r0;Qn.DEFAULT_ANISOTROPY=1;var ke=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],g=l[9],b=l[2],m=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(c+1)/2,x=(p+1)/2,_=(u+1)/2,E=(f+h)/4,w=(d+b)/4,R=(g+m)/4;return M>x&&M>_?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=E/i,a=w/i):x>_?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=E/s,a=R/s):_<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),i=w/a,s=R/a),this.set(i,s,a,n),this}let v=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-b)/v,this.z=(h-f)/v,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends ms{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ke(0,0,t,n),this.scissorTest=!1,this.viewport=new ke(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Qn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Mh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ql=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class{constructor(t=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(a,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ju.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ju.copy(i.boundingBox)),Ju.applyMatrix4(t.matrixWorld),this.union(Ju)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vl),Qu.subVectors(this.max,Vl),Jr.subVectors(t.a,Vl),Qr.subVectors(t.b,Vl),jr.subVectors(t.c,Vl),Ks.subVectors(Qr,Jr),Js.subVectors(jr,Qr),Ua.subVectors(Jr,jr);let n=[0,-Ks.z,Ks.y,0,-Js.z,Js.y,0,-Ua.z,Ua.y,Ks.z,0,-Ks.x,Js.z,0,-Js.x,Ua.z,0,-Ua.x,-Ks.y,Ks.x,0,-Js.y,Js.x,0,-Ua.y,Ua.x,0];return!Rm(n,Jr,Qr,jr,Qu)||(n=[1,0,0,0,1,0,0,0,1],!Rm(n,Jr,Qr,jr,Qu))?!1:(ju.crossVectors(Ks,Js),n=[ju.x,ju.y,ju.z],Rm(n,Jr,Qr,jr,Qu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Mi=new Z,Ju=new sa,Jr=new Z,Qr=new Z,jr=new Z,Ks=new Z,Js=new Z,Ua=new Z,Vl=new Z,Qu=new Z,ju=new Z,La=new Z;function Rm(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){La.fromArray(e,a);let o=s.x*Math.abs(La.x)+s.y*Math.abs(La.y)+s.z*Math.abs(La.z),l=t.dot(La),c=n.dot(La),f=i.dot(La);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var $E=new sa,kl=new Z,Dm=new Z,po=class{constructor(t=new Z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):$E.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kl.subVectors(t,this.center);let n=kl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(kl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kl.copy(t.center).add(Dm)),this.expandByPoint(kl.copy(t.center).sub(Dm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cs=new Z,Um=new Z,$u=new Z,Qs=new Z,Lm=new Z,th=new Z,Nm=new Z,bh=class{constructor(t=new Z,n=new Z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=cs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,n),cs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Um.copy(t).add(n).multiplyScalar(.5),$u.copy(n).sub(t).normalize(),Qs.copy(this.origin).sub(Um);let a=t.distanceTo(n)*.5,r=-this.direction.dot($u),o=Qs.dot(this.direction),l=-Qs.dot($u),c=Qs.lengthSq(),f=Math.abs(1-r*r),d,h,p,g;if(f>0)if(d=r*l-o,h=r*o-l,g=a*f,d>=0)if(h>=-g)if(h<=g){let b=1/f;d*=b,h*=b,p=d*(d+r*h+2*o)+h*(r*d+h+2*l)+c}else h=a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Um).addScaledVector($u,h),p}intersectSphere(t,n){cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,n,i,s,a){Lm.subVectors(n,t),th.subVectors(i,t),Nm.crossVectors(Lm,th);let r=this.direction.dot(Nm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Qs.subVectors(this.origin,t);let l=o*this.direction.dot(th.crossVectors(Qs,th));if(l<0)return null;let c=o*this.direction.dot(Lm.cross(Qs));if(c<0||l+c>r)return null;let f=-o*Qs.dot(Nm);return f<0?null:this.at(f/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class e{constructor(t,n,i,s,a,r,o,l,c,f,d,h,p,g,b,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,d,h,p,g,b,m)}set(t,n,i,s,a,r,o,l,c,f,d,h,p,g,b,m){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=h,u[3]=p,u[7]=g,u[11]=b,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),a=1/$r.setFromMatrixColumn(t,1).length(),r=1/$r.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let h=r*f,p=r*d,g=o*f,b=o*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=h-b*c,n[9]=-o*l,n[2]=b-h*c,n[6]=g+p*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*f,p=l*d,g=c*f,b=c*d;n[0]=h+b*o,n[4]=g*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*f,n[9]=-o,n[2]=p*o-g,n[6]=b+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*f,p=l*d,g=c*f,b=c*d;n[0]=h-b*o,n[4]=-r*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=r*f,n[9]=b-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*f,p=r*d,g=o*f,b=o*d;n[0]=l*f,n[4]=g*c-p,n[8]=h*c+b,n[1]=l*d,n[5]=b*c+h,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,g=o*l,b=o*c;n[0]=l*f,n[4]=b-h*d,n[8]=g*d+p,n[1]=d,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*d+g,n[10]=h-b*d}else if(t.order==="XZY"){let h=r*l,p=r*c,g=o*l,b=o*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=h*d+b,n[5]=r*f,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*f,n[10]=b*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tT,t,eT)}lookAt(t,n,i){let s=this.elements;return Kn.subVectors(t,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),js.crossVectors(i,Kn),js.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),js.crossVectors(i,Kn)),js.normalize(),eh.crossVectors(Kn,js),s[0]=js.x,s[4]=eh.x,s[8]=Kn.x,s[1]=js.y,s[5]=eh.y,s[9]=Kn.y,s[2]=js.z,s[6]=eh.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],p=i[13],g=i[2],b=i[6],m=i[10],u=i[14],v=i[3],M=i[7],x=i[11],_=i[15],E=s[0],w=s[4],R=s[8],T=s[12],S=s[1],D=s[5],I=s[9],H=s[13],z=s[2],Y=s[6],Q=s[10],rt=s[14],W=s[3],St=s[7],Et=s[11],mt=s[15];return a[0]=r*E+o*S+l*z+c*W,a[4]=r*w+o*D+l*Y+c*St,a[8]=r*R+o*I+l*Q+c*Et,a[12]=r*T+o*H+l*rt+c*mt,a[1]=f*E+d*S+h*z+p*W,a[5]=f*w+d*D+h*Y+p*St,a[9]=f*R+d*I+h*Q+p*Et,a[13]=f*T+d*H+h*rt+p*mt,a[2]=g*E+b*S+m*z+u*W,a[6]=g*w+b*D+m*Y+u*St,a[10]=g*R+b*I+m*Q+u*Et,a[14]=g*T+b*H+m*rt+u*mt,a[3]=v*E+M*S+x*z+_*W,a[7]=v*w+M*D+x*Y+_*St,a[11]=v*R+M*I+x*Q+_*Et,a[15]=v*T+M*H+x*rt+_*mt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],p=t[14],g=t[3],b=t[7],m=t[11],u=t[15];return g*(+a*l*d-s*c*d-a*o*h+i*c*h+s*o*p-i*l*p)+b*(+n*l*p-n*c*h+a*r*h-s*r*p+s*c*f-a*l*f)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*f-i*c*f)+u*(-s*o*f-n*l*d+n*o*h+s*r*d-i*r*h+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],p=t[11],g=t[12],b=t[13],m=t[14],u=t[15],v=d*m*c-b*h*c+b*l*p-o*m*p-d*l*u+o*h*u,M=g*h*c-f*m*c-g*l*p+r*m*p+f*l*u-r*h*u,x=f*b*c-g*d*c+g*o*p-r*b*p-f*o*u+r*d*u,_=g*d*l-f*b*l-g*o*h+r*b*h+f*o*m-r*d*m,E=n*v+i*M+s*x+a*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=v*w,t[1]=(b*h*a-d*m*a-b*s*p+i*m*p+d*s*u-i*h*u)*w,t[2]=(o*m*a-b*l*a+b*s*c-i*m*c-o*s*u+i*l*u)*w,t[3]=(d*l*a-o*h*a-d*s*c+i*h*c+o*s*p-i*l*p)*w,t[4]=M*w,t[5]=(f*m*a-g*h*a+g*s*p-n*m*p-f*s*u+n*h*u)*w,t[6]=(g*l*a-r*m*a-g*s*c+n*m*c+r*s*u-n*l*u)*w,t[7]=(r*h*a-f*l*a+f*s*c-n*h*c-r*s*p+n*l*p)*w,t[8]=x*w,t[9]=(g*d*a-f*b*a-g*i*p+n*b*p+f*i*u-n*d*u)*w,t[10]=(r*b*a-g*o*a+g*i*c-n*b*c-r*i*u+n*o*u)*w,t[11]=(f*o*a-r*d*a-f*i*c+n*d*c+r*i*p-n*o*p)*w,t[12]=_*w,t[13]=(f*b*s-g*d*s+g*i*h-n*b*h-f*i*m+n*d*m)*w,t[14]=(g*o*s-r*b*s-g*i*l+n*b*l+r*i*m-n*o*m)*w,t[15]=(r*d*s-f*o*s+f*i*l-n*d*l-r*i*h+n*o*h)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,d=o+o,h=a*c,p=a*f,g=a*d,b=r*f,m=r*d,u=o*d,v=l*c,M=l*f,x=l*d,_=i.x,E=i.y,w=i.z;return s[0]=(1-(b+u))*_,s[1]=(p+x)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(h+u))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+M)*w,s[9]=(m-v)*w,s[10]=(1-(h+b))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=$r.set(s[0],s[1],s[2]).length(),r=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/a,f=1/r,d=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,n.setFromRotationMatrix(Si),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,f=2*a/(n-t),d=2*a/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),g,b;if(l)g=a/(r-a),b=r*a/(r-a);else if(o===Ei)g=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Kl)g=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,f=2/(n-t),d=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),g,b;if(l)g=1/(r-a),b=r/(r-a);else if(o===Ei)g=-2/(r-a),b=-(r+a)/(r-a);else if(o===Kl)g=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},$r=new Z,Si=new Ze,tT=new Z(0,0,0),eT=new Z(1,1,1),js=new Z,eh=new Z,Kn=new Z,zx=new Ze,Fx=new gs,Ai=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return zx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zx,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Fx.setFromEuler(this),this.setFromQuaternion(Fx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var jl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nT=0,Hx=new Z,to=new gs,us=new Ze,nh=new Z,Gl=new Z,iT=new Z,sT=new gs,Vx=new Z(1,0,0),kx=new Z(0,1,0),Gx=new Z(0,0,1),Xx={type:"added"},aT={type:"removed"},eo={type:"childadded",child:null},Im={type:"childremoved",child:null},Rn=class e extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new Ai,i=new gs,s=new Z(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Jt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Vx,t)}rotateY(t){return this.rotateOnAxis(kx,t)}rotateZ(t){return this.rotateOnAxis(Gx,t)}translateOnAxis(t,n){return Hx.copy(t).applyQuaternion(this.quaternion),this.position.add(Hx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Vx,t)}translateY(t){return this.translateOnAxis(kx,t)}translateZ(t){return this.translateOnAxis(Gx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?nh.copy(t):nh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Gl,nh,this.up):us.lookAt(nh,Gl,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),to.setFromRotationMatrix(us),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xx),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(aT),Im.child=t,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xx),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,t,iT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,sT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new Z(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new Z,hs=new Z,Om=new Z,fs=new Z,no=new Z,io=new Z,Wx=new Z,Pm=new Z,Bm=new Z,zm=new Z,Fm=new ke,Hm=new ke,Vm=new ke,ea=class e{constructor(t=new Z,n=new Z,i=new Z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),bi.subVectors(t,n),s.cross(bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){bi.subVectors(s,n),hs.subVectors(i,n),Om.subVectors(t,n);let r=bi.dot(bi),o=bi.dot(hs),l=bi.dot(Om),c=hs.dot(hs),f=hs.dot(Om),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,g=(r*f-o*l)*h;return a.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fs.x),l.addScaledVector(r,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Fm.setScalar(0),Hm.setScalar(0),Vm.setScalar(0),Fm.fromBufferAttribute(t,n),Hm.fromBufferAttribute(t,i),Vm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fm,a.x),r.addScaledVector(Hm,a.y),r.addScaledVector(Vm,a.z),r}static isFrontFacing(t,n,i,s){return bi.subVectors(i,n),hs.subVectors(t,n),bi.cross(hs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),bi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;no.subVectors(s,i),io.subVectors(a,i),Pm.subVectors(t,i);let l=no.dot(Pm),c=io.dot(Pm);if(l<=0&&c<=0)return n.copy(i);Bm.subVectors(t,s);let f=no.dot(Bm),d=io.dot(Bm);if(f>=0&&d<=f)return n.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),n.copy(i).addScaledVector(no,r);zm.subVectors(t,a);let p=no.dot(zm),g=io.dot(zm);if(g>=0&&p<=g)return n.copy(a);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(io,o);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return Wx.subVectors(a,s),o=(d-f)/(d-f+(p-g)),n.copy(s).addScaledVector(Wx,o);let u=1/(m+b+h);return r=b*u,o=h*u,n.copy(i).addScaledVector(no,r).addScaledVector(io,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},k1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},ih={h:0,s:0,l:0};function km(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ne=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=fe.workingColorSpace){if(t=_0(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=km(r,a,t+1/3),this.g=km(r,a,t),this.b=km(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,n=Cn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Cn){let i=k1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return fe.workingToColorSpace(_n.copy(this),t),Math.round(oe(_n.r*255,0,255))*65536+Math.round(oe(_n.g*255,0,255))*256+Math.round(oe(_n.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(_n.copy(this),n);let i=_n.r,s=_n.g,a=_n.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=f<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(_n.copy(this),n),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Cn){fe.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,s=_n.b;return t!==Cn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL($s),this.setHSL($s.h+t,$s.s+n,$s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL($s),t.getHSL(ih);let i=ql($s.h,ih.h,n),s=ql($s.s,ih.s,n),a=ql($s.l,ih.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ne;ne.NAMES=k1;var rT=0,aa=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=So(),this.name="",this.type="Material",this.blending=Ba,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ba&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mh&&(i.blendSrc=this.blendSrc),this.blendDst!==gh&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==za&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$l=class extends aa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new Z,sh=new he,oT=0,Mn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oT++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Qm,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sh.fromBufferAttribute(this,n),sh.applyMatrix3(t),this.setXY(n,sh.x,sh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix3(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix4(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyNormalMatrix(t),this.setXYZ(n,je.x,je.y,je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.transformDirection(t),this.setXYZ(n,je.x,je.y,je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=oo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=wn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=oo(n,this.array)),n}setX(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=oo(n,this.array)),n}setY(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=oo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=oo(n,this.array)),n}setW(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array),a=wn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qm&&(t.usage=this.usage),t}};var tc=class extends Mn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ec=class extends Mn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var hi=class extends Mn{constructor(t,n,i){super(new Float32Array(t),n,i)}},lT=0,ui=new Ze,Gm=new Rn,so=new Z,Jn=new sa,Xl=new sa,un=new Z,di=class e extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?ec:tc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Jt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,n,i){return ui.makeTranslation(t,n,i),this.applyMatrix4(ui),this}scale(t,n,i){return ui.makeScale(t,n,i),this.applyMatrix4(ui),this}lookAt(t){return Gm.lookAt(t),Gm.updateMatrix(),this.applyMatrix4(Gm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Jn.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Xl.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Jn.min,Xl.min),Jn.expandByPoint(un),un.addVectors(Jn.max,Xl.max),Jn.expandByPoint(un)):(Jn.expandByPoint(Xl.min),Jn.expandByPoint(Xl.max))}Jn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(so.fromBufferAttribute(t,c),un.add(so)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new Z,l[R]=new Z;let c=new Z,f=new Z,d=new Z,h=new he,p=new he,g=new he,b=new Z,m=new Z;function u(R,T,S){c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,T),d.fromBufferAttribute(i,S),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,S),f.sub(c),d.sub(c),p.sub(h),g.sub(h);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(b.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(D),o[R].add(b),o[T].add(b),o[S].add(b),l[R].add(m),l[T].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,T=v.length;R<T;++R){let S=v[R],D=S.start,I=S.count;for(let H=D,z=D+I;H<z;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new Z,x=new Z,_=new Z,E=new Z;function w(R){_.fromBufferAttribute(s,R),E.copy(_);let T=o[R];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),x.crossVectors(E,T);let D=x.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,T=v.length;R<T;++R){let S=v[R],D=S.start,I=S.count;for(let H=D,z=D+I;H<z;H+=3)w(t.getX(H+0)),w(t.getX(H+1)),w(t.getX(H+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new Z,a=new Z,r=new Z,o=new Z,l=new Z,c=new Z,f=new Z,d=new Z;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),b=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,m),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)un.fromBufferAttribute(t,n),un.normalize(),t.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*f;for(let u=0;u<f;u++)h[g++]=c[p++]}return new Mn(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],d=a[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qx=new Ze,Na=new bh,ah=new po,Yx=new Z,rh=new Z,oh=new Z,lh=new Z,Xm=new Z,ch=new Z,Zx=new Z,uh=new Z,Sn=class extends Rn{constructor(t=new di,n=new $l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){ch.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],d=a[l];f!==0&&(Xm.fromBufferAttribute(d,t),r?ch.addScaledVector(Xm,f):ch.addScaledVector(Xm.sub(n),f))}n.add(ch)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ah.copy(i.boundingSphere),ah.applyMatrix4(a),Na.copy(t.ray).recast(t.near),!(ah.containsPoint(Na.origin)===!1&&(Na.intersectSphere(ah,Yx)===null||Na.origin.distanceToSquared(Yx)>(t.far-t.near)**2))&&(qx.copy(a).invert(),Na.copy(t.ray).applyMatrix4(qx),!(i.boundingBox!==null&&Na.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Na)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,b=h.length;g<b;g++){let m=h[g],u=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,_=M;x<_;x+=3){let E=o.getX(x),w=o.getX(x+1),R=o.getX(x+2);s=hh(this,u,t,i,c,f,d,E,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=hh(this,r,t,i,c,f,d,v,M,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,b=h.length;g<b;g++){let m=h[g],u=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,_=M;x<_;x+=3){let E=x,w=x+1,R=x+2;s=hh(this,u,t,i,c,f,d,E,w,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,u=b;m<u;m+=3){let v=m,M=m+1,x=m+2;s=hh(this,r,t,i,c,f,d,v,M,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function cT(e,t,n,i,s,a,r,o){let l;if(t.side===Dn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ps,o),l===null)return null;uh.copy(o),uh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uh);return c<n.near||c>n.far?null:{distance:c,point:uh.clone(),object:e}}function hh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,rh),e.getVertexPosition(l,oh),e.getVertexPosition(c,lh);let f=cT(e,t,n,i,rh,oh,lh,Zx);if(f){let d=new Z;ea.getBarycoord(Zx,rh,oh,lh,d),s&&(f.uv=ea.getInterpolatedAttribute(s,o,l,c,d,new he)),a&&(f.uv1=ea.getInterpolatedAttribute(a,o,l,c,d,new he)),r&&(f.normal=ea.getInterpolatedAttribute(r,o,l,c,d,new Z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Z,materialIndex:0};ea.getNormal(rh,oh,lh,h.normal),f.face=h,f.barycoord=d}return f}var mo=class e extends di{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(f,3)),this.setAttribute("uv",new hi(d,2));function g(b,m,u,v,M,x,_,E,w,R,T){let S=x/w,D=_/R,I=x/2,H=_/2,z=E/2,Y=w+1,Q=R+1,rt=0,W=0,St=new Z;for(let Et=0;Et<Q;Et++){let mt=Et*D-H;for(let Xt=0;Xt<Y;Xt++){let Ft=Xt*S-I;St[b]=Ft*v,St[m]=mt*M,St[u]=z,c.push(St.x,St.y,St.z),St[b]=0,St[m]=0,St[u]=E>0?1:-1,f.push(St.x,St.y,St.z),d.push(Xt/w),d.push(1-Et/R),rt+=1}}for(let Et=0;Et<R;Et++)for(let mt=0;mt<w;mt++){let Xt=h+mt+Y*Et,Ft=h+mt+Y*(Et+1),Qt=h+(mt+1)+Y*(Et+1),Zt=h+(mt+1)+Y*Et;l.push(Xt,Ft,Zt),l.push(Ft,Qt,Zt),W+=6}o.addGroup(p,W,T),p+=W,h+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wa(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=Wa(e[n]);for(let s in i)t[s]=i[s]}return t}function uT(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function S0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var G1={clone:Wa,merge:bn},hT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends aa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hT,this.fragmentShader=fT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wa(t.uniforms),this.uniformsGroups=uT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},nc=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ta=new Z,Kx=new he,Jx=new he,xn=class extends nc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ta.x,ta.y).multiplyScalar(-t/ta.z),ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ta.x,ta.y).multiplyScalar(-t/ta.z)}getViewSize(t,n){return this.getViewBounds(t,Kx,Jx),n.subVectors(Jx,Kx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Wl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ao=-90,ro=1,Eh=class extends Rn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(ao,ro,t,n);s.layers=this.layers,this.add(s);let a=new xn(ao,ro,t,n);a.layers=this.layers,this.add(a);let r=new xn(ao,ro,t,n);r.layers=this.layers,this.add(r);let o=new xn(ao,ro,t,n);o.layers=this.layers,this.add(o);let l=new xn(ao,ro,t,n);l.layers=this.layers,this.add(l);let c=new xn(ao,ro,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ic=class extends Qn{constructor(t=[],n=Ga,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends Hi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ic(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mo(5,5,5),a=new jn({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:vs});a.uniforms.tEquirect.value=n;let r=new Sn(s,a),o=n.minFilter;return n.minFilter===la&&(n.minFilter=Ti),new Eh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Pa=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dT={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let m=n.getJointPose(b,i),u=this._getHandJoint(c,b);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dT)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Pa;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ha=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Wm=new Z,pT=new Z,mT=new Jt,Fi=class{constructor(t=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Wm.subVectors(i,n).cross(pT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Wm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||mT.getNormalMatrix(t),s=this.coplanarPoint(Wm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ia=new po,gT=new he(.5,.5),fh=new Z,vo=class{constructor(t=new Fi,n=new Fi,i=new Fi,s=new Fi,a=new Fi,r=new Fi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ei,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],d=a[5],h=a[6],p=a[7],g=a[8],b=a[9],m=a[10],u=a[11],v=a[12],M=a[13],x=a[14],_=a[15];if(s[0].setComponents(c-r,p-f,u-g,_-v).normalize(),s[1].setComponents(c+r,p+f,u+g,_+v).normalize(),s[2].setComponents(c+o,p+d,u+b,_+M).normalize(),s[3].setComponents(c-o,p-d,u-b,_-M).normalize(),i)s[4].setComponents(l,h,m,x).normalize(),s[5].setComponents(c-l,p-h,u-m,_-x).normalize();else if(s[4].setComponents(c-l,p-h,u-m,_-x).normalize(),n===Ei)s[5].setComponents(c+l,p+h,u+m,_+x).normalize();else if(n===Kl)s[5].setComponents(l,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ia.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(t){Ia.center.set(0,0,0);let n=gT.distanceTo(t.center);return Ia.radius=.7071067811865476+n,Ia.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(fh.x=s.normal.x>0?t.max.x:t.min.x,fh.y=s.normal.y>0?t.max.y:t.min.y,fh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends Qn{constructor(t,n,i=ca,s,a,r,o=fi,l=fi,c,f=co,d=1){if(f!==co&&f!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ac=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var rc=class e extends di{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=n/l,p=[],g=[],b=[],m=[];for(let u=0;u<f;u++){let v=u*h-r;for(let M=0;M<c;M++){let x=M*d-a;g.push(x,-v,0),b.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let M=v+c*u,x=v+c*(u+1),_=v+1+c*(u+1),E=v+1+c*u;p.push(M,x,E),p.push(x,_,E)}this.setIndex(p),this.setAttribute("position",new hi(g,3)),this.setAttribute("normal",new hi(b,3)),this.setAttribute("uv",new hi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var oc=class extends aa{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=m0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ah=class extends aa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wh=class extends aa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function vT(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Va=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends Va{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ym,endingEnd:Ym}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zm:a=t,o=2*n-i;break;case Km:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zm:r=t,l=2*i-n;break;case Km:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),b=g*g,m=b*g,u=-h*m+2*h*b-h*g,v=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*g+1,M=(-1-p)*m+(1.5+p)*b+.5*g,x=p*m-p*b;for(let _=0;_!==o;++_)a[_]=u*r[f+_]+v*r[c+_]+M*r[l+_]+x*r[d+_];return a}},Rh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),d=1-f;for(let h=0;h!==o;++h)a[h]=r[c+h]*d+r[l+h]*f;return a}},Dh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dh(n,this.TimeBufferType),this.values=dh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:dh(t.times,Array),values:dh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Yl:n=this.InterpolantFactoryMethodDiscrete;break;case _h:n=this.InterpolantFactoryMethodLinear;break;case ph:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yl;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&vT(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ph,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let b=n[d+g];if(b!==n[h+g]||b!==n[p+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,h=r*i;for(let p=0;p!==i;++p)n[h+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=_h;var ra=class extends $n{constructor(t,n,i){super(t,n,i)}};ra.prototype.ValueTypeName="bool";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=Yl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Uh.prototype.ValueTypeName="color";var Lh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Lh.prototype.ValueTypeName="number";var Nh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)gs.slerpFlat(a,0,r,c-o,r,c,l);return a}},lc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};lc.prototype.ValueTypeName="quaternion";lc.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends $n{constructor(t,n,i){super(t,n,i)}};oa.prototype.ValueTypeName="string";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=Yl;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Ih.prototype.ValueTypeName="vector";var Oh=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X1=new Oh,Ph=class{constructor(t){this.manager=t!==void 0?t:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var cc=class extends Rn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var qm=new Ze,Qx=new Z,jx=new Z,jm=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Qx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qx),jx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(jx),n.updateMatrixWorld(),qm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qm,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ka=class extends nc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},$m=class extends jm{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uc=class extends cc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new $m}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hc=class extends cc{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bh=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var b0="\\[\\]\\.:\\/",yT=new RegExp("["+b0+"]","g"),E0="[^"+b0+"]",_T="[^"+b0.replace("\\.","")+"]",xT=/((?:WC+[\/:])*)/.source.replace("WC",E0),MT=/(WCOD+)?/.source.replace("WCOD",_T),ST=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",E0),bT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",E0),ET=new RegExp("^"+xT+MT+ST+bT+"$"),TT=["material","materials","bones","map"],t0=class{constructor(t,n,i){let s=i||Ne.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ne=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yT,"")}static parseTrackName(t){let n=ET.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);TT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=t0;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bR=new Float32Array(1);function T0(e,t,n,i){let s=AT(i);switch(n){case h0:return e*t;case d0:return e*t/s.components*s.byteLength;case jh:return e*t/s.components*s.byteLength;case p0:return e*t*2/s.components*s.byteLength;case $h:return e*t*2/s.components*s.byteLength;case f0:return e*t*3/s.components*s.byteLength;case mi:return e*t*4/s.components*s.byteLength;case tf:return e*t*4/s.components*s.byteLength;case pc:case mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gc:case vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nf:case af:return Math.max(e,16)*Math.max(t,8)/4;case ef:case sf:return Math.max(e,8)*Math.max(t,8)/2;case rf:case of:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ff:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case df:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case yf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _f:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Mf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bf:case Ef:case Tf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Af:case wf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Cf:case Rf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function AT(e){switch(e){case wi:case o0:return{byteLength:1,components:1};case yo:case l0:case _o:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case ca:case Kh:case Vi:return{byteLength:4,components:1};case c0:case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function CT(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,f);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],b=d[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++h,d[h]=b)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let b=d[p];e.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var RT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DT=`#ifdef USE_ALPHAHASH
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
#endif`,UT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,IT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OT=`#ifdef USE_AOMAP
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
#endif`,PT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,zT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,VT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kT=`#ifdef USE_IRIDESCENCE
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
#endif`,GT=`#ifdef USE_BUMPMAP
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
#endif`,XT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ZT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,KT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jT=`#define PI 3.141592653589793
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
} // validated`,$T=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tA=`vec3 transformedNormal = objectNormal;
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
#endif`,eA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aA="gl_FragColor = linearToOutputTexel( gl_FragColor );",rA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oA=`#ifdef USE_ENVMAP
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
#endif`,lA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cA=`#ifdef USE_ENVMAP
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
#endif`,uA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hA=`#ifdef USE_ENVMAP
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
#endif`,fA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gA=`#ifdef USE_GRADIENTMAP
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
}`,vA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_A=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xA=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,MA=`#ifdef USE_ENVMAP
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
#endif`,SA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AA=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,wA=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,CA=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,RA=`#if defined( RE_IndirectDiffuse )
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
#endif`,DA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,UA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,PA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zA=`#if defined( USE_POINTS_UV )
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
#endif`,FA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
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
#endif`,WA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,YA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ZA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,QA=`#ifdef USE_NORMALMAP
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
#endif`,jA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,s2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,h2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,f2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m2=`#ifdef USE_SKINNING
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
#endif`,g2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M2=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S2=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b2=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R2=`uniform sampler2D t2D;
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
}`,D2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`#include <common>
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
}`,O2=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,P2=`#define DISTANCE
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
}`,B2=`#define DISTANCE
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
}`,z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`uniform float scale;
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
}`,V2=`uniform vec3 diffuse;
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
}`,k2=`#include <common>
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
}`,G2=`uniform vec3 diffuse;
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
}`,X2=`#define LAMBERT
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
}`,W2=`#define LAMBERT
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
}`,q2=`#define MATCAP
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
}`,Y2=`#define MATCAP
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
}`,Z2=`#define NORMAL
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
}`,K2=`#define NORMAL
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
}`,J2=`#define PHONG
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
}`,Q2=`#define PHONG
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
}`,j2=`#define STANDARD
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
}`,$2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,tw=`#define TOON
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
}`,ew=`#define TOON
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
}`,nw=`uniform float size;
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
}`,iw=`uniform vec3 diffuse;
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
}`,sw=`#include <common>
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
}`,aw=`uniform vec3 color;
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
}`,rw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,ow=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:RT,alphahash_pars_fragment:DT,alphamap_fragment:UT,alphamap_pars_fragment:LT,alphatest_fragment:NT,alphatest_pars_fragment:IT,aomap_fragment:OT,aomap_pars_fragment:PT,batching_pars_vertex:BT,batching_vertex:zT,begin_vertex:FT,beginnormal_vertex:HT,bsdfs:VT,iridescence_fragment:kT,bumpmap_pars_fragment:GT,clipping_planes_fragment:XT,clipping_planes_pars_fragment:WT,clipping_planes_pars_vertex:qT,clipping_planes_vertex:YT,color_fragment:ZT,color_pars_fragment:KT,color_pars_vertex:JT,color_vertex:QT,common:jT,cube_uv_reflection_fragment:$T,defaultnormal_vertex:tA,displacementmap_pars_vertex:eA,displacementmap_vertex:nA,emissivemap_fragment:iA,emissivemap_pars_fragment:sA,colorspace_fragment:aA,colorspace_pars_fragment:rA,envmap_fragment:oA,envmap_common_pars_fragment:lA,envmap_pars_fragment:cA,envmap_pars_vertex:uA,envmap_physical_pars_fragment:MA,envmap_vertex:hA,fog_vertex:fA,fog_pars_vertex:dA,fog_fragment:pA,fog_pars_fragment:mA,gradientmap_pars_fragment:gA,lightmap_pars_fragment:vA,lights_lambert_fragment:yA,lights_lambert_pars_fragment:_A,lights_pars_begin:xA,lights_toon_fragment:SA,lights_toon_pars_fragment:bA,lights_phong_fragment:EA,lights_phong_pars_fragment:TA,lights_physical_fragment:AA,lights_physical_pars_fragment:wA,lights_fragment_begin:CA,lights_fragment_maps:RA,lights_fragment_end:DA,logdepthbuf_fragment:UA,logdepthbuf_pars_fragment:LA,logdepthbuf_pars_vertex:NA,logdepthbuf_vertex:IA,map_fragment:OA,map_pars_fragment:PA,map_particle_fragment:BA,map_particle_pars_fragment:zA,metalnessmap_fragment:FA,metalnessmap_pars_fragment:HA,morphinstance_vertex:VA,morphcolor_vertex:kA,morphnormal_vertex:GA,morphtarget_pars_vertex:XA,morphtarget_vertex:WA,normal_fragment_begin:qA,normal_fragment_maps:YA,normal_pars_fragment:ZA,normal_pars_vertex:KA,normal_vertex:JA,normalmap_pars_fragment:QA,clearcoat_normal_fragment_begin:jA,clearcoat_normal_fragment_maps:$A,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:a2,dithering_fragment:r2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:h2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:y2,specularmap_pars_fragment:_2,tonemapping_fragment:x2,tonemapping_pars_fragment:M2,transmission_fragment:S2,transmission_pars_fragment:b2,uv_pars_fragment:E2,uv_pars_vertex:T2,uv_vertex:A2,worldpos_vertex:w2,background_vert:C2,background_frag:R2,backgroundCube_vert:D2,backgroundCube_frag:U2,cube_vert:L2,cube_frag:N2,depth_vert:I2,depth_frag:O2,distanceRGBA_vert:P2,distanceRGBA_frag:B2,equirect_vert:z2,equirect_frag:F2,linedashed_vert:H2,linedashed_frag:V2,meshbasic_vert:k2,meshbasic_frag:G2,meshlambert_vert:X2,meshlambert_frag:W2,meshmatcap_vert:q2,meshmatcap_frag:Y2,meshnormal_vert:Z2,meshnormal_frag:K2,meshphong_vert:J2,meshphong_frag:Q2,meshphysical_vert:j2,meshphysical_frag:$2,meshtoon_vert:tw,meshtoon_frag:ew,points_vert:nw,points_frag:iw,shadow_vert:sw,shadow_frag:aw,sprite_vert:rw,sprite_frag:ow},wt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ki={basic:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ne(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:bn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:bn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:bn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ne(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:bn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:bn([wt.points,wt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:bn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:bn([wt.common,wt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:bn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:bn([wt.sprite,wt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:bn([wt.common,wt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:bn([wt.lights,wt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Df={r:0,b:0,g:0},qa=new Ai,lw=new Ze;function cw(e,t,n,i,s,a,r){let o=new ne(0),l=a===!0?0:1,c,f,d=null,h=0,p=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?n:t).get(x)),x}function b(M){let x=!1,_=g(M);_===null?u(o,l):_&&_.isColor&&(u(_,1),x=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===fc)?(f===void 0&&(f=new Sn(new mo(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Wa(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qa.copy(x.backgroundRotation),qa.x*=-1,qa.y*=-1,qa.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qa.y*=-1,qa.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(lw.makeRotationFromEuler(qa)),f.material.toneMapped=fe.getTransfer(_.colorSpace)!==Se,(d!==_||h!==_.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,d=_,h=_.version,p=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Sn(new rc(2,2),new jn({name:"BackgroundMaterial",uniforms:Wa(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,p=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,x){M.getRGB(Df,S0(e)),i.buffers.color.setClear(Df.r,Df.g,Df.b,x,r)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:b,addToRenderList:m,dispose:v}}function uw(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(S,D,I,H,z){let Y=!1,Q=d(H,I,D);a!==Q&&(a=Q,c(a.object)),Y=p(S,H,I,z),Y&&g(S,H,I,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(S,D,I,H),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function f(S){return e.deleteVertexArray(S)}function d(S,D,I){let H=I.wireframe===!0,z=i[S.id];z===void 0&&(z={},i[S.id]=z);let Y=z[D.id];Y===void 0&&(Y={},z[D.id]=Y);let Q=Y[H];return Q===void 0&&(Q=h(l()),Y[H]=Q),Q}function h(S){let D=[],I=[],H=[];for(let z=0;z<n;z++)D[z]=0,I[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,D,I,H){let z=a.attributes,Y=D.attributes,Q=0,rt=I.getAttributes();for(let W in rt)if(rt[W].location>=0){let Et=z[W],mt=Y[W];if(mt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),Et===void 0||Et.attribute!==mt||mt&&Et.data!==mt.data)return!0;Q++}return a.attributesNum!==Q||a.index!==H}function g(S,D,I,H){let z={},Y=D.attributes,Q=0,rt=I.getAttributes();for(let W in rt)if(rt[W].location>=0){let Et=Y[W];Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor));let mt={};mt.attribute=Et,Et&&Et.data&&(mt.data=Et.data),z[W]=mt,Q++}a.attributes=z,a.attributesNum=Q,a.index=H}function b(){let S=a.newAttributes;for(let D=0,I=S.length;D<I;D++)S[D]=0}function m(S){u(S,0)}function u(S,D){let I=a.newAttributes,H=a.enabledAttributes,z=a.attributeDivisors;I[S]=1,H[S]===0&&(e.enableVertexAttribArray(S),H[S]=1),z[S]!==D&&(e.vertexAttribDivisor(S,D),z[S]=D)}function v(){let S=a.newAttributes,D=a.enabledAttributes;for(let I=0,H=D.length;I<H;I++)D[I]!==S[I]&&(e.disableVertexAttribArray(I),D[I]=0)}function M(S,D,I,H,z,Y,Q){Q===!0?e.vertexAttribIPointer(S,D,I,z,Y):e.vertexAttribPointer(S,D,I,H,z,Y)}function x(S,D,I,H){b();let z=H.attributes,Y=I.getAttributes(),Q=D.defaultAttributeValues;for(let rt in Y){let W=Y[rt];if(W.location>=0){let St=z[rt];if(St===void 0&&(rt==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),rt==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),St!==void 0){let Et=St.normalized,mt=St.itemSize,Xt=t.get(St);if(Xt===void 0)continue;let Ft=Xt.buffer,Qt=Xt.type,Zt=Xt.bytesPerElement,nt=Qt===e.INT||Qt===e.UNSIGNED_INT||St.gpuType===Kh;if(St.isInterleavedBufferAttribute){let lt=St.data,bt=lt.stride,Ht=St.offset;if(lt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)u(W.location+Bt,lt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let Bt=0;Bt<W.locationSize;Bt++)M(W.location+Bt,mt/W.locationSize,Qt,Et,bt*Zt,(Ht+mt/W.locationSize*Bt)*Zt,nt)}else{if(St.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)u(W.location+lt,St.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let lt=0;lt<W.locationSize;lt++)M(W.location+lt,mt/W.locationSize,Qt,Et,mt*Zt,mt/W.locationSize*lt*Zt,nt)}}else if(Q!==void 0){let Et=Q[rt];if(Et!==void 0)switch(Et.length){case 2:e.vertexAttrib2fv(W.location,Et);break;case 3:e.vertexAttrib3fv(W.location,Et);break;case 4:e.vertexAttrib4fv(W.location,Et);break;default:e.vertexAttrib1fv(W.location,Et)}}}}v()}function _(){R();for(let S in i){let D=i[S];for(let I in D){let H=D[I];for(let z in H)f(H[z].object),delete H[z];delete D[I]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let I in D){let H=D[I];for(let z in H)f(H[z].object),delete H[z];delete D[I]}delete i[S.id]}function w(S){for(let D in i){let I=i[D];if(I[S.id]===void 0)continue;let H=I[S.id];for(let z in H)f(H[z].object),delete H[z];delete I[S.id]}}function R(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function hw(e,t,n){let i;function s(c){i=c}function a(c,f){e.drawArrays(i,c,f),n.update(f,i,1)}function r(c,f,d){d!==0&&(e.drawArraysInstanced(i,c,f,d),n.update(f,i,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];n.update(p,i,1)}function l(c,f,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],f[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,d);let g=0;for(let b=0;b<d;b++)g+=f[b]*h[b];n.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fw(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==mi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let R=w===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==wi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vi&&!R)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:_,maxSamples:E}}function dw(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Fi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){n=f(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,u=e.get(d);if(!s||g===null||g.length===0||a&&!m)a?f(null):c();else{let v=a?0:i,M=v*4,x=u.clippingState||null;l.value=x,x=f(g,h,M,p);for(let _=0;_!==M;++_)x[_]=n[_];u.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,h,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let u=p+b*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,x=p;M!==b;++M,x+=4)r.copy(d[M]).applyMatrix4(v,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function pw(e){let t=new WeakMap;function n(r,o){return o===qh?r.mapping=Ga:o===Yh&&(r.mapping=Xa),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===qh||o===Yh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Th(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Eo=4,W1=[.125,.215,.35,.446,.526,.582],Ka=20,A0=new ka,q1=new ne,w0=null,C0=0,R0=0,D0=!1,Za=(1+Math.sqrt(5))/2,bo=1/Za,Y1=[new Z(-Za,bo,0),new Z(Za,bo,0),new Z(-bo,0,Za),new Z(bo,0,Za),new Z(0,Za,-bo),new Z(0,Za,bo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],mw=new Z,Nf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=mw}=a;w0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),R0=this._renderer.getActiveMipmapLevel(),D0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(w0,C0,R0),this._renderer.xr.enabled=D0,t.scissorTest=!1,Uf(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ga||t.mapping===Xa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),w0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),R0=this._renderer.getActiveMipmapLevel(),D0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:_o,format:mi,colorSpace:Fa,depthBuffer:!1},s=Z1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gw(a)),this._blurMaterial=vw(a,t,n)}return s}_compileMaterial(t){let n=new Sn(this._lodPlanes[0],t);this._renderer.compile(n,A0)}_sceneToCubeUV(t,n,i,s,a){let l=new xn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(q1),d.toneMapping=ys,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let b=new $l({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Sn(new mo,b),u=!1,v=t.background;v?v.isColor&&(b.color.copy(v),t.background=null,u=!0):(b.color.copy(q1),u=!0);for(let M=0;M<6;M++){let x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[M],a.y,a.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[M]));let _=this._cubeSize;Uf(s,x*_,M>2?_:0,_,_),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=v}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Ga||t.mapping===Xa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=J1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Sn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Uf(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,A0)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Y1[(s-a-1)%Y1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Sn(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ka-1),b=a/g,m=isFinite(a)?1+Math.floor(f*b):Ka;m>Ka&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ka}`);let u=[],v=0;for(let w=0;w<Ka;++w){let R=w/b,T=Math.exp(-R*R/2);u.push(T),w===0?v+=T:w<m&&(v+=2*T)}for(let w=0;w<u.length;w++)u[w]=u[w]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let x=this._sizeLods[s],_=3*x*(s>M-Eo?s-M+Eo:0),E=4*(this._cubeSize-x);Uf(n,_,E,3*x,2*x),l.setRenderTarget(n),l.render(d,A0)}};function gw(e){let t=[],n=[],i=[],s=e,a=e-Eo+1+W1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-Eo?l=W1[r-e+Eo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,g=6,b=3,m=2,u=1,v=new Float32Array(b*g*p),M=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,R=E>2?0:-1,T=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(T,b*g*E),M.set(h,m*g*E);let S=[E,E,E,E,E,E];x.set(S,u*g*E)}let _=new di;_.setAttribute("position",new Mn(v,b)),_.setAttribute("uv",new Mn(M,m)),_.setAttribute("faceIndex",new Mn(x,u)),t.push(_),s>Eo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Z1(e,t,n){let i=new Hi(e,t,n);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uf(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function vw(e,t,n){let i=new Float32Array(Ka),s=new Z(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:H0(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function K1(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:H0(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function J1(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:H0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function H0(){return`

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
	`}function yw(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qh||l===Yh,f=l===Ga||l===Xa;if(c||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new Nf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Nf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function _w(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xw(e,t,n,i){let s={},a=new WeakMap;function r(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete s[h.id];let p=a.get(h);p&&(t.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,n.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,b=0;if(p!==null){let v=p.array;b=p.version;for(let M=0,x=v.length;M<x;M+=3){let _=v[M+0],E=v[M+1],w=v[M+2];h.push(_,E,E,w,w,_)}}else if(g!==void 0){let v=g.array;b=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){let _=M+0,E=M+1,w=M+2;h.push(_,E,E,w,w,_)}}else return;let m=new(M0(h)?ec:tc)(h,1);m.version=b;let u=a.get(d);u&&t.remove(u),a.set(d,m)}function f(d){let h=a.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function Mw(e,t,n){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,a,h*r),n.update(p,i,1)}function c(h,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,h*r,g),n.update(p,i,g))}function f(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];n.update(m,i,1)}function d(h,p,g,b){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)c(h[u]/r,p[u],b[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,b,0,g);let u=0;for(let v=0;v<g;v++)u+=p[v]*b[v];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Sw(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function bw(e,t,n){let i=new WeakMap,s=new ke;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),b===!0&&(M=3);let x=o.attributes.position.count*M,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*_*4*d),w=new Ql(E,x,_,d);w.type=Vi,w.needsUpdate=!0;let R=M*4;for(let S=0;S<d;S++){let D=m[S],I=u[S],H=v[S],z=x*_*4*S;for(let Y=0;Y<D.count;Y++){let Q=Y*R;p===!0&&(s.fromBufferAttribute(D,Y),E[z+Q+0]=s.x,E[z+Q+1]=s.y,E[z+Q+2]=s.z,E[z+Q+3]=0),g===!0&&(s.fromBufferAttribute(I,Y),E[z+Q+4]=s.x,E[z+Q+5]=s.y,E[z+Q+6]=s.z,E[z+Q+7]=0),b===!0&&(s.fromBufferAttribute(H,Y),E[z+Q+8]=s.x,E[z+Q+9]=s.y,E[z+Q+10]=s.z,E[z+Q+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new he(x,_)},i.set(o,h),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function Ew(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var mM=new Qn,Q1=new sc(1,1),gM=new Ql,vM=new Sh,yM=new ic,j1=[],$1=[],tM=new Float32Array(16),eM=new Float32Array(9),nM=new Float32Array(4);function wo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=j1[s];if(a===void 0&&(a=new Float32Array(s),j1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function If(e,t){let n=$1[t];n===void 0&&(n=new Int32Array(t),$1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Tw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Aw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function ww(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function Cw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function Rw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;nM.set(i),e.uniformMatrix2fv(this.addr,!1,nM),an(n,i)}}function Dw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;eM.set(i),e.uniformMatrix3fv(this.addr,!1,eM),an(n,i)}}function Uw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;tM.set(i),e.uniformMatrix4fv(this.addr,!1,tM),an(n,i)}}function Lw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Nw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Iw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Ow(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function Pw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function zw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function Fw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function Hw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(Q1.compareFunction=g0,a=Q1):a=mM,n.setTexture2D(t||a,s)}function Vw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||vM,s)}function kw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||yM,s)}function Gw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||gM,s)}function Xw(e){switch(e){case 5126:return Tw;case 35664:return Aw;case 35665:return ww;case 35666:return Cw;case 35674:return Rw;case 35675:return Dw;case 35676:return Uw;case 5124:case 35670:return Lw;case 35667:case 35671:return Nw;case 35668:case 35672:return Iw;case 35669:case 35673:return Ow;case 5125:return Pw;case 36294:return Bw;case 36295:return zw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return Gw}}function Ww(e,t){e.uniform1fv(this.addr,t)}function qw(e,t){let n=wo(t,this.size,2);e.uniform2fv(this.addr,n)}function Yw(e,t){let n=wo(t,this.size,3);e.uniform3fv(this.addr,n)}function Zw(e,t){let n=wo(t,this.size,4);e.uniform4fv(this.addr,n)}function Kw(e,t){let n=wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Jw(e,t){let n=wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qw(e,t){let n=wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jw(e,t){e.uniform1iv(this.addr,t)}function $w(e,t){e.uniform2iv(this.addr,t)}function tC(e,t){e.uniform3iv(this.addr,t)}function eC(e,t){e.uniform4iv(this.addr,t)}function nC(e,t){e.uniform1uiv(this.addr,t)}function iC(e,t){e.uniform2uiv(this.addr,t)}function sC(e,t){e.uniform3uiv(this.addr,t)}function aC(e,t){e.uniform4uiv(this.addr,t)}function rC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||mM,a[r])}function oC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||vM,a[r])}function lC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||yM,a[r])}function cC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||gM,a[r])}function uC(e){switch(e){case 5126:return Ww;case 35664:return qw;case 35665:return Yw;case 35666:return Zw;case 35674:return Kw;case 35675:return Jw;case 35676:return Qw;case 5124:case 35670:return jw;case 35667:case 35671:return $w;case 35668:case 35672:return tC;case 35669:case 35673:return eC;case 5125:return nC;case 36294:return iC;case 36295:return sC;case 36296:return aC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return oC;case 35680:case 36300:case 36308:case 36293:return lC;case 36289:case 36303:case 36311:case 36292:return cC}}var L0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Xw(n.type)}},N0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uC(n.type)}},I0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},U0=/(\w+)(\])?(\[|\.)?/g;function iM(e,t){e.seq.push(t),e.map[t.id]=t}function hC(e,t,n){let i=e.name,s=i.length;for(U0.lastIndex=0;;){let a=U0.exec(i),r=U0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){iM(n,c===void 0?new L0(o,e,t):new N0(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new I0(o),iM(n,d)),n=d}}}var To=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);hC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function sM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var fC=37297,dC=0;function pC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var aM=new Jt;function mC(e){fe._getMatrix(aM,fe.workingColorSpace,e);let t=`mat3( ${aM.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(e)){case Zl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+pC(e.getShaderSource(t),o)}else return a}function gC(e,t){let n=mC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function vC(e,t){let n;switch(t){case S1:n="Linear";break;case b1:n="Reinhard";break;case E1:n="Cineon";break;case T1:n="ACESFilmic";break;case w1:n="AgX";break;case C1:n="Neutral";break;case A1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lf=new Z;function yC(){fe.getLuminanceCoefficients(Lf);let e=Lf.x.toFixed(4),t=Lf.y.toFixed(4),n=Lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _C(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function xC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function MC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function yc(e){return e!==""}function oM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var SC=/^[ \t]*#include +<([\w\d./]+)>/gm;function O0(e){return e.replace(SC,EC)}var bC=new Map;function EC(e,t){let n=$t[t];if(n===void 0){let i=bC.get(t);if(i!==void 0)n=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return O0(n)}var TC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cM(e){return e.replace(TC,AC)}function AC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function uM(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===n0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===e1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function CC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ga:case Xa:t="ENVMAP_TYPE_CUBE";break;case fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function RC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Xa:t="ENVMAP_MODE_REFRACTION";break}return t}function DC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case x1:t="ENVMAP_BLENDING_MIX";break;case M1:t="ENVMAP_BLENDING_ADD";break}return t}function UC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function LC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=wC(n),c=CC(n),f=RC(n),d=DC(n),h=UC(n),p=_C(n),g=xC(a),b=s.createProgram(),m,u,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(yc).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(yc).join(`
`),u.length>0&&(u+=`
`)):(m=[uM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),u=[uM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ys?"#define TONE_MAPPING":"",n.toneMapping!==ys?$t.tonemapping_pars_fragment:"",n.toneMapping!==ys?vC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,gC("linearToOutputTexel",n.outputColorSpace),yC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(yc).join(`
`)),r=O0(r),r=oM(r,n),r=lM(r,n),o=O0(o),o=oM(o,n),o=lM(o,n),r=cM(r),o=cM(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===y0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===y0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=v+m+r,x=v+u+o,_=sM(s,s.VERTEX_SHADER,M),E=sM(s,s.FRAGMENT_SHADER,x);s.attachShader(b,_),s.attachShader(b,E),n.index0AttributeName!==void 0?s.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function w(D){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(E)||"",Y=I.trim(),Q=H.trim(),rt=z.trim(),W=!0,St=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,b,_,E);else{let Et=rM(s,_,"vertex"),mt=rM(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+Et+`
`+mt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Q===""||rt==="")&&(St=!1);St&&(D.diagnostics={runnable:W,programLog:Y,vertexShader:{log:Q,prefix:m},fragmentShader:{log:rt,prefix:u}})}s.deleteShader(_),s.deleteShader(E),R=new To(s,b),T=MC(s,b)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,fC)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dC++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=_,this.fragmentShader=E,this}var NC=0,P0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new B0(t),n.set(t,i)),i}},B0=class{constructor(t){this.id=NC++,this.code=t,this.usedTimes=0}};function IC(e,t,n,i,s,a,r){let o=new jl,l=new P0,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,D,I,H){let z=I.fog,Y=H.geometry,Q=T.isMeshStandardMaterial?I.environment:null,rt=(T.isMeshStandardMaterial?n:t).get(T.envMap||Q),W=rt&&rt.mapping===fc?rt.image.height:null,St=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=Et!==void 0?Et.length:0,Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let Ft,Qt,Zt,nt;if(St){let le=ki[St];Ft=le.vertexShader,Qt=le.fragmentShader}else Ft=T.vertexShader,Qt=T.fragmentShader,l.update(T),Zt=l.getVertexShaderID(T),nt=l.getFragmentShaderID(T);let lt=e.getRenderTarget(),bt=e.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,Bt=H.isBatchedMesh===!0,Kt=!!T.map,Ie=!!T.matcap,N=!!rt,ye=!!T.aoMap,kt=!!T.lightMap,Pt=!!T.bumpMap,Rt=!!T.normalMap,de=!!T.displacementMap,Ut=!!T.emissiveMap,Gt=!!T.metalnessMap,Ae=!!T.roughnessMap,be=T.anisotropy>0,U=T.clearcoat>0,A=T.dispersion>0,G=T.iridescence>0,et=T.sheen>0,ct=T.transmission>0,$=be&&!!T.anisotropyMap,zt=U&&!!T.clearcoatMap,xt=U&&!!T.clearcoatNormalMap,B=U&&!!T.clearcoatRoughnessMap,tt=G&&!!T.iridescenceMap,j=G&&!!T.iridescenceThicknessMap,dt=et&&!!T.sheenColorMap,At=et&&!!T.sheenRoughnessMap,_t=!!T.specularMap,pt=!!T.specularColorMap,Lt=!!T.specularIntensityMap,P=ct&&!!T.transmissionMap,st=ct&&!!T.thicknessMap,yt=!!T.gradientMap,Mt=!!T.alphaMap,at=T.alphaTest>0,it=!!T.alphaHash,Ct=!!T.extensions,Wt=ys;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Wt=e.toneMapping);let _e={shaderID:St,shaderType:T.type,shaderName:T.name,vertexShader:Ft,fragmentShader:Qt,defines:T.defines,customVertexShaderID:Zt,customFragmentShaderID:nt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Fa,alphaToCoverage:!!T.alphaToCoverage,map:Kt,matcap:Ie,envMap:N,envMapMode:N&&rt.mapping,envMapCubeUVHeight:W,aoMap:ye,lightMap:kt,bumpMap:Pt,normalMap:Rt,displacementMap:h&&de,emissiveMap:Ut,normalMapObjectSpace:Rt&&T.normalMapType===L1,normalMapTangentSpace:Rt&&T.normalMapType===m0,metalnessMap:Gt,roughnessMap:Ae,anisotropy:be,anisotropyMap:$,clearcoat:U,clearcoatMap:zt,clearcoatNormalMap:xt,clearcoatRoughnessMap:B,dispersion:A,iridescence:G,iridescenceMap:tt,iridescenceThicknessMap:j,sheen:et,sheenColorMap:dt,sheenRoughnessMap:At,specularMap:_t,specularColorMap:pt,specularIntensityMap:Lt,transmission:ct,transmissionMap:P,thicknessMap:st,gradientMap:yt,opaque:T.transparent===!1&&T.blending===Ba&&T.alphaToCoverage===!1,alphaMap:Mt,alphaTest:at,alphaHash:it,combine:T.combine,mapUv:Kt&&b(T.map.channel),aoMapUv:ye&&b(T.aoMap.channel),lightMapUv:kt&&b(T.lightMap.channel),bumpMapUv:Pt&&b(T.bumpMap.channel),normalMapUv:Rt&&b(T.normalMap.channel),displacementMapUv:de&&b(T.displacementMap.channel),emissiveMapUv:Ut&&b(T.emissiveMap.channel),metalnessMapUv:Gt&&b(T.metalnessMap.channel),roughnessMapUv:Ae&&b(T.roughnessMap.channel),anisotropyMapUv:$&&b(T.anisotropyMap.channel),clearcoatMapUv:zt&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:j&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:At&&b(T.sheenRoughnessMap.channel),specularMapUv:_t&&b(T.specularMap.channel),specularColorMapUv:pt&&b(T.specularColorMap.channel),specularIntensityMapUv:Lt&&b(T.specularIntensityMap.channel),transmissionMapUv:P&&b(T.transmissionMap.channel),thicknessMapUv:st&&b(T.thicknessMap.channel),alphaMapUv:Mt&&b(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Rt||be),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Kt||Mt),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Kt&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===Se,decodeVideoTextureEmissive:Ut&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===Se,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pn,flipSided:T.side===Dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ct&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&T.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function u(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)S.push(D),S.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(v(S,T),M(S,T),S.push(e.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){let S=g[T.type],D;if(S){let I=ki[S];D=G1.clone(I.uniforms)}else D=T.uniforms;return D}function _(T,S){let D;for(let I=0,H=f.length;I<H;I++){let z=f[I];if(z.cacheKey===S){D=z,++D.usedTimes;break}}return D===void 0&&(D=new LC(e,S,T,a),f.push(D)),D}function E(T){if(--T.usedTimes===0){let S=f.indexOf(T);f[S]=f[f.length-1],f.pop(),T.destroy()}}function w(T){l.remove(T)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:_,releaseProgram:E,releaseShaderCache:w,programs:f,dispose:R}}function OC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function PC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function hM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function fM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,h,p,g,b,m){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:b,group:m},e[t]=u):(u.id=d.id,u.object=d,u.geometry=h,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=b,u.group=m),t++,u}function o(d,h,p,g,b,m){let u=r(d,h,p,g,b,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,h,p,g,b,m){let u=r(d,h,p,g,b,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,h){n.length>1&&n.sort(d||PC),i.length>1&&i.sort(h||hM),s.length>1&&s.sort(h||hM)}function f(){for(let d=t,h=e.length;d<h;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:f,sort:c}}function BC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new fM,e.set(i,[r])):s>=a.length?(r=new fM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function zC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Z,color:new ne};break;case"SpotLight":n={position:new Z,direction:new Z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":n={color:new ne,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=n,n}}}function FC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var HC=0;function VC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function kC(e){let t=new zC,n=FC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let s=new Z,a=new Ze,r=new Ze;function o(c){let f=0,d=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,b=0,m=0,u=0,v=0,M=0,x=0,_=0,E=0,w=0;c.sort(VC);for(let T=0,S=c.length;T<S;T++){let D=c[T],I=D.color,H=D.intensity,z=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=I.r*H,d+=I.g*H,h+=I.b*H;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],H);w++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let rt=D.shadow,W=n.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=D.shadow.matrix,v++}i.directional[p]=Q,p++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(I).multiplyScalar(H),Q.distance=z,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[b]=Q;let rt=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,rt.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[b]=rt.matrix,D.castShadow){let W=n.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Y,x++}b++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(I).multiplyScalar(H),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=Q,m++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let rt=D.shadow,W=n.get(D);W.shadowIntensity=rt.intensity,W.shadowBias=rt.bias,W.shadowNormalBias=rt.normalBias,W.shadowRadius=rt.radius,W.shadowMapSize=rt.mapSize,W.shadowCameraNear=rt.camera.near,W.shadowCameraFar=rt.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(H),Q.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[u]=Q,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==b||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==_||R.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,R.directionalLength=p,R.pointLength=g,R.spotLength=b,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=_,R.numLightProbes=w,i.version=HC++)}function l(c,f){let d=0,h=0,p=0,g=0,b=0,m=f.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){let M=c[u];if(M.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let x=i.hemi[b];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function dM(e){let t=new kC(e),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function a(f){n.push(f)}function r(f){i.push(f)}function o(){t.setup(n)}function l(f){t.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function GC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new dM(e),t.set(s,[o])):a>=r.length?(o=new dM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var XC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WC=`uniform sampler2D shadow_pass;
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
}`;function qC(e,t,n){let i=new vo,s=new he,a=new he,r=new ke,o=new Ah({depthPacking:U1}),l=new wh,c={},f=n.maxTextureSize,d={[ps]:Dn,[Dn]:ps,[Pn]:Pn},h=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:XC,fragmentShader:WC}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Sn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n0;let u=this.type;this.render=function(E,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),S=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),I=e.state;I.setBlending(vs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let H=u!==pi&&this.type===pi,z=u===pi&&this.type!==pi;for(let Y=0,Q=E.length;Y<Q;Y++){let rt=E[Y],W=rt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let St=W.getFrameExtents();if(s.multiply(St),a.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/St.x),s.x=a.x*St.x,W.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/St.y),s.y=a.y*St.y,W.mapSize.y=a.y)),W.map===null||H===!0||z===!0){let mt=this.type!==pi?{minFilter:fi,magFilter:fi}:{};W.map!==null&&W.map.dispose(),W.map=new Hi(s.x,s.y,mt),W.map.texture.name=rt.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let Et=W.getViewportCount();for(let mt=0;mt<Et;mt++){let Xt=W.getViewport(mt);r.set(a.x*Xt.x,a.y*Xt.y,a.x*Xt.z,a.y*Xt.w),I.viewport(r),W.updateMatrices(rt,mt),i=W.getFrustum(),x(w,R,W.camera,rt,this.type)}W.isPointLightShadow!==!0&&this.type===pi&&v(W,R),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(T,S,D)};function v(E,w){let R=t.update(b);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(w,null,R,h,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(w,null,R,p,b,null)}function M(E,w,R,T){let S=null,D=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)S=D;else if(S=R.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=S.uuid,H=w.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let Y=z[H];Y===void 0&&(Y=S.clone(),z[H]=Y,w.addEventListener("dispose",_)),S=Y}if(S.visible=w.visible,S.wireframe=w.wireframe,T===pi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=e.properties.get(S);I.light=R}return S}function x(E,w,R,T,S){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let H=t.update(E),z=E.material;if(Array.isArray(z)){let Y=H.groups;for(let Q=0,rt=Y.length;Q<rt;Q++){let W=Y[Q],St=z[W.materialIndex];if(St&&St.visible){let Et=M(E,St,T,S);E.onBeforeShadow(e,E,w,R,H,Et,W),e.renderBufferDirect(R,null,H,Et,E,W),E.onAfterShadow(e,E,w,R,H,Et,W)}}}else if(z.visible){let Y=M(E,z,T,S);E.onBeforeShadow(e,E,w,R,H,Y,null),e.renderBufferDirect(R,null,H,Y,E,null),E.onAfterShadow(e,E,w,R,H,Y,null)}}let I=E.children;for(let H=0,z=I.length;H<z;H++)x(I[H],w,R,T,S)}function _(E){E.target.removeEventListener("dispose",_);for(let R in c){let T=c[R],S=E.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var YC={[zh]:Fh,[Hh]:Gh,[Vh]:Xh,[za]:kh,[Fh]:zh,[Gh]:Hh,[Xh]:Vh,[kh]:za};function ZC(e,t){function n(){let P=!1,st=new ke,yt=null,Mt=new ke(0,0,0,0);return{setMask:function(at){yt!==at&&!P&&(e.colorMask(at,at,at,at),yt=at)},setLocked:function(at){P=at},setClear:function(at,it,Ct,Wt,_e){_e===!0&&(at*=Wt,it*=Wt,Ct*=Wt),st.set(at,it,Ct,Wt),Mt.equals(st)===!1&&(e.clearColor(at,it,Ct,Wt),Mt.copy(st))},reset:function(){P=!1,yt=null,Mt.set(-1,0,0,0)}}}function i(){let P=!1,st=!1,yt=null,Mt=null,at=null;return{setReversed:function(it){if(st!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),st=it;let Wt=at;at=null,this.setClear(Wt)}},getReversed:function(){return st},setTest:function(it){it?lt(e.DEPTH_TEST):bt(e.DEPTH_TEST)},setMask:function(it){yt!==it&&!P&&(e.depthMask(it),yt=it)},setFunc:function(it){if(st&&(it=YC[it]),Mt!==it){switch(it){case zh:e.depthFunc(e.NEVER);break;case Fh:e.depthFunc(e.ALWAYS);break;case Hh:e.depthFunc(e.LESS);break;case za:e.depthFunc(e.LEQUAL);break;case Vh:e.depthFunc(e.EQUAL);break;case kh:e.depthFunc(e.GEQUAL);break;case Gh:e.depthFunc(e.GREATER);break;case Xh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Mt=it}},setLocked:function(it){P=it},setClear:function(it){at!==it&&(st&&(it=1-it),e.clearDepth(it),at=it)},reset:function(){P=!1,yt=null,Mt=null,at=null,st=!1}}}function s(){let P=!1,st=null,yt=null,Mt=null,at=null,it=null,Ct=null,Wt=null,_e=null;return{setTest:function(le){P||(le?lt(e.STENCIL_TEST):bt(e.STENCIL_TEST))},setMask:function(le){st!==le&&!P&&(e.stencilMask(le),st=le)},setFunc:function(le,vi,we){(yt!==le||Mt!==vi||at!==we)&&(e.stencilFunc(le,vi,we),yt=le,Mt=vi,at=we)},setOp:function(le,vi,we){(it!==le||Ct!==vi||Wt!==we)&&(e.stencilOp(le,vi,we),it=le,Ct=vi,Wt=we)},setLocked:function(le){P=le},setClear:function(le){_e!==le&&(e.clearStencil(le),_e=le)},reset:function(){P=!1,st=null,yt=null,Mt=null,at=null,it=null,Ct=null,Wt=null,_e=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,p=[],g=null,b=!1,m=null,u=null,v=null,M=null,x=null,_=null,E=null,w=new ne(0,0,0),R=0,T=!1,S=null,D=null,I=null,H=null,z=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,rt=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=rt>=1):W.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=rt>=2);let St=null,Et={},mt=e.getParameter(e.SCISSOR_BOX),Xt=e.getParameter(e.VIEWPORT),Ft=new ke().fromArray(mt),Qt=new ke().fromArray(Xt);function Zt(P,st,yt,Mt){let at=new Uint8Array(4),it=e.createTexture();e.bindTexture(P,it),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ct=0;Ct<yt;Ct++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,Mt,0,e.RGBA,e.UNSIGNED_BYTE,at):e.texImage2D(st+Ct,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,at);return it}let nt={};nt[e.TEXTURE_2D]=Zt(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=Zt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=Zt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=Zt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(za),Pt(!1),Rt(e0),lt(e.CULL_FACE),ye(vs);function lt(P){f[P]!==!0&&(e.enable(P),f[P]=!0)}function bt(P){f[P]!==!1&&(e.disable(P),f[P]=!1)}function Ht(P,st){return d[P]!==st?(e.bindFramebuffer(P,st),d[P]=st,P===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=st),P===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Bt(P,st){let yt=p,Mt=!1;if(P){yt=h.get(st),yt===void 0&&(yt=[],h.set(st,yt));let at=P.textures;if(yt.length!==at.length||yt[0]!==e.COLOR_ATTACHMENT0){for(let it=0,Ct=at.length;it<Ct;it++)yt[it]=e.COLOR_ATTACHMENT0+it;yt.length=at.length,Mt=!0}}else yt[0]!==e.BACK&&(yt[0]=e.BACK,Mt=!0);Mt&&e.drawBuffers(yt)}function Kt(P){return g!==P?(e.useProgram(P),g=P,!0):!1}let Ie={[ia]:e.FUNC_ADD,[i1]:e.FUNC_SUBTRACT,[s1]:e.FUNC_REVERSE_SUBTRACT};Ie[a1]=e.MIN,Ie[r1]=e.MAX;let N={[o1]:e.ZERO,[l1]:e.ONE,[c1]:e.SRC_COLOR,[mh]:e.SRC_ALPHA,[m1]:e.SRC_ALPHA_SATURATE,[d1]:e.DST_COLOR,[h1]:e.DST_ALPHA,[u1]:e.ONE_MINUS_SRC_COLOR,[gh]:e.ONE_MINUS_SRC_ALPHA,[p1]:e.ONE_MINUS_DST_COLOR,[f1]:e.ONE_MINUS_DST_ALPHA,[g1]:e.CONSTANT_COLOR,[v1]:e.ONE_MINUS_CONSTANT_COLOR,[y1]:e.CONSTANT_ALPHA,[_1]:e.ONE_MINUS_CONSTANT_ALPHA};function ye(P,st,yt,Mt,at,it,Ct,Wt,_e,le){if(P===vs){b===!0&&(bt(e.BLEND),b=!1);return}if(b===!1&&(lt(e.BLEND),b=!0),P!==n1){if(P!==m||le!==T){if((u!==ia||x!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,x=ia),le)switch(P){case Ba:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i0:e.blendFunc(e.ONE,e.ONE);break;case s0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case a0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case s0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}v=null,M=null,_=null,E=null,w.set(0,0,0),R=0,m=P,T=le}return}at=at||st,it=it||yt,Ct=Ct||Mt,(st!==u||at!==x)&&(e.blendEquationSeparate(Ie[st],Ie[at]),u=st,x=at),(yt!==v||Mt!==M||it!==_||Ct!==E)&&(e.blendFuncSeparate(N[yt],N[Mt],N[it],N[Ct]),v=yt,M=Mt,_=it,E=Ct),(Wt.equals(w)===!1||_e!==R)&&(e.blendColor(Wt.r,Wt.g,Wt.b,_e),w.copy(Wt),R=_e),m=P,T=!1}function kt(P,st){P.side===Pn?bt(e.CULL_FACE):lt(e.CULL_FACE);let yt=P.side===Dn;st&&(yt=!yt),Pt(yt),P.blending===Ba&&P.transparent===!1?ye(vs):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let Mt=P.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ut(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):bt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(P){S!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),S=P)}function Rt(P){P!==$x?(lt(e.CULL_FACE),P!==D&&(P===e0?e.cullFace(e.BACK):P===t1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):bt(e.CULL_FACE),D=P}function de(P){P!==I&&(Q&&e.lineWidth(P),I=P)}function Ut(P,st,yt){P?(lt(e.POLYGON_OFFSET_FILL),(H!==st||z!==yt)&&(e.polygonOffset(st,yt),H=st,z=yt)):bt(e.POLYGON_OFFSET_FILL)}function Gt(P){P?lt(e.SCISSOR_TEST):bt(e.SCISSOR_TEST)}function Ae(P){P===void 0&&(P=e.TEXTURE0+Y-1),St!==P&&(e.activeTexture(P),St=P)}function be(P,st,yt){yt===void 0&&(St===null?yt=e.TEXTURE0+Y-1:yt=St);let Mt=Et[yt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Et[yt]=Mt),(Mt.type!==P||Mt.texture!==st)&&(St!==yt&&(e.activeTexture(yt),St=yt),e.bindTexture(P,st||nt[P]),Mt.type=P,Mt.texture=st)}function U(){let P=Et[St];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function B(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dt(P){Ft.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),Ft.copy(P))}function At(P){Qt.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Qt.copy(P))}function _t(P,st){let yt=c.get(st);yt===void 0&&(yt=new WeakMap,c.set(st,yt));let Mt=yt.get(P);Mt===void 0&&(Mt=e.getUniformBlockIndex(st,P.name),yt.set(P,Mt))}function pt(P,st){let Mt=c.get(st).get(P);l.get(st)!==Mt&&(e.uniformBlockBinding(st,Mt,P.__bindingPointIndex),l.set(st,Mt))}function Lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},St=null,Et={},d={},h=new WeakMap,p=[],g=null,b=!1,m=null,u=null,v=null,M=null,x=null,_=null,E=null,w=new ne(0,0,0),R=0,T=!1,S=null,D=null,I=null,H=null,z=null,Ft.set(0,0,e.canvas.width,e.canvas.height),Qt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:bt,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:Kt,setBlending:ye,setMaterial:kt,setFlipSided:Pt,setCullFace:Rt,setLineWidth:de,setPolygonOffset:Ut,setScissorTest:Gt,activeTexture:Ae,bindTexture:be,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:tt,texImage3D:j,updateUBOMapping:_t,uniformBlockBinding:pt,texStorage2D:xt,texStorage3D:B,texSubImage2D:et,texSubImage3D:ct,compressedTexSubImage2D:$,compressedTexSubImage3D:zt,scissor:dt,viewport:At,reset:Lt}}function KC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return p?new OffscreenCanvas(U,A):Jl("canvas")}function b(U,A,G){let et=1,ct=be(U);if((ct.width>G||ct.height>G)&&(et=G/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let $=Math.floor(et*ct.width),zt=Math.floor(et*ct.height);d===void 0&&(d=g($,zt));let xt=A?g($,zt):d;return xt.width=$,xt.height=zt,xt.getContext("2d").drawImage(U,0,0,$,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+$+"x"+zt+")."),xt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function m(U){return U.generateMipmaps}function u(U){e.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(U,A,G,et,ct=!1){if(U!==null){if(e[U]!==void 0)return e[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let $=A;if(A===e.RED&&(G===e.FLOAT&&($=e.R32F),G===e.HALF_FLOAT&&($=e.R16F),G===e.UNSIGNED_BYTE&&($=e.R8)),A===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.R8UI),G===e.UNSIGNED_SHORT&&($=e.R16UI),G===e.UNSIGNED_INT&&($=e.R32UI),G===e.BYTE&&($=e.R8I),G===e.SHORT&&($=e.R16I),G===e.INT&&($=e.R32I)),A===e.RG&&(G===e.FLOAT&&($=e.RG32F),G===e.HALF_FLOAT&&($=e.RG16F),G===e.UNSIGNED_BYTE&&($=e.RG8)),A===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RG8UI),G===e.UNSIGNED_SHORT&&($=e.RG16UI),G===e.UNSIGNED_INT&&($=e.RG32UI),G===e.BYTE&&($=e.RG8I),G===e.SHORT&&($=e.RG16I),G===e.INT&&($=e.RG32I)),A===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGB8UI),G===e.UNSIGNED_SHORT&&($=e.RGB16UI),G===e.UNSIGNED_INT&&($=e.RGB32UI),G===e.BYTE&&($=e.RGB8I),G===e.SHORT&&($=e.RGB16I),G===e.INT&&($=e.RGB32I)),A===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGBA8UI),G===e.UNSIGNED_SHORT&&($=e.RGBA16UI),G===e.UNSIGNED_INT&&($=e.RGBA32UI),G===e.BYTE&&($=e.RGBA8I),G===e.SHORT&&($=e.RGBA16I),G===e.INT&&($=e.RGBA32I)),A===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),A===e.RGBA){let zt=ct?Zl:fe.getTransfer(et);G===e.FLOAT&&($=e.RGBA32F),G===e.HALF_FLOAT&&($=e.RGBA16F),G===e.UNSIGNED_BYTE&&($=zt===Se?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(U,A){let G;return U?A===null||A===ca||A===xo?G=e.DEPTH24_STENCIL8:A===Vi?G=e.DEPTH32F_STENCIL8:A===yo&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ca||A===xo?G=e.DEPTH_COMPONENT24:A===Vi?G=e.DEPTH_COMPONENT32F:A===yo&&(G=e.DEPTH_COMPONENT16),G}function _(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==fi&&U.minFilter!==Ti?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function E(U){let A=U.target;A.removeEventListener("dispose",E),R(A),A.isVideoTexture&&f.delete(A)}function w(U){let A=U.target;A.removeEventListener("dispose",w),S(A)}function R(U){let A=i.get(U);if(A.__webglInit===void 0)return;let G=U.source,et=h.get(G);if(et){let ct=et[A.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(U),Object.keys(et).length===0&&h.delete(G)}i.remove(U)}function T(U){let A=i.get(U);e.deleteTexture(A.__webglTexture);let G=U.source,et=h.get(G);delete et[A.__cacheKey],r.memory.textures--}function S(U){let A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let ct=0;ct<A.__webglFramebuffer[et].length;ct++)e.deleteFramebuffer(A.__webglFramebuffer[et][ct]);else e.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)e.deleteFramebuffer(A.__webglFramebuffer[et]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=U.textures;for(let et=0,ct=G.length;et<ct;et++){let $=i.get(G[et]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[et])}i.remove(U)}let D=0;function I(){D=0}function H(){let U=D;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function z(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function Y(U,A){let G=i.get(U);if(U.isVideoTexture&&Gt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let et=U.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,U,A);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+A)}function Q(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){nt(G,U,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+A)}function rt(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){nt(G,U,A);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+A)}function W(U,A){let G=i.get(U);if(U.version>0&&G.__version!==U.version){lt(G,U,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+A)}let St={[vh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[yh]:e.MIRRORED_REPEAT},Et={[fi]:e.NEAREST,[R1]:e.NEAREST_MIPMAP_NEAREST,[dc]:e.NEAREST_MIPMAP_LINEAR,[Ti]:e.LINEAR,[Zh]:e.LINEAR_MIPMAP_NEAREST,[la]:e.LINEAR_MIPMAP_LINEAR},mt={[N1]:e.NEVER,[F1]:e.ALWAYS,[I1]:e.LESS,[g0]:e.LEQUAL,[O1]:e.EQUAL,[z1]:e.GEQUAL,[P1]:e.GREATER,[B1]:e.NOTEQUAL};function Xt(U,A){if(A.type===Vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ti||A.magFilter===Zh||A.magFilter===dc||A.magFilter===la||A.minFilter===Ti||A.minFilter===Zh||A.minFilter===dc||A.minFilter===la)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,St[A.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,St[A.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,St[A.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,Et[A.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==dc&&A.minFilter!==la||A.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ft(U,A){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",E));let et=A.source,ct=h.get(et);ct===void 0&&(ct={},h.set(et,ct));let $=z(A);if($!==U.__cacheKey){ct[$]===void 0&&(ct[$]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ct[$].usedTimes++;let zt=ct[U.__cacheKey];zt!==void 0&&(ct[U.__cacheKey].usedTimes--,zt.usedTimes===0&&T(A)),U.__cacheKey=$,U.__webglTexture=ct[$].texture}return G}function Qt(U,A,G){return Math.floor(Math.floor(U/G)/A)}function Zt(U,A,G,et){let $=U.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,G,et,A.data);else{$.sort((j,dt)=>j.start-dt.start);let zt=0;for(let j=1;j<$.length;j++){let dt=$[zt],At=$[j],_t=dt.start+dt.count,pt=Qt(At.start,A.width,4),Lt=Qt(dt.start,A.width,4);At.start<=_t+1&&pt===Lt&&Qt(At.start+At.count-1,A.width,4)===pt?dt.count=Math.max(dt.count,At.start+At.count-dt.start):(++zt,$[zt]=At)}$.length=zt+1;let xt=e.getParameter(e.UNPACK_ROW_LENGTH),B=e.getParameter(e.UNPACK_SKIP_PIXELS),tt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let j=0,dt=$.length;j<dt;j++){let At=$[j],_t=Math.floor(At.start/4),pt=Math.ceil(At.count/4),Lt=_t%A.width,P=Math.floor(_t/A.width),st=pt,yt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,Lt,P,st,yt,G,et,A.data)}U.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,xt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,B),e.pixelStorei(e.UNPACK_SKIP_ROWS,tt)}}function nt(U,A,G){let et=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=e.TEXTURE_3D);let ct=Ft(U,A),$=A.source;n.bindTexture(et,U.__webglTexture,e.TEXTURE0+G);let zt=i.get($);if($.version!==zt.__version||ct===!0){n.activeTexture(e.TEXTURE0+G);let xt=fe.getPrimaries(fe.workingColorSpace),B=A.colorSpace===_s?null:fe.getPrimaries(A.colorSpace),tt=A.colorSpace===_s||xt===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let j=b(A.image,!1,s.maxTextureSize);j=Ae(A,j);let dt=a.convert(A.format,A.colorSpace),At=a.convert(A.type),_t=M(A.internalFormat,dt,At,A.colorSpace,A.isVideoTexture);Xt(et,A);let pt,Lt=A.mipmaps,P=A.isVideoTexture!==!0,st=zt.__version===void 0||ct===!0,yt=$.dataReady,Mt=_(A,j);if(A.isDepthTexture)_t=x(A.format===Mo,A.type),st&&(P?n.texStorage2D(e.TEXTURE_2D,1,_t,j.width,j.height):n.texImage2D(e.TEXTURE_2D,0,_t,j.width,j.height,0,dt,At,null));else if(A.isDataTexture)if(Lt.length>0){P&&st&&n.texStorage2D(e.TEXTURE_2D,Mt,_t,Lt[0].width,Lt[0].height);for(let at=0,it=Lt.length;at<it;at++)pt=Lt[at],P?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,pt.width,pt.height,dt,At,pt.data):n.texImage2D(e.TEXTURE_2D,at,_t,pt.width,pt.height,0,dt,At,pt.data);A.generateMipmaps=!1}else P?(st&&n.texStorage2D(e.TEXTURE_2D,Mt,_t,j.width,j.height),yt&&Zt(A,j,dt,At)):n.texImage2D(e.TEXTURE_2D,0,_t,j.width,j.height,0,dt,At,j.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){P&&st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,_t,Lt[0].width,Lt[0].height,j.depth);for(let at=0,it=Lt.length;at<it;at++)if(pt=Lt[at],A.format!==mi)if(dt!==null)if(P){if(yt)if(A.layerUpdates.size>0){let Ct=T0(pt.width,pt.height,A.format,A.type);for(let Wt of A.layerUpdates){let _e=pt.data.subarray(Wt*Ct/pt.data.BYTES_PER_ELEMENT,(Wt+1)*Ct/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,Wt,pt.width,pt.height,1,dt,_e)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,j.depth,dt,pt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,at,_t,pt.width,pt.height,j.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?yt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,pt.width,pt.height,j.depth,dt,At,pt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,at,_t,pt.width,pt.height,j.depth,0,dt,At,pt.data)}else{P&&st&&n.texStorage2D(e.TEXTURE_2D,Mt,_t,Lt[0].width,Lt[0].height);for(let at=0,it=Lt.length;at<it;at++)pt=Lt[at],A.format!==mi?dt!==null?P?yt&&n.compressedTexSubImage2D(e.TEXTURE_2D,at,0,0,pt.width,pt.height,dt,pt.data):n.compressedTexImage2D(e.TEXTURE_2D,at,_t,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,pt.width,pt.height,dt,At,pt.data):n.texImage2D(e.TEXTURE_2D,at,_t,pt.width,pt.height,0,dt,At,pt.data)}else if(A.isDataArrayTexture)if(P){if(st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Mt,_t,j.width,j.height,j.depth),yt)if(A.layerUpdates.size>0){let at=T0(j.width,j.height,A.format,A.type);for(let it of A.layerUpdates){let Ct=j.data.subarray(it*at/j.data.BYTES_PER_ELEMENT,(it+1)*at/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,it,j.width,j.height,1,dt,At,Ct)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,dt,At,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_t,j.width,j.height,j.depth,0,dt,At,j.data);else if(A.isData3DTexture)P?(st&&n.texStorage3D(e.TEXTURE_3D,Mt,_t,j.width,j.height,j.depth),yt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,dt,At,j.data)):n.texImage3D(e.TEXTURE_3D,0,_t,j.width,j.height,j.depth,0,dt,At,j.data);else if(A.isFramebufferTexture){if(st)if(P)n.texStorage2D(e.TEXTURE_2D,Mt,_t,j.width,j.height);else{let at=j.width,it=j.height;for(let Ct=0;Ct<Mt;Ct++)n.texImage2D(e.TEXTURE_2D,Ct,_t,at,it,0,dt,At,null),at>>=1,it>>=1}}else if(Lt.length>0){if(P&&st){let at=be(Lt[0]);n.texStorage2D(e.TEXTURE_2D,Mt,_t,at.width,at.height)}for(let at=0,it=Lt.length;at<it;at++)pt=Lt[at],P?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,dt,At,pt):n.texImage2D(e.TEXTURE_2D,at,_t,dt,At,pt);A.generateMipmaps=!1}else if(P){if(st){let at=be(j);n.texStorage2D(e.TEXTURE_2D,Mt,_t,at.width,at.height)}yt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,dt,At,j)}else n.texImage2D(e.TEXTURE_2D,0,_t,dt,At,j);m(A)&&u(et),zt.__version=$.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function lt(U,A,G){if(A.image.length!==6)return;let et=Ft(U,A),ct=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+G);let $=i.get(ct);if(ct.version!==$.__version||et===!0){n.activeTexture(e.TEXTURE0+G);let zt=fe.getPrimaries(fe.workingColorSpace),xt=A.colorSpace===_s?null:fe.getPrimaries(A.colorSpace),B=A.colorSpace===_s||zt===xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let tt=A.isCompressedTexture||A.image[0].isCompressedTexture,j=A.image[0]&&A.image[0].isDataTexture,dt=[];for(let it=0;it<6;it++)!tt&&!j?dt[it]=b(A.image[it],!0,s.maxCubemapSize):dt[it]=j?A.image[it].image:A.image[it],dt[it]=Ae(A,dt[it]);let At=dt[0],_t=a.convert(A.format,A.colorSpace),pt=a.convert(A.type),Lt=M(A.internalFormat,_t,pt,A.colorSpace),P=A.isVideoTexture!==!0,st=$.__version===void 0||et===!0,yt=ct.dataReady,Mt=_(A,At);Xt(e.TEXTURE_CUBE_MAP,A);let at;if(tt){P&&st&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,Lt,At.width,At.height);for(let it=0;it<6;it++){at=dt[it].mipmaps;for(let Ct=0;Ct<at.length;Ct++){let Wt=at[Ct];A.format!==mi?_t!==null?P?yt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Wt.width,Wt.height,_t,Wt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Lt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Wt.width,Wt.height,_t,pt,Wt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Lt,Wt.width,Wt.height,0,_t,pt,Wt.data)}}}else{if(at=A.mipmaps,P&&st){at.length>0&&Mt++;let it=be(dt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Mt,Lt,it.width,it.height)}for(let it=0;it<6;it++)if(j){P?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,dt[it].width,dt[it].height,_t,pt,dt[it].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Lt,dt[it].width,dt[it].height,0,_t,pt,dt[it].data);for(let Ct=0;Ct<at.length;Ct++){let _e=at[Ct].image[it].image;P?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,_e.width,_e.height,_t,pt,_e.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Lt,_e.width,_e.height,0,_t,pt,_e.data)}}else{P?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t,pt,dt[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Lt,_t,pt,dt[it]);for(let Ct=0;Ct<at.length;Ct++){let Wt=at[Ct];P?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,_t,pt,Wt.image[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Lt,_t,pt,Wt.image[it])}}}m(A)&&u(e.TEXTURE_CUBE_MAP),$.__version=ct.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function bt(U,A,G,et,ct,$){let zt=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),B=M(G.internalFormat,zt,xt,G.colorSpace),tt=i.get(A),j=i.get(G);if(j.__renderTarget=A,!tt.__hasExternalTextures){let dt=Math.max(1,A.width>>$),At=Math.max(1,A.height>>$);ct===e.TEXTURE_3D||ct===e.TEXTURE_2D_ARRAY?n.texImage3D(ct,$,B,dt,At,A.depth,0,zt,xt,null):n.texImage2D(ct,$,B,dt,At,0,zt,xt,null)}n.bindFramebuffer(e.FRAMEBUFFER,U),Ut(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,et,ct,j.__webglTexture,0,de(A)):(ct===e.TEXTURE_2D||ct>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,et,ct,j.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(U,A,G){if(e.bindRenderbuffer(e.RENDERBUFFER,U),A.depthBuffer){let et=A.depthTexture,ct=et&&et.isDepthTexture?et.type:null,$=x(A.stencilBuffer,ct),zt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=de(A);Ut(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt,$,A.width,A.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,$,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,$,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,zt,e.RENDERBUFFER,U)}else{let et=A.textures;for(let ct=0;ct<et.length;ct++){let $=et[ct],zt=a.convert($.format,$.colorSpace),xt=a.convert($.type),B=M($.internalFormat,zt,xt,$.colorSpace),tt=de(A);G&&Ut(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,B,A.width,A.height):Ut(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,B,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,B,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);let ct=et.__webglTexture,$=de(A);if(A.depthTexture.format===co)Ut(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0);else if(A.depthTexture.format===Mo)Ut(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Kt(U){let A=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let et=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){let ct=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),A.__depthDisposeCallback=ct}A.__boundDepthTexture=et}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let et=U.texture.mipmaps;et&&et.length>0?Bt(A.__webglFramebuffer[0],U):Bt(A.__webglFramebuffer,U)}else if(G){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=e.createRenderbuffer(),Ht(A.__webglDepthbuffer[et],U,!1);else{let ct=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[et];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}else{let et=U.texture.mipmaps;if(et&&et.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Ht(A.__webglDepthbuffer,U,!1);else{let ct=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(U,A,G){let et=i.get(U);A!==void 0&&bt(et.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Kt(U)}function N(U){let A=U.texture,G=i.get(U),et=i.get(A);U.addEventListener("dispose",w);let ct=U.textures,$=U.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=e.createTexture()),et.__version=A.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let B=0;B<A.mipmaps.length;B++)G.__webglFramebuffer[xt][B]=e.createFramebuffer()}else G.__webglFramebuffer[xt]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[xt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(zt)for(let xt=0,B=ct.length;xt<B;xt++){let tt=i.get(ct[xt]);tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture(),r.memory.textures++)}if(U.samples>0&&Ut(U)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){let B=ct[xt];G.__webglColorRenderbuffer[xt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let tt=a.convert(B.format,B.colorSpace),j=a.convert(B.type),dt=M(B.internalFormat,tt,j,B.colorSpace,U.isXRRenderTarget===!0),At=de(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,At,dt,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xt,e.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(e.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let B=0;B<A.mipmaps.length;B++)bt(G.__webglFramebuffer[xt][B],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,B);else bt(G.__webglFramebuffer[xt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(A)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(zt){for(let xt=0,B=ct.length;xt<B;xt++){let tt=ct[xt],j=i.get(tt),dt=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(dt,j.__webglTexture),Xt(dt,tt),bt(G.__webglFramebuffer,U,tt,e.COLOR_ATTACHMENT0+xt,dt,0),m(tt)&&u(dt)}n.unbindTexture()}else{let xt=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xt,et.__webglTexture),Xt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let B=0;B<A.mipmaps.length;B++)bt(G.__webglFramebuffer[B],U,A,e.COLOR_ATTACHMENT0,xt,B);else bt(G.__webglFramebuffer,U,A,e.COLOR_ATTACHMENT0,xt,0);m(A)&&u(xt),n.unbindTexture()}U.depthBuffer&&Kt(U)}function ye(U){let A=U.textures;for(let G=0,et=A.length;G<et;G++){let ct=A[G];if(m(ct)){let $=v(U),zt=i.get(ct).__webglTexture;n.bindTexture($,zt),u($),n.unbindTexture()}}}let kt=[],Pt=[];function Rt(U){if(U.samples>0){if(Ut(U)===!1){let A=U.textures,G=U.width,et=U.height,ct=e.COLOR_BUFFER_BIT,$=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,zt=i.get(U),xt=A.length>1;if(xt)for(let tt=0;tt<A.length;tt++)n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let B=U.texture.mipmaps;B&&B.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let tt=0;tt<A.length;tt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=e.STENCIL_BUFFER_BIT)),xt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let j=i.get(A[tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,G,et,0,0,G,et,ct,e.NEAREST),l===!0&&(kt.length=0,Pt.length=0,kt.push(e.COLOR_ATTACHMENT0+tt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(kt.push($),Pt.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,kt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),xt)for(let tt=0;tt<A.length;tt++){n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let j=i.get(A[tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,j,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let A=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function de(U){return Math.min(s.maxSamples,U.samples)}function Ut(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Gt(U){let A=r.render.frame;f.get(U)!==A&&(f.set(U,A),U.update())}function Ae(U,A){let G=U.colorSpace,et=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Fa&&G!==_s&&(fe.getTransfer(G)===Se?(et!==mi||ct!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function be(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=rt,this.setTextureCube=W,this.rebindTextures=Ie,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Ut}function JC(e,t){function n(i,s=_s){let a,r=fe.getTransfer(s);if(i===wi)return e.UNSIGNED_BYTE;if(i===Jh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===c0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===u0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===o0)return e.BYTE;if(i===l0)return e.SHORT;if(i===yo)return e.UNSIGNED_SHORT;if(i===Kh)return e.INT;if(i===ca)return e.UNSIGNED_INT;if(i===Vi)return e.FLOAT;if(i===_o)return e.HALF_FLOAT;if(i===h0)return e.ALPHA;if(i===f0)return e.RGB;if(i===mi)return e.RGBA;if(i===co)return e.DEPTH_COMPONENT;if(i===Mo)return e.DEPTH_STENCIL;if(i===d0)return e.RED;if(i===jh)return e.RED_INTEGER;if(i===p0)return e.RG;if(i===$h)return e.RG_INTEGER;if(i===tf)return e.RGBA_INTEGER;if(i===pc||i===mc||i===gc||i===vc)if(r===Se)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ef||i===nf||i===sf||i===af)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ef)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===af)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rf||i===of||i===lf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===rf||i===of)return r===Se?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===lf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===yf||i===_f||i===xf||i===Mf||i===Sf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===cf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ff)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===df)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_f)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sf)return r===Se?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bf||i===Ef||i===Tf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===bf)return r===Se?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ef)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Af||i===wf||i===Cf||i===Rf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Af)return a.COMPRESSED_RED_RGTC1_EXT;if(i===wf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var QC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,z0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ac(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new jn({vertexShader:QC,fragmentShader:jC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Sn(new rc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends ms{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new z0,u={},v=n.getContextAttributes(),M=null,x=null,_=[],E=[],w=new he,R=null,T=new xn;T.viewport=new ke;let S=new xn;S.viewport=new ke;let D=[T,S],I=new Bh,H=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=_[nt];return lt===void 0&&(lt=new go,_[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=_[nt];return lt===void 0&&(lt=new go,_[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=_[nt];return lt===void 0&&(lt=new go,_[nt]=lt),lt.getHandSpace()};function Y(nt){let lt=E.indexOf(nt.inputSource);if(lt===-1)return;let bt=_[lt];bt!==void 0&&(bt.update(nt.inputSource,nt.frame,c||r),bt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<_.length;nt++){let lt=E[nt];lt!==null&&(E[nt]=null,_[nt].disconnect(lt))}H=null,z=null,m.reset();for(let nt in u)delete u[nt];t.setRenderTarget(M),p=null,h=null,d=null,s=null,x=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ht=null,Bt=null;v.depth&&(Bt=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,bt=v.stencil?Mo:co,Ht=v.stencil?xo:ca);let Kt={colorFormat:n.RGBA8,depthFormat:Bt,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Hi(h.textureWidth,h.textureHeight,{format:mi,type:wi,depthTexture:new sc(h.textureWidth,h.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Hi(p.framebufferWidth,p.framebufferHeight,{format:mi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function rt(nt){for(let lt=0;lt<nt.removed.length;lt++){let bt=nt.removed[lt],Ht=E.indexOf(bt);Ht>=0&&(E[Ht]=null,_[Ht].disconnect(bt))}for(let lt=0;lt<nt.added.length;lt++){let bt=nt.added[lt],Ht=E.indexOf(bt);if(Ht===-1){for(let Kt=0;Kt<_.length;Kt++)if(Kt>=E.length){E.push(bt),Ht=Kt;break}else if(E[Kt]===null){E[Kt]=bt,Ht=Kt;break}if(Ht===-1)break}let Bt=_[Ht];Bt&&Bt.connect(bt)}}let W=new Z,St=new Z;function Et(nt,lt,bt){W.setFromMatrixPosition(lt.matrixWorld),St.setFromMatrixPosition(bt.matrixWorld);let Ht=W.distanceTo(St),Bt=lt.projectionMatrix.elements,Kt=bt.projectionMatrix.elements,Ie=Bt[14]/(Bt[10]-1),N=Bt[14]/(Bt[10]+1),ye=(Bt[9]+1)/Bt[5],kt=(Bt[9]-1)/Bt[5],Pt=(Bt[8]-1)/Bt[0],Rt=(Kt[8]+1)/Kt[0],de=Ie*Pt,Ut=Ie*Rt,Gt=Ht/(-Pt+Rt),Ae=Gt*-Pt;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ae),nt.translateZ(Gt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Bt[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let be=Ie+Gt,U=N+Gt,A=de-Ae,G=Ut+(Ht-Ae),et=ye*N/U*be,ct=kt*N/U*be;nt.projectionMatrix.makePerspective(A,G,et,ct,be,U),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function mt(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let lt=nt.near,bt=nt.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),I.near=S.near=T.near=lt,I.far=S.far=T.far=bt,(H!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,z=I.far),I.layers.mask=nt.layers.mask|6,T.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let Ht=nt.parent,Bt=I.cameras;mt(I,Ht);for(let Kt=0;Kt<Bt.length;Kt++)mt(Bt[Kt],Ht);Bt.length===2?Et(I,T,S):I.projectionMatrix.copy(T.projectionMatrix),Xt(nt,I,Ht)};function Xt(nt,lt,bt){bt===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(bt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=uo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(nt){return u[nt]};let Ft=null;function Qt(nt,lt){if(f=lt.getViewerPose(c||r),g=lt,f!==null){let bt=f.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Ht=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,Ht=!0);for(let N=0;N<bt.length;N++){let ye=bt[N],kt=null;if(p!==null)kt=p.getViewport(ye);else{let Rt=d.getViewSubImage(h,ye);kt=Rt.viewport,N===0&&(t.setRenderTargetTextures(x,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(x))}let Pt=D[N];Pt===void 0&&(Pt=new xn,Pt.layers.enable(N),Pt.viewport=new ke,D[N]=Pt),Pt.matrix.fromArray(ye.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ye.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),N===0&&(I.matrix.copy(Pt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ht===!0&&I.cameras.push(Pt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let N=d.getDepthInformation(bt[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Bt&&Bt.includes("camera-access")&&b){t.state.unbindTexture(),d=i.getBinding();for(let N=0;N<bt.length;N++){let ye=bt[N].camera;if(ye){let kt=u[ye];kt||(kt=new ac,u[ye]=kt);let Pt=d.getCameraImage(ye);kt.sourceTexture=Pt}}}}for(let bt=0;bt<_.length;bt++){let Ht=E[bt],Bt=_[bt];Ht!==null&&Bt!==void 0&&Bt.update(Ht,lt,c||r)}Ft&&Ft(nt,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Zt=new pM;Zt.setAnimationLoop(Qt),this.setAnimationLoop=function(nt){Ft=nt},this.dispose=function(){}}},Ya=new Ai,$C=new Ze;function tR(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,S0(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,M,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),f(m,u)):u.isMeshStandardMaterial?(a(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(a(m,u),g(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),b(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,v,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Dn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Dn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,Ya.copy(x),Ya.x*=-1,Ya.y*=-1,Ya.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ya.y*=-1,Ya.z*=-1),m.envMapRotation.value.setFromMatrix4($C.makeRotationFromEuler(Ya)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=M*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function b(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eR(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let x=M.program;i.uniformBlockBinding(v,x)}function c(v,M){let x=s[v.id];x===void 0&&(g(v),x=f(v),s[v.id]=x,v.addEventListener("dispose",m));let _=M.program;i.updateUBOMapping(v,_);let E=t.render.frame;a[v.id]!==E&&(h(v),a[v.id]=E)}function f(v){let M=d();v.__bindingPointIndex=M;let x=e.createBuffer(),_=v.__size,E=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,x),x}function d(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=s[v.id],x=v.uniforms,_=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,w=x.length;E<w;E++){let R=Array.isArray(x[E])?x[E]:[x[E]];for(let T=0,S=R.length;T<S;T++){let D=R[T];if(p(D,E,T,_)===!0){let I=D.__offset,H=Array.isArray(D.value)?D.value:[D.value],z=0;for(let Y=0;Y<H.length;Y++){let Q=H[Y],rt=b(Q);typeof Q=="number"||typeof Q=="boolean"?(D.__data[0]=Q,e.bufferSubData(e.UNIFORM_BUFFER,I+z,D.__data)):Q.isMatrix3?(D.__data[0]=Q.elements[0],D.__data[1]=Q.elements[1],D.__data[2]=Q.elements[2],D.__data[3]=0,D.__data[4]=Q.elements[3],D.__data[5]=Q.elements[4],D.__data[6]=Q.elements[5],D.__data[7]=0,D.__data[8]=Q.elements[6],D.__data[9]=Q.elements[7],D.__data[10]=Q.elements[8],D.__data[11]=0):(Q.toArray(D.__data,z),z+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,I,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(v,M,x,_){let E=v.value,w=M+"_"+x;if(_[w]===void 0)return typeof E=="number"||typeof E=="boolean"?_[w]=E:_[w]=E.clone(),!0;{let R=_[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return _[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(v){let M=v.uniforms,x=0,_=16;for(let w=0,R=M.length;w<R;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let S=0,D=T.length;S<D;S++){let I=T[S],H=Array.isArray(I.value)?I.value:[I.value];for(let z=0,Y=H.length;z<Y;z++){let Q=H[z],rt=b(Q),W=x%_,St=W%rt.boundary,Et=W+St;x+=St,Et!==0&&_-Et<rt.storage&&(x+=_-Et),I.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=rt.storage}}}let E=x%_;return E>0&&(x+=_-E),v.__size=x,v.__cache={},this}function b(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(let v in s)e.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var Ao=class{constructor(t={}){let{canvas:n=H1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),b=new Int32Array(4),m=null,u=null,v=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,_=!1;this._outputColorSpace=Cn;let E=0,w=0,R=null,T=-1,S=null,D=new ke,I=new ke,H=null,z=new ne(0),Y=0,Q=n.width,rt=n.height,W=1,St=null,Et=null,mt=new ke(0,0,Q,rt),Xt=new ke(0,0,Q,rt),Ft=!1,Qt=new vo,Zt=!1,nt=!1,lt=new Ze,bt=new Z,Ht=new ke,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ie(){return R===null?W:1}let N=i;function ye(C,F){return n.getContext(C,F)}try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",yt,!1),n.addEventListener("webglcontextrestored",Mt,!1),n.addEventListener("webglcontextcreationerror",at,!1),N===null){let F="webgl2";if(N=ye(F,C),N===null)throw ye(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,Pt,Rt,de,Ut,Gt,Ae,be,U,A,G,et,ct,$,zt,xt,B,tt,j,dt,At,_t,pt,Lt;function P(){kt=new _w(N),kt.init(),_t=new JC(N,kt),Pt=new fw(N,kt,t,_t),Rt=new ZC(N,kt),Pt.reversedDepthBuffer&&h&&Rt.buffers.depth.setReversed(!0),de=new Sw(N),Ut=new OC,Gt=new KC(N,kt,Rt,Ut,Pt,_t,de),Ae=new pw(x),be=new yw(x),U=new CT(N),pt=new uw(N,U),A=new xw(N,U,de,pt),G=new Ew(N,A,U,de),j=new bw(N,Pt,Gt),xt=new dw(Ut),et=new IC(x,Ae,be,kt,Pt,pt,xt),ct=new tR(x,Ut),$=new BC,zt=new GC(kt),tt=new cw(x,Ae,be,Rt,G,p,l),B=new qC(x,G,Pt),Lt=new eR(N,de,Pt,Rt),dt=new hw(N,kt,de),At=new Mw(N,kt,de),de.programs=et.programs,x.capabilities=Pt,x.extensions=kt,x.properties=Ut,x.renderLists=$,x.shadowMap=B,x.state=Rt,x.info=de}P();let st=new F0(x,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(Q,rt,!1))},this.getSize=function(C){return C.set(Q,rt)},this.setSize=function(C,F,K=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,rt=F,n.width=Math.floor(C*W),n.height=Math.floor(F*W),K===!0&&(n.style.width=C+"px",n.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(Q*W,rt*W).floor()},this.setDrawingBufferSize=function(C,F,K){Q=C,rt=F,W=K,n.width=Math.floor(C*K),n.height=Math.floor(F*K),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,F,K,J){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,F,K,J),Rt.viewport(D.copy(mt).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,F,K,J){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,F,K,J),Rt.scissor(I.copy(Xt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(C){Rt.setScissorTest(Ft=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,K=!0){let J=0;if(C){let V=!1;if(R!==null){let vt=R.texture.format;V=vt===tf||vt===$h||vt===jh}if(V){let vt=R.texture.type,y=vt===wi||vt===ca||vt===yo||vt===xo||vt===Jh||vt===Qh,L=tt.getClearColor(),O=tt.getClearAlpha(),X=L.r,k=L.g,q=L.b;y?(g[0]=X,g[1]=k,g[2]=q,g[3]=O,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=X,b[1]=k,b[2]=q,b[3]=O,N.clearBufferiv(N.COLOR,0,b))}else J|=N.COLOR_BUFFER_BIT}F&&(J|=N.DEPTH_BUFFER_BIT),K&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",yt,!1),n.removeEventListener("webglcontextrestored",Mt,!1),n.removeEventListener("webglcontextcreationerror",at,!1),tt.dispose(),$.dispose(),zt.dispose(),Ut.dispose(),Ae.dispose(),be.dispose(),G.dispose(),pt.dispose(),Lt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",we),st.removeEventListener("sessionend",xc),Gi.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=de.autoReset,F=B.enabled,K=B.autoUpdate,J=B.needsUpdate,V=B.type;P(),de.autoReset=C,B.enabled=F,B.autoUpdate=K,B.needsUpdate=J,B.type=V}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let F=C.target;F.removeEventListener("dispose",it),Ct(F)}function Ct(C){Wt(C),Ut.remove(C)}function Wt(C){let F=Ut.get(C).programs;F!==void 0&&(F.forEach(function(K){et.releaseProgram(K)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,K,J,V,vt){F===null&&(F=Bt);let y=V.isMesh&&V.matrixWorld.determinant()<0,L=tr(C,F,K,J,V);Rt.setMaterial(J,y);let O=K.index,X=1;if(J.wireframe===!0){if(O=A.getWireframeAttribute(K),O===void 0)return;X=2}let k=K.drawRange,q=K.attributes.position,gt=k.start*X,ft=(k.start+k.count)*X;vt!==null&&(gt=Math.max(gt,vt.start*X),ft=Math.min(ft,(vt.start+vt.count)*X)),O!==null?(gt=Math.max(gt,0),ft=Math.min(ft,O.count)):q!=null&&(gt=Math.max(gt,0),ft=Math.min(ft,q.count));let Tt=ft-gt;if(Tt<0||Tt===1/0)return;pt.setup(V,J,L,K,O);let It,Ot=dt;if(O!==null&&(It=U.get(O),Ot=At,Ot.setIndex(It)),V.isMesh)J.wireframe===!0?(Rt.setLineWidth(J.wireframeLinewidth*Ie()),Ot.setMode(N.LINES)):Ot.setMode(N.TRIANGLES);else if(V.isLine){let ht=J.linewidth;ht===void 0&&(ht=1),Rt.setLineWidth(ht*Ie()),V.isLineSegments?Ot.setMode(N.LINES):V.isLineLoop?Ot.setMode(N.LINE_LOOP):Ot.setMode(N.LINE_STRIP)}else V.isPoints?Ot.setMode(N.POINTS):V.isSprite&&Ot.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ht=V._multiDrawStarts,Nt=V._multiDrawCounts,Dt=V._multiDrawCount,Vt=O?U.get(O).bytesPerElement:1,pe=Ut.get(J).currentProgram.getUniforms();for(let ee=0;ee<Dt;ee++)pe.setValue(N,"_gl_DrawID",ee),Ot.render(ht[ee]/Vt,Nt[ee])}else if(V.isInstancedMesh)Ot.renderInstances(gt,Tt,V.count);else if(K.isInstancedBufferGeometry){let ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nt=Math.min(K.instanceCount,ht);Ot.renderInstances(gt,Tt,Nt)}else Ot.render(gt,Tt)};function _e(C,F,K){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,xs(C,F,K),C.side=ps,C.needsUpdate=!0,xs(C,F,K),C.side=Pn):xs(C,F,K)}this.compile=function(C,F,K=null){K===null&&(K=C),u=zt.get(K),u.init(F),M.push(u),K.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),C!==K&&C.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let J=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let vt=V.material;if(vt)if(Array.isArray(vt))for(let y=0;y<vt.length;y++){let L=vt[y];_e(L,K,V),J.add(L)}else _e(vt,K,V),J.add(vt)}),u=M.pop(),J},this.compileAsync=function(C,F,K=null){let J=this.compile(C,F,K);return new Promise(V=>{function vt(){if(J.forEach(function(y){Ut.get(y).currentProgram.isReady()&&J.delete(y)}),J.size===0){V(C);return}setTimeout(vt,10)}kt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let le=null;function vi(C){le&&le(C)}function we(){Gi.stop()}function xc(){Gi.start()}let Gi=new pM;Gi.setAnimationLoop(vi),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(C){le=C,st.setAnimationLoop(C),C===null?Gi.stop():Gi.start()},st.addEventListener("sessionstart",we),st.addEventListener("sessionend",xc),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,F,R),u=zt.get(C,M.length),u.init(F),M.push(u),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Qt.setFromProjectionMatrix(lt,Ei,F.reversedDepth),nt=this.localClippingEnabled,Zt=xt.init(this.clippingPlanes,nt),m=$.get(C,v.length),m.init(),v.push(m),st.enabled===!0&&st.isPresenting===!0){let vt=x.xr.getDepthSensingMesh();vt!==null&&hn(vt,F,-1/0,x.sortObjects)}hn(C,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(St,Et),Kt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Kt&&tt.addToRenderList(m,C),this.info.render.frame++,Zt===!0&&xt.beginShadows();let K=u.state.shadowsArray;B.render(K,C,F),Zt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,V=m.transmissive;if(u.setupLights(),F.isArrayCamera){let vt=F.cameras;if(V.length>0)for(let y=0,L=vt.length;y<L;y++){let O=vt[y];$a(J,V,C,O)}Kt&&tt.render(C);for(let y=0,L=vt.length;y<L;y++){let O=vt[y];Xi(m,C,O,O.viewport)}}else V.length>0&&$a(J,V,C,F),Kt&&tt.render(C),Xi(m,C,F);R!==null&&w===0&&(Gt.updateMultisampleRenderTarget(R),Gt.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(x,C,F),pt.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(u=M[M.length-1],Zt===!0&&xt.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function hn(C,F,K,J){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Qt.intersectsSprite(C)){J&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);let y=G.update(C),L=C.material;L.visible&&m.push(C,y,L,K,Ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Qt.intersectsObject(C))){let y=G.update(C),L=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(y.boundingSphere===null&&y.computeBoundingSphere(),Ht.copy(y.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(L)){let O=y.groups;for(let X=0,k=O.length;X<k;X++){let q=O[X],gt=L[q.materialIndex];gt&&gt.visible&&m.push(C,y,gt,K,Ht.z,q)}}else L.visible&&m.push(C,y,L,K,Ht.z,null)}}let vt=C.children;for(let y=0,L=vt.length;y<L;y++)hn(vt[y],F,K,J)}function Xi(C,F,K,J){let V=C.opaque,vt=C.transmissive,y=C.transparent;u.setupLightsView(K),Zt===!0&&xt.setGlobalState(x.clippingPlanes,K),J&&Rt.viewport(D.copy(J)),V.length>0&&ua(V,F,K),vt.length>0&&ua(vt,F,K),y.length>0&&ua(y,F,K),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function $a(C,F,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new Hi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?_o:wi,minFilter:la,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let vt=u.state.transmissionRenderTarget[J.id],y=J.viewport||D;vt.setSize(y.z*x.transmissionResolutionScale,y.w*x.transmissionResolutionScale);let L=x.getRenderTarget(),O=x.getActiveCubeFace(),X=x.getActiveMipmapLevel();x.setRenderTarget(vt),x.getClearColor(z),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&tt.render(K);let k=x.toneMapping;x.toneMapping=ys;let q=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),Zt===!0&&xt.setGlobalState(x.clippingPlanes,J),ua(C,K,J),Gt.updateMultisampleRenderTarget(vt),Gt.updateRenderTargetMipmap(vt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let ft=0,Tt=F.length;ft<Tt;ft++){let It=F[ft],Ot=It.object,ht=It.geometry,Nt=It.material,Dt=It.group;if(Nt.side===Pn&&Ot.layers.test(J.layers)){let Vt=Nt.side;Nt.side=Dn,Nt.needsUpdate=!0,Ci(Ot,K,J,ht,Nt,Dt),Nt.side=Vt,Nt.needsUpdate=!0,gt=!0}}gt===!0&&(Gt.updateMultisampleRenderTarget(vt),Gt.updateRenderTargetMipmap(vt))}x.setRenderTarget(L,O,X),x.setClearColor(z,Y),q!==void 0&&(J.viewport=q),x.toneMapping=k}function ua(C,F,K){let J=F.isScene===!0?F.overrideMaterial:null;for(let V=0,vt=C.length;V<vt;V++){let y=C[V],L=y.object,O=y.geometry,X=y.group,k=y.material;k.allowOverride===!0&&J!==null&&(k=J),L.layers.test(K.layers)&&Ci(L,F,K,O,k,X)}}function Ci(C,F,K,J,V,vt){C.onBeforeRender(x,F,K,J,V,vt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,F,K,J,C,vt),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,x.renderBufferDirect(K,F,J,V,C,vt),V.side=ps,V.needsUpdate=!0,x.renderBufferDirect(K,F,J,V,C,vt),V.side=Pn):x.renderBufferDirect(K,F,J,V,C,vt),C.onAfterRender(x,F,K,J,V,vt)}function xs(C,F,K){F.isScene!==!0&&(F=Bt);let J=Ut.get(C),V=u.state.lights,vt=u.state.shadowsArray,y=V.state.version,L=et.getParameters(C,V.state,vt,F,K),O=et.getProgramCacheKey(L),X=J.programs;J.environment=C.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(C.isMeshStandardMaterial?be:Ae).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,X===void 0&&(C.addEventListener("dispose",it),X=new Map,J.programs=X);let k=X.get(O);if(k!==void 0){if(J.currentProgram===k&&J.lightsStateVersion===y)return Do(C,L),k}else L.uniforms=et.getUniforms(C),C.onBeforeCompile(L,x),k=et.acquireProgram(L,O),X.set(O,k),J.uniforms=L.uniforms;let q=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(q.clippingPlanes=xt.uniform),Do(C,L),J.needsLights=er(C),J.lightsStateVersion=y,J.needsLights&&(q.ambientLightColor.value=V.state.ambient,q.lightProbe.value=V.state.probe,q.directionalLights.value=V.state.directional,q.directionalLightShadows.value=V.state.directionalShadow,q.spotLights.value=V.state.spot,q.spotLightShadows.value=V.state.spotShadow,q.rectAreaLights.value=V.state.rectArea,q.ltc_1.value=V.state.rectAreaLTC1,q.ltc_2.value=V.state.rectAreaLTC2,q.pointLights.value=V.state.point,q.pointLightShadows.value=V.state.pointShadow,q.hemisphereLights.value=V.state.hemi,q.directionalShadowMap.value=V.state.directionalShadowMap,q.directionalShadowMatrix.value=V.state.directionalShadowMatrix,q.spotShadowMap.value=V.state.spotShadowMap,q.spotLightMatrix.value=V.state.spotLightMatrix,q.spotLightMap.value=V.state.spotLightMap,q.pointShadowMap.value=V.state.pointShadowMap,q.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=k,J.uniformsList=null,k}function Ro(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=To.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Do(C,F){let K=Ut.get(C);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function tr(C,F,K,J,V){F.isScene!==!0&&(F=Bt),Gt.resetTextureUnits();let vt=F.fog,y=J.isMeshStandardMaterial?F.environment:null,L=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Fa,O=(J.isMeshStandardMaterial?be:Ae).get(J.envMap||y),X=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,k=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),q=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,ft=!!K.morphAttributes.color,Tt=ys;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Tt=x.toneMapping);let It=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ot=It!==void 0?It.length:0,ht=Ut.get(J),Nt=u.state.lights;if(Zt===!0&&(nt===!0||C!==S)){let me=C===S&&J.id===T;xt.setState(J,C,me)}let Dt=!1;J.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Nt.state.version||ht.outputColorSpace!==L||V.isBatchedMesh&&ht.batching===!1||!V.isBatchedMesh&&ht.batching===!0||V.isBatchedMesh&&ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ht.instancing===!1||!V.isInstancedMesh&&ht.instancing===!0||V.isSkinnedMesh&&ht.skinning===!1||!V.isSkinnedMesh&&ht.skinning===!0||V.isInstancedMesh&&ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ht.instancingMorph===!1&&V.morphTexture!==null||ht.envMap!==O||J.fog===!0&&ht.fog!==vt||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==xt.numPlanes||ht.numIntersection!==xt.numIntersection)||ht.vertexAlphas!==X||ht.vertexTangents!==k||ht.morphTargets!==q||ht.morphNormals!==gt||ht.morphColors!==ft||ht.toneMapping!==Tt||ht.morphTargetsCount!==Ot)&&(Dt=!0):(Dt=!0,ht.__version=J.version);let Vt=ht.currentProgram;Dt===!0&&(Vt=xs(J,F,V));let pe=!1,ee=!1,Fe=!1,ae=Vt.getUniforms(),ce=ht.uniforms;if(Rt.useProgram(Vt.program)&&(pe=!0,ee=!0,Fe=!0),J.id!==T&&(T=J.id,ee=!0),pe||S!==C){Rt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ae.setValue(N,"projectionMatrix",C.projectionMatrix),ae.setValue(N,"viewMatrix",C.matrixWorldInverse);let Re=ae.map.cameraPosition;Re!==void 0&&Re.setValue(N,bt.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&ae.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ae.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,ee=!0,Fe=!0)}if(V.isSkinnedMesh){ae.setOptional(N,V,"bindMatrix"),ae.setOptional(N,V,"bindMatrixInverse");let me=V.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ae.setValue(N,"boneTexture",me.boneTexture,Gt))}V.isBatchedMesh&&(ae.setOptional(N,V,"batchingTexture"),ae.setValue(N,"batchingTexture",V._matricesTexture,Gt),ae.setOptional(N,V,"batchingIdTexture"),ae.setValue(N,"batchingIdTexture",V._indirectTexture,Gt),ae.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(N,"batchingColorTexture",V._colorsTexture,Gt));let Ce=K.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&j.update(V,K,Vt),(ee||ht.receiveShadow!==V.receiveShadow)&&(ht.receiveShadow=V.receiveShadow,ae.setValue(N,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ce.envMap.value=O,ce.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(ce.envMapIntensity.value=F.environmentIntensity),ee&&(ae.setValue(N,"toneMappingExposure",x.toneMappingExposure),ht.needsLights&&Mc(ce,Fe),vt&&J.fog===!0&&ct.refreshFogUniforms(ce,vt),ct.refreshMaterialUniforms(ce,J,W,rt,u.state.transmissionRenderTarget[C.id]),To.upload(N,Ro(ht),ce,Gt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(To.upload(N,Ro(ht),ce,Gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ae.setValue(N,"center",V.center),ae.setValue(N,"modelViewMatrix",V.modelViewMatrix),ae.setValue(N,"normalMatrix",V.normalMatrix),ae.setValue(N,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let me=J.uniformsGroups;for(let Re=0,He=me.length;Re<He;Re++){let re=me[Re];Lt.update(re,Vt),Lt.bind(re,Vt)}}return Vt}function Mc(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function er(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,F,K){let J=Ut.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ut.get(C.texture).__webglTexture=F,Ut.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let K=Ut.get(C);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0};let Uo=N.createFramebuffer();this.setRenderTarget=function(C,F=0,K=0){R=C,E=F,w=K;let J=!0,V=null,vt=!1,y=!1;if(C){let O=Ut.get(C);if(O.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(O.__webglFramebuffer===void 0)Gt.setupRenderTarget(C);else if(O.__hasExternalTextures)Gt.rebindTextures(C,Ut.get(C.texture).__webglTexture,Ut.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let q=C.depthTexture;if(O.__boundDepthTexture!==q){if(q!==null&&Ut.has(q)&&(C.width!==q.image.width||C.height!==q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(C)}}let X=C.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(y=!0);let k=Ut.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(k[F])?V=k[F][K]:V=k[F],vt=!0):C.samples>0&&Gt.useMultisampledRTT(C)===!1?V=Ut.get(C).__webglMultisampledFramebuffer:Array.isArray(k)?V=k[K]:V=k,D.copy(C.viewport),I.copy(C.scissor),H=C.scissorTest}else D.copy(mt).multiplyScalar(W).floor(),I.copy(Xt).multiplyScalar(W).floor(),H=Ft;if(K!==0&&(V=Uo),Rt.bindFramebuffer(N.FRAMEBUFFER,V)&&J&&Rt.drawBuffers(C,V),Rt.viewport(D),Rt.scissor(I),Rt.setScissorTest(H),vt){let O=Ut.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,O.__webglTexture,K)}else if(y){let O=F;for(let X=0;X<C.textures.length;X++){let k=Ut.get(C.textures[X]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+X,k.__webglTexture,K,O)}}else if(C!==null&&K!==0){let O=Ut.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,O.__webglTexture,K)}T=-1},this.readRenderTargetPixels=function(C,F,K,J,V,vt,y,L=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&y!==void 0&&(O=O[y]),O){Rt.bindFramebuffer(N.FRAMEBUFFER,O);try{let X=C.textures[L],k=X.format,q=X.type;if(!Pt.textureFormatReadable(k)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-J&&K>=0&&K<=C.height-V&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(F,K,J,V,_t.convert(k),_t.convert(q),vt))}finally{let X=R!==null?Ut.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(C,F,K,J,V,vt,y,L=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Ut.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&y!==void 0&&(O=O[y]),O)if(F>=0&&F<=C.width-J&&K>=0&&K<=C.height-V){Rt.bindFramebuffer(N.FRAMEBUFFER,O);let X=C.textures[L],k=X.format,q=X.type;if(!Pt.textureFormatReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(F,K,J,V,_t.convert(k),_t.convert(q),0);let ft=R!==null?Ut.get(R).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,ft);let Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await V1(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.deleteBuffer(gt),N.deleteSync(Tt),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,K=0){let J=Math.pow(2,-K),V=Math.floor(C.image.width*J),vt=Math.floor(C.image.height*J),y=F!==null?F.x:0,L=F!==null?F.y:0;Gt.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,y,L,V,vt),Rt.unbindTexture()};let Lo=N.createFramebuffer(),No=N.createFramebuffer();this.copyTextureToTexture=function(C,F,K=null,J=null,V=0,vt=null){vt===null&&(V!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=V,V=0):vt=0);let y,L,O,X,k,q,gt,ft,Tt,It=C.isCompressedTexture?C.mipmaps[vt]:C.image;if(K!==null)y=K.max.x-K.min.x,L=K.max.y-K.min.y,O=K.isBox3?K.max.z-K.min.z:1,X=K.min.x,k=K.min.y,q=K.isBox3?K.min.z:0;else{let Ce=Math.pow(2,-V);y=Math.floor(It.width*Ce),L=Math.floor(It.height*Ce),C.isDataArrayTexture?O=It.depth:C.isData3DTexture?O=Math.floor(It.depth*Ce):O=1,X=0,k=0,q=0}J!==null?(gt=J.x,ft=J.y,Tt=J.z):(gt=0,ft=0,Tt=0);let Ot=_t.convert(F.format),ht=_t.convert(F.type),Nt;F.isData3DTexture?(Gt.setTexture3D(F,0),Nt=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),Nt=N.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Dt=N.getParameter(N.UNPACK_ROW_LENGTH),Vt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pe=N.getParameter(N.UNPACK_SKIP_PIXELS),ee=N.getParameter(N.UNPACK_SKIP_ROWS),Fe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,X),N.pixelStorei(N.UNPACK_SKIP_ROWS,k),N.pixelStorei(N.UNPACK_SKIP_IMAGES,q);let ae=C.isDataArrayTexture||C.isData3DTexture,ce=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let Ce=Ut.get(C),me=Ut.get(F),Re=Ut.get(Ce.__renderTarget),He=Ut.get(me.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Re.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let re=0;re<O;re++)ae&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(C).__webglTexture,V,q+re),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,vt,Tt+re)),N.blitFramebuffer(X,k,y,L,gt,ft,y,L,N.DEPTH_BUFFER_BIT,N.NEAREST);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Ut.has(C)){let Ce=Ut.get(C),me=Ut.get(F);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Lo),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,No);for(let Re=0;Re<O;Re++)ae?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,V,q+Re):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,V),ce?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,vt,Tt+Re):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,vt),V!==0?N.blitFramebuffer(X,k,y,L,gt,ft,y,L,N.COLOR_BUFFER_BIT,N.NEAREST):ce?N.copyTexSubImage3D(Nt,vt,gt,ft,Tt+Re,X,k,y,L):N.copyTexSubImage2D(Nt,vt,gt,ft,X,k,y,L);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Nt,vt,gt,ft,Tt,y,L,O,Ot,ht,It.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,vt,gt,ft,Tt,y,L,O,Ot,It.data):N.texSubImage3D(Nt,vt,gt,ft,Tt,y,L,O,Ot,ht,It):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,gt,ft,y,L,Ot,ht,It.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,gt,ft,It.width,It.height,Ot,It.data):N.texSubImage2D(N.TEXTURE_2D,vt,gt,ft,y,L,Ot,ht,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pe),N.pixelStorei(N.UNPACK_SKIP_ROWS,ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe),vt===0&&F.generateMipmaps&&N.generateMipmap(Nt),Rt.unbindTexture()},this.initRenderTarget=function(C){Ut.get(C).__webglFramebuffer===void 0&&Gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Gt.setTextureCube(C,0):C.isData3DTexture?Gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Gt.setTexture2DArray(C,0):Gt.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,Rt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var Of=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],gi={...Object.fromEntries(Of.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},V0="quiet-sea-settings-v4";function xM(){try{let e=JSON.parse(localStorage.getItem(V0)||"null");return!e||typeof e!="object"?{...gi}:{...Object.fromEntries(Of.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:gi.outlineColor}}catch{return{...gi}}}var MM=`
uniform float uTime;
uniform float uWind;
uniform float uHeight;
uniform float uLength;
float swell(vec2 p){
  p /= uLength;
  float t=uTime;
  return uHeight*(1.0+uWind*.75)*(
    sin(dot(p,vec2(.08,.33))-t*.67)*.74+
    sin(dot(p,vec2(-.12,.21))-t*.49+1.7)*.39+
    sin(dot(p,vec2(.045,-.46))+t*.38+2.3)*.22);
}
float secondary(vec2 p){
  p/=uLength;
  return uHeight*(1.+uWind*.45)*(
    sin(dot(p,vec2(.32,1.03))-uTime*1.05+sin(p.x*.12))*.105+
    sin(dot(p,vec2(-.49,.72))-uTime*.83+1.9)*.065);
}
float water(vec2 p){return swell(p)+secondary(p);}
vec3 macroNormal(vec2 p){
  float e=.08;
  return normalize(vec3(swell(p-vec2(e,0.))-swell(p+vec2(e,0.)),2.*e,
    swell(p-vec2(0.,e))-swell(p+vec2(0.,e))));
}
vec3 surfaceNormal(vec2 p){
  float e=.06;
  return normalize(vec3(water(p-vec2(e,0.))-water(p+vec2(e,0.)),2.*e,
    water(p-vec2(0.,e))-water(p+vec2(0.,e))));
}
vec3 fineNormal(vec2 p){
  vec3 n=surfaceNormal(p);
  float fade=1.-smoothstep(35.,145.,length(cameraPosition.xz-p));
  // Two directional capillary trains: highlights only, never the large toon masses.
  vec2 ripple=vec2(
    cos(dot(p,vec2(.9,2.7))-uTime*1.8)*.018,
    cos(dot(p,vec2(-1.2,3.6))+uTime*1.55)*.024);
  n.xz+=ripple*fade;
  return normalize(n);
}
`,Pf=class{constructor(){this.renderer=new Ao({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Cn,this.camera=new xn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Ha;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,f=c+1;s.push(o,c,l,l,c,f)}this.geometry=new di,this.geometry.setAttribute("position",new hi(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:gi.blockSize},uCohesion:{value:gi.cohesion},uDarkAmount:{value:gi.darkAmount},uCreamAmount:{value:gi.creamAmount},uOutline:{value:gi.outline},uOutlineColor:{value:new Z(241/255,213/255,156/255)},uResolution:{value:new he(1440,900)}},this.material=new jn({uniforms:this.uniforms,side:Pn,transparent:!0,vertexShader:MM+`
        varying vec3 vWorld;
        void main(){
          vec3 p=position;
          p.y=water(p.xz);
          vWorld=p;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
          float sx=gl_Position.x/gl_Position.w;
          float distant=smoothstep(65.,420.,-p.z);
          float horizonWave=sin(sx*5.2+uTime*.23)*.018+sin(sx*10.7-uTime*.17)*.006;
          gl_Position.y+=horizonWave*distant*gl_Position.w;
        }`,fragmentShader:MM+`
        uniform float uDay,uCloud,uGlint;
        uniform float uBlockSize,uCohesion,uDarkAmount,uCreamAmount,uOutline;
        uniform vec3 uOutlineColor;
        uniform vec2 uResolution;
        varying vec3 vWorld;
        void main(){
          vec2 p=vWorld.xz/uLength;
          vec3 n=surfaceNormal(vWorld.xz);
          vec3 macro=macroNormal(vWorld.xz);
          vec3 view=normalize(cameraPosition-vWorld);
          float night=smoothstep(.56,.92,uDay);
          vec3 blue=mix(vec3(.165,.405,.675),vec3(.075,.16,.30),night);
          vec3 lavender=mix(vec3(.46,.55,.72),vec3(.21,.27,.43),night);
          vec3 cream=mix(vec3(.945098,.835294,.611765),vec3(.64,.69,.72),night);
          blue=mix(blue,vec3(.25,.37,.49),uCloud*.28);
          lavender=mix(lavender,vec3(.43,.48,.58),uCloud*.3);
          // Continuous cel faces follow the wave normal; no random fragment texture.
          float exposure=dot(n,normalize(vec3(-.25,.65,-.7)));
          float back=step(exposure,mix(-.02,.8,uDarkAmount));
          vec3 c=mix(blue,lavender,back);
          float pixel=uResolution.y/900.*mix(1.,.3,smoothstep(18.,120.,length(cameraPosition-vWorld)));
          // A broad sweep over the wave shoulder, then its finer raised lip.
          float shoulder=dot(n,normalize(vec3(.1,.5,-.8)));
          vec2 paint=p/uBlockSize;
          float wavePhase=paint.y*.36+sin(paint.x*.17+uTime*.17)*.75-uTime*.55;
          float variation=sin(paint.x*.54+paint.y*.08+uTime*.17);
          float lipField=shoulder-(.48+variation*.035);
          float lipWidth=max(fwidth(lipField),.0001)*uOutline*pixel;
          float lip=step(abs(lipField),lipWidth);
          float breaking=step(.08,water(vWorld.xz)/(uHeight*(1.+uWind*.75)));
          float sweepWidth=.007+uCreamAmount*.027;
          float sweep=step(abs(lipField+.025),sweepWidth)*step(.62,macro.y)*breaking;
          float gate=step(mix(.65,-.7,uCohesion),sin(p.x*.27+p.y*.11));
          if(uCreamAmount>.01 && sweep*gate>.5)c=cream;
          // Darker/lighter faces also receive the chosen contour colour.
          float faceEdge=abs(exposure-mix(-.02,.8,uDarkAmount));
          float faceWidth=max(fwidth(exposure),.0001)*uOutline*pixel*.38;
          if(uOutline>0. && faceEdge<faceWidth && breaking>.5)c=uOutlineColor;
          if(uOutline>0. && lip>.5)c=uOutlineColor;
          // A few long painterly strokes on the front face share the same colour picker.
          float stripe=sin(wavePhase*1.65+sin(p.x*.31)*.3);
          float strokeWidth=fwidth(stripe)*uOutline*pixel*.6;
          float stroke=step(abs(stripe-.86),strokeWidth)*step(.35,sin(p.x*.44+p.y*.12));
          if(uOutline>0. && stroke>.5 && macro.y>.85 && water(vWorld.xz)>.1)c=uOutlineColor;
          // Cream glints remain independent of custom outline colours.
          vec3 light=normalize(vec3(.15,.5,-.7));
          float shine=pow(max(dot(n,normalize(light+view)),0.),100.);
          if(shine>1.-uGlint*.5 && uGlint>.01 && uCreamAmount>.01 && variation>.25)c=cream;
          vec2 uv=gl_FragCoord.xy/uResolution;
          gl_FragColor=vec4(c,1.);
        }`}),this.mesh=new Sn(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...gi},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let f=this.uniforms;f.uTime.value=s.elapsed,f.uWind.value=s.wind,f.uDay.value=s.time,f.uCloud.value=s.cloud,f.uHeight.value=this.settings.height,f.uLength.value=this.settings.length,f.uGlint.value=this.settings.glint,f.uBlockSize.value=this.settings.blockSize,f.uCohesion.value=this.settings.cohesion,f.uDarkAmount.value=this.settings.darkAmount,f.uCreamAmount.value=this.settings.creamAmount,f.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;f.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var Bf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],Ja={...Object.fromEntries(Bf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},k0="quiet-sea-paper-v1";function SM(){try{let e=JSON.parse(localStorage.getItem(k0)||"null");if(!e||typeof e!="object")return{...Ja};let t=Object.fromEntries(Bf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ja[n];return t}catch{return{...Ja}}}var zf=class{constructor(){this.settings={...Ja},this.renderer=new Ao({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pi,this.scene=new Ha,this.camera=new ka(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new hc(16777215,.65),this.scene.add(this.ambient),this.light=new uc(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new ne,front:new ne,mix:new ne}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new di,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let h=i*2+d;o.push(h,h+i,h+1,h+1,h+i,h+i+1)}a.setAttribute("position",new Mn(r,3).setUsage(v0)),a.setIndex(o);let l=new Mn(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new oc({color:16777215,side:Pn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
paperCoord=paperPattern;`),d.fragmentShader=`varying vec2 paperCoord;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float column=paperCoord.x/54.0;
          float arc=4.0*cos(fract(column)*6.2831853);
          float distanceToLine=abs(fract((paperCoord.y+arc)/15.0+.5)-.5)*15.0;
          float stroke=1.0-smoothstep(.38,1.25,distanceToLine);
          float ends=smoothstep(.06,.22,fract(column))*(1.0-smoothstep(.78,.94,fract(column)));
          float fade=smoothstep(5.0,16.0,paperCoord.y)*(1.0-smoothstep(65.0,115.0,paperCoord.y));
          // Keep the far sheet's silhouette readable through the sheets above it.
          float cutEdge=1.0-smoothstep(1.0,4.0,paperCoord.y);
          diffuseColor.rgb*=1.0-stroke*ends*fade*.27;
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.38,cutEdge*.75);
          // Translucent sheets thin out away from their cut edge, avoiding a
          // stack of full-screen alpha fills that hides the overlaps.
          float transmission=clamp(1.0-opacity,0.0,1.0);
          float tail=smoothstep(45.0,180.0,paperCoord.y);
          diffuseColor.a*=1.0-tail*transmission*.90;
        `)};let f=new Sn(a,c);f.renderOrder=s,f.castShadow=s>0,f.receiveShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.sheets.push({mesh:f,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,f=t.canvas.height,d=Math.min(1,1920/c),h=Math.round(c*d),p=Math.round(f*d);if(h!==this.width||p!==this.height){this.width=h,this.height=p,this.renderer.setSize(h,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let x=this.light.shadow.camera;x.left=-n*.8,x.right=n*.8,x.top=800,x.bottom=-800,x.updateProjectionMatrix()}let g=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=g*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let b=x0.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-b*.25,1-b*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,v=i/2+24+u+20*m;this.contactContour=[];let M=(x,_)=>Math.sin(x*(4.2+_*.32)+_*1.87+this.clock*.35)*.65+Math.sin(x*9.1-_*.8-this.clock*.22)*.22+Math.sin(x*2.1+_)*.3;for(let x=0;x<r;x++){let _=this.sheets[x],E=x/(r-1),w=x*(a.thickness+3),R=_.geometry.attributes.position;for(let T=0;T<=o;T++){let S=T/o*2-1,D=S*(n/2+65),I;if(x===0)I=i*.39+(Math.sin(S*3.9+this.clock*.22)*19+Math.sin(S*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(x===1)I=(i*.39+v)*.5+(M(S,x)-M(0,x))*13*a.amplitude,I-=Math.pow(Math.abs(S),1.7)*a.curvature*20;else{let Y=(x-2)/Math.max(1,r-3),Q=v+Math.pow(Y,1.08)*(i-v+65)*a.spacing,rt=Math.pow(Math.abs(S),1.7)*a.curvature*(28+Y*110),W=(M(S,x)-M(0,x))*(17+Y*32)*a.amplitude*(1+s.wind*.45);I=Q-rt+W,x===2&&this.contactContour.push([D+n/2,I])}let H=_.geometry.attributes.paperPattern,z=D+x*19;H.setXY(T,z,0),H.setXY(l+T,z,i+150-I),H.setXY(l*2+T,z,0),H.setXY(l*3+T,z,0),R.setXYZ(T,D,-I,w),R.setXYZ(l+T,D,-i-150,w),R.setXYZ(l*2+T,D,-I,w),R.setXYZ(l*3+T,D,-I,w-a.thickness)}R.needsUpdate=!0,_.geometry.attributes.paperPattern.needsUpdate=!0,_.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,E),this.colors.mix.multiplyScalar(1-b*.57-s.cloud*.12),_.material.color.copy(this.colors.mix),_.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var Ff=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Qa={...Object.fromEntries(Ff.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},G0="quiet-sea-mineral-bands-v1";function bM(){try{let e=JSON.parse(localStorage.getItem(G0)||"null");if(!e||typeof e!="object")return{...Qa};let t=Object.fromEntries(Ff.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Qa[n];return t}catch{return{...Qa}}}var Bn=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},EM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),_c=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),TM=(e,t=1)=>`rgba(${e.join(",")},${t})`,Hf=class{constructor(){this.settings={...Qa},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=Bn(a+43)*t,o=Bn(a+971)*n,l=.4+Bn(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*Bn(a+136))}for(let a=0;a<t*n/1100;a++){let r=Bn(a+727)*t,o=Bn(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(Bn(a*19+l)-.5)*13,o+(Bn(a*23+l+74)-.5)*10,.7+Bn(l+a)*2,.6+Bn(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=EM(a.waterColor),h=EM(a.threadColor),p=[d,_c(d,[88,135,162],.57),_c(d,h,.24),_c(d,h,.57),h].map(m=>_c(m,[17,45,59],f*.63+s.cloud*.055)),g=[0,.075,.225,.445,.74],b=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let u=Math.sin(c*.7+m*1.6)*l*.008,v=o+l*Math.pow(g[m],1/a.height),M=l*b[m]*(.5+a.length*.5),x=(m%2?1:-1)*l*.012*a.transparency,_=v-M*.5+u,E=v+M*.5+u,w=l*(.012+m*.009)*a.height*(1+s.wind*.2),R=S=>{let D=S/n,I=D*(6.5+a.length*1.3);return _+(E-_)*D+x*Math.sin(D*3)+w*(Math.sin(I-c*1.4+m*1.35)+.22*Math.sin(I*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,R(-8));for(let S=0;S<=n+8;S+=6)t.lineTo(S,R(S));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=TM(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let T=Math.round(n*l/2600*a.density/50);for(let S=0;S<T;S++){let D=Bn(S+m*523)*n,I=o+Bn(S+m*922+48)*l;t.fillStyle=TM(_c(p[m],[193,206,179],.24),.16);let H=1+Bn(S+683)*3;t.fillRect(D,I,H,1+Bn(S+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Vf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],ja={...Object.fromEntries(Vf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},X0="quiet-sea-gold-ink-v1";function AM(){try{let e=JSON.parse(localStorage.getItem(X0)||"null");if(!e||typeof e!="object")return{...ja};let t=Object.fromEntries(Vf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:ja[n];return t}catch{return{...ja}}}var $e=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},wM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),CM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),kf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...ja},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=$e(a+23)*t,o=$e(a+492)*n,l=.3+$e(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+$e(a+172)))}for(let a=0;a<t*n/230;a++){let r=$e(a+715)*t,o=$e(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+$e(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+$e(a+192)*5,o+($e(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=CM(wM(a.baseColor),[5,22,52],f*.53),h=CM(wM(a.lineColor),[204,170,96],f*.2),p=(E=1)=>`rgba(${h.join(",")},${E})`,g=E=>l+Math.min(31,c*.048)*a.height*(Math.sin(E/Math.max(400,n)*9+o*.14)+.38*Math.sin(E/Math.max(400,n)*19-.7))+Math.sin(E*.075)*.65,b=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(E,w)=>{for(let R of b){let T=(E-R.x)/R.rx,S=(w-R.y)/R.ry,D=T*T+S*S,I=(2.65+.13*Math.sin(o*.2+R.seed))*Math.exp(-D*.65),H=Math.cos(I),z=Math.sin(I);E=R.x+(T*H-S*z)*R.rx,w=R.y+(T*z+S*H)*R.ry}return[E,w]},u=(E,w)=>{if(E.length<2)return;let R=E.map((T,S)=>{let D=E[Math.max(0,S-1)],I=E[Math.min(E.length-1,S+1)],H=I[0]-D[0],z=I[1]-D[1],Y=Math.hypot(H,z)||1;return[-z/Y,H/Y]});t.fillStyle=p(w),t.beginPath();for(let T=0;T<E.length;T++){let[S,D,I]=E[T],[H,z]=R[T];T===0?t.moveTo(S+H*I,D+z*I):t.lineTo(S+H*I,D+z*I)}for(let T=E.length-1;T>=0;T--){let[S,D,I]=E[T],[H,z]=R[T];t.lineTo(S-H*I,D-z*I)}t.closePath(),t.fill()},v=(E,w)=>{let R=(E-n*.5)/Math.max(500,n)*8/a.length,T=Math.min(.145,.105*a.height*(1+s.wind*.2)),S=c*T*(.35+.65*w),D=w*3.2+.3*Math.sin(w*4);return g(E)+w*(i-g(E))+S*(Math.sin(R+o*.28+D)+.32*Math.sin(R*1.65-o*.17-w*2)+.09*Math.sin(R*5.7+w*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,g(0));for(let E=0;E<=n+8;E+=5)t.lineTo(E,g(E));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let M=Math.round(a.density);for(let E=-2;E<M+3;E++){let w=(E+.8*$e(E+75))/M,R=$e(E+153)*6.283,T=(.4+$e(E+941)*.33)*(1-s.cloud*.12),S=(.45+a.width*2.15)*(.6+.4*Math.max(0,w))*(.6+$e(E+623)),D=z=>v(z,w)+Math.sin(z*.1+R)*.65+Math.sin(z*.43+E)*.32,I=[],H=()=>{if(I.length<2){I=[];return}u(I,T*(.5+.5*$e(I[0][0]+E*331))),I=[]};for(let z=-8;z<=n+8;z+=3){let Y=Math.floor((z+8)/Math.max(13,n/49));if($e(E*137+Y)>.82){H();continue}let Q=.05+1.35*Math.pow(.5+.5*Math.sin(z*.023+R),2.1)+.32*$e(Math.floor(z/3)+E*739),[rt,W]=m(z,D(z));I.push([rt,W,Math.max(.08,S*Q*.5)])}H()}let x=Math.round(a.spectrum*n*c/10500);for(let E=0;E<x;E++){let w=(.02+.96*$e(E+1923))*n,R=.025+.95*$e(E+836),[T,S]=m(w,v(w,R)),D=(2.2+$e(E+418)*4.2)*(.65+.35*R),I=.78+.15*Math.sin(o*.65+E*3.7);t.fillStyle=p(I),t.beginPath(),t.moveTo(T,S-D*1.5),t.quadraticCurveTo(T+D*.2,S-D*.18,T+D*.75,S),t.quadraticCurveTo(T+D*.17,S+D*.2,T,S+D*1.5),t.quadraticCurveTo(T-D*.2,S+D*.2,T-D*.75,S),t.quadraticCurveTo(T-D*.18,S-D*.2,T,S-D*1.5),t.fill(),E%4===0&&(t.fillStyle=p(.45),t.fillRect(T+D*1.6,S+D,1,1))}let _=[];for(let E=0;E<=n+3;E+=3){if($e(Math.floor(E/19)+319)>.9){u(_,.8),_=[];continue}let w=.25+1.1*Math.pow(.5+.5*Math.sin(E*.028+.8),1.6);_.push([E,g(E)+.7,(.6+a.width*1.4)*w])}u(_,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var nR=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],iR=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],W0=nR.map((e,t)=>({title:e,works:iR.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var q0=Math.PI*2,Yt=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ke=(e,t,n)=>e.map((i,s)=>i+(t[s]-i)*n),Ge=(e,t=1)=>`rgba(${e.map(n=>Math.round(Math.max(0,Math.min(255,n)))).join(",")},${t})`,Y0=(e,t,n)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)},Co=new Map;function RM(e,t,n,i,s){let a=Yt(s+2701)*q0,r=.45+Yt(s+2801)*.8,o=4+s%3;e.beginPath();for(let l=0;l<o;l++){let c=a+l*q0/o,f=i*(.55+Yt(s*7+l+2901)*.45),d=t+Math.cos(c)*f,h=n+Math.sin(c)*f*r;l?e.lineTo(d,h):e.moveTo(d,h)}e.closePath()}function Z0(e,t,n,i,s,a){let r=Ke(i,[225,220,199],.4),o=Ke(i,[0,0,0],.65);for(let l=0;l<t*n/s;l++){let c=.5+Yt(l+40)*1.8;e.fillStyle=Ge(l%3?r:o,a*(.35+Yt(l+14))),e.fillRect(Yt(l+12)*t,Yt(l+18)*n,c,c*(.5+Yt(l+20)*.5))}}function sR(e,t,n,i,s){for(let a=0;a<4;a++){let r=t*(a*.32-.3);e.fillStyle=Ge(Ke(s,i,.35),.09),e.beginPath(),e.moveTo(r,0),e.lineTo(r+t*.035,0),e.lineTo(r+t*.5,n),e.lineTo(r+t*.22,n),e.closePath(),e.fill()}}function aR(e,t,n,i,s){let a=Ke(s,i,.34),r=Ke(s,i,.68),o=Math.max(t,n);e.save(),e.translate((t-o)/2,(n-o)/2),e.scale(o/1e3,o/1e3);let l=[[[-60,1e3],[170,650],[420,940],[545,710]],[[545,710],[670,475],[800,720],[1010,460]],[[290,840],[70,580],[380,535],[430,650]],[[545,710],[305,570],[360,360],[630,410]],[[720,640],[980,610],[960,285],[735,330]],[[630,410],[650,210],[375,130],[335,280]]],c=(p,g)=>{let b=1-g;return[b*b*b*p[0][0]+3*b*b*g*p[1][0]+3*b*g*g*p[2][0]+g*g*g*p[3][0],b*b*b*p[0][1]+3*b*b*g*p[1][1]+3*b*g*g*p[2][1]+g*g*g*p[3][1]]};function f(p,g){e.save(),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.strokeStyle=Ge(a),e.lineWidth=g,e.lineCap="round",e.stroke(p),e.shadowColor="transparent",e.strokeStyle=Ge(r,.5),e.lineWidth=.7,e.stroke(p),e.restore()}function d(p,g,b,m,u,v,M){let x=R=>[b*R,Math.sin(R*Math.PI)*b*v],_=R=>Math.pow(Math.sin(R*Math.PI),.75)*m*(.76+.24*Math.sin(R*Math.PI*13+M)),E=new Path2D;for(let R=0;R<2;R++)for(let T=0;T<=48;T++){let S=R?1-T/48:T/48,[D,I]=x(S),H=_(S)*(R?-1:1);!R&&!T?E.moveTo(D,I+H):E.lineTo(D,I+H)}E.closePath();for(let R of[.18,.3,.44,.59,.73,.84])for(let T of[-1,1]){let S=x(R-.035),D=x(R+.07),I=T*_(R+.07)*.7;E.moveTo(S[0],S[1]+T*2),E.bezierCurveTo(S[0]+b*.055,S[1]+I*.16,D[0]+b*.035,D[1]+I*.65,D[0],D[1]+I),E.bezierCurveTo(D[0]-b*.07,D[1]+I*.55,S[0]-b*.035,S[1]+I*.2,S[0],S[1]+T*2),E.closePath()}e.save(),e.translate(p,g),e.rotate(u),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.fillStyle=Ge(a),e.fill(E,"evenodd"),e.shadowColor="transparent",e.strokeStyle=Ge(r,.46),e.lineWidth=.65,e.stroke(E);let w=new Path2D;w.moveTo(0,0);for(let R=1;R<=32;R++){let T=x(R/32);w.lineTo(...T)}e.strokeStyle=Ge(r,.45),e.lineWidth=.65,e.stroke(w),e.restore()}function h(p,g,b,m,u){let v=p-Math.cos(m)*b,M=g-Math.sin(m)*b,x=new Path2D;for(let _=0;_<=96;_++){let E=_/96,w=m+E*q0*1.35,R=b*Math.pow(1-E,1.15),T=v+Math.cos(w)*R,S=M+Math.sin(w)*R;_?x.lineTo(T,S):x.moveTo(T,S)}f(x,u)}l.forEach((p,g)=>{let b=new Path2D;b.moveTo(...p[0]),b.bezierCurveTo(...p[1],...p[2],...p[3]),f(b,8-g*.6),[.16,.35,.57,.79].forEach((M,x)=>{let _=M+(Yt(g*19+x+85)-.5)*.06,E=c(p,_),w=c(p,_+.01),R=Math.atan2(w[1]-E[1],w[0]-E[0]);for(let T of[-1,1]){if(g>3&&x===0&&T===1)continue;let S=g*71+x*13+T+200;d(E[0],E[1],100+Yt(S)*86,22+Yt(S+15)*27,R+T*(.65+Yt(S+25)*.5),T*(.12+Yt(S+35)*.19),S)}});let u=p[3],v=Math.atan2(u[1]-p[2][1],u[0]-p[2][0]);h(u[0],u[1],47+Yt(g+800)*31,v-Math.PI/2,4.6-g*.3)}),[[258,786,63,.3],[470,582,72,2.2],[813,506,67,-.5],[493,326,56,2.7]].forEach(([p,g,b,m])=>{h(p,g,b,m,3.6),h(p+7,g-5,b*.77,m+.08,1.1)}),e.restore(),e.save(),e.globalCompositeOperation="destination-in",e.fillStyle="rgba(0,0,0,.23)",e.fillRect(0,0,t,n),e.restore(),Z0(e,t,n,s,280,.035)}function rR(e,t,n,i,s){Z0(e,t,n,s,70,.23);let a=[Ke(i,[228,239,235],.7),Ke(i,[210,188,229],.65),Ke(i,[239,214,159],.65)];for(let r=0;r<t*n/650;r++){let o=Yt(r+100)*t,l=Yt(r+200)*n,c=.9+Yt(r+300)*2.9;e.fillStyle=Ge(a[r%3],.12+Yt(r+400)*.28),RM(e,o,l,c,r),e.fill(),r%4===0&&(e.strokeStyle=Ge(a[(r+1)%3],.25),e.lineWidth=.6,e.stroke())}for(let r=0;r<25;r++){let o=Yt(r+510)*t,l=Yt(r+610)*n,c=8+Yt(r+710)*32,f=e.createRadialGradient(o,l,0,o,l,c);f.addColorStop(0,Ge(a[r%3],.035)),f.addColorStop(1,Ge(a[r%3],0)),e.fillStyle=f,e.fillRect(o-c,l-c,c*2,c*2)}}function oR(e,t,n,i,s){let r=[Ke(s,i,.08),Ke(s,i,.2),Ke(s,i,.34),Ke(s,[0,2,7],.25)];for(let o=0;o<n;o+=8)for(let l=0;l<t;l+=8){let c=l/8,f=o/8,d=Yt(c*73+f*193+811);if(d<.34)continue;let h=Yt(Math.floor(c/6)*97+Math.floor(f/6)*251);e.fillStyle=Ge(r[Math.floor((d*.7+h*.3)*4)%4],.18+d*.38),e.fillRect(l,o,8,8)}for(let o=0;o<t*n/1300;o++){let l=Math.floor(Yt(o+912)*t/8)*8,c=Math.floor(Yt(o+1012)*n/8)*8;e.fillStyle=Ge(Ke(i,[202,222,207],.3),.1+Yt(o+111)*.14),e.fillRect(l,c,8,8)}}function lR(e,t){let n=[...e,...t].map(o=>Math.round(o/8)).join(":");if(Co.has(n))return Co.get(n);let i=document.createElement("canvas");i.width=96,i.height=96;let s=i.getContext("2d"),a=s.createImageData(96,96),r=[Ke(t,e,.5),Ke(e,[177,220,229],.46),Ke(e,[247,243,215],.78)];for(let o=0;o<96;o++)for(let l=0;l<96;l++){let c=(l-47.5)/45,f=(o-47.5)/45,d=c*c+f*f;if(d>=1)continue;let h=Math.sqrt(1-d),p=-.45*c-.55*f+.7*h,g=p>.91?2:p>.64?1:0,b=Math.sqrt(d),m=(b>.91?.66:b>.72?.25:.055)+(g===2?.46:0),u=1-Y0(.97,1,b),v=(o*96+l)*4;for(let M=0;M<3;M++)a.data[v+M]=r[g][M];a.data[v+3]=Math.min(1,m)*u*255}return s.putImageData(a,0,0),Co.set(n,i),Co.size>4&&Co.delete(Co.keys().next().value),i}function DM(e,{w:t,h:n,ratio:i,color:s,deep:a}){let r=document.createElement("canvas");r.width=Math.ceil(t*i),r.height=Math.ceil(n*i);let o=r.getContext("2d");o.scale(i,i),e===0&&sR(o,t,n,s,a),e===1&&aR(o,t,n,s,a),e===2&&rR(o,t,n,s,a),e===3&&Z0(o,t,n,a,190,.05),e===4&&oR(o,t,n,s,a),o.globalCompositeOperation="destination-in";let l=o.createLinearGradient(0,0,0,n*.33);return l.addColorStop(0,"#0000"),l.addColorStop(.25,"#0000"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,n),o.globalCompositeOperation="source-over",r}function UM(e,t,{w:n,h:i,color:s,deep:a,time:r,alpha:o}){if(o<=.001)return;e.save(),e.globalAlpha=o;let l=c=>Y0(i*.13,i*.33,c)*(1-Y0(i*.95,i*1.06,c));if(t===0){let c=lR(s,a),f=Math.max(12,Math.round(n/62));for(let d=0;d<f;d++){let h=i*.94,p=15+Yt(d+21)*18,g=Yt(d+41)*n+Math.sin(r*.5+d)*8+Math.sin(r*.17+d*2)*5,b=i*.1+((Yt(d+61)*h-r*p)%h+h)%h,m=8+Yt(d+81)*24;e.globalAlpha=o*l(b)*(.55+Yt(d+101)*.4),e.drawImage(c,g-m,b-m,m*2,m*2)}}if(t===3){let c=Ke(s,[235,204,143],.88),f=Math.max(14,Math.round(n/36));for(let d=0;d<f;d++){let h=i*.94,p=11+Yt(d+31)*12,g=Yt(d+71)*n,b=E=>g+Math.sin(E*.35+d)*9+Math.sin(E*.11+d*2)*5,m=b(r),u=i*.1+((Yt(d+91)*h-r*p)%h+h)%h,v=2.7+Yt(d+131)*3.4,M=60+Yt(d+151)*100,x=(.45+Yt(d+171)*.4)*l(u),_=e.createLinearGradient(m,u,m,u+M);_.addColorStop(0,Ge(c,x*.7)),_.addColorStop(.45,Ge(c,x*.28)),_.addColorStop(1,Ge(c,0)),e.strokeStyle=_,e.lineWidth=.65+Yt(d+191)*.55,e.lineCap="round",e.beginPath(),e.moveTo(m,u);for(let E=1;E<=22;E++){let w=E/22,R=b(r-w*M/p)+Math.sin(w*9+d)*2*w;e.lineTo(R,u+w*M)}e.stroke(),e.fillStyle=Ge(c,x),e.beginPath(),e.moveTo(m,u-v*1.8),e.lineTo(m+v*.27,u-v*.3),e.lineTo(m+v,u),e.lineTo(m+v*.27,u+v*.3),e.lineTo(m,u+v*1.8),e.lineTo(m-v*.27,u+v*.3),e.lineTo(m-v,u),e.lineTo(m-v*.27,u-v*.3),e.closePath(),e.fill()}}if(t===2)for(let c=0;c<45;c++){let f=Yt(c+1131)*n,d=Yt(c+1251)*i,h=1.8+Yt(c+1381)*3.3,p=5.5+Yt(c+7001)*5,g=r+Yt(c+7101)*23,b=Math.floor(g/p),m=0;for(let u=b-1;u<=b+1;u++){let v=c*97+u*173,M=(u+.22+Yt(v+7201)*.56)*p,x=1.6+Yt(v+7301)*1.8,_=.4+Yt(v+7401)*.6;m+=Math.exp(-Math.pow((g-M)/x,2)*2)*_}e.fillStyle=Ge(Ke(s,c%2?[240,217,174]:[204,226,243],.77),Math.min(1,m)*.62*l(d)),RM(e,f,d,h,c+5e3),e.fill()}if(t===4){let f=Math.max(16,Math.round(n/42)),d=Ke(s,[239,225,174],.72);for(let h=0;h<f;h++){let p=Math.round(Yt(h+1511)*n/4)*4,g=Math.round(Yt(h+1611)*i/4)*4,b=(.35+.45*Math.pow(.5+.5*Math.sin(r*.6+h*2.1),3))*l(g);e.fillStyle=Ge(d,b*.55),e.fillRect(p-8,g,20,4),e.fillRect(p,g-8,4,20),e.fillStyle=Ge(d,b),e.fillRect(p,g,4,4),e.fillStyle=Ge(d,b*.14),e.fillRect(p-12,g,4,4),e.fillRect(p+12,g,4,4),e.fillRect(p,g-12,4,4),e.fillRect(p,g+12,4,4)}}e.restore()}var LM=["cel","paper","mineral","gold","pixel"],cR=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function NM(e){let t=document.createElement("canvas");t.className="is-current",t.setAttribute("aria-hidden","true"),e.append(t);let n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas");i.width=48,i.height=12;let s=i.getContext("2d",{willReadFrequently:!0}),a=matchMedia("(prefers-reduced-motion: reduce)"),r=new Map,o=null,l=-1/0,c=-1/0,f=!0,d=0,h=0,p=-1/0,g=new ResizeObserver(()=>{f=!0,r.clear()});g.observe(e);function b(m,u){let v=e.getBoundingClientRect(),M=v.width,x=v.height;if(!M||!x||!o)return;let _=Math.min(devicePixelRatio||1,1.25,1440/M),E=Math.ceil(M*_),w=Math.ceil(x*_);(t.width!==E||t.height!==w)&&(t.width=E,t.height=w,r.clear()),n.setTransform(_,0,0,_,0,0);let R=z=>"rgb("+z.map(Math.round).join(",")+")",T=o.map(z=>Math.max(4,z*.23)),S=[[0,o],[.1624,o.map((z,Y)=>z*.55+T[Y]*.45)],[.406,o.map((z,Y)=>z*.12+T[Y]*.88)],[.58,T]];function D(z){for(let Y=1;Y<S.length;Y++)if(z<=S[Y][0]){let[Q,rt]=S[Y-1],[W,St]=S[Y],Et=(z-Q)/(W-Q);return rt.map((mt,Xt)=>mt+(St[Xt]-mt)*Et)}return T}if(d===4&&m-p>=850)for(let z=0;z<x;z+=8)n.fillStyle=R(D(z/x)),n.fillRect(0,z,M,8);else{let z=n.createLinearGradient(0,0,0,x);for(let[Y,Q]of S)z.addColorStop(Y,R(Q));z.addColorStop(1,R(T)),n.fillStyle=z,n.fillRect(0,0,M,x)}let I=cR((m-p)/850);function H(z,Y){if(Y<.001)return;let Q=[z,E,w,...o.map(rt=>Math.round(rt/8))].join(":");r.has(Q)||(r.set(Q,DM(z,{w:M,h:x,ratio:_,color:o,deep:T})),r.size>4&&r.delete(r.keys().next().value)),n.globalAlpha=Y,n.drawImage(r.get(Q),0,0,M,x),n.globalAlpha=1,UM(n,z,{w:M,h:x,color:o,deep:T,time:u,alpha:Y})}I<1&&H(h,1-I),H(d,I),e.dataset.surfaceColor=R(o),e.dataset.deepColor=R(T),e.dataset.material=LM[d],f=!1,c=m}return{setTheme(m){e.dataset.theme=LM[m],m!==d&&(h=d,d=m,p=performance.now(),f=!0)},syncSurface(m,u,{elapsed:v=u/1e3,paused:M=!1}={}){if(!m.width||!m.height)return;let x=u-p<850,_=(d!==1||x&&h!==1)&&!M&&!a.matches&&e.closest("#voyage").classList.contains("is-dived"),E=u-l>=180;if(!(!f&&!E&&!x&&!_)&&!(!f&&!E&&u-c<40)){if(E||!o){l=u,s.drawImage(m,0,m.height*.72,m.width,m.height*.26,0,0,i.width,i.height);let w=s.getImageData(0,0,i.width,i.height).data,R=new Map;for(let D=0;D<w.length;D+=4){let I=(w[D]>>4)*256+(w[D+1]>>4)*16+(w[D+2]>>4),H=R.get(I);H||(H=[0,0,0,0],R.set(I,H)),H[0]+=w[D],H[1]+=w[D+1],H[2]+=w[D+2],H[3]++}let T=[...R.values()].reduce((D,I)=>I[3]>D[3]?I:D),S=T.slice(0,3).map(D=>D/T[3]);o=o?o.map((D,I)=>D+(S[I]-D)*.35):S}b(u,a.matches?0:v)}},dispose(){g.disconnect(),r.clear(),t.remove()}}}function IM(e){let t=e.querySelector(".dive-slider-handle"),n=document.createElement("span");n.className="slider-light-field",n.setAttribute("aria-hidden","true"),e.append(n);let i=new Set,s=-1,a=0,r=0,o=h=>(h+.5)/5*100,l=document.createElement("span");l.className="slider-stops",l.setAttribute("aria-hidden","true");let c=Array.from({length:5},(h,p)=>{let g=document.createElement("i");return g.className="slider-stop",g.style.left=o(p)+"%",g.dataset.stop=String(p),l.append(g),g});e.insertBefore(l,t);function f(){clearTimeout(r);for(let h of i)h.cancel();i.clear(),n.replaceChildren()}function d(h,p,g,b=!1,m){let u=h.animate(p,{fill:"both",...g});i.add(u);let v=()=>{i.delete(u),b&&h.remove()};return u.onfinish=()=>{v(),u.oncancel=null,u.cancel(),m?.()},u.oncancel=v,u}return{select(h,p=!0){if(h===s)return;let g=s,b=++a;if(s=h,f(),c.forEach((_,E)=>{_.classList.toggle("is-current",E===h),_.classList.remove("is-lit")}),t.style.left=o(h)+"%",e.style.setProperty("--stop",String(h)),e.dataset.lightMotion="idle",!p||g<0||matchMedia("(prefers-reduced-motion: reduce)").matches){c[h].classList.add("is-lit");return}e.dataset.lightMotion="attracting";let m=e.clientWidth,u=o(g)/100*m,v=o(h)/100*m,M=t.cloneNode(!1);M.classList.add("slider-old-light"),M.style.left=o(g)+"%",n.append(M),d(M,[{opacity:.85,transform:"translateX(-50%) scaleX(1)"},{opacity:0,transform:"translateX(-50%) scaleX(.25)"}],{duration:380,easing:"ease-in"},!0);let x=document.createElement("i");x.className="slider-attractor",x.style.left=o(h)+"%",n.append(x),d(x,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:.15,offset:.3,transform:"translate(-50%,-50%) scale(.7)"},{opacity:.55,offset:.8,transform:"translate(-50%,-50%) scale(1.2)"},{opacity:0,transform:"translate(-50%,-50%) scale(.8)"}],{duration:900},!0);for(let _=0;_<14;_++){let E=document.createElement("i");E.className="slider-light-mote",n.append(E);let w=u+Math.sin(_*2.4)*Math.min(32,m*.04),R=Math.sin(_*1.7)*5,T=v-w,S=(D,I,H)=>`translate3d(${w+T*D}px,${I}px,0) scaleX(${H})`;d(E,[{offset:0,opacity:0,transform:S(0,R,.5)},{offset:.16,opacity:.8,transform:S(.025,R*.9,1)},{offset:.52,opacity:1,transform:S(.22,R*.6,2.5)},{offset:.83,opacity:.9,transform:S(.66,R*.2,4)},{offset:1,opacity:0,transform:S(1,0,.25)}],{duration:560+_%4*45,delay:_%5*16,easing:"cubic-bezier(.3,0,.9,.55)"},!0)}r=setTimeout(()=>{b===a&&(c[h].classList.add("is-lit"),e.dataset.lightMotion="igniting")},780),d(t,[{offset:0,opacity:.03,transform:"translateX(-50%) scaleX(.15)"},{offset:.5,opacity:.08,transform:"translateX(-50%) scaleX(.25)"},{offset:.72,opacity:.7,transform:"translateX(-50%) scaleX(.8)"},{offset:1,opacity:1,transform:"translateX(-50%) scaleX(1)"}],{duration:1100,easing:"ease-out"},!1,()=>{b===a&&(e.dataset.lightMotion="idle")})},dispose(){f(),l.remove(),n.remove()}}}function OM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui";let o=Array.from({length:49},(B,tt)=>{let j=-Math.PI/2+tt*Math.PI/48,dt=tt%4===0?274:280;return`<path d="M${(dt*Math.cos(j)).toFixed(2)} ${(300+dt*Math.sin(j)).toFixed(2)}L${(286*Math.cos(j)).toFixed(2)} ${(300+286*Math.sin(j)).toFixed(2)}"/>`}).join(""),l=Array.from({length:12},(B,tt)=>`<path d="${Array.from({length:145},(dt,At)=>{let _t=-Math.PI/2+At*Math.PI/144,pt=90+tt*10+7*Math.sin(_t*20+tt*.8);return`${At?"L":"M"}${(pt*Math.cos(_t)).toFixed(2)} ${(300+pt*Math.sin(_t)).toFixed(2)}`}).join("")}"/>`).join(""),c=[-1,1].map(B=>`<g transform="translate(0 300) scale(1 ${B})"><path d="M293 0C287 28 299 42 282 67C275 80 271 67 280 62C294 57 288 100 265 119C255 127 256 110 267 112M251 143C244 156 255 164 240 177C228 188 223 175 234 170C245 167 224 204 205 212M184 230C171 235 179 250 159 253C145 256 150 240 159 242M130 266C117 272 122 282 103 283C90 283 96 271 105 273M76 287C62 293 54 282 42 293L10 296"/><path d="M279 62l6-9 2 11-8-2M234 170l9-4-3 10-6-6M159 242l7-7 1 10-8-3M105 273l8-5-1 9-7-4"/></g>`).join(""),f=[],d=[11,5,17,7,9,4,14],h=[5,3,6,4,7];for(let B=0,tt=0;B<360;tt++){let j=Math.min(360,B+d[tt%d.length]),dt=B*Math.PI/180,At=j*Math.PI/180;f.push(`<path class="dial-ring-segment" d="M${(298*Math.cos(dt)).toFixed(2)} ${(300+298*Math.sin(dt)).toFixed(2)}A298 298 0 0 1 ${(298*Math.cos(At)).toFixed(2)} ${(300+298*Math.sin(At)).toFixed(2)}"/>`),B=j+h[tt%h.length]}r.innerHTML=`
    <button class="work-light" type="button" aria-label="\u4E0B\u6F5C\u67E5\u770B\u4F5C\u54C1" aria-describedby="dive-instruction" hidden><span class="light-halo" aria-hidden="true"></span><span class="light-ripple" aria-hidden="true" style="--ripple:0"></span><span class="light-ripple" aria-hidden="true" style="--ripple:1"></span><span class="light-ripple" aria-hidden="true" style="--ripple:2"></span><span class="light-ripple" aria-hidden="true" style="--ripple:3"></span></button>
    <section class="dive-view" aria-label="\u4F5C\u54C1\u8BE6\u60C5" inert>
      <button type="button" class="dive-surface" aria-label="\u4E0A\u6D6E">
        <svg viewBox="0 0 64 40" aria-hidden="true">
          <defs><linearGradient id="surface-antique-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d99a"/><stop offset=".38" stop-color="#d6b773"/><stop offset="1" stop-color="#96733e"/></linearGradient></defs>
          <path class="surface-chevron" d="M5 31C16 24 24 13 32 5C40 13 48 24 59 31C47 29 39 22 32 14C25 22 17 29 5 31Z"/>
          <path class="surface-engraving" d="M12 28C20 23 26 15 32 10C38 15 44 23 52 28M17 25l4-1 2-4M47 25l-4-1-2-4"/>
        </svg>
      </button>
      <article class="dive-story" tabindex="0"></article>
      <figure class="dive-display" aria-label="\u4F5C\u54C1\u5C55\u793A" tabindex="0"></figure>
      <nav class="dive-dial" aria-label="\u672C\u677F\u5757\u4F5C\u54C1">
        <div class="dial-cloak">
        <div class="dial-veil" aria-hidden="true"></div>
        <svg class="dial-engraving" viewBox="0 0 300 600" aria-hidden="true"><g class="dial-guilloche">${l}</g><path class="dial-border" pathLength="1" d="M269 300A269 269 0 0 0 0 31"/><path class="dial-border" pathLength="1" d="M269 300A269 269 0 0 1 0 569"/><g class="dial-minute-marks">${o}</g></svg>
        <svg class="dial-outer" viewBox="0 0 300 600" aria-hidden="true">
          <defs><mask id="dial-outer-reveal" maskUnits="userSpaceOnUse" x="-315" y="-15" width="630" height="630"><path class="dial-arc" pathLength="1" stroke="white" stroke-width="40" d="M298 300A298 298 0 0 0 0 2"/><path class="dial-arc" pathLength="1" stroke="white" stroke-width="40" d="M298 300A298 298 0 0 1 0 598"/></mask></defs>
          <g mask="url(#dial-outer-reveal)"><g class="dial-ring-rotor">${f.join("")}<g class="dial-vines">${c}<g transform="rotate(180 0 300)">${c}</g></g></g></g>
        </svg>
        <div class="dive-dial-face" id="portfolio-time-dial" inert></div></div>
        <svg class="dial-rift" viewBox="0 0 300 600" aria-hidden="true"><path/></svg>
        <button class="dive-dial-toggle" type="button" aria-label="\u5C55\u5F00\u65F6\u95F4\u76D8" aria-controls="portfolio-time-dial" aria-expanded="false">
        <svg class="watch-hand" viewBox="0 0 80 44" aria-hidden="true">
          <defs><linearGradient id="dial-antique-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d99a"/><stop offset=".32" stop-color="#c5a45f"/><stop offset=".55" stop-color="#e6c67c"/><stop offset="1" stop-color="#92703b"/></linearGradient></defs>
          <path class="watch-hand-body" fill-rule="evenodd" d="M4 22 13 19 20 20C25 20 25 13 32 13C39 13 40 19 44 20L51 20C55 16 58 16 61 18L76 22 61 26C58 28 55 28 51 24L44 24C40 25 39 31 32 31C25 31 25 24 20 24L13 25ZM27 22C29 17 35 17 38 22C35 27 29 27 27 22Z"/>
          <circle class="watch-hand-pivot" cx="13" cy="22" r="4.5"/>
          <circle class="watch-hand-pin" cx="13" cy="22" r="1.5"/>
          <path class="watch-hand-engraving" d="M42 22H67M21 18C25 18 26 10 31 10M21 26C25 26 26 34 31 34M31 10l2 1-2 1M31 34l2-1-2-1"/>
        </svg>
      </button></nav>
      <div class="dive-slider" id="portfolio-sea" role="slider" tabindex="0" aria-valuemin="1" aria-valuemax="5" aria-valuenow="1" aria-label="\u5207\u6362\u4F5C\u54C1\u677F\u5757"><span class="dive-slider-handle" aria-hidden="true"></span></div>
    </section>`,e.append(r);let p=B=>r.querySelector(B),g=p(".work-light"),b=p(".dive-view"),m=NM(a),u=p(".dive-story"),v=p(".dive-display"),M=p(".dive-dial-face"),x=p(".dive-surface"),_=p("#portfolio-sea"),E=IM(_),w=W0.map(()=>0),R=[...e.children].filter(B=>B!==r),T=new AbortController,S=T.signal,D=p(".dive-dial"),I=p(".dive-dial-toggle"),H=p(".dial-ring-rotor"),z=p(".dial-cloak"),Y=p(".dial-rift"),Q=Y.querySelector("path"),rt=0,W=0,St=0;function Et(B){St=B;let tt=D.clientWidth,dt=(_t=>{let pt=Math.max(0,Math.min(1,_t));return pt*pt*(3-2*pt)})((B-.68)/.32);function At(_t){let pt=_t,Lt=30/tt+(.7-30/tt)*B,P=(Lt+(1.05-Lt)*dt)*_t,st=1.05*_t*Math.pow(B,.85),yt=Math.sin(B*Math.PI)*Math.sin(B*Math.PI*2)*_t*.045,Mt=P*(.14+.412*dt),at=.1+.452*dt;return`M0 ${pt-st}C${Mt} ${pt-st+yt} ${P} ${pt-st*at} ${P} ${pt}C${P} ${pt+st*at} ${Mt} ${pt+st-yt} 0 ${pt+st}Z`}z.style.clipPath=`path('${At(tt)}')`,z.style.opacity=B>0?"1":"0",z.style.transform=`perspective(700px) rotateY(${-9*(1-B)}deg) skewY(${Math.sin(B*Math.PI)*1.2}deg)`,I.style.width=30+(.7*tt-30)*B+"px",Q.setAttribute("d",At(300)),Y.style.opacity=String(Math.sin(B*Math.PI)*.55),D.style.setProperty("--cloak-tension",String(Math.sin(B*Math.PI))),D.dataset.revealProgress=B.toFixed(3)}function mt(B){if(clearTimeout(rt),B===D.classList.contains("is-open"))return;D.classList.toggle("is-open",B),D.classList.remove("is-arrived"),I.setAttribute("aria-expanded",String(B)),!B&&M.contains(document.activeElement)&&I.focus({preventScroll:!0}),M.inert=!B,cancelAnimationFrame(W);let tt=St,j=B?1:0,dt=performance.now(),At=(matchMedia("(prefers-reduced-motion: reduce)").matches?120:B?1250:700)*Math.abs(j-tt);function _t(pt){let Lt=At?Math.min(1,(pt-dt)/At):1,P=Lt*Lt*(3-2*Lt);Et(tt+(j-tt)*P),Lt<1?W=requestAnimationFrame(_t):B&&D.classList.add("is-arrived")}W=requestAnimationFrame(_t)}Et(0),window.addEventListener("resize",()=>Et(St),{signal:S});function Xt(){clearTimeout(rt),rt=setTimeout(()=>{if(xt){Xt();return}mt(!1)},1e3)}D.addEventListener("pointerenter",B=>{B.pointerType!=="touch"&&mt(!0)},{signal:S}),D.addEventListener("pointerleave",B=>{B.pointerType!=="touch"&&Xt()},{signal:S}),I.addEventListener("click",()=>mt(!0),{signal:S}),I.addEventListener("keydown",B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),mt(!0))},{signal:S}),D.addEventListener("focusin",()=>clearTimeout(rt),{signal:S}),D.addEventListener("focusout",B=>{D.contains(B.relatedTarget)||Xt()},{signal:S}),e.addEventListener("pointerdown",B=>{D.contains(B.target)||mt(!1)},{signal:S});let Ft=0,Qt=0,Zt=!1,nt=null,lt=0,bt=0,Ht=0,Bt=0,Kt=()=>W0[Ft],Ie=()=>Kt().works[Qt];function N(B,tt=!0){Qt=B,w[Ft]=B,tt&&n(Ie().time),A()}function ye(B,tt){Ft!==B&&(Ft=B,Qt=w[Ft],n(Ie().time),A()),tt&&t(B)}let kt=-1,Pt=0,Rt=0,de=.57,Ut=(B,tt)=>(B%tt+tt)%tt,Gt=(B,tt)=>Ut(B+tt/2,tt)-tt/2,Ae=matchMedia("(prefers-reduced-motion: reduce)");function be(){let B=M.children.length;H.setAttribute("transform",`rotate(${-Pt*de*180/Math.PI} 0 300)`);let tt=Math.min(1.46,B*de/2);[...M.children].forEach((j,dt)=>{let At=Gt(dt-Pt,B)*de,_t=Math.max(0,Math.min(1,(tt-Math.abs(At))/.24));j.style.left=86*Math.cos(At)+"%",j.style.top=50+43*Math.sin(At)+"%",j.style.setProperty("--tick-visibility",String(_t)),j.style.visibility=_t<=.001?"hidden":"visible",j.tabIndex=_t<=.001?-1:0})}function U(){let B=Kt().works,tt=B.length;cancelAnimationFrame(Rt),kt!==Ft&&(kt=Ft,Pt=Qt,M.replaceChildren(...B.map((Lt,P)=>{let st=document.createElement("button");st.type="button";let yt=document.createElement("span");yt.className="dial-time-ink",[...Lt.label].forEach((at,it)=>{let Ct=document.createElement("span");Ct.className="time-glyph",Ct.textContent=at,Ct.style.setProperty("--glyph",it),yt.append(Ct)});let Mt=document.createElement("span");Mt.className="dial-time-motes",Mt.setAttribute("aria-hidden","true");for(let at=0;at<15;at++){let it=document.createElement("i"),Ct=at*2.4;it.style.setProperty("--tx",(at%5-2)*8+"px"),it.style.setProperty("--dx",Math.cos(Ct)*(25+at%4*8)+"px"),it.style.setProperty("--dy",Math.sin(Ct)*(20+at%3*9)+"px"),it.style.setProperty("--spark",at%5),Mt.append(it)}return st.append(yt,Mt),st.setAttribute("aria-label",Lt.label+" "+Lt.title),st.onclick=()=>N(P),st}))),[...M.children].forEach((Lt,P)=>{Lt.setAttribute("aria-pressed",String(P===Qt)),Lt.style.setProperty("--reveal-order",Math.abs(Gt(P-Qt,tt)))});let j=Pt,dt=Gt(Qt-j,tt);if(!Zt||Ae.matches||Math.abs(dt)<.001){Pt=j+dt,be();return}let At=performance.now(),_t=380+Math.abs(dt)*210;function pt(Lt){let P=Math.min(1,(Lt-At)/_t),st=P*P*(3-2*P);Pt=j+dt*st,be(),P<1&&(Rt=requestAnimationFrame(pt))}Rt=requestAnimationFrame(pt)}function A(){let B=Ie();m.setTheme(Ft,B.time);let tt=document.createElement("h1");tt.textContent=B.title;let j=document.createElement("p");j.className="dive-kicker",j.textContent=Kt().title+" \xB7 "+B.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let dt=document.createElement("p");dt.textContent=B.summary;let At=document.createElement("div");if(At.className="dive-cover",B.cover){let _t=document.createElement("img");_t.src=B.cover,_t.alt=B.title,At.append(_t)}else At.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";u.replaceChildren(j,tt,dt),v.replaceChildren(At),v.scrollTop=0;for(let _t of B.sections){let pt=document.createElement("section"),Lt=document.createElement("h2"),P=document.createElement("p");Lt.textContent=_t.title,P.textContent=_t.text,pt.append(Lt,P),u.append(pt)}u.scrollTop=0,U(),_.setAttribute("aria-valuenow",String(Ft+1)),_.setAttribute("aria-valuetext",Kt().title),E.select(Ft,Zt)}function G(B){if(B!==Zt){Zt=B,bt=0,Bt=performance.now()+1550,mt(!1),e.classList.toggle("is-dived",B),b.inert=!B;for(let tt of R)tt.inert=B;g.inert=B,B?(u.scrollTop=0,x.focus({preventScroll:!0})):(n(Ie().time),g.hidden=!1,g.focus({preventScroll:!0}))}}function et(){nt&&N(nt.index),G(!0)}g.onclick=et,x.onclick=()=>G(!1);let ct=null;function $(B){let tt=_.getBoundingClientRect(),j=Math.max(0,Math.min(4,Math.floor((B.clientX-tt.left)/tt.width*5)));j!==Ft&&ye(j,!0)}_.addEventListener("pointerdown",B=>{B.button===0&&(ct=B.pointerId,_.setPointerCapture(ct),_.focus({preventScroll:!0}),$(B))},{signal:S}),_.addEventListener("pointermove",B=>{B.pointerId===ct&&$(B)},{signal:S}),_.addEventListener("lostpointercapture",()=>{ct=null},{signal:S}),_.addEventListener("keydown",B=>{let tt={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};B.key in tt&&(B.preventDefault(),ye(Math.max(0,Math.min(4,Ft+tt[B.key])),!0))},{signal:S});function zt(B){let tt=M.getBoundingClientRect();return Math.atan2(B.clientY-tt.top-tt.height/2,Math.max(1,B.clientX-tt.left))}let xt=null;return M.addEventListener("pointerdown",B=>{B.button!==0||B.target.closest("button")||(xt={pointer:B.pointerId,angle:zt(B),work:Qt},M.setPointerCapture(B.pointerId))},{signal:S}),M.addEventListener("pointermove",B=>{if(xt?.pointer!==B.pointerId)return;let tt=Math.round((xt.angle-zt(B))/de),j=Ut(xt.work+tt,Kt().works.length);j!==Qt&&N(j)},{signal:S}),M.addEventListener("lostpointercapture",()=>{xt=null,D.matches(":hover")||Xt()},{signal:S}),M.addEventListener("wheel",B=>{if(B.preventDefault(),B.stopPropagation(),performance.now()<Bt)return;let tt=Kt().works.length;N((Qt+Math.sign(B.deltaY||B.deltaX)+tt)%tt),Bt=performance.now()+220},{passive:!1,signal:S}),M.addEventListener("keydown",B=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(B.key))return;B.preventDefault(),B.stopPropagation();let tt=Kt().works.length,j=["ArrowRight","ArrowDown"].includes(B.key)?1:-1;N((Qt+j+tt)%tt),M.querySelector('[aria-pressed="true"]')?.focus()},{signal:S}),e.addEventListener("wheel",B=>{if(e.querySelector("dialog[open]")||B.shiftKey||Math.abs(B.deltaX)>Math.abs(B.deltaY))return;let tt=Math.sign(B.deltaY);if(!tt||performance.now()<Bt)return;if(Zt&&tt<0&&(B.target.closest(".dive-display")?v:u).scrollTop>2){bt=0;return}if(Zt&&tt>0||!Zt&&tt<0)return;B.preventDefault();let j=performance.now();(j-Ht>320||Math.sign(bt)!==tt)&&(bt=0),Ht=j,bt+=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?innerHeight:1),Math.abs(bt)>125&&(Zt?G(!1):et())},{passive:!1,signal:S}),e.addEventListener("keydown",B=>{Zt&&(B.key==="Escape"&&(B.preventDefault(),G(!1)),B.key.startsWith("Arrow")&&B.stopPropagation())},{signal:S}),A(),{syncSea(B){ye(B,!1)},update({time:B,sun:tt,moon:j,scale:dt,horizon:At,radius:_t,elapsed:pt,paused:Lt}){m.syncSurface(i,performance.now(),{elapsed:pt,paused:Lt}),lt=B;let P=j.y<At&&B>.58?"moon":"sun",st=P==="sun"?tt:j;if(nt=Kt().works.map((Mt,at)=>({entry:Mt,index:at})).filter(({entry:Mt})=>Mt.light===P).reduce((Mt,at)=>!Mt||Math.abs(at.entry.time-lt)<Math.abs(Mt.entry.time-lt)?at:Mt,null),g.hidden=Zt||!nt||st.y>At,!g.hidden){g.style.transform=`translate3d(${st.x*dt}px,${st.y*dt}px,0)`,g.style.setProperty("--light-ring",_t*2*dt+16+"px"),g.style.setProperty("--light-size",Math.max(64,_t*2*dt+32)+"px"),g.dataset.light=P;let Mt=nt.entry.title+" \xB7 \u4E0B\u6F5C";g.getAttribute("aria-label")!==Mt&&(g.setAttribute("aria-label",Mt),g.title=Mt)}},dispose(){clearTimeout(rt),cancelAnimationFrame(Rt),cancelAnimationFrame(W),E.dispose(),m.dispose(),T.abort();for(let B of R)B.inert=!1;s.before(i),s.remove(),r.remove()}}}function PM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=y=>document.querySelector(y),o=Math.PI*2,l=(y,L=0,O=1)=>Math.max(L,Math.min(O,y)),c=(y,L,O)=>y+(L-y)*O,f=(y,L,O)=>{let X=l((O-y)/(L-y));return X*X*(3-2*X)},d=y=>{let L=Math.sin(y*127.1+311.7)*43758.5453;return L-Math.floor(L)},h=y=>y.match(/\w\w/g).map(L=>parseInt(L,16)),p=(y,L,O)=>y.map((X,k)=>c(X,L[k],O)),g=(y,L=1)=>`rgba(${y.map(Math.round).join(",")},${L})`,b=(y,L,O)=>p(h(y),h(L),l(O)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],v=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],M=y=>`<svg viewBox="0 0 24 24" aria-hidden="true">${v[y]}</svg>`,x=matchMedia("(prefers-reduced-motion: reduce)").matches,_={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:x,flash:0},E=1440,w=900,R=1,T=0,S=-1,D=!1,I=[document.createElement("canvas"),document.createElement("canvas")],H=I.map(y=>y.getContext("2d")),z=document.createElement("canvas"),Y=z.getContext("2d"),Q=document.createElement("canvas"),rt=Q.getContext("2d"),W=1;function St(){let y=innerWidth,L=innerHeight;R=Math.min(devicePixelRatio||1,1.65),W=L/w,E=y/W;for(let O of[s,...I,z,Q])O.width=Math.round(y*R),O.height=Math.round(L*R);document.documentElement.style.setProperty("--cord-length",y<700?"89px":"105px"),S=-1}let Et=(y,L=!0)=>{y.setTransform(1,0,0,1,0,0),L&&y.clearRect(0,0,y.canvas.width,y.canvas.height),y.setTransform(W*R,0,0,W*R,0,0)},mt=365,Xt=y=>{let L=c(-390,w+460,_.time);return(1-f(L-240,L+240,y))*f(.37,.77,_.time)},Ft=(y,L,O,X,k)=>{let q=_.time,gt=p(h(y),h(L),f(0,.27,q));return gt=p(gt,h(O),f(.35,.66,q)),p(gt,h(X),Xt(k))},Qt=19;function Zt(y){let X=(_.time<=.59?Math.PI*_.time/.59:Math.PI+Math.PI/2*(_.time-.59)/.41000000000000003)+(y?Math.PI:0),k=Math.min(E*.37,240),q=Math.sin(X);return{x:E/2-k*Math.cos(X),y:mt-9-k*q,elevation:q}}function nt(y,L=!1){let O,X,k;if(L)O=h("101f38"),X=h("2b4961"),k=h("6b8190");else{let ft=f(0,.26,_.time),Tt=f(.38,.64,_.time);O=p(b("507da6","2673ad",ft),h("344c75"),Tt),X=p(b("a2bdcd","77b6dc",ft),h("a995ac"),Tt),k=p(b("f0c7a2","d3e9eb",ft),h("f0a479"),Tt)}let q=_.cloud*.5;O=p(O,h(L?"111c2a":"435569"),q),X=p(X,h(L?"293846":"82919b"),q),k=p(k,h(L?"4d5a65":"b0b9b8"),q);let gt=y.createLinearGradient(0,0,0,mt+44);if(gt.addColorStop(0,g(O)),gt.addColorStop(.61,g(X)),gt.addColorStop(1,g(k)),y.fillStyle=gt,y.fillRect(0,0,E,w),y.save(),y.beginPath(),y.rect(0,0,E,mt),y.clip(),L){y.fillStyle="#d7e7df";for(let Dt=0;Dt<75;Dt++){let Vt=d(Dt+40)*E,pe=30+d(Dt+190)*285;y.globalAlpha=(.25+.5*d(Dt+150))*(1-_.cloud)*(.8+.2*Math.sin(_.elapsed*.4+Dt)),y.beginPath(),y.arc(Vt,pe,.5+d(Dt+23)*.8,0,o),y.fill()}y.globalAlpha=1;let{x:ft,y:Tt}=Zt(!0),It=Qt,Ot=f(-It,4,mt-Tt)*(1-_.cloud*.94),ht=y.createRadialGradient(ft,Tt,It*.5,ft,Tt,118);ht.addColorStop(0,g([227,241,255],Ot*.48)),ht.addColorStop(.16,g([211,232,255],Ot*.33)),ht.addColorStop(.38,g([170,210,249],Ot*.13)),ht.addColorStop(.7,g([154,194,243],Ot*.035)),ht.addColorStop(1,g([154,194,243],0)),y.fillStyle=ht,y.fillRect(ft-118,Tt-118,236,236);let Nt=y.createRadialGradient(ft-5,Tt-6,2,ft,Tt,It);Nt.addColorStop(0,g([255,255,241],Ot)),Nt.addColorStop(.76,g([234,244,246],Ot)),Nt.addColorStop(1,g([191,214,231],Ot)),y.beginPath(),y.arc(ft,Tt,It,0,o),y.fillStyle=Nt,y.fill()}else{let{x:ft,y:Tt,elevation:It}=Zt(!1),Ot=Math.max(0,It),ht=Qt,Nt=f(-ht,4,mt-Tt)*(1-_.cloud*.94),Dt=Nt*(.55+.45*Ot),Vt=p(h(_.time<.33?"ffaf6b":"ff8652"),h("fff3d0"),Ot),pe=(8.5+(1-Ot)*3)*(17+_.cloud*7),ee=y.createRadialGradient(ft,Tt,ht*.25,ft,Tt,pe);ee.addColorStop(0,g(Vt,.62*Dt)),ee.addColorStop(.1,g(Vt,.4*Dt)),ee.addColorStop(.26,g(Vt,.16*Dt)),ee.addColorStop(.46,g(Vt,.04*Dt)),ee.addColorStop(.56,g(Vt,.065*Dt)),ee.addColorStop(.66,g(Vt,.025*Dt)),ee.addColorStop(1,g(Vt,0)),y.fillStyle=ee,y.fillRect(ft-pe,Tt-pe,pe*2,pe*2);let Fe=y.createRadialGradient(ft-1,Tt-1,0,ft,Tt,ht+1);Fe.addColorStop(0,g(p(Vt,h("fffefa"),.8),Nt)),Fe.addColorStop(.75,g(Vt,Nt)),Fe.addColorStop(1,g(Vt,0)),y.fillStyle=Fe,y.fillRect(ft-ht-2,Tt-ht-2,2*ht+4,2*ht+4)}y.restore(),N(y,L)}function lt(y,L,O,X){let k=Math.floor(y),q=Math.floor(L),gt=f(0,1,y-k),ft=f(0,1,L-q),Tt=(It,Ot)=>d((It%O+O)%O+Ot*293+X*619);return c(c(Tt(k,q),Tt(k+1,q),gt),c(Tt(k,q+1),Tt(k+1,q+1),gt),ft)}let bt=512,Ht=152,Bt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((y,L)=>{let O=new Float32Array(bt*Ht);for(let k=0;k<Ht;k++)for(let q=0;q<bt;q++){let gt=q/bt*y.period,ft=k/Ht*y.vertical,Tt=gt+(lt(gt,ft,y.period,y.seed+18)-.5)*1.4,It=ft+(lt(gt,ft,y.period,y.seed+39)-.5)*.9,Ot=0;for(let Nt=0;Nt<6;Nt++){let Dt=2**Nt;Ot+=lt(Tt*Dt,It*Dt,y.period*Dt,y.seed+Nt)*.5**Nt*.51}let ht=lt(gt,ft*.65,y.period,y.seed+8);O[k*bt+q]=Ot*.74+ht*.26}let X=[!1,!0].map(()=>{let k=document.createElement("canvas");k.width=bt,k.height=Ht;let q=k.getContext("2d");return{canvas:k,context:q,image:q.createImageData(bt,Ht),key:-1}});return{...y,index:L,density:O,layers:X}}),Kt=0,Ie=0;function N(y,L){Kt+=(_.elapsed-Ie)*(5+_.wind*19),Ie=_.elapsed;let O=Math.round(_.cloud*18),X=Math.round((1-Math.sin(l(_.time/.66)*Math.PI))*5),k=O/18,q=X/5,gt=O*6+X;for(let ft of Bt){let Tt=ft.layers[Number(L)];if(Tt.key!==gt){Tt.key=gt;let Dt=L?[119,142,173]:p([248,250,251],[250,205,173],q*.68),Vt=L?[21,34,54]:p([144,171,194],[47,61,81],k),pe=1-ft.index/2,ee=[.49,.57,.66][ft.index]-k*[.06,.1,.19][ft.index];for(let Fe=0;Fe<Ht;Fe++)for(let ae=0;ae<bt;ae++){let ce=Fe*bt+ae,Ce=Fe/Ht,me=ft.density[ce],Re=ft.density[Math.max(0,Fe-5)*bt+(ae+bt-5)%bt],He=ft.density[Math.max(0,Fe-15)*bt+(ae+bt-14)%bt],re=Math.max(0,Re-ee)*2.8+Math.max(0,He-ee)*2.1,zn=l(.95-re-Ce*.28+(me-Re)*1.4-k*.17),Ri=f(0,.16,Ce)*(1-f(.7,1,Ce)),ha=f(ee-.027,ee+.1,me)*Ri*(.71+.29*k);for(let Fn=0;Fn<3;Fn++){let Io=c(Vt[Fn],Dt[Fn],zn);Tt.image.data[ce*4+Fn]=c(Io,[163,182,203][Fn],pe*(L?.13:.29))}Tt.image.data[ce*4+3]=255*ha}Tt.context.putImageData(Tt.image,0,0)}let It=Math.max(850,E)*ft.stretch,Ot=(Kt*ft.speed+It*.31*ft.index)%It,ht=ft.top*mt,Nt=ft.height*mt;y.drawImage(Tt.canvas,Ot-It,ht,It+1,Nt),y.drawImage(Tt.canvas,Ot,ht,It+1,Nt)}}function ye(y){if(nt(y),_.time>.37){Et(rt),nt(rt,!0),rt.globalCompositeOperation="destination-in";let L=c(-390,w+460,_.time),O=f(.37,.77,_.time),X=rt.createLinearGradient(0,L-240,0,L+240);X.addColorStop(0,`rgba(0,0,0,${O})`),X.addColorStop(1,"rgba(0,0,0,0)"),rt.fillStyle=X,rt.fillRect(0,0,E,w),rt.globalCompositeOperation="source-over",y.drawImage(Q,0,0,E,w)}}function kt(y){let L=Math.pow(y/19,1.72);return{i:y,z:L,y:mt+L*(w-mt+100),amp:(1.1+L*21)*(1+_.wind*1.7),length:85+L*430,phase:y*2.394+d(y+8)*2}}function Pt(y,L){let O=y/L.length*o+L.phase-_.elapsed*(.25+L.z*.24)*(1+_.wind*.6);return L.y+L.amp*(Math.sin(O)*.65+Math.sin(O*1.9+.8)*.21+Math.sin(O*.41+L.i)*.2)}function Rt(y,L,O=0,X=-60,k=E+60){y.beginPath(),y.moveTo(X,Pt(X,L)+O);for(let q=X+7;q<k+7;q+=7)y.lineTo(q,Pt(q,L)+O)}function de(y,L){Rt(y,L),y.lineTo(E+70,w+60),y.lineTo(-70,w+60),y.closePath()}function Ut(y,L,O=0){let k=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][O];return Ft(Gt(p(h(k[0]),h(k[1]),y)),Gt(p(h(k[2]),h(k[3]),y)),Gt(p(h(k[4]),h(k[5]),y)),Gt(p(h(k[6]),h(k[7]),y)),L)}function Gt(y){return y.map(L=>Math.round(l(L,0,255)).toString(16).padStart(2,"0")).join("")}function Ae(y,L=1){return g(Ft("edf3de","e7f4e9","d8ddd2","8daebe",y),L)}function be(y,L){let O=y.createLinearGradient(0,mt,0,w);O.addColorStop(0,g(Ut(0,mt,L))),O.addColorStop(1,g(Ut(1,w,L))),y.fillStyle=O,y.fillRect(0,mt-2,E,w-mt+2)}function U(y){if(e){e.draw(y,E,w,_);return}let L=_.elapsed,O=_.wind;y.fillStyle=g(Ft("328acb","298bd1","427fac","233f60",mt)),y.fillRect(0,mt-2,E,w-mt+2);for(let X=1;X<=12;X++){let ht=function(Vt,pe,ee,Fe,ae){y.beginPath();for(let ce=0;ce<=32;ce++){let Ce=ce/32,me=Vt+pe*Ce,Re=It(me)+ee*Math.pow(Math.sin(Ce*Math.PI),.7);ce?y.lineTo(me,Re):y.moveTo(me,Re)}for(let ce=32;ce>=0;ce--){let Ce=ce/32,me=Vt+pe*Ce;y.lineTo(me,It(me)+(ee+Fe)*Math.pow(Math.sin(Ce*Math.PI),.7))}y.closePath(),y.fillStyle=ae,y.fill()},k=Math.pow(X/12,1.85),q=mt+k*(w-mt+75),gt=(1.8+k*35)*(1+O*1.15),ft=125+k*530,Tt=X*2.43-L*(.27+k*.23)*(1+O*.4),It=Vt=>q+gt*(Math.sin(Vt/ft*o+Tt)*.8+Math.sin(Vt/ft*o*.48+Tt*.7)*.28);y.beginPath(),y.moveTo(-80,It(-80));for(let Vt=-72;Vt<E+88;Vt+=8)y.lineTo(Vt,It(Vt));y.lineTo(E+90,w+100),y.lineTo(-90,w+100),y.closePath();let Ot=p(Ft("338ed0","3195d8","497eab","294b6b",q),Ft("1971b5","1b79bd","315e91","193653",q),.24+k*.5);y.fillStyle=g(Ot),y.fill();let Nt=ft*1.35,Dt=L*(3+k*7);for(let Vt=-2;Vt<E/Nt+2;Vt++){let pe=Vt*Nt+X%3*Nt*.29+Dt%Nt;ht(pe,Nt*.92,5+k*9,6+k*34,g(Ft("185b9b","155da2","294d7d","102a46",q))),X%2===0&&ht(pe+Nt*.28,Nt*.65,1,3+k*13,g(Ft("65b1dc","66b8e1","8ba6bc","50758e",q)))}if(X%2===1||X<4){let Vt=E*.64+Math.sin(X*1.73)*(.015+k*.09)*E,pe=25+k*190;y.globalAlpha=(1-_.cloud*.65)*(1-Xt(q)*.55),ht(Vt-pe*.5,pe,0,1.4+k*4.5,g(Ft("fff8e1","fffcea","f5dec7","a5bac5",q))),X>7&&ht(Vt-pe*.8-45,pe*.4,8+k*5,1+k*2,g(Ft("c6e5e9","ccecf2","c6c4d1","7d9caf",q))),y.globalAlpha=1}}}function A(y,L,O,X,k,q){y.save(),y.translate(L,O),y.scale(X/40,X/40),y.beginPath(),y.moveTo(-58,15),y.bezierCurveTo(-30,17,-19,9,-7,-10),y.bezierCurveTo(7,-31,40,-30,40,-8),y.bezierCurveTo(40,9,14,14,13,-1),y.bezierCurveTo(11,-12,28,-16,28,-6),y.bezierCurveTo(23,-11,17,-5,20,0),y.bezierCurveTo(28,7,36,-3,31,-12),y.bezierCurveTo(14,-26,1,-5,-7,6),y.bezierCurveTo(-25,25,-42,23,-58,22),y.closePath(),y.fillStyle=Ae(O,q===0?.8:.65),y.fill(),q===0&&(y.strokeStyle=g(Ft("3a7580","29677b","536883","294c65",O),.65),y.lineWidth=.7,y.stroke()),y.restore()}function G(y){if(t){t.draw(y,E,w,_);return}be(y,1);for(let L=1;L<20;L++){let O=kt(L);if(y.save(),y.shadowColor=`rgba(35,77,104,${.12+O.z*.1})`,y.shadowBlur=3+O.z*5,y.shadowOffsetY=3+O.z*5,de(y,O),y.fillStyle=g(Ut(O.z,O.y,1)),y.fill(),y.restore(),Rt(y,O),y.strokeStyle=Ae(O.y,.72),y.lineWidth=1+O.z*1.5,y.stroke(),L>9)for(let X=0;X<Math.ceil(E/O.length)+1;X++){let k=X*O.length+(L*79-_.elapsed*(8+O.z*9))%O.length-O.length*.25;y.save(),y.shadowColor="#254d6740",y.shadowBlur=3,y.shadowOffsetY=3,A(y,k,Pt(k,O)+8,10+O.z*30,O.z,1),y.restore()}}}function et(y){if(n){n.draw(y,E,w,_);return}be(y,2);for(let L=1;L<20;L++){let O=kt(L);y.strokeStyle=g(Ft("538a99","4c859c","6b7798","7ca4b7",O.y),.57),y.lineWidth=.5+O.z*.55,Rt(y,O),y.stroke();for(let X=1;X<3;X++)Rt(y,O,X*(2+O.z*3)),y.strokeStyle=g(Ft("8ab3b6","7aa4b3","97a6b8","7099ae",O.y),.34),y.lineWidth=.4+O.z*.3,y.stroke();if(L<19){let X=kt(L+1),k=19+O.z*27;y.strokeStyle=g(Ft("6f9eaa","568b9f","8491a7","7298b3",O.y),.23),y.lineWidth=.55;for(let q=-k;q<E+k;q+=k)y.beginPath(),y.moveTo(q,Pt(q,O)),y.bezierCurveTo(q-8-O.z*10,Pt(q,O)+12,q+k*.75,Pt(q+k*.5,X)-8,q+k*.5,Pt(q+k*.5,X)),y.stroke()}if(L>6)for(let X=0;X<Math.ceil(E/(120+O.z*120));X++){let k=X*(120+O.z*120)+(L*35-_.elapsed*7)%120,q=Pt(k,O);y.strokeStyle=g(Ft("598d9c","437a92","707c9b","a5bbca",q),.5),y.lineWidth=.6;for(let gt=0;gt<3;gt++)y.beginPath(),y.ellipse(k,q-2-gt*.6,6+O.z*20+gt*2,3+O.z*8+gt*1.5,-.35,0,o),y.stroke()}}}function ct(y,L,O,X,k,q){let gt=[];for(let Tt=0;Tt<=88;Tt++){let It=Tt/88,Ot=k+It*o*1.65,ht=X*(1-It*.91);gt.push([L+Math.cos(Ot)*ht,O+Math.sin(Ot)*ht*.55])}let ft=Tt=>{y.beginPath(),gt.forEach((It,Ot)=>Ot?y.lineTo(It[0],It[1]+Tt):y.moveTo(It[0],It[1]+Tt))};ft(3+q*4),y.strokeStyle=g(Ft("447e95","2e728e","4e6c89","173d58",O),.45),y.lineWidth=2.6+q*2,y.stroke(),ft(0),y.strokeStyle=g(Ft("d9ebe2","cde8e6","c5cdda","82abbc",O),.94),y.lineWidth=1.6+q*1.4,y.stroke(),ft(-1),y.strokeStyle=Ae(O,.7),y.lineWidth=.5+q*.5,y.stroke()}function $(y){if(i){i.draw(y,E,w,_);return}be(y,3);for(let L=1;L<20;L++){let O=kt(L);de(y,O),y.fillStyle=g(Ut(O.z,O.y,3)),y.fill();for(let X=5;X>=0;X--)Rt(y,O,X*(2+O.z*2)),y.strokeStyle=X%2?g(Ft("4e94a9","3e809c","647f9b","24536d",O.y),.35):Ae(O.y,.6),y.lineWidth=1+O.z*.8,y.stroke();if(L>5){let X=55+O.z*155;for(let k=-1;k<E/X+1;k++){let q=L*89+k*7,gt=k*X+(L*79-_.elapsed*(8+O.z*9))%X+(d(q)-.5)*X*.3,ft=Pt(gt,O)+12+O.z*10;ct(y,gt,ft,(12+O.z*49)*(.65+d(q+1)*.55),-.8+d(q+2)*.8,O.z),L>11&&d(q+3)>.3&&ct(y,gt+X*.51,ft+13,8+O.z*20,-.9,O.z*.7)}}}}function zt(y){let L=Math.max(4,Math.min(9,Math.round(E/150))),O=Math.ceil(E/L),X=Math.floor(w*.405/L),k=Math.ceil(w/L),q=k-X,gt=Math.floor(_.elapsed*7)/7,ft=Xt(w*.7),Tt=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(ht=>p(h(ht),h("092744"),ft*.68)),It=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Ot=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((ht,Nt)=>p(h(ht),h(It[Nt]),ft));y.save(),y.imageSmoothingEnabled=!1;for(let ht=X-3;ht<k;ht++){let Nt=(ht-X)/q;for(let Dt=0;Dt<O;Dt++){let Vt=Dt*L,pe=ht*L,ee=Dt/O,Fe=Math.round(1.1*Math.sin(ee*11+gt*.2)+.5*Math.sin(ee*27));if(ht<X+Fe)continue;let ae=ht*733+Dt*17,ce=d(ae),Ce=Dt*.12+Math.sin(ht*.12-gt*.45)*1.8,me=Math.sin(ht*.31+Math.sin(Ce)*1.5-gt*1.1)+Math.sin(Dt*.16-ht*.13+gt*.65)*.45,Re=Math.max(0,Math.min(4,Math.floor(2+me*.9+(ce-.5)*1.7)));me>.92&&(Re=0);let He=.5+Math.sin(ht*.31-gt*.7)*(.022+Nt*.025)+Math.sin(ht*.77+gt*.2)*.023,re=.055+Nt*.16+ft*(.035+Nt*.055),zn=Math.exp(-Math.pow((ee-He)/re,2)),Ri=(Math.sin(ht*.72+Dt*.46+gt*1.4)+1)*.5,ha=zn*(.55+.45*Ri)*(1-_.cloud*.8)*(1-ft*.75),Fn=Tt[Re],Io=zn*(.6+.4*Ri)*ft*(1-_.cloud*.55);if(ce<Math.max(ha*.8,Io*.43)){let Xf=Math.max(0,Math.min(4,Math.floor(Nt*3.3+Ri*1.4)));Fn=Ot[Xf]}else ft>.01&&ce>1-ft*.035*(1-_.cloud*.6)&&me<.7&&(Fn=Ot[2+Math.floor(d(ae+91)*3)]);let Gf=.85+.045*Math.sin(ee*17-gt*.65)+.018*Math.sin(ee*39+gt*.4);Nt>.65&&Math.abs(Nt-Gf)<.012+(ee<.35?.006:0)&&ce>.22&&(Fn=Ot[4]),y.fillStyle=g(Fn),y.fillRect(Vt,pe,L,L),ce>.31&&ce<.8&&(y.fillStyle=g(Tt[Math.min(4,Re+1)],.65),y.fillRect(Vt+Math.max(1,Math.floor(L*.2)),pe+1,Math.max(1,L-2),Math.max(1,L-3)))}}y.restore()}function xt(y){if(!(_.cloud>.9))for(let L=0;L<53;L++){let O=d(L+732)*E,X=d(L+957),k=mt+X*(w-mt),q=Math.pow(Math.max(0,Math.sin(_.elapsed*.8+L*3.7)),10);y.strokeStyle=Ae(k,q*(1-_.cloud)*.8),y.lineWidth=.8,y.beginPath(),y.moveTo(O-2-X*4,k),y.lineTo(O+2+X*4,k),L%4===0&&(y.moveTo(O,k-2-X*2),y.lineTo(O,k+2+X*2)),y.stroke()}}let B=[U,G,et,$,zt];function tt(y){if(_.transition>=1){B[_.style](y);return}Et(H[0]),B[_.from](H[0]),Et(H[1]),B[_.to](H[1]),Et(Y);let L=f(0,1,_.transition),O=Math.min(E*.34,370),X=c(-O,E+O,L);for(let k=mt-15;k<w;k+=4){let q=Math.sin(k*.012+_.elapsed*.18)*23+Math.sin(k*.027)*7,gt=_.direction>0?X+q:E-X+q,ft=Y.createLinearGradient(gt-O,k,gt+O,k);_.direction>0?(ft.addColorStop(0,"#000"),ft.addColorStop(1,"#0000")):(ft.addColorStop(0,"#0000"),ft.addColorStop(1,"#000")),Y.fillStyle=ft,Y.fillRect(0,k,E,4.5)}H[1].globalCompositeOperation="destination-in",H[1].drawImage(z,0,0,E,w),H[1].globalCompositeOperation="source-over",y.drawImage(I[0],0,0,E,w),y.drawImage(I[1],0,0,E,w)}function j(y){if((_.style===0||_.style===1&&t||_.style===2&&n||_.style===3&&i||_.style===4)&&_.transition===1)return;let L=y.createLinearGradient(0,mt-8,0,mt+45);L.addColorStop(0,g(Ft("efdfc3","e4eee0","dbc2b9","87959b",mt),.63)),L.addColorStop(1,g(Ft("efdfc3","e4eee0","dbc2b9","87959b",mt),0)),y.fillStyle=L,y.fillRect(0,mt-8,E,53)}function dt(y){let L=_.rain;if(L<.005)return;let O=_.elapsed;y.lineCap="round",y.lineWidth=.65,y.strokeStyle=g(Ft("e6eee7","deefed","d6deea","b9cdda",450),L*.48),y.beginPath();let X=Math.ceil(35+L*240);for(let k=0;k<X;k++){let q=.45+d(k+340),gt=((d(k+310)*E-O*(25+_.wind*80)*q)%(E+150)+E+150)%(E+150)-60,ft=(d(k+542)*w+O*(240+_.wind*220)*q)%(w+60)-40;y.moveTo(gt,ft),y.lineTo(gt-3-_.wind*7,ft+7+q*8)}y.stroke();for(let k=0;k<L*32;k++){let q=(O*.8+d(k+978))%1,gt=d(k+231)*E,ft=mt+30+d(k+246)*(w-mt-30);y.strokeStyle=Ae(ft,(1-q)*L*.35),y.lineWidth=.65,y.beginPath(),y.ellipse(gt,ft,2+q*9,.6+q*2,0,0,o),y.stroke()}if(_.weather===4&&!x){let k=O%13;if(_.flash=k>10&&k<10.3?Math.sin((k-10)/.3*Math.PI)*.19:0,_.flash>0){y.fillStyle=`rgba(220,233,244,${_.flash})`,y.fillRect(0,0,E,w),y.strokeStyle=`rgba(226,238,247,${_.flash*3})`,y.lineWidth=1.2;let q=E*.76;y.beginPath(),y.moveTo(q,70),y.lineTo(q-13,111),y.lineTo(q+3,108),y.lineTo(q-21,160),y.stroke()}}else _.flash=0}function At(){let y=Math.round(_.time*1e3);if(y===S)return;S=y;let L=_.time,O=L<.12?"\u65E5\u51FA":L<.4?"\u767D\u663C":L<.59?"\u9EC4\u660F":L<.78?"\u5165\u591C":"\u6DF1\u591C",X=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],k=X.findIndex((Dt,Vt)=>Vt<X.length-1&&L<=X[Vt+1][0]),q=Math.max(0,k),gt=X[q],ft=X[q+1],Tt=Math.round(c(gt[1],ft[1],l((L-gt[0])/(ft[0]-gt[0])))),It=`${String(Math.floor(Tt/60)).padStart(2,"0")}:${String(Tt%60).padStart(2,"0")}`;r("#time-name").textContent=O,r("#clock").textContent=It;let Ot=Math.min(innerHeight*.28,230)*L;document.documentElement.style.setProperty("--cord-extra",`${Ot}px`);let ht=r("#cord");ht.setAttribute("aria-valuenow",Math.round(L*100)),ht.setAttribute("aria-valuetext",`${O}\uFF0C${It}`);let Nt=L>.64;Nt!==D&&(document.body.classList.toggle("night",Nt),D=Nt)}let _t=0,pt=!1;function Lt(y){if(pt)return;let L=Math.min(.25,(y-T)/1e3||.016),O=Math.min(.08,L);T=y,!_.paused&&!document.hidden&&(_.elapsed+=O);let X=1-Math.exp(-O*4);_.time=c(_.time,_.targetTime,1-Math.exp(-O*5));let k=u[_.weather];_.cloud=c(_.cloud,k.cloud,X),_.wind=c(_.wind,k.wind,X),_.rain=c(_.rain,k.rain,X);let q=(E<700?89:105)+Math.min(innerHeight*.28,230)*_.time-3;C(q),_.transition<1&&(_.transition=Math.min(1,_.transition+L/(x?.2:1.55)),_.transition===1&&(_.from=_.to)),Et(a,!1),ye(a),tt(a),j(a),dt(a),At(),vt.update({time:_.time,sun:Zt(!1),moon:Zt(!0),scale:W,horizon:mt,radius:Qt,elapsed:_.elapsed,paused:_.paused}),_t=requestAnimationFrame(Lt)}function P(y){r("#announcement").textContent=y}function st(y,L){if(y=(y+m.length)%m.length,y===_.style){yt=null;return}if(_.transition<1){yt={n:y,direction:L};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:y})),document.body.classList.toggle("cel-sea",y===0),document.body.classList.toggle("paper-sea",y===1),document.body.classList.toggle("thread-sea",y===2),document.body.classList.toggle("quill-sea",y===3),_.from=_.style,_.to=y,_.style=y,_.direction=L||((y-_.from+5)%5<=2?1:-1),_.transition=0,document.querySelectorAll("[data-style]").forEach((O,X)=>{O.classList.toggle("selected",X===y),O.setAttribute("aria-pressed",X===y)}),r("#style-description").textContent=m[y].description,r("#chapter-number").textContent=String(y+1).padStart(2,"0"),vt.syncSea(y),P(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[y].name}`)}let yt=null;setInterval(()=>{if(yt&&_.transition===1){let y=yt;yt=null,st(y.n,y.direction)}},100),document.querySelectorAll("[data-style]").forEach(y=>y.addEventListener("click",()=>st(Number(y.dataset.style)))),r(".previous").addEventListener("click",()=>st(_.style-1,-1)),r(".next").addEventListener("click",()=>st(_.style+1,1));let Mt=null;s.addEventListener("pointerdown",y=>{y.button===0&&(Mt={x:y.clientX,y:y.clientY},s.setPointerCapture(y.pointerId),le())}),s.addEventListener("pointerup",y=>{if(!Mt)return;let L=y.clientX-Mt.x,O=y.clientY-Mt.y;Math.abs(L)>48&&Math.abs(L)>Math.abs(O)*1.3&&st(_.style+(L<0?1:-1),L<0?1:-1),Mt=null}),s.addEventListener("pointercancel",()=>Mt=null);let at=0,it=0;s.addEventListener("wheel",y=>{let L=Math.abs(y.deltaX)>Math.abs(y.deltaY)?y.deltaX:y.shiftKey?y.deltaY:0;L&&(y.preventDefault(),performance.now()-it>180&&(at=0),at+=L,it=performance.now(),Math.abs(at)>55&&(st(_.style+Math.sign(at),Math.sign(at)),at=0))},{passive:!1});let Ct=r("#weather-area"),Wt=r("#weather-options"),_e=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((y,L)=>{let O=document.createElement("button");O.className="weather-choice",O.dataset.name=y.name,O.setAttribute("aria-label",y.name),O.setAttribute("aria-pressed",L===0),O.style.setProperty("--i",L),O.style.setProperty("--x",`${_e[L][0]}px`),O.style.setProperty("--y",`${_e[L][1]}px`),O.innerHTML=M(L),O.addEventListener("click",()=>{vi(L),le(),r("#weather-toggle").focus({preventScroll:!0})}),Wt.appendChild(O)}),r(".weather-symbol").innerHTML=M(0);function le(){Ct.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Wt.inert=!0}function vi(y){_.weather=l(y,0,4),r("#weather-name").textContent=u[y].name,r(".weather-symbol").innerHTML=M(y),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[y].name}`),Wt.querySelectorAll("button").forEach((L,O)=>L.setAttribute("aria-pressed",O===y)),P(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[y].name}`)}r("#weather-toggle").addEventListener("click",()=>{let y=!Ct.classList.contains("open");Ct.classList.toggle("open",y),Wt.inert=!y,r("#weather-toggle").setAttribute("aria-expanded",y),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",y=>{Ct.contains(y.target)||le()});let we=null,xc=r("#cord-line"),Gi=r(".curtain-sway"),hn=13,Xi=1/120,$a=23.5,ua=Math.PI/3,Ci=new Float64Array(hn),xs=new Float64Array(hn),Ro=new Float64Array(hn),Do=new Float64Array(hn),tr=0,Mc=performance.now(),er=0,Uo,Lo,No;function C(y){let L=performance.now();er+=Math.min(.066,(L-Mc)/1e3),Mc=L,(Uo!==innerWidth||Lo!==innerHeight)&&(Uo=innerWidth,Lo=innerHeight,No=Gi.getBoundingClientRect());let O=Math.max(1,Lo-No.top-27),X=Math.min(y,O),k=X/hn,q=1.8+_.wind*7.4,gt=920/X;for(;er>=Xi;){er-=Xi,tr+=Xi,Do.set(Ci);let He=-.28+.62*Math.sin(tr*2.15)+.27*Math.sin(tr*3.73+.8);for(let re=0;re<hn;re++){let zn=Ci[re],Ri=re===hn-1,ha=Ri?1.7:1,Fn=re===0?zn:Ci[re-1],Io=Ri?zn:Ci[re+1],Gf=26*(Fn+Io-2*zn),Xf=we?32*(we.angle+we.dx/X-zn)*(re+1)/hn:0;Ro[re]=(Gf+q*(He+.2*Math.sin(tr*3.2-re*.33))+Xf)/ha-gt*zn-(we?7:2.6)*xs[re]}for(let re=0;re<hn;re++)xs[re]+=Ro[re]*Xi,Ci[re]+=xs[re]*Xi}let ft=er/Xi,Tt=[[0,0]],It=0,Ot=0,ht=0,Nt=0;for(let He=0;He<hn;He++){let re=ua*Math.tanh(c(Do[He],Ci[He],ft)/ua);It+=k*Math.sin(re)*.32,Ot+=k*Math.cos(re),ht=Math.min(ht,It),Nt=Math.max(Nt,It),Tt.push([It,Ot])}let Dt=No.left+$a,Vt=Math.max(1,Dt-15),pe=Math.max(1,Uo-Dt-15),Fe=(1+Math.max(-ht/Vt,Nt/pe)**8)**(-1/8),ae=4*Math.tanh((X-Ot)/4),ce=(X-ae)/Ot;for(let He of Tt)He[0]=$a+He[0]*Fe,He[1]*=ce;let Ce="M23.5 0";for(let He=1;He<hn;He++){let[re,zn]=Tt[He],[Ri,ha]=Tt[He+1];Ce+=` Q${re.toFixed(2)} ${zn.toFixed(2)} ${((re+Ri)/2).toFixed(2)} ${((zn+ha)/2).toFixed(2)}`}let[me,Re]=Tt[hn];xc.setAttribute("d",Ce+` L${me.toFixed(2)} ${Re.toFixed(2)}`),F.style.top=Re-12+"px",F.style.transform=`translateX(${me-$a}px)`}let F=r("#cord");F.addEventListener("pointerdown",y=>{y.button===0&&(we={x:y.clientX,y:y.clientY,dx:0,angle:Ci[hn-1],t:_.targetTime,moved:!1},F.setPointerCapture(y.pointerId),r(".time-area").classList.add("used"),y.preventDefault())}),F.addEventListener("pointermove",y=>{if(!we)return;we.dx=y.clientX-we.x;let L=y.clientY-we.y;(Math.abs(L)>3||Math.abs(we.dx)>3)&&(we.moved=!0),_.targetTime=l(we.t+L/Math.min(innerHeight*.28,230))}),F.addEventListener("pointerup",()=>{we&&(we.moved||(_.targetTime=_.targetTime>.92?0:Math.min(1,(Math.floor(_.targetTime*4)+1)/4)),we=null)}),F.addEventListener("lostpointercapture",()=>{we=null}),F.addEventListener("keydown",y=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(y.key)&&(y.preventDefault(),y.stopPropagation(),r(".time-area").classList.add("used"),_.targetTime=y.key==="Home"?0:y.key==="End"?1:l(_.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[y.key]))});function K(){_.paused=!_.paused,J()}function J(){let y=r("#motion-toggle");y.setAttribute("aria-label",_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),y.title=_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",y.innerHTML=_.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",K),J();let V=r("#guide");r("#guide-open").addEventListener("click",()=>V.showModal()),r(".close-guide").addEventListener("click",()=>V.close()),V.addEventListener("click",y=>{let L=V.getBoundingClientRect();(y.clientX<L.left||y.clientX>L.right||y.clientY<L.top||y.clientY>L.bottom)&&V.close()}),document.addEventListener("keydown",y=>{V.open||(y.key==="Escape"&&le(),y.target!==F&&(y.target instanceof HTMLInputElement||y.target instanceof HTMLTextAreaElement||y.target.isContentEditable||(y.key==="ArrowRight"&&(y.preventDefault(),st(_.style+1,1)),y.key==="ArrowLeft"&&(y.preventDefault(),st(_.style-1,-1)),y.code==="Space"&&y.target===document.body&&(y.preventDefault(),K()))))}),addEventListener("resize",St),St(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({..._,styleName:m[_.style].name,weatherName:u[_.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:E,logicalHeight:w})}})});let vt=OM(r("#voyage"),{setSea:st,setTime:y=>{_.targetTime=y}});return document.body.classList.add("cel-sea"),_t=requestAnimationFrame(Lt),()=>{pt=!0,cancelAnimationFrame(_t),vt.dispose()}}function uR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Bf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:f=>{let d=+f.target.value;t(h=>({...h,[i]:d}))}}),ut.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&ut.default.createElement("small",null,l))),ut.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ja})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function hR({settings:e,setSettings:t}){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),ut.default.createElement("output",null,e.threadColor.toUpperCase()))),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),ut.default.createElement("output",null,e.waterColor.toUpperCase()))),Ff.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>ut.default.createElement("div",{className:"tuner-row",key:n},ut.default.createElement("label",null,ut.default.createElement("span",null,i),ut.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(f=>({...f,[n]:c}))}}),ut.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Qa})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function fR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Vf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let f=+c.target.value;t(d=>({...d,[i]:f}))}}),ut.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...ja})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function dR(){let[e,t]=(0,ut.useState)(null),[n,i]=(0,ut.useState)(!1),[s,a]=(0,ut.useState)(0),[r,o]=(0,ut.useState)(xM),[l,c]=(0,ut.useState)(null),[f,d]=(0,ut.useState)(SM),[h,p]=(0,ut.useState)(!1),[g,b]=(0,ut.useState)(!1),[m,u]=(0,ut.useState)(null),[v,M]=(0,ut.useState)(bM),[x,_]=(0,ut.useState)(!1),[E,w]=(0,ut.useState)(null),[R,T]=(0,ut.useState)(AM),[S,D]=(0,ut.useState)(!1);return(0,ut.useEffect)(()=>{let I;try{I=new Pf,t(I)}catch(W){console.warn("WebGL unavailable; using Canvas fallback.",W),b(!0)}let H;try{H=new zf,c(H)}catch(W){console.warn("Paper WebGL unavailable.",W),p(!0)}let z;try{z=new Hf,u(z)}catch(W){console.warn("Thread WebGL unavailable.",W),_(!0)}let Y;try{Y=new kf,w(Y)}catch(W){console.warn("Quilling WebGL unavailable.",W),D(!0)}let Q=PM(I,H,z,Y),rt=W=>a(W.detail);return window.addEventListener("sea-style-change",rt),()=>{Q(),I?.dispose(),H?.dispose(),z?.dispose(),Y?.dispose(),window.removeEventListener("sea-style-change",rt)}},[]),(0,ut.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(V0,JSON.stringify(r))}catch{}},[e,r]),(0,ut.useEffect)(()=>{l&&(l.settings=f);try{localStorage.setItem(k0,JSON.stringify(f))}catch{}},[l,f]),(0,ut.useEffect)(()=>{m&&(m.settings=v);try{localStorage.setItem(G0,JSON.stringify(v))}catch{}},[m,v]),(0,ut.useEffect)(()=>{E&&(E.settings=R);try{localStorage.setItem(X0,JSON.stringify(R))}catch{}},[E,R]),s<0||s>3?null:ut.default.createElement("div",{className:"ocean-tuner"},ut.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",ut.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&ut.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?S?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(fR,{settings:R,setSettings:T}):s===2?x?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(hR,{settings:v,setSettings:M}):s===1?h?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(uR,{settings:f,setSettings:d}):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),g?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),ut.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:I=>{let H=I.currentTarget.value;o(z=>({...z,outlineColor:H}))},onChange:I=>{let H=I.target.value;o(z=>({...z,outlineColor:H}))}}),ut.default.createElement("output",null,r.outlineColor.toUpperCase())),ut.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([I,H])=>ut.default.createElement("button",{key:I,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${H}`,"aria-pressed":r.outlineColor.toLowerCase()===I,title:H,style:{backgroundColor:I},onClick:()=>o(z=>({...z,outlineColor:I}))})))),Of.map(({key:I,label:H,min:z,max:Y,step:Q,hint:rt,unit:W})=>ut.default.createElement("div",{className:"tuner-row",key:I},ut.default.createElement("label",null,ut.default.createElement("span",null,H),ut.default.createElement("input",{type:"range","aria-label":H,min:z,max:Y,step:Q,value:r[I],onChange:St=>{let Et=+St.target.value;o(mt=>({...mt,[I]:Et}))}}),ut.default.createElement("output",null,W?`${r[I].toFixed(1)} ${W}`:`${Math.round(r[I]*100)}%`)),rt&&ut.default.createElement("small",null,rt))),ut.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...gi})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var K0=document.createElement("div");K0.id="react-controls";document.querySelector("#voyage").appendChild(K0);(0,BM.createRoot)(K0).render(ut.default.createElement(dR,null));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
