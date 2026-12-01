(()=>{var zM=Object.create;var J0=Object.defineProperty;var FM=Object.getOwnPropertyDescriptor;var HM=Object.getOwnPropertyNames;var VM=Object.getPrototypeOf,kM=Object.prototype.hasOwnProperty;var Ms=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var GM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of HM(t))!kM.call(e,s)&&s!==n&&J0(e,s,{get:()=>t[s],enumerable:!(i=FM(t,s))||i.enumerable});return e};var Q0=(e,t,n)=>(n=e!=null?zM(VM(e)):{},GM(t||!e||!e.__esModule?J0(n,"default",{value:e,enumerable:!0}):n,e));var cg=Ms(jt=>{"use strict";var qf=Symbol.for("react.transitional.element"),XM=Symbol.for("react.portal"),WM=Symbol.for("react.fragment"),qM=Symbol.for("react.strict_mode"),YM=Symbol.for("react.profiler"),ZM=Symbol.for("react.consumer"),KM=Symbol.for("react.context"),JM=Symbol.for("react.forward_ref"),QM=Symbol.for("react.suspense"),jM=Symbol.for("react.memo"),ig=Symbol.for("react.lazy"),j0=Symbol.iterator;function $M(e){return e===null||typeof e!="object"?null:(e=j0&&e[j0]||e["@@iterator"],typeof e=="function"?e:null)}var sg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ag=Object.assign,rg={};function ir(e,t,n){this.props=e,this.context=t,this.refs=rg,this.updater=n||sg}ir.prototype.isReactComponent={};ir.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ir.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function og(){}og.prototype=ir.prototype;function Yf(e,t,n){this.props=e,this.context=t,this.refs=rg,this.updater=n||sg}var Zf=Yf.prototype=new og;Zf.constructor=Yf;ag(Zf,ir.prototype);Zf.isPureReactComponent=!0;var $0=Array.isArray,Oe={H:null,A:null,T:null,S:null,V:null},lg=Object.prototype.hasOwnProperty;function Kf(e,t,n,i,s,a){return n=a.ref,{$$typeof:qf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function tS(e,t){return Kf(e.type,t,void 0,void 0,void 0,e.props)}function Jf(e){return typeof e=="object"&&e!==null&&e.$$typeof===qf}function eS(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var tg=/\/+/g;function Wf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?eS(""+e.key):t.toString(36)}function eg(){}function nS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(eg,eg):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function nr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case qf:case XM:r=!0;break;case ig:return r=e._init,nr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Wf(e,0):i,$0(s)?(n="",r!=null&&(n=r.replace(tg,"$&/")+"/"),nr(s,t,n,"",function(c){return c})):s!=null&&(Jf(s)&&(s=tS(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(tg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if($0(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Wf(i,l),r+=nr(i,t,n,a,s);else if(l=$M(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Wf(i,l++),r+=nr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return nr(nS(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Sc(e,t,n){if(e==null)return e;var i=[],s=0;return nr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function iS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ng=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function sS(){}jt.Children={map:Sc,forEach:function(e,t,n){Sc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Sc(e,function(){t++}),t},toArray:function(e){return Sc(e,function(t){return t})||[]},only:function(e){if(!Jf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};jt.Component=ir;jt.Fragment=WM;jt.Profiler=YM;jt.PureComponent=Yf;jt.StrictMode=qM;jt.Suspense=QM;jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};jt.cache=function(e){return function(){return e.apply(null,arguments)}};jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=ag({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!lg.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Kf(e.type,s,void 0,void 0,a,i)};jt.createContext=function(e){return e={$$typeof:KM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:ZM,_context:e},e};jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)lg.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Kf(e,a,void 0,void 0,null,s)};jt.createRef=function(){return{current:null}};jt.forwardRef=function(e){return{$$typeof:JM,render:e}};jt.isValidElement=Jf;jt.lazy=function(e){return{$$typeof:ig,_payload:{_status:-1,_result:e},_init:iS}};jt.memo=function(e,t){return{$$typeof:jM,type:e,compare:t===void 0?null:t}};jt.startTransition=function(e){var t=Oe.T,n={};Oe.T=n;try{var i=e(),s=Oe.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(sS,ng)}catch(a){ng(a)}finally{Oe.T=t}};jt.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};jt.use=function(e){return Oe.H.use(e)};jt.useActionState=function(e,t,n){return Oe.H.useActionState(e,t,n)};jt.useCallback=function(e,t){return Oe.H.useCallback(e,t)};jt.useContext=function(e){return Oe.H.useContext(e)};jt.useDebugValue=function(){};jt.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};jt.useEffect=function(e,t,n){var i=Oe.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};jt.useId=function(){return Oe.H.useId()};jt.useImperativeHandle=function(e,t,n){return Oe.H.useImperativeHandle(e,t,n)};jt.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};jt.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};jt.useMemo=function(e,t){return Oe.H.useMemo(e,t)};jt.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};jt.useReducer=function(e,t,n){return Oe.H.useReducer(e,t,n)};jt.useRef=function(e){return Oe.H.useRef(e)};jt.useState=function(e){return Oe.H.useState(e)};jt.useSyncExternalStore=function(e,t,n){return Oe.H.useSyncExternalStore(e,t,n)};jt.useTransition=function(){return Oe.H.useTransition()};jt.version="19.1.1"});var bc=Ms((gR,ug)=>{"use strict";ug.exports=cg()});var xg=Ms(Pe=>{"use strict";function td(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Ec(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Di(e){return e.length===0?null:e[0]}function Ac(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Ec(o,n))l<s&&0>Ec(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Ec(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Ec(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Pe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(hg=performance,Pe.unstable_now=function(){return hg.now()}):(Qf=Date,fg=Qf.now(),Pe.unstable_now=function(){return Qf.now()-fg});var hg,Qf,fg,Wi=[],Ss=[],aS=1,ti=null,mn=3,ed=!1,Oo=!1,Po=!1,nd=!1,mg=typeof setTimeout=="function"?setTimeout:null,gg=typeof clearTimeout=="function"?clearTimeout:null,dg=typeof setImmediate<"u"?setImmediate:null;function Tc(e){for(var t=Di(Ss);t!==null;){if(t.callback===null)Ac(Ss);else if(t.startTime<=e)Ac(Ss),t.sortIndex=t.expirationTime,td(Wi,t);else break;t=Di(Ss)}}function id(e){if(Po=!1,Tc(e),!Oo)if(Di(Wi)!==null)Oo=!0,ar||(ar=!0,sr());else{var t=Di(Ss);t!==null&&sd(id,t.startTime-e)}}var ar=!1,Bo=-1,vg=5,yg=-1;function _g(){return nd?!0:!(Pe.unstable_now()-yg<vg)}function jf(){if(nd=!1,ar){var e=Pe.unstable_now();yg=e;var t=!0;try{t:{Oo=!1,Po&&(Po=!1,gg(Bo),Bo=-1),ed=!0;var n=mn;try{e:{for(Tc(e),ti=Di(Wi);ti!==null&&!(ti.expirationTime>e&&_g());){var i=ti.callback;if(typeof i=="function"){ti.callback=null,mn=ti.priorityLevel;var s=i(ti.expirationTime<=e);if(e=Pe.unstable_now(),typeof s=="function"){ti.callback=s,Tc(e),t=!0;break e}ti===Di(Wi)&&Ac(Wi),Tc(e)}else Ac(Wi);ti=Di(Wi)}if(ti!==null)t=!0;else{var a=Di(Ss);a!==null&&sd(id,a.startTime-e),t=!1}}break t}finally{ti=null,mn=n,ed=!1}t=void 0}}finally{t?sr():ar=!1}}}var sr;typeof dg=="function"?sr=function(){dg(jf)}:typeof MessageChannel<"u"?($f=new MessageChannel,pg=$f.port2,$f.port1.onmessage=jf,sr=function(){pg.postMessage(null)}):sr=function(){mg(jf,0)};var $f,pg;function sd(e,t){Bo=mg(function(){e(Pe.unstable_now())},t)}Pe.unstable_IdlePriority=5;Pe.unstable_ImmediatePriority=1;Pe.unstable_LowPriority=4;Pe.unstable_NormalPriority=3;Pe.unstable_Profiling=null;Pe.unstable_UserBlockingPriority=2;Pe.unstable_cancelCallback=function(e){e.callback=null};Pe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):vg=0<e?Math.floor(1e3/e):5};Pe.unstable_getCurrentPriorityLevel=function(){return mn};Pe.unstable_next=function(e){switch(mn){case 1:case 2:case 3:var t=3;break;default:t=mn}var n=mn;mn=t;try{return e()}finally{mn=n}};Pe.unstable_requestPaint=function(){nd=!0};Pe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=mn;mn=e;try{return t()}finally{mn=n}};Pe.unstable_scheduleCallback=function(e,t,n){var i=Pe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:aS++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,td(Ss,e),Di(Wi)===null&&e===Di(Ss)&&(Po?(gg(Bo),Bo=-1):Po=!0,sd(id,n-i))):(e.sortIndex=s,td(Wi,e),Oo||ed||(Oo=!0,ar||(ar=!0,sr()))),e};Pe.unstable_shouldYield=_g;Pe.unstable_wrapCallback=function(e){var t=mn;return function(){var n=mn;mn=t;try{return e.apply(this,arguments)}finally{mn=n}}}});var Sg=Ms((yR,Mg)=>{"use strict";Mg.exports=xg()});var Eg=Ms(Tn=>{"use strict";var rS=bc();function bg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function bs(){}var En={d:{f:bs,r:function(){throw Error(bg(522))},D:bs,C:bs,L:bs,m:bs,X:bs,S:bs,M:bs},p:0,findDOMNode:null},oS=Symbol.for("react.portal");function lS(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:oS,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var zo=rS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function wc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=En;Tn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(bg(299));return lS(e,t,null,n)};Tn.flushSync=function(e){var t=zo.T,n=En.p;try{if(zo.T=null,En.p=2,e)return e()}finally{zo.T=t,En.p=n,En.d.f()}};Tn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,En.d.C(e,t))};Tn.prefetchDNS=function(e){typeof e=="string"&&En.d.D(e)};Tn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=wc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?En.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&En.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Tn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=wc(t.as,t.crossOrigin);En.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&En.d.M(e)};Tn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=wc(n,t.crossOrigin);En.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Tn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=wc(t.as,t.crossOrigin);En.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else En.d.m(e)};Tn.requestFormReset=function(e){En.d.r(e)};Tn.unstable_batchedUpdates=function(e,t){return e(t)};Tn.useFormState=function(e,t,n){return zo.H.useFormState(e,t,n)};Tn.useFormStatus=function(){return zo.H.useHostTransitionStatus()};Tn.version="19.1.1"});var wg=Ms((xR,Ag)=>{"use strict";function Tg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tg)}catch(e){console.error(e)}}Tg(),Ag.exports=Eg()});var Rx=Ms(Ku=>{"use strict";var nn=Sg(),Kv=bc(),cS=wg();function rt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Jv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Tl(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Qv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Cg(e){if(Tl(e)!==e)throw Error(rt(188))}function uS(e){var t=e.alternate;if(!t){if(t=Tl(e),t===null)throw Error(rt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Cg(s),e;if(a===i)return Cg(s),t;a=a.sibling}throw Error(rt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(rt(189))}}if(n.alternate!==i)throw Error(rt(190))}if(n.tag!==3)throw Error(rt(188));return n.stateNode.current===n?e:t}function jv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=jv(e),t!==null)return t;e=e.sibling}return null}var Ne=Object.assign,hS=Symbol.for("react.element"),Cc=Symbol.for("react.transitional.element"),Yo=Symbol.for("react.portal"),fr=Symbol.for("react.fragment"),$v=Symbol.for("react.strict_mode"),Pd=Symbol.for("react.profiler"),fS=Symbol.for("react.provider"),ty=Symbol.for("react.consumer"),Ji=Symbol.for("react.context"),Up=Symbol.for("react.forward_ref"),Bd=Symbol.for("react.suspense"),zd=Symbol.for("react.suspense_list"),Lp=Symbol.for("react.memo"),As=Symbol.for("react.lazy");Symbol.for("react.scope");var Fd=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var dS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Rg=Symbol.iterator;function Fo(e){return e===null||typeof e!="object"?null:(e=Rg&&e[Rg]||e["@@iterator"],typeof e=="function"?e:null)}var pS=Symbol.for("react.client.reference");function Hd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fr:return"Fragment";case Pd:return"Profiler";case $v:return"StrictMode";case Bd:return"Suspense";case zd:return"SuspenseList";case Fd:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Yo:return"Portal";case Ji:return(e.displayName||"Context")+".Provider";case ty:return(e._context.displayName||"Context")+".Consumer";case Up:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Lp:return t=e.displayName||null,t!==null?t:Hd(e.type)||"Memo";case As:t=e._payload,e=e._init;try{return Hd(e(t))}catch{}}return null}var Zo=Array.isArray,qt=Kv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ye=cS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ga={pending:!1,data:null,method:null,action:null},Vd=[],dr=-1;function Bi(e){return{current:e}}function cn(e){0>dr||(e.current=Vd[dr],Vd[dr]=null,dr--)}function ze(e,t){dr++,Vd[dr]=e.current,e.current=t}var Ii=Bi(null),hl=Bi(null),Ps=Bi(null),su=Bi(null);function au(e,t){switch(ze(Ps,t),ze(hl,e),ze(Ii,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ov(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ov(t),e=vx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}cn(Ii),ze(Ii,e)}function Lr(){cn(Ii),cn(hl),cn(Ps)}function kd(e){e.memoizedState!==null&&ze(su,e);var t=Ii.current,n=vx(t,e.type);t!==n&&(ze(hl,e),ze(Ii,n))}function ru(e){hl.current===e&&(cn(Ii),cn(hl)),su.current===e&&(cn(su),Ml._currentValue=ga)}var Gd=Object.prototype.hasOwnProperty,Np=nn.unstable_scheduleCallback,ad=nn.unstable_cancelCallback,mS=nn.unstable_shouldYield,gS=nn.unstable_requestPaint,Oi=nn.unstable_now,vS=nn.unstable_getCurrentPriorityLevel,ey=nn.unstable_ImmediatePriority,ny=nn.unstable_UserBlockingPriority,ou=nn.unstable_NormalPriority,yS=nn.unstable_LowPriority,iy=nn.unstable_IdlePriority,_S=nn.log,xS=nn.unstable_setDisableYieldValue,Al=null,Xn=null;function Ls(e){if(typeof _S=="function"&&xS(e),Xn&&typeof Xn.setStrictMode=="function")try{Xn.setStrictMode(Al,e)}catch{}}var Wn=Math.clz32?Math.clz32:bS,MS=Math.log,SS=Math.LN2;function bS(e){return e>>>=0,e===0?32:31-(MS(e)/SS|0)|0}var Rc=256,Dc=4194304;function da(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Iu(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=da(i):(r&=o,r!==0?s=da(r):n||(n=o&~e,n!==0&&(s=da(n))))):(o=i&~a,o!==0?s=da(o):r!==0?s=da(r):n||(n=i&~e,n!==0&&(s=da(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function wl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ES(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sy(){var e=Rc;return Rc<<=1,(Rc&4194048)===0&&(Rc=256),e}function ay(){var e=Dc;return Dc<<=1,(Dc&62914560)===0&&(Dc=4194304),e}function rd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function TS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-Wn(n),d=1<<f;o[f]=0,l[f]=-1;var h=c[f];if(h!==null)for(c[f]=null,f=0;f<h.length;f++){var p=h[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&ry(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function ry(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Wn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function oy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Wn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Ip(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Op(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ly(){var e=ye.p;return e!==0?e:(e=window.event,e===void 0?32:wx(e.type))}function AS(e,t){var n=ye.p;try{return ye.p=e,t()}finally{ye.p=n}}var Ys=Math.random().toString(36).slice(2),gn="__reactFiber$"+Ys,In="__reactProps$"+Ys,Gr="__reactContainer$"+Ys,Xd="__reactEvents$"+Ys,wS="__reactListeners$"+Ys,CS="__reactHandles$"+Ys,Dg="__reactResources$"+Ys,Rl="__reactMarker$"+Ys;function Pp(e){delete e[gn],delete e[In],delete e[Xd],delete e[wS],delete e[CS]}function pr(e){var t=e[gn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Gr]||n[gn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=zv(e);e!==null;){if(n=e[gn])return n;e=zv(e)}return t}e=n,n=e.parentNode}return null}function Xr(e){if(e=e[gn]||e[Gr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Ko(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(rt(33))}function Er(e){var t=e[Dg];return t||(t=e[Dg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function on(e){e[Rl]=!0}var cy=new Set,uy={};function wa(e,t){Nr(e,t),Nr(e+"Capture",t)}function Nr(e,t){for(uy[e]=t,e=0;e<t.length;e++)cy.add(t[e])}var RS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ug={},Lg={};function DS(e){return Gd.call(Lg,e)?!0:Gd.call(Ug,e)?!1:RS.test(e)?Lg[e]=!0:(Ug[e]=!0,!1)}function Wc(e,t,n){if(DS(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Uc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function qi(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var od,Ng;function cr(e){if(od===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);od=t&&t[1]||"",Ng=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+od+e+Ng}var ld=!1;function cd(e,t){if(!e||ld)return"";ld=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var h=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){h=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){h=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&h&&typeof p.stack=="string")return[p.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{ld=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?cr(n):""}function US(e){switch(e.tag){case 26:case 27:case 5:return cr(e.type);case 16:return cr("Lazy");case 13:return cr("Suspense");case 19:return cr("SuspenseList");case 0:case 15:return cd(e.type,!1);case 11:return cd(e.type.render,!1);case 1:return cd(e.type,!0);case 31:return cr("Activity");default:return""}}function Ig(e){try{var t="";do t+=US(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function hy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LS(e){var t=hy(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function lu(e){e._valueTracker||(e._valueTracker=LS(e))}function fy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=hy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function cu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var NS=/[\n"\\]/g;function ai(e){return e.replace(NS,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Wd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?qd(e,r,ni(t)):n!=null?qd(e,r,ni(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ni(o):e.removeAttribute("name")}function dy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+ni(n):"",t=t!=null?""+ni(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function qd(e,t,n){t==="number"&&cu(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Tr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ni(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function py(e,t,n){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ni(n):""}function my(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(rt(92));if(Zo(i)){if(1<i.length)throw Error(rt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ni(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var IS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Og(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||IS.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function gy(e,t,n){if(t!=null&&typeof t!="object")throw Error(rt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&Og(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&Og(e,a,t[a])}function Bp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var OS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qc(e){return PS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Yd=null;function zp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mr=null,Ar=null;function Pg(e){var t=Xr(e);if(t&&(e=t.stateNode)){var n=e[In]||null;t:switch(e=t.stateNode,t.type){case"input":if(Wd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ai(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[In]||null;if(!s)throw Error(rt(90));Wd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&fy(i)}break t;case"textarea":py(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Tr(e,!!n.multiple,t,!1)}}}var ud=!1;function vy(e,t,n){if(ud)return e(t,n);ud=!0;try{var i=e(t);return i}finally{if(ud=!1,(mr!==null||Ar!==null)&&(Xu(),mr&&(t=mr,e=Ar,Ar=mr=null,Pg(t),e)))for(t=0;t<e.length;t++)Pg(e[t])}}function fl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[In]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(rt(231,t,typeof n));return n}var is=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zd=!1;if(is)try{rr={},Object.defineProperty(rr,"passive",{get:function(){Zd=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{Zd=!1}var rr,Ns=null,Fp=null,Yc=null;function yy(){if(Yc)return Yc;var e,t=Fp,n=t.length,i,s="value"in Ns?Ns.value:Ns.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Yc=s.slice(e,1<i?1-i:void 0)}function Zc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Lc(){return!0}function Bg(){return!1}function On(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Lc:Bg,this.isPropagationStopped=Bg,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Lc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Lc)},persist:function(){},isPersistent:Lc}),t}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ou=On(Ca),Dl=Ne({},Ca,{view:0,detail:0}),BS=On(Dl),hd,fd,Ho,Pu=Ne({},Dl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ho&&(Ho&&e.type==="mousemove"?(hd=e.screenX-Ho.screenX,fd=e.screenY-Ho.screenY):fd=hd=0,Ho=e),hd)},movementY:function(e){return"movementY"in e?e.movementY:fd}}),zg=On(Pu),zS=Ne({},Pu,{dataTransfer:0}),FS=On(zS),HS=Ne({},Dl,{relatedTarget:0}),dd=On(HS),VS=Ne({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),kS=On(VS),GS=Ne({},Ca,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XS=On(GS),WS=Ne({},Ca,{data:0}),Fg=On(WS),qS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function KS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ZS[e])?!!t[e]:!1}function Hp(){return KS}var JS=Ne({},Dl,{key:function(e){if(e.key){var t=qS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Zc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?YS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hp,charCode:function(e){return e.type==="keypress"?Zc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),QS=On(JS),jS=Ne({},Pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hg=On(jS),$S=Ne({},Dl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hp}),tb=On($S),eb=Ne({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),nb=On(eb),ib=Ne({},Pu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sb=On(ib),ab=Ne({},Ca,{newState:0,oldState:0}),rb=On(ab),ob=[9,13,27,32],Vp=is&&"CompositionEvent"in window,Qo=null;is&&"documentMode"in document&&(Qo=document.documentMode);var lb=is&&"TextEvent"in window&&!Qo,_y=is&&(!Vp||Qo&&8<Qo&&11>=Qo),Vg=" ",kg=!1;function xy(e,t){switch(e){case"keyup":return ob.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function My(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function cb(e,t){switch(e){case"compositionend":return My(t);case"keypress":return t.which!==32?null:(kg=!0,Vg);case"textInput":return e=t.data,e===Vg&&kg?null:e;default:return null}}function ub(e,t){if(gr)return e==="compositionend"||!Vp&&xy(e,t)?(e=yy(),Yc=Fp=Ns=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _y&&t.locale!=="ko"?null:t.data;default:return null}}var hb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!hb[e.type]:t==="textarea"}function Sy(e,t,n,i){mr?Ar?Ar.push(i):Ar=[i]:mr=i,t=wu(t,"onChange"),0<t.length&&(n=new Ou("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var jo=null,dl=null;function fb(e){px(e,0)}function Bu(e){var t=Ko(e);if(fy(t))return e}function Xg(e,t){if(e==="change")return t}var by=!1;is&&(is?(Ic="oninput"in document,Ic||(pd=document.createElement("div"),pd.setAttribute("oninput","return;"),Ic=typeof pd.oninput=="function"),Nc=Ic):Nc=!1,by=Nc&&(!document.documentMode||9<document.documentMode));var Nc,Ic,pd;function Wg(){jo&&(jo.detachEvent("onpropertychange",Ey),dl=jo=null)}function Ey(e){if(e.propertyName==="value"&&Bu(dl)){var t=[];Sy(t,dl,e,zp(e)),vy(fb,t)}}function db(e,t,n){e==="focusin"?(Wg(),jo=t,dl=n,jo.attachEvent("onpropertychange",Ey)):e==="focusout"&&Wg()}function pb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bu(dl)}function mb(e,t){if(e==="click")return Bu(t)}function gb(e,t){if(e==="input"||e==="change")return Bu(t)}function vb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zn=typeof Object.is=="function"?Object.is:vb;function pl(e,t){if(Zn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Gd.call(t,s)||!Zn(e[s],t[s]))return!1}return!0}function qg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yg(e,t){var n=qg(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=qg(n)}}function Ty(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ty(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ay(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=cu(e.document)}return t}function kp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var yb=is&&"documentMode"in document&&11>=document.documentMode,vr=null,Kd=null,$o=null,Jd=!1;function Zg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jd||vr==null||vr!==cu(i)||(i=vr,"selectionStart"in i&&kp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$o&&pl($o,i)||($o=i,i=wu(Kd,"onSelect"),0<i.length&&(t=new Ou("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=vr)))}function fa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},md={},wy={};is&&(wy=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Ra(e){if(md[e])return md[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in wy)return md[e]=t[n];return e}var Cy=Ra("animationend"),Ry=Ra("animationiteration"),Dy=Ra("animationstart"),_b=Ra("transitionrun"),xb=Ra("transitionstart"),Mb=Ra("transitioncancel"),Uy=Ra("transitionend"),Ly=new Map,Qd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qd.push("scrollEnd");function xi(e,t){Ly.set(e,t),wa(t,[e])}var Kg=new WeakMap;function ri(e,t){if(typeof e=="object"&&e!==null){var n=Kg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Ig(t)},Kg.set(e,t),t)}return{value:e,source:t,stack:Ig(t)}}var ei=[],_r=0,Gp=0;function zu(){for(var e=_r,t=Gp=_r=0;t<e;){var n=ei[t];ei[t++]=null;var i=ei[t];ei[t++]=null;var s=ei[t];ei[t++]=null;var a=ei[t];if(ei[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Ny(n,s,a)}}function Fu(e,t,n,i){ei[_r++]=e,ei[_r++]=t,ei[_r++]=n,ei[_r++]=i,Gp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Xp(e,t,n,i){return Fu(e,t,n,i),uu(e)}function Wr(e,t){return Fu(e,null,null,t),uu(e)}function Ny(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Wn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function uu(e){if(50<cl)throw cl=0,yp=null,Error(rt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xr={};function Sb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(e,t,n,i){return new Sb(e,t,n,i)}function Wp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function es(e,t){var n=e.alternate;return n===null?(n=Gn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Iy(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Kc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Wp(e)&&(r=1);else if(typeof e=="string")r=SE(e,n,Ii.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Fd:return e=Gn(31,n,t,s),e.elementType=Fd,e.lanes=a,e;case fr:return va(n.children,s,a,t);case $v:r=8,s|=24;break;case Pd:return e=Gn(12,n,t,s|2),e.elementType=Pd,e.lanes=a,e;case Bd:return e=Gn(13,n,t,s),e.elementType=Bd,e.lanes=a,e;case zd:return e=Gn(19,n,t,s),e.elementType=zd,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case fS:case Ji:r=10;break t;case ty:r=9;break t;case Up:r=11;break t;case Lp:r=14;break t;case As:r=16,i=null;break t}r=29,n=Error(rt(130,e===null?"null":typeof e,"")),i=null}return t=Gn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function va(e,t,n,i){return e=Gn(7,e,i,t),e.lanes=n,e}function gd(e,t,n){return e=Gn(6,e,null,t),e.lanes=n,e}function vd(e,t,n){return t=Gn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Mr=[],Sr=0,hu=null,fu=0,ii=[],si=0,ya=null,Qi=1,ji="";function pa(e,t){Mr[Sr++]=fu,Mr[Sr++]=hu,hu=e,fu=t}function Oy(e,t,n){ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,ya=e;var i=Qi;e=ji;var s=32-Wn(i)-1;i&=~(1<<s),n+=1;var a=32-Wn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Qi=1<<32-Wn(t)+s|n<<s|i,ji=a+e}else Qi=1<<a|n<<s|i,ji=e}function qp(e){e.return!==null&&(pa(e,1),Oy(e,1,0))}function Yp(e){for(;e===hu;)hu=Mr[--Sr],Mr[Sr]=null,fu=Mr[--Sr],Mr[Sr]=null;for(;e===ya;)ya=ii[--si],ii[si]=null,ji=ii[--si],ii[si]=null,Qi=ii[--si],ii[si]=null}var An=null,Xe=null,ve=!1,_a=null,Li=!1,jd=Error(rt(519));function ba(e){var t=Error(rt(418,""));throw ml(ri(t,e)),jd}function Jg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[gn]=e,t[In]=i,n){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(n=0;n<yl.length;n++)ie(yl[n],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),dy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),lu(t);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),my(t,i.value,i.defaultValue,i.children),lu(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||gx(t.textContent,n)?(i.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),i.onScroll!=null&&ie("scroll",t),i.onScrollEnd!=null&&ie("scrollend",t),i.onClick!=null&&(t.onclick=Yu),t=!0):t=!1,t||ba(e)}function Qg(e){for(An=e.return;An;)switch(An.tag){case 5:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:An=An.return}}function Vo(e){if(e!==An)return!1;if(!ve)return Qg(e),ve=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Ep(e.type,e.memoizedProps)),n=!n),n&&Xe&&ba(e),Qg(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(rt(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Xe=_i(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Xe=null}}else t===27?(t=Xe,Zs(e.type)?(e=wp,wp=null,Xe=e):Xe=t):Xe=An?_i(e.stateNode.nextSibling):null;return!0}function Ul(){Xe=An=null,ve=!1}function jg(){var e=_a;return e!==null&&(Nn===null?Nn=e:Nn.push.apply(Nn,e),_a=null),e}function ml(e){_a===null?_a=[e]:_a.push(e)}var $d=Bi(null),Da=null,$i=null;function Cs(e,t,n){ze($d,t._currentValue),t._currentValue=n}function ns(e){e._currentValue=$d.current,cn($d)}function tp(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function ep(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),tp(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(rt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),tp(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Ll(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(rt(387));if(r=r.memoizedProps,r!==null){var o=s.type;Zn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===su.current){if(r=s.alternate,r===null)throw Error(rt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ml):e=[Ml])}s=s.return}e!==null&&ep(t,e,n,i),t.flags|=262144}function du(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ea(e){Da=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return Py(Da,e)}function Oc(e,t){return Da===null&&Ea(e),Py(e,t)}function Py(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(rt(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var bb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Eb=nn.unstable_scheduleCallback,Tb=nn.unstable_NormalPriority,tn={$$typeof:Ji,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zp(){return{controller:new bb,data:new Map,refCount:0}}function Nl(e){e.refCount--,e.refCount===0&&Eb(Tb,function(){e.controller.abort()})}var tl=null,np=0,Or=0,wr=null;function Ab(e,t){if(tl===null){var n=tl=[];np=0,Or=vm(),wr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return np++,t.then($g,$g),t}function $g(){if(--np===0&&tl!==null){wr!==null&&(wr.status="fulfilled");var e=tl;tl=null,Or=0,wr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function wb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var tv=qt.S;qt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Ab(e,t),tv!==null&&tv(e,t)};var xa=Bi(null);function Kp(){var e=xa.current;return e!==null?e:Le.pooledCache}function Jc(e,t){t===null?ze(xa,xa.current):ze(xa,t.pool)}function By(){var e=Kp();return e===null?null:{parent:tn._currentValue,pool:e}}var Il=Error(rt(460)),zy=Error(rt(474)),Hu=Error(rt(542)),ip={then:function(){}};function ev(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Pc(){}function Fy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Pc,Pc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iv(e),e;default:if(typeof t.status=="string")t.then(Pc,Pc);else{if(e=Le,e!==null&&100<e.shellSuspendCounter)throw Error(rt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,iv(e),e}throw el=t,Il}}var el=null;function nv(){if(el===null)throw Error(rt(459));var e=el;return el=null,e}function iv(e){if(e===Il||e===Hu)throw Error(rt(483))}var ws=!1;function Jp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Bs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function zs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=uu(e),Ny(e,null,n),t}return Fu(e,i,t,n),uu(e)}function nl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,oy(e,n)}}function yd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ap=!1;function il(){if(ap){var e=wr;if(e!==null)throw e}}function sl(e,t,n,i){ap=!1;var s=e.updateQueue;ws=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?(ue&h)===h:(i&h)===h){h!==0&&h===Or&&(ap=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,S=o;h=t;var m=n;switch(S.tag){case 1:if(g=S.payload,typeof g=="function"){d=g.call(m,d,h);break t}d=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,h=typeof g=="function"?g.call(m,d,h):g,h==null)break t;d=Ne({},d,h);break t;case 2:ws=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),qs|=r,e.lanes=r,e.memoizedState=d}}function Hy(e,t){if(typeof e!="function")throw Error(rt(191,e));e.call(t)}function Vy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Hy(n[e],t)}var Pr=Bi(null),pu=Bi(0);function sv(e,t){e=rs,ze(pu,e),ze(Pr,t),rs=e|t.baseLanes}function rp(){ze(pu,rs),ze(Pr,Pr.current)}function Qp(){rs=pu.current,cn(Pr),cn(pu)}var Xs=0,te=null,Ae=null,Je=null,mu=!1,Cr=!1,Ta=!1,gu=0,gl=0,Rr=null,Cb=0;function qe(){throw Error(rt(321))}function jp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zn(e[n],t[n]))return!1;return!0}function $p(e,t,n,i,s,a){return Xs=a,te=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qt.H=e===null||e.memoizedState===null?y_:__,Ta=!1,a=n(i,s),Ta=!1,Cr&&(a=Gy(t,n,i,s)),ky(e),a}function ky(e){qt.H=vu;var t=Ae!==null&&Ae.next!==null;if(Xs=0,Je=Ae=te=null,mu=!1,gl=0,Rr=null,t)throw Error(rt(300));e===null||ln||(e=e.dependencies,e!==null&&du(e)&&(ln=!0))}function Gy(e,t,n,i){te=e;var s=0;do{if(Cr&&(Rr=null),gl=0,Cr=!1,25<=s)throw Error(rt(301));if(s+=1,Je=Ae=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}qt.H=Ob,a=t(n,i)}while(Cr);return a}function Rb(){var e=qt.H,t=e.useState()[0];return t=typeof t.then=="function"?Ol(t):t,e=e.useState()[0],(Ae!==null?Ae.memoizedState:null)!==e&&(te.flags|=1024),t}function tm(){var e=gu!==0;return gu=0,e}function em(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nm(e){if(mu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mu=!1}Xs=0,Je=Ae=te=null,Cr=!1,gl=gu=0,Rr=null}function Un(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?te.memoizedState=Je=e:Je=Je.next=e,Je}function Qe(){if(Ae===null){var e=te.alternate;e=e!==null?e.memoizedState:null}else e=Ae.next;var t=Je===null?te.memoizedState:Je.next;if(t!==null)Je=t,Ae=e;else{if(e===null)throw te.alternate===null?Error(rt(467)):Error(rt(310));Ae=e,e={memoizedState:Ae.memoizedState,baseState:Ae.baseState,baseQueue:Ae.baseQueue,queue:Ae.queue,next:null},Je===null?te.memoizedState=Je=e:Je=Je.next=e}return Je}function im(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ol(e){var t=gl;return gl+=1,Rr===null&&(Rr=[]),e=Fy(Rr,e,t),t=te,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,qt.H=t===null||t.memoizedState===null?y_:__),e}function Vu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ol(e);if(e.$$typeof===Ji)return vn(e)}throw Error(rt(438,String(e)))}function sm(e){var t=null,n=te.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=te.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=im(),te.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=dS;return t.index++,n}function ss(e,t){return typeof t=="function"?t(e):t}function Qc(e){var t=Qe();return am(t,Ae,e)}function am(e,t,n){var i=e.queue;if(i===null)throw Error(rt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ue&d)===d:(Xs&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Or&&(f=!0);else if((Xs&h)===h){c=c.next,h===Or&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,te.lanes|=h,qs|=h;d=c.action,Ta&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else h={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,te.lanes|=d,qs|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Zn(a,e.memoizedState)&&(ln=!0,f&&(n=wr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function _d(e){var t=Qe(),n=t.queue;if(n===null)throw Error(rt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Zn(a,t.memoizedState)||(ln=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Xy(e,t,n){var i=te,s=Qe(),a=ve;if(a){if(n===void 0)throw Error(rt(407));n=n()}else n=t();var r=!Zn((Ae||s).memoizedState,n);r&&(s.memoizedState=n,ln=!0),s=s.queue;var o=Yy.bind(null,i,s,e);if(Pl(2048,8,o,[e]),s.getSnapshot!==t||r||Je!==null&&Je.memoizedState.tag&1){if(i.flags|=2048,Br(9,ku(),qy.bind(null,i,s,n,t),null),Le===null)throw Error(rt(349));a||(Xs&124)!==0||Wy(i,t,n)}return n}function Wy(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=te.updateQueue,t===null?(t=im(),te.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function qy(e,t,n,i){t.value=n,t.getSnapshot=i,Zy(t)&&Ky(e)}function Yy(e,t,n){return n(function(){Zy(t)&&Ky(e)})}function Zy(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zn(e,n)}catch{return!0}}function Ky(e){var t=Wr(e,2);t!==null&&Yn(t,e,2)}function op(e){var t=Un();if(typeof e=="function"){var n=e;if(e=n(),Ta){Ls(!0);try{n()}finally{Ls(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:e},t}function Jy(e,t,n,i){return e.baseState=n,am(e,Ae,typeof i=="function"?i:ss)}function Db(e,t,n,i,s){if(Gu(e))throw Error(rt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};qt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Qy(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Qy(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=qt.T,r={};qt.T=r;try{var o=n(s,i),l=qt.S;l!==null&&l(r,o),av(e,t,o)}catch(c){lp(e,t,c)}finally{qt.T=a}}else try{a=n(s,i),av(e,t,a)}catch(c){lp(e,t,c)}}function av(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){rv(e,t,i)},function(i){return lp(e,t,i)}):rv(e,t,n)}function rv(e,t,n){t.status="fulfilled",t.value=n,jy(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Qy(e,n)))}function lp(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,jy(t),t=t.next;while(t!==i)}e.action=null}function jy(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $y(e,t){return t}function ov(e,t){if(ve){var n=Le.formState;if(n!==null){t:{var i=te;if(ve){if(Xe){e:{for(var s=Xe,a=Li;s.nodeType!==8;){if(!a){s=null;break e}if(s=_i(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Xe=_i(s.nextSibling),i=s.data==="F!";break t}}ba(i)}i=!1}i&&(t=n[0])}}return n=Un(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$y,lastRenderedState:t},n.queue=i,n=m_.bind(null,te,i),i.dispatch=n,i=op(!1),a=cm.bind(null,te,!1,i.queue),i=Un(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Db.bind(null,te,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function lv(e){var t=Qe();return t_(t,Ae,e)}function t_(e,t,n){if(t=am(e,t,$y)[0],e=Qc(ss)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Ol(t)}catch(r){throw r===Il?Hu:r}else i=t;t=Qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(te.flags|=2048,Br(9,ku(),Ub.bind(null,s,n),null)),[i,a,e]}function Ub(e,t){e.action=t}function cv(e){var t=Qe(),n=Ae;if(n!==null)return t_(t,n,e);Qe(),t=t.memoizedState,n=Qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Br(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=te.updateQueue,t===null&&(t=im(),te.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function ku(){return{destroy:void 0,resource:void 0}}function e_(){return Qe().memoizedState}function jc(e,t,n,i){var s=Un();i=i===void 0?null:i,te.flags|=e,s.memoizedState=Br(1|t,ku(),n,i)}function Pl(e,t,n,i){var s=Qe();i=i===void 0?null:i;var a=s.memoizedState.inst;Ae!==null&&i!==null&&jp(i,Ae.memoizedState.deps)?s.memoizedState=Br(t,a,n,i):(te.flags|=e,s.memoizedState=Br(1|t,a,n,i))}function uv(e,t){jc(8390656,8,e,t)}function n_(e,t){Pl(2048,8,e,t)}function i_(e,t){return Pl(4,2,e,t)}function s_(e,t){return Pl(4,4,e,t)}function a_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function r_(e,t,n){n=n!=null?n.concat([e]):null,Pl(4,4,a_.bind(null,t,e),n)}function rm(){}function o_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&jp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function l_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&jp(t,i[1]))return i[0];if(i=e(),Ta){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i}function om(e,t,n){return n===void 0||(Xs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=j_(),te.lanes|=e,qs|=e,n)}function c_(e,t,n,i){return Zn(n,t)?n:Pr.current!==null?(e=om(e,n,i),Zn(e,t)||(ln=!0),e):(Xs&42)===0?(ln=!0,e.memoizedState=n):(e=j_(),te.lanes|=e,qs|=e,t)}function u_(e,t,n,i,s){var a=ye.p;ye.p=a!==0&&8>a?a:8;var r=qt.T,o={};qt.T=o,cm(e,!1,t,n);try{var l=s(),c=qt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=wb(l,i);al(e,t,f,qn(e))}else al(e,t,i,qn(e))}catch(d){al(e,t,{then:function(){},status:"rejected",reason:d},qn())}finally{ye.p=a,qt.T=r}}function Lb(){}function cp(e,t,n,i){if(e.tag!==5)throw Error(rt(476));var s=h_(e).queue;u_(e,s,t,ga,n===null?Lb:function(){return f_(e),n(i)})}function h_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ga,baseState:ga,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:ga},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function f_(e){var t=h_(e).next.queue;al(e,t,{},qn())}function lm(){return vn(Ml)}function d_(){return Qe().memoizedState}function p_(){return Qe().memoizedState}function Nb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=qn();e=Bs(n);var i=zs(t,e,n);i!==null&&(Yn(i,t,n),nl(i,t,n)),t={cache:Zp()},e.payload=t;return}t=t.return}}function Ib(e,t,n){var i=qn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Gu(e)?g_(t,n):(n=Xp(e,t,n,i),n!==null&&(Yn(n,e,i),v_(n,t,i)))}function m_(e,t,n){var i=qn();al(e,t,n,i)}function al(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gu(e))g_(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Zn(o,r))return Fu(e,t,s,0),Le===null&&zu(),!1}catch{}finally{}if(n=Xp(e,t,s,i),n!==null)return Yn(n,e,i),v_(n,t,i),!0}return!1}function cm(e,t,n,i){if(i={lane:2,revertLane:vm(),action:i,hasEagerState:!1,eagerState:null,next:null},Gu(e)){if(t)throw Error(rt(479))}else t=Xp(e,n,i,2),t!==null&&Yn(t,e,2)}function Gu(e){var t=e.alternate;return e===te||t!==null&&t===te}function g_(e,t){Cr=mu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function v_(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,oy(e,n)}}var vu={readContext:vn,use:Vu,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe},y_={readContext:vn,use:Vu,useCallback:function(e,t){return Un().memoizedState=[e,t===void 0?null:t],e},useContext:vn,useEffect:uv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,jc(4194308,4,a_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return jc(4194308,4,e,t)},useInsertionEffect:function(e,t){jc(4,2,e,t)},useMemo:function(e,t){var n=Un();t=t===void 0?null:t;var i=e();if(Ta){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Un();if(n!==void 0){var s=n(t);if(Ta){Ls(!0);try{n(t)}finally{Ls(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Ib.bind(null,te,e),[i.memoizedState,e]},useRef:function(e){var t=Un();return e={current:e},t.memoizedState=e},useState:function(e){e=op(e);var t=e.queue,n=m_.bind(null,te,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:rm,useDeferredValue:function(e,t){var n=Un();return om(n,e,t)},useTransition:function(){var e=op(!1);return e=u_.bind(null,te,e.queue,!0,!1),Un().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=te,s=Un();if(ve){if(n===void 0)throw Error(rt(407));n=n()}else{if(n=t(),Le===null)throw Error(rt(349));(ue&124)!==0||Wy(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,uv(Yy.bind(null,i,a,e),[e]),i.flags|=2048,Br(9,ku(),qy.bind(null,i,a,n,t),null),n},useId:function(){var e=Un(),t=Le.identifierPrefix;if(ve){var n=ji,i=Qi;n=(i&~(1<<32-Wn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=gu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=Cb++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:lm,useFormState:ov,useActionState:ov,useOptimistic:function(e){var t=Un();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cm.bind(null,te,!0,n),n.dispatch=t,[e,t]},useMemoCache:sm,useCacheRefresh:function(){return Un().memoizedState=Nb.bind(null,te)}},__={readContext:vn,use:Vu,useCallback:o_,useContext:vn,useEffect:n_,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:s_,useMemo:l_,useReducer:Qc,useRef:e_,useState:function(){return Qc(ss)},useDebugValue:rm,useDeferredValue:function(e,t){var n=Qe();return c_(n,Ae.memoizedState,e,t)},useTransition:function(){var e=Qc(ss)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Ol(e),t]},useSyncExternalStore:Xy,useId:d_,useHostTransitionStatus:lm,useFormState:lv,useActionState:lv,useOptimistic:function(e,t){var n=Qe();return Jy(n,Ae,e,t)},useMemoCache:sm,useCacheRefresh:p_},Ob={readContext:vn,use:Vu,useCallback:o_,useContext:vn,useEffect:n_,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:s_,useMemo:l_,useReducer:_d,useRef:e_,useState:function(){return _d(ss)},useDebugValue:rm,useDeferredValue:function(e,t){var n=Qe();return Ae===null?om(n,e,t):c_(n,Ae.memoizedState,e,t)},useTransition:function(){var e=_d(ss)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Ol(e),t]},useSyncExternalStore:Xy,useId:d_,useHostTransitionStatus:lm,useFormState:cv,useActionState:cv,useOptimistic:function(e,t){var n=Qe();return Ae!==null?Jy(n,Ae,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:sm,useCacheRefresh:p_},Dr=null,vl=0;function Bc(e){var t=vl;return vl+=1,Dr===null&&(Dr=[]),Fy(Dr,e,t)}function ko(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zc(e,t){throw t.$$typeof===hS?Error(rt(525)):(e=Object.prototype.toString.call(t),Error(rt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hv(e){var t=e._init;return t(e._payload)}function x_(e){function t(u,v){if(e){var M=u.deletions;M===null?(u.deletions=[v],u.flags|=16):M.push(v)}}function n(u,v){if(!e)return null;for(;v!==null;)t(u,v),v=v.sibling;return null}function i(u){for(var v=new Map;u!==null;)u.key!==null?v.set(u.key,u):v.set(u.index,u),u=u.sibling;return v}function s(u,v){return u=es(u,v),u.index=0,u.sibling=null,u}function a(u,v,M){return u.index=M,e?(M=u.alternate,M!==null?(M=M.index,M<v?(u.flags|=67108866,v):M):(u.flags|=67108866,v)):(u.flags|=1048576,v)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,v,M,y){return v===null||v.tag!==6?(v=gd(M,u.mode,y),v.return=u,v):(v=s(v,M),v.return=u,v)}function l(u,v,M,y){var x=M.type;return x===fr?f(u,v,M.props.children,y,M.key):v!==null&&(v.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===As&&hv(x)===v.type)?(v=s(v,M.props),ko(v,M),v.return=u,v):(v=Kc(M.type,M.key,M.props,null,u.mode,y),ko(v,M),v.return=u,v)}function c(u,v,M,y){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=vd(M,u.mode,y),v.return=u,v):(v=s(v,M.children||[]),v.return=u,v)}function f(u,v,M,y,x){return v===null||v.tag!==7?(v=va(M,u.mode,y,x),v.return=u,v):(v=s(v,M),v.return=u,v)}function d(u,v,M){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=gd(""+v,u.mode,M),v.return=u,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Cc:return M=Kc(v.type,v.key,v.props,null,u.mode,M),ko(M,v),M.return=u,M;case Yo:return v=vd(v,u.mode,M),v.return=u,v;case As:var y=v._init;return v=y(v._payload),d(u,v,M)}if(Zo(v)||Fo(v))return v=va(v,u.mode,M,null),v.return=u,v;if(typeof v.then=="function")return d(u,Bc(v),M);if(v.$$typeof===Ji)return d(u,Oc(u,v),M);zc(u,v)}return null}function h(u,v,M,y){var x=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return x!==null?null:o(u,v,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Cc:return M.key===x?l(u,v,M,y):null;case Yo:return M.key===x?c(u,v,M,y):null;case As:return x=M._init,M=x(M._payload),h(u,v,M,y)}if(Zo(M)||Fo(M))return x!==null?null:f(u,v,M,y,null);if(typeof M.then=="function")return h(u,v,Bc(M),y);if(M.$$typeof===Ji)return h(u,v,Oc(u,M),y);zc(u,M)}return null}function p(u,v,M,y,x){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(M)||null,o(v,u,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Cc:return u=u.get(y.key===null?M:y.key)||null,l(v,u,y,x);case Yo:return u=u.get(y.key===null?M:y.key)||null,c(v,u,y,x);case As:var E=y._init;return y=E(y._payload),p(u,v,M,y,x)}if(Zo(y)||Fo(y))return u=u.get(M)||null,f(v,u,y,x,null);if(typeof y.then=="function")return p(u,v,M,Bc(y),x);if(y.$$typeof===Ji)return p(u,v,M,Oc(v,y),x);zc(v,y)}return null}function g(u,v,M,y){for(var x=null,E=null,w=v,D=v=0,T=null;w!==null&&D<M.length;D++){w.index>D?(T=w,w=null):T=w.sibling;var b=h(u,w,M[D],y);if(b===null){w===null&&(w=T);break}e&&w&&b.alternate===null&&t(u,w),v=a(b,v,D),E===null?x=b:E.sibling=b,E=b,w=T}if(D===M.length)return n(u,w),ve&&pa(u,D),x;if(w===null){for(;D<M.length;D++)w=d(u,M[D],y),w!==null&&(v=a(w,v,D),E===null?x=w:E.sibling=w,E=w);return ve&&pa(u,D),x}for(w=i(w);D<M.length;D++)T=p(w,u,D,M[D],y),T!==null&&(e&&T.alternate!==null&&w.delete(T.key===null?D:T.key),v=a(T,v,D),E===null?x=T:E.sibling=T,E=T);return e&&w.forEach(function(R){return t(u,R)}),ve&&pa(u,D),x}function S(u,v,M,y){if(M==null)throw Error(rt(151));for(var x=null,E=null,w=v,D=v=0,T=null,b=M.next();w!==null&&!b.done;D++,b=M.next()){w.index>D?(T=w,w=null):T=w.sibling;var R=h(u,w,b.value,y);if(R===null){w===null&&(w=T);break}e&&w&&R.alternate===null&&t(u,w),v=a(R,v,D),E===null?x=R:E.sibling=R,E=R,w=T}if(b.done)return n(u,w),ve&&pa(u,D),x;if(w===null){for(;!b.done;D++,b=M.next())b=d(u,b.value,y),b!==null&&(v=a(b,v,D),E===null?x=b:E.sibling=b,E=b);return ve&&pa(u,D),x}for(w=i(w);!b.done;D++,b=M.next())b=p(w,u,D,b.value,y),b!==null&&(e&&b.alternate!==null&&w.delete(b.key===null?D:b.key),v=a(b,v,D),E===null?x=b:E.sibling=b,E=b);return e&&w.forEach(function(N){return t(u,N)}),ve&&pa(u,D),x}function m(u,v,M,y){if(typeof M=="object"&&M!==null&&M.type===fr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Cc:t:{for(var x=M.key;v!==null;){if(v.key===x){if(x=M.type,x===fr){if(v.tag===7){n(u,v.sibling),y=s(v,M.props.children),y.return=u,u=y;break t}}else if(v.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===As&&hv(x)===v.type){n(u,v.sibling),y=s(v,M.props),ko(y,M),y.return=u,u=y;break t}n(u,v);break}else t(u,v);v=v.sibling}M.type===fr?(y=va(M.props.children,u.mode,y,M.key),y.return=u,u=y):(y=Kc(M.type,M.key,M.props,null,u.mode,y),ko(y,M),y.return=u,u=y)}return r(u);case Yo:t:{for(x=M.key;v!==null;){if(v.key===x)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){n(u,v.sibling),y=s(v,M.children||[]),y.return=u,u=y;break t}else{n(u,v);break}else t(u,v);v=v.sibling}y=vd(M,u.mode,y),y.return=u,u=y}return r(u);case As:return x=M._init,M=x(M._payload),m(u,v,M,y)}if(Zo(M))return g(u,v,M,y);if(Fo(M)){if(x=Fo(M),typeof x!="function")throw Error(rt(150));return M=x.call(M),S(u,v,M,y)}if(typeof M.then=="function")return m(u,v,Bc(M),y);if(M.$$typeof===Ji)return m(u,v,Oc(u,M),y);zc(u,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,v!==null&&v.tag===6?(n(u,v.sibling),y=s(v,M),y.return=u,u=y):(n(u,v),y=gd(M,u.mode,y),y.return=u,u=y),r(u)):n(u,v)}return function(u,v,M,y){try{vl=0;var x=m(u,v,M,y);return Dr=null,x}catch(w){if(w===Il||w===Hu)throw w;var E=Gn(29,w,null,u.mode);return E.lanes=y,E.return=u,E}finally{}}}var zr=x_(!0),M_=x_(!1),li=Bi(null),Pi=null;function Rs(e){var t=e.alternate;ze(en,en.current&1),ze(li,e),Pi===null&&(t===null||Pr.current!==null||t.memoizedState!==null)&&(Pi=e)}function S_(e){if(e.tag===22){if(ze(en,en.current),ze(li,e),Pi===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Pi=e)}}else Ds(e)}function Ds(){ze(en,en.current),ze(li,li.current)}function ts(e){cn(li),Pi===e&&(Pi=null),cn(en)}var en=Bi(0);function yu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||Ap(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function xd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var up={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qn(),i=Bs(n);i.tag=2,t!=null&&(i.callback=t),t=zs(e,i,n),t!==null&&(Yn(t,e,n),nl(t,e,n))}};function fv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!pl(n,i)||!pl(s,a):!0}function dv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&up.enqueueReplaceState(t,t.state,null)}function Aa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ne({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var _u=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function b_(e){_u(e)}function E_(e){console.error(e)}function T_(e){_u(e)}function xu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function pv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function hp(e,t,n){return n=Bs(n),n.tag=3,n.payload={element:null},n.callback=function(){xu(e,t)},n}function A_(e){return e=Bs(e),e.tag=3,e}function w_(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){pv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){pv(t,n,i),typeof s!="function"&&(Fs===null?Fs=new Set([this]):Fs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Pb(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ll(t,n,s,!0),n=li.current,n!==null){switch(n.tag){case 13:return Pi===null?_p():n.alternate===null&&We===0&&(We=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ip?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ud(e,i,s)),!1;case 22:return n.flags|=65536,i===ip?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ud(e,i,s)),!1}throw Error(rt(435,n.tag))}return Ud(e,i,s),_p(),!1}if(ve)return t=li.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==jd&&(e=Error(rt(422),{cause:i}),ml(ri(e,n)))):(i!==jd&&(t=Error(rt(423),{cause:i}),ml(ri(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ri(i,n),s=hp(e.stateNode,i,s),yd(e,s),We!==4&&(We=2)),!1;var a=Error(rt(520),{cause:i});if(a=ri(a,n),ll===null?ll=[a]:ll.push(a),We!==4&&(We=2),t===null)return!0;i=ri(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=hp(n.stateNode,i,e),yd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Fs===null||!Fs.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=A_(s),w_(s,e,n,i),yd(n,s),!1}n=n.return}while(n!==null);return!1}var C_=Error(rt(461)),ln=!1;function fn(e,t,n,i){t.child=e===null?M_(t,null,n,i):zr(t,e.child,n,i)}function mv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ea(t),i=$p(e,t,n,r,a,s),o=tm(),e!==null&&!ln?(em(e,t,s),as(e,t,s)):(ve&&o&&qp(t),t.flags|=1,fn(e,t,i,s),t.child)}function gv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Wp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,R_(e,t,a,i,s)):(e=Kc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!um(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:pl,n(r,i)&&e.ref===t.ref)return as(e,t,s)}return t.flags|=1,e=es(a,i),e.ref=t.ref,e.return=t,t.child=e}function R_(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(pl(a,i)&&e.ref===t.ref)if(ln=!1,t.pendingProps=i=a,um(e,s))(e.flags&131072)!==0&&(ln=!0);else return t.lanes=e.lanes,as(e,t,s)}return fp(e,t,n,i,s)}function D_(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return vv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Jc(t,a!==null?a.cachePool:null),a!==null?sv(t,a):rp(),S_(t);else return t.lanes=t.childLanes=536870912,vv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(Jc(t,a.cachePool),sv(t,a),Ds(t),t.memoizedState=null):(e!==null&&Jc(t,null),rp(),Ds(t));return fn(e,t,s,n),t.child}function vv(e,t,n,i){var s=Kp();return s=s===null?null:{parent:tn._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Jc(t,null),rp(),S_(t),e!==null&&Ll(e,t,i,!0),null}function $c(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(rt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function fp(e,t,n,i,s){return Ea(t),n=$p(e,t,n,i,void 0,s),i=tm(),e!==null&&!ln?(em(e,t,s),as(e,t,s)):(ve&&i&&qp(t),t.flags|=1,fn(e,t,n,s),t.child)}function yv(e,t,n,i,s,a){return Ea(t),t.updateQueue=null,n=Gy(t,i,n,s),ky(e),i=tm(),e!==null&&!ln?(em(e,t,a),as(e,t,a)):(ve&&i&&qp(t),t.flags|=1,fn(e,t,n,a),t.child)}function _v(e,t,n,i,s){if(Ea(t),t.stateNode===null){var a=xr,r=n.contextType;typeof r=="object"&&r!==null&&(a=vn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=up,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Jp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?vn(r):xr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(xd(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&up.enqueueReplaceState(a,a.state,null),sl(t,i,a,s),il(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Aa(n,o);a.props=l;var c=a.context,f=n.contextType;r=xr,typeof f=="object"&&f!==null&&(r=vn(f));var d=n.getDerivedStateFromProps;f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&dv(t,a,i,r),ws=!1;var h=t.memoizedState;a.state=h,sl(t,i,a,s),il(),c=t.memoizedState,o||h!==c||ws?(typeof d=="function"&&(xd(t,n,d,i),c=t.memoizedState),(l=ws||fv(t,n,l,i,h,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,sp(e,t),r=t.memoizedProps,f=Aa(n,r),a.props=f,d=t.pendingProps,h=a.context,c=n.contextType,l=xr,typeof c=="object"&&c!==null&&(l=vn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||h!==l)&&dv(t,a,i,l),ws=!1,h=t.memoizedState,a.state=h,sl(t,i,a,s),il();var p=t.memoizedState;r!==d||h!==p||ws||e!==null&&e.dependencies!==null&&du(e.dependencies)?(typeof o=="function"&&(xd(t,n,o,i),p=t.memoizedState),(f=ws||fv(t,n,f,i,h,p,l)||e!==null&&e.dependencies!==null&&du(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,$c(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=zr(t,e.child,null,s),t.child=zr(t,null,n,s)):fn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=as(e,t,s),e}function xv(e,t,n,i){return Ul(),t.flags|=256,fn(e,t,n,i),t.child}var Md={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sd(e){return{baseLanes:e,cachePool:By()}}function bd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function U_(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(en.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(s?Rs(t):Ds(t),ve){var o=Xe,l;if(l=o){t:{for(l=o,o=Li;l.nodeType!==8;){if(!o){o=null;break t}if(l=_i(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:ya!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},l=Gn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,An=t,Xe=null,l=!0):l=!1}l||ba(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Ap(o)?t.lanes=32:t.lanes=536870912,null;ts(t)}return o=i.children,i=i.fallback,s?(Ds(t),s=t.mode,o=Mu({mode:"hidden",children:o},s),i=va(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=Sd(n),s.childLanes=bd(e,r,n),t.memoizedState=Md,i):(Rs(t),dp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Rs(t),t.flags&=-257,t=Ed(e,t,n)):t.memoizedState!==null?(Ds(t),t.child=e.child,t.flags|=128,t=null):(Ds(t),s=i.fallback,o=t.mode,i=Mu({mode:"visible",children:i.children},o),s=va(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,zr(t,e.child,null,n),i=t.child,i.memoizedState=Sd(n),i.childLanes=bd(e,r,n),t.memoizedState=Md,t=s);else if(Rs(t),Ap(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(rt(419)),i.stack="",i.digest=r,ml({value:i,source:null,stack:null}),t=Ed(e,t,n)}else if(ln||Ll(e,t,n,!1),r=(n&e.childLanes)!==0,ln||r){if(r=Le,r!==null&&(i=n&-n,i=(i&42)!==0?1:Ip(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Wr(e,i),Yn(r,e,i),C_;o.data==="$?"||_p(),t=Ed(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Xe=_i(o.nextSibling),An=t,ve=!0,_a=null,Li=!1,e!==null&&(ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,Qi=e.id,ji=e.overflow,ya=t),t=dp(t,i.children),t.flags|=4096);return t}return s?(Ds(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=es(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=es(c,s):(s=va(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=Sd(n):(l=o.cachePool,l!==null?(c=tn._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=By(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=bd(e,r,n),t.memoizedState=Md,i):(Rs(t),n=e.child,e=n.sibling,n=es(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function dp(e,t){return t=Mu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Mu(e,t){return e=Gn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Ed(e,t,n){return zr(t,e.child,null,n),e=dp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Mv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),tp(e.return,t,n)}function Td(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function L_(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(fn(e,t,i.children,n),i=en.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mv(e,n,t);else if(e.tag===19)Mv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(ze(en,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&yu(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Td(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&yu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Td(t,!0,n,null,a);break;case"together":Td(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function as(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ll(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(rt(153));if(t.child!==null){for(e=t.child,n=es(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=es(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function um(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&du(e)))}function Bb(e,t,n){switch(t.tag){case 3:au(t,t.stateNode.containerInfo),Cs(t,tn,e.memoizedState.cache),Ul();break;case 27:case 5:kd(t);break;case 4:au(t,t.stateNode.containerInfo);break;case 10:Cs(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Rs(t),t.flags|=128,null):(n&t.child.childLanes)!==0?U_(e,t,n):(Rs(t),e=as(e,t,n),e!==null?e.sibling:null);Rs(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Ll(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return L_(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),ze(en,en.current),i)break;return null;case 22:case 23:return t.lanes=0,D_(e,t,n);case 24:Cs(t,tn,e.memoizedState.cache)}return as(e,t,n)}function N_(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ln=!0;else{if(!um(e,n)&&(t.flags&128)===0)return ln=!1,Bb(e,t,n);ln=(e.flags&131072)!==0}else ln=!1,ve&&(t.flags&1048576)!==0&&Oy(t,fu,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Wp(i)?(e=Aa(i,e),t.tag=1,t=_v(null,t,i,e,n)):(t.tag=0,t=fp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Up){t.tag=11,t=mv(null,t,i,e,n);break t}else if(s===Lp){t.tag=14,t=gv(null,t,i,e,n);break t}}throw t=Hd(i)||i,Error(rt(306,t,""))}}return t;case 0:return fp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Aa(i,t.pendingProps),_v(e,t,i,s,n);case 3:t:{if(au(t,t.stateNode.containerInfo),e===null)throw Error(rt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,sp(e,t),sl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Cs(t,tn,i),i!==a.cache&&ep(t,[tn],n,!0),il(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=xv(e,t,i,n);break t}else if(i!==s){s=ri(Error(rt(424)),t),ml(s),t=xv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=_i(e.firstChild),An=t,ve=!0,_a=null,Li=!0,n=M_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ul(),i===s){t=as(e,t,n);break t}fn(e,t,i,n)}t=t.child}return t;case 26:return $c(e,t),e===null?(n=Hv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ve||(n=t.type,e=t.pendingProps,i=Cu(Ps.current).createElement(n),i[gn]=t,i[In]=e,pn(i,n,e),on(i),t.stateNode=i):t.memoizedState=Hv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return kd(t),e===null&&ve&&(i=t.stateNode=_x(t.type,t.pendingProps,Ps.current),An=t,Li=!0,s=Xe,Zs(t.type)?(wp=s,Xe=_i(i.firstChild)):Xe=s),fn(e,t,t.pendingProps.children,n),$c(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((s=i=Xe)&&(i=cE(i,t.type,t.pendingProps,Li),i!==null?(t.stateNode=i,An=t,Xe=_i(i.firstChild),Li=!1,s=!0):s=!1),s||ba(t)),kd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Ep(s,a)?i=null:r!==null&&Ep(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=$p(e,t,Rb,null,null,n),Ml._currentValue=s),$c(e,t),fn(e,t,i,n),t.child;case 6:return e===null&&ve&&((e=n=Xe)&&(n=uE(n,t.pendingProps,Li),n!==null?(t.stateNode=n,An=t,Xe=null,e=!0):e=!1),e||ba(t)),null;case 13:return U_(e,t,n);case 4:return au(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=zr(t,null,i,n):fn(e,t,i,n),t.child;case 11:return mv(e,t,t.type,t.pendingProps,n);case 7:return fn(e,t,t.pendingProps,n),t.child;case 8:return fn(e,t,t.pendingProps.children,n),t.child;case 12:return fn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Cs(t,t.type,i.value),fn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ea(t),s=vn(s),i=i(s),t.flags|=1,fn(e,t,i,n),t.child;case 14:return gv(e,t,t.type,t.pendingProps,n);case 15:return R_(e,t,t.type,t.pendingProps,n);case 19:return L_(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=Mu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=es(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return D_(e,t,n);case 24:return Ea(t),i=vn(tn),e===null?(s=Kp(),s===null&&(s=Le,a=Zp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Jp(t),Cs(t,tn,s)):((e.lanes&n)!==0&&(sp(e,t),sl(t,null,null,n),il()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Cs(t,tn,i)):(i=a.cache,Cs(t,tn,i),i!==s.cache&&ep(t,[tn],n,!0))),fn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(rt(156,t.tag))}function Yi(e){e.flags|=4}function Sv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Sx(t)){if(t=li.current,t!==null&&((ue&4194048)===ue?Pi!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Pi))throw el=ip,zy;e.flags|=8192}}function Fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ay():536870912,e.lanes|=t,Fr|=t)}function Go(e,t){if(!ve)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function zb(e,t,n){var i=t.pendingProps;switch(Yp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Ve(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ns(tn),Lr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Vo(t)?Yi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,jg())),Ve(t),null;case 26:return n=t.memoizedState,e===null?(Yi(t),n!==null?(Ve(t),Sv(t,n)):(Ve(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Yi(t),Ve(t),Sv(t,n)):(Ve(t),t.flags&=-16777217):(e.memoizedProps!==i&&Yi(t),Ve(t),t.flags&=-16777217),null;case 27:ru(t),n=Ps.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return Ve(t),null}e=Ii.current,Vo(t)?Jg(t,e):(e=_x(s,i,n),t.stateNode=e,Yi(t))}return Ve(t),null;case 5:if(ru(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return Ve(t),null}if(e=Ii.current,Vo(t))Jg(t,e);else{switch(s=Cu(Ps.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[gn]=t,e[In]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(pn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Yi(t)}}return Ve(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(rt(166));if(e=Ps.current,Vo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=An,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[gn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||gx(e.nodeValue,n)),e||ba(t)}else e=Cu(e).createTextNode(i),e[gn]=t,t.stateNode=e}return Ve(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Vo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(rt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(rt(317));s[gn]=t}else Ul(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),s=!1}else s=jg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ts(t),t):(ts(t),null)}if(ts(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Fc(t,t.updateQueue),Ve(t),null;case 4:return Lr(),e===null&&ym(t.stateNode.containerInfo),Ve(t),null;case 10:return ns(t.type),Ve(t),null;case 19:if(cn(en),s=t.memoizedState,s===null)return Ve(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Go(s,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=yu(e),a!==null){for(t.flags|=128,Go(s,!1),e=a.updateQueue,t.updateQueue=e,Fc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Iy(n,e),n=n.sibling;return ze(en,en.current&1|2),t.child}e=e.sibling}s.tail!==null&&Oi()>bu&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304)}else{if(!i)if(e=yu(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Fc(t,e),Go(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ve)return Ve(t),null}else 2*Oi()-s.renderingStartTime>bu&&n!==536870912&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Oi(),t.sibling=null,e=en.current,ze(en,i?e&1|2:e&1),t):(Ve(t),null);case 22:case 23:return ts(t),Qp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),n=t.updateQueue,n!==null&&Fc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&cn(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ns(tn),Ve(t),null;case 25:return null;case 30:return null}throw Error(rt(156,t.tag))}function Fb(e,t){switch(Yp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ns(tn),Lr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ru(t),null;case 13:if(ts(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(rt(340));Ul()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return cn(en),null;case 4:return Lr(),null;case 10:return ns(t.type),null;case 22:case 23:return ts(t),Qp(),e!==null&&cn(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ns(tn),null;case 25:return null;default:return null}}function I_(e,t){switch(Yp(t),t.tag){case 3:ns(tn),Lr();break;case 26:case 27:case 5:ru(t);break;case 4:Lr();break;case 13:ts(t);break;case 19:cn(en);break;case 10:ns(t.type);break;case 22:case 23:ts(t),Qp(),e!==null&&cn(xa);break;case 24:ns(tn)}}function Bl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ue(t,t.return,o)}}function Ws(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){Ue(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Ue(t,t.return,f)}}function O_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Vy(t,n)}catch(i){Ue(e,e.return,i)}}}function P_(e,t,n){n.props=Aa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ue(e,t,i)}}function rl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Ue(e,t,s)}}function Ni(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Ue(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Ue(e,t,s)}else n.current=null}function B_(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ue(e,e.return,s)}}function Ad(e,t,n){try{var i=e.stateNode;sE(i,e.type,n,t),i[In]=t}catch(s){Ue(e,e.return,s)}}function z_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zs(e.type)||e.tag===4}function wd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||z_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Yu));else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(pp(e,t,n),e=e.sibling;e!==null;)pp(e,t,n),e=e.sibling}function Su(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Su(e,t,n),e=e.sibling;e!==null;)Su(e,t,n),e=e.sibling}function F_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);pn(t,i,n),t[gn]=e,t[In]=n}catch(a){Ue(e,e.return,a)}}var Ki=!1,Ye=!1,Cd=!1,bv=typeof WeakSet=="function"?WeakSet:Set,rn=null;function Hb(e,t){if(e=e.containerInfo,Sp=Lu,e=Ay(e),kp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=e,h=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===e)break e;if(h===n&&++c===s&&(o=r),h===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(bp={focusedElem:e,selectionRange:n},Lu=!1,rn=t;rn!==null;)if(t=rn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,rn=e;else for(;rn!==null;){switch(t=rn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var g=Aa(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(g,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(S){Ue(n,n.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Tp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(rt(163))}if(e=t.sibling,e!==null){e.return=t.return,rn=e;break}rn=t.return}}function H_(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Es(e,n),i&4&&Bl(5,n);break;case 1:if(Es(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Ue(n,n.return,r)}else{var s=Aa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ue(n,n.return,r)}}i&64&&O_(n),i&512&&rl(n,n.return);break;case 3:if(Es(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Vy(e,t)}catch(r){Ue(n,n.return,r)}}break;case 27:t===null&&i&4&&F_(n);case 26:case 5:Es(e,n),t===null&&i&4&&B_(n),i&512&&rl(n,n.return);break;case 12:Es(e,n);break;case 13:Es(e,n),i&4&&G_(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Kb.bind(null,n),hE(e,n))));break;case 22:if(i=n.memoizedState!==null||Ki,!i){t=t!==null&&t.memoizedState!==null||Ye,s=Ki;var a=Ye;Ki=i,(Ye=t)&&!a?Ts(e,n,(n.subtreeFlags&8772)!==0):Es(e,n),Ki=s,Ye=a}break;case 30:break;default:Es(e,n)}}function V_(e){var t=e.alternate;t!==null&&(e.alternate=null,V_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,Ln=!1;function Zi(e,t,n){for(n=n.child;n!==null;)k_(e,t,n),n=n.sibling}function k_(e,t,n){if(Xn&&typeof Xn.onCommitFiberUnmount=="function")try{Xn.onCommitFiberUnmount(Al,n)}catch{}switch(n.tag){case 26:Ye||Ni(n,t),Zi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ye||Ni(n,t);var i=Be,s=Ln;Zs(n.type)&&(Be=n.stateNode,Ln=!1),Zi(e,t,n),ul(n.stateNode),Be=i,Ln=s;break;case 5:Ye||Ni(n,t);case 6:if(i=Be,s=Ln,Be=null,Zi(e,t,n),Be=i,Ln=s,Be!==null)if(Ln)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(n.stateNode)}catch(a){Ue(n,t,a)}else try{Be.removeChild(n.stateNode)}catch(a){Ue(n,t,a)}break;case 18:Be!==null&&(Ln?(e=Be,Bv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),El(e)):Bv(Be,n.stateNode));break;case 4:i=Be,s=Ln,Be=n.stateNode.containerInfo,Ln=!0,Zi(e,t,n),Be=i,Ln=s;break;case 0:case 11:case 14:case 15:Ye||Ws(2,n,t),Ye||Ws(4,n,t),Zi(e,t,n);break;case 1:Ye||(Ni(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&P_(n,t,i)),Zi(e,t,n);break;case 21:Zi(e,t,n);break;case 22:Ye=(i=Ye)||n.memoizedState!==null,Zi(e,t,n),Ye=i;break;default:Zi(e,t,n)}}function G_(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{El(e)}catch(n){Ue(t,t.return,n)}}function Vb(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new bv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new bv),t;default:throw Error(rt(435,e.tag))}}function Rd(e,t){var n=Vb(e);t.forEach(function(i){var s=Jb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Hn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Zs(o.type)){Be=o.stateNode,Ln=!1;break t}break;case 5:Be=o.stateNode,Ln=!1;break t;case 3:case 4:Be=o.stateNode.containerInfo,Ln=!0;break t}o=o.return}if(Be===null)throw Error(rt(160));k_(a,r,s),Be=null,Ln=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)X_(t,e),t=t.sibling}var yi=null;function X_(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Hn(t,e),Vn(e),i&4&&(Ws(3,e,e.return),Bl(3,e),Ws(5,e,e.return));break;case 1:Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),i&64&&Ki&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=yi;if(Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Rl]||a[gn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),pn(a,i,n),a[gn]=e,on(a),i=a;break t;case"link":var r=kv("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=kv("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;default:throw Error(rt(468,i))}a[gn]=e,on(a),i=a}e.stateNode=i}else Gv(s,e.type,e.stateNode);else e.stateNode=Vv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Gv(s,e.type,e.stateNode):Vv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ad(e,e.memoizedProps,n.memoizedProps)}break;case 27:Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),n!==null&&i&4&&Ad(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Hn(t,e),Vn(e),i&512&&(Ye||n===null||Ni(n,n.return)),e.flags&32){s=e.stateNode;try{Ir(s,"")}catch(p){Ue(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Ad(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Cd=!0);break;case 6:if(Hn(t,e),Vn(e),i&4){if(e.stateNode===null)throw Error(rt(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Ue(e,e.return,p)}}break;case 3:if(nu=null,s=yi,yi=Ru(t.containerInfo),Hn(t,e),yi=s,Vn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{El(t.containerInfo)}catch(p){Ue(e,e.return,p)}Cd&&(Cd=!1,W_(e));break;case 4:i=yi,yi=Ru(e.stateNode.containerInfo),Hn(t,e),Vn(e),yi=i;break;case 12:Hn(t,e),Vn(e);break;case 13:Hn(t,e),Vn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(mm=Oi()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Rd(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ki,f=Ye;if(Ki=c||s,Ye=f||l,Hn(t,e),Ye=f,Ki=c,Vn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Ki||Ye||ma(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,h=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(p){Ue(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Ue(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Rd(e,n))));break;case 19:Hn(t,e),Vn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Rd(e,i)));break;case 30:break;case 21:break;default:Hn(t,e),Vn(e)}}function Vn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(z_(i)){n=i;break}i=i.return}if(n==null)throw Error(rt(160));switch(n.tag){case 27:var s=n.stateNode,a=wd(e);Su(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Ir(r,""),n.flags&=-33);var o=wd(e);Su(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=wd(e);pp(e,c,l);break;default:throw Error(rt(161))}}catch(f){Ue(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function W_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;W_(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Es(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)H_(e,t.alternate,t),t=t.sibling}function ma(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ws(4,t,t.return),ma(t);break;case 1:Ni(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&P_(t,t.return,n),ma(t);break;case 27:ul(t.stateNode);case 26:case 5:Ni(t,t.return),ma(t);break;case 22:t.memoizedState===null&&ma(t);break;case 30:ma(t);break;default:ma(t)}e=e.sibling}}function Ts(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ts(s,a,n),Bl(4,a);break;case 1:if(Ts(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Ue(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)Hy(l[s],o)}catch(c){Ue(i,i.return,c)}}n&&r&64&&O_(a),rl(a,a.return);break;case 27:F_(a);case 26:case 5:Ts(s,a,n),n&&i===null&&r&4&&B_(a),rl(a,a.return);break;case 12:Ts(s,a,n);break;case 13:Ts(s,a,n),n&&r&4&&G_(s,a);break;case 22:a.memoizedState===null&&Ts(s,a,n),rl(a,a.return);break;case 30:break;default:Ts(s,a,n)}t=t.sibling}}function hm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Nl(n))}function fm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e))}function Ui(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)q_(e,t,n,i),t=t.sibling}function q_(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Ui(e,t,n,i),s&2048&&Bl(9,t);break;case 1:Ui(e,t,n,i);break;case 3:Ui(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Nl(e)));break;case 12:if(s&2048){Ui(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Ue(t,t.return,l)}}else Ui(e,t,n,i);break;case 13:Ui(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Ui(e,t,n,i):ol(e,t):a._visibility&2?Ui(e,t,n,i):(a._visibility|=2,ur(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&hm(r,t);break;case 24:Ui(e,t,n,i),s&2048&&fm(t.alternate,t);break;default:Ui(e,t,n,i)}}function ur(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ur(a,r,o,l,s),Bl(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?ur(a,r,o,l,s):ol(a,r):(f._visibility|=2,ur(a,r,o,l,s)),s&&c&2048&&hm(r.alternate,r);break;case 24:ur(a,r,o,l,s),s&&c&2048&&fm(r.alternate,r);break;default:ur(a,r,o,l,s)}t=t.sibling}}function ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ol(n,i),s&2048&&hm(i.alternate,i);break;case 24:ol(n,i),s&2048&&fm(i.alternate,i);break;default:ol(n,i)}t=t.sibling}}var Jo=8192;function or(e){if(e.subtreeFlags&Jo)for(e=e.child;e!==null;)Y_(e),e=e.sibling}function Y_(e){switch(e.tag){case 26:or(e),e.flags&Jo&&e.memoizedState!==null&&EE(yi,e.memoizedState,e.memoizedProps);break;case 5:or(e);break;case 3:case 4:var t=yi;yi=Ru(e.stateNode.containerInfo),or(e),yi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Jo,Jo=16777216,or(e),Jo=t):or(e));break;default:or(e)}}function Z_(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,J_(i,e)}Z_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)K_(e),e=e.sibling}function K_(e){switch(e.tag){case 0:case 11:case 15:Xo(e),e.flags&2048&&Ws(9,e,e.return);break;case 3:Xo(e);break;case 12:Xo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,tu(e)):Xo(e);break;default:Xo(e)}}function tu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,J_(i,e)}Z_(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ws(8,t,t.return),tu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,tu(t));break;default:tu(t)}e=e.sibling}}function J_(e,t){for(;rn!==null;){var n=rn;switch(n.tag){case 0:case 11:case 15:Ws(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Nl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,rn=i;else t:for(n=e;rn!==null;){i=rn;var s=i.sibling,a=i.return;if(V_(i),i===n){rn=null;break t}if(s!==null){s.return=a,rn=s;break t}rn=a}}}var kb={getCacheForType:function(e){var t=vn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Gb=typeof WeakMap=="function"?WeakMap:Map,Se=0,Le=null,se=null,ue=0,Me=0,kn=null,Is=!1,qr=!1,dm=!1,rs=0,We=0,qs=0,Ma=0,pm=0,oi=0,Fr=0,ll=null,Nn=null,mp=!1,mm=0,bu=1/0,Eu=null,Fs=null,dn=0,Hs=null,Hr=null,Ur=0,gp=0,vp=null,Q_=null,cl=0,yp=null;function qn(){if((Se&2)!==0&&ue!==0)return ue&-ue;if(qt.T!==null){var e=Or;return e!==0?e:vm()}return ly()}function j_(){oi===0&&(oi=(ue&536870912)===0||ve?sy():536870912);var e=li.current;return e!==null&&(e.flags|=32),oi}function Yn(e,t,n){(e===Le&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),Os(e,ue,oi,!1)),Cl(e,n),((Se&2)===0||e!==Le)&&(e===Le&&((Se&2)===0&&(Ma|=n),We===4&&Os(e,ue,oi,!1)),zi(e))}function $_(e,t,n){if((Se&6)!==0)throw Error(rt(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||wl(e,t),s=i?qb(e,t):Dd(e,t,!0),a=i;do{if(s===0){qr&&!i&&Os(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Xb(n)){s=Dd(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=ll;var l=o.current.memoizedState.isDehydrated;if(l&&(Vr(o,r).flags|=256),r=Dd(o,r,!1),r!==2){if(dm&&!l){o.errorRecoveryDisabledLanes|=a,Ma|=a,s=4;break t}a=Nn,Nn=s,a!==null&&(Nn===null?Nn=a:Nn.push.apply(Nn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Vr(e,0),Os(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(rt(345));case 4:if((t&4194048)!==t)break;case 6:Os(i,t,oi,!Is);break t;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(rt(329))}if((t&62914560)===t&&(s=mm+300-Oi(),10<s)){if(Os(i,t,oi,!Is),Iu(i,0,!0)!==0)break t;i.timeoutHandle=yx(Ev.bind(null,i,n,Nn,Eu,mp,t,oi,Ma,Fr,Is,a,2,-0,0),s);break t}Ev(i,n,Nn,Eu,mp,t,oi,Ma,Fr,Is,a,0,-0,0)}}break}while(!0);zi(e)}function Ev(e,t,n,i,s,a,r,o,l,c,f,d,h,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(xl={stylesheets:null,count:0,unsuspend:bE},Y_(t),d=TE(),d!==null)){e.cancelPendingCommit=d(Av.bind(null,e,t,a,n,i,s,r,o,l,f,1,h,p)),Os(e,a,r,!c);return}Av(e,t,a,n,i,s,r,o,l)}function Xb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Zn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Os(e,t,n,i){t&=~pm,t&=~Ma,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Wn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&ry(e,n,t)}function Xu(){return(Se&6)===0?(zl(0,!1),!1):!0}function gm(){if(se!==null){if(Me===0)var e=se.return;else e=se,$i=Da=null,nm(e),Dr=null,vl=0,e=se;for(;e!==null;)I_(e.alternate,e),e=e.return;se=null}}function Vr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,rE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),gm(),Le=e,se=n=es(e.current,null),ue=t,Me=0,kn=null,Is=!1,qr=wl(e,t),dm=!1,Fr=oi=pm=Ma=qs=We=0,Nn=ll=null,mp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Wn(i),a=1<<s;t|=e[s],i&=~a}return rs=t,zu(),n}function tx(e,t){te=null,qt.H=vu,t===Il||t===Hu?(t=nv(),Me=3):t===zy?(t=nv(),Me=4):Me=t===C_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,kn=t,se===null&&(We=1,xu(e,ri(t,e.current)))}function ex(){var e=qt.H;return qt.H=vu,e===null?vu:e}function nx(){var e=qt.A;return qt.A=kb,e}function _p(){We=4,Is||(ue&4194048)!==ue&&li.current!==null||(qr=!0),(qs&134217727)===0&&(Ma&134217727)===0||Le===null||Os(Le,ue,oi,!1)}function Dd(e,t,n){var i=Se;Se|=2;var s=ex(),a=nx();(Le!==e||ue!==t)&&(Eu=null,Vr(e,t)),t=!1;var r=We;t:do try{if(Me!==0&&se!==null){var o=se,l=kn;switch(Me){case 8:gm(),r=6;break t;case 3:case 2:case 9:case 6:li.current===null&&(t=!0);var c=Me;if(Me=0,kn=null,br(e,o,l,c),n&&qr){r=0;break t}break;default:c=Me,Me=0,kn=null,br(e,o,l,c)}}Wb(),r=We;break}catch(f){tx(e,f)}while(!0);return t&&e.shellSuspendCounter++,$i=Da=null,Se=i,qt.H=s,qt.A=a,se===null&&(Le=null,ue=0,zu()),r}function Wb(){for(;se!==null;)ix(se)}function qb(e,t){var n=Se;Se|=2;var i=ex(),s=nx();Le!==e||ue!==t?(Eu=null,bu=Oi()+500,Vr(e,t)):qr=wl(e,t);t:do try{if(Me!==0&&se!==null){t=se;var a=kn;e:switch(Me){case 1:Me=0,kn=null,br(e,t,a,1);break;case 2:case 9:if(ev(a)){Me=0,kn=null,Tv(t);break}t=function(){Me!==2&&Me!==9||Le!==e||(Me=7),zi(e)},a.then(t,t);break t;case 3:Me=7;break t;case 4:Me=5;break t;case 7:ev(a)?(Me=0,kn=null,Tv(t)):(Me=0,kn=null,br(e,t,a,7));break;case 5:var r=null;switch(se.tag){case 26:r=se.memoizedState;case 5:case 27:var o=se;if(!r||Sx(r)){Me=0,kn=null;var l=o.sibling;if(l!==null)se=l;else{var c=o.return;c!==null?(se=c,Wu(c)):se=null}break e}}Me=0,kn=null,br(e,t,a,5);break;case 6:Me=0,kn=null,br(e,t,a,6);break;case 8:gm(),We=6;break t;default:throw Error(rt(462))}}Yb();break}catch(f){tx(e,f)}while(!0);return $i=Da=null,qt.H=i,qt.A=s,Se=n,se!==null?0:(Le=null,ue=0,zu(),We)}function Yb(){for(;se!==null&&!mS();)ix(se)}function ix(e){var t=N_(e.alternate,e,rs);e.memoizedProps=e.pendingProps,t===null?Wu(e):se=t}function Tv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yv(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=yv(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:nm(t);default:I_(n,t),t=se=Iy(t,rs),t=N_(n,t,rs)}e.memoizedProps=e.pendingProps,t===null?Wu(e):se=t}function br(e,t,n,i){$i=Da=null,nm(t),Dr=null,vl=0;var s=t.return;try{if(Pb(e,s,t,n,ue)){We=1,xu(e,ri(n,e.current)),se=null;return}}catch(a){if(s!==null)throw se=s,a;We=1,xu(e,ri(n,e.current)),se=null;return}t.flags&32768?(ve||i===1?e=!0:qr||(ue&536870912)!==0?e=!1:(Is=e=!0,(i===2||i===9||i===3||i===6)&&(i=li.current,i!==null&&i.tag===13&&(i.flags|=16384))),sx(t,e)):Wu(t)}function Wu(e){var t=e;do{if((t.flags&32768)!==0){sx(t,Is);return}e=t.return;var n=zb(t.alternate,t,rs);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);We===0&&(We=5)}function sx(e,t){do{var n=Fb(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);We=6,se=null}function Av(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do qu();while(dn!==0);if((Se&6)!==0)throw Error(rt(327));if(t!==null){if(t===e.current)throw Error(rt(177));if(a=t.lanes|t.childLanes,a|=Gp,TS(e,n,a,r,o,l),e===Le&&(se=Le=null,ue=0),Hr=t,Hs=e,Ur=n,gp=a,vp=s,Q_=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Qb(ou,function(){return cx(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=qt.T,qt.T=null,s=ye.p,ye.p=2,r=Se,Se|=4;try{Hb(e,t,n)}finally{Se=r,ye.p=s,qt.T=i}}dn=1,ax(),rx(),ox()}}function ax(){if(dn===1){dn=0;var e=Hs,t=Hr,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=qt.T,qt.T=null;var i=ye.p;ye.p=2;var s=Se;Se|=4;try{X_(t,e);var a=bp,r=Ay(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ty(o.ownerDocument.documentElement,o)){if(l!==null&&kp(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),g=o.textContent.length,S=Math.min(l.start,g),m=l.end===void 0?S:Math.min(l.end,g);!p.extend&&S>m&&(r=m,m=S,S=r);var u=Yg(o,S),v=Yg(o,m);if(u&&v&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var M=d.createRange();M.setStart(u.node,u.offset),p.removeAllRanges(),S>m?(p.addRange(M),p.extend(v.node,v.offset)):(M.setEnd(v.node,v.offset),p.addRange(M))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Lu=!!Sp,bp=Sp=null}finally{Se=s,ye.p=i,qt.T=n}}e.current=t,dn=2}}function rx(){if(dn===2){dn=0;var e=Hs,t=Hr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=qt.T,qt.T=null;var i=ye.p;ye.p=2;var s=Se;Se|=4;try{H_(e,t.alternate,t)}finally{Se=s,ye.p=i,qt.T=n}}dn=3}}function ox(){if(dn===4||dn===3){dn=0,gS();var e=Hs,t=Hr,n=Ur,i=Q_;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dn=5:(dn=0,Hr=Hs=null,lx(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Fs=null),Op(n),t=t.stateNode,Xn&&typeof Xn.onCommitFiberRoot=="function")try{Xn.onCommitFiberRoot(Al,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=qt.T,s=ye.p,ye.p=2,qt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{qt.T=t,ye.p=s}}(Ur&3)!==0&&qu(),zi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===yp?cl++:(cl=0,yp=e):cl=0,zl(0,!1)}}function lx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Nl(t)))}function qu(e){return ax(),rx(),ox(),cx(e)}function cx(){if(dn!==5)return!1;var e=Hs,t=gp;gp=0;var n=Op(Ur),i=qt.T,s=ye.p;try{ye.p=32>n?32:n,qt.T=null,n=vp,vp=null;var a=Hs,r=Ur;if(dn=0,Hr=Hs=null,Ur=0,(Se&6)!==0)throw Error(rt(331));var o=Se;if(Se|=4,K_(a.current),q_(a,a.current,r,n),Se=o,zl(0,!1),Xn&&typeof Xn.onPostCommitFiberRoot=="function")try{Xn.onPostCommitFiberRoot(Al,a)}catch{}return!0}finally{ye.p=s,qt.T=i,lx(e,t)}}function wv(e,t,n){t=ri(n,t),t=hp(e.stateNode,t,2),e=zs(e,t,2),e!==null&&(Cl(e,2),zi(e))}function Ue(e,t,n){if(e.tag===3)wv(e,e,n);else for(;t!==null;){if(t.tag===3){wv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fs===null||!Fs.has(i))){e=ri(n,e),n=A_(2),i=zs(t,n,2),i!==null&&(w_(n,i,t,e),Cl(i,2),zi(i));break}}t=t.return}}function Ud(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Gb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(dm=!0,s.add(n),e=Zb.bind(null,e,t,n),t.then(e,e))}function Zb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Le===e&&(ue&n)===n&&(We===4||We===3&&(ue&62914560)===ue&&300>Oi()-mm?(Se&2)===0&&Vr(e,0):pm|=n,Fr===ue&&(Fr=0)),zi(e)}function ux(e,t){t===0&&(t=ay()),e=Wr(e,t),e!==null&&(Cl(e,t),zi(e))}function Kb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ux(e,n)}function Jb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(rt(314))}i!==null&&i.delete(t),ux(e,n)}function Qb(e,t){return Np(e,t)}var Tu=null,hr=null,xp=!1,Au=!1,Ld=!1,Sa=0;function zi(e){e!==hr&&e.next===null&&(hr===null?Tu=hr=e:hr=hr.next=e),Au=!0,xp||(xp=!0,$b())}function zl(e,t){if(!Ld&&Au){Ld=!0;do for(var n=!1,i=Tu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Wn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Cv(i,a))}else a=ue,a=Iu(i,i===Le?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||wl(i,a)||(n=!0,Cv(i,a));i=i.next}while(n);Ld=!1}}function jb(){hx()}function hx(){Au=xp=!1;var e=0;Sa!==0&&(aE()&&(e=Sa),Sa=0);for(var t=Oi(),n=null,i=Tu;i!==null;){var s=i.next,a=fx(i,t);a===0?(i.next=null,n===null?Tu=s:n.next=s,s===null&&(hr=n)):(n=i,(e!==0||(a&3)!==0)&&(Au=!0)),i=s}zl(e,!1)}function fx(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Wn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=ES(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Le,n=ue,n=Iu(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ad(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||wl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ad(i),Op(n)){case 2:case 8:n=ny;break;case 32:n=ou;break;case 268435456:n=iy;break;default:n=ou}return i=dx.bind(null,e),n=Np(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ad(i),e.callbackPriority=2,e.callbackNode=null,2}function dx(e,t){if(dn!==0&&dn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(qu(!0)&&e.callbackNode!==n)return null;var i=ue;return i=Iu(e,e===Le?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:($_(e,i,t),fx(e,Oi()),e.callbackNode!=null&&e.callbackNode===n?dx.bind(null,e):null)}function Cv(e,t){if(qu())return null;$_(e,t,!0)}function $b(){oE(function(){(Se&6)!==0?Np(ey,jb):hx()})}function vm(){return Sa===0&&(Sa=sy()),Sa}function Rv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qc(""+e)}function Dv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function tE(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Rv((s[In]||null).action),r=i.submitter;r&&(t=(t=r[In]||null)?Rv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Ou("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Sa!==0){var l=r?Dv(s,r):new FormData(s);cp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Dv(s,r):new FormData(s),cp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Hc=0;Hc<Qd.length;Hc++)Vc=Qd[Hc],Uv=Vc.toLowerCase(),Lv=Vc[0].toUpperCase()+Vc.slice(1),xi(Uv,"on"+Lv);var Vc,Uv,Lv,Hc;xi(Cy,"onAnimationEnd");xi(Ry,"onAnimationIteration");xi(Dy,"onAnimationStart");xi("dblclick","onDoubleClick");xi("focusin","onFocus");xi("focusout","onBlur");xi(_b,"onTransitionRun");xi(xb,"onTransitionStart");xi(Mb,"onTransitionCancel");xi(Uy,"onTransitionEnd");Nr("onMouseEnter",["mouseout","mouseover"]);Nr("onMouseLeave",["mouseout","mouseover"]);Nr("onPointerEnter",["pointerout","pointerover"]);Nr("onPointerLeave",["pointerout","pointerover"]);wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wa("onBeforeInput",["compositionend","keypress","textInput","paste"]);wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function px(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_u(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){_u(f)}s.currentTarget=null,a=l}}}}function ie(e,t){var n=t[Xd];n===void 0&&(n=t[Xd]=new Set);var i=e+"__bubble";n.has(i)||(mx(t,e,2,!1),n.add(i))}function Nd(e,t,n){var i=0;t&&(i|=4),mx(n,e,i,t)}var kc="_reactListening"+Math.random().toString(36).slice(2);function ym(e){if(!e[kc]){e[kc]=!0,cy.forEach(function(n){n!=="selectionchange"&&(eE.has(n)||Nd(n,!1,e),Nd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[kc]||(t[kc]=!0,Nd("selectionchange",!1,t))}}function mx(e,t,n,i){switch(wx(t)){case 2:var s=CE;break;case 8:s=RE;break;default:s=Sm}n=s.bind(null,t,n,e),s=void 0,!Zd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Id(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=pr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}vy(function(){var c=a,f=zp(n),d=[];t:{var h=Ly.get(e);if(h!==void 0){var p=Ou,g=e;switch(e){case"keypress":if(Zc(n)===0)break t;case"keydown":case"keyup":p=QS;break;case"focusin":g="focus",p=dd;break;case"focusout":g="blur",p=dd;break;case"beforeblur":case"afterblur":p=dd;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=zg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=FS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=tb;break;case Cy:case Ry:case Dy:p=kS;break;case Uy:p=nb;break;case"scroll":case"scrollend":p=BS;break;case"wheel":p=sb;break;case"copy":case"cut":case"paste":p=XS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Hg;break;case"toggle":case"beforetoggle":p=rb}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),u=S?h!==null?h+"Capture":null:h;S=[];for(var v=c,M;v!==null;){var y=v;if(M=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||M===null||u===null||(y=fl(v,u),y!=null&&S.push(_l(v,y,M))),m)break;v=v.return}0<S.length&&(h=new p(h,g,null,n,f),d.push({event:h,listeners:S}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==Yd&&(g=n.relatedTarget||n.fromElement)&&(pr(g)||g[Gr]))break t;if((p||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?pr(g):null,g!==null&&(m=Tl(g),S=g.tag,g!==m||S!==5&&S!==27&&S!==6)&&(g=null)):(p=null,g=c),p!==g)){if(S=zg,y="onMouseLeave",u="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(S=Hg,y="onPointerLeave",u="onPointerEnter",v="pointer"),m=p==null?h:Ko(p),M=g==null?h:Ko(g),h=new S(y,v+"leave",p,n,f),h.target=m,h.relatedTarget=M,y=null,pr(f)===c&&(S=new S(u,v+"enter",g,n,f),S.target=M,S.relatedTarget=m,y=S),m=y,p&&g)e:{for(S=p,u=g,v=0,M=S;M;M=lr(M))v++;for(M=0,y=u;y;y=lr(y))M++;for(;0<v-M;)S=lr(S),v--;for(;0<M-v;)u=lr(u),M--;for(;v--;){if(S===u||u!==null&&S===u.alternate)break e;S=lr(S),u=lr(u)}S=null}else S=null;p!==null&&Nv(d,h,p,S,!1),g!==null&&m!==null&&Nv(d,m,g,S,!0)}}t:{if(h=c?Ko(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var x=Xg;else if(Gg(h))if(by)x=gb;else{x=pb;var E=db}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&Bp(c.elementType)&&(x=Xg):x=mb;if(x&&(x=x(e,c))){Sy(d,x,n,f);break t}E&&E(e,h,c),e==="focusout"&&c&&h.type==="number"&&c.memoizedProps.value!=null&&qd(h,"number",h.value)}switch(E=c?Ko(c):window,e){case"focusin":(Gg(E)||E.contentEditable==="true")&&(vr=E,Kd=c,$o=null);break;case"focusout":$o=Kd=vr=null;break;case"mousedown":Jd=!0;break;case"contextmenu":case"mouseup":case"dragend":Jd=!1,Zg(d,n,f);break;case"selectionchange":if(yb)break;case"keydown":case"keyup":Zg(d,n,f)}var w;if(Vp)t:{switch(e){case"compositionstart":var D="onCompositionStart";break t;case"compositionend":D="onCompositionEnd";break t;case"compositionupdate":D="onCompositionUpdate";break t}D=void 0}else gr?xy(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(_y&&n.locale!=="ko"&&(gr||D!=="onCompositionStart"?D==="onCompositionEnd"&&gr&&(w=yy()):(Ns=f,Fp="value"in Ns?Ns.value:Ns.textContent,gr=!0)),E=wu(c,D),0<E.length&&(D=new Fg(D,e,null,n,f),d.push({event:D,listeners:E}),w?D.data=w:(w=My(n),w!==null&&(D.data=w)))),(w=lb?cb(e,n):ub(e,n))&&(D=wu(c,"onBeforeInput"),0<D.length&&(E=new Fg("onBeforeInput","beforeinput",null,n,f),d.push({event:E,listeners:D}),E.data=w)),tE(d,e,c,n,f)}px(d,t)})}function _l(e,t,n){return{instance:e,listener:t,currentTarget:n}}function wu(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=fl(e,n),s!=null&&i.unshift(_l(e,s,a)),s=fl(e,t),s!=null&&i.push(_l(e,s,a))),e.tag===3)return i;e=e.return}return[]}function lr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Nv(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=fl(n,a),c!=null&&r.unshift(_l(n,c,l))):s||(c=fl(n,a),c!=null&&r.push(_l(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var nE=/\r\n?/g,iE=/\u0000|\uFFFD/g;function Iv(e){return(typeof e=="string"?e:""+e).replace(nE,`
`).replace(iE,"")}function gx(e,t){return t=Iv(t),Iv(e)===t}function Yu(){}function Te(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ir(e,""+i);break;case"className":Uc(e,"class",i);break;case"tabIndex":Uc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Uc(e,n,i);break;case"style":gy(e,i,a);break;case"data":if(t!=="object"){Uc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Te(e,t,"name",s.name,s,null),Te(e,t,"formEncType",s.formEncType,s,null),Te(e,t,"formMethod",s.formMethod,s,null),Te(e,t,"formTarget",s.formTarget,s,null)):(Te(e,t,"encType",s.encType,s,null),Te(e,t,"method",s.method,s,null),Te(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Yu);break;case"onScroll":i!=null&&ie("scroll",e);break;case"onScrollEnd":i!=null&&ie("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=qc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Wc(e,"popover",i);break;case"xlinkActuate":qi(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":qi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":qi(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":qi(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":qi(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":qi(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":qi(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":qi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":qi(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Wc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=OS.get(n)||n,Wc(e,n,i))}}function Mp(e,t,n,i,s,a){switch(n){case"style":gy(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&Ir(e,""+i);break;case"onScroll":i!=null&&ie("scroll",e);break;case"onScrollEnd":i!=null&&ie("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Yu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!uy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[In]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Wc(e,n,i)}}}function pn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:Te(e,t,a,r,n,null)}}s&&Te(e,t,"srcSet",n.srcSet,n,null),i&&Te(e,t,"src",n.src,n,null);return;case"input":ie("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(rt(137,t));break;default:Te(e,t,i,f,n,null)}}dy(e,a,o,l,c,r,s,!1),lu(e);return;case"select":ie("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Te(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Tr(e,!!i,t,!1):n!=null&&Tr(e,!!i,n,!0);return;case"textarea":ie("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(rt(91));break;default:Te(e,t,r,o,n,null)}my(e,i,s,a),lu(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Te(e,t,l,i,n,null)}return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(i=0;i<yl.length;i++)ie(yl[i],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:Te(e,t,c,i,n,null)}return;default:if(Bp(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Mp(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Te(e,t,o,i,n,null))}function sE(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Te(e,t,p,null,i,d)}}for(var h in i){var p=i[h];if(d=n[h],i.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(rt(137,t));break;default:p!==d&&Te(e,t,h,p,i,d)}}Wd(e,r,o,l,c,f,a,s);return;case"select":p=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Te(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":h=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Te(e,t,s,a,i,l)}t=o,n=r,i=p,h!=null?Tr(e,!!n,h,!1):!!i!=!!n&&(t!=null?Tr(e,!!n,t,!0):Tr(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Te(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":h=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(rt(91));break;default:s!==a&&Te(e,t,r,s,i,a)}py(e,h,p);return;case"option":for(var g in n)if(h=n[g],n.hasOwnProperty(g)&&h!=null&&!i.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:Te(e,t,g,null,i,h)}for(l in i)if(h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null))switch(l){case"selected":e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:Te(e,t,l,h,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)h=n[S],n.hasOwnProperty(S)&&h!=null&&!i.hasOwnProperty(S)&&Te(e,t,S,null,i,h);for(c in i)if(h=i[c],p=n[c],i.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(rt(137,t));break;default:Te(e,t,c,h,i,p)}return;default:if(Bp(t)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&Mp(e,t,m,void 0,i,h);for(f in i)h=i[f],p=n[f],!i.hasOwnProperty(f)||h===p||h===void 0&&p===void 0||Mp(e,t,f,h,i,p);return}}for(var u in n)h=n[u],n.hasOwnProperty(u)&&h!=null&&!i.hasOwnProperty(u)&&Te(e,t,u,null,i,h);for(d in i)h=i[d],p=n[d],!i.hasOwnProperty(d)||h===p||h==null&&p==null||Te(e,t,d,h,i,p)}var Sp=null,bp=null;function Cu(e){return e.nodeType===9?e:e.ownerDocument}function Ov(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ep(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Od=null;function aE(){var e=window.event;return e&&e.type==="popstate"?e===Od?!1:(Od=e,!0):(Od=null,!1)}var yx=typeof setTimeout=="function"?setTimeout:void 0,rE=typeof clearTimeout=="function"?clearTimeout:void 0,Pv=typeof Promise=="function"?Promise:void 0,oE=typeof queueMicrotask=="function"?queueMicrotask:typeof Pv<"u"?function(e){return Pv.resolve(null).then(e).catch(lE)}:yx;function lE(e){setTimeout(function(){throw e})}function Zs(e){return e==="head"}function Bv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&ul(r.documentElement),n&2&&ul(r.body),n&4)for(n=r.head,ul(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Rl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),El(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);El(t)}function Tp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tp(n),Pp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function cE(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Rl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=_i(e.nextSibling),e===null)break}return null}function uE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_i(e.nextSibling),e===null))return null;return e}function Ap(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function hE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function _i(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var wp=null;function zv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function _x(e,t,n){switch(t=Cu(n),e){case"html":if(e=t.documentElement,!e)throw Error(rt(452));return e;case"head":if(e=t.head,!e)throw Error(rt(453));return e;case"body":if(e=t.body,!e)throw Error(rt(454));return e;default:throw Error(rt(451))}}function ul(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pp(e)}var ci=new Map,Fv=new Set;function Ru(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var os=ye.d;ye.d={f:fE,r:dE,D:pE,C:mE,L:gE,m:vE,X:_E,S:yE,M:xE};function fE(){var e=os.f(),t=Xu();return e||t}function dE(e){var t=Xr(e);t!==null&&t.tag===5&&t.type==="form"?f_(t):os.r(e)}var Yr=typeof document>"u"?null:document;function xx(e,t,n){var i=Yr;if(i&&typeof t=="string"&&t){var s=ai(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Fv.has(s)||(Fv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function pE(e){os.D(e),xx("dns-prefetch",e,null)}function mE(e,t){os.C(e,t),xx("preconnect",e,t)}function gE(e,t,n){os.L(e,t,n);var i=Yr;if(i&&e&&t){var s='link[rel="preload"][as="'+ai(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ai(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ai(n.imageSizes)+'"]')):s+='[href="'+ai(e)+'"]';var a=s;switch(t){case"style":a=kr(e);break;case"script":a=Zr(e)}ci.has(a)||(e=Ne({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ci.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Fl(a))||t==="script"&&i.querySelector(Hl(a))||(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function vE(e,t){os.m(e,t);var n=Yr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ai(i)+'"][href="'+ai(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Zr(e)}if(!ci.has(a)&&(e=Ne({rel:"modulepreload",href:e},t),ci.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Hl(a)))return}i=n.createElement("link"),pn(i,"link",e),on(i),n.head.appendChild(i)}}}function yE(e,t,n){os.S(e,t,n);var i=Yr;if(i&&e){var s=Er(i).hoistableStyles,a=kr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Fl(a)))o.loading=5;else{e=Ne({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ci.get(a))&&_m(e,n);var l=r=i.createElement("link");on(l),pn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,eu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function _E(e,t){os.X(e,t);var n=Yr;if(n&&e){var i=Er(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Hl(s)),a||(e=Ne({src:e,async:!0},t),(t=ci.get(s))&&xm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function xE(e,t){os.M(e,t);var n=Yr;if(n&&e){var i=Er(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Hl(s)),a||(e=Ne({src:e,async:!0,type:"module"},t),(t=ci.get(s))&&xm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Hv(e,t,n,i){var s=(s=Ps.current)?Ru(s):null;if(!s)throw Error(rt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=kr(n.href),n=Er(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=kr(n.href);var a=Er(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Fl(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ci.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ci.set(e,n),a||ME(s,e,n,r.state))),t&&i===null)throw Error(rt(528,""));return r}if(t&&i!==null)throw Error(rt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Zr(n),n=Er(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(rt(444,e))}}function kr(e){return'href="'+ai(e)+'"'}function Fl(e){return'link[rel="stylesheet"]['+e+"]"}function Mx(e){return Ne({},e,{"data-precedence":e.precedence,precedence:null})}function ME(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),pn(t,"link",n),on(t),e.head.appendChild(t))}function Zr(e){return'[src="'+ai(e)+'"]'}function Hl(e){return"script[async]"+e}function Vv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ai(n.href)+'"]');if(i)return t.instance=i,on(i),i;var s=Ne({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),on(i),pn(i,"style",s),eu(i,n.precedence,e),t.instance=i;case"stylesheet":s=kr(n.href);var a=e.querySelector(Fl(s));if(a)return t.state.loading|=4,t.instance=a,on(a),a;i=Mx(n),(s=ci.get(s))&&_m(i,s),a=(e.ownerDocument||e).createElement("link"),on(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",i),t.state.loading|=4,eu(a,n.precedence,e),t.instance=a;case"script":return a=Zr(n.src),(s=e.querySelector(Hl(a)))?(t.instance=s,on(s),s):(i=n,(s=ci.get(a))&&(i=Ne({},n),xm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),on(s),pn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(rt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,eu(i,n.precedence,e));return t.instance}function eu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function _m(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function xm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nu=null;function kv(e,t,n){if(nu===null){var i=new Map,s=nu=new Map;s.set(n,i)}else s=nu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Rl]||a[gn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Gv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function SE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Sx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var xl=null;function bE(){}function EE(e,t,n){if(xl===null)throw Error(rt(475));var i=xl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=kr(n.href),a=e.querySelector(Fl(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Du.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,on(a);return}a=e.ownerDocument||e,n=Mx(n),(s=ci.get(s))&&_m(n,s),a=a.createElement("link"),on(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Du.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function TE(){if(xl===null)throw Error(rt(475));var e=xl;return e.stylesheets&&e.count===0&&Cp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Cp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Du(){if(this.count--,this.count===0){if(this.stylesheets)Cp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Uu=null;function Cp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Uu=new Map,t.forEach(AE,e),Uu=null,Du.call(e))}function AE(e,t){if(!(t.state.loading&4)){var n=Uu.get(e);if(n)var i=n.get(null);else{n=new Map,Uu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Du.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ml={$$typeof:Ji,Provider:null,Consumer:null,_currentValue:ga,_currentValue2:ga,_threadCount:0};function wE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rd(0),this.hiddenUpdates=rd(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function bx(e,t,n,i,s,a,r,o,l,c,f,d){return e=new wE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Gn(3,null,null,t),e.current=a,a.stateNode=e,t=Zp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Jp(a),e}function Ex(e){return e?(e=xr,e):xr}function Tx(e,t,n,i,s,a){s=Ex(s),i.context===null?i.context=s:i.pendingContext=s,i=Bs(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=zs(e,i,t),n!==null&&(Yn(n,e,t),nl(n,e,t))}function Xv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Mm(e,t){Xv(e,t),(e=e.alternate)&&Xv(e,t)}function Ax(e){if(e.tag===13){var t=Wr(e,67108864);t!==null&&Yn(t,e,67108864),Mm(e,67108864)}}var Lu=!0;function CE(e,t,n,i){var s=qt.T;qt.T=null;var a=ye.p;try{ye.p=2,Sm(e,t,n,i)}finally{ye.p=a,qt.T=s}}function RE(e,t,n,i){var s=qt.T;qt.T=null;var a=ye.p;try{ye.p=8,Sm(e,t,n,i)}finally{ye.p=a,qt.T=s}}function Sm(e,t,n,i){if(Lu){var s=Rp(i);if(s===null)Id(e,t,i,Nu,n),Wv(e,i);else if(UE(s,e,t,n,i))i.stopPropagation();else if(Wv(e,i),t&4&&-1<DE.indexOf(e)){for(;s!==null;){var a=Xr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=da(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Wn(r);o.entanglements[1]|=l,r&=~l}zi(a),(Se&6)===0&&(bu=Oi()+500,zl(0,!1))}}break;case 13:o=Wr(a,2),o!==null&&Yn(o,a,2),Xu(),Mm(a,2)}if(a=Rp(i),a===null&&Id(e,t,i,Nu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Id(e,t,i,null,n)}}function Rp(e){return e=zp(e),bm(e)}var Nu=null;function bm(e){if(Nu=null,e=pr(e),e!==null){var t=Tl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Qv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Nu=e,null}function wx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vS()){case ey:return 2;case ny:return 8;case ou:case yS:return 32;case iy:return 268435456;default:return 32}default:return 32}}var Dp=!1,Vs=null,ks=null,Gs=null,Sl=new Map,bl=new Map,Us=[],DE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wv(e,t){switch(e){case"focusin":case"focusout":Vs=null;break;case"dragenter":case"dragleave":ks=null;break;case"mouseover":case"mouseout":Gs=null;break;case"pointerover":case"pointerout":Sl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(t.pointerId)}}function Wo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Xr(t),t!==null&&Ax(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function UE(e,t,n,i,s){switch(t){case"focusin":return Vs=Wo(Vs,e,t,n,i,s),!0;case"dragenter":return ks=Wo(ks,e,t,n,i,s),!0;case"mouseover":return Gs=Wo(Gs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Sl.set(a,Wo(Sl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,bl.set(a,Wo(bl.get(a)||null,e,t,n,i,s)),!0}return!1}function Cx(e){var t=pr(e.target);if(t!==null){var n=Tl(t);if(n!==null){if(t=n.tag,t===13){if(t=Qv(n),t!==null){e.blockedOn=t,AS(e.priority,function(){if(n.tag===13){var i=qn();i=Ip(i);var s=Wr(n,i);s!==null&&Yn(s,n,i),Mm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function iu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rp(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Yd=i,n.target.dispatchEvent(i),Yd=null}else return t=Xr(n),t!==null&&Ax(t),e.blockedOn=n,!1;t.shift()}return!0}function qv(e,t,n){iu(e)&&n.delete(t)}function LE(){Dp=!1,Vs!==null&&iu(Vs)&&(Vs=null),ks!==null&&iu(ks)&&(ks=null),Gs!==null&&iu(Gs)&&(Gs=null),Sl.forEach(qv),bl.forEach(qv)}function Gc(e,t){e.blockedOn===t&&(e.blockedOn=null,Dp||(Dp=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,LE)))}var Xc=null;function Yv(e){Xc!==e&&(Xc=e,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Xc===e&&(Xc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(bm(i||n)===null)continue;break}var a=Xr(n);a!==null&&(e.splice(t,3),t-=3,cp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function El(e){function t(l){return Gc(l,e)}Vs!==null&&Gc(Vs,e),ks!==null&&Gc(ks,e),Gs!==null&&Gc(Gs,e),Sl.forEach(t),bl.forEach(t);for(var n=0;n<Us.length;n++){var i=Us[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Us.length&&(n=Us[0],n.blockedOn===null);)Cx(n),n.blockedOn===null&&Us.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[In]||null;if(typeof a=="function")r||Yv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[In]||null)o=r.formAction;else if(bm(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Yv(n)}}}function Em(e){this._internalRoot=e}Zu.prototype.render=Em.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(rt(409));var n=t.current,i=qn();Tx(n,i,e,t,null,null)};Zu.prototype.unmount=Em.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),Xu(),t[Gr]=null}};function Zu(e){this._internalRoot=e}Zu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ly();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Us.length&&t!==0&&t<Us[n].priority;n++);Us.splice(n,0,e),n===0&&Cx(e)}};var Zv=Kv.version;if(Zv!=="19.1.1")throw Error(rt(527,Zv,"19.1.1"));ye.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(rt(188)):(e=Object.keys(e).join(","),Error(rt(268,e)));return e=uS(t),e=e!==null?jv(e):null,e=e===null?null:e.stateNode,e};var NE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:qt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(qo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!qo.isDisabled&&qo.supportsFiber))try{Al=qo.inject(NE),Xn=qo}catch{}var qo;Ku.createRoot=function(e,t){if(!Jv(e))throw Error(rt(299));var n=!1,i="",s=b_,a=E_,r=T_,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=bx(e,1,!1,null,null,n,i,s,a,r,o,null),e[Gr]=t.current,ym(e),new Em(t)};Ku.hydrateRoot=function(e,t,n){if(!Jv(e))throw Error(rt(299));var i=!1,s="",a=b_,r=E_,o=T_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=bx(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=Ex(null),n=t.current,i=qn(),i=Ip(i),s=Bs(i),s.callback=null,zs(n,s,i),n=i,t.current.lanes=n,Cl(t,n),zi(t),e[Gr]=t.current,ym(e),new Zu(t)};Ku.version="19.1.1"});var Lx=Ms((SR,Ux)=>{"use strict";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(e){console.error(e)}}Dx(),Ux.exports=Rx()});var ut=Q0(bc()),BM=Q0(Lx());var $x=0,e0=1,t1=2;var n0=1,e1=2,pi=3,ps=0,Dn=1,Pn=2,vs=0,Ba=1,i0=2,s0=3,a0=4,n1=5,ia=100,i1=101,s1=102,a1=103,r1=104,o1=200,l1=201,c1=202,u1=203,mh=204,gh=205,h1=206,f1=207,d1=208,p1=209,m1=210,g1=211,v1=212,y1=213,_1=214,zh=0,Fh=1,Hh=2,za=3,Vh=4,kh=5,Gh=6,Xh=7,Wh=0,x1=1,M1=2,ys=0,S1=1,b1=2,E1=3,T1=4,A1=5,w1=6,C1=7;var r0=300,Ga=301,Xa=302,qh=303,Yh=304,fc=306,vh=1e3,na=1001,yh=1002,fi=1003,R1=1004;var dc=1005;var Ti=1006,Zh=1007;var la=1008;var wi=1009,o0=1010,l0=1011,yo=1012,Kh=1013,ca=1014,Vi=1015,_o=1016,Jh=1017,Qh=1018,xo=1020,c0=35902,u0=35899,h0=1021,f0=1022,mi=1023,co=1026,Mo=1027,d0=1028,jh=1029,p0=1030,$h=1031;var tf=1033,pc=33776,mc=33777,gc=33778,vc=33779,ef=35840,nf=35841,sf=35842,af=35843,rf=36196,of=37492,lf=37496,cf=37808,uf=37809,hf=37810,ff=37811,df=37812,pf=37813,mf=37814,gf=37815,vf=37816,yf=37817,_f=37818,xf=37819,Mf=37820,Sf=37821,bf=36492,Ef=36494,Tf=36495,Af=36283,wf=36284,Cf=36285,Rf=36286;var Yl=2300,_h=2301,ph=2302,Ym=2400,Zm=2401,Km=2402;var D1=3200,U1=3201;var m0=0,L1=1,_s="",Cn="srgb",Fa="srgb-linear",Zl="linear",be="srgb";var Oa=7680;var Jm=519,N1=512,I1=513,O1=514,g0=515,P1=516,B1=517,z1=518,F1=519,Qm=35044,v0=35048;var y0="300 es",Ei=2e3,Kl=2001;var ms=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nx=1234567,Wl=Math.PI/180,uo=180/Math.PI;function So(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[e&255]+yn[e>>8&255]+yn[e>>16&255]+yn[e>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[n&63|128]+yn[n>>8&255]+"-"+yn[n>>16&255]+yn[n>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function _0(e,t){return(e%t+t)%t}function IE(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function OE(e,t,n){return e!==t?(n-e)/(t-e):0}function ql(e,t,n){return(1-n)*e+n*t}function PE(e,t,n,i){return ql(e,t,1-Math.exp(-n*i))}function BE(e,t=1){return t-Math.abs(_0(e,t*2)-t)}function zE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function FE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function HE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function VE(e,t){return e+Math.random()*(t-e)}function kE(e){return e*(.5-Math.random())}function GE(e){e!==void 0&&(Nx=e);let t=Nx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function XE(e){return e*Wl}function WE(e){return e*uo}function qE(e){return(e&e-1)===0&&e!==0}function YE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ZE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function KE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),d=a((t-i)/2),h=r((t-i)/2),p=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*d,l*h,o*c);break;case"YZY":e.set(l*h,o*f,l*d,o*c);break;case"ZXZ":e.set(l*d,l*h,o*f,o*c);break;case"XZX":e.set(o*f,l*g,l*p,o*c);break;case"YXY":e.set(l*p,o*f,l*g,o*c);break;case"ZYZ":e.set(l*g,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function wn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var x0={DEG2RAD:Wl,RAD2DEG:uo,generateUUID:So,clamp:oe,euclideanModulo:_0,mapLinear:IE,inverseLerp:OE,lerp:ql,damp:PE,pingpong:BE,smoothstep:zE,smootherstep:FE,randInt:HE,randFloat:VE,randFloatSpread:kE,seededRandom:GE,degToRad:XE,radToDeg:WE,isPowerOfTwo:qE,ceilPowerOfTwo:YE,floorPowerOfTwo:ZE,setQuaternionFromProperEuler:KE,normalize:wn,denormalize:oo},he=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=a[r+0],p=a[r+1],g=a[r+2],S=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d;return}if(o===1){t[n+0]=h,t[n+1]=p,t[n+2]=g,t[n+3]=S;return}if(d!==S||l!==h||c!==p||f!==g){let m=1-o,u=l*h+c*p+f*g+d*S,v=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let x=Math.sqrt(M),E=Math.atan2(x,u*v);m=Math.sin(m*E)/x,o=Math.sin(o*E)/x}let y=o*v;if(l=l*m+h*y,c=c*m+p*y,f=f*m+g*y,d=d*m+S*y,m===1-o){let x=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=x,c*=x,f*=x,d*=x}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=a[r],h=a[r+1],p=a[r+2],g=a[r+3];return t[n]=o*g+f*d+l*p-c*h,t[n+1]=l*g+f*h+c*d-o*p,t[n+2]=c*g+f*p+o*h-l*d,t[n+3]=f*g-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(a/2),h=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*f*d+c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d-h*p*g;break;case"YXZ":this._x=h*f*d+c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d+h*p*g;break;case"ZXY":this._x=h*f*d-c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d-h*p*g;break;case"ZYX":this._x=h*f*d-c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d+h*p*g;break;case"YZX":this._x=h*f*d+c*p*g,this._y=c*p*d+h*f*g,this._z=c*f*g-h*p*d,this._w=c*f*d-h*p*g;break;case"XZY":this._x=h*f*d-c*p*g,this._y=c*p*d-h*f*g,this._z=c*f*g+h*p*d,this._w=c*f*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-n)*f)/c,h=Math.sin(n*f)/c;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ix.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ix.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*f,this.y=i+l*f+o*c-a*d,this.z=s+l*d+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tm.copy(this).projectOnVector(t),this.sub(Tm)}reflect(t){return this.sub(Tm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tm=new K,Ix=new gs,Jt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],p=i[5],g=i[8],S=s[0],m=s[3],u=s[6],v=s[1],M=s[4],y=s[7],x=s[2],E=s[5],w=s[8];return a[0]=r*S+o*v+l*x,a[3]=r*m+o*M+l*E,a[6]=r*u+o*y+l*w,a[1]=c*S+f*v+d*x,a[4]=c*m+f*M+d*E,a[7]=c*u+f*y+d*w,a[2]=h*S+p*v+g*x,a[5]=h*m+p*M+g*E,a[8]=h*u+p*y+g*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*r-o*c,h=o*l-f*a,p=c*a-r*l,g=n*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*c-f*i)*S,t[2]=(o*i-s*r)*S,t[3]=h*S,t[4]=(f*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=p*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Am.makeScale(t,n)),this}rotate(t){return this.premultiply(Am.makeRotation(-t)),this}translate(t,n){return this.premultiply(Am.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Am=new Jt;function M0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Jl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function H1(){let e=Jl("canvas");return e.style.display="block",e}var Ox={};function ho(e){e in Ox||(Ox[e]=!0,console.warn(e))}function V1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Px=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bx=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JE(){let e={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Zl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Fa]:{primaries:t,whitePoint:i,transfer:Zl,toXYZ:Px,fromXYZ:Bx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Px,fromXYZ:Bx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),e}var fe=JE();function ds(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Kr,xh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Jl("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Jl("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ds(n[i]/255)*255):n[i]=ds(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},QE=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(wm(s[r].image)):a.push(wm(s[r]))}else a=wm(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function wm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?xh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jE=0,Cm=new K,Qn=class e extends ms{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=na,s=na,a=Ti,r=la,o=mi,l=wi,c=e.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=So(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cm).x}get height(){return this.source.getSize(Cm).y}get depth(){return this.source.getSize(Cm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==r0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case yh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case yh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=r0;Qn.DEFAULT_ANISOTROPY=1;var ke=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],g=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(c+1)/2,y=(p+1)/2,x=(u+1)/2,E=(f+h)/4,w=(d+S)/4,D=(g+m)/4;return M>y&&M>x?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=E/i,a=w/i):y>x?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=E/s,a=D/s):x<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(x),i=w/a,s=D/a),this.set(i,s,a,n),this}let v=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-S)/v,this.z=(h-f)/v,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mh=class extends ms{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ke(0,0,t,n),this.scissorTest=!1,this.viewport=new ke(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Qn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Mh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ql=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sh=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class{constructor(t=new K(1/0,1/0,1/0),n=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(a,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ju.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ju.copy(i.boundingBox)),Ju.applyMatrix4(t.matrixWorld),this.union(Ju)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vl),Qu.subVectors(this.max,Vl),Jr.subVectors(t.a,Vl),Qr.subVectors(t.b,Vl),jr.subVectors(t.c,Vl),Ks.subVectors(Qr,Jr),Js.subVectors(jr,Qr),Ua.subVectors(Jr,jr);let n=[0,-Ks.z,Ks.y,0,-Js.z,Js.y,0,-Ua.z,Ua.y,Ks.z,0,-Ks.x,Js.z,0,-Js.x,Ua.z,0,-Ua.x,-Ks.y,Ks.x,0,-Js.y,Js.x,0,-Ua.y,Ua.x,0];return!Rm(n,Jr,Qr,jr,Qu)||(n=[1,0,0,0,1,0,0,0,1],!Rm(n,Jr,Qr,jr,Qu))?!1:(ju.crossVectors(Ks,Js),n=[ju.x,ju.y,ju.z],Rm(n,Jr,Qr,jr,Qu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new K,new K,new K,new K,new K,new K,new K,new K],Mi=new K,Ju=new sa,Jr=new K,Qr=new K,jr=new K,Ks=new K,Js=new K,Ua=new K,Vl=new K,Qu=new K,ju=new K,La=new K;function Rm(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){La.fromArray(e,a);let o=s.x*Math.abs(La.x)+s.y*Math.abs(La.y)+s.z*Math.abs(La.z),l=t.dot(La),c=n.dot(La),f=i.dot(La);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var $E=new sa,kl=new K,Dm=new K,po=class{constructor(t=new K,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):$E.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kl.subVectors(t,this.center);let n=kl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(kl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kl.copy(t.center).add(Dm)),this.expandByPoint(kl.copy(t.center).sub(Dm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cs=new K,Um=new K,$u=new K,Qs=new K,Lm=new K,th=new K,Nm=new K,bh=class{constructor(t=new K,n=new K(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=cs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,n),cs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Um.copy(t).add(n).multiplyScalar(.5),$u.copy(n).sub(t).normalize(),Qs.copy(this.origin).sub(Um);let a=t.distanceTo(n)*.5,r=-this.direction.dot($u),o=Qs.dot(this.direction),l=-Qs.dot($u),c=Qs.lengthSq(),f=Math.abs(1-r*r),d,h,p,g;if(f>0)if(d=r*l-o,h=r*o-l,g=a*f,d>=0)if(h>=-g)if(h<=g){let S=1/f;d*=S,h*=S,p=d*(d+r*h+2*o)+h*(r*d+h+2*l)+c}else h=a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Um).addScaledVector($u,h),p}intersectSphere(t,n){cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,n,i,s,a){Lm.subVectors(n,t),th.subVectors(i,t),Nm.crossVectors(Lm,th);let r=this.direction.dot(Nm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Qs.subVectors(this.origin,t);let l=o*this.direction.dot(th.crossVectors(Qs,th));if(l<0)return null;let c=o*this.direction.dot(Lm.cross(Qs));if(c<0||l+c>r)return null;let f=-o*Qs.dot(Nm);return f<0?null:this.at(f/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class e{constructor(t,n,i,s,a,r,o,l,c,f,d,h,p,g,S,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,d,h,p,g,S,m)}set(t,n,i,s,a,r,o,l,c,f,d,h,p,g,S,m){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=h,u[3]=p,u[7]=g,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),a=1/$r.setFromMatrixColumn(t,1).length(),r=1/$r.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let h=r*f,p=r*d,g=o*f,S=o*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=h-S*c,n[9]=-o*l,n[2]=S-h*c,n[6]=g+p*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*f,p=l*d,g=c*f,S=c*d;n[0]=h+S*o,n[4]=g*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*f,n[9]=-o,n[2]=p*o-g,n[6]=S+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*f,p=l*d,g=c*f,S=c*d;n[0]=h-S*o,n[4]=-r*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=r*f,n[9]=S-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*f,p=r*d,g=o*f,S=o*d;n[0]=l*f,n[4]=g*c-p,n[8]=h*c+S,n[1]=l*d,n[5]=S*c+h,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*f,n[4]=S-h*d,n[8]=g*d+p,n[1]=d,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*d+g,n[10]=h-S*d}else if(t.order==="XZY"){let h=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=h*d+S,n[5]=r*f,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*f,n[10]=S*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tT,t,eT)}lookAt(t,n,i){let s=this.elements;return Kn.subVectors(t,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),js.crossVectors(i,Kn),js.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),js.crossVectors(i,Kn)),js.normalize(),eh.crossVectors(Kn,js),s[0]=js.x,s[4]=eh.x,s[8]=Kn.x,s[1]=js.y,s[5]=eh.y,s[9]=Kn.y,s[2]=js.z,s[6]=eh.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],p=i[13],g=i[2],S=i[6],m=i[10],u=i[14],v=i[3],M=i[7],y=i[11],x=i[15],E=s[0],w=s[4],D=s[8],T=s[12],b=s[1],R=s[5],N=s[9],z=s[13],H=s[2],Z=s[6],j=s[10],ot=s[14],q=s[3],_t=s[7],Mt=s[11],vt=s[15];return a[0]=r*E+o*b+l*H+c*q,a[4]=r*w+o*R+l*Z+c*_t,a[8]=r*D+o*N+l*j+c*Mt,a[12]=r*T+o*z+l*ot+c*vt,a[1]=f*E+d*b+h*H+p*q,a[5]=f*w+d*R+h*Z+p*_t,a[9]=f*D+d*N+h*j+p*Mt,a[13]=f*T+d*z+h*ot+p*vt,a[2]=g*E+S*b+m*H+u*q,a[6]=g*w+S*R+m*Z+u*_t,a[10]=g*D+S*N+m*j+u*Mt,a[14]=g*T+S*z+m*ot+u*vt,a[3]=v*E+M*b+y*H+x*q,a[7]=v*w+M*R+y*Z+x*_t,a[11]=v*D+M*N+y*j+x*Mt,a[15]=v*T+M*z+y*ot+x*vt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],p=t[14],g=t[3],S=t[7],m=t[11],u=t[15];return g*(+a*l*d-s*c*d-a*o*h+i*c*h+s*o*p-i*l*p)+S*(+n*l*p-n*c*h+a*r*h-s*r*p+s*c*f-a*l*f)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*f-i*c*f)+u*(-s*o*f-n*l*d+n*o*h+s*r*d-i*r*h+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],p=t[11],g=t[12],S=t[13],m=t[14],u=t[15],v=d*m*c-S*h*c+S*l*p-o*m*p-d*l*u+o*h*u,M=g*h*c-f*m*c-g*l*p+r*m*p+f*l*u-r*h*u,y=f*S*c-g*d*c+g*o*p-r*S*p-f*o*u+r*d*u,x=g*d*l-f*S*l-g*o*h+r*S*h+f*o*m-r*d*m,E=n*v+i*M+s*y+a*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=v*w,t[1]=(S*h*a-d*m*a-S*s*p+i*m*p+d*s*u-i*h*u)*w,t[2]=(o*m*a-S*l*a+S*s*c-i*m*c-o*s*u+i*l*u)*w,t[3]=(d*l*a-o*h*a-d*s*c+i*h*c+o*s*p-i*l*p)*w,t[4]=M*w,t[5]=(f*m*a-g*h*a+g*s*p-n*m*p-f*s*u+n*h*u)*w,t[6]=(g*l*a-r*m*a-g*s*c+n*m*c+r*s*u-n*l*u)*w,t[7]=(r*h*a-f*l*a+f*s*c-n*h*c-r*s*p+n*l*p)*w,t[8]=y*w,t[9]=(g*d*a-f*S*a-g*i*p+n*S*p+f*i*u-n*d*u)*w,t[10]=(r*S*a-g*o*a+g*i*c-n*S*c-r*i*u+n*o*u)*w,t[11]=(f*o*a-r*d*a-f*i*c+n*d*c+r*i*p-n*o*p)*w,t[12]=x*w,t[13]=(f*S*s-g*d*s+g*i*h-n*S*h-f*i*m+n*d*m)*w,t[14]=(g*o*s-r*S*s-g*i*l+n*S*l+r*i*m-n*o*m)*w,t[15]=(r*d*s-f*o*s+f*i*l-n*d*l-r*i*h+n*o*h)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,d=o+o,h=a*c,p=a*f,g=a*d,S=r*f,m=r*d,u=o*d,v=l*c,M=l*f,y=l*d,x=i.x,E=i.y,w=i.z;return s[0]=(1-(S+u))*x,s[1]=(p+y)*x,s[2]=(g-M)*x,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(h+u))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+M)*w,s[9]=(m-v)*w,s[10]=(1-(h+S))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=$r.set(s[0],s[1],s[2]).length(),r=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/a,f=1/r,d=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,n.setFromRotationMatrix(Si),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,f=2*a/(n-t),d=2*a/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),g,S;if(l)g=a/(r-a),S=r*a/(r-a);else if(o===Ei)g=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Kl)g=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ei,l=!1){let c=this.elements,f=2/(n-t),d=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),g,S;if(l)g=1/(r-a),S=r/(r-a);else if(o===Ei)g=-2/(r-a),S=-(r+a)/(r-a);else if(o===Kl)g=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},$r=new K,Si=new Ze,tT=new K(0,0,0),eT=new K(1,1,1),js=new K,eh=new K,Kn=new K,zx=new Ze,Fx=new gs,Ai=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return zx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zx,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Fx.setFromEuler(this),this.setFromQuaternion(Fx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var jl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nT=0,Hx=new K,to=new gs,us=new Ze,nh=new K,Gl=new K,iT=new K,sT=new gs,Vx=new K(1,0,0),kx=new K(0,1,0),Gx=new K(0,0,1),Xx={type:"added"},aT={type:"removed"},eo={type:"childadded",child:null},Im={type:"childremoved",child:null},Rn=class e extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new Ai,i=new gs,s=new K(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Jt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Vx,t)}rotateY(t){return this.rotateOnAxis(kx,t)}rotateZ(t){return this.rotateOnAxis(Gx,t)}translateOnAxis(t,n){return Hx.copy(t).applyQuaternion(this.quaternion),this.position.add(Hx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Vx,t)}translateY(t){return this.translateOnAxis(kx,t)}translateZ(t){return this.translateOnAxis(Gx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?nh.copy(t):nh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Gl,nh,this.up):us.lookAt(nh,Gl,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),to.setFromRotationMatrix(us),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xx),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(aT),Im.child=t,this.dispatchEvent(Im),Im.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xx),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,t,iT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,sT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Rn.DEFAULT_UP=new K(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new K,hs=new K,Om=new K,fs=new K,no=new K,io=new K,Wx=new K,Pm=new K,Bm=new K,zm=new K,Fm=new ke,Hm=new ke,Vm=new ke,ea=class e{constructor(t=new K,n=new K,i=new K){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),bi.subVectors(t,n),s.cross(bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){bi.subVectors(s,n),hs.subVectors(i,n),Om.subVectors(t,n);let r=bi.dot(bi),o=bi.dot(hs),l=bi.dot(Om),c=hs.dot(hs),f=hs.dot(Om),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,g=(r*f-o*l)*h;return a.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fs.x),l.addScaledVector(r,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Fm.setScalar(0),Hm.setScalar(0),Vm.setScalar(0),Fm.fromBufferAttribute(t,n),Hm.fromBufferAttribute(t,i),Vm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Fm,a.x),r.addScaledVector(Hm,a.y),r.addScaledVector(Vm,a.z),r}static isFrontFacing(t,n,i,s){return bi.subVectors(i,n),hs.subVectors(t,n),bi.cross(hs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),bi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;no.subVectors(s,i),io.subVectors(a,i),Pm.subVectors(t,i);let l=no.dot(Pm),c=io.dot(Pm);if(l<=0&&c<=0)return n.copy(i);Bm.subVectors(t,s);let f=no.dot(Bm),d=io.dot(Bm);if(f>=0&&d<=f)return n.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),n.copy(i).addScaledVector(no,r);zm.subVectors(t,a);let p=no.dot(zm),g=io.dot(zm);if(g>=0&&p<=g)return n.copy(a);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(io,o);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return Wx.subVectors(a,s),o=(d-f)/(d-f+(p-g)),n.copy(s).addScaledVector(Wx,o);let u=1/(m+S+h);return r=S*u,o=h*u,n.copy(i).addScaledVector(no,r).addScaledVector(io,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},k1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},ih={h:0,s:0,l:0};function km(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ne=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=fe.workingColorSpace){if(t=_0(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=km(r,a,t+1/3),this.g=km(r,a,t),this.b=km(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,n=Cn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Cn){let i=k1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return fe.workingToColorSpace(_n.copy(this),t),Math.round(oe(_n.r*255,0,255))*65536+Math.round(oe(_n.g*255,0,255))*256+Math.round(oe(_n.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(_n.copy(this),n);let i=_n.r,s=_n.g,a=_n.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=f<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(_n.copy(this),n),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Cn){fe.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,s=_n.b;return t!==Cn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL($s),this.setHSL($s.h+t,$s.s+n,$s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL($s),t.getHSL(ih);let i=ql($s.h,ih.h,n),s=ql($s.s,ih.s,n),a=ql($s.l,ih.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new ne;ne.NAMES=k1;var rT=0,aa=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rT++}),this.uuid=So(),this.name="",this.type="Material",this.blending=Ba,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ba&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mh&&(i.blendSrc=this.blendSrc),this.blendDst!==gh&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==za&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$l=class extends aa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new K,sh=new he,oT=0,Mn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oT++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Qm,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sh.fromBufferAttribute(this,n),sh.applyMatrix3(t),this.setXY(n,sh.x,sh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix3(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix4(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyNormalMatrix(t),this.setXYZ(n,je.x,je.y,je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.transformDirection(t),this.setXYZ(n,je.x,je.y,je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=oo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=wn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=oo(n,this.array)),n}setX(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=oo(n,this.array)),n}setY(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=oo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=oo(n,this.array)),n}setW(t,n){return this.normalized&&(n=wn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=wn(n,this.array),i=wn(i,this.array),s=wn(s,this.array),a=wn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qm&&(t.usage=this.usage),t}};var tc=class extends Mn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var ec=class extends Mn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var hi=class extends Mn{constructor(t,n,i){super(new Float32Array(t),n,i)}},lT=0,ui=new Ze,Gm=new Rn,so=new K,Jn=new sa,Xl=new sa,un=new K,di=class e extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?ec:tc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Jt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,n,i){return ui.makeTranslation(t,n,i),this.applyMatrix4(ui),this}scale(t,n,i){return ui.makeScale(t,n,i),this.applyMatrix4(ui),this}lookAt(t){return Gm.lookAt(t),Gm.updateMatrix(),this.applyMatrix4(Gm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Jn.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Xl.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Jn.min,Xl.min),Jn.expandByPoint(un),un.addVectors(Jn.max,Xl.max),Jn.expandByPoint(un)):(Jn.expandByPoint(Xl.min),Jn.expandByPoint(Xl.max))}Jn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(so.fromBufferAttribute(t,c),un.add(so)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new K,l[D]=new K;let c=new K,f=new K,d=new K,h=new he,p=new he,g=new he,S=new K,m=new K;function u(D,T,b){c.fromBufferAttribute(i,D),f.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),h.fromBufferAttribute(a,D),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,b),f.sub(c),d.sub(c),p.sub(h),g.sub(h);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(S.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(R),o[D].add(S),o[T].add(S),o[b].add(S),l[D].add(m),l[T].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,T=v.length;D<T;++D){let b=v[D],R=b.start,N=b.count;for(let z=R,H=R+N;z<H;z+=3)u(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new K,y=new K,x=new K,E=new K;function w(D){x.fromBufferAttribute(s,D),E.copy(x);let T=o[D];M.copy(T),M.sub(x.multiplyScalar(x.dot(T))).normalize(),y.crossVectors(E,T);let R=y.dot(l[D])<0?-1:1;r.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,T=v.length;D<T;++D){let b=v[D],R=b.start,N=b.count;for(let z=R,H=R+N;z<H;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new K,a=new K,r=new K,o=new K,l=new K,c=new K,f=new K,d=new K;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)un.fromBufferAttribute(t,n),un.normalize(),t.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*f;for(let u=0;u<f;u++)h[g++]=c[p++]}return new Mn(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],d=a[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qx=new Ze,Na=new bh,ah=new po,Yx=new K,rh=new K,oh=new K,lh=new K,Xm=new K,ch=new K,Zx=new K,uh=new K,Sn=class extends Rn{constructor(t=new di,n=new $l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){ch.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],d=a[l];f!==0&&(Xm.fromBufferAttribute(d,t),r?ch.addScaledVector(Xm,f):ch.addScaledVector(Xm.sub(n),f))}n.add(ch)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ah.copy(i.boundingSphere),ah.applyMatrix4(a),Na.copy(t.ray).recast(t.near),!(ah.containsPoint(Na.origin)===!1&&(Na.intersectSphere(ah,Yx)===null||Na.origin.distanceToSquared(Yx)>(t.far-t.near)**2))&&(qx.copy(a).invert(),Na.copy(t.ray).applyMatrix4(qx),!(i.boundingBox!==null&&Na.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Na)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,S=h.length;g<S;g++){let m=h[g],u=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,x=M;y<x;y+=3){let E=o.getX(y),w=o.getX(y+1),D=o.getX(y+2);s=hh(this,u,t,i,c,f,d,E,w,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=hh(this,r,t,i,c,f,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,S=h.length;g<S;g++){let m=h[g],u=r[m.materialIndex],v=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,x=M;y<x;y+=3){let E=y,w=y+1,D=y+2;s=hh(this,u,t,i,c,f,d,E,w,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let v=m,M=m+1,y=m+2;s=hh(this,r,t,i,c,f,d,v,M,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function cT(e,t,n,i,s,a,r,o){let l;if(t.side===Dn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ps,o),l===null)return null;uh.copy(o),uh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uh);return c<n.near||c>n.far?null:{distance:c,point:uh.clone(),object:e}}function hh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,rh),e.getVertexPosition(l,oh),e.getVertexPosition(c,lh);let f=cT(e,t,n,i,rh,oh,lh,Zx);if(f){let d=new K;ea.getBarycoord(Zx,rh,oh,lh,d),s&&(f.uv=ea.getInterpolatedAttribute(s,o,l,c,d,new he)),a&&(f.uv1=ea.getInterpolatedAttribute(a,o,l,c,d,new he)),r&&(f.normal=ea.getInterpolatedAttribute(r,o,l,c,d,new K),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new K,materialIndex:0};ea.getNormal(rh,oh,lh,h.normal),f.face=h,f.barycoord=d}return f}var mo=class e extends di{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(f,3)),this.setAttribute("uv",new hi(d,2));function g(S,m,u,v,M,y,x,E,w,D,T){let b=y/w,R=x/D,N=y/2,z=x/2,H=E/2,Z=w+1,j=D+1,ot=0,q=0,_t=new K;for(let Mt=0;Mt<j;Mt++){let vt=Mt*R-z;for(let Xt=0;Xt<Z;Xt++){let kt=Xt*b-N;_t[S]=kt*v,_t[m]=vt*M,_t[u]=H,c.push(_t.x,_t.y,_t.z),_t[S]=0,_t[m]=0,_t[u]=E>0?1:-1,f.push(_t.x,_t.y,_t.z),d.push(Xt/w),d.push(1-Mt/D),ot+=1}}for(let Mt=0;Mt<D;Mt++)for(let vt=0;vt<w;vt++){let Xt=h+vt+Z*Mt,kt=h+vt+Z*(Mt+1),Qt=h+(vt+1)+Z*(Mt+1),Zt=h+(vt+1)+Z*Mt;l.push(Xt,kt,Zt),l.push(kt,Qt,Zt),q+=6}o.addGroup(p,q,T),p+=q,h+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wa(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function bn(e){let t={};for(let n=0;n<e.length;n++){let i=Wa(e[n]);for(let s in i)t[s]=i[s]}return t}function uT(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function S0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var G1={clone:Wa,merge:bn},hT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends aa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hT,this.fragmentShader=fT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wa(t.uniforms),this.uniformsGroups=uT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},nc=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ta=new K,Kx=new he,Jx=new he,xn=class extends nc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ta.x,ta.y).multiplyScalar(-t/ta.z),ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ta.x,ta.y).multiplyScalar(-t/ta.z)}getViewSize(t,n){return this.getViewBounds(t,Kx,Jx),n.subVectors(Jx,Kx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Wl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ao=-90,ro=1,Eh=class extends Rn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(ao,ro,t,n);s.layers=this.layers,this.add(s);let a=new xn(ao,ro,t,n);a.layers=this.layers,this.add(a);let r=new xn(ao,ro,t,n);r.layers=this.layers,this.add(r);let o=new xn(ao,ro,t,n);o.layers=this.layers,this.add(o);let l=new xn(ao,ro,t,n);l.layers=this.layers,this.add(l);let c=new xn(ao,ro,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Kl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ic=class extends Qn{constructor(t=[],n=Ga,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends Hi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ic(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mo(5,5,5),a=new jn({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:vs});a.uniforms.tEquirect.value=n;let r=new Sn(s,a),o=n.minFilter;return n.minFilter===la&&(n.minFilter=Ti),new Eh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Pa=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dT={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dT)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Pa;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ha=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Wm=new K,pT=new K,mT=new Jt,Fi=class{constructor(t=new K(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Wm.subVectors(i,n).cross(pT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Wm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||mT.getNormalMatrix(t),s=this.coplanarPoint(Wm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ia=new po,gT=new he(.5,.5),fh=new K,vo=class{constructor(t=new Fi,n=new Fi,i=new Fi,s=new Fi,a=new Fi,r=new Fi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ei,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],d=a[5],h=a[6],p=a[7],g=a[8],S=a[9],m=a[10],u=a[11],v=a[12],M=a[13],y=a[14],x=a[15];if(s[0].setComponents(c-r,p-f,u-g,x-v).normalize(),s[1].setComponents(c+r,p+f,u+g,x+v).normalize(),s[2].setComponents(c+o,p+d,u+S,x+M).normalize(),s[3].setComponents(c-o,p-d,u-S,x-M).normalize(),i)s[4].setComponents(l,h,m,y).normalize(),s[5].setComponents(c-l,p-h,u-m,x-y).normalize();else if(s[4].setComponents(c-l,p-h,u-m,x-y).normalize(),n===Ei)s[5].setComponents(c+l,p+h,u+m,x+y).normalize();else if(n===Kl)s[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ia.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(t){Ia.center.set(0,0,0);let n=gT.distanceTo(t.center);return Ia.radius=.7071067811865476+n,Ia.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(fh.x=s.normal.x>0?t.max.x:t.min.x,fh.y=s.normal.y>0?t.max.y:t.min.y,fh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sc=class extends Qn{constructor(t,n,i=ca,s,a,r,o=fi,l=fi,c,f=co,d=1){if(f!==co&&f!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ac=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var rc=class e extends di{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=n/l,p=[],g=[],S=[],m=[];for(let u=0;u<f;u++){let v=u*h-r;for(let M=0;M<c;M++){let y=M*d-a;g.push(y,-v,0),S.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let M=v+c*u,y=v+c*(u+1),x=v+1+c*(u+1),E=v+1+c*u;p.push(M,y,E),p.push(y,x,E)}this.setIndex(p),this.setAttribute("position",new hi(g,3)),this.setAttribute("normal",new hi(S,3)),this.setAttribute("uv",new hi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var oc=class extends aa{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=m0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ah=class extends aa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=D1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wh=class extends aa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function vT(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Va=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends Va{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ym,endingEnd:Ym}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Zm:a=t,o=2*n-i;break;case Km:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zm:r=t,l=2*i-n;break;case Km:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),S=g*g,m=S*g,u=-h*m+2*h*S-h*g,v=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*g+1,M=(-1-p)*m+(1.5+p)*S+.5*g,y=p*m-p*S;for(let x=0;x!==o;++x)a[x]=u*r[f+x]+v*r[c+x]+M*r[l+x]+y*r[d+x];return a}},Rh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),d=1-f;for(let h=0;h!==o;++h)a[h]=r[c+h]*d+r[l+h]*f;return a}},Dh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dh(n,this.TimeBufferType),this.values=dh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:dh(t.times,Array),values:dh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Yl:n=this.InterpolantFactoryMethodDiscrete;break;case _h:n=this.InterpolantFactoryMethodLinear;break;case ph:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yl;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&vT(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ph,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let S=n[d+g];if(S!==n[h+g]||S!==n[p+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,h=r*i;for(let p=0;p!==i;++p)n[h+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=_h;var ra=class extends $n{constructor(t,n,i){super(t,n,i)}};ra.prototype.ValueTypeName="bool";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=Yl;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Uh.prototype.ValueTypeName="color";var Lh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Lh.prototype.ValueTypeName="number";var Nh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)gs.slerpFlat(a,0,r,c-o,r,c,l);return a}},lc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}};lc.prototype.ValueTypeName="quaternion";lc.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends $n{constructor(t,n,i){super(t,n,i)}};oa.prototype.ValueTypeName="string";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=Yl;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Ih.prototype.ValueTypeName="vector";var Oh=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X1=new Oh,Ph=class{constructor(t){this.manager=t!==void 0?t:X1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var cc=class extends Rn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var qm=new Ze,Qx=new K,jx=new K,jm=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Qx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qx),jx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(jx),n.updateMatrixWorld(),qm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qm,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ka=class extends nc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},$m=class extends jm{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uc=class extends cc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new $m}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},hc=class extends cc{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Bh=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var b0="\\[\\]\\.:\\/",yT=new RegExp("["+b0+"]","g"),E0="[^"+b0+"]",_T="[^"+b0.replace("\\.","")+"]",xT=/((?:WC+[\/:])*)/.source.replace("WC",E0),MT=/(WCOD+)?/.source.replace("WCOD",_T),ST=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",E0),bT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",E0),ET=new RegExp("^"+xT+MT+ST+bT+"$"),TT=["material","materials","bones","map"],t0=class{constructor(t,n,i){let s=i||Ie.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ie=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yT,"")}static parseTrackName(t){let n=ET.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);TT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=t0;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bR=new Float32Array(1);function T0(e,t,n,i){let s=AT(i);switch(n){case h0:return e*t;case d0:return e*t/s.components*s.byteLength;case jh:return e*t/s.components*s.byteLength;case p0:return e*t*2/s.components*s.byteLength;case $h:return e*t*2/s.components*s.byteLength;case f0:return e*t*3/s.components*s.byteLength;case mi:return e*t*4/s.components*s.byteLength;case tf:return e*t*4/s.components*s.byteLength;case pc:case mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gc:case vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nf:case af:return Math.max(e,16)*Math.max(t,8)/4;case ef:case sf:return Math.max(e,8)*Math.max(t,8)/2;case rf:case of:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ff:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case df:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case vf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case yf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _f:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Mf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bf:case Ef:case Tf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Af:case wf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Cf:case Rf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function AT(e){switch(e){case wi:case o0:return{byteLength:1,components:1};case yo:case l0:case _o:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case ca:case Kh:case Vi:return{byteLength:4,components:1};case c0:case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function pM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function CT(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,f);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],S=d[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++h,d[h]=S)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let S=d[p];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var RT=`#ifdef USE_ALPHAHASH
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
}`,$t={alphahash_fragment:RT,alphahash_pars_fragment:DT,alphamap_fragment:UT,alphamap_pars_fragment:LT,alphatest_fragment:NT,alphatest_pars_fragment:IT,aomap_fragment:OT,aomap_pars_fragment:PT,batching_pars_vertex:BT,batching_vertex:zT,begin_vertex:FT,beginnormal_vertex:HT,bsdfs:VT,iridescence_fragment:kT,bumpmap_pars_fragment:GT,clipping_planes_fragment:XT,clipping_planes_pars_fragment:WT,clipping_planes_pars_vertex:qT,clipping_planes_vertex:YT,color_fragment:ZT,color_pars_fragment:KT,color_pars_vertex:JT,color_vertex:QT,common:jT,cube_uv_reflection_fragment:$T,defaultnormal_vertex:tA,displacementmap_pars_vertex:eA,displacementmap_vertex:nA,emissivemap_fragment:iA,emissivemap_pars_fragment:sA,colorspace_fragment:aA,colorspace_pars_fragment:rA,envmap_fragment:oA,envmap_common_pars_fragment:lA,envmap_pars_fragment:cA,envmap_pars_vertex:uA,envmap_physical_pars_fragment:MA,envmap_vertex:hA,fog_vertex:fA,fog_pars_vertex:dA,fog_fragment:pA,fog_pars_fragment:mA,gradientmap_pars_fragment:gA,lightmap_pars_fragment:vA,lights_lambert_fragment:yA,lights_lambert_pars_fragment:_A,lights_pars_begin:xA,lights_toon_fragment:SA,lights_toon_pars_fragment:bA,lights_phong_fragment:EA,lights_phong_pars_fragment:TA,lights_physical_fragment:AA,lights_physical_pars_fragment:wA,lights_fragment_begin:CA,lights_fragment_maps:RA,lights_fragment_end:DA,logdepthbuf_fragment:UA,logdepthbuf_pars_fragment:LA,logdepthbuf_pars_vertex:NA,logdepthbuf_vertex:IA,map_fragment:OA,map_pars_fragment:PA,map_particle_fragment:BA,map_particle_pars_fragment:zA,metalnessmap_fragment:FA,metalnessmap_pars_fragment:HA,morphinstance_vertex:VA,morphcolor_vertex:kA,morphnormal_vertex:GA,morphtarget_pars_vertex:XA,morphtarget_vertex:WA,normal_fragment_begin:qA,normal_fragment_maps:YA,normal_pars_fragment:ZA,normal_pars_vertex:KA,normal_vertex:JA,normalmap_pars_fragment:QA,clearcoat_normal_fragment_begin:jA,clearcoat_normal_fragment_maps:$A,clearcoat_pars_fragment:t2,iridescence_pars_fragment:e2,opaque_fragment:n2,packing:i2,premultiplied_alpha_fragment:s2,project_vertex:a2,dithering_fragment:r2,dithering_pars_fragment:o2,roughnessmap_fragment:l2,roughnessmap_pars_fragment:c2,shadowmap_pars_fragment:u2,shadowmap_pars_vertex:h2,shadowmap_vertex:f2,shadowmask_pars_fragment:d2,skinbase_vertex:p2,skinning_pars_vertex:m2,skinning_vertex:g2,skinnormal_vertex:v2,specularmap_fragment:y2,specularmap_pars_fragment:_2,tonemapping_fragment:x2,tonemapping_pars_fragment:M2,transmission_fragment:S2,transmission_pars_fragment:b2,uv_pars_fragment:E2,uv_pars_vertex:T2,uv_vertex:A2,worldpos_vertex:w2,background_vert:C2,background_frag:R2,backgroundCube_vert:D2,backgroundCube_frag:U2,cube_vert:L2,cube_frag:N2,depth_vert:I2,depth_frag:O2,distanceRGBA_vert:P2,distanceRGBA_frag:B2,equirect_vert:z2,equirect_frag:F2,linedashed_vert:H2,linedashed_frag:V2,meshbasic_vert:k2,meshbasic_frag:G2,meshlambert_vert:X2,meshlambert_frag:W2,meshmatcap_vert:q2,meshmatcap_frag:Y2,meshnormal_vert:Z2,meshnormal_frag:K2,meshphong_vert:J2,meshphong_frag:Q2,meshphysical_vert:j2,meshphysical_frag:$2,meshtoon_vert:tw,meshtoon_frag:ew,points_vert:nw,points_frag:iw,shadow_vert:sw,shadow_frag:aw,sprite_vert:rw,sprite_frag:ow},At={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ki={basic:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:bn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:bn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:bn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ne(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:bn([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:bn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:bn([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:bn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:bn([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:bn([At.common,At.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:bn([At.lights,At.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Df={r:0,b:0,g:0},qa=new Ai,lw=new Ze;function cw(e,t,n,i,s,a,r){let o=new ne(0),l=a===!0?0:1,c,f,d=null,h=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?n:t).get(y)),y}function S(M){let y=!1,x=g(M);x===null?u(o,l):x&&x.isColor&&(u(x,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===fc)?(f===void 0&&(f=new Sn(new mo(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Wa(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),qa.copy(y.backgroundRotation),qa.x*=-1,qa.y*=-1,qa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qa.y*=-1,qa.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(lw.makeRotationFromEuler(qa)),f.material.toneMapped=fe.getTransfer(x.colorSpace)!==be,(d!==x||h!==x.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,d=x,h=x.version,p=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Sn(new rc(2,2),new jn({name:"BackgroundMaterial",uniforms:Wa(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=fe.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,p=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(Df,S0(e)),i.buffers.color.setClear(Df.r,Df.g,Df.b,y,r)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:S,addToRenderList:m,dispose:v}}function uw(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(b,R,N,z,H){let Z=!1,j=d(z,N,R);a!==j&&(a=j,c(a.object)),Z=p(b,z,N,H),Z&&g(b,z,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,y(b,R,N,z),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function f(b){return e.deleteVertexArray(b)}function d(b,R,N){let z=N.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let Z=H[R.id];Z===void 0&&(Z={},H[R.id]=Z);let j=Z[z];return j===void 0&&(j=h(l()),Z[z]=j),j}function h(b){let R=[],N=[],z=[];for(let H=0;H<n;H++)R[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,R,N,z){let H=a.attributes,Z=R.attributes,j=0,ot=N.getAttributes();for(let q in ot)if(ot[q].location>=0){let Mt=H[q],vt=Z[q];if(vt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),Mt===void 0||Mt.attribute!==vt||vt&&Mt.data!==vt.data)return!0;j++}return a.attributesNum!==j||a.index!==z}function g(b,R,N,z){let H={},Z=R.attributes,j=0,ot=N.getAttributes();for(let q in ot)if(ot[q].location>=0){let Mt=Z[q];Mt===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor));let vt={};vt.attribute=Mt,Mt&&Mt.data&&(vt.data=Mt.data),H[q]=vt,j++}a.attributes=H,a.attributesNum=j,a.index=z}function S(){let b=a.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function m(b){u(b,0)}function u(b,R){let N=a.newAttributes,z=a.enabledAttributes,H=a.attributeDivisors;N[b]=1,z[b]===0&&(e.enableVertexAttribArray(b),z[b]=1),H[b]!==R&&(e.vertexAttribDivisor(b,R),H[b]=R)}function v(){let b=a.newAttributes,R=a.enabledAttributes;for(let N=0,z=R.length;N<z;N++)R[N]!==b[N]&&(e.disableVertexAttribArray(N),R[N]=0)}function M(b,R,N,z,H,Z,j){j===!0?e.vertexAttribIPointer(b,R,N,H,Z):e.vertexAttribPointer(b,R,N,z,H,Z)}function y(b,R,N,z){S();let H=z.attributes,Z=N.getAttributes(),j=R.defaultAttributeValues;for(let ot in Z){let q=Z[ot];if(q.location>=0){let _t=H[ot];if(_t===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),_t!==void 0){let Mt=_t.normalized,vt=_t.itemSize,Xt=t.get(_t);if(Xt===void 0)continue;let kt=Xt.buffer,Qt=Xt.type,Zt=Xt.bytesPerElement,et=Qt===e.INT||Qt===e.UNSIGNED_INT||_t.gpuType===Kh;if(_t.isInterleavedBufferAttribute){let lt=_t.data,St=lt.stride,Bt=_t.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<q.locationSize;zt++)u(q.location+zt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);e.bindBuffer(e.ARRAY_BUFFER,kt);for(let zt=0;zt<q.locationSize;zt++)M(q.location+zt,vt/q.locationSize,Qt,Mt,St*Zt,(Bt+vt/q.locationSize*zt)*Zt,et)}else{if(_t.isInstancedBufferAttribute){for(let lt=0;lt<q.locationSize;lt++)u(q.location+lt,_t.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let lt=0;lt<q.locationSize;lt++)m(q.location+lt);e.bindBuffer(e.ARRAY_BUFFER,kt);for(let lt=0;lt<q.locationSize;lt++)M(q.location+lt,vt/q.locationSize,Qt,Mt,vt*Zt,vt/q.locationSize*lt*Zt,et)}}else if(j!==void 0){let Mt=j[ot];if(Mt!==void 0)switch(Mt.length){case 2:e.vertexAttrib2fv(q.location,Mt);break;case 3:e.vertexAttrib3fv(q.location,Mt);break;case 4:e.vertexAttrib4fv(q.location,Mt);break;default:e.vertexAttrib1fv(q.location,Mt)}}}}v()}function x(){D();for(let b in i){let R=i[b];for(let N in R){let z=R[N];for(let H in z)f(z[H].object),delete z[H];delete R[N]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let N in R){let z=R[N];for(let H in z)f(z[H].object),delete z[H];delete R[N]}delete i[b.id]}function w(b){for(let R in i){let N=i[R];if(N[b.id]===void 0)continue;let z=N[b.id];for(let H in z)f(z[H].object),delete z[H];delete N[b.id]}}function D(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:m,disableUnusedAttributes:v}}function hw(e,t,n){let i;function s(c){i=c}function a(c,f){e.drawArrays(i,c,f),n.update(f,i,1)}function r(c,f,d){d!==0&&(e.drawArraysInstanced(i,c,f,d),n.update(f,i,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];n.update(p,i,1)}function l(c,f,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],f[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,d);let g=0;for(let S=0;S<d;S++)g+=f[S]*h[S];n.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fw(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==mi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let D=w===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==wi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Vi&&!D)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,maxSamples:E}}function dw(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Fi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){n=f(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,u=e.get(d);if(!s||g===null||g.length===0||a&&!m)a?f(null):c();else{let v=a?0:i,M=v*4,y=u.clippingState||null;l.value=y,y=f(g,h,M,p);for(let x=0;x!==M;++x)y[x]=n[x];u.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,h,p,g){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let u=p+S*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,y=p;M!==S;++M,y+=4)r.copy(d[M]).applyMatrix4(v,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function pw(e){let t=new WeakMap;function n(r,o){return o===qh?r.mapping=Ga:o===Yh&&(r.mapping=Xa),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===qh||o===Yh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Th(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Eo=4,W1=[.125,.215,.35,.446,.526,.582],Ka=20,A0=new ka,q1=new ne,w0=null,C0=0,R0=0,D0=!1,Za=(1+Math.sqrt(5))/2,bo=1/Za,Y1=[new K(-Za,bo,0),new K(Za,bo,0),new K(-bo,0,Za),new K(bo,0,Za),new K(0,Za,-bo),new K(0,Za,bo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],mw=new K,Nf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=mw}=a;w0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),R0=this._renderer.getActiveMipmapLevel(),D0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(w0,C0,R0),this._renderer.xr.enabled=D0,t.scissorTest=!1,Uf(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ga||t.mapping===Xa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),w0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),R0=this._renderer.getActiveMipmapLevel(),D0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:_o,format:mi,colorSpace:Fa,depthBuffer:!1},s=Z1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Z1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gw(a)),this._blurMaterial=vw(a,t,n)}return s}_compileMaterial(t){let n=new Sn(this._lodPlanes[0],t);this._renderer.compile(n,A0)}_sceneToCubeUV(t,n,i,s,a){let l=new xn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(q1),d.toneMapping=ys,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let S=new $l({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new Sn(new mo,S),u=!1,v=t.background;v?v.isColor&&(S.color.copy(v),t.background=null,u=!0):(S.color.copy(q1),u=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[M],a.y,a.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[M]));let x=this._cubeSize;Uf(s,y*x,M>2?x:0,x,x),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=v}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Ga||t.mapping===Xa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=J1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Sn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Uf(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,A0)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Y1[(s-a-1)%Y1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Sn(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ka-1),S=a/g,m=isFinite(a)?1+Math.floor(f*S):Ka;m>Ka&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ka}`);let u=[],v=0;for(let w=0;w<Ka;++w){let D=w/S,T=Math.exp(-D*D/2);u.push(T),w===0?v+=T:w<m&&(v+=2*T)}for(let w=0;w<u.length;w++)u[w]=u[w]/v;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let y=this._sizeLods[s],x=3*y*(s>M-Eo?s-M+Eo:0),E=4*(this._cubeSize-y);Uf(n,x,E,3*y,2*y),l.setRenderTarget(n),l.render(d,A0)}};function gw(e){let t=[],n=[],i=[],s=e,a=e-Eo+1+W1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-Eo?l=W1[r-e+Eo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,g=6,S=3,m=2,u=1,v=new Float32Array(S*g*p),M=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,D=E>2?0:-1,T=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];v.set(T,S*g*E),M.set(h,m*g*E);let b=[E,E,E,E,E,E];y.set(b,u*g*E)}let x=new di;x.setAttribute("position",new Mn(v,S)),x.setAttribute("uv",new Mn(M,m)),x.setAttribute("faceIndex",new Mn(y,u)),t.push(x),s>Eo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Z1(e,t,n){let i=new Hi(e,t,n);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uf(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function vw(e,t,n){let i=new Float32Array(Ka),s=new K(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:H0(),fragmentShader:`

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
	`}function yw(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qh||l===Yh,f=l===Ga||l===Xa;if(c||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new Nf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Nf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function _w(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function xw(e,t,n,i){let s={},a=new WeakMap;function r(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete s[h.id];let p=a.get(h);p&&(t.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,n.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,S=0;if(p!==null){let v=p.array;S=p.version;for(let M=0,y=v.length;M<y;M+=3){let x=v[M+0],E=v[M+1],w=v[M+2];h.push(x,E,E,w,w,x)}}else if(g!==void 0){let v=g.array;S=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let x=M+0,E=M+1,w=M+2;h.push(x,E,E,w,w,x)}}else return;let m=new(M0(h)?ec:tc)(h,1);m.version=S;let u=a.get(d);u&&t.remove(u),a.set(d,m)}function f(d){let h=a.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function Mw(e,t,n){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,a,h*r),n.update(p,i,1)}function c(h,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,h*r,g),n.update(p,i,g))}function f(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];n.update(m,i,1)}function d(h,p,g,S){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)c(h[u]/r,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,S,0,g);let u=0;for(let v=0;v<g;v++)u+=p[v]*S[v];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Sw(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function bw(e,t,n){let i=new WeakMap,s=new ke;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==d){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),S===!0&&(M=3);let y=o.attributes.position.count*M,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*x*4*d),w=new Ql(E,y,x,d);w.type=Vi,w.needsUpdate=!0;let D=M*4;for(let b=0;b<d;b++){let R=m[b],N=u[b],z=v[b],H=y*x*4*b;for(let Z=0;Z<R.count;Z++){let j=Z*D;p===!0&&(s.fromBufferAttribute(R,Z),E[H+j+0]=s.x,E[H+j+1]=s.y,E[H+j+2]=s.z,E[H+j+3]=0),g===!0&&(s.fromBufferAttribute(N,Z),E[H+j+4]=s.x,E[H+j+5]=s.y,E[H+j+6]=s.z,E[H+j+7]=0),S===!0&&(s.fromBufferAttribute(z,Z),E[H+j+8]=s.x,E[H+j+9]=s.y,E[H+j+10]=s.z,E[H+j+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:w,size:new he(y,x)},i.set(o,h),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function Ew(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var mM=new Qn,Q1=new sc(1,1),gM=new Ql,vM=new Sh,yM=new ic,j1=[],$1=[],tM=new Float32Array(16),eM=new Float32Array(9),nM=new Float32Array(4);function wo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=j1[s];if(a===void 0&&(a=new Float32Array(s),j1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function If(e,t){let n=$1[t];n===void 0&&(n=new Int32Array(t),$1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Tw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Aw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function ww(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function Cw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function Rw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;nM.set(i),e.uniformMatrix2fv(this.addr,!1,nM),an(n,i)}}function Dw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;eM.set(i),e.uniformMatrix3fv(this.addr,!1,eM),an(n,i)}}function Uw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;tM.set(i),e.uniformMatrix4fv(this.addr,!1,tM),an(n,i)}}function Lw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Nw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Iw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Ow(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function Pw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function zw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function Fw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function Hw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(Q1.compareFunction=g0,a=Q1):a=mM,n.setTexture2D(t||a,s)}function Vw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||vM,s)}function kw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||yM,s)}function Gw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||gM,s)}function Xw(e){switch(e){case 5126:return Tw;case 35664:return Aw;case 35665:return ww;case 35666:return Cw;case 35674:return Rw;case 35675:return Dw;case 35676:return Uw;case 5124:case 35670:return Lw;case 35667:case 35671:return Nw;case 35668:case 35672:return Iw;case 35669:case 35673:return Ow;case 5125:return Pw;case 36294:return Bw;case 36295:return zw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return kw;case 36289:case 36303:case 36311:case 36292:return Gw}}function Ww(e,t){e.uniform1fv(this.addr,t)}function qw(e,t){let n=wo(t,this.size,2);e.uniform2fv(this.addr,n)}function Yw(e,t){let n=wo(t,this.size,3);e.uniform3fv(this.addr,n)}function Zw(e,t){let n=wo(t,this.size,4);e.uniform4fv(this.addr,n)}function Kw(e,t){let n=wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Jw(e,t){let n=wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qw(e,t){let n=wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function jw(e,t){e.uniform1iv(this.addr,t)}function $w(e,t){e.uniform2iv(this.addr,t)}function tC(e,t){e.uniform3iv(this.addr,t)}function eC(e,t){e.uniform4iv(this.addr,t)}function nC(e,t){e.uniform1uiv(this.addr,t)}function iC(e,t){e.uniform2uiv(this.addr,t)}function sC(e,t){e.uniform3uiv(this.addr,t)}function aC(e,t){e.uniform4uiv(this.addr,t)}function rC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||mM,a[r])}function oC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||vM,a[r])}function lC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||yM,a[r])}function cC(e,t,n){let i=this.cache,s=t.length,a=If(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||gM,a[r])}function uC(e){switch(e){case 5126:return Ww;case 35664:return qw;case 35665:return Yw;case 35666:return Zw;case 35674:return Kw;case 35675:return Jw;case 35676:return Qw;case 5124:case 35670:return jw;case 35667:case 35671:return $w;case 35668:case 35672:return tC;case 35669:case 35673:return eC;case 5125:return nC;case 36294:return iC;case 36295:return sC;case 36296:return aC;case 35678:case 36198:case 36298:case 36306:case 35682:return rC;case 35679:case 36299:case 36307:return oC;case 35680:case 36300:case 36308:case 36293:return lC;case 36289:case 36303:case 36311:case 36292:return cC}}var L0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Xw(n.type)}},N0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=uC(n.type)}},I0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},U0=/(\w+)(\])?(\[|\.)?/g;function iM(e,t){e.seq.push(t),e.map[t.id]=t}function hC(e,t,n){let i=e.name,s=i.length;for(U0.lastIndex=0;;){let a=U0.exec(i),r=U0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){iM(n,c===void 0?new L0(o,e,t):new N0(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new I0(o),iM(n,d)),n=d}}}var To=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);hC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function sM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var fC=37297,dC=0;function pC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var aM=new Jt;function mC(e){fe._getMatrix(aM,fe.workingColorSpace,e);let t=`mat3( ${aM.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(e)){case Zl:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+pC(e.getShaderSource(t),o)}else return a}function gC(e,t){let n=mC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function vC(e,t){let n;switch(t){case S1:n="Linear";break;case b1:n="Reinhard";break;case E1:n="Cineon";break;case T1:n="ACESFilmic";break;case w1:n="AgX";break;case C1:n="Neutral";break;case A1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lf=new K;function yC(){fe.getLuminanceCoefficients(Lf);let e=Lf.x.toFixed(4),t=Lf.y.toFixed(4),n=Lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}function wC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===n0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===e1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function CC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ga:case Xa:t="ENVMAP_TYPE_CUBE";break;case fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function RC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Xa:t="ENVMAP_MODE_REFRACTION";break}return t}function DC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case x1:t="ENVMAP_BLENDING_MIX";break;case M1:t="ENVMAP_BLENDING_ADD";break}return t}function UC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function LC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=wC(n),c=CC(n),f=RC(n),d=DC(n),h=UC(n),p=_C(n),g=xC(a),S=s.createProgram(),m,u,v=n.glslVersion?"#version "+n.glslVersion+`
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
`+u);let M=v+m+r,y=v+u+o,x=sM(s,s.VERTEX_SHADER,M),E=sM(s,s.FRAGMENT_SHADER,y);s.attachShader(S,x),s.attachShader(S,E),n.index0AttributeName!==void 0?s.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function w(R){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(S)||"",z=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(E)||"",Z=N.trim(),j=z.trim(),ot=H.trim(),q=!0,_t=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,S,x,E);else{let Mt=rM(s,x,"vertex"),vt=rM(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Z+`
`+Mt+`
`+vt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(j===""||ot==="")&&(_t=!1);_t&&(R.diagnostics={runnable:q,programLog:Z,vertexShader:{log:j,prefix:m},fragmentShader:{log:ot,prefix:u}})}s.deleteShader(x),s.deleteShader(E),D=new To(s,S),T=MC(s,S)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(S,fC)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dC++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=x,this.fragmentShader=E,this}var NC=0,P0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new B0(t),n.set(t,i)),i}},B0=class{constructor(t){this.id=NC++,this.code=t,this.usedTimes=0}};function IC(e,t,n,i,s,a,r){let o=new jl,l=new P0,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,R,N,z){let H=N.fog,Z=z.geometry,j=T.isMeshStandardMaterial?N.environment:null,ot=(T.isMeshStandardMaterial?n:t).get(T.envMap||j),q=ot&&ot.mapping===fc?ot.image.height:null,_t=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=Mt!==void 0?Mt.length:0,Xt=0;Z.morphAttributes.position!==void 0&&(Xt=1),Z.morphAttributes.normal!==void 0&&(Xt=2),Z.morphAttributes.color!==void 0&&(Xt=3);let kt,Qt,Zt,et;if(_t){let le=ki[_t];kt=le.vertexShader,Qt=le.fragmentShader}else kt=T.vertexShader,Qt=T.fragmentShader,l.update(T),Zt=l.getVertexShaderID(T),et=l.getFragmentShaderID(T);let lt=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,Kt=!!T.map,Ee=!!T.matcap,I=!!ot,de=!!T.aoMap,Gt=!!T.lightMap,Ft=!!T.bumpMap,Ct=!!T.normalMap,pe=!!T.displacementMap,Rt=!!T.emissiveMap,Wt=!!T.metalnessMap,_e=!!T.roughnessMap,we=T.anisotropy>0,U=T.clearcoat>0,A=T.dispersion>0,G=T.iridescence>0,nt=T.sheen>0,ht=T.transmission>0,$=we&&!!T.anisotropyMap,Pt=U&&!!T.clearcoatMap,xt=U&&!!T.clearcoatNormalMap,Dt=U&&!!T.clearcoatRoughnessMap,B=G&&!!T.iridescenceMap,X=G&&!!T.iridescenceThicknessMap,at=nt&&!!T.sheenColorMap,Et=nt&&!!T.sheenRoughnessMap,yt=!!T.specularMap,ct=!!T.specularColorMap,Ut=!!T.specularIntensityMap,P=ht&&!!T.transmissionMap,it=ht&&!!T.thicknessMap,ft=!!T.gradientMap,Tt=!!T.alphaMap,st=T.alphaTest>0,tt=!!T.alphaHash,wt=!!T.extensions,Ht=ys;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ht=e.toneMapping);let xe={shaderID:_t,shaderType:T.type,shaderName:T.name,vertexShader:kt,fragmentShader:Qt,defines:T.defines,customVertexShaderID:Zt,customFragmentShaderID:et,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Fa,alphaToCoverage:!!T.alphaToCoverage,map:Kt,matcap:Ee,envMap:I,envMapMode:I&&ot.mapping,envMapCubeUVHeight:q,aoMap:de,lightMap:Gt,bumpMap:Ft,normalMap:Ct,displacementMap:h&&pe,emissiveMap:Rt,normalMapObjectSpace:Ct&&T.normalMapType===L1,normalMapTangentSpace:Ct&&T.normalMapType===m0,metalnessMap:Wt,roughnessMap:_e,anisotropy:we,anisotropyMap:$,clearcoat:U,clearcoatMap:Pt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Dt,dispersion:A,iridescence:G,iridescenceMap:B,iridescenceThicknessMap:X,sheen:nt,sheenColorMap:at,sheenRoughnessMap:Et,specularMap:yt,specularColorMap:ct,specularIntensityMap:Ut,transmission:ht,transmissionMap:P,thicknessMap:it,gradientMap:ft,opaque:T.transparent===!1&&T.blending===Ba&&T.alphaToCoverage===!1,alphaMap:Tt,alphaTest:st,alphaHash:tt,combine:T.combine,mapUv:Kt&&S(T.map.channel),aoMapUv:de&&S(T.aoMap.channel),lightMapUv:Gt&&S(T.lightMap.channel),bumpMapUv:Ft&&S(T.bumpMap.channel),normalMapUv:Ct&&S(T.normalMap.channel),displacementMapUv:pe&&S(T.displacementMap.channel),emissiveMapUv:Rt&&S(T.emissiveMap.channel),metalnessMapUv:Wt&&S(T.metalnessMap.channel),roughnessMapUv:_e&&S(T.roughnessMap.channel),anisotropyMapUv:$&&S(T.anisotropyMap.channel),clearcoatMapUv:Pt&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:X&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:at&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:Et&&S(T.sheenRoughnessMap.channel),specularMapUv:yt&&S(T.specularMap.channel),specularColorMapUv:ct&&S(T.specularColorMap.channel),specularIntensityMapUv:Ut&&S(T.specularIntensityMap.channel),transmissionMapUv:P&&S(T.transmissionMap.channel),thicknessMapUv:it&&S(T.thicknessMap.channel),alphaMapUv:Tt&&S(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ct||we),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Kt||Tt),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Kt&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===be,decodeVideoTextureEmissive:Rt&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===be,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pn,flipSided:T.side===Dn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:wt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&T.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function u(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)b.push(R),b.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(v(b,T),M(b,T),b.push(e.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function v(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let b=g[T.type],R;if(b){let N=ki[b];R=G1.clone(N.uniforms)}else R=T.uniforms;return R}function x(T,b){let R;for(let N=0,z=f.length;N<z;N++){let H=f[N];if(H.cacheKey===b){R=H,++R.usedTimes;break}}return R===void 0&&(R=new LC(e,b,T,a),f.push(R)),R}function E(T){if(--T.usedTimes===0){let b=f.indexOf(T);f[b]=f[f.length-1],f.pop(),T.destroy()}}function w(T){l.remove(T)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:x,releaseProgram:E,releaseShaderCache:w,programs:f,dispose:D}}function OC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function PC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function hM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function fM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,h,p,g,S,m){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:S,group:m},e[t]=u):(u.id=d.id,u.object=d,u.geometry=h,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=S,u.group=m),t++,u}function o(d,h,p,g,S,m){let u=r(d,h,p,g,S,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,h,p,g,S,m){let u=r(d,h,p,g,S,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,h){n.length>1&&n.sort(d||PC),i.length>1&&i.sort(h||hM),s.length>1&&s.sort(h||hM)}function f(){for(let d=t,h=e.length;d<h;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:f,sort:c}}function BC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new fM,e.set(i,[r])):s>=a.length?(r=new fM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function zC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new K,color:new ne};break;case"SpotLight":n={position:new K,direction:new K,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new K,color:new ne,distance:0,decay:0};break;case"HemisphereLight":n={direction:new K,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":n={color:new ne,position:new K,halfWidth:new K,halfHeight:new K};break}return e[t.id]=n,n}}}function FC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var HC=0;function VC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function kC(e){let t=new zC,n=FC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let s=new K,a=new Ze,r=new Ze;function o(c){let f=0,d=0,h=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,S=0,m=0,u=0,v=0,M=0,y=0,x=0,E=0,w=0;c.sort(VC);for(let T=0,b=c.length;T<b;T++){let R=c[T],N=R.color,z=R.intensity,H=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=N.r*z,d+=N.g*z,h+=N.b*z;else if(R.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(R.sh.coefficients[j],z);w++}else if(R.isDirectionalLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,q=n.get(R);q.shadowIntensity=ot.intensity,q.shadowBias=ot.bias,q.shadowNormalBias=ot.normalBias,q.shadowRadius=ot.radius,q.shadowMapSize=ot.mapSize,i.directionalShadow[p]=q,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=R.shadow.matrix,v++}i.directional[p]=j,p++}else if(R.isSpotLight){let j=t.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(N).multiplyScalar(z),j.distance=H,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,i.spot[S]=j;let ot=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,ot.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[S]=ot.matrix,R.castShadow){let q=n.get(R);q.shadowIntensity=ot.intensity,q.shadowBias=ot.bias,q.shadowNormalBias=ot.normalBias,q.shadowRadius=ot.radius,q.shadowMapSize=ot.mapSize,i.spotShadow[S]=q,i.spotShadowMap[S]=Z,y++}S++}else if(R.isRectAreaLight){let j=t.get(R);j.color.copy(N).multiplyScalar(z),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=j,m++}else if(R.isPointLight){let j=t.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let ot=R.shadow,q=n.get(R);q.shadowIntensity=ot.intensity,q.shadowBias=ot.bias,q.shadowNormalBias=ot.normalBias,q.shadowRadius=ot.radius,q.shadowMapSize=ot.mapSize,q.shadowCameraNear=ot.camera.near,q.shadowCameraFar=ot.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=j,g++}else if(R.isHemisphereLight){let j=t.get(R);j.skyColor.copy(R.color).multiplyScalar(z),j.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[u]=j,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==v||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==x||D.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,D.directionalLength=p,D.pointLength=g,D.spotLength=S,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=v,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=x,D.numLightProbes=w,i.version=HC++)}function l(c,f){let d=0,h=0,p=0,g=0,S=0,m=f.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){let M=c[u];if(M.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let y=i.hemi[S];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:i}}function dM(e){let t=new kC(e),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function a(f){n.push(f)}function r(f){i.push(f)}function o(){t.setup(n)}function l(f){t.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function GC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new dM(e),t.set(s,[o])):a>=r.length?(o=new dM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var XC=`void main() {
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
}`;function qC(e,t,n){let i=new vo,s=new he,a=new he,r=new ke,o=new Ah({depthPacking:U1}),l=new wh,c={},f=n.maxTextureSize,d={[ps]:Dn,[Dn]:ps,[Pn]:Pn},h=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:XC,fragmentShader:WC}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Sn(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n0;let u=this.type;this.render=function(E,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),b=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),N=e.state;N.setBlending(vs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=u!==pi&&this.type===pi,H=u===pi&&this.type!==pi;for(let Z=0,j=E.length;Z<j;Z++){let ot=E[Z],q=ot.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let _t=q.getFrameExtents();if(s.multiply(_t),a.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/_t.x),s.x=a.x*_t.x,q.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/_t.y),s.y=a.y*_t.y,q.mapSize.y=a.y)),q.map===null||z===!0||H===!0){let vt=this.type!==pi?{minFilter:fi,magFilter:fi}:{};q.map!==null&&q.map.dispose(),q.map=new Hi(s.x,s.y,vt),q.map.texture.name=ot.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let Mt=q.getViewportCount();for(let vt=0;vt<Mt;vt++){let Xt=q.getViewport(vt);r.set(a.x*Xt.x,a.y*Xt.y,a.x*Xt.z,a.y*Xt.w),N.viewport(r),q.updateMatrices(ot,vt),i=q.getFrustum(),y(w,D,q.camera,ot,this.type)}q.isPointLightShadow!==!0&&this.type===pi&&v(q,D),q.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(T,b,R)};function v(E,w){let D=t.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(w,null,D,h,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(w,null,D,p,S,null)}function M(E,w,D,T){let b=null,R=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=D.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=b.uuid,z=w.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Z=H[z];Z===void 0&&(Z=b.clone(),H[z]=Z,w.addEventListener("dispose",x)),b=Z}if(b.visible=w.visible,b.wireframe=w.wireframe,T===pi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=e.properties.get(b);N.light=D}return b}function y(E,w,D,T,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===pi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let z=t.update(E),H=E.material;if(Array.isArray(H)){let Z=z.groups;for(let j=0,ot=Z.length;j<ot;j++){let q=Z[j],_t=H[q.materialIndex];if(_t&&_t.visible){let Mt=M(E,_t,T,b);E.onBeforeShadow(e,E,w,D,z,Mt,q),e.renderBufferDirect(D,null,z,Mt,E,q),E.onAfterShadow(e,E,w,D,z,Mt,q)}}}else if(H.visible){let Z=M(E,H,T,b);E.onBeforeShadow(e,E,w,D,z,Z,null),e.renderBufferDirect(D,null,z,Z,E,null),E.onAfterShadow(e,E,w,D,z,Z,null)}}let N=E.children;for(let z=0,H=N.length;z<H;z++)y(N[z],w,D,T,b)}function x(E){E.target.removeEventListener("dispose",x);for(let D in c){let T=c[D],b=E.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var YC={[zh]:Fh,[Hh]:Gh,[Vh]:Xh,[za]:kh,[Fh]:zh,[Gh]:Hh,[Xh]:Vh,[kh]:za};function ZC(e,t){function n(){let P=!1,it=new ke,ft=null,Tt=new ke(0,0,0,0);return{setMask:function(st){ft!==st&&!P&&(e.colorMask(st,st,st,st),ft=st)},setLocked:function(st){P=st},setClear:function(st,tt,wt,Ht,xe){xe===!0&&(st*=Ht,tt*=Ht,wt*=Ht),it.set(st,tt,wt,Ht),Tt.equals(it)===!1&&(e.clearColor(st,tt,wt,Ht),Tt.copy(it))},reset:function(){P=!1,ft=null,Tt.set(-1,0,0,0)}}}function i(){let P=!1,it=!1,ft=null,Tt=null,st=null;return{setReversed:function(tt){if(it!==tt){let wt=t.get("EXT_clip_control");tt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),it=tt;let Ht=st;st=null,this.setClear(Ht)}},getReversed:function(){return it},setTest:function(tt){tt?lt(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(tt){ft!==tt&&!P&&(e.depthMask(tt),ft=tt)},setFunc:function(tt){if(it&&(tt=YC[tt]),Tt!==tt){switch(tt){case zh:e.depthFunc(e.NEVER);break;case Fh:e.depthFunc(e.ALWAYS);break;case Hh:e.depthFunc(e.LESS);break;case za:e.depthFunc(e.LEQUAL);break;case Vh:e.depthFunc(e.EQUAL);break;case kh:e.depthFunc(e.GEQUAL);break;case Gh:e.depthFunc(e.GREATER);break;case Xh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Tt=tt}},setLocked:function(tt){P=tt},setClear:function(tt){st!==tt&&(it&&(tt=1-tt),e.clearDepth(tt),st=tt)},reset:function(){P=!1,ft=null,Tt=null,st=null,it=!1}}}function s(){let P=!1,it=null,ft=null,Tt=null,st=null,tt=null,wt=null,Ht=null,xe=null;return{setTest:function(le){P||(le?lt(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(le){it!==le&&!P&&(e.stencilMask(le),it=le)},setFunc:function(le,vi,Ce){(ft!==le||Tt!==vi||st!==Ce)&&(e.stencilFunc(le,vi,Ce),ft=le,Tt=vi,st=Ce)},setOp:function(le,vi,Ce){(tt!==le||wt!==vi||Ht!==Ce)&&(e.stencilOp(le,vi,Ce),tt=le,wt=vi,Ht=Ce)},setLocked:function(le){P=le},setClear:function(le){xe!==le&&(e.clearStencil(le),xe=le)},reset:function(){P=!1,it=null,ft=null,Tt=null,st=null,tt=null,wt=null,Ht=null,xe=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,p=[],g=null,S=!1,m=null,u=null,v=null,M=null,y=null,x=null,E=null,w=new ne(0,0,0),D=0,T=!1,b=null,R=null,N=null,z=null,H=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ot=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=ot>=1):q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=ot>=2);let _t=null,Mt={},vt=e.getParameter(e.SCISSOR_BOX),Xt=e.getParameter(e.VIEWPORT),kt=new ke().fromArray(vt),Qt=new ke().fromArray(Xt);function Zt(P,it,ft,Tt){let st=new Uint8Array(4),tt=e.createTexture();e.bindTexture(P,tt),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let wt=0;wt<ft;wt++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(it,0,e.RGBA,1,1,Tt,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(it+wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return tt}let et={};et[e.TEXTURE_2D]=Zt(e.TEXTURE_2D,e.TEXTURE_2D,1),et[e.TEXTURE_CUBE_MAP]=Zt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[e.TEXTURE_2D_ARRAY]=Zt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),et[e.TEXTURE_3D]=Zt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(za),Ft(!1),Ct(e0),lt(e.CULL_FACE),de(vs);function lt(P){f[P]!==!0&&(e.enable(P),f[P]=!0)}function St(P){f[P]!==!1&&(e.disable(P),f[P]=!1)}function Bt(P,it){return d[P]!==it?(e.bindFramebuffer(P,it),d[P]=it,P===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=it),P===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(P,it){let ft=p,Tt=!1;if(P){ft=h.get(it),ft===void 0&&(ft=[],h.set(it,ft));let st=P.textures;if(ft.length!==st.length||ft[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,wt=st.length;tt<wt;tt++)ft[tt]=e.COLOR_ATTACHMENT0+tt;ft.length=st.length,Tt=!0}}else ft[0]!==e.BACK&&(ft[0]=e.BACK,Tt=!0);Tt&&e.drawBuffers(ft)}function Kt(P){return g!==P?(e.useProgram(P),g=P,!0):!1}let Ee={[ia]:e.FUNC_ADD,[i1]:e.FUNC_SUBTRACT,[s1]:e.FUNC_REVERSE_SUBTRACT};Ee[a1]=e.MIN,Ee[r1]=e.MAX;let I={[o1]:e.ZERO,[l1]:e.ONE,[c1]:e.SRC_COLOR,[mh]:e.SRC_ALPHA,[m1]:e.SRC_ALPHA_SATURATE,[d1]:e.DST_COLOR,[h1]:e.DST_ALPHA,[u1]:e.ONE_MINUS_SRC_COLOR,[gh]:e.ONE_MINUS_SRC_ALPHA,[p1]:e.ONE_MINUS_DST_COLOR,[f1]:e.ONE_MINUS_DST_ALPHA,[g1]:e.CONSTANT_COLOR,[v1]:e.ONE_MINUS_CONSTANT_COLOR,[y1]:e.CONSTANT_ALPHA,[_1]:e.ONE_MINUS_CONSTANT_ALPHA};function de(P,it,ft,Tt,st,tt,wt,Ht,xe,le){if(P===vs){S===!0&&(St(e.BLEND),S=!1);return}if(S===!1&&(lt(e.BLEND),S=!0),P!==n1){if(P!==m||le!==T){if((u!==ia||y!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,y=ia),le)switch(P){case Ba:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i0:e.blendFunc(e.ONE,e.ONE);break;case s0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case a0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case i0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case s0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}v=null,M=null,x=null,E=null,w.set(0,0,0),D=0,m=P,T=le}return}st=st||it,tt=tt||ft,wt=wt||Tt,(it!==u||st!==y)&&(e.blendEquationSeparate(Ee[it],Ee[st]),u=it,y=st),(ft!==v||Tt!==M||tt!==x||wt!==E)&&(e.blendFuncSeparate(I[ft],I[Tt],I[tt],I[wt]),v=ft,M=Tt,x=tt,E=wt),(Ht.equals(w)===!1||xe!==D)&&(e.blendColor(Ht.r,Ht.g,Ht.b,xe),w.copy(Ht),D=xe),m=P,T=!1}function Gt(P,it){P.side===Pn?St(e.CULL_FACE):lt(e.CULL_FACE);let ft=P.side===Dn;it&&(ft=!ft),Ft(ft),P.blending===Ba&&P.transparent===!1?de(vs):de(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let Tt=P.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Rt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(P){b!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),b=P)}function Ct(P){P!==$x?(lt(e.CULL_FACE),P!==R&&(P===e0?e.cullFace(e.BACK):P===t1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),R=P}function pe(P){P!==N&&(j&&e.lineWidth(P),N=P)}function Rt(P,it,ft){P?(lt(e.POLYGON_OFFSET_FILL),(z!==it||H!==ft)&&(e.polygonOffset(it,ft),z=it,H=ft)):St(e.POLYGON_OFFSET_FILL)}function Wt(P){P?lt(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function _e(P){P===void 0&&(P=e.TEXTURE0+Z-1),_t!==P&&(e.activeTexture(P),_t=P)}function we(P,it,ft){ft===void 0&&(_t===null?ft=e.TEXTURE0+Z-1:ft=_t);let Tt=Mt[ft];Tt===void 0&&(Tt={type:void 0,texture:void 0},Mt[ft]=Tt),(Tt.type!==P||Tt.texture!==it)&&(_t!==ft&&(e.activeTexture(ft),_t=ft),e.bindTexture(P,it||et[P]),Tt.type=P,Tt.texture=it)}function U(){let P=Mt[_t];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Dt(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function B(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function at(P){kt.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),kt.copy(P))}function Et(P){Qt.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Qt.copy(P))}function yt(P,it){let ft=c.get(it);ft===void 0&&(ft=new WeakMap,c.set(it,ft));let Tt=ft.get(P);Tt===void 0&&(Tt=e.getUniformBlockIndex(it,P.name),ft.set(P,Tt))}function ct(P,it){let Tt=c.get(it).get(P);l.get(it)!==Tt&&(e.uniformBlockBinding(it,Tt,P.__bindingPointIndex),l.set(it,Tt))}function Ut(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},_t=null,Mt={},d={},h=new WeakMap,p=[],g=null,S=!1,m=null,u=null,v=null,M=null,y=null,x=null,E=null,w=new ne(0,0,0),D=0,T=!1,b=null,R=null,N=null,z=null,H=null,kt.set(0,0,e.canvas.width,e.canvas.height),Qt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:St,bindFramebuffer:Bt,drawBuffers:zt,useProgram:Kt,setBlending:de,setMaterial:Gt,setFlipSided:Ft,setCullFace:Ct,setLineWidth:pe,setPolygonOffset:Rt,setScissorTest:Wt,activeTexture:_e,bindTexture:we,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:B,texImage3D:X,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:xt,texStorage3D:Dt,texSubImage2D:nt,texSubImage3D:ht,compressedTexSubImage2D:$,compressedTexSubImage3D:Pt,scissor:at,viewport:Et,reset:Ut}}function KC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return p?new OffscreenCanvas(U,A):Jl("canvas")}function S(U,A,G){let nt=1,ht=we(U);if((ht.width>G||ht.height>G)&&(nt=G/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let $=Math.floor(nt*ht.width),Pt=Math.floor(nt*ht.height);d===void 0&&(d=g($,Pt));let xt=A?g($,Pt):d;return xt.width=$,xt.height=Pt,xt.getContext("2d").drawImage(U,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+$+"x"+Pt+")."),xt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function m(U){return U.generateMipmaps}function u(U){e.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(U,A,G,nt,ht=!1){if(U!==null){if(e[U]!==void 0)return e[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let $=A;if(A===e.RED&&(G===e.FLOAT&&($=e.R32F),G===e.HALF_FLOAT&&($=e.R16F),G===e.UNSIGNED_BYTE&&($=e.R8)),A===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.R8UI),G===e.UNSIGNED_SHORT&&($=e.R16UI),G===e.UNSIGNED_INT&&($=e.R32UI),G===e.BYTE&&($=e.R8I),G===e.SHORT&&($=e.R16I),G===e.INT&&($=e.R32I)),A===e.RG&&(G===e.FLOAT&&($=e.RG32F),G===e.HALF_FLOAT&&($=e.RG16F),G===e.UNSIGNED_BYTE&&($=e.RG8)),A===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RG8UI),G===e.UNSIGNED_SHORT&&($=e.RG16UI),G===e.UNSIGNED_INT&&($=e.RG32UI),G===e.BYTE&&($=e.RG8I),G===e.SHORT&&($=e.RG16I),G===e.INT&&($=e.RG32I)),A===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGB8UI),G===e.UNSIGNED_SHORT&&($=e.RGB16UI),G===e.UNSIGNED_INT&&($=e.RGB32UI),G===e.BYTE&&($=e.RGB8I),G===e.SHORT&&($=e.RGB16I),G===e.INT&&($=e.RGB32I)),A===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGBA8UI),G===e.UNSIGNED_SHORT&&($=e.RGBA16UI),G===e.UNSIGNED_INT&&($=e.RGBA32UI),G===e.BYTE&&($=e.RGBA8I),G===e.SHORT&&($=e.RGBA16I),G===e.INT&&($=e.RGBA32I)),A===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),A===e.RGBA){let Pt=ht?Zl:fe.getTransfer(nt);G===e.FLOAT&&($=e.RGBA32F),G===e.HALF_FLOAT&&($=e.RGBA16F),G===e.UNSIGNED_BYTE&&($=Pt===be?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(U,A){let G;return U?A===null||A===ca||A===xo?G=e.DEPTH24_STENCIL8:A===Vi?G=e.DEPTH32F_STENCIL8:A===yo&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ca||A===xo?G=e.DEPTH_COMPONENT24:A===Vi?G=e.DEPTH_COMPONENT32F:A===yo&&(G=e.DEPTH_COMPONENT16),G}function x(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==fi&&U.minFilter!==Ti?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function E(U){let A=U.target;A.removeEventListener("dispose",E),D(A),A.isVideoTexture&&f.delete(A)}function w(U){let A=U.target;A.removeEventListener("dispose",w),b(A)}function D(U){let A=i.get(U);if(A.__webglInit===void 0)return;let G=U.source,nt=h.get(G);if(nt){let ht=nt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&T(U),Object.keys(nt).length===0&&h.delete(G)}i.remove(U)}function T(U){let A=i.get(U);e.deleteTexture(A.__webglTexture);let G=U.source,nt=h.get(G);delete nt[A.__cacheKey],r.memory.textures--}function b(U){let A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let ht=0;ht<A.__webglFramebuffer[nt].length;ht++)e.deleteFramebuffer(A.__webglFramebuffer[nt][ht]);else e.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)e.deleteFramebuffer(A.__webglFramebuffer[nt]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=U.textures;for(let nt=0,ht=G.length;nt<ht;nt++){let $=i.get(G[nt]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[nt])}i.remove(U)}let R=0;function N(){R=0}function z(){let U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function H(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function Z(U,A){let G=i.get(U);if(U.isVideoTexture&&Wt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(G,U,A);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+A)}function j(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){et(G,U,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+A)}function ot(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){et(G,U,A);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+A)}function q(U,A){let G=i.get(U);if(U.version>0&&G.__version!==U.version){lt(G,U,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+A)}let _t={[vh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[yh]:e.MIRRORED_REPEAT},Mt={[fi]:e.NEAREST,[R1]:e.NEAREST_MIPMAP_NEAREST,[dc]:e.NEAREST_MIPMAP_LINEAR,[Ti]:e.LINEAR,[Zh]:e.LINEAR_MIPMAP_NEAREST,[la]:e.LINEAR_MIPMAP_LINEAR},vt={[N1]:e.NEVER,[F1]:e.ALWAYS,[I1]:e.LESS,[g0]:e.LEQUAL,[O1]:e.EQUAL,[z1]:e.GEQUAL,[P1]:e.GREATER,[B1]:e.NOTEQUAL};function Xt(U,A){if(A.type===Vi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ti||A.magFilter===Zh||A.magFilter===dc||A.magFilter===la||A.minFilter===Ti||A.minFilter===Zh||A.minFilter===dc||A.minFilter===la)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,_t[A.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,_t[A.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,_t[A.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,Mt[A.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,Mt[A.minFilter]),A.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==dc&&A.minFilter!==la||A.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function kt(U,A){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",E));let nt=A.source,ht=h.get(nt);ht===void 0&&(ht={},h.set(nt,ht));let $=H(A);if($!==U.__cacheKey){ht[$]===void 0&&(ht[$]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ht[$].usedTimes++;let Pt=ht[U.__cacheKey];Pt!==void 0&&(ht[U.__cacheKey].usedTimes--,Pt.usedTimes===0&&T(A)),U.__cacheKey=$,U.__webglTexture=ht[$].texture}return G}function Qt(U,A,G){return Math.floor(Math.floor(U/G)/A)}function Zt(U,A,G,nt){let $=U.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,G,nt,A.data);else{$.sort((X,at)=>X.start-at.start);let Pt=0;for(let X=1;X<$.length;X++){let at=$[Pt],Et=$[X],yt=at.start+at.count,ct=Qt(Et.start,A.width,4),Ut=Qt(at.start,A.width,4);Et.start<=yt+1&&ct===Ut&&Qt(Et.start+Et.count-1,A.width,4)===ct?at.count=Math.max(at.count,Et.start+Et.count-at.start):(++Pt,$[Pt]=Et)}$.length=Pt+1;let xt=e.getParameter(e.UNPACK_ROW_LENGTH),Dt=e.getParameter(e.UNPACK_SKIP_PIXELS),B=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let X=0,at=$.length;X<at;X++){let Et=$[X],yt=Math.floor(Et.start/4),ct=Math.ceil(Et.count/4),Ut=yt%A.width,P=Math.floor(yt/A.width),it=ct,ft=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,Ut,P,it,ft,G,nt,A.data)}U.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,xt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(e.UNPACK_SKIP_ROWS,B)}}function et(U,A,G){let nt=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=e.TEXTURE_3D);let ht=kt(U,A),$=A.source;n.bindTexture(nt,U.__webglTexture,e.TEXTURE0+G);let Pt=i.get($);if($.version!==Pt.__version||ht===!0){n.activeTexture(e.TEXTURE0+G);let xt=fe.getPrimaries(fe.workingColorSpace),Dt=A.colorSpace===_s?null:fe.getPrimaries(A.colorSpace),B=A.colorSpace===_s||xt===Dt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let X=S(A.image,!1,s.maxTextureSize);X=_e(A,X);let at=a.convert(A.format,A.colorSpace),Et=a.convert(A.type),yt=M(A.internalFormat,at,Et,A.colorSpace,A.isVideoTexture);Xt(nt,A);let ct,Ut=A.mipmaps,P=A.isVideoTexture!==!0,it=Pt.__version===void 0||ht===!0,ft=$.dataReady,Tt=x(A,X);if(A.isDepthTexture)yt=y(A.format===Mo,A.type),it&&(P?n.texStorage2D(e.TEXTURE_2D,1,yt,X.width,X.height):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,at,Et,null));else if(A.isDataTexture)if(Ut.length>0){P&&it&&n.texStorage2D(e.TEXTURE_2D,Tt,yt,Ut[0].width,Ut[0].height);for(let st=0,tt=Ut.length;st<tt;st++)ct=Ut[st],P?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,Et,ct.data):n.texImage2D(e.TEXTURE_2D,st,yt,ct.width,ct.height,0,at,Et,ct.data);A.generateMipmaps=!1}else P?(it&&n.texStorage2D(e.TEXTURE_2D,Tt,yt,X.width,X.height),ft&&Zt(A,X,at,Et)):n.texImage2D(e.TEXTURE_2D,0,yt,X.width,X.height,0,at,Et,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){P&&it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,yt,Ut[0].width,Ut[0].height,X.depth);for(let st=0,tt=Ut.length;st<tt;st++)if(ct=Ut[st],A.format!==mi)if(at!==null)if(P){if(ft)if(A.layerUpdates.size>0){let wt=T0(ct.width,ct.height,A.format,A.type);for(let Ht of A.layerUpdates){let xe=ct.data.subarray(Ht*wt/ct.data.BYTES_PER_ELEMENT,(Ht+1)*wt/ct.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,Ht,ct.width,ct.height,1,at,xe)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,X.depth,at,ct.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,yt,ct.width,ct.height,X.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?ft&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,X.depth,at,Et,ct.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,yt,ct.width,ct.height,X.depth,0,at,Et,ct.data)}else{P&&it&&n.texStorage2D(e.TEXTURE_2D,Tt,yt,Ut[0].width,Ut[0].height);for(let st=0,tt=Ut.length;st<tt;st++)ct=Ut[st],A.format!==mi?at!==null?P?ft&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,ct.data):n.compressedTexImage2D(e.TEXTURE_2D,st,yt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,Et,ct.data):n.texImage2D(e.TEXTURE_2D,st,yt,ct.width,ct.height,0,at,Et,ct.data)}else if(A.isDataArrayTexture)if(P){if(it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,yt,X.width,X.height,X.depth),ft)if(A.layerUpdates.size>0){let st=T0(X.width,X.height,A.format,A.type);for(let tt of A.layerUpdates){let wt=X.data.subarray(tt*st/X.data.BYTES_PER_ELEMENT,(tt+1)*st/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,tt,X.width,X.height,1,at,Et,wt)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,at,Et,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,yt,X.width,X.height,X.depth,0,at,Et,X.data);else if(A.isData3DTexture)P?(it&&n.texStorage3D(e.TEXTURE_3D,Tt,yt,X.width,X.height,X.depth),ft&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,at,Et,X.data)):n.texImage3D(e.TEXTURE_3D,0,yt,X.width,X.height,X.depth,0,at,Et,X.data);else if(A.isFramebufferTexture){if(it)if(P)n.texStorage2D(e.TEXTURE_2D,Tt,yt,X.width,X.height);else{let st=X.width,tt=X.height;for(let wt=0;wt<Tt;wt++)n.texImage2D(e.TEXTURE_2D,wt,yt,st,tt,0,at,Et,null),st>>=1,tt>>=1}}else if(Ut.length>0){if(P&&it){let st=we(Ut[0]);n.texStorage2D(e.TEXTURE_2D,Tt,yt,st.width,st.height)}for(let st=0,tt=Ut.length;st<tt;st++)ct=Ut[st],P?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,at,Et,ct):n.texImage2D(e.TEXTURE_2D,st,yt,at,Et,ct);A.generateMipmaps=!1}else if(P){if(it){let st=we(X);n.texStorage2D(e.TEXTURE_2D,Tt,yt,st.width,st.height)}ft&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,at,Et,X)}else n.texImage2D(e.TEXTURE_2D,0,yt,at,Et,X);m(A)&&u(nt),Pt.__version=$.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function lt(U,A,G){if(A.image.length!==6)return;let nt=kt(U,A),ht=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+G);let $=i.get(ht);if(ht.version!==$.__version||nt===!0){n.activeTexture(e.TEXTURE0+G);let Pt=fe.getPrimaries(fe.workingColorSpace),xt=A.colorSpace===_s?null:fe.getPrimaries(A.colorSpace),Dt=A.colorSpace===_s||Pt===xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let B=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,at=[];for(let tt=0;tt<6;tt++)!B&&!X?at[tt]=S(A.image[tt],!0,s.maxCubemapSize):at[tt]=X?A.image[tt].image:A.image[tt],at[tt]=_e(A,at[tt]);let Et=at[0],yt=a.convert(A.format,A.colorSpace),ct=a.convert(A.type),Ut=M(A.internalFormat,yt,ct,A.colorSpace),P=A.isVideoTexture!==!0,it=$.__version===void 0||nt===!0,ft=ht.dataReady,Tt=x(A,Et);Xt(e.TEXTURE_CUBE_MAP,A);let st;if(B){P&&it&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,Ut,Et.width,Et.height);for(let tt=0;tt<6;tt++){st=at[tt].mipmaps;for(let wt=0;wt<st.length;wt++){let Ht=st[wt];A.format!==mi?yt!==null?P?ft&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Ht.width,Ht.height,yt,Ht.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,Ut,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Ht.width,Ht.height,yt,ct,Ht.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,Ut,Ht.width,Ht.height,0,yt,ct,Ht.data)}}}else{if(st=A.mipmaps,P&&it){st.length>0&&Tt++;let tt=we(at[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,Ut,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(X){P?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,at[tt].width,at[tt].height,yt,ct,at[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ut,at[tt].width,at[tt].height,0,yt,ct,at[tt].data);for(let wt=0;wt<st.length;wt++){let xe=st[wt].image[tt].image;P?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,xe.width,xe.height,yt,ct,xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,Ut,xe.width,xe.height,0,yt,ct,xe.data)}}else{P?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt,ct,at[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ut,yt,ct,at[tt]);for(let wt=0;wt<st.length;wt++){let Ht=st[wt];P?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,yt,ct,Ht.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,Ut,yt,ct,Ht.image[tt])}}}m(A)&&u(e.TEXTURE_CUBE_MAP),$.__version=ht.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function St(U,A,G,nt,ht,$){let Pt=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),Dt=M(G.internalFormat,Pt,xt,G.colorSpace),B=i.get(A),X=i.get(G);if(X.__renderTarget=A,!B.__hasExternalTextures){let at=Math.max(1,A.width>>$),Et=Math.max(1,A.height>>$);ht===e.TEXTURE_3D||ht===e.TEXTURE_2D_ARRAY?n.texImage3D(ht,$,Dt,at,Et,A.depth,0,Pt,xt,null):n.texImage2D(ht,$,Dt,at,Et,0,Pt,xt,null)}n.bindFramebuffer(e.FRAMEBUFFER,U),Rt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,nt,ht,X.__webglTexture,0,pe(A)):(ht===e.TEXTURE_2D||ht>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,nt,ht,X.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(U,A,G){if(e.bindRenderbuffer(e.RENDERBUFFER,U),A.depthBuffer){let nt=A.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,$=y(A.stencilBuffer,ht),Pt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=pe(A);Rt(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt,$,A.width,A.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,$,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,$,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pt,e.RENDERBUFFER,U)}else{let nt=A.textures;for(let ht=0;ht<nt.length;ht++){let $=nt[ht],Pt=a.convert($.format,$.colorSpace),xt=a.convert($.type),Dt=M($.internalFormat,Pt,xt,$.colorSpace),B=pe(A);G&&Rt(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,B,Dt,A.width,A.height):Rt(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B,Dt,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,Dt,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function zt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(A.depthTexture);nt.__renderTarget=A,(!nt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);let ht=nt.__webglTexture,$=pe(A);if(A.depthTexture.format===co)Rt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ht,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ht,0);else if(A.depthTexture.format===Mo)Rt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ht,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Kt(U){let A=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let nt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=nt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let nt=U.texture.mipmaps;nt&&nt.length>0?zt(A.__webglFramebuffer[0],U):zt(A.__webglFramebuffer,U)}else if(G){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=e.createRenderbuffer(),Bt(A.__webglDepthbuffer[nt],U,!1);else{let ht=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[nt];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ht,e.RENDERBUFFER,$)}}else{let nt=U.texture.mipmaps;if(nt&&nt.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Bt(A.__webglDepthbuffer,U,!1);else{let ht=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ht,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(U,A,G){let nt=i.get(U);A!==void 0&&St(nt.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Kt(U)}function I(U){let A=U.texture,G=i.get(U),nt=i.get(A);U.addEventListener("dispose",w);let ht=U.textures,$=U.isWebGLCubeRenderTarget===!0,Pt=ht.length>1;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture()),nt.__version=A.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)G.__webglFramebuffer[xt][Dt]=e.createFramebuffer()}else G.__webglFramebuffer[xt]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[xt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Pt)for(let xt=0,Dt=ht.length;xt<Dt;xt++){let B=i.get(ht[xt]);B.__webglTexture===void 0&&(B.__webglTexture=e.createTexture(),r.memory.textures++)}if(U.samples>0&&Rt(U)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<ht.length;xt++){let Dt=ht[xt];G.__webglColorRenderbuffer[xt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let B=a.convert(Dt.format,Dt.colorSpace),X=a.convert(Dt.type),at=M(Dt.internalFormat,B,X,Dt.colorSpace,U.isXRRenderTarget===!0),Et=pe(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,Et,at,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xt,e.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(G.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,nt.__webglTexture),Xt(e.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)St(G.__webglFramebuffer[xt][Dt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Dt);else St(G.__webglFramebuffer[xt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(A)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pt){for(let xt=0,Dt=ht.length;xt<Dt;xt++){let B=ht[xt],X=i.get(B),at=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(at,X.__webglTexture),Xt(at,B),St(G.__webglFramebuffer,U,B,e.COLOR_ATTACHMENT0+xt,at,0),m(B)&&u(at)}n.unbindTexture()}else{let xt=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xt,nt.__webglTexture),Xt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Dt=0;Dt<A.mipmaps.length;Dt++)St(G.__webglFramebuffer[Dt],U,A,e.COLOR_ATTACHMENT0,xt,Dt);else St(G.__webglFramebuffer,U,A,e.COLOR_ATTACHMENT0,xt,0);m(A)&&u(xt),n.unbindTexture()}U.depthBuffer&&Kt(U)}function de(U){let A=U.textures;for(let G=0,nt=A.length;G<nt;G++){let ht=A[G];if(m(ht)){let $=v(U),Pt=i.get(ht).__webglTexture;n.bindTexture($,Pt),u($),n.unbindTexture()}}}let Gt=[],Ft=[];function Ct(U){if(U.samples>0){if(Rt(U)===!1){let A=U.textures,G=U.width,nt=U.height,ht=e.COLOR_BUFFER_BIT,$=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pt=i.get(U),xt=A.length>1;if(xt)for(let B=0;B<A.length;B++)n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Dt=U.texture.mipmaps;Dt&&Dt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let B=0;B<A.length;B++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=e.STENCIL_BUFFER_BIT)),xt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[B]);let X=i.get(A[B]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,G,nt,0,0,G,nt,ht,e.NEAREST),l===!0&&(Gt.length=0,Ft.length=0,Gt.push(e.COLOR_ATTACHMENT0+B),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Gt.push($),Ft.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ft)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),xt)for(let B=0;B<A.length;B++){n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[B]);let X=i.get(A[B]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.TEXTURE_2D,X,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let A=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function pe(U){return Math.min(s.maxSamples,U.samples)}function Rt(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Wt(U){let A=r.render.frame;f.get(U)!==A&&(f.set(U,A),U.update())}function _e(U,A){let G=U.colorSpace,nt=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Fa&&G!==_s&&(fe.getTransfer(G)===be?(nt!==mi||ht!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function we(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=q,this.rebindTextures=Ee,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Rt}function JC(e,t){function n(i,s=_s){let a,r=fe.getTransfer(s);if(i===wi)return e.UNSIGNED_BYTE;if(i===Jh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===c0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===u0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===o0)return e.BYTE;if(i===l0)return e.SHORT;if(i===yo)return e.UNSIGNED_SHORT;if(i===Kh)return e.INT;if(i===ca)return e.UNSIGNED_INT;if(i===Vi)return e.FLOAT;if(i===_o)return e.HALF_FLOAT;if(i===h0)return e.ALPHA;if(i===f0)return e.RGB;if(i===mi)return e.RGBA;if(i===co)return e.DEPTH_COMPONENT;if(i===Mo)return e.DEPTH_STENCIL;if(i===d0)return e.RED;if(i===jh)return e.RED_INTEGER;if(i===p0)return e.RG;if(i===$h)return e.RG_INTEGER;if(i===tf)return e.RGBA_INTEGER;if(i===pc||i===mc||i===gc||i===vc)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ef||i===nf||i===sf||i===af)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ef)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===af)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rf||i===of||i===lf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===rf||i===of)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===lf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===yf||i===_f||i===xf||i===Mf||i===Sf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===cf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ff)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===df)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_f)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bf||i===Ef||i===Tf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===bf)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ef)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Af||i===wf||i===Cf||i===Rf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Af)return a.COMPRESSED_RED_RGTC1_EXT;if(i===wf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var QC=`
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

}`,z0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ac(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new jn({vertexShader:QC,fragmentShader:jC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Sn(new rc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},F0=class extends ms{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new z0,u={},v=n.getContextAttributes(),M=null,y=null,x=[],E=[],w=new he,D=null,T=new xn;T.viewport=new ke;let b=new xn;b.viewport=new ke;let R=[T,b],N=new Bh,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=x[et];return lt===void 0&&(lt=new go,x[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=x[et];return lt===void 0&&(lt=new go,x[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=x[et];return lt===void 0&&(lt=new go,x[et]=lt),lt.getHandSpace()};function Z(et){let lt=E.indexOf(et.inputSource);if(lt===-1)return;let St=x[lt];St!==void 0&&(St.update(et.inputSource,et.frame,c||r),St.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let et=0;et<x.length;et++){let lt=E[et];lt!==null&&(E[et]=null,x[et].disconnect(lt))}z=null,H=null,m.reset();for(let et in u)delete u[et];t.setRenderTarget(M),p=null,h=null,d=null,s=null,y=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Bt=null,zt=null;v.depth&&(zt=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=v.stencil?Mo:co,Bt=v.stencil?xo:ca);let Kt={colorFormat:n.RGBA8,depthFormat:zt,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Hi(h.textureWidth,h.textureHeight,{format:mi,type:wi,depthTexture:new sc(h.textureWidth,h.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Hi(p.framebufferWidth,p.framebufferHeight,{format:mi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(et){for(let lt=0;lt<et.removed.length;lt++){let St=et.removed[lt],Bt=E.indexOf(St);Bt>=0&&(E[Bt]=null,x[Bt].disconnect(St))}for(let lt=0;lt<et.added.length;lt++){let St=et.added[lt],Bt=E.indexOf(St);if(Bt===-1){for(let Kt=0;Kt<x.length;Kt++)if(Kt>=E.length){E.push(St),Bt=Kt;break}else if(E[Kt]===null){E[Kt]=St,Bt=Kt;break}if(Bt===-1)break}let zt=x[Bt];zt&&zt.connect(St)}}let q=new K,_t=new K;function Mt(et,lt,St){q.setFromMatrixPosition(lt.matrixWorld),_t.setFromMatrixPosition(St.matrixWorld);let Bt=q.distanceTo(_t),zt=lt.projectionMatrix.elements,Kt=St.projectionMatrix.elements,Ee=zt[14]/(zt[10]-1),I=zt[14]/(zt[10]+1),de=(zt[9]+1)/zt[5],Gt=(zt[9]-1)/zt[5],Ft=(zt[8]-1)/zt[0],Ct=(Kt[8]+1)/Kt[0],pe=Ee*Ft,Rt=Ee*Ct,Wt=Bt/(-Ft+Ct),_e=Wt*-Ft;if(lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(_e),et.translateZ(Wt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),zt[10]===-1)et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let we=Ee+Wt,U=I+Wt,A=pe-_e,G=Rt+(Bt-_e),nt=de*I/U*we,ht=Gt*I/U*we;et.projectionMatrix.makePerspective(A,G,nt,ht,we,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let lt=et.near,St=et.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=b.near=T.near=lt,N.far=b.far=T.far=St,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=et.layers.mask|6,T.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Bt=et.parent,zt=N.cameras;vt(N,Bt);for(let Kt=0;Kt<zt.length;Kt++)vt(zt[Kt],Bt);zt.length===2?Mt(N,T,b):N.projectionMatrix.copy(T.projectionMatrix),Xt(et,N,Bt)};function Xt(et,lt,St){St===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(St.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=uo*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return u[et]};let kt=null;function Qt(et,lt){if(f=lt.getViewerPose(c||r),g=lt,f!==null){let St=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Bt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let I=0;I<St.length;I++){let de=St[I],Gt=null;if(p!==null)Gt=p.getViewport(de);else{let Ct=d.getViewSubImage(h,de);Gt=Ct.viewport,I===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let Ft=R[I];Ft===void 0&&(Ft=new xn,Ft.layers.enable(I),Ft.viewport=new ke,R[I]=Ft),Ft.matrix.fromArray(de.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(de.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),I===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(Ft)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let I=d.getDepthInformation(St[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(zt&&zt.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let I=0;I<St.length;I++){let de=St[I].camera;if(de){let Gt=u[de];Gt||(Gt=new ac,u[de]=Gt);let Ft=d.getCameraImage(de);Gt.sourceTexture=Ft}}}}for(let St=0;St<x.length;St++){let Bt=E[St],zt=x[St];Bt!==null&&zt!==void 0&&zt.update(Bt,lt,c||r)}kt&&kt(et,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Zt=new pM;Zt.setAnimationLoop(Qt),this.setAnimationLoop=function(et){kt=et},this.dispose=function(){}}},Ya=new Ai,$C=new Ze;function tR(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,S0(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,v,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),f(m,u)):u.isMeshStandardMaterial?(a(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(a(m,u),g(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),S(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,v,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Dn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Dn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let v=t.get(u),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,Ya.copy(y),Ya.x*=-1,Ya.y*=-1,Ya.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ya.y*=-1,Ya.z*=-1),m.envMapRotation.value.setFromMatrix4($C.makeRotationFromEuler(Ya)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=M*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let v=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eR(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function c(v,M){let y=s[v.id];y===void 0&&(g(v),y=f(v),s[v.id]=y,v.addEventListener("dispose",m));let x=M.program;i.updateUBOMapping(v,x);let E=t.render.frame;a[v.id]!==E&&(h(v),a[v.id]=E)}function f(v){let M=d();v.__bindingPointIndex=M;let y=e.createBuffer(),x=v.__size,E=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,y),y}function d(){for(let v=0;v<o;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=s[v.id],y=v.uniforms,x=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,w=y.length;E<w;E++){let D=Array.isArray(y[E])?y[E]:[y[E]];for(let T=0,b=D.length;T<b;T++){let R=D[T];if(p(R,E,T,x)===!0){let N=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Z=0;Z<z.length;Z++){let j=z[Z],ot=S(j);typeof j=="number"||typeof j=="boolean"?(R.__data[0]=j,e.bufferSubData(e.UNIFORM_BUFFER,N+H,R.__data)):j.isMatrix3?(R.__data[0]=j.elements[0],R.__data[1]=j.elements[1],R.__data[2]=j.elements[2],R.__data[3]=0,R.__data[4]=j.elements[3],R.__data[5]=j.elements[4],R.__data[6]=j.elements[5],R.__data[7]=0,R.__data[8]=j.elements[6],R.__data[9]=j.elements[7],R.__data[10]=j.elements[8],R.__data[11]=0):(j.toArray(R.__data,H),H+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(v,M,y,x){let E=v.value,w=M+"_"+y;if(x[w]===void 0)return typeof E=="number"||typeof E=="boolean"?x[w]=E:x[w]=E.clone(),!0;{let D=x[w];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return x[w]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(v){let M=v.uniforms,y=0,x=16;for(let w=0,D=M.length;w<D;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,R=T.length;b<R;b++){let N=T[b],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Z=z.length;H<Z;H++){let j=z[H],ot=S(j),q=y%x,_t=q%ot.boundary,Mt=q+_t;y+=_t,Mt!==0&&x-Mt<ot.storage&&(y+=x-Mt),N.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ot.storage}}}let E=y%x;return E>0&&(y+=x-E),v.__size=y,v.__cache={},this}function S(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(let v in s)e.deleteBuffer(s[v]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var Ao=class{constructor(t={}){let{canvas:n=H1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,v=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=Cn;let E=0,w=0,D=null,T=-1,b=null,R=new ke,N=new ke,z=null,H=new ne(0),Z=0,j=n.width,ot=n.height,q=1,_t=null,Mt=null,vt=new ke(0,0,j,ot),Xt=new ke(0,0,j,ot),kt=!1,Qt=new vo,Zt=!1,et=!1,lt=new Ze,St=new K,Bt=new ke,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function Ee(){return D===null?q:1}let I=i;function de(C,F){return n.getContext(C,F)}try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ft,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",st,!1),I===null){let F="webgl2";if(I=de(F,C),I===null)throw de(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Gt,Ft,Ct,pe,Rt,Wt,_e,we,U,A,G,nt,ht,$,Pt,xt,Dt,B,X,at,Et,yt,ct,Ut;function P(){Gt=new _w(I),Gt.init(),yt=new JC(I,Gt),Ft=new fw(I,Gt,t,yt),Ct=new ZC(I,Gt),Ft.reversedDepthBuffer&&h&&Ct.buffers.depth.setReversed(!0),pe=new Sw(I),Rt=new OC,Wt=new KC(I,Gt,Ct,Rt,Ft,yt,pe),_e=new pw(y),we=new yw(y),U=new CT(I),ct=new uw(I,U),A=new xw(I,U,pe,ct),G=new Ew(I,A,U,pe),X=new bw(I,Ft,Wt),xt=new dw(Rt),nt=new IC(y,_e,we,Gt,Ft,ct,xt),ht=new tR(y,Rt),$=new BC,Pt=new GC(Gt),B=new cw(y,_e,we,Ct,G,p,l),Dt=new qC(y,G,Ft),Ut=new eR(I,pe,Ft,Ct),at=new hw(I,Gt,pe),Et=new Mw(I,Gt,pe),pe.programs=nt.programs,y.capabilities=Ft,y.extensions=Gt,y.properties=Rt,y.renderLists=$,y.shadowMap=Dt,y.state=Ct,y.info=pe}P();let it=new F0(y,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=Gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(j,ot,!1))},this.getSize=function(C){return C.set(j,ot)},this.setSize=function(C,F,J=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,ot=F,n.width=Math.floor(C*q),n.height=Math.floor(F*q),J===!0&&(n.style.width=C+"px",n.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(j*q,ot*q).floor()},this.setDrawingBufferSize=function(C,F,J){j=C,ot=F,q=J,n.width=Math.floor(C*J),n.height=Math.floor(F*J),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(vt)},this.setViewport=function(C,F,J,Q){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,F,J,Q),Ct.viewport(R.copy(vt).multiplyScalar(q).round())},this.getScissor=function(C){return C.copy(Xt)},this.setScissor=function(C,F,J,Q){C.isVector4?Xt.set(C.x,C.y,C.z,C.w):Xt.set(C,F,J,Q),Ct.scissor(N.copy(Xt).multiplyScalar(q).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(C){Ct.setScissorTest(kt=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){Mt=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,J=!0){let Q=0;if(C){let V=!1;if(D!==null){let gt=D.texture.format;V=gt===tf||gt===$h||gt===jh}if(V){let gt=D.texture.type,_=gt===wi||gt===ca||gt===yo||gt===xo||gt===Jh||gt===Qh,L=B.getClearColor(),O=B.getClearAlpha(),W=L.r,k=L.g,Y=L.b;_?(g[0]=W,g[1]=k,g[2]=Y,g[3]=O,I.clearBufferuiv(I.COLOR,0,g)):(S[0]=W,S[1]=k,S[2]=Y,S[3]=O,I.clearBufferiv(I.COLOR,0,S))}else Q|=I.COLOR_BUFFER_BIT}F&&(Q|=I.DEPTH_BUFFER_BIT),J&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ft,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",st,!1),B.dispose(),$.dispose(),Pt.dispose(),Rt.dispose(),_e.dispose(),we.dispose(),G.dispose(),ct.dispose(),Ut.dispose(),nt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ce),it.removeEventListener("sessionend",xc),Gi.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=pe.autoReset,F=Dt.enabled,J=Dt.autoUpdate,Q=Dt.needsUpdate,V=Dt.type;P(),pe.autoReset=C,Dt.enabled=F,Dt.autoUpdate=J,Dt.needsUpdate=Q,Dt.type=V}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let F=C.target;F.removeEventListener("dispose",tt),wt(F)}function wt(C){Ht(C),Rt.remove(C)}function Ht(C){let F=Rt.get(C).programs;F!==void 0&&(F.forEach(function(J){nt.releaseProgram(J)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,J,Q,V,gt){F===null&&(F=zt);let _=V.isMesh&&V.matrixWorld.determinant()<0,L=tr(C,F,J,Q,V);Ct.setMaterial(Q,_);let O=J.index,W=1;if(Q.wireframe===!0){if(O=A.getWireframeAttribute(J),O===void 0)return;W=2}let k=J.drawRange,Y=J.attributes.position,mt=k.start*W,pt=(k.start+k.count)*W;gt!==null&&(mt=Math.max(mt,gt.start*W),pt=Math.min(pt,(gt.start+gt.count)*W)),O!==null?(mt=Math.max(mt,0),pt=Math.min(pt,O.count)):Y!=null&&(mt=Math.max(mt,0),pt=Math.min(pt,Y.count));let bt=pt-mt;if(bt<0||bt===1/0)return;ct.setup(V,Q,L,J,O);let It,Ot=at;if(O!==null&&(It=U.get(O),Ot=Et,Ot.setIndex(It)),V.isMesh)Q.wireframe===!0?(Ct.setLineWidth(Q.wireframeLinewidth*Ee()),Ot.setMode(I.LINES)):Ot.setMode(I.TRIANGLES);else if(V.isLine){let dt=Q.linewidth;dt===void 0&&(dt=1),Ct.setLineWidth(dt*Ee()),V.isLineSegments?Ot.setMode(I.LINES):V.isLineLoop?Ot.setMode(I.LINE_LOOP):Ot.setMode(I.LINE_STRIP)}else V.isPoints?Ot.setMode(I.POINTS):V.isSprite&&Ot.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let dt=V._multiDrawStarts,Nt=V._multiDrawCounts,Lt=V._multiDrawCount,Vt=O?U.get(O).bytesPerElement:1,me=Rt.get(Q).currentProgram.getUniforms();for(let ee=0;ee<Lt;ee++)me.setValue(I,"_gl_DrawID",ee),Ot.render(dt[ee]/Vt,Nt[ee])}else if(V.isInstancedMesh)Ot.renderInstances(mt,bt,V.count);else if(J.isInstancedBufferGeometry){let dt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,dt);Ot.renderInstances(mt,bt,Nt)}else Ot.render(mt,bt)};function xe(C,F,J){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=Dn,C.needsUpdate=!0,xs(C,F,J),C.side=ps,C.needsUpdate=!0,xs(C,F,J),C.side=Pn):xs(C,F,J)}this.compile=function(C,F,J=null){J===null&&(J=C),u=Pt.get(J),u.init(F),M.push(u),J.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),C!==J&&C.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();let Q=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let gt=V.material;if(gt)if(Array.isArray(gt))for(let _=0;_<gt.length;_++){let L=gt[_];xe(L,J,V),Q.add(L)}else xe(gt,J,V),Q.add(gt)}),u=M.pop(),Q},this.compileAsync=function(C,F,J=null){let Q=this.compile(C,F,J);return new Promise(V=>{function gt(){if(Q.forEach(function(_){Rt.get(_).currentProgram.isReady()&&Q.delete(_)}),Q.size===0){V(C);return}setTimeout(gt,10)}Gt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let le=null;function vi(C){le&&le(C)}function Ce(){Gi.stop()}function xc(){Gi.start()}let Gi=new pM;Gi.setAnimationLoop(vi),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(C){le=C,it.setAnimationLoop(C),C===null?Gi.stop():Gi.start()},it.addEventListener("sessionstart",Ce),it.addEventListener("sessionend",xc),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,F,D),u=Pt.get(C,M.length),u.init(F),M.push(u),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Qt.setFromProjectionMatrix(lt,Ei,F.reversedDepth),et=this.localClippingEnabled,Zt=xt.init(this.clippingPlanes,et),m=$.get(C,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){let gt=y.xr.getDepthSensingMesh();gt!==null&&hn(gt,F,-1/0,y.sortObjects)}hn(C,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(_t,Mt),Kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Kt&&B.addToRenderList(m,C),this.info.render.frame++,Zt===!0&&xt.beginShadows();let J=u.state.shadowsArray;Dt.render(J,C,F),Zt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,V=m.transmissive;if(u.setupLights(),F.isArrayCamera){let gt=F.cameras;if(V.length>0)for(let _=0,L=gt.length;_<L;_++){let O=gt[_];$a(Q,V,C,O)}Kt&&B.render(C);for(let _=0,L=gt.length;_<L;_++){let O=gt[_];Xi(m,C,O,O.viewport)}}else V.length>0&&$a(Q,V,C,F),Kt&&B.render(C),Xi(m,C,F);D!==null&&w===0&&(Wt.updateMultisampleRenderTarget(D),Wt.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(y,C,F),ct.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(u=M[M.length-1],Zt===!0&&xt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function hn(C,F,J,Q){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Qt.intersectsSprite(C)){Q&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);let _=G.update(C),L=C.material;L.visible&&m.push(C,_,L,J,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Qt.intersectsObject(C))){let _=G.update(C),L=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(_.boundingSphere===null&&_.computeBoundingSphere(),Bt.copy(_.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(L)){let O=_.groups;for(let W=0,k=O.length;W<k;W++){let Y=O[W],mt=L[Y.materialIndex];mt&&mt.visible&&m.push(C,_,mt,J,Bt.z,Y)}}else L.visible&&m.push(C,_,L,J,Bt.z,null)}}let gt=C.children;for(let _=0,L=gt.length;_<L;_++)hn(gt[_],F,J,Q)}function Xi(C,F,J,Q){let V=C.opaque,gt=C.transmissive,_=C.transparent;u.setupLightsView(J),Zt===!0&&xt.setGlobalState(y.clippingPlanes,J),Q&&Ct.viewport(R.copy(Q)),V.length>0&&ua(V,F,J),gt.length>0&&ua(gt,F,J),_.length>0&&ua(_,F,J),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function $a(C,F,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Q.id]===void 0&&(u.state.transmissionRenderTarget[Q.id]=new Hi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_o:wi,minFilter:la,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let gt=u.state.transmissionRenderTarget[Q.id],_=Q.viewport||R;gt.setSize(_.z*y.transmissionResolutionScale,_.w*y.transmissionResolutionScale);let L=y.getRenderTarget(),O=y.getActiveCubeFace(),W=y.getActiveMipmapLevel();y.setRenderTarget(gt),y.getClearColor(H),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Kt&&B.render(J);let k=y.toneMapping;y.toneMapping=ys;let Y=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),u.setupLightsView(Q),Zt===!0&&xt.setGlobalState(y.clippingPlanes,Q),ua(C,J,Q),Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let pt=0,bt=F.length;pt<bt;pt++){let It=F[pt],Ot=It.object,dt=It.geometry,Nt=It.material,Lt=It.group;if(Nt.side===Pn&&Ot.layers.test(Q.layers)){let Vt=Nt.side;Nt.side=Dn,Nt.needsUpdate=!0,Ci(Ot,J,Q,dt,Nt,Lt),Nt.side=Vt,Nt.needsUpdate=!0,mt=!0}}mt===!0&&(Wt.updateMultisampleRenderTarget(gt),Wt.updateRenderTargetMipmap(gt))}y.setRenderTarget(L,O,W),y.setClearColor(H,Z),Y!==void 0&&(Q.viewport=Y),y.toneMapping=k}function ua(C,F,J){let Q=F.isScene===!0?F.overrideMaterial:null;for(let V=0,gt=C.length;V<gt;V++){let _=C[V],L=_.object,O=_.geometry,W=_.group,k=_.material;k.allowOverride===!0&&Q!==null&&(k=Q),L.layers.test(J.layers)&&Ci(L,F,J,O,k,W)}}function Ci(C,F,J,Q,V,gt){C.onBeforeRender(y,F,J,Q,V,gt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,F,J,Q,C,gt),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,y.renderBufferDirect(J,F,Q,V,C,gt),V.side=ps,V.needsUpdate=!0,y.renderBufferDirect(J,F,Q,V,C,gt),V.side=Pn):y.renderBufferDirect(J,F,Q,V,C,gt),C.onAfterRender(y,F,J,Q,V,gt)}function xs(C,F,J){F.isScene!==!0&&(F=zt);let Q=Rt.get(C),V=u.state.lights,gt=u.state.shadowsArray,_=V.state.version,L=nt.getParameters(C,V.state,gt,F,J),O=nt.getProgramCacheKey(L),W=Q.programs;Q.environment=C.isMeshStandardMaterial?F.environment:null,Q.fog=F.fog,Q.envMap=(C.isMeshStandardMaterial?we:_e).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,W===void 0&&(C.addEventListener("dispose",tt),W=new Map,Q.programs=W);let k=W.get(O);if(k!==void 0){if(Q.currentProgram===k&&Q.lightsStateVersion===_)return Do(C,L),k}else L.uniforms=nt.getUniforms(C),C.onBeforeCompile(L,y),k=nt.acquireProgram(L,O),W.set(O,k),Q.uniforms=L.uniforms;let Y=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Y.clippingPlanes=xt.uniform),Do(C,L),Q.needsLights=er(C),Q.lightsStateVersion=_,Q.needsLights&&(Y.ambientLightColor.value=V.state.ambient,Y.lightProbe.value=V.state.probe,Y.directionalLights.value=V.state.directional,Y.directionalLightShadows.value=V.state.directionalShadow,Y.spotLights.value=V.state.spot,Y.spotLightShadows.value=V.state.spotShadow,Y.rectAreaLights.value=V.state.rectArea,Y.ltc_1.value=V.state.rectAreaLTC1,Y.ltc_2.value=V.state.rectAreaLTC2,Y.pointLights.value=V.state.point,Y.pointLightShadows.value=V.state.pointShadow,Y.hemisphereLights.value=V.state.hemi,Y.directionalShadowMap.value=V.state.directionalShadowMap,Y.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Y.spotShadowMap.value=V.state.spotShadowMap,Y.spotLightMatrix.value=V.state.spotLightMatrix,Y.spotLightMap.value=V.state.spotLightMap,Y.pointShadowMap.value=V.state.pointShadowMap,Y.pointShadowMatrix.value=V.state.pointShadowMatrix),Q.currentProgram=k,Q.uniformsList=null,k}function Ro(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=To.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Do(C,F){let J=Rt.get(C);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function tr(C,F,J,Q,V){F.isScene!==!0&&(F=zt),Wt.resetTextureUnits();let gt=F.fog,_=Q.isMeshStandardMaterial?F.environment:null,L=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Fa,O=(Q.isMeshStandardMaterial?we:_e).get(Q.envMap||_),W=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,k=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Y=!!J.morphAttributes.position,mt=!!J.morphAttributes.normal,pt=!!J.morphAttributes.color,bt=ys;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(bt=y.toneMapping);let It=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ot=It!==void 0?It.length:0,dt=Rt.get(Q),Nt=u.state.lights;if(Zt===!0&&(et===!0||C!==b)){let ge=C===b&&Q.id===T;xt.setState(Q,C,ge)}let Lt=!1;Q.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==Nt.state.version||dt.outputColorSpace!==L||V.isBatchedMesh&&dt.batching===!1||!V.isBatchedMesh&&dt.batching===!0||V.isBatchedMesh&&dt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&dt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&dt.instancing===!1||!V.isInstancedMesh&&dt.instancing===!0||V.isSkinnedMesh&&dt.skinning===!1||!V.isSkinnedMesh&&dt.skinning===!0||V.isInstancedMesh&&dt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&dt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&dt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&dt.instancingMorph===!1&&V.morphTexture!==null||dt.envMap!==O||Q.fog===!0&&dt.fog!==gt||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==xt.numPlanes||dt.numIntersection!==xt.numIntersection)||dt.vertexAlphas!==W||dt.vertexTangents!==k||dt.morphTargets!==Y||dt.morphNormals!==mt||dt.morphColors!==pt||dt.toneMapping!==bt||dt.morphTargetsCount!==Ot)&&(Lt=!0):(Lt=!0,dt.__version=Q.version);let Vt=dt.currentProgram;Lt===!0&&(Vt=xs(Q,F,V));let me=!1,ee=!1,Fe=!1,ae=Vt.getUniforms(),ce=dt.uniforms;if(Ct.useProgram(Vt.program)&&(me=!0,ee=!0,Fe=!0),Q.id!==T&&(T=Q.id,ee=!0),me||b!==C){Ct.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ae.setValue(I,"projectionMatrix",C.projectionMatrix),ae.setValue(I,"viewMatrix",C.matrixWorldInverse);let De=ae.map.cameraPosition;De!==void 0&&De.setValue(I,St.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&ae.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ae.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,ee=!0,Fe=!0)}if(V.isSkinnedMesh){ae.setOptional(I,V,"bindMatrix"),ae.setOptional(I,V,"bindMatrixInverse");let ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ae.setValue(I,"boneTexture",ge.boneTexture,Wt))}V.isBatchedMesh&&(ae.setOptional(I,V,"batchingTexture"),ae.setValue(I,"batchingTexture",V._matricesTexture,Wt),ae.setOptional(I,V,"batchingIdTexture"),ae.setValue(I,"batchingIdTexture",V._indirectTexture,Wt),ae.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(I,"batchingColorTexture",V._colorsTexture,Wt));let Re=J.morphAttributes;if((Re.position!==void 0||Re.normal!==void 0||Re.color!==void 0)&&X.update(V,J,Vt),(ee||dt.receiveShadow!==V.receiveShadow)&&(dt.receiveShadow=V.receiveShadow,ae.setValue(I,"receiveShadow",V.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ce.envMap.value=O,ce.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&F.environment!==null&&(ce.envMapIntensity.value=F.environmentIntensity),ee&&(ae.setValue(I,"toneMappingExposure",y.toneMappingExposure),dt.needsLights&&Mc(ce,Fe),gt&&Q.fog===!0&&ht.refreshFogUniforms(ce,gt),ht.refreshMaterialUniforms(ce,Q,q,ot,u.state.transmissionRenderTarget[C.id]),To.upload(I,Ro(dt),ce,Wt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(To.upload(I,Ro(dt),ce,Wt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ae.setValue(I,"center",V.center),ae.setValue(I,"modelViewMatrix",V.modelViewMatrix),ae.setValue(I,"normalMatrix",V.normalMatrix),ae.setValue(I,"modelMatrix",V.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ge=Q.uniformsGroups;for(let De=0,He=ge.length;De<He;De++){let re=ge[De];Ut.update(re,Vt),Ut.bind(re,Vt)}}return Vt}function Mc(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function er(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,F,J){let Q=Rt.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Rt.get(C.texture).__webglTexture=F,Rt.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let J=Rt.get(C);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0};let Uo=I.createFramebuffer();this.setRenderTarget=function(C,F=0,J=0){D=C,E=F,w=J;let Q=!0,V=null,gt=!1,_=!1;if(C){let O=Rt.get(C);if(O.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(I.FRAMEBUFFER,null),Q=!1;else if(O.__webglFramebuffer===void 0)Wt.setupRenderTarget(C);else if(O.__hasExternalTextures)Wt.rebindTextures(C,Rt.get(C.texture).__webglTexture,Rt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Y=C.depthTexture;if(O.__boundDepthTexture!==Y){if(Y!==null&&Rt.has(Y)&&(C.width!==Y.image.width||C.height!==Y.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(C)}}let W=C.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(_=!0);let k=Rt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(k[F])?V=k[F][J]:V=k[F],gt=!0):C.samples>0&&Wt.useMultisampledRTT(C)===!1?V=Rt.get(C).__webglMultisampledFramebuffer:Array.isArray(k)?V=k[J]:V=k,R.copy(C.viewport),N.copy(C.scissor),z=C.scissorTest}else R.copy(vt).multiplyScalar(q).floor(),N.copy(Xt).multiplyScalar(q).floor(),z=kt;if(J!==0&&(V=Uo),Ct.bindFramebuffer(I.FRAMEBUFFER,V)&&Q&&Ct.drawBuffers(C,V),Ct.viewport(R),Ct.scissor(N),Ct.setScissorTest(z),gt){let O=Rt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,O.__webglTexture,J)}else if(_){let O=F;for(let W=0;W<C.textures.length;W++){let k=Rt.get(C.textures[W]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+W,k.__webglTexture,J,O)}}else if(C!==null&&J!==0){let O=Rt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,O.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(C,F,J,Q,V,gt,_,L=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_!==void 0&&(O=O[_]),O){Ct.bindFramebuffer(I.FRAMEBUFFER,O);try{let W=C.textures[L],k=W.format,Y=W.type;if(!Ft.textureFormatReadable(k)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Y)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-Q&&J>=0&&J<=C.height-V&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+L),I.readPixels(F,J,Q,V,yt.convert(k),yt.convert(Y),gt))}finally{let W=D!==null?Rt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,W)}}},this.readRenderTargetPixelsAsync=async function(C,F,J,Q,V,gt,_,L=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Rt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_!==void 0&&(O=O[_]),O)if(F>=0&&F<=C.width-Q&&J>=0&&J<=C.height-V){Ct.bindFramebuffer(I.FRAMEBUFFER,O);let W=C.textures[L],k=W.format,Y=W.type;if(!Ft.textureFormatReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Y))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.bufferData(I.PIXEL_PACK_BUFFER,gt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+L),I.readPixels(F,J,Q,V,yt.convert(k),yt.convert(Y),0);let pt=D!==null?Rt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,pt);let bt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await V1(I,bt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,mt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,gt),I.deleteBuffer(mt),I.deleteSync(bt),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,J=0){let Q=Math.pow(2,-J),V=Math.floor(C.image.width*Q),gt=Math.floor(C.image.height*Q),_=F!==null?F.x:0,L=F!==null?F.y:0;Wt.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,_,L,V,gt),Ct.unbindTexture()};let Lo=I.createFramebuffer(),No=I.createFramebuffer();this.copyTextureToTexture=function(C,F,J=null,Q=null,V=0,gt=null){gt===null&&(V!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=V,V=0):gt=0);let _,L,O,W,k,Y,mt,pt,bt,It=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(J!==null)_=J.max.x-J.min.x,L=J.max.y-J.min.y,O=J.isBox3?J.max.z-J.min.z:1,W=J.min.x,k=J.min.y,Y=J.isBox3?J.min.z:0;else{let Re=Math.pow(2,-V);_=Math.floor(It.width*Re),L=Math.floor(It.height*Re),C.isDataArrayTexture?O=It.depth:C.isData3DTexture?O=Math.floor(It.depth*Re):O=1,W=0,k=0,Y=0}Q!==null?(mt=Q.x,pt=Q.y,bt=Q.z):(mt=0,pt=0,bt=0);let Ot=yt.convert(F.format),dt=yt.convert(F.type),Nt;F.isData3DTexture?(Wt.setTexture3D(F,0),Nt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Nt=I.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Nt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Lt=I.getParameter(I.UNPACK_ROW_LENGTH),Vt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),me=I.getParameter(I.UNPACK_SKIP_PIXELS),ee=I.getParameter(I.UNPACK_SKIP_ROWS),Fe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,It.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,It.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,W),I.pixelStorei(I.UNPACK_SKIP_ROWS,k),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Y);let ae=C.isDataArrayTexture||C.isData3DTexture,ce=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let Re=Rt.get(C),ge=Rt.get(F),De=Rt.get(Re.__renderTarget),He=Rt.get(ge.__renderTarget);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,De.__webglFramebuffer),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let re=0;re<O;re++)ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.get(C).__webglTexture,V,Y+re),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.get(F).__webglTexture,gt,bt+re)),I.blitFramebuffer(W,k,_,L,mt,pt,_,L,I.DEPTH_BUFFER_BIT,I.NEAREST);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Rt.has(C)){let Re=Rt.get(C),ge=Rt.get(F);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,Lo),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,No);for(let De=0;De<O;De++)ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Re.__webglTexture,V,Y+De):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Re.__webglTexture,V),ce?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ge.__webglTexture,gt,bt+De):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ge.__webglTexture,gt),V!==0?I.blitFramebuffer(W,k,_,L,mt,pt,_,L,I.COLOR_BUFFER_BIT,I.NEAREST):ce?I.copyTexSubImage3D(Nt,gt,mt,pt,bt+De,W,k,_,L):I.copyTexSubImage2D(Nt,gt,mt,pt,W,k,_,L);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Nt,gt,mt,pt,bt,_,L,O,Ot,dt,It.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Nt,gt,mt,pt,bt,_,L,O,Ot,It.data):I.texSubImage3D(Nt,gt,mt,pt,bt,_,L,O,Ot,dt,It):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,gt,mt,pt,_,L,Ot,dt,It.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,gt,mt,pt,It.width,It.height,Ot,It.data):I.texSubImage2D(I.TEXTURE_2D,gt,mt,pt,_,L,Ot,dt,It);I.pixelStorei(I.UNPACK_ROW_LENGTH,Lt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Vt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,me),I.pixelStorei(I.UNPACK_SKIP_ROWS,ee),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe),gt===0&&F.generateMipmaps&&I.generateMipmap(Nt),Ct.unbindTexture()},this.initRenderTarget=function(C){Rt.get(C).__webglFramebuffer===void 0&&Wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Wt.setTextureCube(C,0):C.isData3DTexture?Wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Wt.setTexture2DArray(C,0):Wt.setTexture2D(C,0),Ct.unbindTexture()},this.resetState=function(){E=0,w=0,D=null,Ct.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var Of=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],gi={...Object.fromEntries(Of.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},V0="quiet-sea-settings-v4";function xM(){try{let e=JSON.parse(localStorage.getItem(V0)||"null");return!e||typeof e!="object"?{...gi}:{...Object.fromEntries(Of.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:gi.outlineColor}}catch{return{...gi}}}var MM=`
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
`,Pf=class{constructor(){this.renderer=new Ao({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Cn,this.camera=new xn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Ha;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,f=c+1;s.push(o,c,l,l,c,f)}this.geometry=new di,this.geometry.setAttribute("position",new hi(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:gi.blockSize},uCohesion:{value:gi.cohesion},uDarkAmount:{value:gi.darkAmount},uCreamAmount:{value:gi.creamAmount},uOutline:{value:gi.outline},uOutlineColor:{value:new K(241/255,213/255,156/255)},uResolution:{value:new he(1440,900)}},this.material=new jn({uniforms:this.uniforms,side:Pn,transparent:!0,vertexShader:MM+`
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
        `)};let f=new Sn(a,c);f.renderOrder=s,f.castShadow=s>0,f.receiveShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.sheets.push({mesh:f,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,f=t.canvas.height,d=Math.min(1,1920/c),h=Math.round(c*d),p=Math.round(f*d);if(h!==this.width||p!==this.height){this.width=h,this.height=p,this.renderer.setSize(h,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let y=this.light.shadow.camera;y.left=-n*.8,y.right=n*.8,y.top=800,y.bottom=-800,y.updateProjectionMatrix()}let g=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=g*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let S=x0.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-S*.25,1-S*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,v=i/2+24+u+20*m;this.contactContour=[];let M=(y,x)=>Math.sin(y*(4.2+x*.32)+x*1.87+this.clock*.35)*.65+Math.sin(y*9.1-x*.8-this.clock*.22)*.22+Math.sin(y*2.1+x)*.3;for(let y=0;y<r;y++){let x=this.sheets[y],E=y/(r-1),w=y*(a.thickness+3),D=x.geometry.attributes.position;for(let T=0;T<=o;T++){let b=T/o*2-1,R=b*(n/2+65),N;if(y===0)N=i*.39+(Math.sin(b*3.9+this.clock*.22)*19+Math.sin(b*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(y===1)N=(i*.39+v)*.5+(M(b,y)-M(0,y))*13*a.amplitude,N-=Math.pow(Math.abs(b),1.7)*a.curvature*20;else{let Z=(y-2)/Math.max(1,r-3),j=v+Math.pow(Z,1.08)*(i-v+65)*a.spacing,ot=Math.pow(Math.abs(b),1.7)*a.curvature*(28+Z*110),q=(M(b,y)-M(0,y))*(17+Z*32)*a.amplitude*(1+s.wind*.45);N=j-ot+q,y===2&&this.contactContour.push([R+n/2,N])}let z=x.geometry.attributes.paperPattern,H=R+y*19;z.setXY(T,H,0),z.setXY(l+T,H,i+150-N),z.setXY(l*2+T,H,0),z.setXY(l*3+T,H,0),D.setXYZ(T,R,-N,w),D.setXYZ(l+T,R,-i-150,w),D.setXYZ(l*2+T,R,-N,w),D.setXYZ(l*3+T,R,-N,w-a.thickness)}D.needsUpdate=!0,x.geometry.attributes.paperPattern.needsUpdate=!0,x.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,E),this.colors.mix.multiplyScalar(1-S*.57-s.cloud*.12),x.material.color.copy(this.colors.mix),x.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var Ff=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Qa={...Object.fromEntries(Ff.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},G0="quiet-sea-mineral-bands-v1";function bM(){try{let e=JSON.parse(localStorage.getItem(G0)||"null");if(!e||typeof e!="object")return{...Qa};let t=Object.fromEntries(Ff.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Qa[n];return t}catch{return{...Qa}}}var Bn=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},EM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),_c=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),TM=(e,t=1)=>`rgba(${e.join(",")},${t})`,Hf=class{constructor(){this.settings={...Qa},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=Bn(a+43)*t,o=Bn(a+971)*n,l=.4+Bn(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*Bn(a+136))}for(let a=0;a<t*n/1100;a++){let r=Bn(a+727)*t,o=Bn(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(Bn(a*19+l)-.5)*13,o+(Bn(a*23+l+74)-.5)*10,.7+Bn(l+a)*2,.6+Bn(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=EM(a.waterColor),h=EM(a.threadColor),p=[d,_c(d,[88,135,162],.57),_c(d,h,.24),_c(d,h,.57),h].map(m=>_c(m,[17,45,59],f*.63+s.cloud*.055)),g=[0,.075,.225,.445,.74],S=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let u=Math.sin(c*.7+m*1.6)*l*.008,v=o+l*Math.pow(g[m],1/a.height),M=l*S[m]*(.5+a.length*.5),y=(m%2?1:-1)*l*.012*a.transparency,x=v-M*.5+u,E=v+M*.5+u,w=l*(.012+m*.009)*a.height*(1+s.wind*.2),D=b=>{let R=b/n,N=R*(6.5+a.length*1.3);return x+(E-x)*R+y*Math.sin(R*3)+w*(Math.sin(N-c*1.4+m*1.35)+.22*Math.sin(N*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,D(-8));for(let b=0;b<=n+8;b+=6)t.lineTo(b,D(b));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=TM(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let T=Math.round(n*l/2600*a.density/50);for(let b=0;b<T;b++){let R=Bn(b+m*523)*n,N=o+Bn(b+m*922+48)*l;t.fillStyle=TM(_c(p[m],[193,206,179],.24),.16);let z=1+Bn(b+683)*3;t.fillRect(R,N,z,1+Bn(b+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Vf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],ja={...Object.fromEntries(Vf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},X0="quiet-sea-gold-ink-v1";function AM(){try{let e=JSON.parse(localStorage.getItem(X0)||"null");if(!e||typeof e!="object")return{...ja};let t=Object.fromEntries(Vf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:ja[n];return t}catch{return{...ja}}}var $e=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},wM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),CM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),kf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...ja},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=$e(a+23)*t,o=$e(a+492)*n,l=.3+$e(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+$e(a+172)))}for(let a=0;a<t*n/230;a++){let r=$e(a+715)*t,o=$e(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+$e(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+$e(a+192)*5,o+($e(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=CM(wM(a.baseColor),[5,22,52],f*.53),h=CM(wM(a.lineColor),[204,170,96],f*.2),p=(E=1)=>`rgba(${h.join(",")},${E})`,g=E=>l+Math.min(31,c*.048)*a.height*(Math.sin(E/Math.max(400,n)*9+o*.14)+.38*Math.sin(E/Math.max(400,n)*19-.7))+Math.sin(E*.075)*.65,S=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(E,w)=>{for(let D of S){let T=(E-D.x)/D.rx,b=(w-D.y)/D.ry,R=T*T+b*b,N=(2.65+.13*Math.sin(o*.2+D.seed))*Math.exp(-R*.65),z=Math.cos(N),H=Math.sin(N);E=D.x+(T*z-b*H)*D.rx,w=D.y+(T*H+b*z)*D.ry}return[E,w]},u=(E,w)=>{if(E.length<2)return;let D=E.map((T,b)=>{let R=E[Math.max(0,b-1)],N=E[Math.min(E.length-1,b+1)],z=N[0]-R[0],H=N[1]-R[1],Z=Math.hypot(z,H)||1;return[-H/Z,z/Z]});t.fillStyle=p(w),t.beginPath();for(let T=0;T<E.length;T++){let[b,R,N]=E[T],[z,H]=D[T];T===0?t.moveTo(b+z*N,R+H*N):t.lineTo(b+z*N,R+H*N)}for(let T=E.length-1;T>=0;T--){let[b,R,N]=E[T],[z,H]=D[T];t.lineTo(b-z*N,R-H*N)}t.closePath(),t.fill()},v=(E,w)=>{let D=(E-n*.5)/Math.max(500,n)*8/a.length,T=Math.min(.145,.105*a.height*(1+s.wind*.2)),b=c*T*(.35+.65*w),R=w*3.2+.3*Math.sin(w*4);return g(E)+w*(i-g(E))+b*(Math.sin(D+o*.28+R)+.32*Math.sin(D*1.65-o*.17-w*2)+.09*Math.sin(D*5.7+w*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,g(0));for(let E=0;E<=n+8;E+=5)t.lineTo(E,g(E));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let M=Math.round(a.density);for(let E=-2;E<M+3;E++){let w=(E+.8*$e(E+75))/M,D=$e(E+153)*6.283,T=(.4+$e(E+941)*.33)*(1-s.cloud*.12),b=(.45+a.width*2.15)*(.6+.4*Math.max(0,w))*(.6+$e(E+623)),R=H=>v(H,w)+Math.sin(H*.1+D)*.65+Math.sin(H*.43+E)*.32,N=[],z=()=>{if(N.length<2){N=[];return}u(N,T*(.5+.5*$e(N[0][0]+E*331))),N=[]};for(let H=-8;H<=n+8;H+=3){let Z=Math.floor((H+8)/Math.max(13,n/49));if($e(E*137+Z)>.82){z();continue}let j=.05+1.35*Math.pow(.5+.5*Math.sin(H*.023+D),2.1)+.32*$e(Math.floor(H/3)+E*739),[ot,q]=m(H,R(H));N.push([ot,q,Math.max(.08,b*j*.5)])}z()}let y=Math.round(a.spectrum*n*c/10500);for(let E=0;E<y;E++){let w=(.02+.96*$e(E+1923))*n,D=.025+.95*$e(E+836),[T,b]=m(w,v(w,D)),R=(2.2+$e(E+418)*4.2)*(.65+.35*D),N=.78+.15*Math.sin(o*.65+E*3.7);t.fillStyle=p(N),t.beginPath(),t.moveTo(T,b-R*1.5),t.quadraticCurveTo(T+R*.2,b-R*.18,T+R*.75,b),t.quadraticCurveTo(T+R*.17,b+R*.2,T,b+R*1.5),t.quadraticCurveTo(T-R*.2,b+R*.2,T-R*.75,b),t.quadraticCurveTo(T-R*.18,b-R*.2,T,b-R*1.5),t.fill(),E%4===0&&(t.fillStyle=p(.45),t.fillRect(T+R*1.6,b+R,1,1))}let x=[];for(let E=0;E<=n+3;E+=3){if($e(Math.floor(E/19)+319)>.9){u(x,.8),x=[];continue}let w=.25+1.1*Math.pow(.5+.5*Math.sin(E*.028+.8),1.6);x.push([E,g(E)+.7,(.6+a.width*1.4)*w])}u(x,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var nR=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],iR=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],W0=nR.map((e,t)=>({title:e,works:iR.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var q0=Math.PI*2,Yt=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ke=(e,t,n)=>e.map((i,s)=>i+(t[s]-i)*n),Ge=(e,t=1)=>`rgba(${e.map(n=>Math.round(Math.max(0,Math.min(255,n)))).join(",")},${t})`,Y0=(e,t,n)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)},Co=new Map;function RM(e,t,n,i,s){let a=Yt(s+2701)*q0,r=.45+Yt(s+2801)*.8,o=4+s%3;e.beginPath();for(let l=0;l<o;l++){let c=a+l*q0/o,f=i*(.55+Yt(s*7+l+2901)*.45),d=t+Math.cos(c)*f,h=n+Math.sin(c)*f*r;l?e.lineTo(d,h):e.moveTo(d,h)}e.closePath()}function Z0(e,t,n,i,s,a){let r=Ke(i,[225,220,199],.4),o=Ke(i,[0,0,0],.65);for(let l=0;l<t*n/s;l++){let c=.5+Yt(l+40)*1.8;e.fillStyle=Ge(l%3?r:o,a*(.35+Yt(l+14))),e.fillRect(Yt(l+12)*t,Yt(l+18)*n,c,c*(.5+Yt(l+20)*.5))}}function sR(e,t,n,i,s){for(let a=0;a<4;a++){let r=t*(a*.32-.3);e.fillStyle=Ge(Ke(s,i,.35),.09),e.beginPath(),e.moveTo(r,0),e.lineTo(r+t*.035,0),e.lineTo(r+t*.5,n),e.lineTo(r+t*.22,n),e.closePath(),e.fill()}}function aR(e,t,n,i,s){let a=Ke(s,i,.34),r=Ke(s,i,.68),o=Math.max(t,n);e.save(),e.translate((t-o)/2,(n-o)/2),e.scale(o/1e3,o/1e3);let l=[[[-60,1e3],[170,650],[420,940],[545,710]],[[545,710],[670,475],[800,720],[1010,460]],[[290,840],[70,580],[380,535],[430,650]],[[545,710],[305,570],[360,360],[630,410]],[[720,640],[980,610],[960,285],[735,330]],[[630,410],[650,210],[375,130],[335,280]]],c=(p,g)=>{let S=1-g;return[S*S*S*p[0][0]+3*S*S*g*p[1][0]+3*S*g*g*p[2][0]+g*g*g*p[3][0],S*S*S*p[0][1]+3*S*S*g*p[1][1]+3*S*g*g*p[2][1]+g*g*g*p[3][1]]};function f(p,g){e.save(),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.strokeStyle=Ge(a),e.lineWidth=g,e.lineCap="round",e.stroke(p),e.shadowColor="transparent",e.strokeStyle=Ge(r,.5),e.lineWidth=.7,e.stroke(p),e.restore()}function d(p,g,S,m,u,v,M){let y=D=>[S*D,Math.sin(D*Math.PI)*S*v],x=D=>Math.pow(Math.sin(D*Math.PI),.75)*m*(.76+.24*Math.sin(D*Math.PI*13+M)),E=new Path2D;for(let D=0;D<2;D++)for(let T=0;T<=48;T++){let b=D?1-T/48:T/48,[R,N]=y(b),z=x(b)*(D?-1:1);!D&&!T?E.moveTo(R,N+z):E.lineTo(R,N+z)}E.closePath();for(let D of[.18,.3,.44,.59,.73,.84])for(let T of[-1,1]){let b=y(D-.035),R=y(D+.07),N=T*x(D+.07)*.7;E.moveTo(b[0],b[1]+T*2),E.bezierCurveTo(b[0]+S*.055,b[1]+N*.16,R[0]+S*.035,R[1]+N*.65,R[0],R[1]+N),E.bezierCurveTo(R[0]-S*.07,R[1]+N*.55,b[0]-S*.035,b[1]+N*.2,b[0],b[1]+T*2),E.closePath()}e.save(),e.translate(p,g),e.rotate(u),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.fillStyle=Ge(a),e.fill(E,"evenodd"),e.shadowColor="transparent",e.strokeStyle=Ge(r,.46),e.lineWidth=.65,e.stroke(E);let w=new Path2D;w.moveTo(0,0);for(let D=1;D<=32;D++){let T=y(D/32);w.lineTo(...T)}e.strokeStyle=Ge(r,.45),e.lineWidth=.65,e.stroke(w),e.restore()}function h(p,g,S,m,u){let v=p-Math.cos(m)*S,M=g-Math.sin(m)*S,y=new Path2D;for(let x=0;x<=96;x++){let E=x/96,w=m+E*q0*1.35,D=S*Math.pow(1-E,1.15),T=v+Math.cos(w)*D,b=M+Math.sin(w)*D;x?y.lineTo(T,b):y.moveTo(T,b)}f(y,u)}l.forEach((p,g)=>{let S=new Path2D;S.moveTo(...p[0]),S.bezierCurveTo(...p[1],...p[2],...p[3]),f(S,8-g*.6),[.16,.35,.57,.79].forEach((M,y)=>{let x=M+(Yt(g*19+y+85)-.5)*.06,E=c(p,x),w=c(p,x+.01),D=Math.atan2(w[1]-E[1],w[0]-E[0]);for(let T of[-1,1]){if(g>3&&y===0&&T===1)continue;let b=g*71+y*13+T+200;d(E[0],E[1],100+Yt(b)*86,22+Yt(b+15)*27,D+T*(.65+Yt(b+25)*.5),T*(.12+Yt(b+35)*.19),b)}});let u=p[3],v=Math.atan2(u[1]-p[2][1],u[0]-p[2][0]);h(u[0],u[1],47+Yt(g+800)*31,v-Math.PI/2,4.6-g*.3)}),[[258,786,63,.3],[470,582,72,2.2],[813,506,67,-.5],[493,326,56,2.7]].forEach(([p,g,S,m])=>{h(p,g,S,m,3.6),h(p+7,g-5,S*.77,m+.08,1.1)}),e.restore(),e.save(),e.globalCompositeOperation="destination-in",e.fillStyle="rgba(0,0,0,.23)",e.fillRect(0,0,t,n),e.restore(),Z0(e,t,n,s,280,.035)}function rR(e,t,n,i,s){Z0(e,t,n,s,70,.23);let a=[Ke(i,[228,239,235],.7),Ke(i,[210,188,229],.65),Ke(i,[239,214,159],.65)];for(let r=0;r<t*n/650;r++){let o=Yt(r+100)*t,l=Yt(r+200)*n,c=.9+Yt(r+300)*2.9;e.fillStyle=Ge(a[r%3],.12+Yt(r+400)*.28),RM(e,o,l,c,r),e.fill(),r%4===0&&(e.strokeStyle=Ge(a[(r+1)%3],.25),e.lineWidth=.6,e.stroke())}for(let r=0;r<25;r++){let o=Yt(r+510)*t,l=Yt(r+610)*n,c=8+Yt(r+710)*32,f=e.createRadialGradient(o,l,0,o,l,c);f.addColorStop(0,Ge(a[r%3],.035)),f.addColorStop(1,Ge(a[r%3],0)),e.fillStyle=f,e.fillRect(o-c,l-c,c*2,c*2)}}function oR(e,t,n,i,s){let r=[Ke(s,i,.08),Ke(s,i,.2),Ke(s,i,.34),Ke(s,[0,2,7],.25)];for(let o=0;o<n;o+=8)for(let l=0;l<t;l+=8){let c=l/8,f=o/8,d=Yt(c*73+f*193+811);if(d<.34)continue;let h=Yt(Math.floor(c/6)*97+Math.floor(f/6)*251);e.fillStyle=Ge(r[Math.floor((d*.7+h*.3)*4)%4],.18+d*.38),e.fillRect(l,o,8,8)}for(let o=0;o<t*n/1300;o++){let l=Math.floor(Yt(o+912)*t/8)*8,c=Math.floor(Yt(o+1012)*n/8)*8;e.fillStyle=Ge(Ke(i,[202,222,207],.3),.1+Yt(o+111)*.14),e.fillRect(l,c,8,8)}}function lR(e,t){let n=[...e,...t].map(o=>Math.round(o/8)).join(":");if(Co.has(n))return Co.get(n);let i=document.createElement("canvas");i.width=96,i.height=96;let s=i.getContext("2d"),a=s.createImageData(96,96),r=[Ke(t,e,.5),Ke(e,[177,220,229],.46),Ke(e,[247,243,215],.78)];for(let o=0;o<96;o++)for(let l=0;l<96;l++){let c=(l-47.5)/45,f=(o-47.5)/45,d=c*c+f*f;if(d>=1)continue;let h=Math.sqrt(1-d),p=-.45*c-.55*f+.7*h,g=p>.91?2:p>.64?1:0,S=Math.sqrt(d),m=(S>.91?.66:S>.72?.25:.055)+(g===2?.46:0),u=1-Y0(.97,1,S),v=(o*96+l)*4;for(let M=0;M<3;M++)a.data[v+M]=r[g][M];a.data[v+3]=Math.min(1,m)*u*255}return s.putImageData(a,0,0),Co.set(n,i),Co.size>4&&Co.delete(Co.keys().next().value),i}function DM(e,{w:t,h:n,ratio:i,color:s,deep:a}){let r=document.createElement("canvas");r.width=Math.ceil(t*i),r.height=Math.ceil(n*i);let o=r.getContext("2d");o.scale(i,i),e===0&&sR(o,t,n,s,a),e===1&&aR(o,t,n,s,a),e===2&&rR(o,t,n,s,a),e===3&&Z0(o,t,n,a,190,.05),e===4&&oR(o,t,n,s,a),o.globalCompositeOperation="destination-in";let l=o.createLinearGradient(0,0,0,n*.33);return l.addColorStop(0,"#0000"),l.addColorStop(.25,"#0000"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,n),o.globalCompositeOperation="source-over",r}function UM(e,t,{w:n,h:i,color:s,deep:a,time:r,alpha:o}){if(o<=.001)return;e.save(),e.globalAlpha=o;let l=c=>Y0(i*.13,i*.33,c)*(1-Y0(i*.95,i*1.06,c));if(t===0){let c=lR(s,a),f=Math.max(12,Math.round(n/62));for(let d=0;d<f;d++){let h=i*.94,p=15+Yt(d+21)*18,g=Yt(d+41)*n+Math.sin(r*.5+d)*8+Math.sin(r*.17+d*2)*5,S=i*.1+((Yt(d+61)*h-r*p)%h+h)%h,m=8+Yt(d+81)*24;e.globalAlpha=o*l(S)*(.55+Yt(d+101)*.4),e.drawImage(c,g-m,S-m,m*2,m*2)}}if(t===3){let c=Ke(s,[235,204,143],.88),f=Math.max(14,Math.round(n/36));for(let d=0;d<f;d++){let h=i*.94,p=11+Yt(d+31)*12,g=Yt(d+71)*n,S=E=>g+Math.sin(E*.35+d)*9+Math.sin(E*.11+d*2)*5,m=S(r),u=i*.1+((Yt(d+91)*h-r*p)%h+h)%h,v=2.7+Yt(d+131)*3.4,M=60+Yt(d+151)*100,y=(.45+Yt(d+171)*.4)*l(u),x=e.createLinearGradient(m,u,m,u+M);x.addColorStop(0,Ge(c,y*.7)),x.addColorStop(.45,Ge(c,y*.28)),x.addColorStop(1,Ge(c,0)),e.strokeStyle=x,e.lineWidth=.65+Yt(d+191)*.55,e.lineCap="round",e.beginPath(),e.moveTo(m,u);for(let E=1;E<=22;E++){let w=E/22,D=S(r-w*M/p)+Math.sin(w*9+d)*2*w;e.lineTo(D,u+w*M)}e.stroke(),e.fillStyle=Ge(c,y),e.beginPath(),e.moveTo(m,u-v*1.8),e.lineTo(m+v*.27,u-v*.3),e.lineTo(m+v,u),e.lineTo(m+v*.27,u+v*.3),e.lineTo(m,u+v*1.8),e.lineTo(m-v*.27,u+v*.3),e.lineTo(m-v,u),e.lineTo(m-v*.27,u-v*.3),e.closePath(),e.fill()}}if(t===2)for(let c=0;c<45;c++){let f=Yt(c+1131)*n,d=Yt(c+1251)*i,h=1.8+Yt(c+1381)*3.3,p=5.5+Yt(c+7001)*5,g=r+Yt(c+7101)*23,S=Math.floor(g/p),m=0;for(let u=S-1;u<=S+1;u++){let v=c*97+u*173,M=(u+.22+Yt(v+7201)*.56)*p,y=1.6+Yt(v+7301)*1.8,x=.4+Yt(v+7401)*.6;m+=Math.exp(-Math.pow((g-M)/y,2)*2)*x}e.fillStyle=Ge(Ke(s,c%2?[240,217,174]:[204,226,243],.77),Math.min(1,m)*.62*l(d)),RM(e,f,d,h,c+5e3),e.fill()}if(t===4){let f=Math.max(16,Math.round(n/42)),d=Ke(s,[239,225,174],.72);for(let h=0;h<f;h++){let p=Math.round(Yt(h+1511)*n/4)*4,g=Math.round(Yt(h+1611)*i/4)*4,S=(.35+.45*Math.pow(.5+.5*Math.sin(r*.6+h*2.1),3))*l(g);e.fillStyle=Ge(d,S*.55),e.fillRect(p-8,g,20,4),e.fillRect(p,g-8,4,20),e.fillStyle=Ge(d,S),e.fillRect(p,g,4,4),e.fillStyle=Ge(d,S*.14),e.fillRect(p-12,g,4,4),e.fillRect(p+12,g,4,4),e.fillRect(p,g-12,4,4),e.fillRect(p,g+12,4,4)}}e.restore()}var LM=["cel","paper","mineral","gold","pixel"],cR=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function NM(e){let t=document.createElement("canvas");t.className="is-current",t.setAttribute("aria-hidden","true"),e.append(t);let n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas");i.width=48,i.height=12;let s=i.getContext("2d",{willReadFrequently:!0}),a=matchMedia("(prefers-reduced-motion: reduce)"),r=new Map,o=null,l=-1/0,c=-1/0,f=!0,d=0,h=0,p=-1/0,g=new ResizeObserver(()=>{f=!0,r.clear()});g.observe(e);function S(m,u){let v=e.getBoundingClientRect(),M=v.width,y=v.height;if(!M||!y||!o)return;let x=Math.min(devicePixelRatio||1,1.25,1440/M),E=Math.ceil(M*x),w=Math.ceil(y*x);(t.width!==E||t.height!==w)&&(t.width=E,t.height=w,r.clear()),n.setTransform(x,0,0,x,0,0);let D=H=>"rgb("+H.map(Math.round).join(",")+")",T=o.map(H=>Math.max(4,H*.23)),b=[[0,o],[.1624,o.map((H,Z)=>H*.55+T[Z]*.45)],[.406,o.map((H,Z)=>H*.12+T[Z]*.88)],[.58,T]];function R(H){for(let Z=1;Z<b.length;Z++)if(H<=b[Z][0]){let[j,ot]=b[Z-1],[q,_t]=b[Z],Mt=(H-j)/(q-j);return ot.map((vt,Xt)=>vt+(_t[Xt]-vt)*Mt)}return T}if(d===4&&m-p>=850)for(let H=0;H<y;H+=8)n.fillStyle=D(R(H/y)),n.fillRect(0,H,M,8);else{let H=n.createLinearGradient(0,0,0,y);for(let[Z,j]of b)H.addColorStop(Z,D(j));H.addColorStop(1,D(T)),n.fillStyle=H,n.fillRect(0,0,M,y)}let N=cR((m-p)/850);function z(H,Z){if(Z<.001)return;let j=[H,E,w,...o.map(ot=>Math.round(ot/8))].join(":");r.has(j)||(r.set(j,DM(H,{w:M,h:y,ratio:x,color:o,deep:T})),r.size>4&&r.delete(r.keys().next().value)),n.globalAlpha=Z,n.drawImage(r.get(j),0,0,M,y),n.globalAlpha=1,UM(n,H,{w:M,h:y,color:o,deep:T,time:u,alpha:Z})}N<1&&z(h,1-N),z(d,N),e.dataset.surfaceColor=D(o),e.dataset.deepColor=D(T),e.dataset.material=LM[d],f=!1,c=m}return{setTheme(m){e.dataset.theme=LM[m],m!==d&&(h=d,d=m,p=performance.now(),f=!0)},syncSurface(m,u,{elapsed:v=u/1e3,paused:M=!1}={}){if(!m.width||!m.height)return;let y=u-p<850,x=(d!==1||y&&h!==1)&&!M&&!a.matches&&e.closest("#voyage").classList.contains("is-dived"),E=u-l>=180;if(!(!f&&!E&&!y&&!x)&&!(!f&&!E&&u-c<40)){if(E||!o){l=u,s.drawImage(m,0,m.height*.72,m.width,m.height*.26,0,0,i.width,i.height);let w=s.getImageData(0,0,i.width,i.height).data,D=new Map;for(let R=0;R<w.length;R+=4){let N=(w[R]>>4)*256+(w[R+1]>>4)*16+(w[R+2]>>4),z=D.get(N);z||(z=[0,0,0,0],D.set(N,z)),z[0]+=w[R],z[1]+=w[R+1],z[2]+=w[R+2],z[3]++}let T=[...D.values()].reduce((R,N)=>N[3]>R[3]?N:R),b=T.slice(0,3).map(R=>R/T[3]);o=o?o.map((R,N)=>R+(b[N]-R)*.35):b}S(u,a.matches?0:v)}},dispose(){g.disconnect(),r.clear(),t.remove()}}}function IM(e){let t=e.querySelector(".dive-slider-handle"),n=document.createElement("span");n.className="slider-light-field",n.setAttribute("aria-hidden","true"),e.append(n);let i=new Set,s=-1,a=0,r=0,o=h=>(h+.5)/5*100,l=document.createElement("span");l.className="slider-stops",l.setAttribute("aria-hidden","true");let c=Array.from({length:5},(h,p)=>{let g=document.createElement("i");return g.className="slider-stop",g.style.left=o(p)+"%",g.dataset.stop=String(p),l.append(g),g});e.insertBefore(l,t);function f(){clearTimeout(r);for(let h of i)h.cancel();i.clear(),n.replaceChildren()}function d(h,p,g,S=!1,m){let u=h.animate(p,{fill:"both",...g});i.add(u);let v=()=>{i.delete(u),S&&h.remove()};return u.onfinish=()=>{v(),u.oncancel=null,u.cancel(),m?.()},u.oncancel=v,u}return{select(h,p=!0){if(h===s)return;let g=s,S=++a;if(s=h,f(),c.forEach((x,E)=>{x.classList.toggle("is-current",E===h),x.classList.remove("is-lit")}),t.style.left=o(h)+"%",e.style.setProperty("--stop",String(h)),e.dataset.lightMotion="idle",!p||g<0||matchMedia("(prefers-reduced-motion: reduce)").matches){c[h].classList.add("is-lit");return}e.dataset.lightMotion="attracting";let m=e.clientWidth,u=o(g)/100*m,v=o(h)/100*m,M=t.cloneNode(!1);M.classList.add("slider-old-light"),M.style.left=o(g)+"%",n.append(M),d(M,[{opacity:.85,transform:"translateX(-50%) scaleX(1)"},{opacity:0,transform:"translateX(-50%) scaleX(.25)"}],{duration:380,easing:"ease-in"},!0);let y=document.createElement("i");y.className="slider-attractor",y.style.left=o(h)+"%",n.append(y),d(y,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:.15,offset:.3,transform:"translate(-50%,-50%) scale(.7)"},{opacity:.55,offset:.8,transform:"translate(-50%,-50%) scale(1.2)"},{opacity:0,transform:"translate(-50%,-50%) scale(.8)"}],{duration:900},!0);for(let x=0;x<14;x++){let E=document.createElement("i");E.className="slider-light-mote",n.append(E);let w=u+Math.sin(x*2.4)*Math.min(32,m*.04),D=Math.sin(x*1.7)*5,T=v-w,b=(R,N,z)=>`translate3d(${w+T*R}px,${N}px,0) scaleX(${z})`;d(E,[{offset:0,opacity:0,transform:b(0,D,.5)},{offset:.16,opacity:.8,transform:b(.025,D*.9,1)},{offset:.52,opacity:1,transform:b(.22,D*.6,2.5)},{offset:.83,opacity:.9,transform:b(.66,D*.2,4)},{offset:1,opacity:0,transform:b(1,0,.25)}],{duration:560+x%4*45,delay:x%5*16,easing:"cubic-bezier(.3,0,.9,.55)"},!0)}r=setTimeout(()=>{S===a&&(c[h].classList.add("is-lit"),e.dataset.lightMotion="igniting")},780),d(t,[{offset:0,opacity:.03,transform:"translateX(-50%) scaleX(.15)"},{offset:.5,opacity:.08,transform:"translateX(-50%) scaleX(.25)"},{offset:.72,opacity:.7,transform:"translateX(-50%) scaleX(.8)"},{offset:1,opacity:1,transform:"translateX(-50%) scaleX(1)"}],{duration:1100,easing:"ease-out"},!1,()=>{S===a&&(e.dataset.lightMotion="idle")})},dispose(){f(),l.remove(),n.remove()}}}function OM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui";let o=Array.from({length:49},(B,X)=>{let at=-Math.PI/2+X*Math.PI/48,Et=X%4===0?274:280;return`<path d="M${(Et*Math.cos(at)).toFixed(2)} ${(300+Et*Math.sin(at)).toFixed(2)}L${(286*Math.cos(at)).toFixed(2)} ${(300+286*Math.sin(at)).toFixed(2)}"/>`}).join(""),l=Array.from({length:12},(B,X)=>`<path d="${Array.from({length:145},(Et,yt)=>{let ct=-Math.PI/2+yt*Math.PI/144,Ut=90+X*10+7*Math.sin(ct*20+X*.8);return`${yt?"L":"M"}${(Ut*Math.cos(ct)).toFixed(2)} ${(300+Ut*Math.sin(ct)).toFixed(2)}`}).join("")}"/>`).join(""),c=[-1,1].map(B=>`<g transform="translate(0 300) scale(1 ${B})"><path d="M293 0C287 28 299 42 282 67C275 80 271 67 280 62C294 57 288 100 265 119C255 127 256 110 267 112M251 143C244 156 255 164 240 177C228 188 223 175 234 170C245 167 224 204 205 212M184 230C171 235 179 250 159 253C145 256 150 240 159 242M130 266C117 272 122 282 103 283C90 283 96 271 105 273M76 287C62 293 54 282 42 293L10 296"/><path d="M279 62l6-9 2 11-8-2M234 170l9-4-3 10-6-6M159 242l7-7 1 10-8-3M105 273l8-5-1 9-7-4"/></g>`).join(""),f=[],d=[11,5,17,7,9,4,14],h=[5,3,6,4,7];for(let B=0,X=0;B<360;X++){let at=Math.min(360,B+d[X%d.length]),Et=B*Math.PI/180,yt=at*Math.PI/180;f.push(`<path class="dial-ring-segment" d="M${(298*Math.cos(Et)).toFixed(2)} ${(300+298*Math.sin(Et)).toFixed(2)}A298 298 0 0 1 ${(298*Math.cos(yt)).toFixed(2)} ${(300+298*Math.sin(yt)).toFixed(2)}"/>`),B=at+h[X%h.length]}let p=[.38,.51,.68,.79,1].map((B,X)=>`<span class="light-ripple" aria-hidden="true" style="--ring-ratio:${(X===4?1:B+(Math.random()-.5)*.045).toFixed(3)};--ring-width:${(.8+Math.random()*2).toFixed(2)}px;--ring-time:${(5.8+Math.random()*4).toFixed(2)}s;--ring-phase:${(-Math.random()*9).toFixed(2)}s;--ring-delay:${X*.11}s"></span>`).join("");r.innerHTML=`
    <button class="work-light" type="button" aria-label="\u4E0B\u6F5C\u67E5\u770B\u4F5C\u54C1" aria-describedby="dive-instruction" hidden><span class="light-halo" aria-hidden="true"></span>${p}</button>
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
    </section>`,e.append(r);let g=B=>r.querySelector(B),S=g(".work-light"),m=g(".dive-view"),u=NM(a),v=g(".dive-story"),M=g(".dive-display"),y=g(".dive-dial-face"),x=g(".dive-surface"),E=g("#portfolio-sea"),w=IM(E),D=W0.map(()=>0),T=[...e.children].filter(B=>B!==r),b=new AbortController,R=b.signal,N=g(".dive-dial"),z=g(".dive-dial-toggle"),H=g(".dial-ring-rotor"),Z=g(".dial-cloak"),j=g(".dial-rift"),ot=j.querySelector("path"),q=0,_t=0,Mt=0;function vt(B){Mt=B;let X=N.clientWidth,Et=(ct=>{let Ut=Math.max(0,Math.min(1,ct));return Ut*Ut*(3-2*Ut)})((B-.68)/.32);function yt(ct){let Ut=ct,P=30/X+(.7-30/X)*B,it=(P+(1.05-P)*Et)*ct,ft=1.05*ct*Math.pow(B,.85),Tt=Math.sin(B*Math.PI)*Math.sin(B*Math.PI*2)*ct*.045,st=it*(.14+.412*Et),tt=.1+.452*Et;return`M0 ${Ut-ft}C${st} ${Ut-ft+Tt} ${it} ${Ut-ft*tt} ${it} ${Ut}C${it} ${Ut+ft*tt} ${st} ${Ut+ft-Tt} 0 ${Ut+ft}Z`}Z.style.clipPath=`path('${yt(X)}')`,Z.style.opacity=B>0?"1":"0",Z.style.transform=`perspective(700px) rotateY(${-9*(1-B)}deg) skewY(${Math.sin(B*Math.PI)*1.2}deg)`,z.style.width=30+(.7*X-30)*B+"px",ot.setAttribute("d",yt(300)),j.style.opacity=String(Math.sin(B*Math.PI)*.55),N.style.setProperty("--cloak-tension",String(Math.sin(B*Math.PI))),N.dataset.revealProgress=B.toFixed(3)}function Xt(B){if(clearTimeout(q),B===N.classList.contains("is-open"))return;N.classList.toggle("is-open",B),N.classList.remove("is-arrived"),z.setAttribute("aria-expanded",String(B)),!B&&y.contains(document.activeElement)&&z.focus({preventScroll:!0}),y.inert=!B,cancelAnimationFrame(_t);let X=Mt,at=B?1:0,Et=performance.now(),yt=(matchMedia("(prefers-reduced-motion: reduce)").matches?120:B?1250:700)*Math.abs(at-X);function ct(Ut){let P=yt?Math.min(1,(Ut-Et)/yt):1,it=P*P*(3-2*P);vt(X+(at-X)*it),P<1?_t=requestAnimationFrame(ct):B&&N.classList.add("is-arrived")}_t=requestAnimationFrame(ct)}vt(0),window.addEventListener("resize",()=>vt(Mt),{signal:R});function kt(){clearTimeout(q),q=setTimeout(()=>{if(Dt){kt();return}Xt(!1)},1e3)}N.addEventListener("pointerenter",B=>{B.pointerType!=="touch"&&Xt(!0)},{signal:R}),N.addEventListener("pointerleave",B=>{B.pointerType!=="touch"&&kt()},{signal:R}),z.addEventListener("click",()=>Xt(!0),{signal:R}),z.addEventListener("keydown",B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),Xt(!0))},{signal:R}),N.addEventListener("focusin",()=>clearTimeout(q),{signal:R}),N.addEventListener("focusout",B=>{N.contains(B.relatedTarget)||kt()},{signal:R}),e.addEventListener("pointerdown",B=>{N.contains(B.target)||Xt(!1)},{signal:R});let Qt=0,Zt=0,et=!1,lt=null,St=0,Bt=0,zt=0,Kt=0,Ee=()=>W0[Qt],I=()=>Ee().works[Zt];function de(B,X=!0){Zt=B,D[Qt]=B,X&&n(I().time),G()}function Gt(B,X){Qt!==B&&(Qt=B,Zt=D[Qt],n(I().time),G()),X&&t(B)}let Ft=-1,Ct=0,pe=0,Rt=.57,Wt=(B,X)=>(B%X+X)%X,_e=(B,X)=>Wt(B+X/2,X)-X/2,we=matchMedia("(prefers-reduced-motion: reduce)");function U(){let B=y.children.length;H.setAttribute("transform",`rotate(${-Ct*Rt*180/Math.PI} 0 300)`);let X=Math.min(1.46,B*Rt/2);[...y.children].forEach((at,Et)=>{let yt=_e(Et-Ct,B)*Rt,ct=Math.max(0,Math.min(1,(X-Math.abs(yt))/.24));at.style.left=86*Math.cos(yt)+"%",at.style.top=50+43*Math.sin(yt)+"%",at.style.setProperty("--tick-visibility",String(ct)),at.style.visibility=ct<=.001?"hidden":"visible",at.tabIndex=ct<=.001?-1:0})}function A(){let B=Ee().works,X=B.length;cancelAnimationFrame(pe),Ft!==Qt&&(Ft=Qt,Ct=Zt,y.replaceChildren(...B.map((P,it)=>{let ft=document.createElement("button");ft.type="button";let Tt=document.createElement("span");Tt.className="dial-time-ink",[...P.label].forEach((tt,wt)=>{let Ht=document.createElement("span");Ht.className="time-glyph",Ht.textContent=tt,Ht.style.setProperty("--glyph",wt),Tt.append(Ht)});let st=document.createElement("span");st.className="dial-time-motes",st.setAttribute("aria-hidden","true");for(let tt=0;tt<15;tt++){let wt=document.createElement("i"),Ht=tt*2.4;wt.style.setProperty("--tx",(tt%5-2)*8+"px"),wt.style.setProperty("--dx",Math.cos(Ht)*(25+tt%4*8)+"px"),wt.style.setProperty("--dy",Math.sin(Ht)*(20+tt%3*9)+"px"),wt.style.setProperty("--spark",tt%5),st.append(wt)}return ft.append(Tt,st),ft.setAttribute("aria-label",P.label+" "+P.title),ft.onclick=()=>de(it),ft}))),[...y.children].forEach((P,it)=>{P.setAttribute("aria-pressed",String(it===Zt)),P.style.setProperty("--reveal-order",Math.abs(_e(it-Zt,X)))});let at=Ct,Et=_e(Zt-at,X);if(!et||we.matches||Math.abs(Et)<.001){Ct=at+Et,U();return}let yt=performance.now(),ct=380+Math.abs(Et)*210;function Ut(P){let it=Math.min(1,(P-yt)/ct),ft=it*it*(3-2*it);Ct=at+Et*ft,U(),it<1&&(pe=requestAnimationFrame(Ut))}pe=requestAnimationFrame(Ut)}function G(){let B=I();u.setTheme(Qt,B.time);let X=document.createElement("h1");X.textContent=B.title;let at=document.createElement("p");at.className="dive-kicker",at.textContent=Ee().title+" \xB7 "+B.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let Et=document.createElement("p");Et.textContent=B.summary;let yt=document.createElement("div");if(yt.className="dive-cover",B.cover){let ct=document.createElement("img");ct.src=B.cover,ct.alt=B.title,yt.append(ct)}else yt.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";v.replaceChildren(at,X,Et),M.replaceChildren(yt),M.scrollTop=0;for(let ct of B.sections){let Ut=document.createElement("section"),P=document.createElement("h2"),it=document.createElement("p");P.textContent=ct.title,it.textContent=ct.text,Ut.append(P,it),v.append(Ut)}v.scrollTop=0,A(),E.setAttribute("aria-valuenow",String(Qt+1)),E.setAttribute("aria-valuetext",Ee().title),w.select(Qt,et)}function nt(B){if(B!==et){et=B,Bt=0,Kt=performance.now()+1550,Xt(!1),e.classList.toggle("is-dived",B),m.inert=!B;for(let X of T)X.inert=B;S.inert=B,B?(v.scrollTop=0,x.focus({preventScroll:!0})):(n(I().time),S.hidden=!1,S.focus({preventScroll:!0}))}}function ht(){lt&&de(lt.index),nt(!0)}S.onclick=ht,x.onclick=()=>nt(!1);let $=null;function Pt(B){let X=E.getBoundingClientRect(),at=Math.max(0,Math.min(4,Math.floor((B.clientX-X.left)/X.width*5)));at!==Qt&&Gt(at,!0)}E.addEventListener("pointerdown",B=>{B.button===0&&($=B.pointerId,E.setPointerCapture($),E.focus({preventScroll:!0}),Pt(B))},{signal:R}),E.addEventListener("pointermove",B=>{B.pointerId===$&&Pt(B)},{signal:R}),E.addEventListener("lostpointercapture",()=>{$=null},{signal:R}),E.addEventListener("keydown",B=>{let X={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};B.key in X&&(B.preventDefault(),Gt(Math.max(0,Math.min(4,Qt+X[B.key])),!0))},{signal:R});function xt(B){let X=y.getBoundingClientRect();return Math.atan2(B.clientY-X.top-X.height/2,Math.max(1,B.clientX-X.left))}let Dt=null;return y.addEventListener("pointerdown",B=>{B.button!==0||B.target.closest("button")||(Dt={pointer:B.pointerId,angle:xt(B),work:Zt},y.setPointerCapture(B.pointerId))},{signal:R}),y.addEventListener("pointermove",B=>{if(Dt?.pointer!==B.pointerId)return;let X=Math.round((Dt.angle-xt(B))/Rt),at=Wt(Dt.work+X,Ee().works.length);at!==Zt&&de(at)},{signal:R}),y.addEventListener("lostpointercapture",()=>{Dt=null,N.matches(":hover")||kt()},{signal:R}),y.addEventListener("wheel",B=>{if(B.preventDefault(),B.stopPropagation(),performance.now()<Kt)return;let X=Ee().works.length;de((Zt+Math.sign(B.deltaY||B.deltaX)+X)%X),Kt=performance.now()+220},{passive:!1,signal:R}),y.addEventListener("keydown",B=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(B.key))return;B.preventDefault(),B.stopPropagation();let X=Ee().works.length,at=["ArrowRight","ArrowDown"].includes(B.key)?1:-1;de((Zt+at+X)%X),y.querySelector('[aria-pressed="true"]')?.focus()},{signal:R}),e.addEventListener("wheel",B=>{if(e.querySelector("dialog[open]")||B.shiftKey||Math.abs(B.deltaX)>Math.abs(B.deltaY))return;let X=Math.sign(B.deltaY);if(!X||performance.now()<Kt)return;if(et&&X<0&&(B.target.closest(".dive-display")?M:v).scrollTop>2){Bt=0;return}if(et&&X>0||!et&&X<0)return;B.preventDefault();let at=performance.now();(at-zt>320||Math.sign(Bt)!==X)&&(Bt=0),zt=at,Bt+=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?innerHeight:1),Math.abs(Bt)>125&&(et?nt(!1):ht())},{passive:!1,signal:R}),e.addEventListener("keydown",B=>{et&&(B.key==="Escape"&&(B.preventDefault(),nt(!1)),B.key.startsWith("Arrow")&&B.stopPropagation())},{signal:R}),G(),{syncSea(B){Gt(B,!1)},update({time:B,sun:X,moon:at,scale:Et,horizon:yt,radius:ct,elapsed:Ut,paused:P}){u.syncSurface(i,performance.now(),{elapsed:Ut,paused:P}),St=B;let it=at.y<yt&&B>.58?"moon":"sun",ft=it==="sun"?X:at;if(lt=Ee().works.map((st,tt)=>({entry:st,index:tt})).filter(({entry:st})=>st.light===it).reduce((st,tt)=>!st||Math.abs(tt.entry.time-St)<Math.abs(st.entry.time-St)?tt:st,null),S.hidden=et||!lt||ft.y>yt,!S.hidden){S.style.transform=`translate3d(${ft.x*Et}px,${ft.y*Et}px,0)`,S.style.setProperty("--light-ring",ct*2*Et+16+"px"),S.style.setProperty("--halo-extent",ct*2*Et*8+"px"),S.style.setProperty("--light-size",Math.max(64,ct*2*Et+32)+"px"),S.dataset.light=it;let st=lt.entry.title+" \xB7 \u4E0B\u6F5C";S.getAttribute("aria-label")!==st&&(S.setAttribute("aria-label",st),S.title=st)}},dispose(){clearTimeout(q),cancelAnimationFrame(pe),cancelAnimationFrame(_t),w.dispose(),u.dispose(),b.abort();for(let B of T)B.inert=!1;s.before(i),s.remove(),r.remove()}}}function PM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=_=>document.querySelector(_),o=Math.PI*2,l=(_,L=0,O=1)=>Math.max(L,Math.min(O,_)),c=(_,L,O)=>_+(L-_)*O,f=(_,L,O)=>{let W=l((O-_)/(L-_));return W*W*(3-2*W)},d=_=>{let L=Math.sin(_*127.1+311.7)*43758.5453;return L-Math.floor(L)},h=_=>_.match(/\w\w/g).map(L=>parseInt(L,16)),p=(_,L,O)=>_.map((W,k)=>c(W,L[k],O)),g=(_,L=1)=>`rgba(${_.map(Math.round).join(",")},${L})`,S=(_,L,O)=>p(h(_),h(L),l(O)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],v=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],M=_=>`<svg viewBox="0 0 24 24" aria-hidden="true">${v[_]}</svg>`,y=matchMedia("(prefers-reduced-motion: reduce)").matches,x={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:y,flash:0},E=1440,w=900,D=1,T=0,b=-1,R=!1,N=[document.createElement("canvas"),document.createElement("canvas")],z=N.map(_=>_.getContext("2d")),H=document.createElement("canvas"),Z=H.getContext("2d"),j=document.createElement("canvas"),ot=j.getContext("2d"),q=1;function _t(){let _=innerWidth,L=innerHeight;D=Math.min(devicePixelRatio||1,1.65),q=L/w,E=_/q;for(let O of[s,...N,H,j])O.width=Math.round(_*D),O.height=Math.round(L*D);document.documentElement.style.setProperty("--cord-length",_<700?"89px":"105px"),b=-1}let Mt=(_,L=!0)=>{_.setTransform(1,0,0,1,0,0),L&&_.clearRect(0,0,_.canvas.width,_.canvas.height),_.setTransform(q*D,0,0,q*D,0,0)},vt=365,Xt=_=>{let L=c(-390,w+460,x.time);return(1-f(L-240,L+240,_))*f(.37,.77,x.time)},kt=(_,L,O,W,k)=>{let Y=x.time,mt=p(h(_),h(L),f(0,.27,Y));return mt=p(mt,h(O),f(.35,.66,Y)),p(mt,h(W),Xt(k))},Qt=19;function Zt(_){let W=(x.time<=.59?Math.PI*x.time/.59:Math.PI+Math.PI/2*(x.time-.59)/.41000000000000003)+(_?Math.PI:0),k=Math.min(E*.37,240),Y=Math.sin(W);return{x:E/2-k*Math.cos(W),y:vt-9-k*Y,elevation:Y}}function et(_,L=!1){let O,W,k;if(L)O=h("101f38"),W=h("2b4961"),k=h("6b8190");else{let pt=f(0,.26,x.time),bt=f(.38,.64,x.time);O=p(S("507da6","2673ad",pt),h("344c75"),bt),W=p(S("a2bdcd","77b6dc",pt),h("a995ac"),bt),k=p(S("f0c7a2","d3e9eb",pt),h("f0a479"),bt)}let Y=x.cloud*.5;O=p(O,h(L?"111c2a":"435569"),Y),W=p(W,h(L?"293846":"82919b"),Y),k=p(k,h(L?"4d5a65":"b0b9b8"),Y);let mt=_.createLinearGradient(0,0,0,vt+44);if(mt.addColorStop(0,g(O)),mt.addColorStop(.61,g(W)),mt.addColorStop(1,g(k)),_.fillStyle=mt,_.fillRect(0,0,E,w),_.save(),_.beginPath(),_.rect(0,0,E,vt),_.clip(),L){_.fillStyle="#d7e7df";for(let Lt=0;Lt<75;Lt++){let Vt=d(Lt+40)*E,me=30+d(Lt+190)*285;_.globalAlpha=(.25+.5*d(Lt+150))*(1-x.cloud)*(.8+.2*Math.sin(x.elapsed*.4+Lt)),_.beginPath(),_.arc(Vt,me,.5+d(Lt+23)*.8,0,o),_.fill()}_.globalAlpha=1;let{x:pt,y:bt}=Zt(!0),It=Qt,Ot=f(-It,4,vt-bt)*(1-x.cloud*.94),dt=_.createRadialGradient(pt,bt,It*.5,pt,bt,118);dt.addColorStop(0,g([227,241,255],Ot*.48)),dt.addColorStop(.16,g([211,232,255],Ot*.33)),dt.addColorStop(.38,g([170,210,249],Ot*.13)),dt.addColorStop(.7,g([154,194,243],Ot*.035)),dt.addColorStop(1,g([154,194,243],0)),_.fillStyle=dt,_.fillRect(pt-118,bt-118,236,236);let Nt=_.createRadialGradient(pt-5,bt-6,2,pt,bt,It);Nt.addColorStop(0,g([255,255,241],Ot)),Nt.addColorStop(.76,g([234,244,246],Ot)),Nt.addColorStop(1,g([191,214,231],Ot)),_.beginPath(),_.arc(pt,bt,It,0,o),_.fillStyle=Nt,_.fill()}else{let{x:pt,y:bt,elevation:It}=Zt(!1),Ot=Math.max(0,It),dt=Qt,Nt=f(-dt,4,vt-bt)*(1-x.cloud*.94),Lt=Nt*(.55+.45*Ot),Vt=p(h(x.time<.33?"ffaf6b":"ff8652"),h("fff3d0"),Ot),me=(8.5+(1-Ot)*3)*(17+x.cloud*7),ee=_.createRadialGradient(pt,bt,dt*.25,pt,bt,me);ee.addColorStop(0,g(Vt,.62*Lt)),ee.addColorStop(.1,g(Vt,.4*Lt)),ee.addColorStop(.26,g(Vt,.16*Lt)),ee.addColorStop(.46,g(Vt,.04*Lt)),ee.addColorStop(.56,g(Vt,.065*Lt)),ee.addColorStop(.66,g(Vt,.025*Lt)),ee.addColorStop(1,g(Vt,0)),_.fillStyle=ee,_.fillRect(pt-me,bt-me,me*2,me*2);let Fe=_.createRadialGradient(pt-1,bt-1,0,pt,bt,dt+1);Fe.addColorStop(0,g(p(Vt,h("fffefa"),.8),Nt)),Fe.addColorStop(.75,g(Vt,Nt)),Fe.addColorStop(1,g(Vt,0)),_.fillStyle=Fe,_.fillRect(pt-dt-2,bt-dt-2,2*dt+4,2*dt+4)}_.restore(),I(_,L)}function lt(_,L,O,W){let k=Math.floor(_),Y=Math.floor(L),mt=f(0,1,_-k),pt=f(0,1,L-Y),bt=(It,Ot)=>d((It%O+O)%O+Ot*293+W*619);return c(c(bt(k,Y),bt(k+1,Y),mt),c(bt(k,Y+1),bt(k+1,Y+1),mt),pt)}let St=512,Bt=152,zt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((_,L)=>{let O=new Float32Array(St*Bt);for(let k=0;k<Bt;k++)for(let Y=0;Y<St;Y++){let mt=Y/St*_.period,pt=k/Bt*_.vertical,bt=mt+(lt(mt,pt,_.period,_.seed+18)-.5)*1.4,It=pt+(lt(mt,pt,_.period,_.seed+39)-.5)*.9,Ot=0;for(let Nt=0;Nt<6;Nt++){let Lt=2**Nt;Ot+=lt(bt*Lt,It*Lt,_.period*Lt,_.seed+Nt)*.5**Nt*.51}let dt=lt(mt,pt*.65,_.period,_.seed+8);O[k*St+Y]=Ot*.74+dt*.26}let W=[!1,!0].map(()=>{let k=document.createElement("canvas");k.width=St,k.height=Bt;let Y=k.getContext("2d");return{canvas:k,context:Y,image:Y.createImageData(St,Bt),key:-1}});return{..._,index:L,density:O,layers:W}}),Kt=0,Ee=0;function I(_,L){Kt+=(x.elapsed-Ee)*(5+x.wind*19),Ee=x.elapsed;let O=Math.round(x.cloud*18),W=Math.round((1-Math.sin(l(x.time/.66)*Math.PI))*5),k=O/18,Y=W/5,mt=O*6+W;for(let pt of zt){let bt=pt.layers[Number(L)];if(bt.key!==mt){bt.key=mt;let Lt=L?[119,142,173]:p([248,250,251],[250,205,173],Y*.68),Vt=L?[21,34,54]:p([144,171,194],[47,61,81],k),me=1-pt.index/2,ee=[.49,.57,.66][pt.index]-k*[.06,.1,.19][pt.index];for(let Fe=0;Fe<Bt;Fe++)for(let ae=0;ae<St;ae++){let ce=Fe*St+ae,Re=Fe/Bt,ge=pt.density[ce],De=pt.density[Math.max(0,Fe-5)*St+(ae+St-5)%St],He=pt.density[Math.max(0,Fe-15)*St+(ae+St-14)%St],re=Math.max(0,De-ee)*2.8+Math.max(0,He-ee)*2.1,zn=l(.95-re-Re*.28+(ge-De)*1.4-k*.17),Ri=f(0,.16,Re)*(1-f(.7,1,Re)),ha=f(ee-.027,ee+.1,ge)*Ri*(.71+.29*k);for(let Fn=0;Fn<3;Fn++){let Io=c(Vt[Fn],Lt[Fn],zn);bt.image.data[ce*4+Fn]=c(Io,[163,182,203][Fn],me*(L?.13:.29))}bt.image.data[ce*4+3]=255*ha}bt.context.putImageData(bt.image,0,0)}let It=Math.max(850,E)*pt.stretch,Ot=(Kt*pt.speed+It*.31*pt.index)%It,dt=pt.top*vt,Nt=pt.height*vt;_.drawImage(bt.canvas,Ot-It,dt,It+1,Nt),_.drawImage(bt.canvas,Ot,dt,It+1,Nt)}}function de(_){if(et(_),x.time>.37){Mt(ot),et(ot,!0),ot.globalCompositeOperation="destination-in";let L=c(-390,w+460,x.time),O=f(.37,.77,x.time),W=ot.createLinearGradient(0,L-240,0,L+240);W.addColorStop(0,`rgba(0,0,0,${O})`),W.addColorStop(1,"rgba(0,0,0,0)"),ot.fillStyle=W,ot.fillRect(0,0,E,w),ot.globalCompositeOperation="source-over",_.drawImage(j,0,0,E,w)}}function Gt(_){let L=Math.pow(_/19,1.72);return{i:_,z:L,y:vt+L*(w-vt+100),amp:(1.1+L*21)*(1+x.wind*1.7),length:85+L*430,phase:_*2.394+d(_+8)*2}}function Ft(_,L){let O=_/L.length*o+L.phase-x.elapsed*(.25+L.z*.24)*(1+x.wind*.6);return L.y+L.amp*(Math.sin(O)*.65+Math.sin(O*1.9+.8)*.21+Math.sin(O*.41+L.i)*.2)}function Ct(_,L,O=0,W=-60,k=E+60){_.beginPath(),_.moveTo(W,Ft(W,L)+O);for(let Y=W+7;Y<k+7;Y+=7)_.lineTo(Y,Ft(Y,L)+O)}function pe(_,L){Ct(_,L),_.lineTo(E+70,w+60),_.lineTo(-70,w+60),_.closePath()}function Rt(_,L,O=0){let k=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][O];return kt(Wt(p(h(k[0]),h(k[1]),_)),Wt(p(h(k[2]),h(k[3]),_)),Wt(p(h(k[4]),h(k[5]),_)),Wt(p(h(k[6]),h(k[7]),_)),L)}function Wt(_){return _.map(L=>Math.round(l(L,0,255)).toString(16).padStart(2,"0")).join("")}function _e(_,L=1){return g(kt("edf3de","e7f4e9","d8ddd2","8daebe",_),L)}function we(_,L){let O=_.createLinearGradient(0,vt,0,w);O.addColorStop(0,g(Rt(0,vt,L))),O.addColorStop(1,g(Rt(1,w,L))),_.fillStyle=O,_.fillRect(0,vt-2,E,w-vt+2)}function U(_){if(e){e.draw(_,E,w,x);return}let L=x.elapsed,O=x.wind;_.fillStyle=g(kt("328acb","298bd1","427fac","233f60",vt)),_.fillRect(0,vt-2,E,w-vt+2);for(let W=1;W<=12;W++){let dt=function(Vt,me,ee,Fe,ae){_.beginPath();for(let ce=0;ce<=32;ce++){let Re=ce/32,ge=Vt+me*Re,De=It(ge)+ee*Math.pow(Math.sin(Re*Math.PI),.7);ce?_.lineTo(ge,De):_.moveTo(ge,De)}for(let ce=32;ce>=0;ce--){let Re=ce/32,ge=Vt+me*Re;_.lineTo(ge,It(ge)+(ee+Fe)*Math.pow(Math.sin(Re*Math.PI),.7))}_.closePath(),_.fillStyle=ae,_.fill()},k=Math.pow(W/12,1.85),Y=vt+k*(w-vt+75),mt=(1.8+k*35)*(1+O*1.15),pt=125+k*530,bt=W*2.43-L*(.27+k*.23)*(1+O*.4),It=Vt=>Y+mt*(Math.sin(Vt/pt*o+bt)*.8+Math.sin(Vt/pt*o*.48+bt*.7)*.28);_.beginPath(),_.moveTo(-80,It(-80));for(let Vt=-72;Vt<E+88;Vt+=8)_.lineTo(Vt,It(Vt));_.lineTo(E+90,w+100),_.lineTo(-90,w+100),_.closePath();let Ot=p(kt("338ed0","3195d8","497eab","294b6b",Y),kt("1971b5","1b79bd","315e91","193653",Y),.24+k*.5);_.fillStyle=g(Ot),_.fill();let Nt=pt*1.35,Lt=L*(3+k*7);for(let Vt=-2;Vt<E/Nt+2;Vt++){let me=Vt*Nt+W%3*Nt*.29+Lt%Nt;dt(me,Nt*.92,5+k*9,6+k*34,g(kt("185b9b","155da2","294d7d","102a46",Y))),W%2===0&&dt(me+Nt*.28,Nt*.65,1,3+k*13,g(kt("65b1dc","66b8e1","8ba6bc","50758e",Y)))}if(W%2===1||W<4){let Vt=E*.64+Math.sin(W*1.73)*(.015+k*.09)*E,me=25+k*190;_.globalAlpha=(1-x.cloud*.65)*(1-Xt(Y)*.55),dt(Vt-me*.5,me,0,1.4+k*4.5,g(kt("fff8e1","fffcea","f5dec7","a5bac5",Y))),W>7&&dt(Vt-me*.8-45,me*.4,8+k*5,1+k*2,g(kt("c6e5e9","ccecf2","c6c4d1","7d9caf",Y))),_.globalAlpha=1}}}function A(_,L,O,W,k,Y){_.save(),_.translate(L,O),_.scale(W/40,W/40),_.beginPath(),_.moveTo(-58,15),_.bezierCurveTo(-30,17,-19,9,-7,-10),_.bezierCurveTo(7,-31,40,-30,40,-8),_.bezierCurveTo(40,9,14,14,13,-1),_.bezierCurveTo(11,-12,28,-16,28,-6),_.bezierCurveTo(23,-11,17,-5,20,0),_.bezierCurveTo(28,7,36,-3,31,-12),_.bezierCurveTo(14,-26,1,-5,-7,6),_.bezierCurveTo(-25,25,-42,23,-58,22),_.closePath(),_.fillStyle=_e(O,Y===0?.8:.65),_.fill(),Y===0&&(_.strokeStyle=g(kt("3a7580","29677b","536883","294c65",O),.65),_.lineWidth=.7,_.stroke()),_.restore()}function G(_){if(t){t.draw(_,E,w,x);return}we(_,1);for(let L=1;L<20;L++){let O=Gt(L);if(_.save(),_.shadowColor=`rgba(35,77,104,${.12+O.z*.1})`,_.shadowBlur=3+O.z*5,_.shadowOffsetY=3+O.z*5,pe(_,O),_.fillStyle=g(Rt(O.z,O.y,1)),_.fill(),_.restore(),Ct(_,O),_.strokeStyle=_e(O.y,.72),_.lineWidth=1+O.z*1.5,_.stroke(),L>9)for(let W=0;W<Math.ceil(E/O.length)+1;W++){let k=W*O.length+(L*79-x.elapsed*(8+O.z*9))%O.length-O.length*.25;_.save(),_.shadowColor="#254d6740",_.shadowBlur=3,_.shadowOffsetY=3,A(_,k,Ft(k,O)+8,10+O.z*30,O.z,1),_.restore()}}}function nt(_){if(n){n.draw(_,E,w,x);return}we(_,2);for(let L=1;L<20;L++){let O=Gt(L);_.strokeStyle=g(kt("538a99","4c859c","6b7798","7ca4b7",O.y),.57),_.lineWidth=.5+O.z*.55,Ct(_,O),_.stroke();for(let W=1;W<3;W++)Ct(_,O,W*(2+O.z*3)),_.strokeStyle=g(kt("8ab3b6","7aa4b3","97a6b8","7099ae",O.y),.34),_.lineWidth=.4+O.z*.3,_.stroke();if(L<19){let W=Gt(L+1),k=19+O.z*27;_.strokeStyle=g(kt("6f9eaa","568b9f","8491a7","7298b3",O.y),.23),_.lineWidth=.55;for(let Y=-k;Y<E+k;Y+=k)_.beginPath(),_.moveTo(Y,Ft(Y,O)),_.bezierCurveTo(Y-8-O.z*10,Ft(Y,O)+12,Y+k*.75,Ft(Y+k*.5,W)-8,Y+k*.5,Ft(Y+k*.5,W)),_.stroke()}if(L>6)for(let W=0;W<Math.ceil(E/(120+O.z*120));W++){let k=W*(120+O.z*120)+(L*35-x.elapsed*7)%120,Y=Ft(k,O);_.strokeStyle=g(kt("598d9c","437a92","707c9b","a5bbca",Y),.5),_.lineWidth=.6;for(let mt=0;mt<3;mt++)_.beginPath(),_.ellipse(k,Y-2-mt*.6,6+O.z*20+mt*2,3+O.z*8+mt*1.5,-.35,0,o),_.stroke()}}}function ht(_,L,O,W,k,Y){let mt=[];for(let bt=0;bt<=88;bt++){let It=bt/88,Ot=k+It*o*1.65,dt=W*(1-It*.91);mt.push([L+Math.cos(Ot)*dt,O+Math.sin(Ot)*dt*.55])}let pt=bt=>{_.beginPath(),mt.forEach((It,Ot)=>Ot?_.lineTo(It[0],It[1]+bt):_.moveTo(It[0],It[1]+bt))};pt(3+Y*4),_.strokeStyle=g(kt("447e95","2e728e","4e6c89","173d58",O),.45),_.lineWidth=2.6+Y*2,_.stroke(),pt(0),_.strokeStyle=g(kt("d9ebe2","cde8e6","c5cdda","82abbc",O),.94),_.lineWidth=1.6+Y*1.4,_.stroke(),pt(-1),_.strokeStyle=_e(O,.7),_.lineWidth=.5+Y*.5,_.stroke()}function $(_){if(i){i.draw(_,E,w,x);return}we(_,3);for(let L=1;L<20;L++){let O=Gt(L);pe(_,O),_.fillStyle=g(Rt(O.z,O.y,3)),_.fill();for(let W=5;W>=0;W--)Ct(_,O,W*(2+O.z*2)),_.strokeStyle=W%2?g(kt("4e94a9","3e809c","647f9b","24536d",O.y),.35):_e(O.y,.6),_.lineWidth=1+O.z*.8,_.stroke();if(L>5){let W=55+O.z*155;for(let k=-1;k<E/W+1;k++){let Y=L*89+k*7,mt=k*W+(L*79-x.elapsed*(8+O.z*9))%W+(d(Y)-.5)*W*.3,pt=Ft(mt,O)+12+O.z*10;ht(_,mt,pt,(12+O.z*49)*(.65+d(Y+1)*.55),-.8+d(Y+2)*.8,O.z),L>11&&d(Y+3)>.3&&ht(_,mt+W*.51,pt+13,8+O.z*20,-.9,O.z*.7)}}}}function Pt(_){let L=Math.max(4,Math.min(9,Math.round(E/150))),O=Math.ceil(E/L),W=Math.floor(w*.405/L),k=Math.ceil(w/L),Y=k-W,mt=Math.floor(x.elapsed*7)/7,pt=Xt(w*.7),bt=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(dt=>p(h(dt),h("092744"),pt*.68)),It=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Ot=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((dt,Nt)=>p(h(dt),h(It[Nt]),pt));_.save(),_.imageSmoothingEnabled=!1;for(let dt=W-3;dt<k;dt++){let Nt=(dt-W)/Y;for(let Lt=0;Lt<O;Lt++){let Vt=Lt*L,me=dt*L,ee=Lt/O,Fe=Math.round(1.1*Math.sin(ee*11+mt*.2)+.5*Math.sin(ee*27));if(dt<W+Fe)continue;let ae=dt*733+Lt*17,ce=d(ae),Re=Lt*.12+Math.sin(dt*.12-mt*.45)*1.8,ge=Math.sin(dt*.31+Math.sin(Re)*1.5-mt*1.1)+Math.sin(Lt*.16-dt*.13+mt*.65)*.45,De=Math.max(0,Math.min(4,Math.floor(2+ge*.9+(ce-.5)*1.7)));ge>.92&&(De=0);let He=.5+Math.sin(dt*.31-mt*.7)*(.022+Nt*.025)+Math.sin(dt*.77+mt*.2)*.023,re=.055+Nt*.16+pt*(.035+Nt*.055),zn=Math.exp(-Math.pow((ee-He)/re,2)),Ri=(Math.sin(dt*.72+Lt*.46+mt*1.4)+1)*.5,ha=zn*(.55+.45*Ri)*(1-x.cloud*.8)*(1-pt*.75),Fn=bt[De],Io=zn*(.6+.4*Ri)*pt*(1-x.cloud*.55);if(ce<Math.max(ha*.8,Io*.43)){let Xf=Math.max(0,Math.min(4,Math.floor(Nt*3.3+Ri*1.4)));Fn=Ot[Xf]}else pt>.01&&ce>1-pt*.035*(1-x.cloud*.6)&&ge<.7&&(Fn=Ot[2+Math.floor(d(ae+91)*3)]);let Gf=.85+.045*Math.sin(ee*17-mt*.65)+.018*Math.sin(ee*39+mt*.4);Nt>.65&&Math.abs(Nt-Gf)<.012+(ee<.35?.006:0)&&ce>.22&&(Fn=Ot[4]),_.fillStyle=g(Fn),_.fillRect(Vt,me,L,L),ce>.31&&ce<.8&&(_.fillStyle=g(bt[Math.min(4,De+1)],.65),_.fillRect(Vt+Math.max(1,Math.floor(L*.2)),me+1,Math.max(1,L-2),Math.max(1,L-3)))}}_.restore()}function xt(_){if(!(x.cloud>.9))for(let L=0;L<53;L++){let O=d(L+732)*E,W=d(L+957),k=vt+W*(w-vt),Y=Math.pow(Math.max(0,Math.sin(x.elapsed*.8+L*3.7)),10);_.strokeStyle=_e(k,Y*(1-x.cloud)*.8),_.lineWidth=.8,_.beginPath(),_.moveTo(O-2-W*4,k),_.lineTo(O+2+W*4,k),L%4===0&&(_.moveTo(O,k-2-W*2),_.lineTo(O,k+2+W*2)),_.stroke()}}let Dt=[U,G,nt,$,Pt];function B(_){if(x.transition>=1){Dt[x.style](_);return}Mt(z[0]),Dt[x.from](z[0]),Mt(z[1]),Dt[x.to](z[1]),Mt(Z);let L=f(0,1,x.transition),O=Math.min(E*.34,370),W=c(-O,E+O,L);for(let k=vt-15;k<w;k+=4){let Y=Math.sin(k*.012+x.elapsed*.18)*23+Math.sin(k*.027)*7,mt=x.direction>0?W+Y:E-W+Y,pt=Z.createLinearGradient(mt-O,k,mt+O,k);x.direction>0?(pt.addColorStop(0,"#000"),pt.addColorStop(1,"#0000")):(pt.addColorStop(0,"#0000"),pt.addColorStop(1,"#000")),Z.fillStyle=pt,Z.fillRect(0,k,E,4.5)}z[1].globalCompositeOperation="destination-in",z[1].drawImage(H,0,0,E,w),z[1].globalCompositeOperation="source-over",_.drawImage(N[0],0,0,E,w),_.drawImage(N[1],0,0,E,w)}function X(_){if((x.style===0||x.style===1&&t||x.style===2&&n||x.style===3&&i||x.style===4)&&x.transition===1)return;let L=_.createLinearGradient(0,vt-8,0,vt+45);L.addColorStop(0,g(kt("efdfc3","e4eee0","dbc2b9","87959b",vt),.63)),L.addColorStop(1,g(kt("efdfc3","e4eee0","dbc2b9","87959b",vt),0)),_.fillStyle=L,_.fillRect(0,vt-8,E,53)}function at(_){let L=x.rain;if(L<.005)return;let O=x.elapsed;_.lineCap="round",_.lineWidth=.65,_.strokeStyle=g(kt("e6eee7","deefed","d6deea","b9cdda",450),L*.48),_.beginPath();let W=Math.ceil(35+L*240);for(let k=0;k<W;k++){let Y=.45+d(k+340),mt=((d(k+310)*E-O*(25+x.wind*80)*Y)%(E+150)+E+150)%(E+150)-60,pt=(d(k+542)*w+O*(240+x.wind*220)*Y)%(w+60)-40;_.moveTo(mt,pt),_.lineTo(mt-3-x.wind*7,pt+7+Y*8)}_.stroke();for(let k=0;k<L*32;k++){let Y=(O*.8+d(k+978))%1,mt=d(k+231)*E,pt=vt+30+d(k+246)*(w-vt-30);_.strokeStyle=_e(pt,(1-Y)*L*.35),_.lineWidth=.65,_.beginPath(),_.ellipse(mt,pt,2+Y*9,.6+Y*2,0,0,o),_.stroke()}if(x.weather===4&&!y){let k=O%13;if(x.flash=k>10&&k<10.3?Math.sin((k-10)/.3*Math.PI)*.19:0,x.flash>0){_.fillStyle=`rgba(220,233,244,${x.flash})`,_.fillRect(0,0,E,w),_.strokeStyle=`rgba(226,238,247,${x.flash*3})`,_.lineWidth=1.2;let Y=E*.76;_.beginPath(),_.moveTo(Y,70),_.lineTo(Y-13,111),_.lineTo(Y+3,108),_.lineTo(Y-21,160),_.stroke()}}else x.flash=0}function Et(){let _=Math.round(x.time*1e3);if(_===b)return;b=_;let L=x.time,O=L<.12?"\u65E5\u51FA":L<.4?"\u767D\u663C":L<.59?"\u9EC4\u660F":L<.78?"\u5165\u591C":"\u6DF1\u591C",W=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],k=W.findIndex((Lt,Vt)=>Vt<W.length-1&&L<=W[Vt+1][0]),Y=Math.max(0,k),mt=W[Y],pt=W[Y+1],bt=Math.round(c(mt[1],pt[1],l((L-mt[0])/(pt[0]-mt[0])))),It=`${String(Math.floor(bt/60)).padStart(2,"0")}:${String(bt%60).padStart(2,"0")}`;r("#time-name").textContent=O,r("#clock").textContent=It;let Ot=Math.min(innerHeight*.28,230)*L;document.documentElement.style.setProperty("--cord-extra",`${Ot}px`);let dt=r("#cord");dt.setAttribute("aria-valuenow",Math.round(L*100)),dt.setAttribute("aria-valuetext",`${O}\uFF0C${It}`);let Nt=L>.64;Nt!==R&&(document.body.classList.toggle("night",Nt),R=Nt)}let yt=0,ct=!1;function Ut(_){if(ct)return;let L=Math.min(.25,(_-T)/1e3||.016),O=Math.min(.08,L);T=_,!x.paused&&!document.hidden&&(x.elapsed+=O);let W=1-Math.exp(-O*4);x.time=c(x.time,x.targetTime,1-Math.exp(-O*5));let k=u[x.weather];x.cloud=c(x.cloud,k.cloud,W),x.wind=c(x.wind,k.wind,W),x.rain=c(x.rain,k.rain,W);let Y=(E<700?89:105)+Math.min(innerHeight*.28,230)*x.time-3;C(Y),x.transition<1&&(x.transition=Math.min(1,x.transition+L/(y?.2:1.55)),x.transition===1&&(x.from=x.to)),Mt(a,!1),de(a),B(a),X(a),at(a),Et(),gt.update({time:x.time,sun:Zt(!1),moon:Zt(!0),scale:q,horizon:vt,radius:Qt,elapsed:x.elapsed,paused:x.paused}),yt=requestAnimationFrame(Ut)}function P(_){r("#announcement").textContent=_}function it(_,L){if(_=(_+m.length)%m.length,_===x.style){ft=null;return}if(x.transition<1){ft={n:_,direction:L};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:_})),document.body.classList.toggle("cel-sea",_===0),document.body.classList.toggle("paper-sea",_===1),document.body.classList.toggle("thread-sea",_===2),document.body.classList.toggle("quill-sea",_===3),x.from=x.style,x.to=_,x.style=_,x.direction=L||((_-x.from+5)%5<=2?1:-1),x.transition=0,document.querySelectorAll("[data-style]").forEach((O,W)=>{O.classList.toggle("selected",W===_),O.setAttribute("aria-pressed",W===_)}),r("#style-description").textContent=m[_].description,r("#chapter-number").textContent=String(_+1).padStart(2,"0"),gt.syncSea(_),P(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[_].name}`)}let ft=null;setInterval(()=>{if(ft&&x.transition===1){let _=ft;ft=null,it(_.n,_.direction)}},100),document.querySelectorAll("[data-style]").forEach(_=>_.addEventListener("click",()=>it(Number(_.dataset.style)))),r(".previous").addEventListener("click",()=>it(x.style-1,-1)),r(".next").addEventListener("click",()=>it(x.style+1,1));let Tt=null;s.addEventListener("pointerdown",_=>{_.button===0&&(Tt={x:_.clientX,y:_.clientY},s.setPointerCapture(_.pointerId),le())}),s.addEventListener("pointerup",_=>{if(!Tt)return;let L=_.clientX-Tt.x,O=_.clientY-Tt.y;Math.abs(L)>48&&Math.abs(L)>Math.abs(O)*1.3&&it(x.style+(L<0?1:-1),L<0?1:-1),Tt=null}),s.addEventListener("pointercancel",()=>Tt=null);let st=0,tt=0;s.addEventListener("wheel",_=>{let L=Math.abs(_.deltaX)>Math.abs(_.deltaY)?_.deltaX:_.shiftKey?_.deltaY:0;L&&(_.preventDefault(),performance.now()-tt>180&&(st=0),st+=L,tt=performance.now(),Math.abs(st)>55&&(it(x.style+Math.sign(st),Math.sign(st)),st=0))},{passive:!1});let wt=r("#weather-area"),Ht=r("#weather-options"),xe=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((_,L)=>{let O=document.createElement("button");O.className="weather-choice",O.dataset.name=_.name,O.setAttribute("aria-label",_.name),O.setAttribute("aria-pressed",L===0),O.style.setProperty("--i",L),O.style.setProperty("--x",`${xe[L][0]}px`),O.style.setProperty("--y",`${xe[L][1]}px`),O.innerHTML=M(L),O.addEventListener("click",()=>{vi(L),le(),r("#weather-toggle").focus({preventScroll:!0})}),Ht.appendChild(O)}),r(".weather-symbol").innerHTML=M(0);function le(){wt.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Ht.inert=!0}function vi(_){x.weather=l(_,0,4),r("#weather-name").textContent=u[_].name,r(".weather-symbol").innerHTML=M(_),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[_].name}`),Ht.querySelectorAll("button").forEach((L,O)=>L.setAttribute("aria-pressed",O===_)),P(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[_].name}`)}r("#weather-toggle").addEventListener("click",()=>{let _=!wt.classList.contains("open");wt.classList.toggle("open",_),Ht.inert=!_,r("#weather-toggle").setAttribute("aria-expanded",_),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",_=>{wt.contains(_.target)||le()});let Ce=null,xc=r("#cord-line"),Gi=r(".curtain-sway"),hn=13,Xi=1/120,$a=23.5,ua=Math.PI/3,Ci=new Float64Array(hn),xs=new Float64Array(hn),Ro=new Float64Array(hn),Do=new Float64Array(hn),tr=0,Mc=performance.now(),er=0,Uo,Lo,No;function C(_){let L=performance.now();er+=Math.min(.066,(L-Mc)/1e3),Mc=L,(Uo!==innerWidth||Lo!==innerHeight)&&(Uo=innerWidth,Lo=innerHeight,No=Gi.getBoundingClientRect());let O=Math.max(1,Lo-No.top-27),W=Math.min(_,O),k=W/hn,Y=1.8+x.wind*7.4,mt=920/W;for(;er>=Xi;){er-=Xi,tr+=Xi,Do.set(Ci);let He=-.28+.62*Math.sin(tr*2.15)+.27*Math.sin(tr*3.73+.8);for(let re=0;re<hn;re++){let zn=Ci[re],Ri=re===hn-1,ha=Ri?1.7:1,Fn=re===0?zn:Ci[re-1],Io=Ri?zn:Ci[re+1],Gf=26*(Fn+Io-2*zn),Xf=Ce?32*(Ce.angle+Ce.dx/W-zn)*(re+1)/hn:0;Ro[re]=(Gf+Y*(He+.2*Math.sin(tr*3.2-re*.33))+Xf)/ha-mt*zn-(Ce?7:2.6)*xs[re]}for(let re=0;re<hn;re++)xs[re]+=Ro[re]*Xi,Ci[re]+=xs[re]*Xi}let pt=er/Xi,bt=[[0,0]],It=0,Ot=0,dt=0,Nt=0;for(let He=0;He<hn;He++){let re=ua*Math.tanh(c(Do[He],Ci[He],pt)/ua);It+=k*Math.sin(re)*.32,Ot+=k*Math.cos(re),dt=Math.min(dt,It),Nt=Math.max(Nt,It),bt.push([It,Ot])}let Lt=No.left+$a,Vt=Math.max(1,Lt-15),me=Math.max(1,Uo-Lt-15),Fe=(1+Math.max(-dt/Vt,Nt/me)**8)**(-1/8),ae=4*Math.tanh((W-Ot)/4),ce=(W-ae)/Ot;for(let He of bt)He[0]=$a+He[0]*Fe,He[1]*=ce;let Re="M23.5 0";for(let He=1;He<hn;He++){let[re,zn]=bt[He],[Ri,ha]=bt[He+1];Re+=` Q${re.toFixed(2)} ${zn.toFixed(2)} ${((re+Ri)/2).toFixed(2)} ${((zn+ha)/2).toFixed(2)}`}let[ge,De]=bt[hn];xc.setAttribute("d",Re+` L${ge.toFixed(2)} ${De.toFixed(2)}`),F.style.top=De-12+"px",F.style.transform=`translateX(${ge-$a}px)`}let F=r("#cord");F.addEventListener("pointerdown",_=>{_.button===0&&(Ce={x:_.clientX,y:_.clientY,dx:0,angle:Ci[hn-1],t:x.targetTime,moved:!1},F.setPointerCapture(_.pointerId),r(".time-area").classList.add("used"),_.preventDefault())}),F.addEventListener("pointermove",_=>{if(!Ce)return;Ce.dx=_.clientX-Ce.x;let L=_.clientY-Ce.y;(Math.abs(L)>3||Math.abs(Ce.dx)>3)&&(Ce.moved=!0),x.targetTime=l(Ce.t+L/Math.min(innerHeight*.28,230))}),F.addEventListener("pointerup",()=>{Ce&&(Ce.moved||(x.targetTime=x.targetTime>.92?0:Math.min(1,(Math.floor(x.targetTime*4)+1)/4)),Ce=null)}),F.addEventListener("lostpointercapture",()=>{Ce=null}),F.addEventListener("keydown",_=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(_.key)&&(_.preventDefault(),_.stopPropagation(),r(".time-area").classList.add("used"),x.targetTime=_.key==="Home"?0:_.key==="End"?1:l(x.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[_.key]))});function J(){x.paused=!x.paused,Q()}function Q(){let _=r("#motion-toggle");_.setAttribute("aria-label",x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),_.title=x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",_.innerHTML=x.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",J),Q();let V=r("#guide");r("#guide-open").addEventListener("click",()=>V.showModal()),r(".close-guide").addEventListener("click",()=>V.close()),V.addEventListener("click",_=>{let L=V.getBoundingClientRect();(_.clientX<L.left||_.clientX>L.right||_.clientY<L.top||_.clientY>L.bottom)&&V.close()}),document.addEventListener("keydown",_=>{V.open||(_.key==="Escape"&&le(),_.target!==F&&(_.target instanceof HTMLInputElement||_.target instanceof HTMLTextAreaElement||_.target.isContentEditable||(_.key==="ArrowRight"&&(_.preventDefault(),it(x.style+1,1)),_.key==="ArrowLeft"&&(_.preventDefault(),it(x.style-1,-1)),_.code==="Space"&&_.target===document.body&&(_.preventDefault(),J()))))}),addEventListener("resize",_t),_t(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({...x,styleName:m[x.style].name,weatherName:u[x.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:E,logicalHeight:w})}})});let gt=OM(r("#voyage"),{setSea:it,setTime:_=>{x.targetTime=_}});return document.body.classList.add("cel-sea"),yt=requestAnimationFrame(Ut),()=>{ct=!0,cancelAnimationFrame(yt),gt.dispose()}}function uR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Bf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:f=>{let d=+f.target.value;t(h=>({...h,[i]:d}))}}),ut.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&ut.default.createElement("small",null,l))),ut.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ja})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function hR({settings:e,setSettings:t}){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),ut.default.createElement("output",null,e.threadColor.toUpperCase()))),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),ut.default.createElement("output",null,e.waterColor.toUpperCase()))),Ff.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>ut.default.createElement("div",{className:"tuner-row",key:n},ut.default.createElement("label",null,ut.default.createElement("span",null,i),ut.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(f=>({...f,[n]:c}))}}),ut.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Qa})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function fR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Vf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let f=+c.target.value;t(d=>({...d,[i]:f}))}}),ut.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...ja})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function dR(){let[e,t]=(0,ut.useState)(null),[n,i]=(0,ut.useState)(!1),[s,a]=(0,ut.useState)(0),[r,o]=(0,ut.useState)(xM),[l,c]=(0,ut.useState)(null),[f,d]=(0,ut.useState)(SM),[h,p]=(0,ut.useState)(!1),[g,S]=(0,ut.useState)(!1),[m,u]=(0,ut.useState)(null),[v,M]=(0,ut.useState)(bM),[y,x]=(0,ut.useState)(!1),[E,w]=(0,ut.useState)(null),[D,T]=(0,ut.useState)(AM),[b,R]=(0,ut.useState)(!1);return(0,ut.useEffect)(()=>{let N;try{N=new Pf,t(N)}catch(q){console.warn("WebGL unavailable; using Canvas fallback.",q),S(!0)}let z;try{z=new zf,c(z)}catch(q){console.warn("Paper WebGL unavailable.",q),p(!0)}let H;try{H=new Hf,u(H)}catch(q){console.warn("Thread WebGL unavailable.",q),x(!0)}let Z;try{Z=new kf,w(Z)}catch(q){console.warn("Quilling WebGL unavailable.",q),R(!0)}let j=PM(N,z,H,Z),ot=q=>a(q.detail);return window.addEventListener("sea-style-change",ot),()=>{j(),N?.dispose(),z?.dispose(),H?.dispose(),Z?.dispose(),window.removeEventListener("sea-style-change",ot)}},[]),(0,ut.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(V0,JSON.stringify(r))}catch{}},[e,r]),(0,ut.useEffect)(()=>{l&&(l.settings=f);try{localStorage.setItem(k0,JSON.stringify(f))}catch{}},[l,f]),(0,ut.useEffect)(()=>{m&&(m.settings=v);try{localStorage.setItem(G0,JSON.stringify(v))}catch{}},[m,v]),(0,ut.useEffect)(()=>{E&&(E.settings=D);try{localStorage.setItem(X0,JSON.stringify(D))}catch{}},[E,D]),s<0||s>3?null:ut.default.createElement("div",{className:"ocean-tuner"},ut.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",ut.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&ut.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?b?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(fR,{settings:D,setSettings:T}):s===2?y?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(hR,{settings:v,setSettings:M}):s===1?h?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(uR,{settings:f,setSettings:d}):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),g?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),ut.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:N=>{let z=N.currentTarget.value;o(H=>({...H,outlineColor:z}))},onChange:N=>{let z=N.target.value;o(H=>({...H,outlineColor:z}))}}),ut.default.createElement("output",null,r.outlineColor.toUpperCase())),ut.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([N,z])=>ut.default.createElement("button",{key:N,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${z}`,"aria-pressed":r.outlineColor.toLowerCase()===N,title:z,style:{backgroundColor:N},onClick:()=>o(H=>({...H,outlineColor:N}))})))),Of.map(({key:N,label:z,min:H,max:Z,step:j,hint:ot,unit:q})=>ut.default.createElement("div",{className:"tuner-row",key:N},ut.default.createElement("label",null,ut.default.createElement("span",null,z),ut.default.createElement("input",{type:"range","aria-label":z,min:H,max:Z,step:j,value:r[N],onChange:_t=>{let Mt=+_t.target.value;o(vt=>({...vt,[N]:Mt}))}}),ut.default.createElement("output",null,q?`${r[N].toFixed(1)} ${q}`:`${Math.round(r[N]*100)}%`)),ot&&ut.default.createElement("small",null,ot))),ut.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...gi})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var K0=document.createElement("div");K0.id="react-controls";document.querySelector("#voyage").appendChild(K0);(0,BM.createRoot)(K0).render(ut.default.createElement(dR,null));})();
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
