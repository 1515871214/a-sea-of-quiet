(()=>{var PM=Object.create;var Z0=Object.defineProperty;var BM=Object.getOwnPropertyDescriptor;var zM=Object.getOwnPropertyNames;var FM=Object.getPrototypeOf,HM=Object.prototype.hasOwnProperty;var Ms=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var VM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of zM(t))!HM.call(e,s)&&s!==n&&Z0(e,s,{get:()=>t[s],enumerable:!(i=BM(t,s))||i.enumerable});return e};var K0=(e,t,n)=>(n=e!=null?PM(FM(e)):{},VM(t||!e||!e.__esModule?Z0(n,"default",{value:e,enumerable:!0}):n,e));var og=Ms(Jt=>{"use strict";var Wf=Symbol.for("react.transitional.element"),GM=Symbol.for("react.portal"),kM=Symbol.for("react.fragment"),XM=Symbol.for("react.strict_mode"),WM=Symbol.for("react.profiler"),qM=Symbol.for("react.consumer"),YM=Symbol.for("react.context"),ZM=Symbol.for("react.forward_ref"),KM=Symbol.for("react.suspense"),JM=Symbol.for("react.memo"),eg=Symbol.for("react.lazy"),J0=Symbol.iterator;function QM(e){return e===null||typeof e!="object"?null:(e=J0&&e[J0]||e["@@iterator"],typeof e=="function"?e:null)}var ng={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ig=Object.assign,sg={};function ir(e,t,n){this.props=e,this.context=t,this.refs=sg,this.updater=n||ng}ir.prototype.isReactComponent={};ir.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ir.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ag(){}ag.prototype=ir.prototype;function qf(e,t,n){this.props=e,this.context=t,this.refs=sg,this.updater=n||ng}var Yf=qf.prototype=new ag;Yf.constructor=qf;ig(Yf,ir.prototype);Yf.isPureReactComponent=!0;var Q0=Array.isArray,Ie={H:null,A:null,T:null,S:null,V:null},rg=Object.prototype.hasOwnProperty;function Zf(e,t,n,i,s,a){return n=a.ref,{$$typeof:Wf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function jM(e,t){return Zf(e.type,t,void 0,void 0,void 0,e.props)}function Kf(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wf}function $M(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var j0=/\/+/g;function Xf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?$M(""+e.key):t.toString(36)}function $0(){}function tS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then($0,$0):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function nr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Wf:case GM:r=!0;break;case eg:return r=e._init,nr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Xf(e,0):i,Q0(s)?(n="",r!=null&&(n=r.replace(j0,"$&/")+"/"),nr(s,t,n,"",function(c){return c})):s!=null&&(Kf(s)&&(s=jM(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(j0,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Q0(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Xf(i,l),r+=nr(i,t,n,a,s);else if(l=QM(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Xf(i,l++),r+=nr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return nr(tS(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Mc(e,t,n){if(e==null)return e;var i=[],s=0;return nr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function eS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var tg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function nS(){}Jt.Children={map:Mc,forEach:function(e,t,n){Mc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Mc(e,function(){t++}),t},toArray:function(e){return Mc(e,function(t){return t})||[]},only:function(e){if(!Kf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Jt.Component=ir;Jt.Fragment=kM;Jt.Profiler=WM;Jt.PureComponent=qf;Jt.StrictMode=XM;Jt.Suspense=KM;Jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;Jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};Jt.cache=function(e){return function(){return e.apply(null,arguments)}};Jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=ig({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!rg.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Zf(e.type,s,void 0,void 0,a,i)};Jt.createContext=function(e){return e={$$typeof:YM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:qM,_context:e},e};Jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)rg.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Zf(e,a,void 0,void 0,null,s)};Jt.createRef=function(){return{current:null}};Jt.forwardRef=function(e){return{$$typeof:ZM,render:e}};Jt.isValidElement=Kf;Jt.lazy=function(e){return{$$typeof:eg,_payload:{_status:-1,_result:e},_init:eS}};Jt.memo=function(e,t){return{$$typeof:JM,type:e,compare:t===void 0?null:t}};Jt.startTransition=function(e){var t=Ie.T,n={};Ie.T=n;try{var i=e(),s=Ie.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(nS,tg)}catch(a){tg(a)}finally{Ie.T=t}};Jt.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};Jt.use=function(e){return Ie.H.use(e)};Jt.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};Jt.useCallback=function(e,t){return Ie.H.useCallback(e,t)};Jt.useContext=function(e){return Ie.H.useContext(e)};Jt.useDebugValue=function(){};Jt.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};Jt.useEffect=function(e,t,n){var i=Ie.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};Jt.useId=function(){return Ie.H.useId()};Jt.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};Jt.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};Jt.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};Jt.useMemo=function(e,t){return Ie.H.useMemo(e,t)};Jt.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};Jt.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};Jt.useRef=function(e){return Ie.H.useRef(e)};Jt.useState=function(e){return Ie.H.useState(e)};Jt.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};Jt.useTransition=function(){return Ie.H.useTransition()};Jt.version="19.1.1"});var Sc=Ms((dR,lg)=>{"use strict";lg.exports=og()});var yg=Ms(Oe=>{"use strict";function $f(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<bc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Di(e){return e.length===0?null:e[0]}function Ec(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>bc(o,n))l<s&&0>bc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>bc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function bc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Oe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(cg=performance,Oe.unstable_now=function(){return cg.now()}):(Jf=Date,ug=Jf.now(),Oe.unstable_now=function(){return Jf.now()-ug});var cg,Jf,ug,Wi=[],Ss=[],iS=1,ti=null,pn=3,td=!1,Io=!1,Oo=!1,ed=!1,dg=typeof setTimeout=="function"?setTimeout:null,pg=typeof clearTimeout=="function"?clearTimeout:null,hg=typeof setImmediate<"u"?setImmediate:null;function Tc(e){for(var t=Di(Ss);t!==null;){if(t.callback===null)Ec(Ss);else if(t.startTime<=e)Ec(Ss),t.sortIndex=t.expirationTime,$f(Wi,t);else break;t=Di(Ss)}}function nd(e){if(Oo=!1,Tc(e),!Io)if(Di(Wi)!==null)Io=!0,ar||(ar=!0,sr());else{var t=Di(Ss);t!==null&&id(nd,t.startTime-e)}}var ar=!1,Po=-1,mg=5,gg=-1;function vg(){return ed?!0:!(Oe.unstable_now()-gg<mg)}function Qf(){if(ed=!1,ar){var e=Oe.unstable_now();gg=e;var t=!0;try{t:{Io=!1,Oo&&(Oo=!1,pg(Po),Po=-1),td=!0;var n=pn;try{e:{for(Tc(e),ti=Di(Wi);ti!==null&&!(ti.expirationTime>e&&vg());){var i=ti.callback;if(typeof i=="function"){ti.callback=null,pn=ti.priorityLevel;var s=i(ti.expirationTime<=e);if(e=Oe.unstable_now(),typeof s=="function"){ti.callback=s,Tc(e),t=!0;break e}ti===Di(Wi)&&Ec(Wi),Tc(e)}else Ec(Wi);ti=Di(Wi)}if(ti!==null)t=!0;else{var a=Di(Ss);a!==null&&id(nd,a.startTime-e),t=!1}}break t}finally{ti=null,pn=n,td=!1}t=void 0}}finally{t?sr():ar=!1}}}var sr;typeof hg=="function"?sr=function(){hg(Qf)}:typeof MessageChannel<"u"?(jf=new MessageChannel,fg=jf.port2,jf.port1.onmessage=Qf,sr=function(){fg.postMessage(null)}):sr=function(){dg(Qf,0)};var jf,fg;function id(e,t){Po=dg(function(){e(Oe.unstable_now())},t)}Oe.unstable_IdlePriority=5;Oe.unstable_ImmediatePriority=1;Oe.unstable_LowPriority=4;Oe.unstable_NormalPriority=3;Oe.unstable_Profiling=null;Oe.unstable_UserBlockingPriority=2;Oe.unstable_cancelCallback=function(e){e.callback=null};Oe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):mg=0<e?Math.floor(1e3/e):5};Oe.unstable_getCurrentPriorityLevel=function(){return pn};Oe.unstable_next=function(e){switch(pn){case 1:case 2:case 3:var t=3;break;default:t=pn}var n=pn;pn=t;try{return e()}finally{pn=n}};Oe.unstable_requestPaint=function(){ed=!0};Oe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=pn;pn=e;try{return t()}finally{pn=n}};Oe.unstable_scheduleCallback=function(e,t,n){var i=Oe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:iS++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,$f(Ss,e),Di(Wi)===null&&e===Di(Ss)&&(Oo?(pg(Po),Po=-1):Oo=!0,id(nd,n-i))):(e.sortIndex=s,$f(Wi,e),Io||td||(Io=!0,ar||(ar=!0,sr()))),e};Oe.unstable_shouldYield=vg;Oe.unstable_wrapCallback=function(e){var t=pn;return function(){var n=pn;pn=t;try{return e.apply(this,arguments)}finally{pn=n}}}});var xg=Ms((mR,_g)=>{"use strict";_g.exports=yg()});var Sg=Ms(Tn=>{"use strict";var sS=Sc();function Mg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function bs(){}var bn={d:{f:bs,r:function(){throw Error(Mg(522))},D:bs,C:bs,L:bs,m:bs,X:bs,S:bs,M:bs},p:0,findDOMNode:null},aS=Symbol.for("react.portal");function rS(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:aS,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Bo=sS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ac(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bn;Tn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Mg(299));return rS(e,t,null,n)};Tn.flushSync=function(e){var t=Bo.T,n=bn.p;try{if(Bo.T=null,bn.p=2,e)return e()}finally{Bo.T=t,bn.p=n,bn.d.f()}};Tn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,bn.d.C(e,t))};Tn.prefetchDNS=function(e){typeof e=="string"&&bn.d.D(e)};Tn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Ac(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&bn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Tn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Ac(t.as,t.crossOrigin);bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&bn.d.M(e)};Tn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Ac(n,t.crossOrigin);bn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Tn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Ac(t.as,t.crossOrigin);bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else bn.d.m(e)};Tn.requestFormReset=function(e){bn.d.r(e)};Tn.unstable_batchedUpdates=function(e,t){return e(t)};Tn.useFormState=function(e,t,n){return Bo.H.useFormState(e,t,n)};Tn.useFormStatus=function(){return Bo.H.useHostTransitionStatus()};Tn.version="19.1.1"});var Eg=Ms((vR,Tg)=>{"use strict";function bg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bg)}catch(e){console.error(e)}}bg(),Tg.exports=Sg()});var wx=Ms(Zu=>{"use strict";var tn=xg(),Yv=Sc(),oS=Eg();function ot(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Zv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Tl(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Kv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ag(e){if(Tl(e)!==e)throw Error(ot(188))}function lS(e){var t=e.alternate;if(!t){if(t=Tl(e),t===null)throw Error(ot(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Ag(s),e;if(a===i)return Ag(s),t;a=a.sibling}throw Error(ot(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(ot(189))}}if(n.alternate!==i)throw Error(ot(190))}if(n.tag!==3)throw Error(ot(188));return n.stateNode.current===n?e:t}function Jv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Jv(e),t!==null)return t;e=e.sibling}return null}var Ue=Object.assign,cS=Symbol.for("react.element"),wc=Symbol.for("react.transitional.element"),qo=Symbol.for("react.portal"),fr=Symbol.for("react.fragment"),Qv=Symbol.for("react.strict_mode"),Od=Symbol.for("react.profiler"),uS=Symbol.for("react.provider"),jv=Symbol.for("react.consumer"),Ji=Symbol.for("react.context"),Dp=Symbol.for("react.forward_ref"),Pd=Symbol.for("react.suspense"),Bd=Symbol.for("react.suspense_list"),Up=Symbol.for("react.memo"),As=Symbol.for("react.lazy");Symbol.for("react.scope");var zd=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var hS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var wg=Symbol.iterator;function zo(e){return e===null||typeof e!="object"?null:(e=wg&&e[wg]||e["@@iterator"],typeof e=="function"?e:null)}var fS=Symbol.for("react.client.reference");function Fd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===fS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fr:return"Fragment";case Od:return"Profiler";case Qv:return"StrictMode";case Pd:return"Suspense";case Bd:return"SuspenseList";case zd:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case qo:return"Portal";case Ji:return(e.displayName||"Context")+".Provider";case jv:return(e._context.displayName||"Context")+".Consumer";case Dp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Up:return t=e.displayName||null,t!==null?t:Fd(e.type)||"Memo";case As:t=e._payload,e=e._init;try{return Fd(e(t))}catch{}}return null}var Yo=Array.isArray,qt=Yv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge=oS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ga={pending:!1,data:null,method:null,action:null},Hd=[],dr=-1;function Bi(e){return{current:e}}function ln(e){0>dr||(e.current=Hd[dr],Hd[dr]=null,dr--)}function Be(e,t){dr++,Hd[dr]=e.current,e.current=t}var Ii=Bi(null),ul=Bi(null),Ps=Bi(null),iu=Bi(null);function su(e,t){switch(Be(Ps,t),Be(ul,e),Be(Ii,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Nv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Nv(t),e=mx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ln(Ii),Be(Ii,e)}function Lr(){ln(Ii),ln(ul),ln(Ps)}function Vd(e){e.memoizedState!==null&&Be(iu,e);var t=Ii.current,n=mx(t,e.type);t!==n&&(Be(ul,e),Be(Ii,n))}function au(e){ul.current===e&&(ln(Ii),ln(ul)),iu.current===e&&(ln(iu),xl._currentValue=ga)}var Gd=Object.prototype.hasOwnProperty,Lp=tn.unstable_scheduleCallback,sd=tn.unstable_cancelCallback,dS=tn.unstable_shouldYield,pS=tn.unstable_requestPaint,Oi=tn.unstable_now,mS=tn.unstable_getCurrentPriorityLevel,$v=tn.unstable_ImmediatePriority,ty=tn.unstable_UserBlockingPriority,ru=tn.unstable_NormalPriority,gS=tn.unstable_LowPriority,ey=tn.unstable_IdlePriority,vS=tn.log,yS=tn.unstable_setDisableYieldValue,El=null,Xn=null;function Ls(e){if(typeof vS=="function"&&yS(e),Xn&&typeof Xn.setStrictMode=="function")try{Xn.setStrictMode(El,e)}catch{}}var Wn=Math.clz32?Math.clz32:MS,_S=Math.log,xS=Math.LN2;function MS(e){return e>>>=0,e===0?32:31-(_S(e)/xS|0)|0}var Cc=256,Rc=4194304;function da(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nu(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=da(i):(r&=o,r!==0?s=da(r):n||(n=o&~e,n!==0&&(s=da(n))))):(o=i&~a,o!==0?s=da(o):r!==0?s=da(r):n||(n=i&~e,n!==0&&(s=da(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Al(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function SS(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ny(){var e=Cc;return Cc<<=1,(Cc&4194048)===0&&(Cc=256),e}function iy(){var e=Rc;return Rc<<=1,(Rc&62914560)===0&&(Rc=4194304),e}function ad(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var u=31-Wn(n),d=1<<u;o[u]=0,l[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&sy(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function sy(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Wn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function ay(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Wn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Np(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ip(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ry(){var e=ge.p;return e!==0?e:(e=window.event,e===void 0?32:Ex(e.type))}function TS(e,t){var n=ge.p;try{return ge.p=e,t()}finally{ge.p=n}}var Ys=Math.random().toString(36).slice(2),mn="__reactFiber$"+Ys,In="__reactProps$"+Ys,kr="__reactContainer$"+Ys,kd="__reactEvents$"+Ys,ES="__reactListeners$"+Ys,AS="__reactHandles$"+Ys,Cg="__reactResources$"+Ys,Cl="__reactMarker$"+Ys;function Op(e){delete e[mn],delete e[In],delete e[kd],delete e[ES],delete e[AS]}function pr(e){var t=e[mn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[kr]||n[mn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Pv(e);e!==null;){if(n=e[mn])return n;e=Pv(e)}return t}e=n,n=e.parentNode}return null}function Xr(e){if(e=e[mn]||e[kr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Zo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(ot(33))}function Tr(e){var t=e[Cg];return t||(t=e[Cg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function rn(e){e[Cl]=!0}var oy=new Set,ly={};function wa(e,t){Nr(e,t),Nr(e+"Capture",t)}function Nr(e,t){for(ly[e]=t,e=0;e<t.length;e++)oy.add(t[e])}var wS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rg={},Dg={};function CS(e){return Gd.call(Dg,e)?!0:Gd.call(Rg,e)?!1:wS.test(e)?Dg[e]=!0:(Rg[e]=!0,!1)}function Xc(e,t,n){if(CS(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Dc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function qi(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var rd,Ug;function cr(e){if(rd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);rd=t&&t[1]||"",Ug=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rd+e+Ug}var od=!1;function ld(e,t){if(!e||od)return"";od=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var f=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){f=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){f=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var u=`
`+l[i].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=i&&0<=s);break}}}finally{od=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?cr(n):""}function RS(e){switch(e.tag){case 26:case 27:case 5:return cr(e.type);case 16:return cr("Lazy");case 13:return cr("Suspense");case 19:return cr("SuspenseList");case 0:case 15:return ld(e.type,!1);case 11:return ld(e.type.render,!1);case 1:return ld(e.type,!0);case 31:return cr("Activity");default:return""}}function Lg(e){try{var t="";do t+=RS(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function cy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function DS(e){var t=cy(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ou(e){e._valueTracker||(e._valueTracker=DS(e))}function uy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=cy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function lu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var US=/[\n"\\]/g;function ai(e){return e.replace(US,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Xd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Wd(e,r,ni(t)):n!=null?Wd(e,r,ni(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ni(o):e.removeAttribute("name")}function hy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+ni(n):"",t=t!=null?""+ni(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Wd(e,t,n){t==="number"&&lu(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Er(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ni(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function fy(e,t,n){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ni(n):""}function dy(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(ot(92));if(Yo(i)){if(1<i.length)throw Error(ot(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ni(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var LS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ng(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||LS.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function py(e,t,n){if(t!=null&&typeof t!="object")throw Error(ot(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&Ng(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&Ng(e,a,t[a])}function Pp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var NS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wc(e){return IS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var qd=null;function Bp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var mr=null,Ar=null;function Ig(e){var t=Xr(e);if(t&&(e=t.stateNode)){var n=e[In]||null;t:switch(e=t.stateNode,t.type){case"input":if(Xd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ai(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[In]||null;if(!s)throw Error(ot(90));Xd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&uy(i)}break t;case"textarea":fy(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Er(e,!!n.multiple,t,!1)}}}var cd=!1;function my(e,t,n){if(cd)return e(t,n);cd=!0;try{var i=e(t);return i}finally{if(cd=!1,(mr!==null||Ar!==null)&&(ku(),mr&&(t=mr,e=Ar,Ar=mr=null,Ig(t),e)))for(t=0;t<e.length;t++)Ig(e[t])}}function hl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[In]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(ot(231,t,typeof n));return n}var is=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yd=!1;if(is)try{rr={},Object.defineProperty(rr,"passive",{get:function(){Yd=!0}}),window.addEventListener("test",rr,rr),window.removeEventListener("test",rr,rr)}catch{Yd=!1}var rr,Ns=null,zp=null,qc=null;function gy(){if(qc)return qc;var e,t=zp,n=t.length,i,s="value"in Ns?Ns.value:Ns.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return qc=s.slice(e,1<i?1-i:void 0)}function Yc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Uc(){return!0}function Og(){return!1}function On(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Uc:Og,this.isPropagationStopped=Og,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uc)},persist:function(){},isPersistent:Uc}),t}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Iu=On(Ca),Rl=Ue({},Ca,{view:0,detail:0}),OS=On(Rl),ud,hd,Fo,Ou=Ue({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Fo&&(Fo&&e.type==="mousemove"?(ud=e.screenX-Fo.screenX,hd=e.screenY-Fo.screenY):hd=ud=0,Fo=e),ud)},movementY:function(e){return"movementY"in e?e.movementY:hd}}),Pg=On(Ou),PS=Ue({},Ou,{dataTransfer:0}),BS=On(PS),zS=Ue({},Rl,{relatedTarget:0}),fd=On(zS),FS=Ue({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),HS=On(FS),VS=Ue({},Ca,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),GS=On(VS),kS=Ue({},Ca,{data:0}),Bg=On(kS),XS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},WS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function YS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qS[e])?!!t[e]:!1}function Fp(){return YS}var ZS=Ue({},Rl,{key:function(e){if(e.key){var t=XS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?WS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fp,charCode:function(e){return e.type==="keypress"?Yc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),KS=On(ZS),JS=Ue({},Ou,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zg=On(JS),QS=Ue({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fp}),jS=On(QS),$S=Ue({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),tb=On($S),eb=Ue({},Ou,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nb=On(eb),ib=Ue({},Ca,{newState:0,oldState:0}),sb=On(ib),ab=[9,13,27,32],Hp=is&&"CompositionEvent"in window,Jo=null;is&&"documentMode"in document&&(Jo=document.documentMode);var rb=is&&"TextEvent"in window&&!Jo,vy=is&&(!Hp||Jo&&8<Jo&&11>=Jo),Fg=" ",Hg=!1;function yy(e,t){switch(e){case"keyup":return ab.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _y(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function ob(e,t){switch(e){case"compositionend":return _y(t);case"keypress":return t.which!==32?null:(Hg=!0,Fg);case"textInput":return e=t.data,e===Fg&&Hg?null:e;default:return null}}function lb(e,t){if(gr)return e==="compositionend"||!Hp&&yy(e,t)?(e=gy(),qc=zp=Ns=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return vy&&t.locale!=="ko"?null:t.data;default:return null}}var cb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!cb[e.type]:t==="textarea"}function xy(e,t,n,i){mr?Ar?Ar.push(i):Ar=[i]:mr=i,t=Au(t,"onChange"),0<t.length&&(n=new Iu("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Qo=null,fl=null;function ub(e){fx(e,0)}function Pu(e){var t=Zo(e);if(uy(t))return e}function Gg(e,t){if(e==="change")return t}var My=!1;is&&(is?(Nc="oninput"in document,Nc||(dd=document.createElement("div"),dd.setAttribute("oninput","return;"),Nc=typeof dd.oninput=="function"),Lc=Nc):Lc=!1,My=Lc&&(!document.documentMode||9<document.documentMode));var Lc,Nc,dd;function kg(){Qo&&(Qo.detachEvent("onpropertychange",Sy),fl=Qo=null)}function Sy(e){if(e.propertyName==="value"&&Pu(fl)){var t=[];xy(t,fl,e,Bp(e)),my(ub,t)}}function hb(e,t,n){e==="focusin"?(kg(),Qo=t,fl=n,Qo.attachEvent("onpropertychange",Sy)):e==="focusout"&&kg()}function fb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pu(fl)}function db(e,t){if(e==="click")return Pu(t)}function pb(e,t){if(e==="input"||e==="change")return Pu(t)}function mb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Zn=typeof Object.is=="function"?Object.is:mb;function dl(e,t){if(Zn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Gd.call(t,s)||!Zn(e[s],t[s]))return!1}return!0}function Xg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wg(e,t){var n=Xg(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Xg(n)}}function by(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?by(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ty(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=lu(e.document)}return t}function Vp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var gb=is&&"documentMode"in document&&11>=document.documentMode,vr=null,Zd=null,jo=null,Kd=!1;function qg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kd||vr==null||vr!==lu(i)||(i=vr,"selectionStart"in i&&Vp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),jo&&dl(jo,i)||(jo=i,i=Au(Zd,"onSelect"),0<i.length&&(t=new Iu("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=vr)))}function fa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var yr={animationend:fa("Animation","AnimationEnd"),animationiteration:fa("Animation","AnimationIteration"),animationstart:fa("Animation","AnimationStart"),transitionrun:fa("Transition","TransitionRun"),transitionstart:fa("Transition","TransitionStart"),transitioncancel:fa("Transition","TransitionCancel"),transitionend:fa("Transition","TransitionEnd")},pd={},Ey={};is&&(Ey=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function Ra(e){if(pd[e])return pd[e];if(!yr[e])return e;var t=yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ey)return pd[e]=t[n];return e}var Ay=Ra("animationend"),wy=Ra("animationiteration"),Cy=Ra("animationstart"),vb=Ra("transitionrun"),yb=Ra("transitionstart"),_b=Ra("transitioncancel"),Ry=Ra("transitionend"),Dy=new Map,Jd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jd.push("scrollEnd");function xi(e,t){Dy.set(e,t),wa(t,[e])}var Yg=new WeakMap;function ri(e,t){if(typeof e=="object"&&e!==null){var n=Yg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Lg(t)},Yg.set(e,t),t)}return{value:e,source:t,stack:Lg(t)}}var ei=[],_r=0,Gp=0;function Bu(){for(var e=_r,t=Gp=_r=0;t<e;){var n=ei[t];ei[t++]=null;var i=ei[t];ei[t++]=null;var s=ei[t];ei[t++]=null;var a=ei[t];if(ei[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Uy(n,s,a)}}function zu(e,t,n,i){ei[_r++]=e,ei[_r++]=t,ei[_r++]=n,ei[_r++]=i,Gp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function kp(e,t,n,i){return zu(e,t,n,i),cu(e)}function Wr(e,t){return zu(e,null,null,t),cu(e)}function Uy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Wn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function cu(e){if(50<ll)throw ll=0,vp=null,Error(ot(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xr={};function xb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(e,t,n,i){return new xb(e,t,n,i)}function Xp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function es(e,t){var n=e.alternate;return n===null?(n=kn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ly(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Zc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Xp(e)&&(r=1);else if(typeof e=="string")r=xT(e,n,Ii.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case zd:return e=kn(31,n,t,s),e.elementType=zd,e.lanes=a,e;case fr:return va(n.children,s,a,t);case Qv:r=8,s|=24;break;case Od:return e=kn(12,n,t,s|2),e.elementType=Od,e.lanes=a,e;case Pd:return e=kn(13,n,t,s),e.elementType=Pd,e.lanes=a,e;case Bd:return e=kn(19,n,t,s),e.elementType=Bd,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case uS:case Ji:r=10;break t;case jv:r=9;break t;case Dp:r=11;break t;case Up:r=14;break t;case As:r=16,i=null;break t}r=29,n=Error(ot(130,e===null?"null":typeof e,"")),i=null}return t=kn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function va(e,t,n,i){return e=kn(7,e,i,t),e.lanes=n,e}function md(e,t,n){return e=kn(6,e,null,t),e.lanes=n,e}function gd(e,t,n){return t=kn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Mr=[],Sr=0,uu=null,hu=0,ii=[],si=0,ya=null,Qi=1,ji="";function pa(e,t){Mr[Sr++]=hu,Mr[Sr++]=uu,uu=e,hu=t}function Ny(e,t,n){ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,ya=e;var i=Qi;e=ji;var s=32-Wn(i)-1;i&=~(1<<s),n+=1;var a=32-Wn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Qi=1<<32-Wn(t)+s|n<<s|i,ji=a+e}else Qi=1<<a|n<<s|i,ji=e}function Wp(e){e.return!==null&&(pa(e,1),Ny(e,1,0))}function qp(e){for(;e===uu;)uu=Mr[--Sr],Mr[Sr]=null,hu=Mr[--Sr],Mr[Sr]=null;for(;e===ya;)ya=ii[--si],ii[si]=null,ji=ii[--si],ii[si]=null,Qi=ii[--si],ii[si]=null}var En=null,ke=null,me=!1,_a=null,Li=!1,Qd=Error(ot(519));function ba(e){var t=Error(ot(418,""));throw pl(ri(t,e)),Qd}function Zg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[mn]=e,t[In]=i,n){case"dialog":ne("cancel",t),ne("close",t);break;case"iframe":case"object":case"embed":ne("load",t);break;case"video":case"audio":for(n=0;n<vl.length;n++)ne(vl[n],t);break;case"source":ne("error",t);break;case"img":case"image":case"link":ne("error",t),ne("load",t);break;case"details":ne("toggle",t);break;case"input":ne("invalid",t),hy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),ou(t);break;case"select":ne("invalid",t);break;case"textarea":ne("invalid",t),dy(t,i.value,i.defaultValue,i.children),ou(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||px(t.textContent,n)?(i.popover!=null&&(ne("beforetoggle",t),ne("toggle",t)),i.onScroll!=null&&ne("scroll",t),i.onScrollEnd!=null&&ne("scrollend",t),i.onClick!=null&&(t.onclick=qu),t=!0):t=!1,t||ba(e)}function Kg(e){for(En=e.return;En;)switch(En.tag){case 5:case 13:Li=!1;return;case 27:case 3:Li=!0;return;default:En=En.return}}function Ho(e){if(e!==En)return!1;if(!me)return Kg(e),me=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||bp(e.type,e.memoizedProps)),n=!n),n&&ke&&ba(e),Kg(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(ot(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){ke=_i(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}ke=null}}else t===27?(t=ke,Zs(e.type)?(e=Ap,Ap=null,ke=e):ke=t):ke=En?_i(e.stateNode.nextSibling):null;return!0}function Dl(){ke=En=null,me=!1}function Jg(){var e=_a;return e!==null&&(Nn===null?Nn=e:Nn.push.apply(Nn,e),_a=null),e}function pl(e){_a===null?_a=[e]:_a.push(e)}var jd=Bi(null),Da=null,$i=null;function Cs(e,t,n){Be(jd,t._currentValue),t._currentValue=n}function ns(e){e._currentValue=jd.current,ln(jd)}function $d(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function tp(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),$d(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(ot(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),$d(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Ul(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(ot(387));if(r=r.memoizedProps,r!==null){var o=s.type;Zn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===iu.current){if(r=s.alternate,r===null)throw Error(ot(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(xl):e=[xl])}s=s.return}e!==null&&tp(t,e,n,i),t.flags|=262144}function fu(e){for(e=e.firstContext;e!==null;){if(!Zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){Da=e,$i=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gn(e){return Iy(Da,e)}function Ic(e,t){return Da===null&&Ta(e),Iy(e,t)}function Iy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$i===null){if(e===null)throw Error(ot(308));$i=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $i=$i.next=t;return n}var Mb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Sb=tn.unstable_scheduleCallback,bb=tn.unstable_NormalPriority,je={$$typeof:Ji,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yp(){return{controller:new Mb,data:new Map,refCount:0}}function Ll(e){e.refCount--,e.refCount===0&&Sb(bb,function(){e.controller.abort()})}var $o=null,ep=0,Or=0,wr=null;function Tb(e,t){if($o===null){var n=$o=[];ep=0,Or=gm(),wr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return ep++,t.then(Qg,Qg),t}function Qg(){if(--ep===0&&$o!==null){wr!==null&&(wr.status="fulfilled");var e=$o;$o=null,Or=0,wr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Eb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var jg=qt.S;qt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Tb(e,t),jg!==null&&jg(e,t)};var xa=Bi(null);function Zp(){var e=xa.current;return e!==null?e:De.pooledCache}function Kc(e,t){t===null?Be(xa,xa.current):Be(xa,t.pool)}function Oy(){var e=Zp();return e===null?null:{parent:je._currentValue,pool:e}}var Nl=Error(ot(460)),Py=Error(ot(474)),Fu=Error(ot(542)),np={then:function(){}};function $g(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Oc(){}function By(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Oc,Oc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ev(e),e;default:if(typeof t.status=="string")t.then(Oc,Oc);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(ot(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,ev(e),e}throw tl=t,Nl}}var tl=null;function tv(){if(tl===null)throw Error(ot(459));var e=tl;return tl=null,e}function ev(e){if(e===Nl||e===Fu)throw Error(ot(483))}var ws=!1;function Kp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ip(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Bs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function zs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(xe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=cu(e),Uy(e,null,n),t}return zu(e,i,t,n),cu(e)}function el(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ay(e,n)}}function vd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var sp=!1;function nl(){if(sp){var e=wr;if(e!==null)throw e}}function il(e,t,n,i){sp=!1;var s=e.updateQueue;ws=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var u=e.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==r&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,u=c=l=null,o=a;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(ce&f)===f:(i&f)===f){f!==0&&f===Or&&(sp=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,b=o;f=t;var m=n;switch(b.tag){case 1:if(g=b.payload,typeof g=="function"){d=g.call(m,d,f);break t}d=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=b.payload,f=typeof g=="function"?g.call(m,d,f):g,f==null)break t;d=Ue({},d,f);break t;case 2:ws=!0}}f=o.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);u===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=u,a===null&&(s.shared.lanes=0),qs|=r,e.lanes=r,e.memoizedState=d}}function zy(e,t){if(typeof e!="function")throw Error(ot(191,e));e.call(t)}function Fy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)zy(n[e],t)}var Pr=Bi(null),du=Bi(0);function nv(e,t){e=rs,Be(du,e),Be(Pr,t),rs=e|t.baseLanes}function ap(){Be(du,rs),Be(Pr,Pr.current)}function Jp(){rs=du.current,ln(Pr),ln(du)}var Xs=0,$t=null,Te=null,Ze=null,pu=!1,Cr=!1,Ea=!1,mu=0,ml=0,Rr=null,Ab=0;function We(){throw Error(ot(321))}function Qp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zn(e[n],t[n]))return!1;return!0}function jp(e,t,n,i,s,a){return Xs=a,$t=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qt.H=e===null||e.memoizedState===null?g_:v_,Ea=!1,a=n(i,s),Ea=!1,Cr&&(a=Vy(t,n,i,s)),Hy(e),a}function Hy(e){qt.H=gu;var t=Te!==null&&Te.next!==null;if(Xs=0,Ze=Te=$t=null,pu=!1,ml=0,Rr=null,t)throw Error(ot(300));e===null||on||(e=e.dependencies,e!==null&&fu(e)&&(on=!0))}function Vy(e,t,n,i){$t=e;var s=0;do{if(Cr&&(Rr=null),ml=0,Cr=!1,25<=s)throw Error(ot(301));if(s+=1,Ze=Te=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}qt.H=Nb,a=t(n,i)}while(Cr);return a}function wb(){var e=qt.H,t=e.useState()[0];return t=typeof t.then=="function"?Il(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&($t.flags|=1024),t}function $p(){var e=mu!==0;return mu=0,e}function tm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function em(e){if(pu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}pu=!1}Xs=0,Ze=Te=$t=null,Cr=!1,ml=mu=0,Rr=null}function Un(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?$t.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Ke(){if(Te===null){var e=$t.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ze===null?$t.memoizedState:Ze.next;if(t!==null)Ze=t,Te=e;else{if(e===null)throw $t.alternate===null?Error(ot(467)):Error(ot(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ze===null?$t.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function nm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Il(e){var t=ml;return ml+=1,Rr===null&&(Rr=[]),e=By(Rr,e,t),t=$t,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,qt.H=t===null||t.memoizedState===null?g_:v_),e}function Hu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Il(e);if(e.$$typeof===Ji)return gn(e)}throw Error(ot(438,String(e)))}function im(e){var t=null,n=$t.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=nm(),$t.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=hS;return t.index++,n}function ss(e,t){return typeof t=="function"?t(e):t}function Jc(e){var t=Ke();return sm(t,Te,e)}function sm(e,t,n){var i=e.queue;if(i===null)throw Error(ot(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ce&d)===d:(Xs&d)===d){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Or&&(u=!0);else if((Xs&f)===f){c=c.next,f===Or&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,$t.lanes|=f,qs|=f;d=c.action,Ea&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,$t.lanes|=d,qs|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Zn(a,e.memoizedState)&&(on=!0,u&&(n=wr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function yd(e){var t=Ke(),n=t.queue;if(n===null)throw Error(ot(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Zn(a,t.memoizedState)||(on=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Gy(e,t,n){var i=$t,s=Ke(),a=me;if(a){if(n===void 0)throw Error(ot(407));n=n()}else n=t();var r=!Zn((Te||s).memoizedState,n);r&&(s.memoizedState=n,on=!0),s=s.queue;var o=Wy.bind(null,i,s,e);if(Ol(2048,8,o,[e]),s.getSnapshot!==t||r||Ze!==null&&Ze.memoizedState.tag&1){if(i.flags|=2048,Br(9,Vu(),Xy.bind(null,i,s,n,t),null),De===null)throw Error(ot(349));a||(Xs&124)!==0||ky(i,t,n)}return n}function ky(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$t.updateQueue,t===null?(t=nm(),$t.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Xy(e,t,n,i){t.value=n,t.getSnapshot=i,qy(t)&&Yy(e)}function Wy(e,t,n){return n(function(){qy(t)&&Yy(e)})}function qy(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zn(e,n)}catch{return!0}}function Yy(e){var t=Wr(e,2);t!==null&&Yn(t,e,2)}function rp(e){var t=Un();if(typeof e=="function"){var n=e;if(e=n(),Ea){Ls(!0);try{n()}finally{Ls(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:e},t}function Zy(e,t,n,i){return e.baseState=n,sm(e,Te,typeof i=="function"?i:ss)}function Cb(e,t,n,i,s){if(Gu(e))throw Error(ot(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};qt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Ky(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ky(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=qt.T,r={};qt.T=r;try{var o=n(s,i),l=qt.S;l!==null&&l(r,o),iv(e,t,o)}catch(c){op(e,t,c)}finally{qt.T=a}}else try{a=n(s,i),iv(e,t,a)}catch(c){op(e,t,c)}}function iv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){sv(e,t,i)},function(i){return op(e,t,i)}):sv(e,t,n)}function sv(e,t,n){t.status="fulfilled",t.value=n,Jy(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ky(e,n)))}function op(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Jy(t),t=t.next;while(t!==i)}e.action=null}function Jy(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Qy(e,t){return t}function av(e,t){if(me){var n=De.formState;if(n!==null){t:{var i=$t;if(me){if(ke){e:{for(var s=ke,a=Li;s.nodeType!==8;){if(!a){s=null;break e}if(s=_i(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){ke=_i(s.nextSibling),i=s.data==="F!";break t}}ba(i)}i=!1}i&&(t=n[0])}}return n=Un(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qy,lastRenderedState:t},n.queue=i,n=d_.bind(null,$t,i),i.dispatch=n,i=rp(!1),a=lm.bind(null,$t,!1,i.queue),i=Un(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Cb.bind(null,$t,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function rv(e){var t=Ke();return jy(t,Te,e)}function jy(e,t,n){if(t=sm(e,t,Qy)[0],e=Jc(ss)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Il(t)}catch(r){throw r===Nl?Fu:r}else i=t;t=Ke();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&($t.flags|=2048,Br(9,Vu(),Rb.bind(null,s,n),null)),[i,a,e]}function Rb(e,t){e.action=t}function ov(e){var t=Ke(),n=Te;if(n!==null)return jy(t,n,e);Ke(),t=t.memoizedState,n=Ke();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Br(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=$t.updateQueue,t===null&&(t=nm(),$t.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Vu(){return{destroy:void 0,resource:void 0}}function $y(){return Ke().memoizedState}function Qc(e,t,n,i){var s=Un();i=i===void 0?null:i,$t.flags|=e,s.memoizedState=Br(1|t,Vu(),n,i)}function Ol(e,t,n,i){var s=Ke();i=i===void 0?null:i;var a=s.memoizedState.inst;Te!==null&&i!==null&&Qp(i,Te.memoizedState.deps)?s.memoizedState=Br(t,a,n,i):($t.flags|=e,s.memoizedState=Br(1|t,a,n,i))}function lv(e,t){Qc(8390656,8,e,t)}function t_(e,t){Ol(2048,8,e,t)}function e_(e,t){return Ol(4,2,e,t)}function n_(e,t){return Ol(4,4,e,t)}function i_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function s_(e,t,n){n=n!=null?n.concat([e]):null,Ol(4,4,i_.bind(null,t,e),n)}function am(){}function a_(e,t){var n=Ke();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Qp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function r_(e,t){var n=Ke();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Qp(t,i[1]))return i[0];if(i=e(),Ea){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i}function rm(e,t,n){return n===void 0||(Xs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=J_(),$t.lanes|=e,qs|=e,n)}function o_(e,t,n,i){return Zn(n,t)?n:Pr.current!==null?(e=rm(e,n,i),Zn(e,t)||(on=!0),e):(Xs&42)===0?(on=!0,e.memoizedState=n):(e=J_(),$t.lanes|=e,qs|=e,t)}function l_(e,t,n,i,s){var a=ge.p;ge.p=a!==0&&8>a?a:8;var r=qt.T,o={};qt.T=o,lm(e,!1,t,n);try{var l=s(),c=qt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=Eb(l,i);sl(e,t,u,qn(e))}else sl(e,t,i,qn(e))}catch(d){sl(e,t,{then:function(){},status:"rejected",reason:d},qn())}finally{ge.p=a,qt.T=r}}function Db(){}function lp(e,t,n,i){if(e.tag!==5)throw Error(ot(476));var s=c_(e).queue;l_(e,s,t,ga,n===null?Db:function(){return u_(e),n(i)})}function c_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ga,baseState:ga,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:ga},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ss,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function u_(e){var t=c_(e).next.queue;sl(e,t,{},qn())}function om(){return gn(xl)}function h_(){return Ke().memoizedState}function f_(){return Ke().memoizedState}function Ub(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=qn();e=Bs(n);var i=zs(t,e,n);i!==null&&(Yn(i,t,n),el(i,t,n)),t={cache:Yp()},e.payload=t;return}t=t.return}}function Lb(e,t,n){var i=qn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Gu(e)?p_(t,n):(n=kp(e,t,n,i),n!==null&&(Yn(n,e,i),m_(n,t,i)))}function d_(e,t,n){var i=qn();sl(e,t,n,i)}function sl(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gu(e))p_(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Zn(o,r))return zu(e,t,s,0),De===null&&Bu(),!1}catch{}finally{}if(n=kp(e,t,s,i),n!==null)return Yn(n,e,i),m_(n,t,i),!0}return!1}function lm(e,t,n,i){if(i={lane:2,revertLane:gm(),action:i,hasEagerState:!1,eagerState:null,next:null},Gu(e)){if(t)throw Error(ot(479))}else t=kp(e,n,i,2),t!==null&&Yn(t,e,2)}function Gu(e){var t=e.alternate;return e===$t||t!==null&&t===$t}function p_(e,t){Cr=pu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function m_(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ay(e,n)}}var gu={readContext:gn,use:Hu,useCallback:We,useContext:We,useEffect:We,useImperativeHandle:We,useLayoutEffect:We,useInsertionEffect:We,useMemo:We,useReducer:We,useRef:We,useState:We,useDebugValue:We,useDeferredValue:We,useTransition:We,useSyncExternalStore:We,useId:We,useHostTransitionStatus:We,useFormState:We,useActionState:We,useOptimistic:We,useMemoCache:We,useCacheRefresh:We},g_={readContext:gn,use:Hu,useCallback:function(e,t){return Un().memoizedState=[e,t===void 0?null:t],e},useContext:gn,useEffect:lv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Qc(4194308,4,i_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Qc(4194308,4,e,t)},useInsertionEffect:function(e,t){Qc(4,2,e,t)},useMemo:function(e,t){var n=Un();t=t===void 0?null:t;var i=e();if(Ea){Ls(!0);try{e()}finally{Ls(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Un();if(n!==void 0){var s=n(t);if(Ea){Ls(!0);try{n(t)}finally{Ls(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Lb.bind(null,$t,e),[i.memoizedState,e]},useRef:function(e){var t=Un();return e={current:e},t.memoizedState=e},useState:function(e){e=rp(e);var t=e.queue,n=d_.bind(null,$t,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:am,useDeferredValue:function(e,t){var n=Un();return rm(n,e,t)},useTransition:function(){var e=rp(!1);return e=l_.bind(null,$t,e.queue,!0,!1),Un().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=$t,s=Un();if(me){if(n===void 0)throw Error(ot(407));n=n()}else{if(n=t(),De===null)throw Error(ot(349));(ce&124)!==0||ky(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,lv(Wy.bind(null,i,a,e),[e]),i.flags|=2048,Br(9,Vu(),Xy.bind(null,i,a,n,t),null),n},useId:function(){var e=Un(),t=De.identifierPrefix;if(me){var n=ji,i=Qi;n=(i&~(1<<32-Wn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=mu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=Ab++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:om,useFormState:av,useActionState:av,useOptimistic:function(e){var t=Un();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lm.bind(null,$t,!0,n),n.dispatch=t,[e,t]},useMemoCache:im,useCacheRefresh:function(){return Un().memoizedState=Ub.bind(null,$t)}},v_={readContext:gn,use:Hu,useCallback:a_,useContext:gn,useEffect:t_,useImperativeHandle:s_,useInsertionEffect:e_,useLayoutEffect:n_,useMemo:r_,useReducer:Jc,useRef:$y,useState:function(){return Jc(ss)},useDebugValue:am,useDeferredValue:function(e,t){var n=Ke();return o_(n,Te.memoizedState,e,t)},useTransition:function(){var e=Jc(ss)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:Il(e),t]},useSyncExternalStore:Gy,useId:h_,useHostTransitionStatus:om,useFormState:rv,useActionState:rv,useOptimistic:function(e,t){var n=Ke();return Zy(n,Te,e,t)},useMemoCache:im,useCacheRefresh:f_},Nb={readContext:gn,use:Hu,useCallback:a_,useContext:gn,useEffect:t_,useImperativeHandle:s_,useInsertionEffect:e_,useLayoutEffect:n_,useMemo:r_,useReducer:yd,useRef:$y,useState:function(){return yd(ss)},useDebugValue:am,useDeferredValue:function(e,t){var n=Ke();return Te===null?rm(n,e,t):o_(n,Te.memoizedState,e,t)},useTransition:function(){var e=yd(ss)[0],t=Ke().memoizedState;return[typeof e=="boolean"?e:Il(e),t]},useSyncExternalStore:Gy,useId:h_,useHostTransitionStatus:om,useFormState:ov,useActionState:ov,useOptimistic:function(e,t){var n=Ke();return Te!==null?Zy(n,Te,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:im,useCacheRefresh:f_},Dr=null,gl=0;function Pc(e){var t=gl;return gl+=1,Dr===null&&(Dr=[]),By(Dr,e,t)}function Vo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Bc(e,t){throw t.$$typeof===cS?Error(ot(525)):(e=Object.prototype.toString.call(t),Error(ot(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function cv(e){var t=e._init;return t(e._payload)}function y_(e){function t(h,y){if(e){var _=h.deletions;_===null?(h.deletions=[y],h.flags|=16):_.push(y)}}function n(h,y){if(!e)return null;for(;y!==null;)t(h,y),y=y.sibling;return null}function i(h){for(var y=new Map;h!==null;)h.key!==null?y.set(h.key,h):y.set(h.index,h),h=h.sibling;return y}function s(h,y){return h=es(h,y),h.index=0,h.sibling=null,h}function a(h,y,_){return h.index=_,e?(_=h.alternate,_!==null?(_=_.index,_<y?(h.flags|=67108866,y):_):(h.flags|=67108866,y)):(h.flags|=1048576,y)}function r(h){return e&&h.alternate===null&&(h.flags|=67108866),h}function o(h,y,_,M){return y===null||y.tag!==6?(y=md(_,h.mode,M),y.return=h,y):(y=s(y,_),y.return=h,y)}function l(h,y,_,M){var x=_.type;return x===fr?u(h,y,_.props.children,M,_.key):y!==null&&(y.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===As&&cv(x)===y.type)?(y=s(y,_.props),Vo(y,_),y.return=h,y):(y=Zc(_.type,_.key,_.props,null,h.mode,M),Vo(y,_),y.return=h,y)}function c(h,y,_,M){return y===null||y.tag!==4||y.stateNode.containerInfo!==_.containerInfo||y.stateNode.implementation!==_.implementation?(y=gd(_,h.mode,M),y.return=h,y):(y=s(y,_.children||[]),y.return=h,y)}function u(h,y,_,M,x){return y===null||y.tag!==7?(y=va(_,h.mode,M,x),y.return=h,y):(y=s(y,_),y.return=h,y)}function d(h,y,_){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=md(""+y,h.mode,_),y.return=h,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case wc:return _=Zc(y.type,y.key,y.props,null,h.mode,_),Vo(_,y),_.return=h,_;case qo:return y=gd(y,h.mode,_),y.return=h,y;case As:var M=y._init;return y=M(y._payload),d(h,y,_)}if(Yo(y)||zo(y))return y=va(y,h.mode,_,null),y.return=h,y;if(typeof y.then=="function")return d(h,Pc(y),_);if(y.$$typeof===Ji)return d(h,Ic(h,y),_);Bc(h,y)}return null}function f(h,y,_,M){var x=y!==null?y.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return x!==null?null:o(h,y,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case wc:return _.key===x?l(h,y,_,M):null;case qo:return _.key===x?c(h,y,_,M):null;case As:return x=_._init,_=x(_._payload),f(h,y,_,M)}if(Yo(_)||zo(_))return x!==null?null:u(h,y,_,M,null);if(typeof _.then=="function")return f(h,y,Pc(_),M);if(_.$$typeof===Ji)return f(h,y,Ic(h,_),M);Bc(h,_)}return null}function p(h,y,_,M,x){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return h=h.get(_)||null,o(y,h,""+M,x);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case wc:return h=h.get(M.key===null?_:M.key)||null,l(y,h,M,x);case qo:return h=h.get(M.key===null?_:M.key)||null,c(y,h,M,x);case As:var T=M._init;return M=T(M._payload),p(h,y,_,M,x)}if(Yo(M)||zo(M))return h=h.get(_)||null,u(y,h,M,x,null);if(typeof M.then=="function")return p(h,y,_,Pc(M),x);if(M.$$typeof===Ji)return p(h,y,_,Ic(y,M),x);Bc(y,M)}return null}function g(h,y,_,M){for(var x=null,T=null,C=y,U=y=0,A=null;C!==null&&U<_.length;U++){C.index>U?(A=C,C=null):A=C.sibling;var S=f(h,C,_[U],M);if(S===null){C===null&&(C=A);break}e&&C&&S.alternate===null&&t(h,C),y=a(S,y,U),T===null?x=S:T.sibling=S,T=S,C=A}if(U===_.length)return n(h,C),me&&pa(h,U),x;if(C===null){for(;U<_.length;U++)C=d(h,_[U],M),C!==null&&(y=a(C,y,U),T===null?x=C:T.sibling=C,T=C);return me&&pa(h,U),x}for(C=i(C);U<_.length;U++)A=p(C,h,U,_[U],M),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?U:A.key),y=a(A,y,U),T===null?x=A:T.sibling=A,T=A);return e&&C.forEach(function(R){return t(h,R)}),me&&pa(h,U),x}function b(h,y,_,M){if(_==null)throw Error(ot(151));for(var x=null,T=null,C=y,U=y=0,A=null,S=_.next();C!==null&&!S.done;U++,S=_.next()){C.index>U?(A=C,C=null):A=C.sibling;var R=f(h,C,S.value,M);if(R===null){C===null&&(C=A);break}e&&C&&R.alternate===null&&t(h,C),y=a(R,y,U),T===null?x=R:T.sibling=R,T=R,C=A}if(S.done)return n(h,C),me&&pa(h,U),x;if(C===null){for(;!S.done;U++,S=_.next())S=d(h,S.value,M),S!==null&&(y=a(S,y,U),T===null?x=S:T.sibling=S,T=S);return me&&pa(h,U),x}for(C=i(C);!S.done;U++,S=_.next())S=p(C,h,U,S.value,M),S!==null&&(e&&S.alternate!==null&&C.delete(S.key===null?U:S.key),y=a(S,y,U),T===null?x=S:T.sibling=S,T=S);return e&&C.forEach(function(P){return t(h,P)}),me&&pa(h,U),x}function m(h,y,_,M){if(typeof _=="object"&&_!==null&&_.type===fr&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case wc:t:{for(var x=_.key;y!==null;){if(y.key===x){if(x=_.type,x===fr){if(y.tag===7){n(h,y.sibling),M=s(y,_.props.children),M.return=h,h=M;break t}}else if(y.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===As&&cv(x)===y.type){n(h,y.sibling),M=s(y,_.props),Vo(M,_),M.return=h,h=M;break t}n(h,y);break}else t(h,y);y=y.sibling}_.type===fr?(M=va(_.props.children,h.mode,M,_.key),M.return=h,h=M):(M=Zc(_.type,_.key,_.props,null,h.mode,M),Vo(M,_),M.return=h,h=M)}return r(h);case qo:t:{for(x=_.key;y!==null;){if(y.key===x)if(y.tag===4&&y.stateNode.containerInfo===_.containerInfo&&y.stateNode.implementation===_.implementation){n(h,y.sibling),M=s(y,_.children||[]),M.return=h,h=M;break t}else{n(h,y);break}else t(h,y);y=y.sibling}M=gd(_,h.mode,M),M.return=h,h=M}return r(h);case As:return x=_._init,_=x(_._payload),m(h,y,_,M)}if(Yo(_))return g(h,y,_,M);if(zo(_)){if(x=zo(_),typeof x!="function")throw Error(ot(150));return _=x.call(_),b(h,y,_,M)}if(typeof _.then=="function")return m(h,y,Pc(_),M);if(_.$$typeof===Ji)return m(h,y,Ic(h,_),M);Bc(h,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,y!==null&&y.tag===6?(n(h,y.sibling),M=s(y,_),M.return=h,h=M):(n(h,y),M=md(_,h.mode,M),M.return=h,h=M),r(h)):n(h,y)}return function(h,y,_,M){try{gl=0;var x=m(h,y,_,M);return Dr=null,x}catch(C){if(C===Nl||C===Fu)throw C;var T=kn(29,C,null,h.mode);return T.lanes=M,T.return=h,T}finally{}}}var zr=y_(!0),__=y_(!1),li=Bi(null),Pi=null;function Rs(e){var t=e.alternate;Be($e,$e.current&1),Be(li,e),Pi===null&&(t===null||Pr.current!==null||t.memoizedState!==null)&&(Pi=e)}function x_(e){if(e.tag===22){if(Be($e,$e.current),Be(li,e),Pi===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Pi=e)}}else Ds(e)}function Ds(){Be($e,$e.current),Be(li,li.current)}function ts(e){ln(li),Pi===e&&(Pi=null),ln($e)}var $e=Bi(0);function vu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||Ep(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function _d(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var cp={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),el(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=qn(),s=Bs(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=zs(e,s,i),t!==null&&(Yn(t,e,i),el(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=qn(),i=Bs(n);i.tag=2,t!=null&&(i.callback=t),t=zs(e,i,n),t!==null&&(Yn(t,e,n),el(t,e,n))}};function uv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!dl(n,i)||!dl(s,a):!0}function hv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&cp.enqueueReplaceState(t,t.state,null)}function Aa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var yu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function M_(e){yu(e)}function S_(e){console.error(e)}function b_(e){yu(e)}function _u(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function fv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function up(e,t,n){return n=Bs(n),n.tag=3,n.payload={element:null},n.callback=function(){_u(e,t)},n}function T_(e){return e=Bs(e),e.tag=3,e}function E_(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){fv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){fv(t,n,i),typeof s!="function"&&(Fs===null?Fs=new Set([this]):Fs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Ib(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Ul(t,n,s,!0),n=li.current,n!==null){switch(n.tag){case 13:return Pi===null?yp():n.alternate===null&&Xe===0&&(Xe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===np?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Dd(e,i,s)),!1;case 22:return n.flags|=65536,i===np?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Dd(e,i,s)),!1}throw Error(ot(435,n.tag))}return Dd(e,i,s),yp(),!1}if(me)return t=li.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Qd&&(e=Error(ot(422),{cause:i}),pl(ri(e,n)))):(i!==Qd&&(t=Error(ot(423),{cause:i}),pl(ri(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ri(i,n),s=up(e.stateNode,i,s),vd(e,s),Xe!==4&&(Xe=2)),!1;var a=Error(ot(520),{cause:i});if(a=ri(a,n),ol===null?ol=[a]:ol.push(a),Xe!==4&&(Xe=2),t===null)return!0;i=ri(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=up(n.stateNode,i,e),vd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Fs===null||!Fs.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=T_(s),E_(s,e,n,i),vd(n,s),!1}n=n.return}while(n!==null);return!1}var A_=Error(ot(461)),on=!1;function hn(e,t,n,i){t.child=e===null?__(t,null,n,i):zr(t,e.child,n,i)}function dv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ta(t),i=jp(e,t,n,r,a,s),o=$p(),e!==null&&!on?(tm(e,t,s),as(e,t,s)):(me&&o&&Wp(t),t.flags|=1,hn(e,t,i,s),t.child)}function pv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Xp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,w_(e,t,a,i,s)):(e=Zc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!cm(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:dl,n(r,i)&&e.ref===t.ref)return as(e,t,s)}return t.flags|=1,e=es(a,i),e.ref=t.ref,e.return=t,t.child=e}function w_(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(dl(a,i)&&e.ref===t.ref)if(on=!1,t.pendingProps=i=a,cm(e,s))(e.flags&131072)!==0&&(on=!0);else return t.lanes=e.lanes,as(e,t,s)}return hp(e,t,n,i,s)}function C_(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return mv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Kc(t,a!==null?a.cachePool:null),a!==null?nv(t,a):ap(),x_(t);else return t.lanes=t.childLanes=536870912,mv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(Kc(t,a.cachePool),nv(t,a),Ds(t),t.memoizedState=null):(e!==null&&Kc(t,null),ap(),Ds(t));return hn(e,t,s,n),t.child}function mv(e,t,n,i){var s=Zp();return s=s===null?null:{parent:je._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Kc(t,null),ap(),x_(t),e!==null&&Ul(e,t,i,!0),null}function jc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(ot(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hp(e,t,n,i,s){return Ta(t),n=jp(e,t,n,i,void 0,s),i=$p(),e!==null&&!on?(tm(e,t,s),as(e,t,s)):(me&&i&&Wp(t),t.flags|=1,hn(e,t,n,s),t.child)}function gv(e,t,n,i,s,a){return Ta(t),t.updateQueue=null,n=Vy(t,i,n,s),Hy(e),i=$p(),e!==null&&!on?(tm(e,t,a),as(e,t,a)):(me&&i&&Wp(t),t.flags|=1,hn(e,t,n,a),t.child)}function vv(e,t,n,i,s){if(Ta(t),t.stateNode===null){var a=xr,r=n.contextType;typeof r=="object"&&r!==null&&(a=gn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=cp,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Kp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?gn(r):xr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(_d(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&cp.enqueueReplaceState(a,a.state,null),il(t,i,a,s),nl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Aa(n,o);a.props=l;var c=a.context,u=n.contextType;r=xr,typeof u=="object"&&u!==null&&(r=gn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&hv(t,a,i,r),ws=!1;var f=t.memoizedState;a.state=f,il(t,i,a,s),nl(),c=t.memoizedState,o||f!==c||ws?(typeof d=="function"&&(_d(t,n,d,i),c=t.memoizedState),(l=ws||uv(t,n,l,i,f,c,r))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,ip(e,t),r=t.memoizedProps,u=Aa(n,r),a.props=u,d=t.pendingProps,f=a.context,c=n.contextType,l=xr,typeof c=="object"&&c!==null&&(l=gn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||f!==l)&&hv(t,a,i,l),ws=!1,f=t.memoizedState,a.state=f,il(t,i,a,s),nl();var p=t.memoizedState;r!==d||f!==p||ws||e!==null&&e.dependencies!==null&&fu(e.dependencies)?(typeof o=="function"&&(_d(t,n,o,i),p=t.memoizedState),(u=ws||uv(t,n,u,i,f,p,l)||e!==null&&e.dependencies!==null&&fu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,jc(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=zr(t,e.child,null,s),t.child=zr(t,null,n,s)):hn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=as(e,t,s),e}function yv(e,t,n,i){return Dl(),t.flags|=256,hn(e,t,n,i),t.child}var xd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Md(e){return{baseLanes:e,cachePool:Oy()}}function Sd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function R_(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:($e.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(me){if(s?Rs(t):Ds(t),me){var o=ke,l;if(l=o){t:{for(l=o,o=Li;l.nodeType!==8;){if(!o){o=null;break t}if(l=_i(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:ya!==null?{id:Qi,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},l=kn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,En=t,ke=null,l=!0):l=!1}l||ba(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Ep(o)?t.lanes=32:t.lanes=536870912,null;ts(t)}return o=i.children,i=i.fallback,s?(Ds(t),s=t.mode,o=xu({mode:"hidden",children:o},s),i=va(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=Md(n),s.childLanes=Sd(e,r,n),t.memoizedState=xd,i):(Rs(t),fp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Rs(t),t.flags&=-257,t=bd(e,t,n)):t.memoizedState!==null?(Ds(t),t.child=e.child,t.flags|=128,t=null):(Ds(t),s=i.fallback,o=t.mode,i=xu({mode:"visible",children:i.children},o),s=va(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,zr(t,e.child,null,n),i=t.child,i.memoizedState=Md(n),i.childLanes=Sd(e,r,n),t.memoizedState=xd,t=s);else if(Rs(t),Ep(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(ot(419)),i.stack="",i.digest=r,pl({value:i,source:null,stack:null}),t=bd(e,t,n)}else if(on||Ul(e,t,n,!1),r=(n&e.childLanes)!==0,on||r){if(r=De,r!==null&&(i=n&-n,i=(i&42)!==0?1:Np(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Wr(e,i),Yn(r,e,i),A_;o.data==="$?"||yp(),t=bd(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,ke=_i(o.nextSibling),En=t,me=!0,_a=null,Li=!1,e!==null&&(ii[si++]=Qi,ii[si++]=ji,ii[si++]=ya,Qi=e.id,ji=e.overflow,ya=t),t=fp(t,i.children),t.flags|=4096);return t}return s?(Ds(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=es(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=es(c,s):(s=va(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=Md(n):(l=o.cachePool,l!==null?(c=je._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=Oy(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=Sd(e,r,n),t.memoizedState=xd,i):(Rs(t),n=e.child,e=n.sibling,n=es(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function fp(e,t){return t=xu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function xu(e,t){return e=kn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function bd(e,t,n){return zr(t,e.child,null,n),e=fp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _v(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),$d(e.return,t,n)}function Td(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function D_(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(hn(e,t,i.children,n),i=$e.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_v(e,n,t);else if(e.tag===19)_v(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(Be($e,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&vu(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Td(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&vu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Td(t,!0,n,null,a);break;case"together":Td(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function as(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Ul(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(ot(153));if(t.child!==null){for(e=t.child,n=es(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=es(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function cm(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&fu(e)))}function Ob(e,t,n){switch(t.tag){case 3:su(t,t.stateNode.containerInfo),Cs(t,je,e.memoizedState.cache),Dl();break;case 27:case 5:Vd(t);break;case 4:su(t,t.stateNode.containerInfo);break;case 10:Cs(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Rs(t),t.flags|=128,null):(n&t.child.childLanes)!==0?R_(e,t,n):(Rs(t),e=as(e,t,n),e!==null?e.sibling:null);Rs(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Ul(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return D_(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Be($e,$e.current),i)break;return null;case 22:case 23:return t.lanes=0,C_(e,t,n);case 24:Cs(t,je,e.memoizedState.cache)}return as(e,t,n)}function U_(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)on=!0;else{if(!cm(e,n)&&(t.flags&128)===0)return on=!1,Ob(e,t,n);on=(e.flags&131072)!==0}else on=!1,me&&(t.flags&1048576)!==0&&Ny(t,hu,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Xp(i)?(e=Aa(i,e),t.tag=1,t=vv(null,t,i,e,n)):(t.tag=0,t=hp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Dp){t.tag=11,t=dv(null,t,i,e,n);break t}else if(s===Up){t.tag=14,t=pv(null,t,i,e,n);break t}}throw t=Fd(i)||i,Error(ot(306,t,""))}}return t;case 0:return hp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Aa(i,t.pendingProps),vv(e,t,i,s,n);case 3:t:{if(su(t,t.stateNode.containerInfo),e===null)throw Error(ot(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,ip(e,t),il(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Cs(t,je,i),i!==a.cache&&tp(t,[je],n,!0),nl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=yv(e,t,i,n);break t}else if(i!==s){s=ri(Error(ot(424)),t),pl(s),t=yv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ke=_i(e.firstChild),En=t,me=!0,_a=null,Li=!0,n=__(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Dl(),i===s){t=as(e,t,n);break t}hn(e,t,i,n)}t=t.child}return t;case 26:return jc(e,t),e===null?(n=zv(t.type,null,t.pendingProps,null))?t.memoizedState=n:me||(n=t.type,e=t.pendingProps,i=wu(Ps.current).createElement(n),i[mn]=t,i[In]=e,dn(i,n,e),rn(i),t.stateNode=i):t.memoizedState=zv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vd(t),e===null&&me&&(i=t.stateNode=vx(t.type,t.pendingProps,Ps.current),En=t,Li=!0,s=ke,Zs(t.type)?(Ap=s,ke=_i(i.firstChild)):ke=s),hn(e,t,t.pendingProps.children,n),jc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&me&&((s=i=ke)&&(i=oT(i,t.type,t.pendingProps,Li),i!==null?(t.stateNode=i,En=t,ke=_i(i.firstChild),Li=!1,s=!0):s=!1),s||ba(t)),Vd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,bp(s,a)?i=null:r!==null&&bp(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=jp(e,t,wb,null,null,n),xl._currentValue=s),jc(e,t),hn(e,t,i,n),t.child;case 6:return e===null&&me&&((e=n=ke)&&(n=lT(n,t.pendingProps,Li),n!==null?(t.stateNode=n,En=t,ke=null,e=!0):e=!1),e||ba(t)),null;case 13:return R_(e,t,n);case 4:return su(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=zr(t,null,i,n):hn(e,t,i,n),t.child;case 11:return dv(e,t,t.type,t.pendingProps,n);case 7:return hn(e,t,t.pendingProps,n),t.child;case 8:return hn(e,t,t.pendingProps.children,n),t.child;case 12:return hn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Cs(t,t.type,i.value),hn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ta(t),s=gn(s),i=i(s),t.flags|=1,hn(e,t,i,n),t.child;case 14:return pv(e,t,t.type,t.pendingProps,n);case 15:return w_(e,t,t.type,t.pendingProps,n);case 19:return D_(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=xu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=es(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return C_(e,t,n);case 24:return Ta(t),i=gn(je),e===null?(s=Zp(),s===null&&(s=De,a=Yp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Kp(t),Cs(t,je,s)):((e.lanes&n)!==0&&(ip(e,t),il(t,null,null,n),nl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Cs(t,je,i)):(i=a.cache,Cs(t,je,i),i!==s.cache&&tp(t,[je],n,!0))),hn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(ot(156,t.tag))}function Yi(e){e.flags|=4}function xv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!xx(t)){if(t=li.current,t!==null&&((ce&4194048)===ce?Pi!==null:(ce&62914560)!==ce&&(ce&536870912)===0||t!==Pi))throw tl=np,Py;e.flags|=8192}}function zc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?iy():536870912,e.lanes|=t,Fr|=t)}function Go(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Pb(e,t,n){var i=t.pendingProps;switch(qp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Ve(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ns(je),Lr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ho(t)?Yi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Jg())),Ve(t),null;case 26:return n=t.memoizedState,e===null?(Yi(t),n!==null?(Ve(t),xv(t,n)):(Ve(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Yi(t),Ve(t),xv(t,n)):(Ve(t),t.flags&=-16777217):(e.memoizedProps!==i&&Yi(t),Ve(t),t.flags&=-16777217),null;case 27:au(t),n=Ps.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ve(t),null}e=Ii.current,Ho(t)?Zg(t,e):(e=vx(s,i,n),t.stateNode=e,Yi(t))}return Ve(t),null;case 5:if(au(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(!i){if(t.stateNode===null)throw Error(ot(166));return Ve(t),null}if(e=Ii.current,Ho(t))Zg(t,e);else{switch(s=wu(Ps.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[mn]=t,e[In]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(dn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Yi(t)}}return Ve(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Yi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(ot(166));if(e=Ps.current,Ho(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=En,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[mn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||px(e.nodeValue,n)),e||ba(t)}else e=wu(e).createTextNode(i),e[mn]=t,t.stateNode=e}return Ve(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Ho(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(ot(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ot(317));s[mn]=t}else Dl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),s=!1}else s=Jg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ts(t),t):(ts(t),null)}if(ts(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),zc(t,t.updateQueue),Ve(t),null;case 4:return Lr(),e===null&&vm(t.stateNode.containerInfo),Ve(t),null;case 10:return ns(t.type),Ve(t),null;case 19:if(ln($e),s=t.memoizedState,s===null)return Ve(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Go(s,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=vu(e),a!==null){for(t.flags|=128,Go(s,!1),e=a.updateQueue,t.updateQueue=e,zc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ly(n,e),n=n.sibling;return Be($e,$e.current&1|2),t.child}e=e.sibling}s.tail!==null&&Oi()>Su&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304)}else{if(!i)if(e=vu(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,zc(t,e),Go(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!me)return Ve(t),null}else 2*Oi()-s.renderingStartTime>Su&&n!==536870912&&(t.flags|=128,i=!0,Go(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Oi(),t.sibling=null,e=$e.current,Be($e,i?e&1|2:e&1),t):(Ve(t),null);case 22:case 23:return ts(t),Jp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),n=t.updateQueue,n!==null&&zc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&ln(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ns(je),Ve(t),null;case 25:return null;case 30:return null}throw Error(ot(156,t.tag))}function Bb(e,t){switch(qp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ns(je),Lr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return au(t),null;case 13:if(ts(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(ot(340));Dl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ln($e),null;case 4:return Lr(),null;case 10:return ns(t.type),null;case 22:case 23:return ts(t),Jp(),e!==null&&ln(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ns(je),null;case 25:return null;default:return null}}function L_(e,t){switch(qp(t),t.tag){case 3:ns(je),Lr();break;case 26:case 27:case 5:au(t);break;case 4:Lr();break;case 13:ts(t);break;case 19:ln($e);break;case 10:ns(t.type);break;case 22:case 23:ts(t),Jp(),e!==null&&ln(xa);break;case 24:ns(je)}}function Pl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Re(t,t.return,o)}}function Ws(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(u){Re(s,l,u)}}}i=i.next}while(i!==a)}}catch(u){Re(t,t.return,u)}}function N_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Fy(t,n)}catch(i){Re(e,e.return,i)}}}function I_(e,t,n){n.props=Aa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Re(e,t,i)}}function al(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Re(e,t,s)}}function Ni(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Re(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Re(e,t,s)}else n.current=null}function O_(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Re(e,e.return,s)}}function Ed(e,t,n){try{var i=e.stateNode;nT(i,e.type,n,t),i[In]=t}catch(s){Re(e,e.return,s)}}function P_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zs(e.type)||e.tag===4}function Ad(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||P_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=qu));else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(dp(e,t,n),e=e.sibling;e!==null;)dp(e,t,n),e=e.sibling}function Mu(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Zs(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Mu(e,t,n),e=e.sibling;e!==null;)Mu(e,t,n),e=e.sibling}function B_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);dn(t,i,n),t[mn]=e,t[In]=n}catch(a){Re(e,e.return,a)}}var Ki=!1,qe=!1,wd=!1,Mv=typeof WeakSet=="function"?WeakSet:Set,an=null;function zb(e,t){if(e=e.containerInfo,Mp=Uu,e=Ty(e),Vp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,u=0,d=e,f=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===e)break e;if(f===n&&++c===s&&(o=r),f===a&&++u===i&&(l=r),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Sp={focusedElem:e,selectionRange:n},Uu=!1,an=t;an!==null;)if(t=an,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,an=e;else for(;an!==null;){switch(t=an,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var g=Aa(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(g,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(b){Re(n,n.return,b)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Tp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Tp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(ot(163))}if(e=t.sibling,e!==null){e.return=t.return,an=e;break}an=t.return}}function z_(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ts(e,n),i&4&&Pl(5,n);break;case 1:if(Ts(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Re(n,n.return,r)}else{var s=Aa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Re(n,n.return,r)}}i&64&&N_(n),i&512&&al(n,n.return);break;case 3:if(Ts(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Fy(e,t)}catch(r){Re(n,n.return,r)}}break;case 27:t===null&&i&4&&B_(n);case 26:case 5:Ts(e,n),t===null&&i&4&&O_(n),i&512&&al(n,n.return);break;case 12:Ts(e,n);break;case 13:Ts(e,n),i&4&&V_(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Yb.bind(null,n),cT(e,n))));break;case 22:if(i=n.memoizedState!==null||Ki,!i){t=t!==null&&t.memoizedState!==null||qe,s=Ki;var a=qe;Ki=i,(qe=t)&&!a?Es(e,n,(n.subtreeFlags&8772)!==0):Ts(e,n),Ki=s,qe=a}break;case 30:break;default:Ts(e,n)}}function F_(e){var t=e.alternate;t!==null&&(e.alternate=null,F_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Op(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Pe=null,Ln=!1;function Zi(e,t,n){for(n=n.child;n!==null;)H_(e,t,n),n=n.sibling}function H_(e,t,n){if(Xn&&typeof Xn.onCommitFiberUnmount=="function")try{Xn.onCommitFiberUnmount(El,n)}catch{}switch(n.tag){case 26:qe||Ni(n,t),Zi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:qe||Ni(n,t);var i=Pe,s=Ln;Zs(n.type)&&(Pe=n.stateNode,Ln=!1),Zi(e,t,n),cl(n.stateNode),Pe=i,Ln=s;break;case 5:qe||Ni(n,t);case 6:if(i=Pe,s=Ln,Pe=null,Zi(e,t,n),Pe=i,Ln=s,Pe!==null)if(Ln)try{(Pe.nodeType===9?Pe.body:Pe.nodeName==="HTML"?Pe.ownerDocument.body:Pe).removeChild(n.stateNode)}catch(a){Re(n,t,a)}else try{Pe.removeChild(n.stateNode)}catch(a){Re(n,t,a)}break;case 18:Pe!==null&&(Ln?(e=Pe,Ov(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),bl(e)):Ov(Pe,n.stateNode));break;case 4:i=Pe,s=Ln,Pe=n.stateNode.containerInfo,Ln=!0,Zi(e,t,n),Pe=i,Ln=s;break;case 0:case 11:case 14:case 15:qe||Ws(2,n,t),qe||Ws(4,n,t),Zi(e,t,n);break;case 1:qe||(Ni(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&I_(n,t,i)),Zi(e,t,n);break;case 21:Zi(e,t,n);break;case 22:qe=(i=qe)||n.memoizedState!==null,Zi(e,t,n),qe=i;break;default:Zi(e,t,n)}}function V_(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{bl(e)}catch(n){Re(t,t.return,n)}}function Fb(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Mv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Mv),t;default:throw Error(ot(435,e.tag))}}function Cd(e,t){var n=Fb(e);t.forEach(function(i){var s=Zb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Hn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Zs(o.type)){Pe=o.stateNode,Ln=!1;break t}break;case 5:Pe=o.stateNode,Ln=!1;break t;case 3:case 4:Pe=o.stateNode.containerInfo,Ln=!0;break t}o=o.return}if(Pe===null)throw Error(ot(160));H_(a,r,s),Pe=null,Ln=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)G_(t,e),t=t.sibling}var yi=null;function G_(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Hn(t,e),Vn(e),i&4&&(Ws(3,e,e.return),Pl(3,e),Ws(5,e,e.return));break;case 1:Hn(t,e),Vn(e),i&512&&(qe||n===null||Ni(n,n.return)),i&64&&Ki&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=yi;if(Hn(t,e),Vn(e),i&512&&(qe||n===null||Ni(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Cl]||a[mn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),dn(a,i,n),a[mn]=e,rn(a),i=a;break t;case"link":var r=Hv("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),dn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Hv("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),dn(a,i,n),s.head.appendChild(a);break;default:throw Error(ot(468,i))}a[mn]=e,rn(a),i=a}e.stateNode=i}else Vv(s,e.type,e.stateNode);else e.stateNode=Fv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Vv(s,e.type,e.stateNode):Fv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ed(e,e.memoizedProps,n.memoizedProps)}break;case 27:Hn(t,e),Vn(e),i&512&&(qe||n===null||Ni(n,n.return)),n!==null&&i&4&&Ed(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Hn(t,e),Vn(e),i&512&&(qe||n===null||Ni(n,n.return)),e.flags&32){s=e.stateNode;try{Ir(s,"")}catch(p){Re(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Ed(e,s,n!==null?n.memoizedProps:s)),i&1024&&(wd=!0);break;case 6:if(Hn(t,e),Vn(e),i&4){if(e.stateNode===null)throw Error(ot(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Re(e,e.return,p)}}break;case 3:if(eu=null,s=yi,yi=Cu(t.containerInfo),Hn(t,e),yi=s,Vn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{bl(t.containerInfo)}catch(p){Re(e,e.return,p)}wd&&(wd=!1,k_(e));break;case 4:i=yi,yi=Cu(e.stateNode.containerInfo),Hn(t,e),Vn(e),yi=i;break;case 12:Hn(t,e),Vn(e);break;case 13:Hn(t,e),Vn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(pm=Oi()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Cd(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ki,u=qe;if(Ki=c||s,qe=u||l,Hn(t,e),qe=u,Ki=c,Vn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Ki||qe||ma(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,f=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(p){Re(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Re(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Cd(e,n))));break;case 19:Hn(t,e),Vn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Cd(e,i)));break;case 30:break;case 21:break;default:Hn(t,e),Vn(e)}}function Vn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(P_(i)){n=i;break}i=i.return}if(n==null)throw Error(ot(160));switch(n.tag){case 27:var s=n.stateNode,a=Ad(e);Mu(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Ir(r,""),n.flags&=-33);var o=Ad(e);Mu(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Ad(e);dp(e,c,l);break;default:throw Error(ot(161))}}catch(u){Re(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function k_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;k_(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ts(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)z_(e,t.alternate,t),t=t.sibling}function ma(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Ws(4,t,t.return),ma(t);break;case 1:Ni(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&I_(t,t.return,n),ma(t);break;case 27:cl(t.stateNode);case 26:case 5:Ni(t,t.return),ma(t);break;case 22:t.memoizedState===null&&ma(t);break;case 30:ma(t);break;default:ma(t)}e=e.sibling}}function Es(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Es(s,a,n),Pl(4,a);break;case 1:if(Es(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Re(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)zy(l[s],o)}catch(c){Re(i,i.return,c)}}n&&r&64&&N_(a),al(a,a.return);break;case 27:B_(a);case 26:case 5:Es(s,a,n),n&&i===null&&r&4&&O_(a),al(a,a.return);break;case 12:Es(s,a,n);break;case 13:Es(s,a,n),n&&r&4&&V_(s,a);break;case 22:a.memoizedState===null&&Es(s,a,n),al(a,a.return);break;case 30:break;default:Es(s,a,n)}t=t.sibling}}function um(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ll(n))}function hm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ll(e))}function Ui(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)X_(e,t,n,i),t=t.sibling}function X_(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Ui(e,t,n,i),s&2048&&Pl(9,t);break;case 1:Ui(e,t,n,i);break;case 3:Ui(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ll(e)));break;case 12:if(s&2048){Ui(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Re(t,t.return,l)}}else Ui(e,t,n,i);break;case 13:Ui(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Ui(e,t,n,i):rl(e,t):a._visibility&2?Ui(e,t,n,i):(a._visibility|=2,ur(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&um(r,t);break;case 24:Ui(e,t,n,i),s&2048&&hm(t.alternate,t);break;default:Ui(e,t,n,i)}}function ur(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:ur(a,r,o,l,s),Pl(8,r);break;case 23:break;case 22:var u=r.stateNode;r.memoizedState!==null?u._visibility&2?ur(a,r,o,l,s):rl(a,r):(u._visibility|=2,ur(a,r,o,l,s)),s&&c&2048&&um(r.alternate,r);break;case 24:ur(a,r,o,l,s),s&&c&2048&&hm(r.alternate,r);break;default:ur(a,r,o,l,s)}t=t.sibling}}function rl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:rl(n,i),s&2048&&um(i.alternate,i);break;case 24:rl(n,i),s&2048&&hm(i.alternate,i);break;default:rl(n,i)}t=t.sibling}}var Ko=8192;function or(e){if(e.subtreeFlags&Ko)for(e=e.child;e!==null;)W_(e),e=e.sibling}function W_(e){switch(e.tag){case 26:or(e),e.flags&Ko&&e.memoizedState!==null&&ST(yi,e.memoizedState,e.memoizedProps);break;case 5:or(e);break;case 3:case 4:var t=yi;yi=Cu(e.stateNode.containerInfo),or(e),yi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Ko,Ko=16777216,or(e),Ko=t):or(e));break;default:or(e)}}function q_(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ko(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];an=i,Z_(i,e)}q_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Y_(e),e=e.sibling}function Y_(e){switch(e.tag){case 0:case 11:case 15:ko(e),e.flags&2048&&Ws(9,e,e.return);break;case 3:ko(e);break;case 12:ko(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,$c(e)):ko(e);break;default:ko(e)}}function $c(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];an=i,Z_(i,e)}q_(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ws(8,t,t.return),$c(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,$c(t));break;default:$c(t)}e=e.sibling}}function Z_(e,t){for(;an!==null;){var n=an;switch(n.tag){case 0:case 11:case 15:Ws(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Ll(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,an=i;else t:for(n=e;an!==null;){i=an;var s=i.sibling,a=i.return;if(F_(i),i===n){an=null;break t}if(s!==null){s.return=a,an=s;break t}an=a}}}var Hb={getCacheForType:function(e){var t=gn(je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Vb=typeof WeakMap=="function"?WeakMap:Map,xe=0,De=null,ie=null,ce=0,_e=0,Gn=null,Is=!1,qr=!1,fm=!1,rs=0,Xe=0,qs=0,Ma=0,dm=0,oi=0,Fr=0,ol=null,Nn=null,pp=!1,pm=0,Su=1/0,bu=null,Fs=null,fn=0,Hs=null,Hr=null,Ur=0,mp=0,gp=null,K_=null,ll=0,vp=null;function qn(){if((xe&2)!==0&&ce!==0)return ce&-ce;if(qt.T!==null){var e=Or;return e!==0?e:gm()}return ry()}function J_(){oi===0&&(oi=(ce&536870912)===0||me?ny():536870912);var e=li.current;return e!==null&&(e.flags|=32),oi}function Yn(e,t,n){(e===De&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),Os(e,ce,oi,!1)),wl(e,n),((xe&2)===0||e!==De)&&(e===De&&((xe&2)===0&&(Ma|=n),Xe===4&&Os(e,ce,oi,!1)),zi(e))}function Q_(e,t,n){if((xe&6)!==0)throw Error(ot(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Al(e,t),s=i?Xb(e,t):Rd(e,t,!0),a=i;do{if(s===0){qr&&!i&&Os(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Gb(n)){s=Rd(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=ol;var l=o.current.memoizedState.isDehydrated;if(l&&(Vr(o,r).flags|=256),r=Rd(o,r,!1),r!==2){if(fm&&!l){o.errorRecoveryDisabledLanes|=a,Ma|=a,s=4;break t}a=Nn,Nn=s,a!==null&&(Nn===null?Nn=a:Nn.push.apply(Nn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Vr(e,0),Os(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(ot(345));case 4:if((t&4194048)!==t)break;case 6:Os(i,t,oi,!Is);break t;case 2:Nn=null;break;case 3:case 5:break;default:throw Error(ot(329))}if((t&62914560)===t&&(s=pm+300-Oi(),10<s)){if(Os(i,t,oi,!Is),Nu(i,0,!0)!==0)break t;i.timeoutHandle=gx(Sv.bind(null,i,n,Nn,bu,pp,t,oi,Ma,Fr,Is,a,2,-0,0),s);break t}Sv(i,n,Nn,bu,pp,t,oi,Ma,Fr,Is,a,0,-0,0)}}break}while(!0);zi(e)}function Sv(e,t,n,i,s,a,r,o,l,c,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(_l={stylesheets:null,count:0,unsuspend:MT},W_(t),d=bT(),d!==null)){e.cancelPendingCommit=d(Tv.bind(null,e,t,a,n,i,s,r,o,l,u,1,f,p)),Os(e,a,r,!c);return}Tv(e,t,a,n,i,s,r,o,l)}function Gb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Zn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Os(e,t,n,i){t&=~dm,t&=~Ma,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Wn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&sy(e,n,t)}function ku(){return(xe&6)===0?(Bl(0,!1),!1):!0}function mm(){if(ie!==null){if(_e===0)var e=ie.return;else e=ie,$i=Da=null,em(e),Dr=null,gl=0,e=ie;for(;e!==null;)L_(e.alternate,e),e=e.return;ie=null}}function Vr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,sT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),mm(),De=e,ie=n=es(e.current,null),ce=t,_e=0,Gn=null,Is=!1,qr=Al(e,t),fm=!1,Fr=oi=dm=Ma=qs=Xe=0,Nn=ol=null,pp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Wn(i),a=1<<s;t|=e[s],i&=~a}return rs=t,Bu(),n}function j_(e,t){$t=null,qt.H=gu,t===Nl||t===Fu?(t=tv(),_e=3):t===Py?(t=tv(),_e=4):_e=t===A_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Gn=t,ie===null&&(Xe=1,_u(e,ri(t,e.current)))}function $_(){var e=qt.H;return qt.H=gu,e===null?gu:e}function tx(){var e=qt.A;return qt.A=Hb,e}function yp(){Xe=4,Is||(ce&4194048)!==ce&&li.current!==null||(qr=!0),(qs&134217727)===0&&(Ma&134217727)===0||De===null||Os(De,ce,oi,!1)}function Rd(e,t,n){var i=xe;xe|=2;var s=$_(),a=tx();(De!==e||ce!==t)&&(bu=null,Vr(e,t)),t=!1;var r=Xe;t:do try{if(_e!==0&&ie!==null){var o=ie,l=Gn;switch(_e){case 8:mm(),r=6;break t;case 3:case 2:case 9:case 6:li.current===null&&(t=!0);var c=_e;if(_e=0,Gn=null,br(e,o,l,c),n&&qr){r=0;break t}break;default:c=_e,_e=0,Gn=null,br(e,o,l,c)}}kb(),r=Xe;break}catch(u){j_(e,u)}while(!0);return t&&e.shellSuspendCounter++,$i=Da=null,xe=i,qt.H=s,qt.A=a,ie===null&&(De=null,ce=0,Bu()),r}function kb(){for(;ie!==null;)ex(ie)}function Xb(e,t){var n=xe;xe|=2;var i=$_(),s=tx();De!==e||ce!==t?(bu=null,Su=Oi()+500,Vr(e,t)):qr=Al(e,t);t:do try{if(_e!==0&&ie!==null){t=ie;var a=Gn;e:switch(_e){case 1:_e=0,Gn=null,br(e,t,a,1);break;case 2:case 9:if($g(a)){_e=0,Gn=null,bv(t);break}t=function(){_e!==2&&_e!==9||De!==e||(_e=7),zi(e)},a.then(t,t);break t;case 3:_e=7;break t;case 4:_e=5;break t;case 7:$g(a)?(_e=0,Gn=null,bv(t)):(_e=0,Gn=null,br(e,t,a,7));break;case 5:var r=null;switch(ie.tag){case 26:r=ie.memoizedState;case 5:case 27:var o=ie;if(!r||xx(r)){_e=0,Gn=null;var l=o.sibling;if(l!==null)ie=l;else{var c=o.return;c!==null?(ie=c,Xu(c)):ie=null}break e}}_e=0,Gn=null,br(e,t,a,5);break;case 6:_e=0,Gn=null,br(e,t,a,6);break;case 8:mm(),Xe=6;break t;default:throw Error(ot(462))}}Wb();break}catch(u){j_(e,u)}while(!0);return $i=Da=null,qt.H=i,qt.A=s,xe=n,ie!==null?0:(De=null,ce=0,Bu(),Xe)}function Wb(){for(;ie!==null&&!dS();)ex(ie)}function ex(e){var t=U_(e.alternate,e,rs);e.memoizedProps=e.pendingProps,t===null?Xu(e):ie=t}function bv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gv(n,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=gv(n,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:em(t);default:L_(n,t),t=ie=Ly(t,rs),t=U_(n,t,rs)}e.memoizedProps=e.pendingProps,t===null?Xu(e):ie=t}function br(e,t,n,i){$i=Da=null,em(t),Dr=null,gl=0;var s=t.return;try{if(Ib(e,s,t,n,ce)){Xe=1,_u(e,ri(n,e.current)),ie=null;return}}catch(a){if(s!==null)throw ie=s,a;Xe=1,_u(e,ri(n,e.current)),ie=null;return}t.flags&32768?(me||i===1?e=!0:qr||(ce&536870912)!==0?e=!1:(Is=e=!0,(i===2||i===9||i===3||i===6)&&(i=li.current,i!==null&&i.tag===13&&(i.flags|=16384))),nx(t,e)):Xu(t)}function Xu(e){var t=e;do{if((t.flags&32768)!==0){nx(t,Is);return}e=t.return;var n=Pb(t.alternate,t,rs);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);Xe===0&&(Xe=5)}function nx(e,t){do{var n=Bb(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Xe=6,ie=null}function Tv(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Wu();while(fn!==0);if((xe&6)!==0)throw Error(ot(327));if(t!==null){if(t===e.current)throw Error(ot(177));if(a=t.lanes|t.childLanes,a|=Gp,bS(e,n,a,r,o,l),e===De&&(ie=De=null,ce=0),Hr=t,Hs=e,Ur=n,mp=a,gp=s,K_=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Kb(ru,function(){return ox(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=qt.T,qt.T=null,s=ge.p,ge.p=2,r=xe,xe|=4;try{zb(e,t,n)}finally{xe=r,ge.p=s,qt.T=i}}fn=1,ix(),sx(),ax()}}function ix(){if(fn===1){fn=0;var e=Hs,t=Hr,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=qt.T,qt.T=null;var i=ge.p;ge.p=2;var s=xe;xe|=4;try{G_(t,e);var a=Sp,r=Ty(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&by(o.ownerDocument.documentElement,o)){if(l!==null&&Vp(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var d=o.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),g=o.textContent.length,b=Math.min(l.start,g),m=l.end===void 0?b:Math.min(l.end,g);!p.extend&&b>m&&(r=m,m=b,b=r);var h=Wg(o,b),y=Wg(o,m);if(h&&y&&(p.rangeCount!==1||p.anchorNode!==h.node||p.anchorOffset!==h.offset||p.focusNode!==y.node||p.focusOffset!==y.offset)){var _=d.createRange();_.setStart(h.node,h.offset),p.removeAllRanges(),b>m?(p.addRange(_),p.extend(y.node,y.offset)):(_.setEnd(y.node,y.offset),p.addRange(_))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var M=d[o];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Uu=!!Mp,Sp=Mp=null}finally{xe=s,ge.p=i,qt.T=n}}e.current=t,fn=2}}function sx(){if(fn===2){fn=0;var e=Hs,t=Hr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=qt.T,qt.T=null;var i=ge.p;ge.p=2;var s=xe;xe|=4;try{z_(e,t.alternate,t)}finally{xe=s,ge.p=i,qt.T=n}}fn=3}}function ax(){if(fn===4||fn===3){fn=0,pS();var e=Hs,t=Hr,n=Ur,i=K_;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?fn=5:(fn=0,Hr=Hs=null,rx(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Fs=null),Ip(n),t=t.stateNode,Xn&&typeof Xn.onCommitFiberRoot=="function")try{Xn.onCommitFiberRoot(El,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=qt.T,s=ge.p,ge.p=2,qt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{qt.T=t,ge.p=s}}(Ur&3)!==0&&Wu(),zi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===vp?ll++:(ll=0,vp=e):ll=0,Bl(0,!1)}}function rx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ll(t)))}function Wu(e){return ix(),sx(),ax(),ox(e)}function ox(){if(fn!==5)return!1;var e=Hs,t=mp;mp=0;var n=Ip(Ur),i=qt.T,s=ge.p;try{ge.p=32>n?32:n,qt.T=null,n=gp,gp=null;var a=Hs,r=Ur;if(fn=0,Hr=Hs=null,Ur=0,(xe&6)!==0)throw Error(ot(331));var o=xe;if(xe|=4,Y_(a.current),X_(a,a.current,r,n),xe=o,Bl(0,!1),Xn&&typeof Xn.onPostCommitFiberRoot=="function")try{Xn.onPostCommitFiberRoot(El,a)}catch{}return!0}finally{ge.p=s,qt.T=i,rx(e,t)}}function Ev(e,t,n){t=ri(n,t),t=up(e.stateNode,t,2),e=zs(e,t,2),e!==null&&(wl(e,2),zi(e))}function Re(e,t,n){if(e.tag===3)Ev(e,e,n);else for(;t!==null;){if(t.tag===3){Ev(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Fs===null||!Fs.has(i))){e=ri(n,e),n=T_(2),i=zs(t,n,2),i!==null&&(E_(n,i,t,e),wl(i,2),zi(i));break}}t=t.return}}function Dd(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Vb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(fm=!0,s.add(n),e=qb.bind(null,e,t,n),t.then(e,e))}function qb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,De===e&&(ce&n)===n&&(Xe===4||Xe===3&&(ce&62914560)===ce&&300>Oi()-pm?(xe&2)===0&&Vr(e,0):dm|=n,Fr===ce&&(Fr=0)),zi(e)}function lx(e,t){t===0&&(t=iy()),e=Wr(e,t),e!==null&&(wl(e,t),zi(e))}function Yb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),lx(e,n)}function Zb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(ot(314))}i!==null&&i.delete(t),lx(e,n)}function Kb(e,t){return Lp(e,t)}var Tu=null,hr=null,_p=!1,Eu=!1,Ud=!1,Sa=0;function zi(e){e!==hr&&e.next===null&&(hr===null?Tu=hr=e:hr=hr.next=e),Eu=!0,_p||(_p=!0,Qb())}function Bl(e,t){if(!Ud&&Eu){Ud=!0;do for(var n=!1,i=Tu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Wn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Av(i,a))}else a=ce,a=Nu(i,i===De?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Al(i,a)||(n=!0,Av(i,a));i=i.next}while(n);Ud=!1}}function Jb(){cx()}function cx(){Eu=_p=!1;var e=0;Sa!==0&&(iT()&&(e=Sa),Sa=0);for(var t=Oi(),n=null,i=Tu;i!==null;){var s=i.next,a=ux(i,t);a===0?(i.next=null,n===null?Tu=s:n.next=s,s===null&&(hr=n)):(n=i,(e!==0||(a&3)!==0)&&(Eu=!0)),i=s}Bl(e,!1)}function ux(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Wn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=SS(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=De,n=ce,n=Nu(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&sd(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Al(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&sd(i),Ip(n)){case 2:case 8:n=ty;break;case 32:n=ru;break;case 268435456:n=ey;break;default:n=ru}return i=hx.bind(null,e),n=Lp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&sd(i),e.callbackPriority=2,e.callbackNode=null,2}function hx(e,t){if(fn!==0&&fn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Wu(!0)&&e.callbackNode!==n)return null;var i=ce;return i=Nu(e,e===De?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Q_(e,i,t),ux(e,Oi()),e.callbackNode!=null&&e.callbackNode===n?hx.bind(null,e):null)}function Av(e,t){if(Wu())return null;Q_(e,t,!0)}function Qb(){aT(function(){(xe&6)!==0?Lp($v,Jb):cx()})}function gm(){return Sa===0&&(Sa=ny()),Sa}function wv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wc(""+e)}function Cv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function jb(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=wv((s[In]||null).action),r=i.submitter;r&&(t=(t=r[In]||null)?wv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Iu("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Sa!==0){var l=r?Cv(s,r):new FormData(s);lp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Cv(s,r):new FormData(s),lp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Fc=0;Fc<Jd.length;Fc++)Hc=Jd[Fc],Rv=Hc.toLowerCase(),Dv=Hc[0].toUpperCase()+Hc.slice(1),xi(Rv,"on"+Dv);var Hc,Rv,Dv,Fc;xi(Ay,"onAnimationEnd");xi(wy,"onAnimationIteration");xi(Cy,"onAnimationStart");xi("dblclick","onDoubleClick");xi("focusin","onFocus");xi("focusout","onBlur");xi(vb,"onTransitionRun");xi(yb,"onTransitionStart");xi(_b,"onTransitionCancel");xi(Ry,"onTransitionEnd");Nr("onMouseEnter",["mouseout","mouseover"]);Nr("onMouseLeave",["mouseout","mouseover"]);Nr("onPointerEnter",["pointerout","pointerover"]);Nr("onPointerLeave",["pointerout","pointerover"]);wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wa("onBeforeInput",["compositionend","keypress","textInput","paste"]);wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$b=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vl));function fx(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){yu(u)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(u){yu(u)}s.currentTarget=null,a=l}}}}function ne(e,t){var n=t[kd];n===void 0&&(n=t[kd]=new Set);var i=e+"__bubble";n.has(i)||(dx(t,e,2,!1),n.add(i))}function Ld(e,t,n){var i=0;t&&(i|=4),dx(n,e,i,t)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function vm(e){if(!e[Vc]){e[Vc]=!0,oy.forEach(function(n){n!=="selectionchange"&&($b.has(n)||Ld(n,!1,e),Ld(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Vc]||(t[Vc]=!0,Ld("selectionchange",!1,t))}}function dx(e,t,n,i){switch(Ex(t)){case 2:var s=AT;break;case 8:s=wT;break;default:s=Mm}n=s.bind(null,t,n,e),s=void 0,!Yd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Nd(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=pr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}my(function(){var c=a,u=Bp(n),d=[];t:{var f=Dy.get(e);if(f!==void 0){var p=Iu,g=e;switch(e){case"keypress":if(Yc(n)===0)break t;case"keydown":case"keyup":p=KS;break;case"focusin":g="focus",p=fd;break;case"focusout":g="blur",p=fd;break;case"beforeblur":case"afterblur":p=fd;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Pg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=BS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=jS;break;case Ay:case wy:case Cy:p=HS;break;case Ry:p=tb;break;case"scroll":case"scrollend":p=OS;break;case"wheel":p=nb;break;case"copy":case"cut":case"paste":p=GS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=zg;break;case"toggle":case"beforetoggle":p=sb}var b=(t&4)!==0,m=!b&&(e==="scroll"||e==="scrollend"),h=b?f!==null?f+"Capture":null:f;b=[];for(var y=c,_;y!==null;){var M=y;if(_=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||_===null||h===null||(M=hl(y,h),M!=null&&b.push(yl(y,M,_))),m)break;y=y.return}0<b.length&&(f=new p(f,g,null,n,u),d.push({event:f,listeners:b}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&n!==qd&&(g=n.relatedTarget||n.fromElement)&&(pr(g)||g[kr]))break t;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?pr(g):null,g!==null&&(m=Tl(g),b=g.tag,g!==m||b!==5&&b!==27&&b!==6)&&(g=null)):(p=null,g=c),p!==g)){if(b=Pg,M="onMouseLeave",h="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(b=zg,M="onPointerLeave",h="onPointerEnter",y="pointer"),m=p==null?f:Zo(p),_=g==null?f:Zo(g),f=new b(M,y+"leave",p,n,u),f.target=m,f.relatedTarget=_,M=null,pr(u)===c&&(b=new b(h,y+"enter",g,n,u),b.target=_,b.relatedTarget=m,M=b),m=M,p&&g)e:{for(b=p,h=g,y=0,_=b;_;_=lr(_))y++;for(_=0,M=h;M;M=lr(M))_++;for(;0<y-_;)b=lr(b),y--;for(;0<_-y;)h=lr(h),_--;for(;y--;){if(b===h||h!==null&&b===h.alternate)break e;b=lr(b),h=lr(h)}b=null}else b=null;p!==null&&Uv(d,f,p,b,!1),g!==null&&m!==null&&Uv(d,m,g,b,!0)}}t:{if(f=c?Zo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var x=Gg;else if(Vg(f))if(My)x=pb;else{x=fb;var T=hb}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Pp(c.elementType)&&(x=Gg):x=db;if(x&&(x=x(e,c))){xy(d,x,n,u);break t}T&&T(e,f,c),e==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&Wd(f,"number",f.value)}switch(T=c?Zo(c):window,e){case"focusin":(Vg(T)||T.contentEditable==="true")&&(vr=T,Zd=c,jo=null);break;case"focusout":jo=Zd=vr=null;break;case"mousedown":Kd=!0;break;case"contextmenu":case"mouseup":case"dragend":Kd=!1,qg(d,n,u);break;case"selectionchange":if(gb)break;case"keydown":case"keyup":qg(d,n,u)}var C;if(Hp)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else gr?yy(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(vy&&n.locale!=="ko"&&(gr||U!=="onCompositionStart"?U==="onCompositionEnd"&&gr&&(C=gy()):(Ns=u,zp="value"in Ns?Ns.value:Ns.textContent,gr=!0)),T=Au(c,U),0<T.length&&(U=new Bg(U,e,null,n,u),d.push({event:U,listeners:T}),C?U.data=C:(C=_y(n),C!==null&&(U.data=C)))),(C=rb?ob(e,n):lb(e,n))&&(U=Au(c,"onBeforeInput"),0<U.length&&(T=new Bg("onBeforeInput","beforeinput",null,n,u),d.push({event:T,listeners:U}),T.data=C)),jb(d,e,c,n,u)}fx(d,t)})}function yl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Au(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=hl(e,n),s!=null&&i.unshift(yl(e,s,a)),s=hl(e,t),s!=null&&i.push(yl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function lr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Uv(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=hl(n,a),c!=null&&r.unshift(yl(n,c,l))):s||(c=hl(n,a),c!=null&&r.push(yl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var tT=/\r\n?/g,eT=/\u0000|\uFFFD/g;function Lv(e){return(typeof e=="string"?e:""+e).replace(tT,`
`).replace(eT,"")}function px(e,t){return t=Lv(t),Lv(e)===t}function qu(){}function be(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ir(e,""+i);break;case"className":Dc(e,"class",i);break;case"tabIndex":Dc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Dc(e,n,i);break;case"style":py(e,i,a);break;case"data":if(t!=="object"){Dc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Wc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Wc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=qu);break;case"onScroll":i!=null&&ne("scroll",e);break;case"onScrollEnd":i!=null&&ne("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Wc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ne("beforetoggle",e),ne("toggle",e),Xc(e,"popover",i);break;case"xlinkActuate":qi(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":qi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":qi(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":qi(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":qi(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":qi(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":qi(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":qi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":qi(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Xc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=NS.get(n)||n,Xc(e,n,i))}}function xp(e,t,n,i,s,a){switch(n){case"style":py(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(ot(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(ot(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ir(e,i):(typeof i=="number"||typeof i=="bigint")&&Ir(e,""+i);break;case"onScroll":i!=null&&ne("scroll",e);break;case"onScrollEnd":i!=null&&ne("scrollend",e);break;case"onClick":i!=null&&(e.onclick=qu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ly.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[In]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Xc(e,n,i)}}}function dn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ne("error",e),ne("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":ne("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":s=u;break;case"type":r=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":a=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(ot(137,t));break;default:be(e,t,i,u,n,null)}}hy(e,a,o,l,c,r,s,!1),ou(e);return;case"select":ne("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Er(e,!!i,t,!1):n!=null&&Er(e,!!i,n,!0);return;case"textarea":ne("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(ot(91));break;default:be(e,t,r,o,n,null)}dy(e,i,s,a),ou(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:be(e,t,l,i,n,null)}return;case"dialog":ne("beforetoggle",e),ne("toggle",e),ne("cancel",e),ne("close",e);break;case"iframe":case"object":ne("load",e);break;case"video":case"audio":for(i=0;i<vl.length;i++)ne(vl[i],e);break;case"image":ne("error",e),ne("load",e);break;case"details":ne("toggle",e);break;case"embed":case"source":case"link":ne("error",e),ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(ot(137,t));default:be(e,t,c,i,n,null)}return;default:if(Pp(t)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&xp(e,t,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}function nT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,u=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||be(e,t,p,null,i,d)}}for(var f in i){var p=i[f];if(d=n[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":u=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(ot(137,t));break;default:p!==d&&be(e,t,f,p,i,d)}}Xd(e,r,o,l,c,u,a,s);return;case"select":p=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":f=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=p,f!=null?Er(e,!!n,f,!1):!!i!=!!n&&(t!=null?Er(e,!!n,t,!0):Er(e,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":f=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(ot(91));break;default:s!==a&&be(e,t,r,s,i,a)}fy(e,f,p);return;case"option":for(var g in n)if(f=n[g],n.hasOwnProperty(g)&&f!=null&&!i.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:be(e,t,g,null,i,f)}for(l in i)if(f=i[l],p=n[l],i.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case"selected":e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:be(e,t,l,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!=null&&!i.hasOwnProperty(b)&&be(e,t,b,null,i,f);for(c in i)if(f=i[c],p=n[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(ot(137,t));break;default:be(e,t,c,f,i,p)}return;default:if(Pp(t)){for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!==void 0&&!i.hasOwnProperty(m)&&xp(e,t,m,void 0,i,f);for(u in i)f=i[u],p=n[u],!i.hasOwnProperty(u)||f===p||f===void 0&&p===void 0||xp(e,t,u,f,i,p);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&be(e,t,h,null,i,f);for(d in i)f=i[d],p=n[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||be(e,t,d,f,i,p)}var Mp=null,Sp=null;function wu(e){return e.nodeType===9?e:e.ownerDocument}function Nv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function mx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function bp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Id=null;function iT(){var e=window.event;return e&&e.type==="popstate"?e===Id?!1:(Id=e,!0):(Id=null,!1)}var gx=typeof setTimeout=="function"?setTimeout:void 0,sT=typeof clearTimeout=="function"?clearTimeout:void 0,Iv=typeof Promise=="function"?Promise:void 0,aT=typeof queueMicrotask=="function"?queueMicrotask:typeof Iv<"u"?function(e){return Iv.resolve(null).then(e).catch(rT)}:gx;function rT(e){setTimeout(function(){throw e})}function Zs(e){return e==="head"}function Ov(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&cl(r.documentElement),n&2&&cl(r.body),n&4)for(n=r.head,cl(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Cl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),bl(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);bl(t)}function Tp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tp(n),Op(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function oT(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Cl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=_i(e.nextSibling),e===null)break}return null}function lT(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_i(e.nextSibling),e===null))return null;return e}function Ep(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function cT(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function _i(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Ap=null;function Pv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function vx(e,t,n){switch(t=wu(n),e){case"html":if(e=t.documentElement,!e)throw Error(ot(452));return e;case"head":if(e=t.head,!e)throw Error(ot(453));return e;case"body":if(e=t.body,!e)throw Error(ot(454));return e;default:throw Error(ot(451))}}function cl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Op(e)}var ci=new Map,Bv=new Set;function Cu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var os=ge.d;ge.d={f:uT,r:hT,D:fT,C:dT,L:pT,m:mT,X:vT,S:gT,M:yT};function uT(){var e=os.f(),t=ku();return e||t}function hT(e){var t=Xr(e);t!==null&&t.tag===5&&t.type==="form"?u_(t):os.r(e)}var Yr=typeof document>"u"?null:document;function yx(e,t,n){var i=Yr;if(i&&typeof t=="string"&&t){var s=ai(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Bv.has(s)||(Bv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),dn(t,"link",e),rn(t),i.head.appendChild(t)))}}function fT(e){os.D(e),yx("dns-prefetch",e,null)}function dT(e,t){os.C(e,t),yx("preconnect",e,t)}function pT(e,t,n){os.L(e,t,n);var i=Yr;if(i&&e&&t){var s='link[rel="preload"][as="'+ai(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ai(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ai(n.imageSizes)+'"]')):s+='[href="'+ai(e)+'"]';var a=s;switch(t){case"style":a=Gr(e);break;case"script":a=Zr(e)}ci.has(a)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ci.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(zl(a))||t==="script"&&i.querySelector(Fl(a))||(t=i.createElement("link"),dn(t,"link",e),rn(t),i.head.appendChild(t)))}}function mT(e,t){os.m(e,t);var n=Yr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ai(i)+'"][href="'+ai(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Zr(e)}if(!ci.has(a)&&(e=Ue({rel:"modulepreload",href:e},t),ci.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Fl(a)))return}i=n.createElement("link"),dn(i,"link",e),rn(i),n.head.appendChild(i)}}}function gT(e,t,n){os.S(e,t,n);var i=Yr;if(i&&e){var s=Tr(i).hoistableStyles,a=Gr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(zl(a)))o.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ci.get(a))&&ym(e,n);var l=r=i.createElement("link");rn(l),dn(l,"link",e),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,tu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function vT(e,t){os.X(e,t);var n=Yr;if(n&&e){var i=Tr(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Fl(s)),a||(e=Ue({src:e,async:!0},t),(t=ci.get(s))&&_m(e,t),a=n.createElement("script"),rn(a),dn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function yT(e,t){os.M(e,t);var n=Yr;if(n&&e){var i=Tr(n).hoistableScripts,s=Zr(e),a=i.get(s);a||(a=n.querySelector(Fl(s)),a||(e=Ue({src:e,async:!0,type:"module"},t),(t=ci.get(s))&&_m(e,t),a=n.createElement("script"),rn(a),dn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function zv(e,t,n,i){var s=(s=Ps.current)?Cu(s):null;if(!s)throw Error(ot(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Gr(n.href),n=Tr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Gr(n.href);var a=Tr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(zl(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ci.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ci.set(e,n),a||_T(s,e,n,r.state))),t&&i===null)throw Error(ot(528,""));return r}if(t&&i!==null)throw Error(ot(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Zr(n),n=Tr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(ot(444,e))}}function Gr(e){return'href="'+ai(e)+'"'}function zl(e){return'link[rel="stylesheet"]['+e+"]"}function _x(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function _T(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),dn(t,"link",n),rn(t),e.head.appendChild(t))}function Zr(e){return'[src="'+ai(e)+'"]'}function Fl(e){return"script[async]"+e}function Fv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ai(n.href)+'"]');if(i)return t.instance=i,rn(i),i;var s=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),rn(i),dn(i,"style",s),tu(i,n.precedence,e),t.instance=i;case"stylesheet":s=Gr(n.href);var a=e.querySelector(zl(s));if(a)return t.state.loading|=4,t.instance=a,rn(a),a;i=_x(n),(s=ci.get(s))&&ym(i,s),a=(e.ownerDocument||e).createElement("link"),rn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),dn(a,"link",i),t.state.loading|=4,tu(a,n.precedence,e),t.instance=a;case"script":return a=Zr(n.src),(s=e.querySelector(Fl(a)))?(t.instance=s,rn(s),s):(i=n,(s=ci.get(a))&&(i=Ue({},n),_m(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),rn(s),dn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(ot(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,tu(i,n.precedence,e));return t.instance}function tu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function ym(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function _m(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var eu=null;function Hv(e,t,n){if(eu===null){var i=new Map,s=eu=new Map;s.set(n,i)}else s=eu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Cl]||a[mn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Vv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function xT(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function xx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var _l=null;function MT(){}function ST(e,t,n){if(_l===null)throw Error(ot(475));var i=_l;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=Gr(n.href),a=e.querySelector(zl(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Ru.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,rn(a);return}a=e.ownerDocument||e,n=_x(n),(s=ci.get(s))&&ym(n,s),a=a.createElement("link"),rn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),dn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Ru.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function bT(){if(_l===null)throw Error(ot(475));var e=_l;return e.stylesheets&&e.count===0&&wp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&wp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Ru(){if(this.count--,this.count===0){if(this.stylesheets)wp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Du=null;function wp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Du=new Map,t.forEach(TT,e),Du=null,Ru.call(e))}function TT(e,t){if(!(t.state.loading&4)){var n=Du.get(e);if(n)var i=n.get(null);else{n=new Map,Du.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Ru.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var xl={$$typeof:Ji,Provider:null,Consumer:null,_currentValue:ga,_currentValue2:ga,_threadCount:0};function ET(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ad(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ad(0),this.hiddenUpdates=ad(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Mx(e,t,n,i,s,a,r,o,l,c,u,d){return e=new ET(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=kn(3,null,null,t),e.current=a,a.stateNode=e,t=Yp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Kp(a),e}function Sx(e){return e?(e=xr,e):xr}function bx(e,t,n,i,s,a){s=Sx(s),i.context===null?i.context=s:i.pendingContext=s,i=Bs(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=zs(e,i,t),n!==null&&(Yn(n,e,t),el(n,e,t))}function Gv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xm(e,t){Gv(e,t),(e=e.alternate)&&Gv(e,t)}function Tx(e){if(e.tag===13){var t=Wr(e,67108864);t!==null&&Yn(t,e,67108864),xm(e,67108864)}}var Uu=!0;function AT(e,t,n,i){var s=qt.T;qt.T=null;var a=ge.p;try{ge.p=2,Mm(e,t,n,i)}finally{ge.p=a,qt.T=s}}function wT(e,t,n,i){var s=qt.T;qt.T=null;var a=ge.p;try{ge.p=8,Mm(e,t,n,i)}finally{ge.p=a,qt.T=s}}function Mm(e,t,n,i){if(Uu){var s=Cp(i);if(s===null)Nd(e,t,i,Lu,n),kv(e,i);else if(RT(s,e,t,n,i))i.stopPropagation();else if(kv(e,i),t&4&&-1<CT.indexOf(e)){for(;s!==null;){var a=Xr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=da(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Wn(r);o.entanglements[1]|=l,r&=~l}zi(a),(xe&6)===0&&(Su=Oi()+500,Bl(0,!1))}}break;case 13:o=Wr(a,2),o!==null&&Yn(o,a,2),ku(),xm(a,2)}if(a=Cp(i),a===null&&Nd(e,t,i,Lu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Nd(e,t,i,null,n)}}function Cp(e){return e=Bp(e),Sm(e)}var Lu=null;function Sm(e){if(Lu=null,e=pr(e),e!==null){var t=Tl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Kv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Lu=e,null}function Ex(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mS()){case $v:return 2;case ty:return 8;case ru:case gS:return 32;case ey:return 268435456;default:return 32}default:return 32}}var Rp=!1,Vs=null,Gs=null,ks=null,Ml=new Map,Sl=new Map,Us=[],CT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kv(e,t){switch(e){case"focusin":case"focusout":Vs=null;break;case"dragenter":case"dragleave":Gs=null;break;case"mouseover":case"mouseout":ks=null;break;case"pointerover":case"pointerout":Ml.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(t.pointerId)}}function Xo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Xr(t),t!==null&&Tx(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function RT(e,t,n,i,s){switch(t){case"focusin":return Vs=Xo(Vs,e,t,n,i,s),!0;case"dragenter":return Gs=Xo(Gs,e,t,n,i,s),!0;case"mouseover":return ks=Xo(ks,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return Ml.set(a,Xo(Ml.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,Sl.set(a,Xo(Sl.get(a)||null,e,t,n,i,s)),!0}return!1}function Ax(e){var t=pr(e.target);if(t!==null){var n=Tl(t);if(n!==null){if(t=n.tag,t===13){if(t=Kv(n),t!==null){e.blockedOn=t,TS(e.priority,function(){if(n.tag===13){var i=qn();i=Np(i);var s=Wr(n,i);s!==null&&Yn(s,n,i),xm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Cp(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);qd=i,n.target.dispatchEvent(i),qd=null}else return t=Xr(n),t!==null&&Tx(t),e.blockedOn=n,!1;t.shift()}return!0}function Xv(e,t,n){nu(e)&&n.delete(t)}function DT(){Rp=!1,Vs!==null&&nu(Vs)&&(Vs=null),Gs!==null&&nu(Gs)&&(Gs=null),ks!==null&&nu(ks)&&(ks=null),Ml.forEach(Xv),Sl.forEach(Xv)}function Gc(e,t){e.blockedOn===t&&(e.blockedOn=null,Rp||(Rp=!0,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,DT)))}var kc=null;function Wv(e){kc!==e&&(kc=e,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,function(){kc===e&&(kc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Sm(i||n)===null)continue;break}var a=Xr(n);a!==null&&(e.splice(t,3),t-=3,lp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function bl(e){function t(l){return Gc(l,e)}Vs!==null&&Gc(Vs,e),Gs!==null&&Gc(Gs,e),ks!==null&&Gc(ks,e),Ml.forEach(t),Sl.forEach(t);for(var n=0;n<Us.length;n++){var i=Us[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Us.length&&(n=Us[0],n.blockedOn===null);)Ax(n),n.blockedOn===null&&Us.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[In]||null;if(typeof a=="function")r||Wv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[In]||null)o=r.formAction;else if(Sm(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Wv(n)}}}function bm(e){this._internalRoot=e}Yu.prototype.render=bm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(ot(409));var n=t.current,i=qn();bx(n,i,e,t,null,null)};Yu.prototype.unmount=bm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bx(e.current,2,null,e,null,null),ku(),t[kr]=null}};function Yu(e){this._internalRoot=e}Yu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ry();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Us.length&&t!==0&&t<Us[n].priority;n++);Us.splice(n,0,e),n===0&&Ax(e)}};var qv=Yv.version;if(qv!=="19.1.1")throw Error(ot(527,qv,"19.1.1"));ge.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(ot(188)):(e=Object.keys(e).join(","),Error(ot(268,e)));return e=lS(t),e=e!==null?Jv(e):null,e=e===null?null:e.stateNode,e};var UT={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:qt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Wo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Wo.isDisabled&&Wo.supportsFiber))try{El=Wo.inject(UT),Xn=Wo}catch{}var Wo;Zu.createRoot=function(e,t){if(!Zv(e))throw Error(ot(299));var n=!1,i="",s=M_,a=S_,r=b_,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=Mx(e,1,!1,null,null,n,i,s,a,r,o,null),e[kr]=t.current,vm(e),new bm(t)};Zu.hydrateRoot=function(e,t,n){if(!Zv(e))throw Error(ot(299));var i=!1,s="",a=M_,r=S_,o=b_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=Mx(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=Sx(null),n=t.current,i=qn(),i=Np(i),s=Bs(i),s.callback=null,zs(n,s,i),n=i,t.current.lanes=n,wl(t,n),zi(t),e[kr]=t.current,vm(e),new Yu(t)};Zu.version="19.1.1"});var Dx=Ms((_R,Rx)=>{"use strict";function Cx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Cx)}catch(e){console.error(e)}}Cx(),Rx.exports=wx()});var ut=K0(Sc()),OM=K0(Dx());var Qx=0,t0=1,jx=2;var e0=1,$x=2,pi=3,ps=0,Rn=1,Pn=2,vs=0,Ba=1,n0=2,i0=3,s0=4,t1=5,ia=100,e1=101,n1=102,i1=103,s1=104,a1=200,r1=201,o1=202,l1=203,ph=204,mh=205,c1=206,u1=207,h1=208,f1=209,d1=210,p1=211,m1=212,g1=213,v1=214,Bh=0,zh=1,Fh=2,za=3,Hh=4,Vh=5,Gh=6,kh=7,Xh=0,y1=1,_1=2,ys=0,x1=1,M1=2,S1=3,b1=4,T1=5,E1=6,A1=7;var a0=300,ka=301,Xa=302,Wh=303,qh=304,hc=306,gh=1e3,na=1001,vh=1002,fi=1003,w1=1004;var fc=1005;var Ei=1006,Yh=1007;var la=1008;var wi=1009,r0=1010,o0=1011,yo=1012,Zh=1013,ca=1014,Vi=1015,_o=1016,Kh=1017,Jh=1018,xo=1020,l0=35902,c0=35899,u0=1021,h0=1022,mi=1023,co=1026,Mo=1027,f0=1028,Qh=1029,d0=1030,jh=1031;var $h=1033,dc=33776,pc=33777,mc=33778,gc=33779,tf=35840,ef=35841,nf=35842,sf=35843,af=36196,rf=37492,of=37496,lf=37808,cf=37809,uf=37810,hf=37811,ff=37812,df=37813,pf=37814,mf=37815,gf=37816,vf=37817,yf=37818,_f=37819,xf=37820,Mf=37821,Sf=36492,bf=36494,Tf=36495,Ef=36283,Af=36284,wf=36285,Cf=36286;var ql=2300,yh=2301,dh=2302,qm=2400,Ym=2401,Zm=2402;var C1=3200,R1=3201;var p0=0,D1=1,_s="",wn="srgb",Fa="srgb-linear",Yl="linear",Me="srgb";var Oa=7680;var Km=519,U1=512,L1=513,N1=514,m0=515,I1=516,O1=517,P1=518,B1=519,Jm=35044,g0=35048;var v0="300 es",Ti=2e3,Zl=2001;var ms=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ux=1234567,Xl=Math.PI/180,uo=180/Math.PI;function So(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function y0(e,t){return(e%t+t)%t}function LT(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function NT(e,t,n){return e!==t?(n-e)/(t-e):0}function Wl(e,t,n){return(1-n)*e+n*t}function IT(e,t,n,i){return Wl(e,t,1-Math.exp(-n*i))}function OT(e,t=1){return t-Math.abs(y0(e,t*2)-t)}function PT(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function BT(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function zT(e,t){return e+Math.floor(Math.random()*(t-e+1))}function FT(e,t){return e+Math.random()*(t-e)}function HT(e){return e*(.5-Math.random())}function VT(e){e!==void 0&&(Ux=e);let t=Ux+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function GT(e){return e*Xl}function kT(e){return e*uo}function XT(e){return(e&e-1)===0&&e!==0}function WT(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function qT(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function YT(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),u=r((t+i)/2),d=a((t-i)/2),f=r((t-i)/2),p=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":e.set(o*u,l*d,l*f,o*c);break;case"YZY":e.set(l*f,o*u,l*d,o*c);break;case"ZXZ":e.set(l*d,l*f,o*u,o*c);break;case"XZX":e.set(o*u,l*g,l*p,o*c);break;case"YXY":e.set(l*p,o*u,l*g,o*c);break;case"ZYZ":e.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function An(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var _0={DEG2RAD:Xl,RAD2DEG:uo,generateUUID:So,clamp:re,euclideanModulo:y0,mapLinear:LT,inverseLerp:NT,lerp:Wl,damp:IT,pingpong:OT,smoothstep:PT,smootherstep:BT,randInt:zT,randFloat:FT,randFloatSpread:HT,seededRandom:VT,degToRad:GT,radToDeg:kT,isPowerOfTwo:XT,ceilPowerOfTwo:WT,floorPowerOfTwo:qT,setQuaternionFromProperEuler:YT,normalize:An,denormalize:oo},ue=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=a[r+0],p=a[r+1],g=a[r+2],b=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=u,t[n+3]=d;return}if(o===1){t[n+0]=f,t[n+1]=p,t[n+2]=g,t[n+3]=b;return}if(d!==b||l!==f||c!==p||u!==g){let m=1-o,h=l*f+c*p+u*g+d*b,y=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let x=Math.sqrt(_),T=Math.atan2(x,h*y);m=Math.sin(m*T)/x,o=Math.sin(o*T)/x}let M=o*y;if(l=l*m+f*M,c=c*m+p*M,u=u*m+g*M,d=d*m+b*M,m===1-o){let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[n]=l,t[n+1]=c,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=a[r],f=a[r+1],p=a[r+2],g=a[r+3];return t[n]=o*g+u*d+l*p-c*f,t[n+1]=l*g+u*f+c*d-o*p,t[n+2]=c*g+u*p+o*f-l*d,t[n+3]=u*g-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(a/2),f=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-n)*u)/c,f=Math.sin(n*u)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Lx.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Lx.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),u=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*u,this.y=i+l*u+o*c-a*d,this.z=s+l*d+a*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tm.copy(this).projectOnVector(t),this.sub(Tm)}reflect(t){return this.sub(Tm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tm=new Z,Lx=new gs,Kt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],b=s[0],m=s[3],h=s[6],y=s[1],_=s[4],M=s[7],x=s[2],T=s[5],C=s[8];return a[0]=r*b+o*y+l*x,a[3]=r*m+o*_+l*T,a[6]=r*h+o*M+l*C,a[1]=c*b+u*y+d*x,a[4]=c*m+u*_+d*T,a[7]=c*h+u*M+d*C,a[2]=f*b+p*y+g*x,a[5]=f*m+p*_+g*T,a[8]=f*h+p*M+g*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return n*r*u-n*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*r-o*c,f=o*l-u*a,p=c*a-r*l,g=n*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*c-u*i)*b,t[2]=(o*i-s*r)*b,t[3]=f*b,t[4]=(u*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=p*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Em.makeScale(t,n)),this}rotate(t){return this.premultiply(Em.makeRotation(-t)),this}translate(t,n){return this.premultiply(Em.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Em=new Kt;function x0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Kl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function z1(){let e=Kl("canvas");return e.style.display="block",e}var Nx={};function ho(e){e in Nx||(Nx[e]=!0,console.warn(e))}function F1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Ix=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ox=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZT(){let e={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Me&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Yl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Fa]:{primaries:t,whitePoint:i,transfer:Yl,toXYZ:Ix,fromXYZ:Ox,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Ix,fromXYZ:Ox,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),e}var he=ZT();function ds(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function lo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Kr,_h=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kr===void 0&&(Kr=Kl("canvas")),Kr.width=t.width,Kr.height=t.height;let s=Kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Kr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Kl("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ds(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ds(n[i]/255)*255):n[i]=ds(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},KT=0,fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Am(s[r].image)):a.push(Am(s[r]))}else a=Am(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Am(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?_h.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var JT=0,wm=new Z,Qn=class e extends ms{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=na,s=na,a=Ei,r=la,o=mi,l=wi,c=e.DEFAULT_ANISOTROPY,u=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:JT++}),this.uuid=So(),this.name="",this.source=new fo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wm).x}get height(){return this.source.getSize(wm).y}get depth(){return this.source.getSize(wm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==a0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=a0;Qn.DEFAULT_ANISOTROPY=1;var Ge=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],b=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,M=(p+1)/2,x=(h+1)/2,T=(u+f)/4,C=(d+b)/4,U=(g+m)/4;return _>M&&_>x?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=T/i,a=C/i):M>x?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=T/s,a=U/s):x<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(x),i=C/a,s=U/a),this.set(i,s,a,n),this}let y=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-b)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xh=class extends ms{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ge(0,0,t,n),this.scissorTest=!1,this.viewport=new Ge(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Qn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends xh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Jl=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mh=class extends Qn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=fi,this.minFilter=fi,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sa=class{constructor(t=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(a,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ku.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ku.copy(i.boundingBox)),Ku.applyMatrix4(t.matrixWorld),this.union(Ku)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hl),Ju.subVectors(this.max,Hl),Jr.subVectors(t.a,Hl),Qr.subVectors(t.b,Hl),jr.subVectors(t.c,Hl),Ks.subVectors(Qr,Jr),Js.subVectors(jr,Qr),Ua.subVectors(Jr,jr);let n=[0,-Ks.z,Ks.y,0,-Js.z,Js.y,0,-Ua.z,Ua.y,Ks.z,0,-Ks.x,Js.z,0,-Js.x,Ua.z,0,-Ua.x,-Ks.y,Ks.x,0,-Js.y,Js.x,0,-Ua.y,Ua.x,0];return!Cm(n,Jr,Qr,jr,Ju)||(n=[1,0,0,0,1,0,0,0,1],!Cm(n,Jr,Qr,jr,Ju))?!1:(Qu.crossVectors(Ks,Js),n=[Qu.x,Qu.y,Qu.z],Cm(n,Jr,Qr,jr,Ju))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Mi=new Z,Ku=new sa,Jr=new Z,Qr=new Z,jr=new Z,Ks=new Z,Js=new Z,Ua=new Z,Hl=new Z,Ju=new Z,Qu=new Z,La=new Z;function Cm(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){La.fromArray(e,a);let o=s.x*Math.abs(La.x)+s.y*Math.abs(La.y)+s.z*Math.abs(La.z),l=t.dot(La),c=n.dot(La),u=i.dot(La);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var QT=new sa,Vl=new Z,Rm=new Z,po=class{constructor(t=new Z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):QT.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vl.subVectors(t,this.center);let n=Vl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Vl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vl.copy(t.center).add(Rm)),this.expandByPoint(Vl.copy(t.center).sub(Rm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cs=new Z,Dm=new Z,ju=new Z,Qs=new Z,Um=new Z,$u=new Z,Lm=new Z,Sh=class{constructor(t=new Z,n=new Z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=cs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,n),cs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Dm.copy(t).add(n).multiplyScalar(.5),ju.copy(n).sub(t).normalize(),Qs.copy(this.origin).sub(Dm);let a=t.distanceTo(n)*.5,r=-this.direction.dot(ju),o=Qs.dot(this.direction),l=-Qs.dot(ju),c=Qs.lengthSq(),u=Math.abs(1-r*r),d,f,p,g;if(u>0)if(d=r*l-o,f=r*o-l,g=a*u,d>=0)if(f>=-g)if(f<=g){let b=1/u;d*=b,f*=b,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Dm).addScaledVector(ju,f),p}intersectSphere(t,n){cs.subVectors(t.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(a=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(a=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,n,i,s,a){Um.subVectors(n,t),$u.subVectors(i,t),Lm.crossVectors(Um,$u);let r=this.direction.dot(Lm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Qs.subVectors(this.origin,t);let l=o*this.direction.dot($u.crossVectors(Qs,$u));if(l<0)return null;let c=o*this.direction.dot(Um.cross(Qs));if(c<0||l+c>r)return null;let u=-o*Qs.dot(Lm);return u<0?null:this.at(u/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class e{constructor(t,n,i,s,a,r,o,l,c,u,d,f,p,g,b,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,u,d,f,p,g,b,m)}set(t,n,i,s,a,r,o,l,c,u,d,f,p,g,b,m){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=b,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/$r.setFromMatrixColumn(t,0).length(),a=1/$r.setFromMatrixColumn(t,1).length(),r=1/$r.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=r*u,p=r*d,g=o*u,b=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=f-b*c,n[9]=-o*l,n[2]=b-f*c,n[6]=g+p*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*u,p=l*d,g=c*u,b=c*d;n[0]=f+b*o,n[4]=g*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*u,n[9]=-o,n[2]=p*o-g,n[6]=b+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*u,p=l*d,g=c*u,b=c*d;n[0]=f-b*o,n[4]=-r*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=r*u,n[9]=b-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*u,p=r*d,g=o*u,b=o*d;n[0]=l*u,n[4]=g*c-p,n[8]=f*c+b,n[1]=l*d,n[5]=b*c+f,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,g=o*l,b=o*c;n[0]=l*u,n[4]=b-f*d,n[8]=g*d+p,n[1]=d,n[5]=r*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*d+g,n[10]=f-b*d}else if(t.order==="XZY"){let f=r*l,p=r*c,g=o*l,b=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=f*d+b,n[5]=r*u,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*u,n[10]=b*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jT,t,$T)}lookAt(t,n,i){let s=this.elements;return Kn.subVectors(t,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),js.crossVectors(i,Kn),js.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),js.crossVectors(i,Kn)),js.normalize(),th.crossVectors(Kn,js),s[0]=js.x,s[4]=th.x,s[8]=Kn.x,s[1]=js.y,s[5]=th.y,s[9]=Kn.y,s[2]=js.z,s[6]=th.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],b=i[6],m=i[10],h=i[14],y=i[3],_=i[7],M=i[11],x=i[15],T=s[0],C=s[4],U=s[8],A=s[12],S=s[1],R=s[5],P=s[9],H=s[13],z=s[2],Y=s[6],Q=s[10],at=s[14],W=s[3],Mt=s[7],Tt=s[11],gt=s[15];return a[0]=r*T+o*S+l*z+c*W,a[4]=r*C+o*R+l*Y+c*Mt,a[8]=r*U+o*P+l*Q+c*Tt,a[12]=r*A+o*H+l*at+c*gt,a[1]=u*T+d*S+f*z+p*W,a[5]=u*C+d*R+f*Y+p*Mt,a[9]=u*U+d*P+f*Q+p*Tt,a[13]=u*A+d*H+f*at+p*gt,a[2]=g*T+b*S+m*z+h*W,a[6]=g*C+b*R+m*Y+h*Mt,a[10]=g*U+b*P+m*Q+h*Tt,a[14]=g*A+b*H+m*at+h*gt,a[3]=y*T+_*S+M*z+x*W,a[7]=y*C+_*R+M*Y+x*Mt,a[11]=y*U+_*P+M*Q+x*Tt,a[15]=y*A+_*H+M*at+x*gt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],p=t[14],g=t[3],b=t[7],m=t[11],h=t[15];return g*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*p-i*l*p)+b*(+n*l*p-n*c*f+a*r*f-s*r*p+s*c*u-a*l*u)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*u-i*c*u)+h*(-s*o*u-n*l*d+n*o*f+s*r*d-i*r*f+i*l*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],p=t[11],g=t[12],b=t[13],m=t[14],h=t[15],y=d*m*c-b*f*c+b*l*p-o*m*p-d*l*h+o*f*h,_=g*f*c-u*m*c-g*l*p+r*m*p+u*l*h-r*f*h,M=u*b*c-g*d*c+g*o*p-r*b*p-u*o*h+r*d*h,x=g*d*l-u*b*l-g*o*f+r*b*f+u*o*m-r*d*m,T=n*y+i*_+s*M+a*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=y*C,t[1]=(b*f*a-d*m*a-b*s*p+i*m*p+d*s*h-i*f*h)*C,t[2]=(o*m*a-b*l*a+b*s*c-i*m*c-o*s*h+i*l*h)*C,t[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=_*C,t[5]=(u*m*a-g*f*a+g*s*p-n*m*p-u*s*h+n*f*h)*C,t[6]=(g*l*a-r*m*a-g*s*c+n*m*c+r*s*h-n*l*h)*C,t[7]=(r*f*a-u*l*a+u*s*c-n*f*c-r*s*p+n*l*p)*C,t[8]=M*C,t[9]=(g*d*a-u*b*a-g*i*p+n*b*p+u*i*h-n*d*h)*C,t[10]=(r*b*a-g*o*a+g*i*c-n*b*c-r*i*h+n*o*h)*C,t[11]=(u*o*a-r*d*a-u*i*c+n*d*c+r*i*p-n*o*p)*C,t[12]=x*C,t[13]=(u*b*s-g*d*s+g*i*f-n*b*f-u*i*m+n*d*m)*C,t[14]=(g*o*s-r*b*s-g*i*l+n*b*l+r*i*m-n*o*m)*C,t[15]=(r*d*s-u*o*s+u*i*l-n*d*l-r*i*f+n*o*f)*C,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,u=r+r,d=o+o,f=a*c,p=a*u,g=a*d,b=r*u,m=r*d,h=o*d,y=l*c,_=l*u,M=l*d,x=i.x,T=i.y,C=i.z;return s[0]=(1-(b+h))*x,s[1]=(p+M)*x,s[2]=(g-_)*x,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+h))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+_)*C,s[9]=(m-y)*C,s[10]=(1-(f+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=$r.set(s[0],s[1],s[2]).length(),r=$r.set(s[4],s[5],s[6]).length(),o=$r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Si.copy(this);let c=1/a,u=1/r,d=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,n.setFromRotationMatrix(Si),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Ti,l=!1){let c=this.elements,u=2*a/(n-t),d=2*a/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s),g,b;if(l)g=a/(r-a),b=r*a/(r-a);else if(o===Ti)g=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Zl)g=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ti,l=!1){let c=this.elements,u=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s),g,b;if(l)g=1/(r-a),b=r/(r-a);else if(o===Ti)g=-2/(r-a),b=-(r+a)/(r-a);else if(o===Zl)g=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},$r=new Z,Si=new Ye,jT=new Z(0,0,0),$T=new Z(1,1,1),js=new Z,th=new Z,Kn=new Z,Px=new Ye,Bx=new gs,Ai=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Px.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Px,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Bx.setFromEuler(this),this.setFromQuaternion(Bx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Ql=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tE=0,zx=new Z,to=new gs,us=new Ye,eh=new Z,Gl=new Z,eE=new Z,nE=new gs,Fx=new Z(1,0,0),Hx=new Z(0,1,0),Vx=new Z(0,0,1),Gx={type:"added"},iE={type:"removed"},eo={type:"childadded",child:null},Nm={type:"childremoved",child:null},Cn=class e extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new Ai,i=new gs,s=new Z(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Kt}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,n){return to.setFromAxisAngle(t,n),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Fx,t)}rotateY(t){return this.rotateOnAxis(Hx,t)}rotateZ(t){return this.rotateOnAxis(Vx,t)}translateOnAxis(t,n){return zx.copy(t).applyQuaternion(this.quaternion),this.position.add(zx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Fx,t)}translateY(t){return this.translateOnAxis(Hx,t)}translateZ(t){return this.translateOnAxis(Vx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?eh.copy(t):eh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Gl,eh,this.up):us.lookAt(eh,Gl,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),to.setFromRotationMatrix(us),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gx),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(iE),Nm.child=t,this.dispatchEvent(Nm),Nm.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gx),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,t,eE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,nE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new Z(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new Z,hs=new Z,Im=new Z,fs=new Z,no=new Z,io=new Z,kx=new Z,Om=new Z,Pm=new Z,Bm=new Z,zm=new Ge,Fm=new Ge,Hm=new Ge,ea=class e{constructor(t=new Z,n=new Z,i=new Z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),bi.subVectors(t,n),s.cross(bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){bi.subVectors(s,n),hs.subVectors(i,n),Im.subVectors(t,n);let r=bi.dot(bi),o=bi.dot(hs),l=bi.dot(Im),c=hs.dot(hs),u=hs.dot(Im),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*u)*f,g=(r*u-o*l)*f;return a.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fs.x),l.addScaledVector(r,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return zm.setScalar(0),Fm.setScalar(0),Hm.setScalar(0),zm.fromBufferAttribute(t,n),Fm.fromBufferAttribute(t,i),Hm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(zm,a.x),r.addScaledVector(Fm,a.y),r.addScaledVector(Hm,a.z),r}static isFrontFacing(t,n,i,s){return bi.subVectors(i,n),hs.subVectors(t,n),bi.cross(hs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),bi.cross(hs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;no.subVectors(s,i),io.subVectors(a,i),Om.subVectors(t,i);let l=no.dot(Om),c=io.dot(Om);if(l<=0&&c<=0)return n.copy(i);Pm.subVectors(t,s);let u=no.dot(Pm),d=io.dot(Pm);if(u>=0&&d<=u)return n.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),n.copy(i).addScaledVector(no,r);Bm.subVectors(t,a);let p=no.dot(Bm),g=io.dot(Bm);if(g>=0&&p<=g)return n.copy(a);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(io,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return kx.subVectors(a,s),o=(d-u)/(d-u+(p-g)),n.copy(s).addScaledVector(kx,o);let h=1/(m+b+f);return r=b*h,o=f*h,n.copy(i).addScaledVector(no,r).addScaledVector(io,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},H1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},nh={h:0,s:0,l:0};function Vm(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=y0(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Vm(r,a,t+1/3),this.g=Vm(r,a,t),this.b=Vm(r,a,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,n=wn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=wn){let i=H1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return he.workingToColorSpace(yn.copy(this),t),Math.round(re(yn.r*255,0,255))*65536+Math.round(re(yn.g*255,0,255))*256+Math.round(re(yn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(yn.copy(this),n);let i=yn.r,s=yn.g,a=yn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=u<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(yn.copy(this),n),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=wn){he.workingToColorSpace(yn.copy(this),t);let n=yn.r,i=yn.g,s=yn.b;return t!==wn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL($s),this.setHSL($s.h+t,$s.s+n,$s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL($s),t.getHSL(nh);let i=Wl($s.h,nh.h,n),s=Wl($s.s,nh.s,n),a=Wl($s.l,nh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ee;ee.NAMES=H1;var sE=0,aa=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=So(),this.name="",this.type="Material",this.blending=Ba,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ba&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ph&&(i.blendSrc=this.blendSrc),this.blendDst!==mh&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==za&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},jl=class extends aa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Je=new Z,ih=new ue,aE=0,xn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:aE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Jm,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ih.fromBufferAttribute(this,n),ih.applyMatrix3(t),this.setXY(n,ih.x,ih.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix3(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix4(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyNormalMatrix(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.transformDirection(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=oo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=An(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=oo(n,this.array)),n}setX(t,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=oo(n,this.array)),n}setY(t,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=oo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=oo(n,this.array)),n}setW(t,n){return this.normalized&&(n=An(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=An(n,this.array),i=An(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=An(n,this.array),i=An(i,this.array),s=An(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=An(n,this.array),i=An(i,this.array),s=An(s,this.array),a=An(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jm&&(t.usage=this.usage),t}};var $l=class extends xn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var tc=class extends xn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var hi=class extends xn{constructor(t,n,i){super(new Float32Array(t),n,i)}},rE=0,ui=new Ye,Gm=new Cn,so=new Z,Jn=new sa,kl=new sa,cn=new Z,di=class e extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x0(t)?tc:$l)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,n,i){return ui.makeTranslation(t,n,i),this.applyMatrix4(ui),this}scale(t,n,i){return ui.makeScale(t,n,i),this.applyMatrix4(ui),this}lookAt(t){return Gm.lookAt(t),Gm.updateMatrix(),this.applyMatrix4(Gm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Jn.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];kl.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Jn.min,kl.min),Jn.expandByPoint(cn),cn.addVectors(Jn.max,kl.max),Jn.expandByPoint(cn)):(Jn.expandByPoint(kl.min),Jn.expandByPoint(kl.max))}Jn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)cn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(cn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)cn.fromBufferAttribute(o,c),l&&(so.fromBufferAttribute(t,c),cn.add(so)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new Z,l[U]=new Z;let c=new Z,u=new Z,d=new Z,f=new ue,p=new ue,g=new ue,b=new Z,m=new Z;function h(U,A,S){c.fromBufferAttribute(i,U),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,A),g.fromBufferAttribute(a,S),u.sub(c),d.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[U].add(b),o[A].add(b),o[S].add(b),l[U].add(m),l[A].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,A=y.length;U<A;++U){let S=y[U],R=S.start,P=S.count;for(let H=R,z=R+P;H<z;H+=3)h(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new Z,M=new Z,x=new Z,T=new Z;function C(U){x.fromBufferAttribute(s,U),T.copy(x);let A=o[U];_.copy(A),_.sub(x.multiplyScalar(x.dot(A))).normalize(),M.crossVectors(T,A);let R=M.dot(l[U])<0?-1:1;r.setXYZW(U,_.x,_.y,_.z,R)}for(let U=0,A=y.length;U<A;++U){let S=y[U],R=S.start,P=S.count;for(let H=R,z=R+P;H<z;H+=3)C(t.getX(H+0)),C(t.getX(H+1)),C(t.getX(H+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new Z,a=new Z,r=new Z,o=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,m),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)cn.fromBufferAttribute(t,n),cn.normalize(),t.setXYZ(n,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new xn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=t(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(n))}let a=t.morphAttributes;for(let c in a){let u=[],d=a[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xx=new Ye,Na=new Sh,sh=new po,Wx=new Z,ah=new Z,rh=new Z,oh=new Z,km=new Z,lh=new Z,qx=new Z,ch=new Z,Mn=class extends Cn{constructor(t=new di,n=new jl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){lh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],d=a[l];u!==0&&(km.fromBufferAttribute(d,t),r?lh.addScaledVector(km,u):lh.addScaledVector(km.sub(n),u))}n.add(lh)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sh.copy(i.boundingSphere),sh.applyMatrix4(a),Na.copy(t.ray).recast(t.near),!(sh.containsPoint(Na.origin)===!1&&(Na.intersectSphere(sh,Wx)===null||Na.origin.distanceToSquared(Wx)>(t.far-t.near)**2))&&(Xx.copy(a).invert(),Na.copy(t.ray).applyMatrix4(Xx),!(i.boundingBox!==null&&Na.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Na)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,b=f.length;g<b;g++){let m=f[g],h=r[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,x=_;M<x;M+=3){let T=o.getX(M),C=o.getX(M+1),U=o.getX(M+2);s=uh(this,h,t,i,c,u,d,T,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,h=b;m<h;m+=3){let y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=uh(this,r,t,i,c,u,d,y,_,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,b=f.length;g<b;g++){let m=f[g],h=r[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,x=_;M<x;M+=3){let T=M,C=M+1,U=M+2;s=uh(this,h,t,i,c,u,d,T,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,h=b;m<h;m+=3){let y=m,_=m+1,M=m+2;s=uh(this,r,t,i,c,u,d,y,_,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function oE(e,t,n,i,s,a,r,o){let l;if(t.side===Rn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ps,o),l===null)return null;ch.copy(o),ch.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ch);return c<n.near||c>n.far?null:{distance:c,point:ch.clone(),object:e}}function uh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,ah),e.getVertexPosition(l,rh),e.getVertexPosition(c,oh);let u=oE(e,t,n,i,ah,rh,oh,qx);if(u){let d=new Z;ea.getBarycoord(qx,ah,rh,oh,d),s&&(u.uv=ea.getInterpolatedAttribute(s,o,l,c,d,new ue)),a&&(u.uv1=ea.getInterpolatedAttribute(a,o,l,c,d,new ue)),r&&(u.normal=ea.getInterpolatedAttribute(r,o,l,c,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Z,materialIndex:0};ea.getNormal(ah,rh,oh,f.normal),u.face=f,u.barycoord=d}return u}var mo=class e extends di{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hi(c,3)),this.setAttribute("normal",new hi(u,3)),this.setAttribute("uv",new hi(d,2));function g(b,m,h,y,_,M,x,T,C,U,A){let S=M/C,R=x/U,P=M/2,H=x/2,z=T/2,Y=C+1,Q=U+1,at=0,W=0,Mt=new Z;for(let Tt=0;Tt<Q;Tt++){let gt=Tt*R-H;for(let Xt=0;Xt<Y;Xt++){let Ft=Xt*S-P;Mt[b]=Ft*y,Mt[m]=gt*_,Mt[h]=z,c.push(Mt.x,Mt.y,Mt.z),Mt[b]=0,Mt[m]=0,Mt[h]=T>0?1:-1,u.push(Mt.x,Mt.y,Mt.z),d.push(Xt/C),d.push(1-Tt/U),at+=1}}for(let Tt=0;Tt<U;Tt++)for(let gt=0;gt<C;gt++){let Xt=f+gt+Y*Tt,Ft=f+gt+Y*(Tt+1),jt=f+(gt+1)+Y*(Tt+1),Yt=f+(gt+1)+Y*Tt;l.push(Xt,Ft,Yt),l.push(Ft,jt,Yt),W+=6}o.addGroup(p,W,A),p+=W,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Wa(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Sn(e){let t={};for(let n=0;n<e.length;n++){let i=Wa(e[n]);for(let s in i)t[s]=i[s]}return t}function lE(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function M0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var V1={clone:Wa,merge:Sn},cE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends aa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cE,this.fragmentShader=uE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wa(t.uniforms),this.uniformsGroups=lE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},ec=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ta=new Z,Yx=new ue,Zx=new ue,_n=class extends ec{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ta.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ta.x,ta.y).multiplyScalar(-t/ta.z),ta.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ta.x,ta.y).multiplyScalar(-t/ta.z)}getViewSize(t,n){return this.getViewBounds(t,Yx,Zx),n.subVectors(Zx,Yx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Xl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ao=-90,ro=1,bh=class extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ao,ro,t,n);s.layers=this.layers,this.add(s);let a=new _n(ao,ro,t,n);a.layers=this.layers,this.add(a);let r=new _n(ao,ro,t,n);r.layers=this.layers,this.add(r);let o=new _n(ao,ro,t,n);o.layers=this.layers,this.add(o);let l=new _n(ao,ro,t,n);l.layers=this.layers,this.add(l);let c=new _n(ao,ro,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(n,u),t.setRenderTarget(d,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},nc=class extends Qn{constructor(t=[],n=ka,i,s,a,r,o,l,c,u){super(t,n,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends Hi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new nc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mo(5,5,5),a=new jn({name:"CubemapFromEquirect",uniforms:Wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:vs});a.uniforms.tEquirect.value=n;let r=new Mn(s,a),o=n.minFilter;return n.minFilter===la&&(n.minFilter=Ei),new bh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Pa=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hE={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let m=n.getJointPose(b,i),h=this._getHandJoint(c,b);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hE)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Pa;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ha=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Xm=new Z,fE=new Z,dE=new Kt,Fi=class{constructor(t=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Xm.subVectors(i,n).cross(fE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Xm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||dE.getNormalMatrix(t),s=this.coplanarPoint(Xm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ia=new po,pE=new ue(.5,.5),hh=new Z,vo=class{constructor(t=new Fi,n=new Fi,i=new Fi,s=new Fi,a=new Fi,r=new Fi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ti,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],p=a[7],g=a[8],b=a[9],m=a[10],h=a[11],y=a[12],_=a[13],M=a[14],x=a[15];if(s[0].setComponents(c-r,p-u,h-g,x-y).normalize(),s[1].setComponents(c+r,p+u,h+g,x+y).normalize(),s[2].setComponents(c+o,p+d,h+b,x+_).normalize(),s[3].setComponents(c-o,p-d,h-b,x-_).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,h-m,x-M).normalize();else if(s[4].setComponents(c-l,p-f,h-m,x-M).normalize(),n===Ti)s[5].setComponents(c+l,p+f,h+m,x+M).normalize();else if(n===Zl)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ia.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ia)}intersectsSprite(t){Ia.center.set(0,0,0);let n=pE.distanceTo(t.center);return Ia.radius=.7071067811865476+n,Ia.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ia)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(hh.x=s.normal.x>0?t.max.x:t.min.x,hh.y=s.normal.y>0?t.max.y:t.min.y,hh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ic=class extends Qn{constructor(t,n,i=ca,s,a,r,o=fi,l=fi,c,u=co,d=1){if(u!==co&&u!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},sc=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ac=class e extends di{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=n/l,p=[],g=[],b=[],m=[];for(let h=0;h<u;h++){let y=h*f-r;for(let _=0;_<c;_++){let M=_*d-a;g.push(M,-y,0),b.push(0,0,1),m.push(_/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){let _=y+c*h,M=y+c*(h+1),x=y+1+c*(h+1),T=y+1+c*h;p.push(_,M,T),p.push(M,x,T)}this.setIndex(p),this.setAttribute("position",new hi(g,3)),this.setAttribute("normal",new hi(b,3)),this.setAttribute("uv",new hi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var rc=class extends aa{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=p0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eh=class extends aa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ah=class extends aa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function mE(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Va=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Va{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qm,endingEnd:qm}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ym:a=t,o=2*n-i;break;case Zm:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ym:r=t,l=2*i-n;break;case Zm:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),b=g*g,m=b*g,h=-f*m+2*f*b-f*g,y=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*b+.5*g,M=p*m-p*b;for(let x=0;x!==o;++x)a[x]=h*r[u+x]+y*r[c+x]+_*r[l+x]+M*r[d+x];return a}},Ch=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-n)/(s-n),d=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*u;return a}},Rh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fh(n,this.TimeBufferType),this.values=fh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:fh(t.times,Array),values:fh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case ql:n=this.InterpolantFactoryMethodDiscrete;break;case yh:n=this.InterpolantFactoryMethodLinear;break;case dh:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ql;case this.InterpolantFactoryMethodLinear:return yh;case this.InterpolantFactoryMethodSmooth:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&mE(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let b=n[d+g];if(b!==n[f+g]||b!==n[p+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,f=r*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=yh;var ra=class extends $n{constructor(t,n,i){super(t,n,i)}};ra.prototype.ValueTypeName="bool";ra.prototype.ValueBufferType=Array;ra.prototype.DefaultInterpolation=ql;ra.prototype.InterpolantFactoryMethodLinear=void 0;ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Dh.prototype.ValueTypeName="color";var Uh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Uh.prototype.ValueTypeName="number";var Lh=class extends Va{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let u=c+o;c!==u;c+=4)gs.slerpFlat(a,0,r,c-o,r,c,l);return a}},oc=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Lh(this.times,this.values,this.getValueSize(),t)}};oc.prototype.ValueTypeName="quaternion";oc.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends $n{constructor(t,n,i){super(t,n,i)}};oa.prototype.ValueTypeName="string";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=ql;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends $n{constructor(t,n,i,s){super(t,n,i,s)}};Nh.prototype.ValueTypeName="vector";var Ih=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},G1=new Ih,Oh=class{constructor(t){this.manager=t!==void 0?t:G1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";var lc=class extends Cn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var Wm=new Ye,Kx=new Z,Jx=new Z,Qm=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Kx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Kx),Jx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Jx),n.updateMatrixWorld(),Wm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wm,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ga=class extends ec{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},jm=class extends Qm{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cc=class extends lc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new jm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uc=class extends lc{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ph=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var S0="\\[\\]\\.:\\/",gE=new RegExp("["+S0+"]","g"),b0="[^"+S0+"]",vE="[^"+S0.replace("\\.","")+"]",yE=/((?:WC+[\/:])*)/.source.replace("WC",b0),_E=/(WCOD+)?/.source.replace("WCOD",vE),xE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",b0),ME=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",b0),SE=new RegExp("^"+yE+_E+xE+ME+"$"),bE=["material","materials","bones","map"],$m=class{constructor(t,n,i){let s=i||Le.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Le=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gE,"")}static parseTrackName(t){let n=SE.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);bE.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=$m;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xR=new Float32Array(1);function T0(e,t,n,i){let s=TE(i);switch(n){case u0:return e*t;case f0:return e*t/s.components*s.byteLength;case Qh:return e*t/s.components*s.byteLength;case d0:return e*t*2/s.components*s.byteLength;case jh:return e*t*2/s.components*s.byteLength;case h0:return e*t*3/s.components*s.byteLength;case mi:return e*t*4/s.components*s.byteLength;case $h:return e*t*4/s.components*s.byteLength;case dc:case pc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mc:case gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ef:case sf:return Math.max(e,16)*Math.max(t,8)/4;case tf:case nf:return Math.max(e,8)*Math.max(t,8)/2;case af:case rf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case of:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case uf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ff:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case df:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case mf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _f:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Mf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sf:case bf:case Tf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ef:case Af:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wf:case Cf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function TE(e){switch(e){case wi:case r0:return{byteLength:1,components:1};case yo:case o0:case _o:return{byteLength:2,components:1};case Kh:case Jh:return{byteLength:2,components:4};case ca:case Zh:case Vi:return{byteLength:4,components:1};case l0:case c0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function fM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function AE(e){let t=new WeakMap;function n(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],b=d[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,d[f]=b)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let b=d[p];e.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var wE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CE=`#ifdef USE_ALPHAHASH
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
#endif`,RE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NE=`#ifdef USE_AOMAP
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
#endif`,IE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,OE=`#ifdef USE_BATCHING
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
#endif`,PE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HE=`#ifdef USE_IRIDESCENCE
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
#endif`,VE=`#ifdef USE_BUMPMAP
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
#endif`,GE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,YE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ZE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,KE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,JE=`#define PI 3.141592653589793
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
} // validated`,QE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jE=`vec3 transformedNormal = objectNormal;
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
#endif`,$E=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iA="gl_FragColor = linearToOutputTexel( gl_FragColor );",sA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aA=`#ifdef USE_ENVMAP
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
#endif`,rA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oA=`#ifdef USE_ENVMAP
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
#endif`,lA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cA=`#ifdef USE_ENVMAP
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
#endif`,uA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pA=`#ifdef USE_GRADIENTMAP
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
}`,mA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yA=`uniform bool receiveShadow;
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
#endif`,_A=`#ifdef USE_ENVMAP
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
#endif`,xA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TA=`PhysicalMaterial material;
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
#endif`,EA=`struct PhysicalMaterial {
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
}`,AA=`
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
#endif`,wA=`#if defined( RE_IndirectDiffuse )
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
#endif`,CA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,OA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,PA=`#if defined( USE_POINTS_UV )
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
#endif`,BA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,FA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,VA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GA=`#ifdef USE_MORPHTARGETS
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
#endif`,kA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,KA=`#ifdef USE_NORMALMAP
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
#endif`,JA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,QA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ew=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ow=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hw=`float getShadowMask() {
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
}`,fw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dw=`#ifdef USE_SKINNING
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
#endif`,pw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mw=`#ifdef USE_SKINNING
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
#endif`,gw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_w=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xw=`#ifdef USE_TRANSMISSION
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
#endif`,Mw=`#ifdef USE_TRANSMISSION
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
#endif`,Sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ew=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ww=`uniform sampler2D t2D;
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lw=`#include <common>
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
}`,Nw=`#if DEPTH_PACKING == 3200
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
}`,Iw=`#define DISTANCE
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
}`,Ow=`#define DISTANCE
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
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zw=`uniform float scale;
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
}`,Fw=`uniform vec3 diffuse;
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
}`,Hw=`#include <common>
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Gw=`#define LAMBERT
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
}`,kw=`#define LAMBERT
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
}`,Xw=`#define MATCAP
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
}`,Ww=`#define MATCAP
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
}`,qw=`#define NORMAL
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
}`,Yw=`#define NORMAL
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
}`,Zw=`#define PHONG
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
}`,Kw=`#define PHONG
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
}`,Jw=`#define STANDARD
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
}`,Qw=`#define STANDARD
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
}`,jw=`#define TOON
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
}`,$w=`#define TOON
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
}`,t2=`uniform float size;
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
}`,e2=`uniform vec3 diffuse;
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
}`,n2=`#include <common>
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
}`,i2=`uniform vec3 color;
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
}`,s2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:wE,alphahash_pars_fragment:CE,alphamap_fragment:RE,alphamap_pars_fragment:DE,alphatest_fragment:UE,alphatest_pars_fragment:LE,aomap_fragment:NE,aomap_pars_fragment:IE,batching_pars_vertex:OE,batching_vertex:PE,begin_vertex:BE,beginnormal_vertex:zE,bsdfs:FE,iridescence_fragment:HE,bumpmap_pars_fragment:VE,clipping_planes_fragment:GE,clipping_planes_pars_fragment:kE,clipping_planes_pars_vertex:XE,clipping_planes_vertex:WE,color_fragment:qE,color_pars_fragment:YE,color_pars_vertex:ZE,color_vertex:KE,common:JE,cube_uv_reflection_fragment:QE,defaultnormal_vertex:jE,displacementmap_pars_vertex:$E,displacementmap_vertex:tA,emissivemap_fragment:eA,emissivemap_pars_fragment:nA,colorspace_fragment:iA,colorspace_pars_fragment:sA,envmap_fragment:aA,envmap_common_pars_fragment:rA,envmap_pars_fragment:oA,envmap_pars_vertex:lA,envmap_physical_pars_fragment:_A,envmap_vertex:cA,fog_vertex:uA,fog_pars_vertex:hA,fog_fragment:fA,fog_pars_fragment:dA,gradientmap_pars_fragment:pA,lightmap_pars_fragment:mA,lights_lambert_fragment:gA,lights_lambert_pars_fragment:vA,lights_pars_begin:yA,lights_toon_fragment:xA,lights_toon_pars_fragment:MA,lights_phong_fragment:SA,lights_phong_pars_fragment:bA,lights_physical_fragment:TA,lights_physical_pars_fragment:EA,lights_fragment_begin:AA,lights_fragment_maps:wA,lights_fragment_end:CA,logdepthbuf_fragment:RA,logdepthbuf_pars_fragment:DA,logdepthbuf_pars_vertex:UA,logdepthbuf_vertex:LA,map_fragment:NA,map_pars_fragment:IA,map_particle_fragment:OA,map_particle_pars_fragment:PA,metalnessmap_fragment:BA,metalnessmap_pars_fragment:zA,morphinstance_vertex:FA,morphcolor_vertex:HA,morphnormal_vertex:VA,morphtarget_pars_vertex:GA,morphtarget_vertex:kA,normal_fragment_begin:XA,normal_fragment_maps:WA,normal_pars_fragment:qA,normal_pars_vertex:YA,normal_vertex:ZA,normalmap_pars_fragment:KA,clearcoat_normal_fragment_begin:JA,clearcoat_normal_fragment_maps:QA,clearcoat_pars_fragment:jA,iridescence_pars_fragment:$A,opaque_fragment:tw,packing:ew,premultiplied_alpha_fragment:nw,project_vertex:iw,dithering_fragment:sw,dithering_pars_fragment:aw,roughnessmap_fragment:rw,roughnessmap_pars_fragment:ow,shadowmap_pars_fragment:lw,shadowmap_pars_vertex:cw,shadowmap_vertex:uw,shadowmask_pars_fragment:hw,skinbase_vertex:fw,skinning_pars_vertex:dw,skinning_vertex:pw,skinnormal_vertex:mw,specularmap_fragment:gw,specularmap_pars_fragment:vw,tonemapping_fragment:yw,tonemapping_pars_fragment:_w,transmission_fragment:xw,transmission_pars_fragment:Mw,uv_pars_fragment:Sw,uv_pars_vertex:bw,uv_vertex:Tw,worldpos_vertex:Ew,background_vert:Aw,background_frag:ww,backgroundCube_vert:Cw,backgroundCube_frag:Rw,cube_vert:Dw,cube_frag:Uw,depth_vert:Lw,depth_frag:Nw,distanceRGBA_vert:Iw,distanceRGBA_frag:Ow,equirect_vert:Pw,equirect_frag:Bw,linedashed_vert:zw,linedashed_frag:Fw,meshbasic_vert:Hw,meshbasic_frag:Vw,meshlambert_vert:Gw,meshlambert_frag:kw,meshmatcap_vert:Xw,meshmatcap_frag:Ww,meshnormal_vert:qw,meshnormal_frag:Yw,meshphong_vert:Zw,meshphong_frag:Kw,meshphysical_vert:Jw,meshphysical_frag:Qw,meshtoon_vert:jw,meshtoon_frag:$w,points_vert:t2,points_frag:e2,shadow_vert:n2,shadow_frag:i2,sprite_vert:s2,sprite_frag:a2},wt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gi={basic:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Sn([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Sn([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Sn([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Sn([wt.common,wt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Sn([wt.lights,wt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Gi.physical={uniforms:Sn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Rf={r:0,b:0,g:0},qa=new Ai,r2=new Ye;function o2(e,t,n,i,s,a,r){let o=new ee(0),l=a===!0?0:1,c,u,d=null,f=0,p=null;function g(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?n:t).get(M)),M}function b(_){let M=!1,x=g(_);x===null?h(o,l):x&&x.isColor&&(h(x,1),M=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(_,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===hc)?(u===void 0&&(u=new Mn(new mo(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Wa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qa.copy(M.backgroundRotation),qa.x*=-1,qa.y*=-1,qa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qa.y*=-1,qa.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(qa)),u.material.toneMapped=he.getTransfer(x.colorSpace)!==Me,(d!==x||f!==x.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,p=e.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Mn(new ac(2,2),new jn({name:"BackgroundMaterial",uniforms:Wa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=he.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function h(_,M){_.getRGB(Rf,M0(e)),i.buffers.color.setClear(Rf.r,Rf.g,Rf.b,M,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,h(o,l)},render:b,addToRenderList:m,dispose:y}}function l2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(S,R,P,H,z){let Y=!1,Q=d(H,P,R);a!==Q&&(a=Q,c(a.object)),Y=p(S,H,P,z),Y&&g(S,H,P,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,M(S,R,P,H),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function d(S,R,P){let H=P.wireframe===!0,z=i[S.id];z===void 0&&(z={},i[S.id]=z);let Y=z[R.id];Y===void 0&&(Y={},z[R.id]=Y);let Q=Y[H];return Q===void 0&&(Q=f(l()),Y[H]=Q),Q}function f(S){let R=[],P=[],H=[];for(let z=0;z<n;z++)R[z]=0,P[z]=0,H[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,R,P,H){let z=a.attributes,Y=R.attributes,Q=0,at=P.getAttributes();for(let W in at)if(at[W].location>=0){let Tt=z[W],gt=Y[W];if(gt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),Tt===void 0||Tt.attribute!==gt||gt&&Tt.data!==gt.data)return!0;Q++}return a.attributesNum!==Q||a.index!==H}function g(S,R,P,H){let z={},Y=R.attributes,Q=0,at=P.getAttributes();for(let W in at)if(at[W].location>=0){let Tt=Y[W];Tt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor));let gt={};gt.attribute=Tt,Tt&&Tt.data&&(gt.data=Tt.data),z[W]=gt,Q++}a.attributes=z,a.attributesNum=Q,a.index=H}function b(){let S=a.newAttributes;for(let R=0,P=S.length;R<P;R++)S[R]=0}function m(S){h(S,0)}function h(S,R){let P=a.newAttributes,H=a.enabledAttributes,z=a.attributeDivisors;P[S]=1,H[S]===0&&(e.enableVertexAttribArray(S),H[S]=1),z[S]!==R&&(e.vertexAttribDivisor(S,R),z[S]=R)}function y(){let S=a.newAttributes,R=a.enabledAttributes;for(let P=0,H=R.length;P<H;P++)R[P]!==S[P]&&(e.disableVertexAttribArray(P),R[P]=0)}function _(S,R,P,H,z,Y,Q){Q===!0?e.vertexAttribIPointer(S,R,P,z,Y):e.vertexAttribPointer(S,R,P,H,z,Y)}function M(S,R,P,H){b();let z=H.attributes,Y=P.getAttributes(),Q=R.defaultAttributeValues;for(let at in Y){let W=Y[at];if(W.location>=0){let Mt=z[at];if(Mt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),Mt!==void 0){let Tt=Mt.normalized,gt=Mt.itemSize,Xt=t.get(Mt);if(Xt===void 0)continue;let Ft=Xt.buffer,jt=Xt.type,Yt=Xt.bytesPerElement,nt=jt===e.INT||jt===e.UNSIGNED_INT||Mt.gpuType===Zh;if(Mt.isInterleavedBufferAttribute){let lt=Mt.data,St=lt.stride,Ht=Mt.offset;if(lt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)h(W.location+Bt,lt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let Bt=0;Bt<W.locationSize;Bt++)_(W.location+Bt,gt/W.locationSize,jt,Tt,St*Yt,(Ht+gt/W.locationSize*Bt)*Yt,nt)}else{if(Mt.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)h(W.location+lt,Mt.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let lt=0;lt<W.locationSize;lt++)_(W.location+lt,gt/W.locationSize,jt,Tt,gt*Yt,gt/W.locationSize*lt*Yt,nt)}}else if(Q!==void 0){let Tt=Q[at];if(Tt!==void 0)switch(Tt.length){case 2:e.vertexAttrib2fv(W.location,Tt);break;case 3:e.vertexAttrib3fv(W.location,Tt);break;case 4:e.vertexAttrib4fv(W.location,Tt);break;default:e.vertexAttrib1fv(W.location,Tt)}}}}y()}function x(){U();for(let S in i){let R=i[S];for(let P in R){let H=R[P];for(let z in H)u(H[z].object),delete H[z];delete R[P]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let P in R){let H=R[P];for(let z in H)u(H[z].object),delete H[z];delete R[P]}delete i[S.id]}function C(S){for(let R in i){let P=i[R];if(P[S.id]===void 0)continue;let H=P[S.id];for(let z in H)u(H[z].object),delete H[z];delete P[S.id]}}function U(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function c2(e,t,n){let i;function s(c){i=c}function a(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function r(c,u,d){d!==0&&(e.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];n.update(p,i,1)}function l(c,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let b=0;b<d;b++)g+=u[b]*f[b];n.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function u2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==mi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==wi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Vi&&!U)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=g>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:x,maxSamples:T}}function h2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Fi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,h=e.get(d);if(!s||g===null||g.length===0||a&&!m)a?u(null):c();else{let y=a?0:i,_=y*4,M=h.clippingState||null;l.value=M,M=u(g,f,_,p);for(let x=0;x!==_;++x)M[x]=n[x];h.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let h=p+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<h)&&(m=new Float32Array(h));for(let _=0,M=p;_!==b;++_,M+=4)r.copy(d[_]).applyMatrix4(y,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function f2(e){let t=new WeakMap;function n(r,o){return o===Wh?r.mapping=ka:o===qh&&(r.mapping=Xa),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Wh||o===qh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Th(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var To=4,k1=[.125,.215,.35,.446,.526,.582],Ka=20,E0=new Ga,X1=new ee,A0=null,w0=0,C0=0,R0=!1,Za=(1+Math.sqrt(5))/2,bo=1/Za,W1=[new Z(-Za,bo,0),new Z(Za,bo,0),new Z(-bo,0,Za),new Z(bo,0,Za),new Z(0,Za,-bo),new Z(0,Za,bo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],d2=new Z,Lf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=d2}=a;A0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),C0=this._renderer.getActiveMipmapLevel(),R0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Z1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Y1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(A0,w0,C0),this._renderer.xr.enabled=R0,t.scissorTest=!1,Df(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===ka||t.mapping===Xa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),A0=this._renderer.getRenderTarget(),w0=this._renderer.getActiveCubeFace(),C0=this._renderer.getActiveMipmapLevel(),R0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:_o,format:mi,colorSpace:Fa,depthBuffer:!1},s=q1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=q1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p2(a)),this._blurMaterial=m2(a,t,n)}return s}_compileMaterial(t){let n=new Mn(this._lodPlanes[0],t);this._renderer.compile(n,E0)}_sceneToCubeUV(t,n,i,s,a){let l=new _n(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(X1),d.toneMapping=ys,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let b=new jl({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new Mn(new mo,b),h=!1,y=t.background;y?y.isColor&&(b.color.copy(y),t.background=null,h=!0):(b.color.copy(X1),h=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[_],a.y,a.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[_],a.z)):(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[_]));let x=this._cubeSize;Df(s,M*x,_>2?x:0,x,x),d.setRenderTarget(s),h&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===ka||t.mapping===Xa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Z1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Y1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Mn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Df(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,E0)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=W1[(s-a-1)%W1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Mn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ka-1),b=a/g,m=isFinite(a)?1+Math.floor(u*b):Ka;m>Ka&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ka}`);let h=[],y=0;for(let C=0;C<Ka;++C){let U=C/b,A=Math.exp(-U*U/2);h.push(A),C===0?y+=A:C<m&&(y+=2*A)}for(let C=0;C<h.length;C++)h[C]=h[C]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let M=this._sizeLods[s],x=3*M*(s>_-To?s-_+To:0),T=4*(this._cubeSize-M);Df(n,x,T,3*M,2*M),l.setRenderTarget(n),l.render(d,E0)}};function p2(e){let t=[],n=[],i=[],s=e,a=e-To+1+k1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-To?l=k1[r-e+To-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,b=3,m=2,h=1,y=new Float32Array(b*g*p),_=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,U=T>2?0:-1,A=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(A,b*g*T),_.set(f,m*g*T);let S=[T,T,T,T,T,T];M.set(S,h*g*T)}let x=new di;x.setAttribute("position",new xn(y,b)),x.setAttribute("uv",new xn(_,m)),x.setAttribute("faceIndex",new xn(M,h)),t.push(x),s>To&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function q1(e,t,n){let i=new Hi(e,t,n);return i.texture.mapping=hc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Df(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function m2(e,t,n){let i=new Float32Array(Ka),s=new Z(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:Ka,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:F0(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Y1(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:F0(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Z1(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:F0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function F0(){return`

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
	`}function g2(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wh||l===qh,u=l===ka||l===Xa;if(c||u){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Lf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(n===null&&(n=new Lf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function v2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function y2(e,t,n,i){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(t.remove(p),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let _=0,M=y.length;_<M;_+=3){let x=y[_+0],T=y[_+1],C=y[_+2];f.push(x,T,T,C,C,x)}}else if(g!==void 0){let y=g.array;b=g.version;for(let _=0,M=y.length/3-1;_<M;_+=3){let x=_+0,T=_+1,C=_+2;f.push(x,T,T,C,C,x)}}else return;let m=new(x0(f)?tc:$l)(f,1);m.version=b;let h=a.get(d);h&&t.remove(h),a.set(d,m)}function u(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function _2(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){e.drawElements(i,p,a,f*r),n.update(p,i,1)}function c(f,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,f*r,g),n.update(p,i,g))}function u(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function d(f,p,g,b){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/r,p[h],b[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,f,0,b,0,g);let h=0;for(let y=0;y<g;y++)h+=p[y]*b[y];n.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function x2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function M2(e,t,n){let i=new WeakMap,s=new Ge;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let M=o.attributes.position.count*_,x=1;M>t.maxTextureSize&&(x=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*x*4*d),C=new Jl(T,M,x,d);C.type=Vi,C.needsUpdate=!0;let U=_*4;for(let S=0;S<d;S++){let R=m[S],P=h[S],H=y[S],z=M*x*4*S;for(let Y=0;Y<R.count;Y++){let Q=Y*U;p===!0&&(s.fromBufferAttribute(R,Y),T[z+Q+0]=s.x,T[z+Q+1]=s.y,T[z+Q+2]=s.z,T[z+Q+3]=0),g===!0&&(s.fromBufferAttribute(P,Y),T[z+Q+4]=s.x,T[z+Q+5]=s.y,T[z+Q+6]=s.z,T[z+Q+7]=0),b===!0&&(s.fromBufferAttribute(H,Y),T[z+Q+8]=s.x,T[z+Q+9]=s.y,T[z+Q+10]=s.z,T[z+Q+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new ue(M,x)},i.set(o,f),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function S2(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var dM=new Qn,K1=new ic(1,1),pM=new Jl,mM=new Mh,gM=new nc,J1=[],Q1=[],j1=new Float32Array(16),$1=new Float32Array(9),tM=new Float32Array(4);function wo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=J1[s];if(a===void 0&&(a=new Float32Array(s),J1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function en(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function nn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Nf(e,t){let n=Q1[t];n===void 0&&(n=new Int32Array(t),Q1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function b2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function T2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2fv(this.addr,t),nn(n,t)}}function E2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(en(n,t))return;e.uniform3fv(this.addr,t),nn(n,t)}}function A2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4fv(this.addr,t),nn(n,t)}}function w2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;tM.set(i),e.uniformMatrix2fv(this.addr,!1,tM),nn(n,i)}}function C2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;$1.set(i),e.uniformMatrix3fv(this.addr,!1,$1),nn(n,i)}}function R2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;j1.set(i),e.uniformMatrix4fv(this.addr,!1,j1),nn(n,i)}}function D2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function U2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2iv(this.addr,t),nn(n,t)}}function L2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3iv(this.addr,t),nn(n,t)}}function N2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4iv(this.addr,t),nn(n,t)}}function I2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function O2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2uiv(this.addr,t),nn(n,t)}}function P2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3uiv(this.addr,t),nn(n,t)}}function B2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4uiv(this.addr,t),nn(n,t)}}function z2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(K1.compareFunction=m0,a=K1):a=dM,n.setTexture2D(t||a,s)}function F2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||mM,s)}function H2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||gM,s)}function V2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||pM,s)}function G2(e){switch(e){case 5126:return b2;case 35664:return T2;case 35665:return E2;case 35666:return A2;case 35674:return w2;case 35675:return C2;case 35676:return R2;case 5124:case 35670:return D2;case 35667:case 35671:return U2;case 35668:case 35672:return L2;case 35669:case 35673:return N2;case 5125:return I2;case 36294:return O2;case 36295:return P2;case 36296:return B2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return F2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return V2}}function k2(e,t){e.uniform1fv(this.addr,t)}function X2(e,t){let n=wo(t,this.size,2);e.uniform2fv(this.addr,n)}function W2(e,t){let n=wo(t,this.size,3);e.uniform3fv(this.addr,n)}function q2(e,t){let n=wo(t,this.size,4);e.uniform4fv(this.addr,n)}function Y2(e,t){let n=wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Z2(e,t){let n=wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function K2(e,t){let n=wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function J2(e,t){e.uniform1iv(this.addr,t)}function Q2(e,t){e.uniform2iv(this.addr,t)}function j2(e,t){e.uniform3iv(this.addr,t)}function $2(e,t){e.uniform4iv(this.addr,t)}function tC(e,t){e.uniform1uiv(this.addr,t)}function eC(e,t){e.uniform2uiv(this.addr,t)}function nC(e,t){e.uniform3uiv(this.addr,t)}function iC(e,t){e.uniform4uiv(this.addr,t)}function sC(e,t,n){let i=this.cache,s=t.length,a=Nf(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||dM,a[r])}function aC(e,t,n){let i=this.cache,s=t.length,a=Nf(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||mM,a[r])}function rC(e,t,n){let i=this.cache,s=t.length,a=Nf(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||gM,a[r])}function oC(e,t,n){let i=this.cache,s=t.length,a=Nf(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||pM,a[r])}function lC(e){switch(e){case 5126:return k2;case 35664:return X2;case 35665:return W2;case 35666:return q2;case 35674:return Y2;case 35675:return Z2;case 35676:return K2;case 5124:case 35670:return J2;case 35667:case 35671:return Q2;case 35668:case 35672:return j2;case 35669:case 35673:return $2;case 5125:return tC;case 36294:return eC;case 36295:return nC;case 36296:return iC;case 35678:case 36198:case 36298:case 36306:case 35682:return sC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return rC;case 36289:case 36303:case 36311:case 36292:return oC}}var U0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=G2(n.type)}},L0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lC(n.type)}},N0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},D0=/(\w+)(\])?(\[|\.)?/g;function eM(e,t){e.seq.push(t),e.map[t.id]=t}function cC(e,t,n){let i=e.name,s=i.length;for(D0.lastIndex=0;;){let a=D0.exec(i),r=D0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){eM(n,c===void 0?new U0(o,e,t):new L0(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new N0(o),eM(n,d)),n=d}}}var Eo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);cC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function nM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var uC=37297,hC=0;function fC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var iM=new Kt;function dC(e){he._getMatrix(iM,he.workingColorSpace,e);let t=`mat3( ${iM.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case Yl:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function sM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+fC(e.getShaderSource(t),o)}else return a}function pC(e,t){let n=dC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function mC(e,t){let n;switch(t){case x1:n="Linear";break;case M1:n="Reinhard";break;case S1:n="Cineon";break;case b1:n="ACESFilmic";break;case E1:n="AgX";break;case A1:n="Neutral";break;case T1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Uf=new Z;function gC(){he.getLuminanceCoefficients(Uf);let e=Uf.x.toFixed(4),t=Uf.y.toFixed(4),n=Uf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vc).join(`
`)}function yC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function _C(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function vc(e){return e!==""}function aM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xC=/^[ \t]*#include +<([\w\d./]+)>/gm;function I0(e){return e.replace(xC,SC)}var MC=new Map;function SC(e,t){let n=Qt[t];if(n===void 0){let i=MC.get(t);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return I0(n)}var bC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oM(e){return e.replace(bC,TC)}function TC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function lM(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function EC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===e0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===$x?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function AC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ka:case Xa:t="ENVMAP_TYPE_CUBE";break;case hc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Xa:t="ENVMAP_MODE_REFRACTION";break}return t}function CC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Xh:t="ENVMAP_BLENDING_MULTIPLY";break;case y1:t="ENVMAP_BLENDING_MIX";break;case _1:t="ENVMAP_BLENDING_ADD";break}return t}function RC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function DC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=EC(n),c=AC(n),u=wC(n),d=CC(n),f=RC(n),p=vC(n),g=yC(a),b=s.createProgram(),m,h,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vc).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(vc).join(`
`),h.length>0&&(h+=`
`)):(m=[lM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vc).join(`
`),h=[lM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ys?"#define TONE_MAPPING":"",n.toneMapping!==ys?Qt.tonemapping_pars_fragment:"",n.toneMapping!==ys?mC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,pC("linearToOutputTexel",n.outputColorSpace),gC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(vc).join(`
`)),r=I0(r),r=aM(r,n),r=rM(r,n),o=I0(o),o=aM(o,n),o=rM(o,n),r=oM(r),o=oM(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===v0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===v0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=y+m+r,M=y+h+o,x=nM(s,s.VERTEX_SHADER,_),T=nM(s,s.FRAGMENT_SHADER,M);s.attachShader(b,x),s.attachShader(b,T),n.index0AttributeName!==void 0?s.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(R){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",H=s.getShaderInfoLog(x)||"",z=s.getShaderInfoLog(T)||"",Y=P.trim(),Q=H.trim(),at=z.trim(),W=!0,Mt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,b,x,T);else{let Tt=sM(s,x,"vertex"),gt=sM(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+Tt+`
`+gt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Q===""||at==="")&&(Mt=!1);Mt&&(R.diagnostics={runnable:W,programLog:Y,vertexShader:{log:Q,prefix:m},fragmentShader:{log:at,prefix:h}})}s.deleteShader(x),s.deleteShader(T),U=new Eo(s,b),A=_C(s,b)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,uC)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hC++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=T,this}var UC=0,O0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new P0(t),n.set(t,i)),i}},P0=class{constructor(t){this.id=UC++,this.code=t,this.usedTimes=0}};function LC(e,t,n,i,s,a,r){let o=new Ql,l=new O0,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,R,P,H){let z=P.fog,Y=H.geometry,Q=A.isMeshStandardMaterial?P.environment:null,at=(A.isMeshStandardMaterial?n:t).get(A.envMap||Q),W=at&&at.mapping===hc?at.image.height:null,Mt=g[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Tt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=Tt!==void 0?Tt.length:0,Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let Ft,jt,Yt,nt;if(Mt){let oe=Gi[Mt];Ft=oe.vertexShader,jt=oe.fragmentShader}else Ft=A.vertexShader,jt=A.fragmentShader,l.update(A),Yt=l.getVertexShaderID(A),nt=l.getFragmentShaderID(A);let lt=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Ht=H.isInstancedMesh===!0,Bt=H.isBatchedMesh===!0,Zt=!!A.map,Ne=!!A.matcap,N=!!at,ve=!!A.aoMap,Gt=!!A.lightMap,Pt=!!A.bumpMap,Rt=!!A.normalMap,fe=!!A.displacementMap,Ut=!!A.emissiveMap,kt=!!A.metalnessMap,Ee=!!A.roughnessMap,Se=A.anisotropy>0,D=A.clearcoat>0,E=A.dispersion>0,k=A.iridescence>0,et=A.sheen>0,ct=A.transmission>0,$=Se&&!!A.anisotropyMap,zt=D&&!!A.clearcoatMap,_t=D&&!!A.clearcoatNormalMap,B=D&&!!A.clearcoatRoughnessMap,tt=k&&!!A.iridescenceMap,j=k&&!!A.iridescenceThicknessMap,mt=et&&!!A.sheenColorMap,At=et&&!!A.sheenRoughnessMap,xt=!!A.specularMap,pt=!!A.specularColorMap,Lt=!!A.specularIntensityMap,O=ct&&!!A.transmissionMap,st=ct&&!!A.thicknessMap,ht=!!A.gradientMap,bt=!!A.alphaMap,rt=A.alphaTest>0,it=!!A.alphaHash,Ct=!!A.extensions,Wt=ys;A.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Wt=e.toneMapping);let ye={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:Ft,fragmentShader:jt,defines:A.defines,customVertexShaderID:Yt,customFragmentShaderID:nt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&H._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&H.instanceColor!==null,instancingMorph:Ht&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Fa,alphaToCoverage:!!A.alphaToCoverage,map:Zt,matcap:Ne,envMap:N,envMapMode:N&&at.mapping,envMapCubeUVHeight:W,aoMap:ve,lightMap:Gt,bumpMap:Pt,normalMap:Rt,displacementMap:f&&fe,emissiveMap:Ut,normalMapObjectSpace:Rt&&A.normalMapType===D1,normalMapTangentSpace:Rt&&A.normalMapType===p0,metalnessMap:kt,roughnessMap:Ee,anisotropy:Se,anisotropyMap:$,clearcoat:D,clearcoatMap:zt,clearcoatNormalMap:_t,clearcoatRoughnessMap:B,dispersion:E,iridescence:k,iridescenceMap:tt,iridescenceThicknessMap:j,sheen:et,sheenColorMap:mt,sheenRoughnessMap:At,specularMap:xt,specularColorMap:pt,specularIntensityMap:Lt,transmission:ct,transmissionMap:O,thicknessMap:st,gradientMap:ht,opaque:A.transparent===!1&&A.blending===Ba&&A.alphaToCoverage===!1,alphaMap:bt,alphaTest:rt,alphaHash:it,combine:A.combine,mapUv:Zt&&b(A.map.channel),aoMapUv:ve&&b(A.aoMap.channel),lightMapUv:Gt&&b(A.lightMap.channel),bumpMapUv:Pt&&b(A.bumpMap.channel),normalMapUv:Rt&&b(A.normalMap.channel),displacementMapUv:fe&&b(A.displacementMap.channel),emissiveMapUv:Ut&&b(A.emissiveMap.channel),metalnessMapUv:kt&&b(A.metalnessMap.channel),roughnessMapUv:Ee&&b(A.roughnessMap.channel),anisotropyMapUv:$&&b(A.anisotropyMap.channel),clearcoatMapUv:zt&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:_t&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:j&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:At&&b(A.sheenRoughnessMap.channel),specularMapUv:xt&&b(A.specularMap.channel),specularColorMapUv:pt&&b(A.specularColorMap.channel),specularIntensityMapUv:Lt&&b(A.specularIntensityMap.channel),transmissionMapUv:O&&b(A.transmissionMap.channel),thicknessMapUv:st&&b(A.thicknessMap.channel),alphaMapUv:bt&&b(A.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Rt||Se),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(Zt||bt),fog:!!z,useFog:A.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Zt&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:Ut&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pn,flipSided:A.side===Rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ct&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&A.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function h(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let R in A.defines)S.push(R),S.push(A.defines[R]);return A.isRawShaderMaterial===!1&&(y(S,A),_(S,A),S.push(e.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function _(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function M(A){let S=g[A.type],R;if(S){let P=Gi[S];R=V1.clone(P.uniforms)}else R=A.uniforms;return R}function x(A,S){let R;for(let P=0,H=u.length;P<H;P++){let z=u[P];if(z.cacheKey===S){R=z,++R.usedTimes;break}}return R===void 0&&(R=new DC(e,S,A,a),u.push(R)),R}function T(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function C(A){l.remove(A)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:x,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:U}}function NC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function IC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function cM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function uM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,f,p,g,b,m){let h=e[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:b,group:m},e[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=b,h.group=m),t++,h}function o(d,f,p,g,b,m){let h=r(d,f,p,g,b,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):n.push(h)}function l(d,f,p,g,b,m){let h=r(d,f,p,g,b,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):n.unshift(h)}function c(d,f){n.length>1&&n.sort(d||IC),i.length>1&&i.sort(f||cM),s.length>1&&s.sort(f||cM)}function u(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:u,sort:c}}function OC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new uM,e.set(i,[r])):s>=a.length?(r=new uM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function PC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Z,color:new ee};break;case"SpotLight":n={position:new Z,direction:new Z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":n={color:new ee,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=n,n}}}function BC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var zC=0;function FC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function HC(e){let t=new PC,n=BC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let s=new Z,a=new Ye,r=new Ye;function o(c){let u=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,g=0,b=0,m=0,h=0,y=0,_=0,M=0,x=0,T=0,C=0;c.sort(FC);for(let A=0,S=c.length;A<S;A++){let R=c[A],P=R.color,H=R.intensity,z=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*H,d+=P.g*H,f+=P.b*H;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(R.sh.coefficients[Q],H);C++}else if(R.isDirectionalLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let at=R.shadow,W=n.get(R);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,y++}i.directional[p]=Q,p++}else if(R.isSpotLight){let Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(P).multiplyScalar(H),Q.distance=z,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,i.spot[b]=Q;let at=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,at.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[b]=at.matrix,R.castShadow){let W=n.get(R);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Y,M++}b++}else if(R.isRectAreaLight){let Q=t.get(R);Q.color.copy(P).multiplyScalar(H),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=Q,m++}else if(R.isPointLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let at=R.shadow,W=n.get(R);W.shadowIntensity=at.intensity,W.shadowBias=at.bias,W.shadowNormalBias=at.normalBias,W.shadowRadius=at.radius,W.shadowMapSize=at.mapSize,W.shadowCameraNear=at.camera.near,W.shadowCameraFar=at.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=Q,g++}else if(R.isHemisphereLight){let Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(H),Q.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[h]=Q,h++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==b||U.rectAreaLength!==m||U.hemiLength!==h||U.numDirectionalShadows!==y||U.numPointShadows!==_||U.numSpotShadows!==M||U.numSpotMaps!==x||U.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=b,U.rectAreaLength=m,U.hemiLength=h,U.numDirectionalShadows=y,U.numPointShadows=_,U.numSpotShadows=M,U.numSpotMaps=x,U.numLightProbes=C,i.version=zC++)}function l(c,u){let d=0,f=0,p=0,g=0,b=0,m=u.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){let _=c[h];if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(_.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function hM(e){let t=new HC(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function a(u){n.push(u)}function r(u){i.push(u)}function o(){t.setup(n)}function l(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function VC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new hM(e),t.set(s,[o])):a>=r.length?(o=new hM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var GC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kC=`uniform sampler2D shadow_pass;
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
}`;function XC(e,t,n){let i=new vo,s=new ue,a=new ue,r=new Ge,o=new Eh({depthPacking:R1}),l=new Ah,c={},u=n.maxTextureSize,d={[ps]:Rn,[Rn]:ps,[Pn]:Pn},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:GC,fragmentShader:kC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new di;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Mn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=e0;let h=this.type;this.render=function(T,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=e.getRenderTarget(),S=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),P=e.state;P.setBlending(vs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let H=h!==pi&&this.type===pi,z=h===pi&&this.type!==pi;for(let Y=0,Q=T.length;Y<Q;Y++){let at=T[Y],W=at.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Mt=W.getFrameExtents();if(s.multiply(Mt),a.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/Mt.x),s.x=a.x*Mt.x,W.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/Mt.y),s.y=a.y*Mt.y,W.mapSize.y=a.y)),W.map===null||H===!0||z===!0){let gt=this.type!==pi?{minFilter:fi,magFilter:fi}:{};W.map!==null&&W.map.dispose(),W.map=new Hi(s.x,s.y,gt),W.map.texture.name=at.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let Tt=W.getViewportCount();for(let gt=0;gt<Tt;gt++){let Xt=W.getViewport(gt);r.set(a.x*Xt.x,a.y*Xt.y,a.x*Xt.z,a.y*Xt.w),P.viewport(r),W.updateMatrices(at,gt),i=W.getFrustum(),M(C,U,W.camera,at,this.type)}W.isPointLightShadow!==!0&&this.type===pi&&y(W,U),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,e.setRenderTarget(A,S,R)};function y(T,C){let U=t.update(b);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,U,f,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,U,p,b,null)}function _(T,C,U,A){let S=null,R=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=U.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=S.uuid,H=C.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let Y=z[H];Y===void 0&&(Y=S.clone(),z[H]=Y,C.addEventListener("dispose",x)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,A===pi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=e.properties.get(S);P.light=U}return S}function M(T,C,U,A,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===pi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let H=t.update(T),z=T.material;if(Array.isArray(z)){let Y=H.groups;for(let Q=0,at=Y.length;Q<at;Q++){let W=Y[Q],Mt=z[W.materialIndex];if(Mt&&Mt.visible){let Tt=_(T,Mt,A,S);T.onBeforeShadow(e,T,C,U,H,Tt,W),e.renderBufferDirect(U,null,H,Tt,T,W),T.onAfterShadow(e,T,C,U,H,Tt,W)}}}else if(z.visible){let Y=_(T,z,A,S);T.onBeforeShadow(e,T,C,U,H,Y,null),e.renderBufferDirect(U,null,H,Y,T,null),T.onAfterShadow(e,T,C,U,H,Y,null)}}let P=T.children;for(let H=0,z=P.length;H<z;H++)M(P[H],C,U,A,S)}function x(T){T.target.removeEventListener("dispose",x);for(let U in c){let A=c[U],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var WC={[Bh]:zh,[Fh]:Gh,[Hh]:kh,[za]:Vh,[zh]:Bh,[Gh]:Fh,[kh]:Hh,[Vh]:za};function qC(e,t){function n(){let O=!1,st=new Ge,ht=null,bt=new Ge(0,0,0,0);return{setMask:function(rt){ht!==rt&&!O&&(e.colorMask(rt,rt,rt,rt),ht=rt)},setLocked:function(rt){O=rt},setClear:function(rt,it,Ct,Wt,ye){ye===!0&&(rt*=Wt,it*=Wt,Ct*=Wt),st.set(rt,it,Ct,Wt),bt.equals(st)===!1&&(e.clearColor(rt,it,Ct,Wt),bt.copy(st))},reset:function(){O=!1,ht=null,bt.set(-1,0,0,0)}}}function i(){let O=!1,st=!1,ht=null,bt=null,rt=null;return{setReversed:function(it){if(st!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),st=it;let Wt=rt;rt=null,this.setClear(Wt)}},getReversed:function(){return st},setTest:function(it){it?lt(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(it){ht!==it&&!O&&(e.depthMask(it),ht=it)},setFunc:function(it){if(st&&(it=WC[it]),bt!==it){switch(it){case Bh:e.depthFunc(e.NEVER);break;case zh:e.depthFunc(e.ALWAYS);break;case Fh:e.depthFunc(e.LESS);break;case za:e.depthFunc(e.LEQUAL);break;case Hh:e.depthFunc(e.EQUAL);break;case Vh:e.depthFunc(e.GEQUAL);break;case Gh:e.depthFunc(e.GREATER);break;case kh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}bt=it}},setLocked:function(it){O=it},setClear:function(it){rt!==it&&(st&&(it=1-it),e.clearDepth(it),rt=it)},reset:function(){O=!1,ht=null,bt=null,rt=null,st=!1}}}function s(){let O=!1,st=null,ht=null,bt=null,rt=null,it=null,Ct=null,Wt=null,ye=null;return{setTest:function(oe){O||(oe?lt(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(oe){st!==oe&&!O&&(e.stencilMask(oe),st=oe)},setFunc:function(oe,vi,Ae){(ht!==oe||bt!==vi||rt!==Ae)&&(e.stencilFunc(oe,vi,Ae),ht=oe,bt=vi,rt=Ae)},setOp:function(oe,vi,Ae){(it!==oe||Ct!==vi||Wt!==Ae)&&(e.stencilOp(oe,vi,Ae),it=oe,Ct=vi,Wt=Ae)},setLocked:function(oe){O=oe},setClear:function(oe){ye!==oe&&(e.clearStencil(oe),ye=oe)},reset:function(){O=!1,st=null,ht=null,bt=null,rt=null,it=null,Ct=null,Wt=null,ye=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,b=!1,m=null,h=null,y=null,_=null,M=null,x=null,T=null,C=new ee(0,0,0),U=0,A=!1,S=null,R=null,P=null,H=null,z=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,at=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=at>=1):W.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=at>=2);let Mt=null,Tt={},gt=e.getParameter(e.SCISSOR_BOX),Xt=e.getParameter(e.VIEWPORT),Ft=new Ge().fromArray(gt),jt=new Ge().fromArray(Xt);function Yt(O,st,ht,bt){let rt=new Uint8Array(4),it=e.createTexture();e.bindTexture(O,it),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ct=0;Ct<ht;Ct++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,bt,0,e.RGBA,e.UNSIGNED_BYTE,rt):e.texImage2D(st+Ct,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,rt);return it}let nt={};nt[e.TEXTURE_2D]=Yt(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=Yt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=Yt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=Yt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(za),Pt(!1),Rt(t0),lt(e.CULL_FACE),ve(vs);function lt(O){u[O]!==!0&&(e.enable(O),u[O]=!0)}function St(O){u[O]!==!1&&(e.disable(O),u[O]=!1)}function Ht(O,st){return d[O]!==st?(e.bindFramebuffer(O,st),d[O]=st,O===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=st),O===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Bt(O,st){let ht=p,bt=!1;if(O){ht=f.get(st),ht===void 0&&(ht=[],f.set(st,ht));let rt=O.textures;if(ht.length!==rt.length||ht[0]!==e.COLOR_ATTACHMENT0){for(let it=0,Ct=rt.length;it<Ct;it++)ht[it]=e.COLOR_ATTACHMENT0+it;ht.length=rt.length,bt=!0}}else ht[0]!==e.BACK&&(ht[0]=e.BACK,bt=!0);bt&&e.drawBuffers(ht)}function Zt(O){return g!==O?(e.useProgram(O),g=O,!0):!1}let Ne={[ia]:e.FUNC_ADD,[e1]:e.FUNC_SUBTRACT,[n1]:e.FUNC_REVERSE_SUBTRACT};Ne[i1]=e.MIN,Ne[s1]=e.MAX;let N={[a1]:e.ZERO,[r1]:e.ONE,[o1]:e.SRC_COLOR,[ph]:e.SRC_ALPHA,[d1]:e.SRC_ALPHA_SATURATE,[h1]:e.DST_COLOR,[c1]:e.DST_ALPHA,[l1]:e.ONE_MINUS_SRC_COLOR,[mh]:e.ONE_MINUS_SRC_ALPHA,[f1]:e.ONE_MINUS_DST_COLOR,[u1]:e.ONE_MINUS_DST_ALPHA,[p1]:e.CONSTANT_COLOR,[m1]:e.ONE_MINUS_CONSTANT_COLOR,[g1]:e.CONSTANT_ALPHA,[v1]:e.ONE_MINUS_CONSTANT_ALPHA};function ve(O,st,ht,bt,rt,it,Ct,Wt,ye,oe){if(O===vs){b===!0&&(St(e.BLEND),b=!1);return}if(b===!1&&(lt(e.BLEND),b=!0),O!==t1){if(O!==m||oe!==A){if((h!==ia||M!==ia)&&(e.blendEquation(e.FUNC_ADD),h=ia,M=ia),oe)switch(O){case Ba:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case n0:e.blendFunc(e.ONE,e.ONE);break;case i0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case s0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ba:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case n0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case i0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case s0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,_=null,x=null,T=null,C.set(0,0,0),U=0,m=O,A=oe}return}rt=rt||st,it=it||ht,Ct=Ct||bt,(st!==h||rt!==M)&&(e.blendEquationSeparate(Ne[st],Ne[rt]),h=st,M=rt),(ht!==y||bt!==_||it!==x||Ct!==T)&&(e.blendFuncSeparate(N[ht],N[bt],N[it],N[Ct]),y=ht,_=bt,x=it,T=Ct),(Wt.equals(C)===!1||ye!==U)&&(e.blendColor(Wt.r,Wt.g,Wt.b,ye),C.copy(Wt),U=ye),m=O,A=!1}function Gt(O,st){O.side===Pn?St(e.CULL_FACE):lt(e.CULL_FACE);let ht=O.side===Rn;st&&(ht=!ht),Pt(ht),O.blending===Ba&&O.transparent===!1?ve(vs):ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let bt=O.stencilWrite;o.setTest(bt),bt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(O){S!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),S=O)}function Rt(O){O!==Qx?(lt(e.CULL_FACE),O!==R&&(O===t0?e.cullFace(e.BACK):O===jx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),R=O}function fe(O){O!==P&&(Q&&e.lineWidth(O),P=O)}function Ut(O,st,ht){O?(lt(e.POLYGON_OFFSET_FILL),(H!==st||z!==ht)&&(e.polygonOffset(st,ht),H=st,z=ht)):St(e.POLYGON_OFFSET_FILL)}function kt(O){O?lt(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function Ee(O){O===void 0&&(O=e.TEXTURE0+Y-1),Mt!==O&&(e.activeTexture(O),Mt=O)}function Se(O,st,ht){ht===void 0&&(Mt===null?ht=e.TEXTURE0+Y-1:ht=Mt);let bt=Tt[ht];bt===void 0&&(bt={type:void 0,texture:void 0},Tt[ht]=bt),(bt.type!==O||bt.texture!==st)&&(Mt!==ht&&(e.activeTexture(ht),Mt=ht),e.bindTexture(O,st||nt[O]),bt.type=O,bt.texture=st)}function D(){let O=Tt[Mt];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{e.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{e.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _t(){try{e.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{e.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{e.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{e.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(O){Ft.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),Ft.copy(O))}function At(O){jt.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),jt.copy(O))}function xt(O,st){let ht=c.get(st);ht===void 0&&(ht=new WeakMap,c.set(st,ht));let bt=ht.get(O);bt===void 0&&(bt=e.getUniformBlockIndex(st,O.name),ht.set(O,bt))}function pt(O,st){let bt=c.get(st).get(O);l.get(st)!==bt&&(e.uniformBlockBinding(st,bt,O.__bindingPointIndex),l.set(st,bt))}function Lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},Mt=null,Tt={},d={},f=new WeakMap,p=[],g=null,b=!1,m=null,h=null,y=null,_=null,M=null,x=null,T=null,C=new ee(0,0,0),U=0,A=!1,S=null,R=null,P=null,H=null,z=null,Ft.set(0,0,e.canvas.width,e.canvas.height),jt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:St,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:Zt,setBlending:ve,setMaterial:Gt,setFlipSided:Pt,setCullFace:Rt,setLineWidth:fe,setPolygonOffset:Ut,setScissorTest:kt,activeTexture:Ee,bindTexture:Se,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:tt,texImage3D:j,updateUBOMapping:xt,uniformBlockBinding:pt,texStorage2D:_t,texStorage3D:B,texSubImage2D:et,texSubImage3D:ct,compressedTexSubImage2D:$,compressedTexSubImage3D:zt,scissor:mt,viewport:At,reset:Lt}}function YC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):Kl("canvas")}function b(D,E,k){let et=1,ct=Se(D);if((ct.width>k||ct.height>k)&&(et=k/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let $=Math.floor(et*ct.width),zt=Math.floor(et*ct.height);d===void 0&&(d=g($,zt));let _t=E?g($,zt):d;return _t.width=$,_t.height=zt,_t.getContext("2d").drawImage(D,0,0,$,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+$+"x"+zt+")."),_t}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function m(D){return D.generateMipmaps}function h(D){e.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(D,E,k,et,ct=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=E;if(E===e.RED&&(k===e.FLOAT&&($=e.R32F),k===e.HALF_FLOAT&&($=e.R16F),k===e.UNSIGNED_BYTE&&($=e.R8)),E===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.R8UI),k===e.UNSIGNED_SHORT&&($=e.R16UI),k===e.UNSIGNED_INT&&($=e.R32UI),k===e.BYTE&&($=e.R8I),k===e.SHORT&&($=e.R16I),k===e.INT&&($=e.R32I)),E===e.RG&&(k===e.FLOAT&&($=e.RG32F),k===e.HALF_FLOAT&&($=e.RG16F),k===e.UNSIGNED_BYTE&&($=e.RG8)),E===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RG8UI),k===e.UNSIGNED_SHORT&&($=e.RG16UI),k===e.UNSIGNED_INT&&($=e.RG32UI),k===e.BYTE&&($=e.RG8I),k===e.SHORT&&($=e.RG16I),k===e.INT&&($=e.RG32I)),E===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RGB8UI),k===e.UNSIGNED_SHORT&&($=e.RGB16UI),k===e.UNSIGNED_INT&&($=e.RGB32UI),k===e.BYTE&&($=e.RGB8I),k===e.SHORT&&($=e.RGB16I),k===e.INT&&($=e.RGB32I)),E===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&($=e.RGBA8UI),k===e.UNSIGNED_SHORT&&($=e.RGBA16UI),k===e.UNSIGNED_INT&&($=e.RGBA32UI),k===e.BYTE&&($=e.RGBA8I),k===e.SHORT&&($=e.RGBA16I),k===e.INT&&($=e.RGBA32I)),E===e.RGB&&(k===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),E===e.RGBA){let zt=ct?Yl:he.getTransfer(et);k===e.FLOAT&&($=e.RGBA32F),k===e.HALF_FLOAT&&($=e.RGBA16F),k===e.UNSIGNED_BYTE&&($=zt===Me?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(D,E){let k;return D?E===null||E===ca||E===xo?k=e.DEPTH24_STENCIL8:E===Vi?k=e.DEPTH32F_STENCIL8:E===yo&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ca||E===xo?k=e.DEPTH_COMPONENT24:E===Vi?k=e.DEPTH_COMPONENT32F:E===yo&&(k=e.DEPTH_COMPONENT16),k}function x(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==fi&&D.minFilter!==Ei?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=D.target;E.removeEventListener("dispose",T),U(E),E.isVideoTexture&&u.delete(E)}function C(D){let E=D.target;E.removeEventListener("dispose",C),S(E)}function U(D){let E=i.get(D);if(E.__webglInit===void 0)return;let k=D.source,et=f.get(k);if(et){let ct=et[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&A(D),Object.keys(et).length===0&&f.delete(k)}i.remove(D)}function A(D){let E=i.get(D);e.deleteTexture(E.__webglTexture);let k=D.source,et=f.get(k);delete et[E.__cacheKey],r.memory.textures--}function S(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ct=0;ct<E.__webglFramebuffer[et].length;ct++)e.deleteFramebuffer(E.__webglFramebuffer[et][ct]);else e.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)e.deleteFramebuffer(E.__webglFramebuffer[et]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=D.textures;for(let et=0,ct=k.length;et<ct;et++){let $=i.get(k[et]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(k[et])}i.remove(D)}let R=0;function P(){R=0}function H(){let D=R;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),R+=1,D}function z(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function Y(D,E){let k=i.get(D);if(D.isVideoTexture&&kt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(k,D,E);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+E)}function Q(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){nt(k,D,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+E)}function at(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){nt(k,D,E);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+E)}function W(D,E){let k=i.get(D);if(D.version>0&&k.__version!==D.version){lt(k,D,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+E)}let Mt={[gh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[vh]:e.MIRRORED_REPEAT},Tt={[fi]:e.NEAREST,[w1]:e.NEAREST_MIPMAP_NEAREST,[fc]:e.NEAREST_MIPMAP_LINEAR,[Ei]:e.LINEAR,[Yh]:e.LINEAR_MIPMAP_NEAREST,[la]:e.LINEAR_MIPMAP_LINEAR},gt={[U1]:e.NEVER,[B1]:e.ALWAYS,[L1]:e.LESS,[m0]:e.LEQUAL,[N1]:e.EQUAL,[P1]:e.GEQUAL,[I1]:e.GREATER,[O1]:e.NOTEQUAL};function Xt(D,E){if(E.type===Vi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ei||E.magFilter===Yh||E.magFilter===fc||E.magFilter===la||E.minFilter===Ei||E.minFilter===Yh||E.minFilter===fc||E.minFilter===la)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,Mt[E.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,Mt[E.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,Mt[E.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,Tt[E.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,Tt[E.minFilter]),E.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fi||E.minFilter!==fc&&E.minFilter!==la||E.type===Vi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ft(D,E){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",T));let et=E.source,ct=f.get(et);ct===void 0&&(ct={},f.set(et,ct));let $=z(E);if($!==D.__cacheKey){ct[$]===void 0&&(ct[$]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ct[$].usedTimes++;let zt=ct[D.__cacheKey];zt!==void 0&&(ct[D.__cacheKey].usedTimes--,zt.usedTimes===0&&A(E)),D.__cacheKey=$,D.__webglTexture=ct[$].texture}return k}function jt(D,E,k){return Math.floor(Math.floor(D/k)/E)}function Yt(D,E,k,et){let $=D.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,k,et,E.data);else{$.sort((j,mt)=>j.start-mt.start);let zt=0;for(let j=1;j<$.length;j++){let mt=$[zt],At=$[j],xt=mt.start+mt.count,pt=jt(At.start,E.width,4),Lt=jt(mt.start,E.width,4);At.start<=xt+1&&pt===Lt&&jt(At.start+At.count-1,E.width,4)===pt?mt.count=Math.max(mt.count,At.start+At.count-mt.start):(++zt,$[zt]=At)}$.length=zt+1;let _t=e.getParameter(e.UNPACK_ROW_LENGTH),B=e.getParameter(e.UNPACK_SKIP_PIXELS),tt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let j=0,mt=$.length;j<mt;j++){let At=$[j],xt=Math.floor(At.start/4),pt=Math.ceil(At.count/4),Lt=xt%E.width,O=Math.floor(xt/E.width),st=pt,ht=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(e.UNPACK_SKIP_ROWS,O),n.texSubImage2D(e.TEXTURE_2D,0,Lt,O,st,ht,k,et,E.data)}D.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,_t),e.pixelStorei(e.UNPACK_SKIP_PIXELS,B),e.pixelStorei(e.UNPACK_SKIP_ROWS,tt)}}function nt(D,E,k){let et=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=e.TEXTURE_3D);let ct=Ft(D,E),$=E.source;n.bindTexture(et,D.__webglTexture,e.TEXTURE0+k);let zt=i.get($);if($.version!==zt.__version||ct===!0){n.activeTexture(e.TEXTURE0+k);let _t=he.getPrimaries(he.workingColorSpace),B=E.colorSpace===_s?null:he.getPrimaries(E.colorSpace),tt=E.colorSpace===_s||_t===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let j=b(E.image,!1,s.maxTextureSize);j=Ee(E,j);let mt=a.convert(E.format,E.colorSpace),At=a.convert(E.type),xt=_(E.internalFormat,mt,At,E.colorSpace,E.isVideoTexture);Xt(et,E);let pt,Lt=E.mipmaps,O=E.isVideoTexture!==!0,st=zt.__version===void 0||ct===!0,ht=$.dataReady,bt=x(E,j);if(E.isDepthTexture)xt=M(E.format===Mo,E.type),st&&(O?n.texStorage2D(e.TEXTURE_2D,1,xt,j.width,j.height):n.texImage2D(e.TEXTURE_2D,0,xt,j.width,j.height,0,mt,At,null));else if(E.isDataTexture)if(Lt.length>0){O&&st&&n.texStorage2D(e.TEXTURE_2D,bt,xt,Lt[0].width,Lt[0].height);for(let rt=0,it=Lt.length;rt<it;rt++)pt=Lt[rt],O?ht&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,pt.width,pt.height,mt,At,pt.data):n.texImage2D(e.TEXTURE_2D,rt,xt,pt.width,pt.height,0,mt,At,pt.data);E.generateMipmaps=!1}else O?(st&&n.texStorage2D(e.TEXTURE_2D,bt,xt,j.width,j.height),ht&&Yt(E,j,mt,At)):n.texImage2D(e.TEXTURE_2D,0,xt,j.width,j.height,0,mt,At,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,bt,xt,Lt[0].width,Lt[0].height,j.depth);for(let rt=0,it=Lt.length;rt<it;rt++)if(pt=Lt[rt],E.format!==mi)if(mt!==null)if(O){if(ht)if(E.layerUpdates.size>0){let Ct=T0(pt.width,pt.height,E.format,E.type);for(let Wt of E.layerUpdates){let ye=pt.data.subarray(Wt*Ct/pt.data.BYTES_PER_ELEMENT,(Wt+1)*Ct/pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,Wt,pt.width,pt.height,1,mt,ye)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,j.depth,mt,pt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,xt,pt.width,pt.height,j.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ht&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,pt.width,pt.height,j.depth,mt,At,pt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,xt,pt.width,pt.height,j.depth,0,mt,At,pt.data)}else{O&&st&&n.texStorage2D(e.TEXTURE_2D,bt,xt,Lt[0].width,Lt[0].height);for(let rt=0,it=Lt.length;rt<it;rt++)pt=Lt[rt],E.format!==mi?mt!==null?O?ht&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,pt.width,pt.height,mt,pt.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ht&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,pt.width,pt.height,mt,At,pt.data):n.texImage2D(e.TEXTURE_2D,rt,xt,pt.width,pt.height,0,mt,At,pt.data)}else if(E.isDataArrayTexture)if(O){if(st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,bt,xt,j.width,j.height,j.depth),ht)if(E.layerUpdates.size>0){let rt=T0(j.width,j.height,E.format,E.type);for(let it of E.layerUpdates){let Ct=j.data.subarray(it*rt/j.data.BYTES_PER_ELEMENT,(it+1)*rt/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,it,j.width,j.height,1,mt,At,Ct)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,xt,j.width,j.height,j.depth,0,mt,At,j.data);else if(E.isData3DTexture)O?(st&&n.texStorage3D(e.TEXTURE_3D,bt,xt,j.width,j.height,j.depth),ht&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,mt,At,j.data)):n.texImage3D(e.TEXTURE_3D,0,xt,j.width,j.height,j.depth,0,mt,At,j.data);else if(E.isFramebufferTexture){if(st)if(O)n.texStorage2D(e.TEXTURE_2D,bt,xt,j.width,j.height);else{let rt=j.width,it=j.height;for(let Ct=0;Ct<bt;Ct++)n.texImage2D(e.TEXTURE_2D,Ct,xt,rt,it,0,mt,At,null),rt>>=1,it>>=1}}else if(Lt.length>0){if(O&&st){let rt=Se(Lt[0]);n.texStorage2D(e.TEXTURE_2D,bt,xt,rt.width,rt.height)}for(let rt=0,it=Lt.length;rt<it;rt++)pt=Lt[rt],O?ht&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,mt,At,pt):n.texImage2D(e.TEXTURE_2D,rt,xt,mt,At,pt);E.generateMipmaps=!1}else if(O){if(st){let rt=Se(j);n.texStorage2D(e.TEXTURE_2D,bt,xt,rt.width,rt.height)}ht&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,At,j)}else n.texImage2D(e.TEXTURE_2D,0,xt,mt,At,j);m(E)&&h(et),zt.__version=$.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function lt(D,E,k){if(E.image.length!==6)return;let et=Ft(D,E),ct=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+k);let $=i.get(ct);if(ct.version!==$.__version||et===!0){n.activeTexture(e.TEXTURE0+k);let zt=he.getPrimaries(he.workingColorSpace),_t=E.colorSpace===_s?null:he.getPrimaries(E.colorSpace),B=E.colorSpace===_s||zt===_t?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let tt=E.isCompressedTexture||E.image[0].isCompressedTexture,j=E.image[0]&&E.image[0].isDataTexture,mt=[];for(let it=0;it<6;it++)!tt&&!j?mt[it]=b(E.image[it],!0,s.maxCubemapSize):mt[it]=j?E.image[it].image:E.image[it],mt[it]=Ee(E,mt[it]);let At=mt[0],xt=a.convert(E.format,E.colorSpace),pt=a.convert(E.type),Lt=_(E.internalFormat,xt,pt,E.colorSpace),O=E.isVideoTexture!==!0,st=$.__version===void 0||et===!0,ht=ct.dataReady,bt=x(E,At);Xt(e.TEXTURE_CUBE_MAP,E);let rt;if(tt){O&&st&&n.texStorage2D(e.TEXTURE_CUBE_MAP,bt,Lt,At.width,At.height);for(let it=0;it<6;it++){rt=mt[it].mipmaps;for(let Ct=0;Ct<rt.length;Ct++){let Wt=rt[Ct];E.format!==mi?xt!==null?O?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Wt.width,Wt.height,xt,Wt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Lt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Wt.width,Wt.height,xt,pt,Wt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Lt,Wt.width,Wt.height,0,xt,pt,Wt.data)}}}else{if(rt=E.mipmaps,O&&st){rt.length>0&&bt++;let it=Se(mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,bt,Lt,it.width,it.height)}for(let it=0;it<6;it++)if(j){O?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,mt[it].width,mt[it].height,xt,pt,mt[it].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Lt,mt[it].width,mt[it].height,0,xt,pt,mt[it].data);for(let Ct=0;Ct<rt.length;Ct++){let ye=rt[Ct].image[it].image;O?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,ye.width,ye.height,xt,pt,ye.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Lt,ye.width,ye.height,0,xt,pt,ye.data)}}else{O?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,xt,pt,mt[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Lt,xt,pt,mt[it]);for(let Ct=0;Ct<rt.length;Ct++){let Wt=rt[Ct];O?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,xt,pt,Wt.image[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Lt,xt,pt,Wt.image[it])}}}m(E)&&h(e.TEXTURE_CUBE_MAP),$.__version=ct.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function St(D,E,k,et,ct,$){let zt=a.convert(k.format,k.colorSpace),_t=a.convert(k.type),B=_(k.internalFormat,zt,_t,k.colorSpace),tt=i.get(E),j=i.get(k);if(j.__renderTarget=E,!tt.__hasExternalTextures){let mt=Math.max(1,E.width>>$),At=Math.max(1,E.height>>$);ct===e.TEXTURE_3D||ct===e.TEXTURE_2D_ARRAY?n.texImage3D(ct,$,B,mt,At,E.depth,0,zt,_t,null):n.texImage2D(ct,$,B,mt,At,0,zt,_t,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,et,ct,j.__webglTexture,0,fe(E)):(ct===e.TEXTURE_2D||ct>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,et,ct,j.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(D,E,k){if(e.bindRenderbuffer(e.RENDERBUFFER,D),E.depthBuffer){let et=E.depthTexture,ct=et&&et.isDepthTexture?et.type:null,$=M(E.stencilBuffer,ct),zt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_t=fe(E);Ut(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_t,$,E.width,E.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,_t,$,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,$,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,zt,e.RENDERBUFFER,D)}else{let et=E.textures;for(let ct=0;ct<et.length;ct++){let $=et[ct],zt=a.convert($.format,$.colorSpace),_t=a.convert($.type),B=_($.internalFormat,zt,_t,$.colorSpace),tt=fe(E);k&&Ut(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,B,E.width,E.height):Ut(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,B,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,B,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let ct=et.__webglTexture,$=fe(E);if(E.depthTexture.format===co)Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0);else if(E.depthTexture.format===Mo)Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Zt(D){let E=i.get(D),k=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let et=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=et}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let et=D.texture.mipmaps;et&&et.length>0?Bt(E.__webglFramebuffer[0],D):Bt(E.__webglFramebuffer,D)}else if(k){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=e.createRenderbuffer(),Ht(E.__webglDepthbuffer[et],D,!1);else{let ct=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[et];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}else{let et=D.texture.mipmaps;if(et&&et.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Ht(E.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(D,E,k){let et=i.get(D);E!==void 0&&St(et.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Zt(D)}function N(D){let E=D.texture,k=i.get(D),et=i.get(E);D.addEventListener("dispose",C);let ct=D.textures,$=D.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=e.createTexture()),et.__version=E.version,r.memory.textures++),$){k.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[_t]=[];for(let B=0;B<E.mipmaps.length;B++)k.__webglFramebuffer[_t][B]=e.createFramebuffer()}else k.__webglFramebuffer[_t]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)k.__webglFramebuffer[_t]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(zt)for(let _t=0,B=ct.length;_t<B;_t++){let tt=i.get(ct[_t]);tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture(),r.memory.textures++)}if(D.samples>0&&Ut(D)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let _t=0;_t<ct.length;_t++){let B=ct[_t];k.__webglColorRenderbuffer[_t]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[_t]);let tt=a.convert(B.format,B.colorSpace),j=a.convert(B.type),mt=_(B.internalFormat,tt,j,B.colorSpace,D.isXRRenderTarget===!0),At=fe(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,At,mt,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_t,e.RENDERBUFFER,k.__webglColorRenderbuffer[_t])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(k.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(e.TEXTURE_CUBE_MAP,E);for(let _t=0;_t<6;_t++)if(E.mipmaps&&E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)St(k.__webglFramebuffer[_t][B],D,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,B);else St(k.__webglFramebuffer[_t],D,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(E)&&h(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(zt){for(let _t=0,B=ct.length;_t<B;_t++){let tt=ct[_t],j=i.get(tt),mt=e.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(mt=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,j.__webglTexture),Xt(mt,tt),St(k.__webglFramebuffer,D,tt,e.COLOR_ATTACHMENT0+_t,mt,0),m(tt)&&h(mt)}n.unbindTexture()}else{let _t=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_t=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(_t,et.__webglTexture),Xt(_t,E),E.mipmaps&&E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)St(k.__webglFramebuffer[B],D,E,e.COLOR_ATTACHMENT0,_t,B);else St(k.__webglFramebuffer,D,E,e.COLOR_ATTACHMENT0,_t,0);m(E)&&h(_t),n.unbindTexture()}D.depthBuffer&&Zt(D)}function ve(D){let E=D.textures;for(let k=0,et=E.length;k<et;k++){let ct=E[k];if(m(ct)){let $=y(D),zt=i.get(ct).__webglTexture;n.bindTexture($,zt),h($),n.unbindTexture()}}}let Gt=[],Pt=[];function Rt(D){if(D.samples>0){if(Ut(D)===!1){let E=D.textures,k=D.width,et=D.height,ct=e.COLOR_BUFFER_BIT,$=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,zt=i.get(D),_t=E.length>1;if(_t)for(let tt=0;tt<E.length;tt++)n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let B=D.texture.mipmaps;B&&B.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let tt=0;tt<E.length;tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=e.STENCIL_BUFFER_BIT)),_t){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let j=i.get(E[tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,j,0)}e.blitFramebuffer(0,0,k,et,0,0,k,et,ct,e.NEAREST),l===!0&&(Gt.length=0,Pt.length=0,Gt.push(e.COLOR_ATTACHMENT0+tt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Gt.push($),Pt.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_t)for(let tt=0;tt<E.length;tt++){n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let j=i.get(E[tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,j,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function fe(D){return Math.min(s.maxSamples,D.samples)}function Ut(D){let E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function kt(D){let E=r.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Ee(D,E){let k=D.colorSpace,et=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Fa&&k!==_s&&(he.getTransfer(k)===Me?(et!==mi||ct!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function Se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=P,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=at,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ut}function ZC(e,t){function n(i,s=_s){let a,r=he.getTransfer(s);if(i===wi)return e.UNSIGNED_BYTE;if(i===Kh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Jh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===l0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===c0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===r0)return e.BYTE;if(i===o0)return e.SHORT;if(i===yo)return e.UNSIGNED_SHORT;if(i===Zh)return e.INT;if(i===ca)return e.UNSIGNED_INT;if(i===Vi)return e.FLOAT;if(i===_o)return e.HALF_FLOAT;if(i===u0)return e.ALPHA;if(i===h0)return e.RGB;if(i===mi)return e.RGBA;if(i===co)return e.DEPTH_COMPONENT;if(i===Mo)return e.DEPTH_STENCIL;if(i===f0)return e.RED;if(i===Qh)return e.RED_INTEGER;if(i===d0)return e.RG;if(i===jh)return e.RG_INTEGER;if(i===$h)return e.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(r===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tf||i===ef||i===nf||i===sf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===tf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ef)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===af||i===rf||i===of)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===af||i===rf)return r===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===of)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lf||i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===yf||i===_f||i===xf||i===Mf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===lf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ff)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===df)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_f)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sf||i===bf||i===Tf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Sf)return r===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ef||i===Af||i===wf||i===Cf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ef)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Af)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var KC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JC=`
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

}`,B0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new sc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new jn({vertexShader:KC,fragmentShader:JC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mn(new ac(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},z0=class extends ms{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null,b=typeof XRWebGLBinding<"u",m=new B0,h={},y=n.getContextAttributes(),_=null,M=null,x=[],T=[],C=new ue,U=null,A=new _n;A.viewport=new Ge;let S=new _n;S.viewport=new Ge;let R=[A,S],P=new Ph,H=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=x[nt];return lt===void 0&&(lt=new go,x[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=x[nt];return lt===void 0&&(lt=new go,x[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=x[nt];return lt===void 0&&(lt=new go,x[nt]=lt),lt.getHandSpace()};function Y(nt){let lt=T.indexOf(nt.inputSource);if(lt===-1)return;let St=x[lt];St!==void 0&&(St.update(nt.inputSource,nt.frame,c||r),St.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<x.length;nt++){let lt=T[nt];lt!==null&&(T[nt]=null,x[nt].disconnect(lt))}H=null,z=null,m.reset();for(let nt in h)delete h[nt];t.setRenderTarget(_),p=null,f=null,d=null,s=null,M=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),y.xrCompatible!==!0&&await n.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ht=null,Bt=null;y.depth&&(Bt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=y.stencil?Mo:co,Ht=y.stencil?xo:ca);let Zt={colorFormat:n.RGBA8,depthFormat:Bt,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Hi(f.textureWidth,f.textureHeight,{format:mi,type:wi,depthTexture:new ic(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Hi(p.framebufferWidth,p.framebufferHeight,{format:mi,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(nt){for(let lt=0;lt<nt.removed.length;lt++){let St=nt.removed[lt],Ht=T.indexOf(St);Ht>=0&&(T[Ht]=null,x[Ht].disconnect(St))}for(let lt=0;lt<nt.added.length;lt++){let St=nt.added[lt],Ht=T.indexOf(St);if(Ht===-1){for(let Zt=0;Zt<x.length;Zt++)if(Zt>=T.length){T.push(St),Ht=Zt;break}else if(T[Zt]===null){T[Zt]=St,Ht=Zt;break}if(Ht===-1)break}let Bt=x[Ht];Bt&&Bt.connect(St)}}let W=new Z,Mt=new Z;function Tt(nt,lt,St){W.setFromMatrixPosition(lt.matrixWorld),Mt.setFromMatrixPosition(St.matrixWorld);let Ht=W.distanceTo(Mt),Bt=lt.projectionMatrix.elements,Zt=St.projectionMatrix.elements,Ne=Bt[14]/(Bt[10]-1),N=Bt[14]/(Bt[10]+1),ve=(Bt[9]+1)/Bt[5],Gt=(Bt[9]-1)/Bt[5],Pt=(Bt[8]-1)/Bt[0],Rt=(Zt[8]+1)/Zt[0],fe=Ne*Pt,Ut=Ne*Rt,kt=Ht/(-Pt+Rt),Ee=kt*-Pt;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ee),nt.translateZ(kt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Bt[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Se=Ne+kt,D=N+kt,E=fe-Ee,k=Ut+(Ht-Ee),et=ve*N/D*Se,ct=Gt*N/D*Se;nt.projectionMatrix.makePerspective(E,k,et,ct,Se,D),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function gt(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let lt=nt.near,St=nt.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),P.near=S.near=A.near=lt,P.far=S.far=A.far=St,(H!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,z=P.far),P.layers.mask=nt.layers.mask|6,A.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let Ht=nt.parent,Bt=P.cameras;gt(P,Ht);for(let Zt=0;Zt<Bt.length;Zt++)gt(Bt[Zt],Ht);Bt.length===2?Tt(P,A,S):P.projectionMatrix.copy(A.projectionMatrix),Xt(nt,P,Ht)};function Xt(nt,lt,St){St===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(St.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=uo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(nt){return h[nt]};let Ft=null;function jt(nt,lt){if(u=lt.getViewerPose(c||r),g=lt,u!==null){let St=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ht=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Ht=!0);for(let N=0;N<St.length;N++){let ve=St[N],Gt=null;if(p!==null)Gt=p.getViewport(ve);else{let Rt=d.getViewSubImage(f,ve);Gt=Rt.viewport,N===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let Pt=R[N];Pt===void 0&&(Pt=new _n,Pt.layers.enable(N),Pt.viewport=new Ge,R[N]=Pt),Pt.matrix.fromArray(ve.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ve.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),N===0&&(P.matrix.copy(Pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ht===!0&&P.cameras.push(Pt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let N=d.getDepthInformation(St[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Bt&&Bt.includes("camera-access")&&b){t.state.unbindTexture(),d=i.getBinding();for(let N=0;N<St.length;N++){let ve=St[N].camera;if(ve){let Gt=h[ve];Gt||(Gt=new sc,h[ve]=Gt);let Pt=d.getCameraImage(ve);Gt.sourceTexture=Pt}}}}for(let St=0;St<x.length;St++){let Ht=T[St],Bt=x[St];Ht!==null&&Bt!==void 0&&Bt.update(Ht,lt,c||r)}Ft&&Ft(nt,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Yt=new fM;Yt.setAnimationLoop(jt),this.setAnimationLoop=function(nt){Ft=nt},this.dispose=function(){}}},Ya=new Ai,QC=new Ye;function jC(e,t){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,M0(e)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,y,_,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?a(m,h):h.isMeshToonMaterial?(a(m,h),d(m,h)):h.isMeshPhongMaterial?(a(m,h),u(m,h)):h.isMeshStandardMaterial?(a(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(a(m,h),g(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),b(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,y,_):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Rn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Rn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let y=t.get(h),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,Ya.copy(M),Ya.x*=-1,Ya.y*=-1,Ya.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ya.y*=-1,Ya.z*=-1),m.envMapRotation.value.setFromMatrix4(QC.makeRotationFromEuler(Ya)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,y,_){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*y,m.scale.value=_*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,y){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Rn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function b(m,h){let y=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $C(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let M=_.program;i.uniformBlockBinding(y,M)}function c(y,_){let M=s[y.id];M===void 0&&(g(y),M=u(y),s[y.id]=M,y.addEventListener("dispose",m));let x=_.program;i.updateUBOMapping(y,x);let T=t.render.frame;a[y.id]!==T&&(f(y),a[y.id]=T)}function u(y){let _=d();y.__bindingPointIndex=_;let M=e.createBuffer(),x=y.__size,T=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,x,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,M),M}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],M=y.uniforms,x=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,C=M.length;T<C;T++){let U=Array.isArray(M[T])?M[T]:[M[T]];for(let A=0,S=U.length;A<S;A++){let R=U[A];if(p(R,T,A,x)===!0){let P=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],z=0;for(let Y=0;Y<H.length;Y++){let Q=H[Y],at=b(Q);typeof Q=="number"||typeof Q=="boolean"?(R.__data[0]=Q,e.bufferSubData(e.UNIFORM_BUFFER,P+z,R.__data)):Q.isMatrix3?(R.__data[0]=Q.elements[0],R.__data[1]=Q.elements[1],R.__data[2]=Q.elements[2],R.__data[3]=0,R.__data[4]=Q.elements[3],R.__data[5]=Q.elements[4],R.__data[6]=Q.elements[5],R.__data[7]=0,R.__data[8]=Q.elements[6],R.__data[9]=Q.elements[7],R.__data[10]=Q.elements[8],R.__data[11]=0):(Q.toArray(R.__data,z),z+=at.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,P,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,_,M,x){let T=y.value,C=_+"_"+M;if(x[C]===void 0)return typeof T=="number"||typeof T=="boolean"?x[C]=T:x[C]=T.clone(),!0;{let U=x[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return x[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(y){let _=y.uniforms,M=0,x=16;for(let C=0,U=_.length;C<U;C++){let A=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,R=A.length;S<R;S++){let P=A[S],H=Array.isArray(P.value)?P.value:[P.value];for(let z=0,Y=H.length;z<Y;z++){let Q=H[z],at=b(Q),W=M%x,Mt=W%at.boundary,Tt=W+Mt;M+=Mt,Tt!==0&&x-Tt<at.storage&&(M+=x-Tt),P.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=at.storage}}}let T=M%x;return T>0&&(M+=x-T),y.__size=M,y.__cache={},this}function b(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let M=r.indexOf(_.__bindingPointIndex);r.splice(M,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function h(){for(let y in s)e.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:h}}var Ao=class{constructor(t={}){let{canvas:n=z1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),b=new Int32Array(4),m=null,h=null,y=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,x=!1;this._outputColorSpace=wn;let T=0,C=0,U=null,A=-1,S=null,R=new Ge,P=new Ge,H=null,z=new ee(0),Y=0,Q=n.width,at=n.height,W=1,Mt=null,Tt=null,gt=new Ge(0,0,Q,at),Xt=new Ge(0,0,Q,at),Ft=!1,jt=new vo,Yt=!1,nt=!1,lt=new Ye,St=new Z,Ht=new Ge,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ne(){return U===null?W:1}let N=i;function ve(w,F){return n.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ht,!1),n.addEventListener("webglcontextrestored",bt,!1),n.addEventListener("webglcontextcreationerror",rt,!1),N===null){let F="webgl2";if(N=ve(F,w),N===null)throw ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Pt,Rt,fe,Ut,kt,Ee,Se,D,E,k,et,ct,$,zt,_t,B,tt,j,mt,At,xt,pt,Lt;function O(){Gt=new v2(N),Gt.init(),xt=new ZC(N,Gt),Pt=new u2(N,Gt,t,xt),Rt=new qC(N,Gt),Pt.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),fe=new x2(N),Ut=new NC,kt=new YC(N,Gt,Rt,Ut,Pt,xt,fe),Ee=new f2(M),Se=new g2(M),D=new AE(N),pt=new l2(N,D),E=new y2(N,D,fe,pt),k=new S2(N,E,D,fe),j=new M2(N,Pt,kt),_t=new h2(Ut),et=new LC(M,Ee,Se,Gt,Pt,pt,_t),ct=new jC(M,Ut),$=new OC,zt=new VC(Gt),tt=new o2(M,Ee,Se,Rt,k,p,l),B=new XC(M,k,Pt),Lt=new $C(N,fe,Pt,Rt),mt=new c2(N,Gt,fe),At=new _2(N,Gt,fe),fe.programs=et.programs,M.capabilities=Pt,M.extensions=Gt,M.properties=Ut,M.renderLists=$,M.shadowMap=B,M.state=Rt,M.info=fe}O();let st=new z0(M,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(Q,at,!1))},this.getSize=function(w){return w.set(Q,at)},this.setSize=function(w,F,K=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,at=F,n.width=Math.floor(w*W),n.height=Math.floor(F*W),K===!0&&(n.style.width=w+"px",n.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Q*W,at*W).floor()},this.setDrawingBufferSize=function(w,F,K){Q=w,at=F,W=K,n.width=Math.floor(w*K),n.height=Math.floor(F*K),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(gt)},this.setViewport=function(w,F,K,J){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,F,K,J),Rt.viewport(R.copy(gt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,F,K,J){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,F,K,J),Rt.scissor(P.copy(Xt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){Rt.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){Tt=w},this.getClearColor=function(w){return w.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,K=!0){let J=0;if(w){let V=!1;if(U!==null){let yt=U.texture.format;V=yt===$h||yt===jh||yt===Qh}if(V){let yt=U.texture.type,v=yt===wi||yt===ca||yt===yo||yt===xo||yt===Kh||yt===Jh,L=tt.getClearColor(),I=tt.getClearAlpha(),X=L.r,G=L.g,q=L.b;v?(g[0]=X,g[1]=G,g[2]=q,g[3]=I,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=X,b[1]=G,b[2]=q,b[3]=I,N.clearBufferiv(N.COLOR,0,b))}else J|=N.COLOR_BUFFER_BIT}F&&(J|=N.DEPTH_BUFFER_BIT),K&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ht,!1),n.removeEventListener("webglcontextrestored",bt,!1),n.removeEventListener("webglcontextcreationerror",rt,!1),tt.dispose(),$.dispose(),zt.dispose(),Ut.dispose(),Ee.dispose(),Se.dispose(),k.dispose(),pt.dispose(),Lt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ae),st.removeEventListener("sessionend",_c),ki.stop()};function ht(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let w=fe.autoReset,F=B.enabled,K=B.autoUpdate,J=B.needsUpdate,V=B.type;O(),fe.autoReset=w,B.enabled=F,B.autoUpdate=K,B.needsUpdate=J,B.type=V}function rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){let F=w.target;F.removeEventListener("dispose",it),Ct(F)}function Ct(w){Wt(w),Ut.remove(w)}function Wt(w){let F=Ut.get(w).programs;F!==void 0&&(F.forEach(function(K){et.releaseProgram(K)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,K,J,V,yt){F===null&&(F=Bt);let v=V.isMesh&&V.matrixWorld.determinant()<0,L=tr(w,F,K,J,V);Rt.setMaterial(J,v);let I=K.index,X=1;if(J.wireframe===!0){if(I=E.getWireframeAttribute(K),I===void 0)return;X=2}let G=K.drawRange,q=K.attributes.position,vt=G.start*X,dt=(G.start+G.count)*X;yt!==null&&(vt=Math.max(vt,yt.start*X),dt=Math.min(dt,(yt.start+yt.count)*X)),I!==null?(vt=Math.max(vt,0),dt=Math.min(dt,I.count)):q!=null&&(vt=Math.max(vt,0),dt=Math.min(dt,q.count));let Et=dt-vt;if(Et<0||Et===1/0)return;pt.setup(V,J,L,K,I);let It,Ot=mt;if(I!==null&&(It=D.get(I),Ot=At,Ot.setIndex(It)),V.isMesh)J.wireframe===!0?(Rt.setLineWidth(J.wireframeLinewidth*Ne()),Ot.setMode(N.LINES)):Ot.setMode(N.TRIANGLES);else if(V.isLine){let ft=J.linewidth;ft===void 0&&(ft=1),Rt.setLineWidth(ft*Ne()),V.isLineSegments?Ot.setMode(N.LINES):V.isLineLoop?Ot.setMode(N.LINE_LOOP):Ot.setMode(N.LINE_STRIP)}else V.isPoints?Ot.setMode(N.POINTS):V.isSprite&&Ot.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ft=V._multiDrawStarts,Nt=V._multiDrawCounts,Dt=V._multiDrawCount,Vt=I?D.get(I).bytesPerElement:1,de=Ut.get(J).currentProgram.getUniforms();for(let te=0;te<Dt;te++)de.setValue(N,"_gl_DrawID",te),Ot.render(ft[te]/Vt,Nt[te])}else if(V.isInstancedMesh)Ot.renderInstances(vt,Et,V.count);else if(K.isInstancedBufferGeometry){let ft=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nt=Math.min(K.instanceCount,ft);Ot.renderInstances(vt,Et,Nt)}else Ot.render(vt,Et)};function ye(w,F,K){w.transparent===!0&&w.side===Pn&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,xs(w,F,K),w.side=ps,w.needsUpdate=!0,xs(w,F,K),w.side=Pn):xs(w,F,K)}this.compile=function(w,F,K=null){K===null&&(K=w),h=zt.get(K),h.init(F),_.push(h),K.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),w!==K&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();let J=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let v=0;v<yt.length;v++){let L=yt[v];ye(L,K,V),J.add(L)}else ye(yt,K,V),J.add(yt)}),h=_.pop(),J},this.compileAsync=function(w,F,K=null){let J=this.compile(w,F,K);return new Promise(V=>{function yt(){if(J.forEach(function(v){Ut.get(v).currentProgram.isReady()&&J.delete(v)}),J.size===0){V(w);return}setTimeout(yt,10)}Gt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let oe=null;function vi(w){oe&&oe(w)}function Ae(){ki.stop()}function _c(){ki.start()}let ki=new fM;ki.setAnimationLoop(vi),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(w){oe=w,st.setAnimationLoop(w),w===null?ki.stop():ki.start()},st.addEventListener("sessionstart",Ae),st.addEventListener("sessionend",_c),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,F,U),h=zt.get(w,_.length),h.init(F),_.push(h),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),jt.setFromProjectionMatrix(lt,Ti,F.reversedDepth),nt=this.localClippingEnabled,Yt=_t.init(this.clippingPlanes,nt),m=$.get(w,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){let yt=M.xr.getDepthSensingMesh();yt!==null&&un(yt,F,-1/0,M.sortObjects)}un(w,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Mt,Tt),Zt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Zt&&tt.addToRenderList(m,w),this.info.render.frame++,Yt===!0&&_t.beginShadows();let K=h.state.shadowsArray;B.render(K,w,F),Yt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,V=m.transmissive;if(h.setupLights(),F.isArrayCamera){let yt=F.cameras;if(V.length>0)for(let v=0,L=yt.length;v<L;v++){let I=yt[v];$a(J,V,w,I)}Zt&&tt.render(w);for(let v=0,L=yt.length;v<L;v++){let I=yt[v];Xi(m,w,I,I.viewport)}}else V.length>0&&$a(J,V,w,F),Zt&&tt.render(w),Xi(m,w,F);U!==null&&C===0&&(kt.updateMultisampleRenderTarget(U),kt.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,F),pt.resetDefaultState(),A=-1,S=null,_.pop(),_.length>0?(h=_[_.length-1],Yt===!0&&_t.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function un(w,F,K,J){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||jt.intersectsSprite(w)){J&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(lt);let v=k.update(w),L=w.material;L.visible&&m.push(w,v,L,K,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||jt.intersectsObject(w))){let v=k.update(w),L=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(v.boundingSphere===null&&v.computeBoundingSphere(),Ht.copy(v.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(lt)),Array.isArray(L)){let I=v.groups;for(let X=0,G=I.length;X<G;X++){let q=I[X],vt=L[q.materialIndex];vt&&vt.visible&&m.push(w,v,vt,K,Ht.z,q)}}else L.visible&&m.push(w,v,L,K,Ht.z,null)}}let yt=w.children;for(let v=0,L=yt.length;v<L;v++)un(yt[v],F,K,J)}function Xi(w,F,K,J){let V=w.opaque,yt=w.transmissive,v=w.transparent;h.setupLightsView(K),Yt===!0&&_t.setGlobalState(M.clippingPlanes,K),J&&Rt.viewport(R.copy(J)),V.length>0&&ua(V,F,K),yt.length>0&&ua(yt,F,K),v.length>0&&ua(v,F,K),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function $a(w,F,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[J.id]===void 0&&(h.state.transmissionRenderTarget[J.id]=new Hi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?_o:wi,minFilter:la,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let yt=h.state.transmissionRenderTarget[J.id],v=J.viewport||R;yt.setSize(v.z*M.transmissionResolutionScale,v.w*M.transmissionResolutionScale);let L=M.getRenderTarget(),I=M.getActiveCubeFace(),X=M.getActiveMipmapLevel();M.setRenderTarget(yt),M.getClearColor(z),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),Zt&&tt.render(K);let G=M.toneMapping;M.toneMapping=ys;let q=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),h.setupLightsView(J),Yt===!0&&_t.setGlobalState(M.clippingPlanes,J),ua(w,K,J),kt.updateMultisampleRenderTarget(yt),kt.updateRenderTargetMipmap(yt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let dt=0,Et=F.length;dt<Et;dt++){let It=F[dt],Ot=It.object,ft=It.geometry,Nt=It.material,Dt=It.group;if(Nt.side===Pn&&Ot.layers.test(J.layers)){let Vt=Nt.side;Nt.side=Rn,Nt.needsUpdate=!0,Ci(Ot,K,J,ft,Nt,Dt),Nt.side=Vt,Nt.needsUpdate=!0,vt=!0}}vt===!0&&(kt.updateMultisampleRenderTarget(yt),kt.updateRenderTargetMipmap(yt))}M.setRenderTarget(L,I,X),M.setClearColor(z,Y),q!==void 0&&(J.viewport=q),M.toneMapping=G}function ua(w,F,K){let J=F.isScene===!0?F.overrideMaterial:null;for(let V=0,yt=w.length;V<yt;V++){let v=w[V],L=v.object,I=v.geometry,X=v.group,G=v.material;G.allowOverride===!0&&J!==null&&(G=J),L.layers.test(K.layers)&&Ci(L,F,K,I,G,X)}}function Ci(w,F,K,J,V,yt){w.onBeforeRender(M,F,K,J,V,yt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(M,F,K,J,w,yt),V.transparent===!0&&V.side===Pn&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,M.renderBufferDirect(K,F,J,V,w,yt),V.side=ps,V.needsUpdate=!0,M.renderBufferDirect(K,F,J,V,w,yt),V.side=Pn):M.renderBufferDirect(K,F,J,V,w,yt),w.onAfterRender(M,F,K,J,V,yt)}function xs(w,F,K){F.isScene!==!0&&(F=Bt);let J=Ut.get(w),V=h.state.lights,yt=h.state.shadowsArray,v=V.state.version,L=et.getParameters(w,V.state,yt,F,K),I=et.getProgramCacheKey(L),X=J.programs;J.environment=w.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(w.isMeshStandardMaterial?Se:Ee).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,X===void 0&&(w.addEventListener("dispose",it),X=new Map,J.programs=X);let G=X.get(I);if(G!==void 0){if(J.currentProgram===G&&J.lightsStateVersion===v)return Ro(w,L),G}else L.uniforms=et.getUniforms(w),w.onBeforeCompile(L,M),G=et.acquireProgram(L,I),X.set(I,G),J.uniforms=L.uniforms;let q=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(q.clippingPlanes=_t.uniform),Ro(w,L),J.needsLights=er(w),J.lightsStateVersion=v,J.needsLights&&(q.ambientLightColor.value=V.state.ambient,q.lightProbe.value=V.state.probe,q.directionalLights.value=V.state.directional,q.directionalLightShadows.value=V.state.directionalShadow,q.spotLights.value=V.state.spot,q.spotLightShadows.value=V.state.spotShadow,q.rectAreaLights.value=V.state.rectArea,q.ltc_1.value=V.state.rectAreaLTC1,q.ltc_2.value=V.state.rectAreaLTC2,q.pointLights.value=V.state.point,q.pointLightShadows.value=V.state.pointShadow,q.hemisphereLights.value=V.state.hemi,q.directionalShadowMap.value=V.state.directionalShadowMap,q.directionalShadowMatrix.value=V.state.directionalShadowMatrix,q.spotShadowMap.value=V.state.spotShadowMap,q.spotLightMatrix.value=V.state.spotLightMatrix,q.spotLightMap.value=V.state.spotLightMap,q.pointShadowMap.value=V.state.pointShadowMap,q.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=G,J.uniformsList=null,G}function Co(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Eo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Ro(w,F){let K=Ut.get(w);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function tr(w,F,K,J,V){F.isScene!==!0&&(F=Bt),kt.resetTextureUnits();let yt=F.fog,v=J.isMeshStandardMaterial?F.environment:null,L=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fa,I=(J.isMeshStandardMaterial?Se:Ee).get(J.envMap||v),X=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,G=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),q=!!K.morphAttributes.position,vt=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color,Et=ys;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Et=M.toneMapping);let It=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ot=It!==void 0?It.length:0,ft=Ut.get(J),Nt=h.state.lights;if(Yt===!0&&(nt===!0||w!==S)){let pe=w===S&&J.id===A;_t.setState(J,w,pe)}let Dt=!1;J.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Nt.state.version||ft.outputColorSpace!==L||V.isBatchedMesh&&ft.batching===!1||!V.isBatchedMesh&&ft.batching===!0||V.isBatchedMesh&&ft.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ft.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ft.instancing===!1||!V.isInstancedMesh&&ft.instancing===!0||V.isSkinnedMesh&&ft.skinning===!1||!V.isSkinnedMesh&&ft.skinning===!0||V.isInstancedMesh&&ft.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ft.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ft.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ft.instancingMorph===!1&&V.morphTexture!==null||ft.envMap!==I||J.fog===!0&&ft.fog!==yt||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==_t.numPlanes||ft.numIntersection!==_t.numIntersection)||ft.vertexAlphas!==X||ft.vertexTangents!==G||ft.morphTargets!==q||ft.morphNormals!==vt||ft.morphColors!==dt||ft.toneMapping!==Et||ft.morphTargetsCount!==Ot)&&(Dt=!0):(Dt=!0,ft.__version=J.version);let Vt=ft.currentProgram;Dt===!0&&(Vt=xs(J,F,V));let de=!1,te=!1,Fe=!1,se=Vt.getUniforms(),le=ft.uniforms;if(Rt.useProgram(Vt.program)&&(de=!0,te=!0,Fe=!0),J.id!==A&&(A=J.id,te=!0),de||S!==w){Rt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),se.setValue(N,"projectionMatrix",w.projectionMatrix),se.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ce=se.map.cameraPosition;Ce!==void 0&&Ce.setValue(N,St.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&se.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&se.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,te=!0,Fe=!0)}if(V.isSkinnedMesh){se.setOptional(N,V,"bindMatrix"),se.setOptional(N,V,"bindMatrixInverse");let pe=V.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),se.setValue(N,"boneTexture",pe.boneTexture,kt))}V.isBatchedMesh&&(se.setOptional(N,V,"batchingTexture"),se.setValue(N,"batchingTexture",V._matricesTexture,kt),se.setOptional(N,V,"batchingIdTexture"),se.setValue(N,"batchingIdTexture",V._indirectTexture,kt),se.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&se.setValue(N,"batchingColorTexture",V._colorsTexture,kt));let we=K.morphAttributes;if((we.position!==void 0||we.normal!==void 0||we.color!==void 0)&&j.update(V,K,Vt),(te||ft.receiveShadow!==V.receiveShadow)&&(ft.receiveShadow=V.receiveShadow,se.setValue(N,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(le.envMap.value=I,le.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(le.envMapIntensity.value=F.environmentIntensity),te&&(se.setValue(N,"toneMappingExposure",M.toneMappingExposure),ft.needsLights&&xc(le,Fe),yt&&J.fog===!0&&ct.refreshFogUniforms(le,yt),ct.refreshMaterialUniforms(le,J,W,at,h.state.transmissionRenderTarget[w.id]),Eo.upload(N,Co(ft),le,kt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Eo.upload(N,Co(ft),le,kt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&se.setValue(N,"center",V.center),se.setValue(N,"modelViewMatrix",V.modelViewMatrix),se.setValue(N,"normalMatrix",V.normalMatrix),se.setValue(N,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let pe=J.uniformsGroups;for(let Ce=0,He=pe.length;Ce<He;Ce++){let ae=pe[Ce];Lt.update(ae,Vt),Lt.bind(ae,Vt)}}return Vt}function xc(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function er(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,F,K){let J=Ut.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=F,Ut.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let K=Ut.get(w);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0};let Do=N.createFramebuffer();this.setRenderTarget=function(w,F=0,K=0){U=w,T=F,C=K;let J=!0,V=null,yt=!1,v=!1;if(w){let I=Ut.get(w);if(I.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(I.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(I.__hasExternalTextures)kt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let q=w.depthTexture;if(I.__boundDepthTexture!==q){if(q!==null&&Ut.has(q)&&(w.width!==q.image.width||w.height!==q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let X=w.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(v=!0);let G=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(G[F])?V=G[F][K]:V=G[F],yt=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?V=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(G)?V=G[K]:V=G,R.copy(w.viewport),P.copy(w.scissor),H=w.scissorTest}else R.copy(gt).multiplyScalar(W).floor(),P.copy(Xt).multiplyScalar(W).floor(),H=Ft;if(K!==0&&(V=Do),Rt.bindFramebuffer(N.FRAMEBUFFER,V)&&J&&Rt.drawBuffers(w,V),Rt.viewport(R),Rt.scissor(P),Rt.setScissorTest(H),yt){let I=Ut.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,I.__webglTexture,K)}else if(v){let I=F;for(let X=0;X<w.textures.length;X++){let G=Ut.get(w.textures[X]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+X,G.__webglTexture,K,I)}}else if(w!==null&&K!==0){let I=Ut.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,I.__webglTexture,K)}A=-1},this.readRenderTargetPixels=function(w,F,K,J,V,yt,v,L=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&v!==void 0&&(I=I[v]),I){Rt.bindFramebuffer(N.FRAMEBUFFER,I);try{let X=w.textures[L],G=X.format,q=X.type;if(!Pt.textureFormatReadable(G)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-J&&K>=0&&K<=w.height-V&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(F,K,J,V,xt.convert(G),xt.convert(q),yt))}finally{let X=U!==null?Ut.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(w,F,K,J,V,yt,v,L=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&v!==void 0&&(I=I[v]),I)if(F>=0&&F<=w.width-J&&K>=0&&K<=w.height-V){Rt.bindFramebuffer(N.FRAMEBUFFER,I);let X=w.textures[L],G=X.format,q=X.type;if(!Pt.textureFormatReadable(G))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.bufferData(N.PIXEL_PACK_BUFFER,yt.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(F,K,J,V,xt.convert(G),xt.convert(q),0);let dt=U!==null?Ut.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,dt);let Et=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await F1(N,Et,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,vt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,yt),N.deleteBuffer(vt),N.deleteSync(Et),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,K=0){let J=Math.pow(2,-K),V=Math.floor(w.image.width*J),yt=Math.floor(w.image.height*J),v=F!==null?F.x:0,L=F!==null?F.y:0;kt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,K,0,0,v,L,V,yt),Rt.unbindTexture()};let Uo=N.createFramebuffer(),Lo=N.createFramebuffer();this.copyTextureToTexture=function(w,F,K=null,J=null,V=0,yt=null){yt===null&&(V!==0?(ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=V,V=0):yt=0);let v,L,I,X,G,q,vt,dt,Et,It=w.isCompressedTexture?w.mipmaps[yt]:w.image;if(K!==null)v=K.max.x-K.min.x,L=K.max.y-K.min.y,I=K.isBox3?K.max.z-K.min.z:1,X=K.min.x,G=K.min.y,q=K.isBox3?K.min.z:0;else{let we=Math.pow(2,-V);v=Math.floor(It.width*we),L=Math.floor(It.height*we),w.isDataArrayTexture?I=It.depth:w.isData3DTexture?I=Math.floor(It.depth*we):I=1,X=0,G=0,q=0}J!==null?(vt=J.x,dt=J.y,Et=J.z):(vt=0,dt=0,Et=0);let Ot=xt.convert(F.format),ft=xt.convert(F.type),Nt;F.isData3DTexture?(kt.setTexture3D(F,0),Nt=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),Nt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let Dt=N.getParameter(N.UNPACK_ROW_LENGTH),Vt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),de=N.getParameter(N.UNPACK_SKIP_PIXELS),te=N.getParameter(N.UNPACK_SKIP_ROWS),Fe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,X),N.pixelStorei(N.UNPACK_SKIP_ROWS,G),N.pixelStorei(N.UNPACK_SKIP_IMAGES,q);let se=w.isDataArrayTexture||w.isData3DTexture,le=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let we=Ut.get(w),pe=Ut.get(F),Ce=Ut.get(we.__renderTarget),He=Ut.get(pe.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Ce.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ae=0;ae<I;ae++)se&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,V,q+ae),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,yt,Et+ae)),N.blitFramebuffer(X,G,v,L,vt,dt,v,L,N.DEPTH_BUFFER_BIT,N.NEAREST);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ut.has(w)){let we=Ut.get(w),pe=Ut.get(F);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Uo),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Lo);for(let Ce=0;Ce<I;Ce++)se?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,V,q+Ce):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,V),le?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.__webglTexture,yt,Et+Ce):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,yt),V!==0?N.blitFramebuffer(X,G,v,L,vt,dt,v,L,N.COLOR_BUFFER_BIT,N.NEAREST):le?N.copyTexSubImage3D(Nt,yt,vt,dt,Et+Ce,X,G,v,L):N.copyTexSubImage2D(Nt,yt,vt,dt,X,G,v,L);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else le?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Nt,yt,vt,dt,Et,v,L,I,Ot,ft,It.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,yt,vt,dt,Et,v,L,I,Ot,It.data):N.texSubImage3D(Nt,yt,vt,dt,Et,v,L,I,Ot,ft,It):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,yt,vt,dt,v,L,Ot,ft,It.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,yt,vt,dt,It.width,It.height,Ot,It.data):N.texSubImage2D(N.TEXTURE_2D,yt,vt,dt,v,L,Ot,ft,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe),yt===0&&F.generateMipmaps&&N.generateMipmap(Nt),Rt.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,Rt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var If=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],gi={...Object.fromEntries(If.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},H0="quiet-sea-settings-v4";function yM(){try{let e=JSON.parse(localStorage.getItem(H0)||"null");return!e||typeof e!="object"?{...gi}:{...Object.fromEntries(If.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:gi.outlineColor}}catch{return{...gi}}}var _M=`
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
`,Of=class{constructor(){this.renderer=new Ao({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=wn,this.camera=new _n(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Ha;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,u=c+1;s.push(o,c,l,l,c,u)}this.geometry=new di,this.geometry.setAttribute("position",new hi(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:gi.blockSize},uCohesion:{value:gi.cohesion},uDarkAmount:{value:gi.darkAmount},uCreamAmount:{value:gi.creamAmount},uOutline:{value:gi.outline},uOutlineColor:{value:new Z(241/255,213/255,156/255)},uResolution:{value:new ue(1440,900)}},this.material=new jn({uniforms:this.uniforms,side:Pn,transparent:!0,vertexShader:_M+`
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
        }`,fragmentShader:_M+`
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
        }`}),this.mesh=new Mn(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...gi},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let u=this.uniforms;u.uTime.value=s.elapsed,u.uWind.value=s.wind,u.uDay.value=s.time,u.uCloud.value=s.cloud,u.uHeight.value=this.settings.height,u.uLength.value=this.settings.length,u.uGlint.value=this.settings.glint,u.uBlockSize.value=this.settings.blockSize,u.uCohesion.value=this.settings.cohesion,u.uDarkAmount.value=this.settings.darkAmount,u.uCreamAmount.value=this.settings.creamAmount,u.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;u.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var Pf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],Ja={...Object.fromEntries(Pf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},V0="quiet-sea-paper-v1";function xM(){try{let e=JSON.parse(localStorage.getItem(V0)||"null");if(!e||typeof e!="object")return{...Ja};let t=Object.fromEntries(Pf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ja[n];return t}catch{return{...Ja}}}var Bf=class{constructor(){this.settings={...Ja},this.renderer=new Ao({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pi,this.scene=new Ha,this.camera=new Ga(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new uc(16777215,.65),this.scene.add(this.ambient),this.light=new cc(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new ee,front:new ee,mix:new ee}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new di,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let f=i*2+d;o.push(f,f+i,f+1,f+1,f+i,f+i+1)}a.setAttribute("position",new xn(r,3).setUsage(g0)),a.setIndex(o);let l=new xn(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new rc({color:16777215,side:Pn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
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
        `)};let u=new Mn(a,c);u.renderOrder=s,u.castShadow=s>0,u.receiveShadow=!0,u.frustumCulled=!1,this.scene.add(u),this.sheets.push({mesh:u,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,u=t.canvas.height,d=Math.min(1,1920/c),f=Math.round(c*d),p=Math.round(u*d);if(f!==this.width||p!==this.height){this.width=f,this.height=p,this.renderer.setSize(f,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let M=this.light.shadow.camera;M.left=-n*.8,M.right=n*.8,M.top=800,M.bottom=-800,M.updateProjectionMatrix()}let g=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=g*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let b=_0.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-b*.25,1-b*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,h=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,y=i/2+24+h+20*m;this.contactContour=[];let _=(M,x)=>Math.sin(M*(4.2+x*.32)+x*1.87+this.clock*.35)*.65+Math.sin(M*9.1-x*.8-this.clock*.22)*.22+Math.sin(M*2.1+x)*.3;for(let M=0;M<r;M++){let x=this.sheets[M],T=M/(r-1),C=M*(a.thickness+3),U=x.geometry.attributes.position;for(let A=0;A<=o;A++){let S=A/o*2-1,R=S*(n/2+65),P;if(M===0)P=i*.39+(Math.sin(S*3.9+this.clock*.22)*19+Math.sin(S*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(M===1)P=(i*.39+y)*.5+(_(S,M)-_(0,M))*13*a.amplitude,P-=Math.pow(Math.abs(S),1.7)*a.curvature*20;else{let Y=(M-2)/Math.max(1,r-3),Q=y+Math.pow(Y,1.08)*(i-y+65)*a.spacing,at=Math.pow(Math.abs(S),1.7)*a.curvature*(28+Y*110),W=(_(S,M)-_(0,M))*(17+Y*32)*a.amplitude*(1+s.wind*.45);P=Q-at+W,M===2&&this.contactContour.push([R+n/2,P])}let H=x.geometry.attributes.paperPattern,z=R+M*19;H.setXY(A,z,0),H.setXY(l+A,z,i+150-P),H.setXY(l*2+A,z,0),H.setXY(l*3+A,z,0),U.setXYZ(A,R,-P,C),U.setXYZ(l+A,R,-i-150,C),U.setXYZ(l*2+A,R,-P,C),U.setXYZ(l*3+A,R,-P,C-a.thickness)}U.needsUpdate=!0,x.geometry.attributes.paperPattern.needsUpdate=!0,x.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,T),this.colors.mix.multiplyScalar(1-b*.57-s.cloud*.12),x.material.color.copy(this.colors.mix),x.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var zf=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Qa={...Object.fromEntries(zf.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},G0="quiet-sea-mineral-bands-v1";function MM(){try{let e=JSON.parse(localStorage.getItem(G0)||"null");if(!e||typeof e!="object")return{...Qa};let t=Object.fromEntries(zf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Qa[n];return t}catch{return{...Qa}}}var Bn=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},SM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),yc=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),bM=(e,t=1)=>`rgba(${e.join(",")},${t})`,Ff=class{constructor(){this.settings={...Qa},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=Bn(a+43)*t,o=Bn(a+971)*n,l=.4+Bn(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*Bn(a+136))}for(let a=0;a<t*n/1100;a++){let r=Bn(a+727)*t,o=Bn(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(Bn(a*19+l)-.5)*13,o+(Bn(a*23+l+74)-.5)*10,.7+Bn(l+a)*2,.6+Bn(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,u=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=SM(a.waterColor),f=SM(a.threadColor),p=[d,yc(d,[88,135,162],.57),yc(d,f,.24),yc(d,f,.57),f].map(m=>yc(m,[17,45,59],u*.63+s.cloud*.055)),g=[0,.075,.225,.445,.74],b=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let h=Math.sin(c*.7+m*1.6)*l*.008,y=o+l*Math.pow(g[m],1/a.height),_=l*b[m]*(.5+a.length*.5),M=(m%2?1:-1)*l*.012*a.transparency,x=y-_*.5+h,T=y+_*.5+h,C=l*(.012+m*.009)*a.height*(1+s.wind*.2),U=S=>{let R=S/n,P=R*(6.5+a.length*1.3);return x+(T-x)*R+M*Math.sin(R*3)+C*(Math.sin(P-c*1.4+m*1.35)+.22*Math.sin(P*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,U(-8));for(let S=0;S<=n+8;S+=6)t.lineTo(S,U(S));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=bM(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let A=Math.round(n*l/2600*a.density/50);for(let S=0;S<A;S++){let R=Bn(S+m*523)*n,P=o+Bn(S+m*922+48)*l;t.fillStyle=bM(yc(p[m],[193,206,179],.24),.16);let H=1+Bn(S+683)*3;t.fillRect(R,P,H,1+Bn(S+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Hf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],ja={...Object.fromEntries(Hf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},k0="quiet-sea-gold-ink-v1";function TM(){try{let e=JSON.parse(localStorage.getItem(k0)||"null");if(!e||typeof e!="object")return{...ja};let t=Object.fromEntries(Hf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:ja[n];return t}catch{return{...ja}}}var Qe=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},EM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),AM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),Vf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...ja},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=Qe(a+23)*t,o=Qe(a+492)*n,l=.3+Qe(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+Qe(a+172)))}for(let a=0;a<t*n/230;a++){let r=Qe(a+715)*t,o=Qe(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+Qe(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+Qe(a+192)*5,o+(Qe(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,u=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=AM(EM(a.baseColor),[5,22,52],u*.53),f=AM(EM(a.lineColor),[204,170,96],u*.2),p=(T=1)=>`rgba(${f.join(",")},${T})`,g=T=>l+Math.min(31,c*.048)*a.height*(Math.sin(T/Math.max(400,n)*9+o*.14)+.38*Math.sin(T/Math.max(400,n)*19-.7))+Math.sin(T*.075)*.65,b=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(T,C)=>{for(let U of b){let A=(T-U.x)/U.rx,S=(C-U.y)/U.ry,R=A*A+S*S,P=(2.65+.13*Math.sin(o*.2+U.seed))*Math.exp(-R*.65),H=Math.cos(P),z=Math.sin(P);T=U.x+(A*H-S*z)*U.rx,C=U.y+(A*z+S*H)*U.ry}return[T,C]},h=(T,C)=>{if(T.length<2)return;let U=T.map((A,S)=>{let R=T[Math.max(0,S-1)],P=T[Math.min(T.length-1,S+1)],H=P[0]-R[0],z=P[1]-R[1],Y=Math.hypot(H,z)||1;return[-z/Y,H/Y]});t.fillStyle=p(C),t.beginPath();for(let A=0;A<T.length;A++){let[S,R,P]=T[A],[H,z]=U[A];A===0?t.moveTo(S+H*P,R+z*P):t.lineTo(S+H*P,R+z*P)}for(let A=T.length-1;A>=0;A--){let[S,R,P]=T[A],[H,z]=U[A];t.lineTo(S-H*P,R-z*P)}t.closePath(),t.fill()},y=(T,C)=>{let U=(T-n*.5)/Math.max(500,n)*8/a.length,A=Math.min(.145,.105*a.height*(1+s.wind*.2)),S=c*A*(.35+.65*C),R=C*3.2+.3*Math.sin(C*4);return g(T)+C*(i-g(T))+S*(Math.sin(U+o*.28+R)+.32*Math.sin(U*1.65-o*.17-C*2)+.09*Math.sin(U*5.7+C*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,g(0));for(let T=0;T<=n+8;T+=5)t.lineTo(T,g(T));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let _=Math.round(a.density);for(let T=-2;T<_+3;T++){let C=(T+.8*Qe(T+75))/_,U=Qe(T+153)*6.283,A=(.4+Qe(T+941)*.33)*(1-s.cloud*.12),S=(.45+a.width*2.15)*(.6+.4*Math.max(0,C))*(.6+Qe(T+623)),R=z=>y(z,C)+Math.sin(z*.1+U)*.65+Math.sin(z*.43+T)*.32,P=[],H=()=>{if(P.length<2){P=[];return}h(P,A*(.5+.5*Qe(P[0][0]+T*331))),P=[]};for(let z=-8;z<=n+8;z+=3){let Y=Math.floor((z+8)/Math.max(13,n/49));if(Qe(T*137+Y)>.82){H();continue}let Q=.05+1.35*Math.pow(.5+.5*Math.sin(z*.023+U),2.1)+.32*Qe(Math.floor(z/3)+T*739),[at,W]=m(z,R(z));P.push([at,W,Math.max(.08,S*Q*.5)])}H()}let M=Math.round(a.spectrum*n*c/10500);for(let T=0;T<M;T++){let C=(.02+.96*Qe(T+1923))*n,U=.025+.95*Qe(T+836),[A,S]=m(C,y(C,U)),R=(2.2+Qe(T+418)*4.2)*(.65+.35*U),P=.78+.15*Math.sin(o*.65+T*3.7);t.fillStyle=p(P),t.beginPath(),t.moveTo(A,S-R*1.5),t.quadraticCurveTo(A+R*.2,S-R*.18,A+R*.75,S),t.quadraticCurveTo(A+R*.17,S+R*.2,A,S+R*1.5),t.quadraticCurveTo(A-R*.2,S+R*.2,A-R*.75,S),t.quadraticCurveTo(A-R*.18,S-R*.2,A,S-R*1.5),t.fill(),T%4===0&&(t.fillStyle=p(.45),t.fillRect(A+R*1.6,S+R,1,1))}let x=[];for(let T=0;T<=n+3;T+=3){if(Qe(Math.floor(T/19)+319)>.9){h(x,.8),x=[];continue}let C=.25+1.1*Math.pow(.5+.5*Math.sin(T*.028+.8),1.6);x.push([T,g(T)+.7,(.6+a.width*1.4)*C])}h(x,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var tR=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],eR=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],X0=tR.map((e,t)=>({title:e,works:eR.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var wM=Math.PI*2,ze=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},sn=(e,t,n)=>e.map((i,s)=>i+(t[s]-i)*n),Dn=(e,t=1)=>`rgba(${e.map(n=>Math.round(Math.max(0,Math.min(255,n)))).join(",")},${t})`,W0=(e,t,n)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)};function q0(e,t,n,i,s,a){let r=sn(i,[225,220,199],.35),o=sn(i,[0,0,0],.65);for(let l=0;l<t*n/s;l++){let c=.4+ze(l+40)*1.4;e.fillStyle=Dn(l%3?r:o,a*(.35+ze(l+14))),e.fillRect(ze(l+12)*t,ze(l+18)*n,c,c*.7)}}function nR(e,t,n,i,s){let a=[sn(s,[0,5,12],.3),sn(s,i,.11),sn(s,i,.24)],r=(c,u)=>({x:c,y:Math.sin(c*3.2+u*2)*.12+Math.cos(u*3-c)*.08,z:u}),o=c=>[t*.5+c.x/(c.z+1.5)*t*.78,n*(.25+.9/(c.z+1.5)-c.y*.21)];function l(c){let[u,d,f]=c,p=[d.x-u.x,d.y-u.y,d.z-u.z],g=[f.x-u.x,f.y-u.y,f.z-u.z],b=[p[1]*g[2]-p[2]*g[1],p[2]*g[0]-p[0]*g[2],p[0]*g[1]-p[1]*g[0]],m=Math.hypot(...b),h=Math.abs((-.4*b[0]+.8*b[1]+.45*b[2])/m);e.fillStyle=Dn(a[h>.84?2:h>.69?1:0]),e.beginPath(),c.forEach((y,_)=>{let[M,x]=o(y);_?e.lineTo(M,x):e.moveTo(M,x)}),e.closePath(),e.fill()}for(let c=47;c>=0;c--)for(let u=0;u<96;u++){let d=-2.4+u*4.8/96,f=d+4.8/96,p=c*2.6/48,g=p+2.6/48,b=r(d,p),m=r(f,p),h=r(f,g),y=r(d,g);l([b,m,h,y])}for(let c=0;c<4;c++){let u=t*(c*.32-.3);e.fillStyle=Dn(sn(s,i,.35),.12),e.beginPath(),e.moveTo(u,0),e.lineTo(u+t*.035,0),e.lineTo(u+t*.5,n),e.lineTo(u+t*.22,n),e.closePath(),e.fill()}}function iR(e,t,n,i,s){for(let a=0;a<5;a++){let r=o=>n*(.25+a*.16)+Math.sin(o/t*5+a*.85)*n*.042+Math.sin(o/t*11+a)*n*.014;e.save(),e.shadowColor=Dn(sn(s,[0,0,0],.8),.65),e.shadowBlur=7,e.shadowOffsetY=-4,e.beginPath(),e.moveTo(-10,n+10);for(let o=-10;o<=t+10;o+=8)e.lineTo(o,r(o));e.lineTo(t+10,n+10),e.closePath();for(let o=0;o<14;o++){let l=t*(o+.5)/14,c=r(l)+n*.05,u=Math.min(17,t*.018)*(.9+ze(o+a*31)*.2);if(o%3===1){e.save(),e.translate(l,c);for(let d=0;d<8;d++)e.save(),e.rotate(d*wM/8),e.moveTo(0,-u*.22),e.bezierCurveTo(u*.28,-u*.5,u*.28,-u*.88,0,-u),e.bezierCurveTo(-u*.28,-u*.88,-u*.28,-u*.5,0,-u*.22),e.closePath(),e.restore();e.moveTo(u*.12,0),e.arc(0,0,u*.12,0,wM),e.closePath(),e.restore()}else for(let d of[-1,1])e.save(),e.translate(l+d*u*.8,c),e.rotate(d*.55),e.moveTo(0,-u),e.bezierCurveTo(u*.8,-u*.4,u*.7,u*.45,0,u),e.bezierCurveTo(-u*.35,u*.2,-u*.35,-u*.5,0,-u),e.closePath(),e.restore()}e.fillStyle=Dn(sn(s,i,.23-a*.035)),e.fill("evenodd"),e.restore(),e.beginPath();for(let o=-10;o<=t+10;o+=6){let l=r(o);o===-10?e.moveTo(o,l):e.lineTo(o,l)}e.strokeStyle=Dn(sn(s,i,.48),.55),e.lineWidth=.8,e.stroke()}q0(e,t,n,s,170,.07)}function sR(e,t,n,i,s){q0(e,t,n,s,65,.22);let a=[sn(i,[220,230,227],.55),sn(i,[192,178,215],.48),sn(i,[225,204,154],.48)];for(let r=0;r<t*n/1e3;r++){let o=ze(r+100)*t,l=ze(r+200)*n,c=.65+ze(r+300)*2.1;e.fillStyle=Dn(a[r%3],.08+ze(r+400)*.2),e.beginPath(),e.moveTo(o-c,l),e.lineTo(o+c*.5,l-c*.45),e.lineTo(o+c,l+c*.3),e.lineTo(o-c*.3,l+c*.8),e.closePath(),e.fill()}for(let r=0;r<45;r++){let o=ze(r+510)*t,l=ze(r+610)*n,c=6+ze(r+710)*24,u=e.createRadialGradient(o,l,0,o,l,c);u.addColorStop(0,Dn(a[r%3],.018)),u.addColorStop(1,Dn(a[r%3],0)),e.fillStyle=u,e.fillRect(o-c,l-c,c*2,c*2)}}function aR(e,t,n,i,s){let r=[sn(s,i,.05),sn(s,i,.12),sn(s,[0,2,7],.2)];for(let o=0;o<6;o++){e.fillStyle=Dn(r[o%3]);for(let l=0;l<t;l+=8){let c=Math.round((n*(.28+o*.15)+Math.sin(l/t*7+o*.8)*n*.028)/8)*8;e.fillRect(l,c,8,n-c)}}for(let o=0;o<t*n/600;o++){let l=Math.floor(ze(o+811)*t/8)*8,c=Math.floor(ze(o+912)*n/8)*8;e.fillStyle=Dn(o%4?sn(s,i,.35):sn(i,[208,223,205],.2),.06+ze(o+111)*.12),e.fillRect(l,c,8*(o%5===0?2:1),8)}}function CM(e,{w:t,h:n,ratio:i,color:s,deep:a}){let r=document.createElement("canvas");r.width=Math.ceil(t*i),r.height=Math.ceil(n*i);let o=r.getContext("2d");o.scale(i,i),e===0&&nR(o,t,n,s,a),e===1&&iR(o,t,n,s,a),e===2&&sR(o,t,n,s,a),e===3&&q0(o,t,n,a,190,.05),e===4&&aR(o,t,n,s,a),o.globalCompositeOperation="destination-in";let l=o.createLinearGradient(0,0,0,n*.33);return l.addColorStop(0,"#0000"),l.addColorStop(.25,"#0000"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,n),o.globalCompositeOperation="source-over",r}function RM(e,t,{w:n,h:i,color:s,deep:a,time:r,alpha:o}){if(!(o<=.001)){if(e.save(),e.globalAlpha=o,t===3){let l=sn(s,[227,195,133],.85),c=Math.max(9,Math.round(n/95));for(let u=0;u<c;u++){let d=i*.9,f=10+ze(u+31)*9,p=ze(u+71)*n+Math.sin(r*.17+u)*5,g=i*.12+((ze(u+91)*d-r*f)%d+d)%d,b=W0(i*.15,i*.34,g)*(1-W0(i*.93,i*1.02,g)),m=1.5+ze(u+131)*1.7,h=15+ze(u+151)*24,y=(.35+ze(u+171)*.4)*b,_=e.createLinearGradient(p,g,p,g+h);_.addColorStop(0,Dn(l,y*.65)),_.addColorStop(1,Dn(l,0)),e.strokeStyle=_,e.lineWidth=.7,e.beginPath(),e.moveTo(p,g),e.quadraticCurveTo(p+2,g+h*.6,p+4,g+h),e.stroke(),e.fillStyle=Dn(l,y),e.beginPath(),e.moveTo(p,g-m*1.8),e.lineTo(p+m*.27,g-m*.3),e.lineTo(p+m,g),e.lineTo(p+m*.27,g+m*.3),e.lineTo(p,g+m*1.8),e.lineTo(p-m*.27,g+m*.3),e.lineTo(p-m,g),e.lineTo(p-m*.27,g-m*.3),e.closePath(),e.fill()}}if(t===2)for(let l=0;l<65;l++){let c=ze(l+1131)*n,u=ze(l+1251)*i,d=.7+ze(l+1381)*1.7,p=Math.pow(.5+.5*Math.sin(r*.65+l*2.7),8)*.27*W0(i*.13,i*.34,u);e.fillStyle=Dn(sn(s,l%2?[224,209,177]:[188,210,229],.65),p),e.beginPath(),e.moveTo(c-d,u),e.lineTo(c+d*.7,u-d*.5),e.lineTo(c+d,u+d*.25),e.lineTo(c-d*.4,u+d*.7),e.closePath(),e.fill()}e.restore()}}var DM=["cel","paper","mineral","gold","pixel"],rR=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function UM(e){let t=document.createElement("canvas");t.className="is-current",t.setAttribute("aria-hidden","true"),e.append(t);let n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas");i.width=48,i.height=12;let s=i.getContext("2d",{willReadFrequently:!0}),a=matchMedia("(prefers-reduced-motion: reduce)"),r=new Map,o=null,l=-1/0,c=-1/0,u=!0,d=0,f=0,p=-1/0,g=new ResizeObserver(()=>{u=!0,r.clear()});g.observe(e);function b(m,h){let y=e.getBoundingClientRect(),_=y.width,M=y.height;if(!_||!M||!o)return;let x=Math.min(devicePixelRatio||1,1.25,1440/_),T=Math.ceil(_*x),C=Math.ceil(M*x);(t.width!==T||t.height!==C)&&(t.width=T,t.height=C,r.clear()),n.setTransform(x,0,0,x,0,0);let U=z=>"rgb("+z.map(Math.round).join(",")+")",A=o.map(z=>Math.max(4,z*.23)),S=[[0,o],[.1624,o.map((z,Y)=>z*.55+A[Y]*.45)],[.406,o.map((z,Y)=>z*.12+A[Y]*.88)],[.58,A]];function R(z){for(let Y=1;Y<S.length;Y++)if(z<=S[Y][0]){let[Q,at]=S[Y-1],[W,Mt]=S[Y],Tt=(z-Q)/(W-Q);return at.map((gt,Xt)=>gt+(Mt[Xt]-gt)*Tt)}return A}if(d===4&&m-p>=850)for(let z=0;z<M;z+=8)n.fillStyle=U(R(z/M)),n.fillRect(0,z,_,8);else{let z=n.createLinearGradient(0,0,0,M);for(let[Y,Q]of S)z.addColorStop(Y,U(Q));z.addColorStop(1,U(A)),n.fillStyle=z,n.fillRect(0,0,_,M)}let P=rR((m-p)/850);function H(z,Y){if(Y<.001)return;let Q=[z,T,C,...o.map(at=>Math.round(at/8))].join(":");r.has(Q)||(r.set(Q,CM(z,{w:_,h:M,ratio:x,color:o,deep:A})),r.size>4&&r.delete(r.keys().next().value)),n.globalAlpha=Y,n.drawImage(r.get(Q),0,0,_,M),n.globalAlpha=1,RM(n,z,{w:_,h:M,color:o,deep:A,time:h,alpha:Y})}P<1&&H(f,1-P),H(d,P),e.dataset.surfaceColor=U(o),e.dataset.deepColor=U(A),e.dataset.material=DM[d],u=!1,c=m}return{setTheme(m){e.dataset.theme=DM[m],m!==d&&(f=d,d=m,p=performance.now(),u=!0)},syncSurface(m,h,{elapsed:y=h/1e3,paused:_=!1}={}){if(!m.width||!m.height)return;let M=h-p<850,x=(d===2||d===3||M&&(f===2||f===3))&&!_&&!a.matches&&e.closest("#voyage").classList.contains("is-dived"),T=h-l>=180;if(!(!u&&!T&&!M&&!x)&&!(!u&&!T&&h-c<40)){if(T||!o){l=h,s.drawImage(m,0,m.height*.72,m.width,m.height*.26,0,0,i.width,i.height);let C=s.getImageData(0,0,i.width,i.height).data,U=new Map;for(let R=0;R<C.length;R+=4){let P=(C[R]>>4)*256+(C[R+1]>>4)*16+(C[R+2]>>4),H=U.get(P);H||(H=[0,0,0,0],U.set(P,H)),H[0]+=C[R],H[1]+=C[R+1],H[2]+=C[R+2],H[3]++}let A=[...U.values()].reduce((R,P)=>P[3]>R[3]?P:R),S=A.slice(0,3).map(R=>R/A[3]);o=o?o.map((R,P)=>R+(S[P]-R)*.35):S}b(h,a.matches?0:y)}},dispose(){g.disconnect(),r.clear(),t.remove()}}}function LM(e){let t=e.querySelector(".dive-slider-handle"),n=document.createElement("span");n.className="slider-light-field",n.setAttribute("aria-hidden","true"),e.append(n);let i=new Set,s=-1,a=0,r=0,o=f=>(f+.5)/5*100,l=document.createElement("span");l.className="slider-stops",l.setAttribute("aria-hidden","true");let c=Array.from({length:5},(f,p)=>{let g=document.createElement("i");return g.className="slider-stop",g.style.left=o(p)+"%",g.dataset.stop=String(p),l.append(g),g});e.insertBefore(l,t);function u(){clearTimeout(r);for(let f of i)f.cancel();i.clear(),n.replaceChildren()}function d(f,p,g,b=!1,m){let h=f.animate(p,{fill:"both",...g});i.add(h);let y=()=>{i.delete(h),b&&f.remove()};return h.onfinish=()=>{y(),h.oncancel=null,h.cancel(),m?.()},h.oncancel=y,h}return{select(f,p=!0){if(f===s)return;let g=s,b=++a;if(s=f,u(),c.forEach((x,T)=>{x.classList.toggle("is-current",T===f),x.classList.remove("is-lit")}),t.style.left=o(f)+"%",e.style.setProperty("--stop",String(f)),e.dataset.lightMotion="idle",!p||g<0||matchMedia("(prefers-reduced-motion: reduce)").matches){c[f].classList.add("is-lit");return}e.dataset.lightMotion="attracting";let m=e.clientWidth,h=o(g)/100*m,y=o(f)/100*m,_=t.cloneNode(!1);_.classList.add("slider-old-light"),_.style.left=o(g)+"%",n.append(_),d(_,[{opacity:.85,transform:"translateX(-50%) scaleX(1)"},{opacity:0,transform:"translateX(-50%) scaleX(.25)"}],{duration:380,easing:"ease-in"},!0);let M=document.createElement("i");M.className="slider-attractor",M.style.left=o(f)+"%",n.append(M),d(M,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:.15,offset:.3,transform:"translate(-50%,-50%) scale(.7)"},{opacity:.55,offset:.8,transform:"translate(-50%,-50%) scale(1.2)"},{opacity:0,transform:"translate(-50%,-50%) scale(.8)"}],{duration:900},!0);for(let x=0;x<14;x++){let T=document.createElement("i");T.className="slider-light-mote",n.append(T);let C=h+Math.sin(x*2.4)*Math.min(32,m*.04),U=Math.sin(x*1.7)*5,A=y-C,S=(R,P,H)=>`translate3d(${C+A*R}px,${P}px,0) scaleX(${H})`;d(T,[{offset:0,opacity:0,transform:S(0,U,.5)},{offset:.16,opacity:.8,transform:S(.025,U*.9,1)},{offset:.52,opacity:1,transform:S(.22,U*.6,2.5)},{offset:.83,opacity:.9,transform:S(.66,U*.2,4)},{offset:1,opacity:0,transform:S(1,0,.25)}],{duration:560+x%4*45,delay:x%5*16,easing:"cubic-bezier(.3,0,.9,.55)"},!0)}r=setTimeout(()=>{b===a&&(c[f].classList.add("is-lit"),e.dataset.lightMotion="igniting")},780),d(t,[{offset:0,opacity:.03,transform:"translateX(-50%) scaleX(.15)"},{offset:.5,opacity:.08,transform:"translateX(-50%) scaleX(.25)"},{offset:.72,opacity:.7,transform:"translateX(-50%) scaleX(.8)"},{offset:1,opacity:1,transform:"translateX(-50%) scaleX(1)"}],{duration:1100,easing:"ease-out"},!1,()=>{b===a&&(e.dataset.lightMotion="idle")})},dispose(){u(),l.remove(),n.remove()}}}function NM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui";let o=Array.from({length:49},(B,tt)=>{let j=-Math.PI/2+tt*Math.PI/48,mt=tt%4===0?274:280;return`<path d="M${(mt*Math.cos(j)).toFixed(2)} ${(300+mt*Math.sin(j)).toFixed(2)}L${(286*Math.cos(j)).toFixed(2)} ${(300+286*Math.sin(j)).toFixed(2)}"/>`}).join(""),l=Array.from({length:12},(B,tt)=>`<path d="${Array.from({length:145},(mt,At)=>{let xt=-Math.PI/2+At*Math.PI/144,pt=90+tt*10+7*Math.sin(xt*20+tt*.8);return`${At?"L":"M"}${(pt*Math.cos(xt)).toFixed(2)} ${(300+pt*Math.sin(xt)).toFixed(2)}`}).join("")}"/>`).join(""),c=[-1,1].map(B=>`<g transform="translate(0 300) scale(1 ${B})"><path d="M293 0C287 28 299 42 282 67C275 80 271 67 280 62C294 57 288 100 265 119C255 127 256 110 267 112M251 143C244 156 255 164 240 177C228 188 223 175 234 170C245 167 224 204 205 212M184 230C171 235 179 250 159 253C145 256 150 240 159 242M130 266C117 272 122 282 103 283C90 283 96 271 105 273M76 287C62 293 54 282 42 293L10 296"/><path d="M279 62l6-9 2 11-8-2M234 170l9-4-3 10-6-6M159 242l7-7 1 10-8-3M105 273l8-5-1 9-7-4"/></g>`).join(""),u=[],d=[11,5,17,7,9,4,14],f=[5,3,6,4,7];for(let B=0,tt=0;B<360;tt++){let j=Math.min(360,B+d[tt%d.length]),mt=B*Math.PI/180,At=j*Math.PI/180;u.push(`<path class="dial-ring-segment" d="M${(298*Math.cos(mt)).toFixed(2)} ${(300+298*Math.sin(mt)).toFixed(2)}A298 298 0 0 1 ${(298*Math.cos(At)).toFixed(2)} ${(300+298*Math.sin(At)).toFixed(2)}"/>`),B=j+f[tt%f.length]}r.innerHTML=`
    <button class="work-light" type="button" aria-label="\u4E0B\u6F5C\u67E5\u770B\u4F5C\u54C1" hidden></button>
    <section class="dive-view" aria-label="\u4F5C\u54C1\u8BE6\u60C5" inert>
      <button type="button" class="dive-surface" aria-label="\u4E0A\u6D6E">\u2191 <span>\u4E0A\u6D6E</span></button>
      <article class="dive-story" tabindex="0"></article>
      <figure class="dive-display" aria-label="\u4F5C\u54C1\u5C55\u793A" tabindex="0"></figure>
      <nav class="dive-dial" aria-label="\u672C\u677F\u5757\u4F5C\u54C1">
        <div class="dial-cloak">
        <div class="dial-veil" aria-hidden="true"></div>
        <svg class="dial-engraving" viewBox="0 0 300 600" aria-hidden="true"><g class="dial-guilloche">${l}</g><path class="dial-border" pathLength="1" d="M269 300A269 269 0 0 0 0 31"/><path class="dial-border" pathLength="1" d="M269 300A269 269 0 0 1 0 569"/><g class="dial-minute-marks">${o}</g></svg>
        <svg class="dial-outer" viewBox="0 0 300 600" aria-hidden="true">
          <defs><mask id="dial-outer-reveal" maskUnits="userSpaceOnUse" x="-315" y="-15" width="630" height="630"><path class="dial-arc" pathLength="1" stroke="white" stroke-width="40" d="M298 300A298 298 0 0 0 0 2"/><path class="dial-arc" pathLength="1" stroke="white" stroke-width="40" d="M298 300A298 298 0 0 1 0 598"/></mask></defs>
          <g mask="url(#dial-outer-reveal)"><g class="dial-ring-rotor">${u.join("")}<g class="dial-vines">${c}<g transform="rotate(180 0 300)">${c}</g></g></g></g>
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
    </section>`,e.append(r);let p=B=>r.querySelector(B),g=p(".work-light"),b=p(".dive-view"),m=UM(a),h=p(".dive-story"),y=p(".dive-display"),_=p(".dive-dial-face"),M=p(".dive-surface"),x=p("#portfolio-sea"),T=LM(x),C=X0.map(()=>0),U=[...e.children].filter(B=>B!==r),A=new AbortController,S=A.signal,R=p(".dive-dial"),P=p(".dive-dial-toggle"),H=p(".dial-ring-rotor"),z=p(".dial-cloak"),Y=p(".dial-rift"),Q=Y.querySelector("path"),at=0,W=0,Mt=0;function Tt(B){Mt=B;let tt=R.clientWidth,mt=(xt=>{let pt=Math.max(0,Math.min(1,xt));return pt*pt*(3-2*pt)})((B-.68)/.32);function At(xt){let pt=xt,Lt=30/tt+(.7-30/tt)*B,O=(Lt+(1.05-Lt)*mt)*xt,st=1.05*xt*Math.pow(B,.85),ht=Math.sin(B*Math.PI)*Math.sin(B*Math.PI*2)*xt*.045,bt=O*(.14+.412*mt),rt=.1+.452*mt;return`M0 ${pt-st}C${bt} ${pt-st+ht} ${O} ${pt-st*rt} ${O} ${pt}C${O} ${pt+st*rt} ${bt} ${pt+st-ht} 0 ${pt+st}Z`}z.style.clipPath=`path('${At(tt)}')`,z.style.opacity=B>0?"1":"0",z.style.transform=`perspective(700px) rotateY(${-9*(1-B)}deg) skewY(${Math.sin(B*Math.PI)*1.2}deg)`,P.style.width=30+(.7*tt-30)*B+"px",Q.setAttribute("d",At(300)),Y.style.opacity=String(Math.sin(B*Math.PI)*.55),R.style.setProperty("--cloak-tension",String(Math.sin(B*Math.PI))),R.dataset.revealProgress=B.toFixed(3)}function gt(B){if(clearTimeout(at),B===R.classList.contains("is-open"))return;R.classList.toggle("is-open",B),R.classList.remove("is-arrived"),P.setAttribute("aria-expanded",String(B)),!B&&_.contains(document.activeElement)&&P.focus({preventScroll:!0}),_.inert=!B,cancelAnimationFrame(W);let tt=Mt,j=B?1:0,mt=performance.now(),At=(matchMedia("(prefers-reduced-motion: reduce)").matches?120:B?1250:700)*Math.abs(j-tt);function xt(pt){let Lt=At?Math.min(1,(pt-mt)/At):1,O=Lt*Lt*(3-2*Lt);Tt(tt+(j-tt)*O),Lt<1?W=requestAnimationFrame(xt):B&&R.classList.add("is-arrived")}W=requestAnimationFrame(xt)}Tt(0),window.addEventListener("resize",()=>Tt(Mt),{signal:S});function Xt(){clearTimeout(at),at=setTimeout(()=>{if(_t){Xt();return}gt(!1)},1e3)}R.addEventListener("pointerenter",B=>{B.pointerType!=="touch"&&gt(!0)},{signal:S}),R.addEventListener("pointerleave",B=>{B.pointerType!=="touch"&&Xt()},{signal:S}),P.addEventListener("click",()=>gt(!0),{signal:S}),P.addEventListener("keydown",B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),gt(!0))},{signal:S}),R.addEventListener("focusin",()=>clearTimeout(at),{signal:S}),R.addEventListener("focusout",B=>{R.contains(B.relatedTarget)||Xt()},{signal:S}),e.addEventListener("pointerdown",B=>{R.contains(B.target)||gt(!1)},{signal:S});let Ft=0,jt=0,Yt=!1,nt=null,lt=0,St=0,Ht=0,Bt=0,Zt=()=>X0[Ft],Ne=()=>Zt().works[jt];function N(B,tt=!0){jt=B,C[Ft]=B,tt&&n(Ne().time),E()}function ve(B,tt){Ft!==B&&(Ft=B,jt=C[Ft],n(Ne().time),E()),tt&&t(B)}let Gt=-1,Pt=0,Rt=0,fe=.57,Ut=(B,tt)=>(B%tt+tt)%tt,kt=(B,tt)=>Ut(B+tt/2,tt)-tt/2,Ee=matchMedia("(prefers-reduced-motion: reduce)");function Se(){let B=_.children.length;H.setAttribute("transform",`rotate(${-Pt*fe*180/Math.PI} 0 300)`);let tt=Math.min(1.46,B*fe/2);[..._.children].forEach((j,mt)=>{let At=kt(mt-Pt,B)*fe,xt=Math.max(0,Math.min(1,(tt-Math.abs(At))/.24));j.style.left=86*Math.cos(At)+"%",j.style.top=50+43*Math.sin(At)+"%",j.style.setProperty("--tick-visibility",String(xt)),j.style.visibility=xt<=.001?"hidden":"visible",j.tabIndex=xt<=.001?-1:0})}function D(){let B=Zt().works,tt=B.length;cancelAnimationFrame(Rt),Gt!==Ft&&(Gt=Ft,Pt=jt,_.replaceChildren(...B.map((Lt,O)=>{let st=document.createElement("button");st.type="button";let ht=document.createElement("span");ht.className="dial-time-ink",[...Lt.label].forEach((rt,it)=>{let Ct=document.createElement("span");Ct.className="time-glyph",Ct.textContent=rt,Ct.style.setProperty("--glyph",it),ht.append(Ct)});let bt=document.createElement("span");bt.className="dial-time-motes",bt.setAttribute("aria-hidden","true");for(let rt=0;rt<15;rt++){let it=document.createElement("i"),Ct=rt*2.4;it.style.setProperty("--tx",(rt%5-2)*8+"px"),it.style.setProperty("--dx",Math.cos(Ct)*(25+rt%4*8)+"px"),it.style.setProperty("--dy",Math.sin(Ct)*(20+rt%3*9)+"px"),it.style.setProperty("--spark",rt%5),bt.append(it)}return st.append(ht,bt),st.setAttribute("aria-label",Lt.label+" "+Lt.title),st.onclick=()=>N(O),st}))),[..._.children].forEach((Lt,O)=>{Lt.setAttribute("aria-pressed",String(O===jt)),Lt.style.setProperty("--reveal-order",Math.abs(kt(O-jt,tt)))});let j=Pt,mt=kt(jt-j,tt);if(!Yt||Ee.matches||Math.abs(mt)<.001){Pt=j+mt,Se();return}let At=performance.now(),xt=380+Math.abs(mt)*210;function pt(Lt){let O=Math.min(1,(Lt-At)/xt),st=O*O*(3-2*O);Pt=j+mt*st,Se(),O<1&&(Rt=requestAnimationFrame(pt))}Rt=requestAnimationFrame(pt)}function E(){let B=Ne();m.setTheme(Ft,B.time);let tt=document.createElement("h1");tt.textContent=B.title;let j=document.createElement("p");j.className="dive-kicker",j.textContent=Zt().title+" \xB7 "+B.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let mt=document.createElement("p");mt.textContent=B.summary;let At=document.createElement("div");if(At.className="dive-cover",B.cover){let xt=document.createElement("img");xt.src=B.cover,xt.alt=B.title,At.append(xt)}else At.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";h.replaceChildren(j,tt,mt),y.replaceChildren(At),y.scrollTop=0;for(let xt of B.sections){let pt=document.createElement("section"),Lt=document.createElement("h2"),O=document.createElement("p");Lt.textContent=xt.title,O.textContent=xt.text,pt.append(Lt,O),h.append(pt)}h.scrollTop=0,D(),x.setAttribute("aria-valuenow",String(Ft+1)),x.setAttribute("aria-valuetext",Zt().title),T.select(Ft,Yt)}function k(B){if(B!==Yt){Yt=B,St=0,Bt=performance.now()+1550,gt(!1),e.classList.toggle("is-dived",B),b.inert=!B;for(let tt of U)tt.inert=B;g.inert=B,B?(h.scrollTop=0,M.focus({preventScroll:!0})):(n(Ne().time),g.hidden=!1,g.focus({preventScroll:!0}))}}function et(){nt&&N(nt.index),k(!0)}g.onclick=et,M.onclick=()=>k(!1);let ct=null;function $(B){let tt=x.getBoundingClientRect(),j=Math.max(0,Math.min(4,Math.floor((B.clientX-tt.left)/tt.width*5)));j!==Ft&&ve(j,!0)}x.addEventListener("pointerdown",B=>{B.button===0&&(ct=B.pointerId,x.setPointerCapture(ct),x.focus({preventScroll:!0}),$(B))},{signal:S}),x.addEventListener("pointermove",B=>{B.pointerId===ct&&$(B)},{signal:S}),x.addEventListener("lostpointercapture",()=>{ct=null},{signal:S}),x.addEventListener("keydown",B=>{let tt={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};B.key in tt&&(B.preventDefault(),ve(Math.max(0,Math.min(4,Ft+tt[B.key])),!0))},{signal:S});function zt(B){let tt=_.getBoundingClientRect();return Math.atan2(B.clientY-tt.top-tt.height/2,Math.max(1,B.clientX-tt.left))}let _t=null;return _.addEventListener("pointerdown",B=>{B.button!==0||B.target.closest("button")||(_t={pointer:B.pointerId,angle:zt(B),work:jt},_.setPointerCapture(B.pointerId))},{signal:S}),_.addEventListener("pointermove",B=>{if(_t?.pointer!==B.pointerId)return;let tt=Math.round((_t.angle-zt(B))/fe),j=Ut(_t.work+tt,Zt().works.length);j!==jt&&N(j)},{signal:S}),_.addEventListener("lostpointercapture",()=>{_t=null,R.matches(":hover")||Xt()},{signal:S}),_.addEventListener("wheel",B=>{if(B.preventDefault(),B.stopPropagation(),performance.now()<Bt)return;let tt=Zt().works.length;N((jt+Math.sign(B.deltaY||B.deltaX)+tt)%tt),Bt=performance.now()+220},{passive:!1,signal:S}),_.addEventListener("keydown",B=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(B.key))return;B.preventDefault(),B.stopPropagation();let tt=Zt().works.length,j=["ArrowRight","ArrowDown"].includes(B.key)?1:-1;N((jt+j+tt)%tt),_.querySelector('[aria-pressed="true"]')?.focus()},{signal:S}),e.addEventListener("wheel",B=>{if(e.querySelector("dialog[open]")||B.shiftKey||Math.abs(B.deltaX)>Math.abs(B.deltaY))return;let tt=Math.sign(B.deltaY);if(!tt||performance.now()<Bt)return;if(Yt&&tt<0&&(B.target.closest(".dive-display")?y:h).scrollTop>2){St=0;return}if(Yt&&tt>0||!Yt&&tt<0)return;B.preventDefault();let j=performance.now();(j-Ht>320||Math.sign(St)!==tt)&&(St=0),Ht=j,St+=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?innerHeight:1),Math.abs(St)>125&&(Yt?k(!1):et())},{passive:!1,signal:S}),e.addEventListener("keydown",B=>{Yt&&(B.key==="Escape"&&(B.preventDefault(),k(!1)),B.key.startsWith("Arrow")&&B.stopPropagation())},{signal:S}),E(),{syncSea(B){ve(B,!1)},update({time:B,sun:tt,moon:j,scale:mt,horizon:At,elapsed:xt,paused:pt}){m.syncSurface(i,performance.now(),{elapsed:xt,paused:pt}),lt=B;let Lt=j.y<At&&B>.58?"moon":"sun",O=Lt==="sun"?tt:j;if(nt=Zt().works.map((ht,bt)=>({entry:ht,index:bt})).filter(({entry:ht})=>ht.light===Lt).reduce((ht,bt)=>!ht||Math.abs(bt.entry.time-lt)<Math.abs(ht.entry.time-lt)?bt:ht,null),g.hidden=Yt||!nt||O.y>At,!g.hidden){g.style.transform=`translate3d(${O.x*mt}px,${O.y*mt}px,0)`;let ht=nt.entry.title+" \xB7 \u4E0B\u6F5C";g.getAttribute("aria-label")!==ht&&(g.setAttribute("aria-label",ht),g.title=ht)}},dispose(){clearTimeout(at),cancelAnimationFrame(Rt),cancelAnimationFrame(W),T.dispose(),m.dispose(),A.abort();for(let B of U)B.inert=!1;s.before(i),s.remove(),r.remove()}}}function IM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=v=>document.querySelector(v),o=Math.PI*2,l=(v,L=0,I=1)=>Math.max(L,Math.min(I,v)),c=(v,L,I)=>v+(L-v)*I,u=(v,L,I)=>{let X=l((I-v)/(L-v));return X*X*(3-2*X)},d=v=>{let L=Math.sin(v*127.1+311.7)*43758.5453;return L-Math.floor(L)},f=v=>v.match(/\w\w/g).map(L=>parseInt(L,16)),p=(v,L,I)=>v.map((X,G)=>c(X,L[G],I)),g=(v,L=1)=>`rgba(${v.map(Math.round).join(",")},${L})`,b=(v,L,I)=>p(f(v),f(L),l(I)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],h=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],y=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],_=v=>`<svg viewBox="0 0 24 24" aria-hidden="true">${y[v]}</svg>`,M=matchMedia("(prefers-reduced-motion: reduce)").matches,x={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:M,flash:0},T=1440,C=900,U=1,A=0,S=-1,R=!1,P=[document.createElement("canvas"),document.createElement("canvas")],H=P.map(v=>v.getContext("2d")),z=document.createElement("canvas"),Y=z.getContext("2d"),Q=document.createElement("canvas"),at=Q.getContext("2d"),W=1;function Mt(){let v=innerWidth,L=innerHeight;U=Math.min(devicePixelRatio||1,1.65),W=L/C,T=v/W;for(let I of[s,...P,z,Q])I.width=Math.round(v*U),I.height=Math.round(L*U);document.documentElement.style.setProperty("--cord-length",v<700?"89px":"105px"),S=-1}let Tt=(v,L=!0)=>{v.setTransform(1,0,0,1,0,0),L&&v.clearRect(0,0,v.canvas.width,v.canvas.height),v.setTransform(W*U,0,0,W*U,0,0)},gt=365,Xt=v=>{let L=c(-390,C+460,x.time);return(1-u(L-240,L+240,v))*u(.37,.77,x.time)},Ft=(v,L,I,X,G)=>{let q=x.time,vt=p(f(v),f(L),u(0,.27,q));return vt=p(vt,f(I),u(.35,.66,q)),p(vt,f(X),Xt(G))},jt=19;function Yt(v){let X=(x.time<=.59?Math.PI*x.time/.59:Math.PI+Math.PI/2*(x.time-.59)/.41000000000000003)+(v?Math.PI:0),G=Math.min(T*.37,240),q=Math.sin(X);return{x:T/2-G*Math.cos(X),y:gt-9-G*q,elevation:q}}function nt(v,L=!1){let I,X,G;if(L)I=f("101f38"),X=f("2b4961"),G=f("6b8190");else{let dt=u(0,.26,x.time),Et=u(.38,.64,x.time);I=p(b("507da6","2673ad",dt),f("344c75"),Et),X=p(b("a2bdcd","77b6dc",dt),f("a995ac"),Et),G=p(b("f0c7a2","d3e9eb",dt),f("f0a479"),Et)}let q=x.cloud*.5;I=p(I,f(L?"111c2a":"435569"),q),X=p(X,f(L?"293846":"82919b"),q),G=p(G,f(L?"4d5a65":"b0b9b8"),q);let vt=v.createLinearGradient(0,0,0,gt+44);if(vt.addColorStop(0,g(I)),vt.addColorStop(.61,g(X)),vt.addColorStop(1,g(G)),v.fillStyle=vt,v.fillRect(0,0,T,C),v.save(),v.beginPath(),v.rect(0,0,T,gt),v.clip(),L){v.fillStyle="#d7e7df";for(let Dt=0;Dt<75;Dt++){let Vt=d(Dt+40)*T,de=30+d(Dt+190)*285;v.globalAlpha=(.25+.5*d(Dt+150))*(1-x.cloud)*(.8+.2*Math.sin(x.elapsed*.4+Dt)),v.beginPath(),v.arc(Vt,de,.5+d(Dt+23)*.8,0,o),v.fill()}v.globalAlpha=1;let{x:dt,y:Et}=Yt(!0),It=jt,Ot=u(-It,4,gt-Et)*(1-x.cloud*.94),ft=v.createRadialGradient(dt,Et,It*.5,dt,Et,118);ft.addColorStop(0,g([227,241,255],Ot*.48)),ft.addColorStop(.16,g([211,232,255],Ot*.33)),ft.addColorStop(.38,g([170,210,249],Ot*.13)),ft.addColorStop(.7,g([154,194,243],Ot*.035)),ft.addColorStop(1,g([154,194,243],0)),v.fillStyle=ft,v.fillRect(dt-118,Et-118,236,236);let Nt=v.createRadialGradient(dt-5,Et-6,2,dt,Et,It);Nt.addColorStop(0,g([255,255,241],Ot)),Nt.addColorStop(.76,g([234,244,246],Ot)),Nt.addColorStop(1,g([191,214,231],Ot)),v.beginPath(),v.arc(dt,Et,It,0,o),v.fillStyle=Nt,v.fill()}else{let{x:dt,y:Et,elevation:It}=Yt(!1),Ot=Math.max(0,It),ft=jt,Nt=u(-ft,4,gt-Et)*(1-x.cloud*.94),Dt=Nt*(.55+.45*Ot),Vt=p(f(x.time<.33?"ffaf6b":"ff8652"),f("fff3d0"),Ot),de=(8.5+(1-Ot)*3)*(17+x.cloud*7),te=v.createRadialGradient(dt,Et,ft*.25,dt,Et,de);te.addColorStop(0,g(Vt,.62*Dt)),te.addColorStop(.1,g(Vt,.4*Dt)),te.addColorStop(.26,g(Vt,.16*Dt)),te.addColorStop(.46,g(Vt,.04*Dt)),te.addColorStop(.56,g(Vt,.065*Dt)),te.addColorStop(.66,g(Vt,.025*Dt)),te.addColorStop(1,g(Vt,0)),v.fillStyle=te,v.fillRect(dt-de,Et-de,de*2,de*2);let Fe=v.createRadialGradient(dt-1,Et-1,0,dt,Et,ft+1);Fe.addColorStop(0,g(p(Vt,f("fffefa"),.8),Nt)),Fe.addColorStop(.75,g(Vt,Nt)),Fe.addColorStop(1,g(Vt,0)),v.fillStyle=Fe,v.fillRect(dt-ft-2,Et-ft-2,2*ft+4,2*ft+4)}v.restore(),N(v,L)}function lt(v,L,I,X){let G=Math.floor(v),q=Math.floor(L),vt=u(0,1,v-G),dt=u(0,1,L-q),Et=(It,Ot)=>d((It%I+I)%I+Ot*293+X*619);return c(c(Et(G,q),Et(G+1,q),vt),c(Et(G,q+1),Et(G+1,q+1),vt),dt)}let St=512,Ht=152,Bt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((v,L)=>{let I=new Float32Array(St*Ht);for(let G=0;G<Ht;G++)for(let q=0;q<St;q++){let vt=q/St*v.period,dt=G/Ht*v.vertical,Et=vt+(lt(vt,dt,v.period,v.seed+18)-.5)*1.4,It=dt+(lt(vt,dt,v.period,v.seed+39)-.5)*.9,Ot=0;for(let Nt=0;Nt<6;Nt++){let Dt=2**Nt;Ot+=lt(Et*Dt,It*Dt,v.period*Dt,v.seed+Nt)*.5**Nt*.51}let ft=lt(vt,dt*.65,v.period,v.seed+8);I[G*St+q]=Ot*.74+ft*.26}let X=[!1,!0].map(()=>{let G=document.createElement("canvas");G.width=St,G.height=Ht;let q=G.getContext("2d");return{canvas:G,context:q,image:q.createImageData(St,Ht),key:-1}});return{...v,index:L,density:I,layers:X}}),Zt=0,Ne=0;function N(v,L){Zt+=(x.elapsed-Ne)*(5+x.wind*19),Ne=x.elapsed;let I=Math.round(x.cloud*18),X=Math.round((1-Math.sin(l(x.time/.66)*Math.PI))*5),G=I/18,q=X/5,vt=I*6+X;for(let dt of Bt){let Et=dt.layers[Number(L)];if(Et.key!==vt){Et.key=vt;let Dt=L?[119,142,173]:p([248,250,251],[250,205,173],q*.68),Vt=L?[21,34,54]:p([144,171,194],[47,61,81],G),de=1-dt.index/2,te=[.49,.57,.66][dt.index]-G*[.06,.1,.19][dt.index];for(let Fe=0;Fe<Ht;Fe++)for(let se=0;se<St;se++){let le=Fe*St+se,we=Fe/Ht,pe=dt.density[le],Ce=dt.density[Math.max(0,Fe-5)*St+(se+St-5)%St],He=dt.density[Math.max(0,Fe-15)*St+(se+St-14)%St],ae=Math.max(0,Ce-te)*2.8+Math.max(0,He-te)*2.1,zn=l(.95-ae-we*.28+(pe-Ce)*1.4-G*.17),Ri=u(0,.16,we)*(1-u(.7,1,we)),ha=u(te-.027,te+.1,pe)*Ri*(.71+.29*G);for(let Fn=0;Fn<3;Fn++){let No=c(Vt[Fn],Dt[Fn],zn);Et.image.data[le*4+Fn]=c(No,[163,182,203][Fn],de*(L?.13:.29))}Et.image.data[le*4+3]=255*ha}Et.context.putImageData(Et.image,0,0)}let It=Math.max(850,T)*dt.stretch,Ot=(Zt*dt.speed+It*.31*dt.index)%It,ft=dt.top*gt,Nt=dt.height*gt;v.drawImage(Et.canvas,Ot-It,ft,It+1,Nt),v.drawImage(Et.canvas,Ot,ft,It+1,Nt)}}function ve(v){if(nt(v),x.time>.37){Tt(at),nt(at,!0),at.globalCompositeOperation="destination-in";let L=c(-390,C+460,x.time),I=u(.37,.77,x.time),X=at.createLinearGradient(0,L-240,0,L+240);X.addColorStop(0,`rgba(0,0,0,${I})`),X.addColorStop(1,"rgba(0,0,0,0)"),at.fillStyle=X,at.fillRect(0,0,T,C),at.globalCompositeOperation="source-over",v.drawImage(Q,0,0,T,C)}}function Gt(v){let L=Math.pow(v/19,1.72);return{i:v,z:L,y:gt+L*(C-gt+100),amp:(1.1+L*21)*(1+x.wind*1.7),length:85+L*430,phase:v*2.394+d(v+8)*2}}function Pt(v,L){let I=v/L.length*o+L.phase-x.elapsed*(.25+L.z*.24)*(1+x.wind*.6);return L.y+L.amp*(Math.sin(I)*.65+Math.sin(I*1.9+.8)*.21+Math.sin(I*.41+L.i)*.2)}function Rt(v,L,I=0,X=-60,G=T+60){v.beginPath(),v.moveTo(X,Pt(X,L)+I);for(let q=X+7;q<G+7;q+=7)v.lineTo(q,Pt(q,L)+I)}function fe(v,L){Rt(v,L),v.lineTo(T+70,C+60),v.lineTo(-70,C+60),v.closePath()}function Ut(v,L,I=0){let G=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][I];return Ft(kt(p(f(G[0]),f(G[1]),v)),kt(p(f(G[2]),f(G[3]),v)),kt(p(f(G[4]),f(G[5]),v)),kt(p(f(G[6]),f(G[7]),v)),L)}function kt(v){return v.map(L=>Math.round(l(L,0,255)).toString(16).padStart(2,"0")).join("")}function Ee(v,L=1){return g(Ft("edf3de","e7f4e9","d8ddd2","8daebe",v),L)}function Se(v,L){let I=v.createLinearGradient(0,gt,0,C);I.addColorStop(0,g(Ut(0,gt,L))),I.addColorStop(1,g(Ut(1,C,L))),v.fillStyle=I,v.fillRect(0,gt-2,T,C-gt+2)}function D(v){if(e){e.draw(v,T,C,x);return}let L=x.elapsed,I=x.wind;v.fillStyle=g(Ft("328acb","298bd1","427fac","233f60",gt)),v.fillRect(0,gt-2,T,C-gt+2);for(let X=1;X<=12;X++){let ft=function(Vt,de,te,Fe,se){v.beginPath();for(let le=0;le<=32;le++){let we=le/32,pe=Vt+de*we,Ce=It(pe)+te*Math.pow(Math.sin(we*Math.PI),.7);le?v.lineTo(pe,Ce):v.moveTo(pe,Ce)}for(let le=32;le>=0;le--){let we=le/32,pe=Vt+de*we;v.lineTo(pe,It(pe)+(te+Fe)*Math.pow(Math.sin(we*Math.PI),.7))}v.closePath(),v.fillStyle=se,v.fill()},G=Math.pow(X/12,1.85),q=gt+G*(C-gt+75),vt=(1.8+G*35)*(1+I*1.15),dt=125+G*530,Et=X*2.43-L*(.27+G*.23)*(1+I*.4),It=Vt=>q+vt*(Math.sin(Vt/dt*o+Et)*.8+Math.sin(Vt/dt*o*.48+Et*.7)*.28);v.beginPath(),v.moveTo(-80,It(-80));for(let Vt=-72;Vt<T+88;Vt+=8)v.lineTo(Vt,It(Vt));v.lineTo(T+90,C+100),v.lineTo(-90,C+100),v.closePath();let Ot=p(Ft("338ed0","3195d8","497eab","294b6b",q),Ft("1971b5","1b79bd","315e91","193653",q),.24+G*.5);v.fillStyle=g(Ot),v.fill();let Nt=dt*1.35,Dt=L*(3+G*7);for(let Vt=-2;Vt<T/Nt+2;Vt++){let de=Vt*Nt+X%3*Nt*.29+Dt%Nt;ft(de,Nt*.92,5+G*9,6+G*34,g(Ft("185b9b","155da2","294d7d","102a46",q))),X%2===0&&ft(de+Nt*.28,Nt*.65,1,3+G*13,g(Ft("65b1dc","66b8e1","8ba6bc","50758e",q)))}if(X%2===1||X<4){let Vt=T*.64+Math.sin(X*1.73)*(.015+G*.09)*T,de=25+G*190;v.globalAlpha=(1-x.cloud*.65)*(1-Xt(q)*.55),ft(Vt-de*.5,de,0,1.4+G*4.5,g(Ft("fff8e1","fffcea","f5dec7","a5bac5",q))),X>7&&ft(Vt-de*.8-45,de*.4,8+G*5,1+G*2,g(Ft("c6e5e9","ccecf2","c6c4d1","7d9caf",q))),v.globalAlpha=1}}}function E(v,L,I,X,G,q){v.save(),v.translate(L,I),v.scale(X/40,X/40),v.beginPath(),v.moveTo(-58,15),v.bezierCurveTo(-30,17,-19,9,-7,-10),v.bezierCurveTo(7,-31,40,-30,40,-8),v.bezierCurveTo(40,9,14,14,13,-1),v.bezierCurveTo(11,-12,28,-16,28,-6),v.bezierCurveTo(23,-11,17,-5,20,0),v.bezierCurveTo(28,7,36,-3,31,-12),v.bezierCurveTo(14,-26,1,-5,-7,6),v.bezierCurveTo(-25,25,-42,23,-58,22),v.closePath(),v.fillStyle=Ee(I,q===0?.8:.65),v.fill(),q===0&&(v.strokeStyle=g(Ft("3a7580","29677b","536883","294c65",I),.65),v.lineWidth=.7,v.stroke()),v.restore()}function k(v){if(t){t.draw(v,T,C,x);return}Se(v,1);for(let L=1;L<20;L++){let I=Gt(L);if(v.save(),v.shadowColor=`rgba(35,77,104,${.12+I.z*.1})`,v.shadowBlur=3+I.z*5,v.shadowOffsetY=3+I.z*5,fe(v,I),v.fillStyle=g(Ut(I.z,I.y,1)),v.fill(),v.restore(),Rt(v,I),v.strokeStyle=Ee(I.y,.72),v.lineWidth=1+I.z*1.5,v.stroke(),L>9)for(let X=0;X<Math.ceil(T/I.length)+1;X++){let G=X*I.length+(L*79-x.elapsed*(8+I.z*9))%I.length-I.length*.25;v.save(),v.shadowColor="#254d6740",v.shadowBlur=3,v.shadowOffsetY=3,E(v,G,Pt(G,I)+8,10+I.z*30,I.z,1),v.restore()}}}function et(v){if(n){n.draw(v,T,C,x);return}Se(v,2);for(let L=1;L<20;L++){let I=Gt(L);v.strokeStyle=g(Ft("538a99","4c859c","6b7798","7ca4b7",I.y),.57),v.lineWidth=.5+I.z*.55,Rt(v,I),v.stroke();for(let X=1;X<3;X++)Rt(v,I,X*(2+I.z*3)),v.strokeStyle=g(Ft("8ab3b6","7aa4b3","97a6b8","7099ae",I.y),.34),v.lineWidth=.4+I.z*.3,v.stroke();if(L<19){let X=Gt(L+1),G=19+I.z*27;v.strokeStyle=g(Ft("6f9eaa","568b9f","8491a7","7298b3",I.y),.23),v.lineWidth=.55;for(let q=-G;q<T+G;q+=G)v.beginPath(),v.moveTo(q,Pt(q,I)),v.bezierCurveTo(q-8-I.z*10,Pt(q,I)+12,q+G*.75,Pt(q+G*.5,X)-8,q+G*.5,Pt(q+G*.5,X)),v.stroke()}if(L>6)for(let X=0;X<Math.ceil(T/(120+I.z*120));X++){let G=X*(120+I.z*120)+(L*35-x.elapsed*7)%120,q=Pt(G,I);v.strokeStyle=g(Ft("598d9c","437a92","707c9b","a5bbca",q),.5),v.lineWidth=.6;for(let vt=0;vt<3;vt++)v.beginPath(),v.ellipse(G,q-2-vt*.6,6+I.z*20+vt*2,3+I.z*8+vt*1.5,-.35,0,o),v.stroke()}}}function ct(v,L,I,X,G,q){let vt=[];for(let Et=0;Et<=88;Et++){let It=Et/88,Ot=G+It*o*1.65,ft=X*(1-It*.91);vt.push([L+Math.cos(Ot)*ft,I+Math.sin(Ot)*ft*.55])}let dt=Et=>{v.beginPath(),vt.forEach((It,Ot)=>Ot?v.lineTo(It[0],It[1]+Et):v.moveTo(It[0],It[1]+Et))};dt(3+q*4),v.strokeStyle=g(Ft("447e95","2e728e","4e6c89","173d58",I),.45),v.lineWidth=2.6+q*2,v.stroke(),dt(0),v.strokeStyle=g(Ft("d9ebe2","cde8e6","c5cdda","82abbc",I),.94),v.lineWidth=1.6+q*1.4,v.stroke(),dt(-1),v.strokeStyle=Ee(I,.7),v.lineWidth=.5+q*.5,v.stroke()}function $(v){if(i){i.draw(v,T,C,x);return}Se(v,3);for(let L=1;L<20;L++){let I=Gt(L);fe(v,I),v.fillStyle=g(Ut(I.z,I.y,3)),v.fill();for(let X=5;X>=0;X--)Rt(v,I,X*(2+I.z*2)),v.strokeStyle=X%2?g(Ft("4e94a9","3e809c","647f9b","24536d",I.y),.35):Ee(I.y,.6),v.lineWidth=1+I.z*.8,v.stroke();if(L>5){let X=55+I.z*155;for(let G=-1;G<T/X+1;G++){let q=L*89+G*7,vt=G*X+(L*79-x.elapsed*(8+I.z*9))%X+(d(q)-.5)*X*.3,dt=Pt(vt,I)+12+I.z*10;ct(v,vt,dt,(12+I.z*49)*(.65+d(q+1)*.55),-.8+d(q+2)*.8,I.z),L>11&&d(q+3)>.3&&ct(v,vt+X*.51,dt+13,8+I.z*20,-.9,I.z*.7)}}}}function zt(v){let L=Math.max(4,Math.min(9,Math.round(T/150))),I=Math.ceil(T/L),X=Math.floor(C*.405/L),G=Math.ceil(C/L),q=G-X,vt=Math.floor(x.elapsed*7)/7,dt=Xt(C*.7),Et=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(ft=>p(f(ft),f("092744"),dt*.68)),It=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Ot=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((ft,Nt)=>p(f(ft),f(It[Nt]),dt));v.save(),v.imageSmoothingEnabled=!1;for(let ft=X-3;ft<G;ft++){let Nt=(ft-X)/q;for(let Dt=0;Dt<I;Dt++){let Vt=Dt*L,de=ft*L,te=Dt/I,Fe=Math.round(1.1*Math.sin(te*11+vt*.2)+.5*Math.sin(te*27));if(ft<X+Fe)continue;let se=ft*733+Dt*17,le=d(se),we=Dt*.12+Math.sin(ft*.12-vt*.45)*1.8,pe=Math.sin(ft*.31+Math.sin(we)*1.5-vt*1.1)+Math.sin(Dt*.16-ft*.13+vt*.65)*.45,Ce=Math.max(0,Math.min(4,Math.floor(2+pe*.9+(le-.5)*1.7)));pe>.92&&(Ce=0);let He=.5+Math.sin(ft*.31-vt*.7)*(.022+Nt*.025)+Math.sin(ft*.77+vt*.2)*.023,ae=.055+Nt*.16+dt*(.035+Nt*.055),zn=Math.exp(-Math.pow((te-He)/ae,2)),Ri=(Math.sin(ft*.72+Dt*.46+vt*1.4)+1)*.5,ha=zn*(.55+.45*Ri)*(1-x.cloud*.8)*(1-dt*.75),Fn=Et[Ce],No=zn*(.6+.4*Ri)*dt*(1-x.cloud*.55);if(le<Math.max(ha*.8,No*.43)){let kf=Math.max(0,Math.min(4,Math.floor(Nt*3.3+Ri*1.4)));Fn=Ot[kf]}else dt>.01&&le>1-dt*.035*(1-x.cloud*.6)&&pe<.7&&(Fn=Ot[2+Math.floor(d(se+91)*3)]);let Gf=.85+.045*Math.sin(te*17-vt*.65)+.018*Math.sin(te*39+vt*.4);Nt>.65&&Math.abs(Nt-Gf)<.012+(te<.35?.006:0)&&le>.22&&(Fn=Ot[4]),v.fillStyle=g(Fn),v.fillRect(Vt,de,L,L),le>.31&&le<.8&&(v.fillStyle=g(Et[Math.min(4,Ce+1)],.65),v.fillRect(Vt+Math.max(1,Math.floor(L*.2)),de+1,Math.max(1,L-2),Math.max(1,L-3)))}}v.restore()}function _t(v){if(!(x.cloud>.9))for(let L=0;L<53;L++){let I=d(L+732)*T,X=d(L+957),G=gt+X*(C-gt),q=Math.pow(Math.max(0,Math.sin(x.elapsed*.8+L*3.7)),10);v.strokeStyle=Ee(G,q*(1-x.cloud)*.8),v.lineWidth=.8,v.beginPath(),v.moveTo(I-2-X*4,G),v.lineTo(I+2+X*4,G),L%4===0&&(v.moveTo(I,G-2-X*2),v.lineTo(I,G+2+X*2)),v.stroke()}}let B=[D,k,et,$,zt];function tt(v){if(x.transition>=1){B[x.style](v);return}Tt(H[0]),B[x.from](H[0]),Tt(H[1]),B[x.to](H[1]),Tt(Y);let L=u(0,1,x.transition),I=Math.min(T*.34,370),X=c(-I,T+I,L);for(let G=gt-15;G<C;G+=4){let q=Math.sin(G*.012+x.elapsed*.18)*23+Math.sin(G*.027)*7,vt=x.direction>0?X+q:T-X+q,dt=Y.createLinearGradient(vt-I,G,vt+I,G);x.direction>0?(dt.addColorStop(0,"#000"),dt.addColorStop(1,"#0000")):(dt.addColorStop(0,"#0000"),dt.addColorStop(1,"#000")),Y.fillStyle=dt,Y.fillRect(0,G,T,4.5)}H[1].globalCompositeOperation="destination-in",H[1].drawImage(z,0,0,T,C),H[1].globalCompositeOperation="source-over",v.drawImage(P[0],0,0,T,C),v.drawImage(P[1],0,0,T,C)}function j(v){if((x.style===0||x.style===1&&t||x.style===2&&n||x.style===3&&i||x.style===4)&&x.transition===1)return;let L=v.createLinearGradient(0,gt-8,0,gt+45);L.addColorStop(0,g(Ft("efdfc3","e4eee0","dbc2b9","87959b",gt),.63)),L.addColorStop(1,g(Ft("efdfc3","e4eee0","dbc2b9","87959b",gt),0)),v.fillStyle=L,v.fillRect(0,gt-8,T,53)}function mt(v){let L=x.rain;if(L<.005)return;let I=x.elapsed;v.lineCap="round",v.lineWidth=.65,v.strokeStyle=g(Ft("e6eee7","deefed","d6deea","b9cdda",450),L*.48),v.beginPath();let X=Math.ceil(35+L*240);for(let G=0;G<X;G++){let q=.45+d(G+340),vt=((d(G+310)*T-I*(25+x.wind*80)*q)%(T+150)+T+150)%(T+150)-60,dt=(d(G+542)*C+I*(240+x.wind*220)*q)%(C+60)-40;v.moveTo(vt,dt),v.lineTo(vt-3-x.wind*7,dt+7+q*8)}v.stroke();for(let G=0;G<L*32;G++){let q=(I*.8+d(G+978))%1,vt=d(G+231)*T,dt=gt+30+d(G+246)*(C-gt-30);v.strokeStyle=Ee(dt,(1-q)*L*.35),v.lineWidth=.65,v.beginPath(),v.ellipse(vt,dt,2+q*9,.6+q*2,0,0,o),v.stroke()}if(x.weather===4&&!M){let G=I%13;if(x.flash=G>10&&G<10.3?Math.sin((G-10)/.3*Math.PI)*.19:0,x.flash>0){v.fillStyle=`rgba(220,233,244,${x.flash})`,v.fillRect(0,0,T,C),v.strokeStyle=`rgba(226,238,247,${x.flash*3})`,v.lineWidth=1.2;let q=T*.76;v.beginPath(),v.moveTo(q,70),v.lineTo(q-13,111),v.lineTo(q+3,108),v.lineTo(q-21,160),v.stroke()}}else x.flash=0}function At(){let v=Math.round(x.time*1e3);if(v===S)return;S=v;let L=x.time,I=L<.12?"\u65E5\u51FA":L<.4?"\u767D\u663C":L<.59?"\u9EC4\u660F":L<.78?"\u5165\u591C":"\u6DF1\u591C",X=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],G=X.findIndex((Dt,Vt)=>Vt<X.length-1&&L<=X[Vt+1][0]),q=Math.max(0,G),vt=X[q],dt=X[q+1],Et=Math.round(c(vt[1],dt[1],l((L-vt[0])/(dt[0]-vt[0])))),It=`${String(Math.floor(Et/60)).padStart(2,"0")}:${String(Et%60).padStart(2,"0")}`;r("#time-name").textContent=I,r("#clock").textContent=It;let Ot=Math.min(innerHeight*.28,230)*L;document.documentElement.style.setProperty("--cord-extra",`${Ot}px`);let ft=r("#cord");ft.setAttribute("aria-valuenow",Math.round(L*100)),ft.setAttribute("aria-valuetext",`${I}\uFF0C${It}`);let Nt=L>.64;Nt!==R&&(document.body.classList.toggle("night",Nt),R=Nt)}let xt=0,pt=!1;function Lt(v){if(pt)return;let L=Math.min(.25,(v-A)/1e3||.016),I=Math.min(.08,L);A=v,!x.paused&&!document.hidden&&(x.elapsed+=I);let X=1-Math.exp(-I*4);x.time=c(x.time,x.targetTime,1-Math.exp(-I*5));let G=h[x.weather];x.cloud=c(x.cloud,G.cloud,X),x.wind=c(x.wind,G.wind,X),x.rain=c(x.rain,G.rain,X);let q=(T<700?89:105)+Math.min(innerHeight*.28,230)*x.time-3;w(q),x.transition<1&&(x.transition=Math.min(1,x.transition+L/(M?.2:1.55)),x.transition===1&&(x.from=x.to)),Tt(a,!1),ve(a),tt(a),j(a),mt(a),At(),yt.update({time:x.time,sun:Yt(!1),moon:Yt(!0),scale:W,horizon:gt,elapsed:x.elapsed,paused:x.paused}),xt=requestAnimationFrame(Lt)}function O(v){r("#announcement").textContent=v}function st(v,L){if(v=(v+m.length)%m.length,v===x.style){ht=null;return}if(x.transition<1){ht={n:v,direction:L};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:v})),document.body.classList.toggle("cel-sea",v===0),document.body.classList.toggle("paper-sea",v===1),document.body.classList.toggle("thread-sea",v===2),document.body.classList.toggle("quill-sea",v===3),x.from=x.style,x.to=v,x.style=v,x.direction=L||((v-x.from+5)%5<=2?1:-1),x.transition=0,document.querySelectorAll("[data-style]").forEach((I,X)=>{I.classList.toggle("selected",X===v),I.setAttribute("aria-pressed",X===v)}),r("#style-description").textContent=m[v].description,r("#chapter-number").textContent=String(v+1).padStart(2,"0"),yt.syncSea(v),O(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[v].name}`)}let ht=null;setInterval(()=>{if(ht&&x.transition===1){let v=ht;ht=null,st(v.n,v.direction)}},100),document.querySelectorAll("[data-style]").forEach(v=>v.addEventListener("click",()=>st(Number(v.dataset.style)))),r(".previous").addEventListener("click",()=>st(x.style-1,-1)),r(".next").addEventListener("click",()=>st(x.style+1,1));let bt=null;s.addEventListener("pointerdown",v=>{v.button===0&&(bt={x:v.clientX,y:v.clientY},s.setPointerCapture(v.pointerId),oe())}),s.addEventListener("pointerup",v=>{if(!bt)return;let L=v.clientX-bt.x,I=v.clientY-bt.y;Math.abs(L)>48&&Math.abs(L)>Math.abs(I)*1.3&&st(x.style+(L<0?1:-1),L<0?1:-1),bt=null}),s.addEventListener("pointercancel",()=>bt=null);let rt=0,it=0;s.addEventListener("wheel",v=>{let L=Math.abs(v.deltaX)>Math.abs(v.deltaY)?v.deltaX:v.shiftKey?v.deltaY:0;L&&(v.preventDefault(),performance.now()-it>180&&(rt=0),rt+=L,it=performance.now(),Math.abs(rt)>55&&(st(x.style+Math.sign(rt),Math.sign(rt)),rt=0))},{passive:!1});let Ct=r("#weather-area"),Wt=r("#weather-options"),ye=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];h.forEach((v,L)=>{let I=document.createElement("button");I.className="weather-choice",I.dataset.name=v.name,I.setAttribute("aria-label",v.name),I.setAttribute("aria-pressed",L===0),I.style.setProperty("--i",L),I.style.setProperty("--x",`${ye[L][0]}px`),I.style.setProperty("--y",`${ye[L][1]}px`),I.innerHTML=_(L),I.addEventListener("click",()=>{vi(L),oe(),r("#weather-toggle").focus({preventScroll:!0})}),Wt.appendChild(I)}),r(".weather-symbol").innerHTML=_(0);function oe(){Ct.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Wt.inert=!0}function vi(v){x.weather=l(v,0,4),r("#weather-name").textContent=h[v].name,r(".weather-symbol").innerHTML=_(v),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${h[v].name}`),Wt.querySelectorAll("button").forEach((L,I)=>L.setAttribute("aria-pressed",I===v)),O(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${h[v].name}`)}r("#weather-toggle").addEventListener("click",()=>{let v=!Ct.classList.contains("open");Ct.classList.toggle("open",v),Wt.inert=!v,r("#weather-toggle").setAttribute("aria-expanded",v),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",v=>{Ct.contains(v.target)||oe()});let Ae=null,_c=r("#cord-line"),ki=r(".curtain-sway"),un=13,Xi=1/120,$a=23.5,ua=Math.PI/3,Ci=new Float64Array(un),xs=new Float64Array(un),Co=new Float64Array(un),Ro=new Float64Array(un),tr=0,xc=performance.now(),er=0,Do,Uo,Lo;function w(v){let L=performance.now();er+=Math.min(.066,(L-xc)/1e3),xc=L,(Do!==innerWidth||Uo!==innerHeight)&&(Do=innerWidth,Uo=innerHeight,Lo=ki.getBoundingClientRect());let I=Math.max(1,Uo-Lo.top-27),X=Math.min(v,I),G=X/un,q=1.8+x.wind*7.4,vt=920/X;for(;er>=Xi;){er-=Xi,tr+=Xi,Ro.set(Ci);let He=-.28+.62*Math.sin(tr*2.15)+.27*Math.sin(tr*3.73+.8);for(let ae=0;ae<un;ae++){let zn=Ci[ae],Ri=ae===un-1,ha=Ri?1.7:1,Fn=ae===0?zn:Ci[ae-1],No=Ri?zn:Ci[ae+1],Gf=26*(Fn+No-2*zn),kf=Ae?32*(Ae.angle+Ae.dx/X-zn)*(ae+1)/un:0;Co[ae]=(Gf+q*(He+.2*Math.sin(tr*3.2-ae*.33))+kf)/ha-vt*zn-(Ae?7:2.6)*xs[ae]}for(let ae=0;ae<un;ae++)xs[ae]+=Co[ae]*Xi,Ci[ae]+=xs[ae]*Xi}let dt=er/Xi,Et=[[0,0]],It=0,Ot=0,ft=0,Nt=0;for(let He=0;He<un;He++){let ae=ua*Math.tanh(c(Ro[He],Ci[He],dt)/ua);It+=G*Math.sin(ae)*.32,Ot+=G*Math.cos(ae),ft=Math.min(ft,It),Nt=Math.max(Nt,It),Et.push([It,Ot])}let Dt=Lo.left+$a,Vt=Math.max(1,Dt-15),de=Math.max(1,Do-Dt-15),Fe=(1+Math.max(-ft/Vt,Nt/de)**8)**(-1/8),se=4*Math.tanh((X-Ot)/4),le=(X-se)/Ot;for(let He of Et)He[0]=$a+He[0]*Fe,He[1]*=le;let we="M23.5 0";for(let He=1;He<un;He++){let[ae,zn]=Et[He],[Ri,ha]=Et[He+1];we+=` Q${ae.toFixed(2)} ${zn.toFixed(2)} ${((ae+Ri)/2).toFixed(2)} ${((zn+ha)/2).toFixed(2)}`}let[pe,Ce]=Et[un];_c.setAttribute("d",we+` L${pe.toFixed(2)} ${Ce.toFixed(2)}`),F.style.top=Ce-12+"px",F.style.transform=`translateX(${pe-$a}px)`}let F=r("#cord");F.addEventListener("pointerdown",v=>{v.button===0&&(Ae={x:v.clientX,y:v.clientY,dx:0,angle:Ci[un-1],t:x.targetTime,moved:!1},F.setPointerCapture(v.pointerId),r(".time-area").classList.add("used"),v.preventDefault())}),F.addEventListener("pointermove",v=>{if(!Ae)return;Ae.dx=v.clientX-Ae.x;let L=v.clientY-Ae.y;(Math.abs(L)>3||Math.abs(Ae.dx)>3)&&(Ae.moved=!0),x.targetTime=l(Ae.t+L/Math.min(innerHeight*.28,230))}),F.addEventListener("pointerup",()=>{Ae&&(Ae.moved||(x.targetTime=x.targetTime>.92?0:Math.min(1,(Math.floor(x.targetTime*4)+1)/4)),Ae=null)}),F.addEventListener("lostpointercapture",()=>{Ae=null}),F.addEventListener("keydown",v=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(v.key)&&(v.preventDefault(),v.stopPropagation(),r(".time-area").classList.add("used"),x.targetTime=v.key==="Home"?0:v.key==="End"?1:l(x.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[v.key]))});function K(){x.paused=!x.paused,J()}function J(){let v=r("#motion-toggle");v.setAttribute("aria-label",x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),v.title=x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",v.innerHTML=x.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",K),J();let V=r("#guide");r("#guide-open").addEventListener("click",()=>V.showModal()),r(".close-guide").addEventListener("click",()=>V.close()),V.addEventListener("click",v=>{let L=V.getBoundingClientRect();(v.clientX<L.left||v.clientX>L.right||v.clientY<L.top||v.clientY>L.bottom)&&V.close()}),document.addEventListener("keydown",v=>{V.open||(v.key==="Escape"&&oe(),v.target!==F&&(v.target instanceof HTMLInputElement||v.target instanceof HTMLTextAreaElement||v.target.isContentEditable||(v.key==="ArrowRight"&&(v.preventDefault(),st(x.style+1,1)),v.key==="ArrowLeft"&&(v.preventDefault(),st(x.style-1,-1)),v.code==="Space"&&v.target===document.body&&(v.preventDefault(),K()))))}),addEventListener("resize",Mt),Mt(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({...x,styleName:m[x.style].name,weatherName:h[x.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:T,logicalHeight:C})}})});let yt=NM(r("#voyage"),{setSea:st,setTime:v=>{x.targetTime=v}});return document.body.classList.add("cel-sea"),xt=requestAnimationFrame(Lt),()=>{pt=!0,cancelAnimationFrame(xt),yt.dispose()}}function oR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Pf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:u=>{let d=+u.target.value;t(f=>({...f,[i]:d}))}}),ut.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&ut.default.createElement("small",null,l))),ut.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ja})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function lR({settings:e,setSettings:t}){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),ut.default.createElement("output",null,e.threadColor.toUpperCase()))),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),ut.default.createElement("output",null,e.waterColor.toUpperCase()))),zf.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>ut.default.createElement("div",{className:"tuner-row",key:n},ut.default.createElement("label",null,ut.default.createElement("span",null,i),ut.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(u=>({...u,[n]:c}))}}),ut.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Qa})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function cR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Hf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let u=+c.target.value;t(d=>({...d,[i]:u}))}}),ut.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...ja})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function uR(){let[e,t]=(0,ut.useState)(null),[n,i]=(0,ut.useState)(!1),[s,a]=(0,ut.useState)(0),[r,o]=(0,ut.useState)(yM),[l,c]=(0,ut.useState)(null),[u,d]=(0,ut.useState)(xM),[f,p]=(0,ut.useState)(!1),[g,b]=(0,ut.useState)(!1),[m,h]=(0,ut.useState)(null),[y,_]=(0,ut.useState)(MM),[M,x]=(0,ut.useState)(!1),[T,C]=(0,ut.useState)(null),[U,A]=(0,ut.useState)(TM),[S,R]=(0,ut.useState)(!1);return(0,ut.useEffect)(()=>{let P;try{P=new Of,t(P)}catch(W){console.warn("WebGL unavailable; using Canvas fallback.",W),b(!0)}let H;try{H=new Bf,c(H)}catch(W){console.warn("Paper WebGL unavailable.",W),p(!0)}let z;try{z=new Ff,h(z)}catch(W){console.warn("Thread WebGL unavailable.",W),x(!0)}let Y;try{Y=new Vf,C(Y)}catch(W){console.warn("Quilling WebGL unavailable.",W),R(!0)}let Q=IM(P,H,z,Y),at=W=>a(W.detail);return window.addEventListener("sea-style-change",at),()=>{Q(),P?.dispose(),H?.dispose(),z?.dispose(),Y?.dispose(),window.removeEventListener("sea-style-change",at)}},[]),(0,ut.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(H0,JSON.stringify(r))}catch{}},[e,r]),(0,ut.useEffect)(()=>{l&&(l.settings=u);try{localStorage.setItem(V0,JSON.stringify(u))}catch{}},[l,u]),(0,ut.useEffect)(()=>{m&&(m.settings=y);try{localStorage.setItem(G0,JSON.stringify(y))}catch{}},[m,y]),(0,ut.useEffect)(()=>{T&&(T.settings=U);try{localStorage.setItem(k0,JSON.stringify(U))}catch{}},[T,U]),s<0||s>3?null:ut.default.createElement("div",{className:"ocean-tuner"},ut.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",ut.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&ut.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?S?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(cR,{settings:U,setSettings:A}):s===2?M?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(lR,{settings:y,setSettings:_}):s===1?f?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(oR,{settings:u,setSettings:d}):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),g?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),ut.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:P=>{let H=P.currentTarget.value;o(z=>({...z,outlineColor:H}))},onChange:P=>{let H=P.target.value;o(z=>({...z,outlineColor:H}))}}),ut.default.createElement("output",null,r.outlineColor.toUpperCase())),ut.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([P,H])=>ut.default.createElement("button",{key:P,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${H}`,"aria-pressed":r.outlineColor.toLowerCase()===P,title:H,style:{backgroundColor:P},onClick:()=>o(z=>({...z,outlineColor:P}))})))),If.map(({key:P,label:H,min:z,max:Y,step:Q,hint:at,unit:W})=>ut.default.createElement("div",{className:"tuner-row",key:P},ut.default.createElement("label",null,ut.default.createElement("span",null,H),ut.default.createElement("input",{type:"range","aria-label":H,min:z,max:Y,step:Q,value:r[P],onChange:Mt=>{let Tt=+Mt.target.value;o(gt=>({...gt,[P]:Tt}))}}),ut.default.createElement("output",null,W?`${r[P].toFixed(1)} ${W}`:`${Math.round(r[P]*100)}%`)),at&&ut.default.createElement("small",null,at))),ut.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...gi})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var Y0=document.createElement("div");Y0.id="react-controls";document.querySelector("#voyage").appendChild(Y0);(0,OM.createRoot)(Y0).render(ut.default.createElement(uR,null));})();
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
