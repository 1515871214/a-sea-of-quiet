(()=>{var SS=Object.create;var Vg=Object.defineProperty;var bS=Object.getOwnPropertyDescriptor;var ES=Object.getOwnPropertyNames;var TS=Object.getPrototypeOf,AS=Object.prototype.hasOwnProperty;var vs=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var wS=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ES(t))!AS.call(e,s)&&s!==n&&Vg(e,s,{get:()=>t[s],enumerable:!(i=bS(t,s))||i.enumerable});return e};var Gg=(e,t,n)=>(n=e!=null?SS(TS(e)):{},wS(t||!e||!e.__esModule?Vg(n,"default",{value:e,enumerable:!0}):n,e));var t0=vs(Zt=>{"use strict";var Vf=Symbol.for("react.transitional.element"),CS=Symbol.for("react.portal"),RS=Symbol.for("react.fragment"),DS=Symbol.for("react.strict_mode"),US=Symbol.for("react.profiler"),LS=Symbol.for("react.consumer"),NS=Symbol.for("react.context"),IS=Symbol.for("react.forward_ref"),OS=Symbol.for("react.suspense"),PS=Symbol.for("react.memo"),Zg=Symbol.for("react.lazy"),kg=Symbol.iterator;function BS(e){return e===null||typeof e!="object"?null:(e=kg&&e[kg]||e["@@iterator"],typeof e=="function"?e:null)}var Kg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jg=Object.assign,Qg={};function $a(e,t,n){this.props=e,this.context=t,this.refs=Qg,this.updater=n||Kg}$a.prototype.isReactComponent={};$a.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};$a.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function jg(){}jg.prototype=$a.prototype;function Gf(e,t,n){this.props=e,this.context=t,this.refs=Qg,this.updater=n||Kg}var kf=Gf.prototype=new jg;kf.constructor=Gf;Jg(kf,$a.prototype);kf.isPureReactComponent=!0;var Xg=Array.isArray,Ne={H:null,A:null,T:null,S:null,V:null},$g=Object.prototype.hasOwnProperty;function Xf(e,t,n,i,s,a){return n=a.ref,{$$typeof:Vf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function zS(e,t){return Xf(e.type,t,void 0,void 0,void 0,e.props)}function Wf(e){return typeof e=="object"&&e!==null&&e.$$typeof===Vf}function FS(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Wg=/\/+/g;function Hf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?FS(""+e.key):t.toString(36)}function qg(){}function HS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(qg,qg):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ja(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Vf:case CS:r=!0;break;case Zg:return r=e._init,ja(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Hf(e,0):i,Xg(s)?(n="",r!=null&&(n=r.replace(Wg,"$&/")+"/"),ja(s,t,n,"",function(c){return c})):s!=null&&(Wf(s)&&(s=zS(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Wg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Xg(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Hf(i,l),r+=ja(i,t,n,a,s);else if(l=BS(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Hf(i,l++),r+=ja(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return ja(HS(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function vc(e,t,n){if(e==null)return e;var i=[],s=0;return ja(e,i,"","",function(a){return t.call(n,a,s++)}),i}function VS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Yg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function GS(){}Zt.Children={map:vc,forEach:function(e,t,n){vc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return vc(e,function(){t++}),t},toArray:function(e){return vc(e,function(t){return t})||[]},only:function(e){if(!Wf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Zt.Component=$a;Zt.Fragment=RS;Zt.Profiler=US;Zt.PureComponent=Gf;Zt.StrictMode=DS;Zt.Suspense=OS;Zt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ne;Zt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ne.H.useMemoCache(e)}};Zt.cache=function(e){return function(){return e.apply(null,arguments)}};Zt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Jg({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!$g.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Xf(e.type,s,void 0,void 0,a,i)};Zt.createContext=function(e){return e={$$typeof:NS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:LS,_context:e},e};Zt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)$g.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Xf(e,a,void 0,void 0,null,s)};Zt.createRef=function(){return{current:null}};Zt.forwardRef=function(e){return{$$typeof:IS,render:e}};Zt.isValidElement=Wf;Zt.lazy=function(e){return{$$typeof:Zg,_payload:{_status:-1,_result:e},_init:VS}};Zt.memo=function(e,t){return{$$typeof:PS,type:e,compare:t===void 0?null:t}};Zt.startTransition=function(e){var t=Ne.T,n={};Ne.T=n;try{var i=e(),s=Ne.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(GS,Yg)}catch(a){Yg(a)}finally{Ne.T=t}};Zt.unstable_useCacheRefresh=function(){return Ne.H.useCacheRefresh()};Zt.use=function(e){return Ne.H.use(e)};Zt.useActionState=function(e,t,n){return Ne.H.useActionState(e,t,n)};Zt.useCallback=function(e,t){return Ne.H.useCallback(e,t)};Zt.useContext=function(e){return Ne.H.useContext(e)};Zt.useDebugValue=function(){};Zt.useDeferredValue=function(e,t){return Ne.H.useDeferredValue(e,t)};Zt.useEffect=function(e,t,n){var i=Ne.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};Zt.useId=function(){return Ne.H.useId()};Zt.useImperativeHandle=function(e,t,n){return Ne.H.useImperativeHandle(e,t,n)};Zt.useInsertionEffect=function(e,t){return Ne.H.useInsertionEffect(e,t)};Zt.useLayoutEffect=function(e,t){return Ne.H.useLayoutEffect(e,t)};Zt.useMemo=function(e,t){return Ne.H.useMemo(e,t)};Zt.useOptimistic=function(e,t){return Ne.H.useOptimistic(e,t)};Zt.useReducer=function(e,t,n){return Ne.H.useReducer(e,t,n)};Zt.useRef=function(e){return Ne.H.useRef(e)};Zt.useState=function(e){return Ne.H.useState(e)};Zt.useSyncExternalStore=function(e,t,n){return Ne.H.useSyncExternalStore(e,t,n)};Zt.useTransition=function(){return Ne.H.useTransition()};Zt.version="19.1.1"});var _c=vs((qC,e0)=>{"use strict";e0.exports=t0()});var h0=vs(Ie=>{"use strict";function Kf(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<yc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Ai(e){return e.length===0?null:e[0]}function Mc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>yc(o,n))l<s&&0>yc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>yc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function yc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Ie.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(n0=performance,Ie.unstable_now=function(){return n0.now()}):(qf=Date,i0=qf.now(),Ie.unstable_now=function(){return qf.now()-i0});var n0,qf,i0,Vi=[],_s=[],kS=1,Jn=null,fn=3,Jf=!1,Do=!1,Uo=!1,Qf=!1,r0=typeof setTimeout=="function"?setTimeout:null,o0=typeof clearTimeout=="function"?clearTimeout:null,s0=typeof setImmediate<"u"?setImmediate:null;function xc(e){for(var t=Ai(_s);t!==null;){if(t.callback===null)Mc(_s);else if(t.startTime<=e)Mc(_s),t.sortIndex=t.expirationTime,Kf(Vi,t);else break;t=Ai(_s)}}function jf(e){if(Uo=!1,xc(e),!Do)if(Ai(Vi)!==null)Do=!0,er||(er=!0,tr());else{var t=Ai(_s);t!==null&&$f(jf,t.startTime-e)}}var er=!1,Lo=-1,l0=5,c0=-1;function u0(){return Qf?!0:!(Ie.unstable_now()-c0<l0)}function Yf(){if(Qf=!1,er){var e=Ie.unstable_now();c0=e;var t=!0;try{t:{Do=!1,Uo&&(Uo=!1,o0(Lo),Lo=-1),Jf=!0;var n=fn;try{e:{for(xc(e),Jn=Ai(Vi);Jn!==null&&!(Jn.expirationTime>e&&u0());){var i=Jn.callback;if(typeof i=="function"){Jn.callback=null,fn=Jn.priorityLevel;var s=i(Jn.expirationTime<=e);if(e=Ie.unstable_now(),typeof s=="function"){Jn.callback=s,xc(e),t=!0;break e}Jn===Ai(Vi)&&Mc(Vi),xc(e)}else Mc(Vi);Jn=Ai(Vi)}if(Jn!==null)t=!0;else{var a=Ai(_s);a!==null&&$f(jf,a.startTime-e),t=!1}}break t}finally{Jn=null,fn=n,Jf=!1}t=void 0}}finally{t?tr():er=!1}}}var tr;typeof s0=="function"?tr=function(){s0(Yf)}:typeof MessageChannel<"u"?(Zf=new MessageChannel,a0=Zf.port2,Zf.port1.onmessage=Yf,tr=function(){a0.postMessage(null)}):tr=function(){r0(Yf,0)};var Zf,a0;function $f(e,t){Lo=r0(function(){e(Ie.unstable_now())},t)}Ie.unstable_IdlePriority=5;Ie.unstable_ImmediatePriority=1;Ie.unstable_LowPriority=4;Ie.unstable_NormalPriority=3;Ie.unstable_Profiling=null;Ie.unstable_UserBlockingPriority=2;Ie.unstable_cancelCallback=function(e){e.callback=null};Ie.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):l0=0<e?Math.floor(1e3/e):5};Ie.unstable_getCurrentPriorityLevel=function(){return fn};Ie.unstable_next=function(e){switch(fn){case 1:case 2:case 3:var t=3;break;default:t=fn}var n=fn;fn=t;try{return e()}finally{fn=n}};Ie.unstable_requestPaint=function(){Qf=!0};Ie.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=fn;fn=e;try{return t()}finally{fn=n}};Ie.unstable_scheduleCallback=function(e,t,n){var i=Ie.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:kS++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Kf(_s,e),Ai(Vi)===null&&e===Ai(_s)&&(Uo?(o0(Lo),Lo=-1):Uo=!0,$f(jf,n-i))):(e.sortIndex=s,Kf(Vi,e),Do||Jf||(Do=!0,er||(er=!0,tr()))),e};Ie.unstable_shouldYield=u0;Ie.unstable_wrapCallback=function(e){var t=fn;return function(){var n=fn;fn=t;try{return e.apply(this,arguments)}finally{fn=n}}}});var d0=vs((ZC,f0)=>{"use strict";f0.exports=h0()});var m0=vs(Sn=>{"use strict";var XS=_c();function p0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ys(){}var Mn={d:{f:ys,r:function(){throw Error(p0(522))},D:ys,C:ys,L:ys,m:ys,X:ys,S:ys,M:ys},p:0,findDOMNode:null},WS=Symbol.for("react.portal");function qS(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:WS,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var No=XS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Sc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mn;Sn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(p0(299));return qS(e,t,null,n)};Sn.flushSync=function(e){var t=No.T,n=Mn.p;try{if(No.T=null,Mn.p=2,e)return e()}finally{No.T=t,Mn.p=n,Mn.d.f()}};Sn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Mn.d.C(e,t))};Sn.prefetchDNS=function(e){typeof e=="string"&&Mn.d.D(e)};Sn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Sc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Mn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Mn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Sn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Sc(t.as,t.crossOrigin);Mn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Mn.d.M(e)};Sn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Sc(n,t.crossOrigin);Mn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Sn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Sc(t.as,t.crossOrigin);Mn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Mn.d.m(e)};Sn.requestFormReset=function(e){Mn.d.r(e)};Sn.unstable_batchedUpdates=function(e,t){return e(t)};Sn.useFormState=function(e,t,n){return No.H.useFormState(e,t,n)};Sn.useFormStatus=function(){return No.H.useHostTransitionStatus()};Sn.version="19.1.1"});var _0=vs((JC,v0)=>{"use strict";function g0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(g0)}catch(e){console.error(e)}}g0(),v0.exports=m0()});var xx=vs(Xu=>{"use strict";var je=d0(),Hv=_c(),YS=_0();function it(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Vv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function xl(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Gv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y0(e){if(xl(e)!==e)throw Error(it(188))}function ZS(e){var t=e.alternate;if(!t){if(t=xl(e),t===null)throw Error(it(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return y0(s),e;if(a===i)return y0(s),t;a=a.sibling}throw Error(it(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(it(189))}}if(n.alternate!==i)throw Error(it(190))}if(n.tag!==3)throw Error(it(188));return n.stateNode.current===n?e:t}function kv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=kv(e),t!==null)return t;e=e.sibling}return null}var Ue=Object.assign,KS=Symbol.for("react.element"),bc=Symbol.for("react.transitional.element"),Go=Symbol.for("react.portal"),lr=Symbol.for("react.fragment"),Xv=Symbol.for("react.strict_mode"),Ud=Symbol.for("react.profiler"),JS=Symbol.for("react.provider"),Wv=Symbol.for("react.consumer"),qi=Symbol.for("react.context"),Ap=Symbol.for("react.forward_ref"),Ld=Symbol.for("react.suspense"),Nd=Symbol.for("react.suspense_list"),wp=Symbol.for("react.memo"),Ss=Symbol.for("react.lazy");Symbol.for("react.scope");var Id=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var QS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var x0=Symbol.iterator;function Io(e){return e===null||typeof e!="object"?null:(e=x0&&e[x0]||e["@@iterator"],typeof e=="function"?e:null)}var jS=Symbol.for("react.client.reference");function Od(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===jS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case lr:return"Fragment";case Ud:return"Profiler";case Xv:return"StrictMode";case Ld:return"Suspense";case Nd:return"SuspenseList";case Id:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Go:return"Portal";case qi:return(e.displayName||"Context")+".Provider";case Wv:return(e._context.displayName||"Context")+".Consumer";case Ap:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case wp:return t=e.displayName||null,t!==null?t:Od(e.type)||"Memo";case Ss:t=e._payload,e=e._init;try{return Od(e(t))}catch{}}return null}var ko=Array.isArray,Ht=Hv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=YS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fa={pending:!1,data:null,method:null,action:null},Pd=[],cr=-1;function Ni(e){return{current:e}}function rn(e){0>cr||(e.current=Pd[cr],Pd[cr]=null,cr--)}function Pe(e,t){cr++,Pd[cr]=e.current,e.current=t}var Di=Ni(null),rl=Ni(null),Ls=Ni(null),$c=Ni(null);function tu(e,t){switch(Pe(Ls,t),Pe(rl,e),Pe(Di,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Av(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Av(t),e=lx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rn(Di),Pe(Di,e)}function Cr(){rn(Di),rn(rl),rn(Ls)}function Bd(e){e.memoizedState!==null&&Pe($c,e);var t=Di.current,n=lx(t,e.type);t!==n&&(Pe(rl,e),Pe(Di,n))}function eu(e){rl.current===e&&(rn(Di),rn(rl)),$c.current===e&&(rn($c),gl._currentValue=fa)}var zd=Object.prototype.hasOwnProperty,Cp=je.unstable_scheduleCallback,td=je.unstable_cancelCallback,$S=je.unstable_shouldYield,t1=je.unstable_requestPaint,Ui=je.unstable_now,e1=je.unstable_getCurrentPriorityLevel,qv=je.unstable_ImmediatePriority,Yv=je.unstable_UserBlockingPriority,nu=je.unstable_NormalPriority,n1=je.unstable_LowPriority,Zv=je.unstable_IdlePriority,i1=je.log,s1=je.unstable_setDisableYieldValue,Ml=null,Hn=null;function Cs(e){if(typeof i1=="function"&&s1(e),Hn&&typeof Hn.setStrictMode=="function")try{Hn.setStrictMode(Ml,e)}catch{}}var Vn=Math.clz32?Math.clz32:o1,a1=Math.log,r1=Math.LN2;function o1(e){return e>>>=0,e===0?32:31-(a1(e)/r1|0)|0}var Ec=256,Tc=4194304;function ca(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ru(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ca(i):(r&=o,r!==0?s=ca(r):n||(n=o&~e,n!==0&&(s=ca(n))))):(o=i&~a,o!==0?s=ca(o):r!==0?s=ca(r):n||(n=i&~e,n!==0&&(s=ca(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Sl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function l1(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Kv(){var e=Ec;return Ec<<=1,(Ec&4194048)===0&&(Ec=256),e}function Jv(){var e=Tc;return Tc<<=1,(Tc&62914560)===0&&(Tc=4194304),e}function ed(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function c1(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-Vn(n),d=1<<h;o[h]=0,l[h]=-1;var f=c[h];if(f!==null)for(c[h]=null,h=0;h<f.length;h++){var p=f[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&Qv(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Qv(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Vn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function jv(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Vn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Rp(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dp(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function $v(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:_x(e.type))}function u1(e,t){var n=de.p;try{return de.p=e,t()}finally{de.p=n}}var ks=Math.random().toString(36).slice(2),dn="__reactFiber$"+ks,Un="__reactProps$"+ks,Fr="__reactContainer$"+ks,Fd="__reactEvents$"+ks,h1="__reactListeners$"+ks,f1="__reactHandles$"+ks,M0="__reactResources$"+ks,El="__reactMarker$"+ks;function Up(e){delete e[dn],delete e[Un],delete e[Fd],delete e[h1],delete e[f1]}function ur(e){var t=e[dn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Fr]||n[dn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Rv(e);e!==null;){if(n=e[dn])return n;e=Rv(e)}return t}e=n,n=e.parentNode}return null}function Hr(e){if(e=e[dn]||e[Fr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Xo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(it(33))}function xr(e){var t=e[M0];return t||(t=e[M0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function sn(e){e[El]=!0}var t_=new Set,e_={};function ba(e,t){Rr(e,t),Rr(e+"Capture",t)}function Rr(e,t){for(e_[e]=t,e=0;e<t.length;e++)t_.add(t[e])}var d1=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),S0={},b0={};function p1(e){return zd.call(b0,e)?!0:zd.call(S0,e)?!1:d1.test(e)?b0[e]=!0:(S0[e]=!0,!1)}function Hc(e,t,n){if(p1(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Ac(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Gi(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var nd,E0;function ar(e){if(nd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);nd=t&&t[1]||"",E0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+nd+e+E0}var id=!1;function sd(e,t){if(!e||id)return"";id=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var f=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){f=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){f=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=s);break}}}finally{id=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ar(n):""}function m1(e){switch(e.tag){case 26:case 27:case 5:return ar(e.type);case 16:return ar("Lazy");case 13:return ar("Suspense");case 19:return ar("SuspenseList");case 0:case 15:return sd(e.type,!1);case 11:return sd(e.type.render,!1);case 1:return sd(e.type,!0);case 31:return ar("Activity");default:return""}}function T0(e){try{var t="";do t+=m1(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function jn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function n_(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function g1(e){var t=n_(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function iu(e){e._valueTracker||(e._valueTracker=g1(e))}function i_(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=n_(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function su(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var v1=/[\n"\\]/g;function ei(e){return e.replace(v1,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Hd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jn(t)):e.value!==""+jn(t)&&(e.value=""+jn(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Vd(e,r,jn(t)):n!=null?Vd(e,r,jn(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+jn(o):e.removeAttribute("name")}function s_(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+jn(n):"",t=t!=null?""+jn(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Vd(e,t,n){t==="number"&&su(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Mr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+jn(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function a_(e,t,n){if(t!=null&&(t=""+jn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jn(n):""}function r_(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(it(92));if(ko(i)){if(1<i.length)throw Error(it(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=jn(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Dr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _1=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function A0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||_1.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function o_(e,t,n){if(t!=null&&typeof t!="object")throw Error(it(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&A0(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&A0(e,a,t[a])}function Lp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var y1=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),x1=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Vc(e){return x1.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Gd=null;function Np(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var hr=null,Sr=null;function w0(e){var t=Hr(e);if(t&&(e=t.stateNode)){var n=e[Un]||null;t:switch(e=t.stateNode,t.type){case"input":if(Hd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ei(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Un]||null;if(!s)throw Error(it(90));Hd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&i_(i)}break t;case"textarea":a_(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Mr(e,!!n.multiple,t,!1)}}}var ad=!1;function l_(e,t,n){if(ad)return e(t,n);ad=!0;try{var i=e(t);return i}finally{if(ad=!1,(hr!==null||Sr!==null)&&(Fu(),hr&&(t=hr,e=Sr,Sr=hr=null,w0(t),e)))for(t=0;t<e.length;t++)w0(e[t])}}function ol(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Un]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(it(231,t,typeof n));return n}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kd=!1;if($i)try{nr={},Object.defineProperty(nr,"passive",{get:function(){kd=!0}}),window.addEventListener("test",nr,nr),window.removeEventListener("test",nr,nr)}catch{kd=!1}var nr,Rs=null,Ip=null,Gc=null;function c_(){if(Gc)return Gc;var e,t=Ip,n=t.length,i,s="value"in Rs?Rs.value:Rs.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Gc=s.slice(e,1<i?1-i:void 0)}function kc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wc(){return!0}function C0(){return!1}function Ln(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?wc:C0,this.isPropagationStopped=C0,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=wc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=wc)},persist:function(){},isPersistent:wc}),t}var Ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Du=Ln(Ea),Tl=Ue({},Ea,{view:0,detail:0}),M1=Ln(Tl),rd,od,Oo,Uu=Ue({},Tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Op,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Oo&&(Oo&&e.type==="mousemove"?(rd=e.screenX-Oo.screenX,od=e.screenY-Oo.screenY):od=rd=0,Oo=e),rd)},movementY:function(e){return"movementY"in e?e.movementY:od}}),R0=Ln(Uu),S1=Ue({},Uu,{dataTransfer:0}),b1=Ln(S1),E1=Ue({},Tl,{relatedTarget:0}),ld=Ln(E1),T1=Ue({},Ea,{animationName:0,elapsedTime:0,pseudoElement:0}),A1=Ln(T1),w1=Ue({},Ea,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),C1=Ln(w1),R1=Ue({},Ea,{data:0}),D0=Ln(R1),D1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},L1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function N1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=L1[e])?!!t[e]:!1}function Op(){return N1}var I1=Ue({},Tl,{key:function(e){if(e.key){var t=D1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=kc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?U1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Op,charCode:function(e){return e.type==="keypress"?kc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),O1=Ln(I1),P1=Ue({},Uu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),U0=Ln(P1),B1=Ue({},Tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Op}),z1=Ln(B1),F1=Ue({},Ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),H1=Ln(F1),V1=Ue({},Uu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),G1=Ln(V1),k1=Ue({},Ea,{newState:0,oldState:0}),X1=Ln(k1),W1=[9,13,27,32],Pp=$i&&"CompositionEvent"in window,qo=null;$i&&"documentMode"in document&&(qo=document.documentMode);var q1=$i&&"TextEvent"in window&&!qo,u_=$i&&(!Pp||qo&&8<qo&&11>=qo),L0=" ",N0=!1;function h_(e,t){switch(e){case"keyup":return W1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function f_(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var fr=!1;function Y1(e,t){switch(e){case"compositionend":return f_(t);case"keypress":return t.which!==32?null:(N0=!0,L0);case"textInput":return e=t.data,e===L0&&N0?null:e;default:return null}}function Z1(e,t){if(fr)return e==="compositionend"||!Pp&&h_(e,t)?(e=c_(),Gc=Ip=Rs=null,fr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return u_&&t.locale!=="ko"?null:t.data;default:return null}}var K1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function I0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!K1[e.type]:t==="textarea"}function d_(e,t,n,i){hr?Sr?Sr.push(i):Sr=[i]:hr=i,t=Su(t,"onChange"),0<t.length&&(n=new Du("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Yo=null,ll=null;function J1(e){ax(e,0)}function Lu(e){var t=Xo(e);if(i_(t))return e}function O0(e,t){if(e==="change")return t}var p_=!1;$i&&($i?(Rc="oninput"in document,Rc||(cd=document.createElement("div"),cd.setAttribute("oninput","return;"),Rc=typeof cd.oninput=="function"),Cc=Rc):Cc=!1,p_=Cc&&(!document.documentMode||9<document.documentMode));var Cc,Rc,cd;function P0(){Yo&&(Yo.detachEvent("onpropertychange",m_),ll=Yo=null)}function m_(e){if(e.propertyName==="value"&&Lu(ll)){var t=[];d_(t,ll,e,Np(e)),l_(J1,t)}}function Q1(e,t,n){e==="focusin"?(P0(),Yo=t,ll=n,Yo.attachEvent("onpropertychange",m_)):e==="focusout"&&P0()}function j1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Lu(ll)}function $1(e,t){if(e==="click")return Lu(t)}function tb(e,t){if(e==="input"||e==="change")return Lu(t)}function eb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xn=typeof Object.is=="function"?Object.is:eb;function cl(e,t){if(Xn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!zd.call(t,s)||!Xn(e[s],t[s]))return!1}return!0}function B0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function z0(e,t){var n=B0(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=B0(n)}}function g_(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?g_(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function v_(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=su(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=su(e.document)}return t}function Bp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var nb=$i&&"documentMode"in document&&11>=document.documentMode,dr=null,Xd=null,Zo=null,Wd=!1;function F0(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wd||dr==null||dr!==su(i)||(i=dr,"selectionStart"in i&&Bp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Zo&&cl(Zo,i)||(Zo=i,i=Su(Xd,"onSelect"),0<i.length&&(t=new Du("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=dr)))}function la(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var pr={animationend:la("Animation","AnimationEnd"),animationiteration:la("Animation","AnimationIteration"),animationstart:la("Animation","AnimationStart"),transitionrun:la("Transition","TransitionRun"),transitionstart:la("Transition","TransitionStart"),transitioncancel:la("Transition","TransitionCancel"),transitionend:la("Transition","TransitionEnd")},ud={},__={};$i&&(__=document.createElement("div").style,"AnimationEvent"in window||(delete pr.animationend.animation,delete pr.animationiteration.animation,delete pr.animationstart.animation),"TransitionEvent"in window||delete pr.transitionend.transition);function Ta(e){if(ud[e])return ud[e];if(!pr[e])return e;var t=pr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in __)return ud[e]=t[n];return e}var y_=Ta("animationend"),x_=Ta("animationiteration"),M_=Ta("animationstart"),ib=Ta("transitionrun"),sb=Ta("transitionstart"),ab=Ta("transitioncancel"),S_=Ta("transitionend"),b_=new Map,qd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qd.push("scrollEnd");function gi(e,t){b_.set(e,t),ba(t,[e])}var H0=new WeakMap;function ni(e,t){if(typeof e=="object"&&e!==null){var n=H0.get(e);return n!==void 0?n:(t={value:e,source:t,stack:T0(t)},H0.set(e,t),t)}return{value:e,source:t,stack:T0(t)}}var Qn=[],mr=0,zp=0;function Nu(){for(var e=mr,t=zp=mr=0;t<e;){var n=Qn[t];Qn[t++]=null;var i=Qn[t];Qn[t++]=null;var s=Qn[t];Qn[t++]=null;var a=Qn[t];if(Qn[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&E_(n,s,a)}}function Iu(e,t,n,i){Qn[mr++]=e,Qn[mr++]=t,Qn[mr++]=n,Qn[mr++]=i,zp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Fp(e,t,n,i){return Iu(e,t,n,i),au(e)}function Vr(e,t){return Iu(e,null,null,t),au(e)}function E_(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Vn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function au(e){if(50<sl)throw sl=0,dp=null,Error(it(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var gr={};function rb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fn(e,t,n,i){return new rb(e,t,n,i)}function Hp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qi(e,t){var n=e.alternate;return n===null?(n=Fn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function T_(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Xc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Hp(e)&&(r=1);else if(typeof e=="string")r=rE(e,n,Di.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Id:return e=Fn(31,n,t,s),e.elementType=Id,e.lanes=a,e;case lr:return da(n.children,s,a,t);case Xv:r=8,s|=24;break;case Ud:return e=Fn(12,n,t,s|2),e.elementType=Ud,e.lanes=a,e;case Ld:return e=Fn(13,n,t,s),e.elementType=Ld,e.lanes=a,e;case Nd:return e=Fn(19,n,t,s),e.elementType=Nd,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case JS:case qi:r=10;break t;case Wv:r=9;break t;case Ap:r=11;break t;case wp:r=14;break t;case Ss:r=16,i=null;break t}r=29,n=Error(it(130,e===null?"null":typeof e,"")),i=null}return t=Fn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function da(e,t,n,i){return e=Fn(7,e,i,t),e.lanes=n,e}function hd(e,t,n){return e=Fn(6,e,null,t),e.lanes=n,e}function fd(e,t,n){return t=Fn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var vr=[],_r=0,ru=null,ou=0,$n=[],ti=0,pa=null,Yi=1,Zi="";function ua(e,t){vr[_r++]=ou,vr[_r++]=ru,ru=e,ou=t}function A_(e,t,n){$n[ti++]=Yi,$n[ti++]=Zi,$n[ti++]=pa,pa=e;var i=Yi;e=Zi;var s=32-Vn(i)-1;i&=~(1<<s),n+=1;var a=32-Vn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Yi=1<<32-Vn(t)+s|n<<s|i,Zi=a+e}else Yi=1<<a|n<<s|i,Zi=e}function Vp(e){e.return!==null&&(ua(e,1),A_(e,1,0))}function Gp(e){for(;e===ru;)ru=vr[--_r],vr[_r]=null,ou=vr[--_r],vr[_r]=null;for(;e===pa;)pa=$n[--ti],$n[ti]=null,Zi=$n[--ti],$n[ti]=null,Yi=$n[--ti],$n[ti]=null}var bn=null,Fe=null,fe=!1,ma=null,Ci=!1,Yd=Error(it(519));function ya(e){var t=Error(it(418,""));throw ul(ni(t,e)),Yd}function V0(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[dn]=e,t[Un]=i,n){case"dialog":te("cancel",t),te("close",t);break;case"iframe":case"object":case"embed":te("load",t);break;case"video":case"audio":for(n=0;n<dl.length;n++)te(dl[n],t);break;case"source":te("error",t);break;case"img":case"image":case"link":te("error",t),te("load",t);break;case"details":te("toggle",t);break;case"input":te("invalid",t),s_(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),iu(t);break;case"select":te("invalid",t);break;case"textarea":te("invalid",t),r_(t,i.value,i.defaultValue,i.children),iu(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||ox(t.textContent,n)?(i.popover!=null&&(te("beforetoggle",t),te("toggle",t)),i.onScroll!=null&&te("scroll",t),i.onScrollEnd!=null&&te("scrollend",t),i.onClick!=null&&(t.onclick=Gu),t=!0):t=!1,t||ya(e)}function G0(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:bn=bn.return}}function Po(e){if(e!==bn)return!1;if(!fe)return G0(e),fe=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||yp(e.type,e.memoizedProps)),n=!n),n&&Fe&&ya(e),G0(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(it(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Fe=mi(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Fe=null}}else t===27?(t=Fe,Xs(e.type)?(e=Sp,Sp=null,Fe=e):Fe=t):Fe=bn?mi(e.stateNode.nextSibling):null;return!0}function Al(){Fe=bn=null,fe=!1}function k0(){var e=ma;return e!==null&&(Dn===null?Dn=e:Dn.push.apply(Dn,e),ma=null),e}function ul(e){ma===null?ma=[e]:ma.push(e)}var Zd=Ni(null),Aa=null,Ki=null;function Es(e,t,n){Pe(Zd,t._currentValue),t._currentValue=n}function ji(e){e._currentValue=Zd.current,rn(Zd)}function Kd(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Jd(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Kd(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(it(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Kd(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function wl(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(it(387));if(r=r.memoizedProps,r!==null){var o=s.type;Xn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===$c.current){if(r=s.alternate,r===null)throw Error(it(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(gl):e=[gl])}s=s.return}e!==null&&Jd(t,e,n,i),t.flags|=262144}function lu(e){for(e=e.firstContext;e!==null;){if(!Xn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function xa(e){Aa=e,Ki=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function pn(e){return w_(Aa,e)}function Dc(e,t){return Aa===null&&xa(e),w_(e,t)}function w_(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ki===null){if(e===null)throw Error(it(308));Ki=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ki=Ki.next=t;return n}var ob=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},lb=je.unstable_scheduleCallback,cb=je.unstable_NormalPriority,Je={$$typeof:qi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kp(){return{controller:new ob,data:new Map,refCount:0}}function Cl(e){e.refCount--,e.refCount===0&&lb(cb,function(){e.controller.abort()})}var Ko=null,Qd=0,Ur=0,br=null;function ub(e,t){if(Ko===null){var n=Ko=[];Qd=0,Ur=fm(),br={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Qd++,t.then(X0,X0),t}function X0(){if(--Qd===0&&Ko!==null){br!==null&&(br.status="fulfilled");var e=Ko;Ko=null,Ur=0,br=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function hb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var W0=Ht.S;Ht.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&ub(e,t),W0!==null&&W0(e,t)};var ga=Ni(null);function Xp(){var e=ga.current;return e!==null?e:Ce.pooledCache}function Wc(e,t){t===null?Pe(ga,ga.current):Pe(ga,t.pool)}function C_(){var e=Xp();return e===null?null:{parent:Je._currentValue,pool:e}}var Rl=Error(it(460)),R_=Error(it(474)),Ou=Error(it(542)),jd={then:function(){}};function q0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Uc(){}function D_(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Uc,Uc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Z0(e),e;default:if(typeof t.status=="string")t.then(Uc,Uc);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(it(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Z0(e),e}throw Jo=t,Rl}}var Jo=null;function Y0(){if(Jo===null)throw Error(it(459));var e=Jo;return Jo=null,e}function Z0(e){if(e===Rl||e===Ou)throw Error(it(483))}var bs=!1;function Wp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $d(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ns(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Is(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ve&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=au(e),E_(e,null,n),t}return Iu(e,i,t,n),au(e)}function Qo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,jv(e,n)}}function dd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var tp=!1;function jo(){if(tp){var e=br;if(e!==null)throw e}}function $o(e,t,n,i){tp=!1;var s=e.updateQueue;bs=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(ae&f)===f:(i&f)===f){f!==0&&f===Ur&&(tp=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,E=o;f=t;var g=n;switch(E.tag){case 1:if(v=E.payload,typeof v=="function"){d=v.call(g,d,f);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=E.payload,f=typeof v=="function"?v.call(g,d,f):v,f==null)break t;d=Ue({},d,f);break t;case 2:bs=!0}}f=o.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),Gs|=r,e.lanes=r,e.memoizedState=d}}function U_(e,t){if(typeof e!="function")throw Error(it(191,e));e.call(t)}function L_(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)U_(n[e],t)}var Lr=Ni(null),cu=Ni(0);function K0(e,t){e=ns,Pe(cu,e),Pe(Lr,t),ns=e|t.baseLanes}function ep(){Pe(cu,ns),Pe(Lr,Lr.current)}function qp(){ns=cu.current,rn(Lr),rn(cu)}var Hs=0,Qt=null,Me=null,We=null,uu=!1,Er=!1,Ma=!1,hu=0,hl=0,Tr=null,fb=0;function Ge(){throw Error(it(321))}function Yp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xn(e[n],t[n]))return!1;return!0}function Zp(e,t,n,i,s,a){return Hs=a,Qt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ht.H=e===null||e.memoizedState===null?cy:uy,Ma=!1,a=n(i,s),Ma=!1,Er&&(a=I_(t,n,i,s)),N_(e),a}function N_(e){Ht.H=fu;var t=Me!==null&&Me.next!==null;if(Hs=0,We=Me=Qt=null,uu=!1,hl=0,Tr=null,t)throw Error(it(300));e===null||an||(e=e.dependencies,e!==null&&lu(e)&&(an=!0))}function I_(e,t,n,i){Qt=e;var s=0;do{if(Er&&(Tr=null),hl=0,Er=!1,25<=s)throw Error(it(301));if(s+=1,We=Me=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ht.H=yb,a=t(n,i)}while(Er);return a}function db(){var e=Ht.H,t=e.useState()[0];return t=typeof t.then=="function"?Dl(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(Qt.flags|=1024),t}function Kp(){var e=hu!==0;return hu=0,e}function Jp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Qp(e){if(uu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}uu=!1}Hs=0,We=Me=Qt=null,Er=!1,hl=hu=0,Tr=null}function Cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?Qt.memoizedState=We=e:We=We.next=e,We}function qe(){if(Me===null){var e=Qt.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=We===null?Qt.memoizedState:We.next;if(t!==null)We=t,Me=e;else{if(e===null)throw Qt.alternate===null?Error(it(467)):Error(it(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},We===null?Qt.memoizedState=We=e:We=We.next=e}return We}function jp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Dl(e){var t=hl;return hl+=1,Tr===null&&(Tr=[]),e=D_(Tr,e,t),t=Qt,(We===null?t.memoizedState:We.next)===null&&(t=t.alternate,Ht.H=t===null||t.memoizedState===null?cy:uy),e}function Pu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Dl(e);if(e.$$typeof===qi)return pn(e)}throw Error(it(438,String(e)))}function $p(e){var t=null,n=Qt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Qt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=jp(),Qt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=QS;return t.index++,n}function ts(e,t){return typeof t=="function"?t(e):t}function qc(e){var t=qe();return tm(t,Me,e)}function tm(e,t,n){var i=e.queue;if(i===null)throw Error(it(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ae&d)===d:(Hs&d)===d){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ur&&(h=!0);else if((Hs&f)===f){c=c.next,f===Ur&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Qt.lanes|=f,Gs|=f;d=c.action,Ma&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,Qt.lanes|=d,Gs|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Xn(a,e.memoizedState)&&(an=!0,h&&(n=br,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function pd(e){var t=qe(),n=t.queue;if(n===null)throw Error(it(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Xn(a,t.memoizedState)||(an=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function O_(e,t,n){var i=Qt,s=qe(),a=fe;if(a){if(n===void 0)throw Error(it(407));n=n()}else n=t();var r=!Xn((Me||s).memoizedState,n);r&&(s.memoizedState=n,an=!0),s=s.queue;var o=z_.bind(null,i,s,e);if(Ul(2048,8,o,[e]),s.getSnapshot!==t||r||We!==null&&We.memoizedState.tag&1){if(i.flags|=2048,Nr(9,Bu(),B_.bind(null,i,s,n,t),null),Ce===null)throw Error(it(349));a||(Hs&124)!==0||P_(i,t,n)}return n}function P_(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Qt.updateQueue,t===null?(t=jp(),Qt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function B_(e,t,n,i){t.value=n,t.getSnapshot=i,F_(t)&&H_(e)}function z_(e,t,n){return n(function(){F_(t)&&H_(e)})}function F_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xn(e,n)}catch{return!0}}function H_(e){var t=Vr(e,2);t!==null&&kn(t,e,2)}function np(e){var t=Cn();if(typeof e=="function"){var n=e;if(e=n(),Ma){Cs(!0);try{n()}finally{Cs(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:e},t}function V_(e,t,n,i){return e.baseState=n,tm(e,Me,typeof i=="function"?i:ts)}function pb(e,t,n,i,s){if(zu(e))throw Error(it(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ht.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,G_(t,a)):(a.next=n.next,t.pending=n.next=a)}}function G_(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ht.T,r={};Ht.T=r;try{var o=n(s,i),l=Ht.S;l!==null&&l(r,o),J0(e,t,o)}catch(c){ip(e,t,c)}finally{Ht.T=a}}else try{a=n(s,i),J0(e,t,a)}catch(c){ip(e,t,c)}}function J0(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Q0(e,t,i)},function(i){return ip(e,t,i)}):Q0(e,t,n)}function Q0(e,t,n){t.status="fulfilled",t.value=n,k_(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,G_(e,n)))}function ip(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,k_(t),t=t.next;while(t!==i)}e.action=null}function k_(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function X_(e,t){return t}function j0(e,t){if(fe){var n=Ce.formState;if(n!==null){t:{var i=Qt;if(fe){if(Fe){e:{for(var s=Fe,a=Ci;s.nodeType!==8;){if(!a){s=null;break e}if(s=mi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Fe=mi(s.nextSibling),i=s.data==="F!";break t}}ya(i)}i=!1}i&&(t=n[0])}}return n=Cn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:X_,lastRenderedState:t},n.queue=i,n=ry.bind(null,Qt,i),i.dispatch=n,i=np(!1),a=sm.bind(null,Qt,!1,i.queue),i=Cn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=pb.bind(null,Qt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function $0(e){var t=qe();return W_(t,Me,e)}function W_(e,t,n){if(t=tm(e,t,X_)[0],e=qc(ts)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Dl(t)}catch(r){throw r===Rl?Ou:r}else i=t;t=qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Qt.flags|=2048,Nr(9,Bu(),mb.bind(null,s,n),null)),[i,a,e]}function mb(e,t){e.action=t}function tv(e){var t=qe(),n=Me;if(n!==null)return W_(t,n,e);qe(),t=t.memoizedState,n=qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Nr(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Qt.updateQueue,t===null&&(t=jp(),Qt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Bu(){return{destroy:void 0,resource:void 0}}function q_(){return qe().memoizedState}function Yc(e,t,n,i){var s=Cn();i=i===void 0?null:i,Qt.flags|=e,s.memoizedState=Nr(1|t,Bu(),n,i)}function Ul(e,t,n,i){var s=qe();i=i===void 0?null:i;var a=s.memoizedState.inst;Me!==null&&i!==null&&Yp(i,Me.memoizedState.deps)?s.memoizedState=Nr(t,a,n,i):(Qt.flags|=e,s.memoizedState=Nr(1|t,a,n,i))}function ev(e,t){Yc(8390656,8,e,t)}function Y_(e,t){Ul(2048,8,e,t)}function Z_(e,t){return Ul(4,2,e,t)}function K_(e,t){return Ul(4,4,e,t)}function J_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Q_(e,t,n){n=n!=null?n.concat([e]):null,Ul(4,4,J_.bind(null,t,e),n)}function em(){}function j_(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Yp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function $_(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Yp(t,i[1]))return i[0];if(i=e(),Ma){Cs(!0);try{e()}finally{Cs(!1)}}return n.memoizedState=[i,t],i}function nm(e,t,n){return n===void 0||(Hs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=ky(),Qt.lanes|=e,Gs|=e,n)}function ty(e,t,n,i){return Xn(n,t)?n:Lr.current!==null?(e=nm(e,n,i),Xn(e,t)||(an=!0),e):(Hs&42)===0?(an=!0,e.memoizedState=n):(e=ky(),Qt.lanes|=e,Gs|=e,t)}function ey(e,t,n,i,s){var a=de.p;de.p=a!==0&&8>a?a:8;var r=Ht.T,o={};Ht.T=o,sm(e,!1,t,n);try{var l=s(),c=Ht.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=hb(l,i);tl(e,t,h,Gn(e))}else tl(e,t,i,Gn(e))}catch(d){tl(e,t,{then:function(){},status:"rejected",reason:d},Gn())}finally{de.p=a,Ht.T=r}}function gb(){}function sp(e,t,n,i){if(e.tag!==5)throw Error(it(476));var s=ny(e).queue;ey(e,s,t,fa,n===null?gb:function(){return iy(e),n(i)})}function ny(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:fa,baseState:fa,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:fa},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ts,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function iy(e){var t=ny(e).next.queue;tl(e,t,{},Gn())}function im(){return pn(gl)}function sy(){return qe().memoizedState}function ay(){return qe().memoizedState}function vb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Gn();e=Ns(n);var i=Is(t,e,n);i!==null&&(kn(i,t,n),Qo(i,t,n)),t={cache:kp()},e.payload=t;return}t=t.return}}function _b(e,t,n){var i=Gn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},zu(e)?oy(t,n):(n=Fp(e,t,n,i),n!==null&&(kn(n,e,i),ly(n,t,i)))}function ry(e,t,n){var i=Gn();tl(e,t,n,i)}function tl(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(zu(e))oy(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Xn(o,r))return Iu(e,t,s,0),Ce===null&&Nu(),!1}catch{}finally{}if(n=Fp(e,t,s,i),n!==null)return kn(n,e,i),ly(n,t,i),!0}return!1}function sm(e,t,n,i){if(i={lane:2,revertLane:fm(),action:i,hasEagerState:!1,eagerState:null,next:null},zu(e)){if(t)throw Error(it(479))}else t=Fp(e,n,i,2),t!==null&&kn(t,e,2)}function zu(e){var t=e.alternate;return e===Qt||t!==null&&t===Qt}function oy(e,t){Er=uu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ly(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,jv(e,n)}}var fu={readContext:pn,use:Pu,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge},cy={readContext:pn,use:Pu,useCallback:function(e,t){return Cn().memoizedState=[e,t===void 0?null:t],e},useContext:pn,useEffect:ev,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Yc(4194308,4,J_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Yc(4194308,4,e,t)},useInsertionEffect:function(e,t){Yc(4,2,e,t)},useMemo:function(e,t){var n=Cn();t=t===void 0?null:t;var i=e();if(Ma){Cs(!0);try{e()}finally{Cs(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Cn();if(n!==void 0){var s=n(t);if(Ma){Cs(!0);try{n(t)}finally{Cs(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=_b.bind(null,Qt,e),[i.memoizedState,e]},useRef:function(e){var t=Cn();return e={current:e},t.memoizedState=e},useState:function(e){e=np(e);var t=e.queue,n=ry.bind(null,Qt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:em,useDeferredValue:function(e,t){var n=Cn();return nm(n,e,t)},useTransition:function(){var e=np(!1);return e=ey.bind(null,Qt,e.queue,!0,!1),Cn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Qt,s=Cn();if(fe){if(n===void 0)throw Error(it(407));n=n()}else{if(n=t(),Ce===null)throw Error(it(349));(ae&124)!==0||P_(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,ev(z_.bind(null,i,a,e),[e]),i.flags|=2048,Nr(9,Bu(),B_.bind(null,i,a,n,t),null),n},useId:function(){var e=Cn(),t=Ce.identifierPrefix;if(fe){var n=Zi,i=Yi;n=(i&~(1<<32-Vn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=hu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=fb++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:im,useFormState:j0,useActionState:j0,useOptimistic:function(e){var t=Cn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=sm.bind(null,Qt,!0,n),n.dispatch=t,[e,t]},useMemoCache:$p,useCacheRefresh:function(){return Cn().memoizedState=vb.bind(null,Qt)}},uy={readContext:pn,use:Pu,useCallback:j_,useContext:pn,useEffect:Y_,useImperativeHandle:Q_,useInsertionEffect:Z_,useLayoutEffect:K_,useMemo:$_,useReducer:qc,useRef:q_,useState:function(){return qc(ts)},useDebugValue:em,useDeferredValue:function(e,t){var n=qe();return ty(n,Me.memoizedState,e,t)},useTransition:function(){var e=qc(ts)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:Dl(e),t]},useSyncExternalStore:O_,useId:sy,useHostTransitionStatus:im,useFormState:$0,useActionState:$0,useOptimistic:function(e,t){var n=qe();return V_(n,Me,e,t)},useMemoCache:$p,useCacheRefresh:ay},yb={readContext:pn,use:Pu,useCallback:j_,useContext:pn,useEffect:Y_,useImperativeHandle:Q_,useInsertionEffect:Z_,useLayoutEffect:K_,useMemo:$_,useReducer:pd,useRef:q_,useState:function(){return pd(ts)},useDebugValue:em,useDeferredValue:function(e,t){var n=qe();return Me===null?nm(n,e,t):ty(n,Me.memoizedState,e,t)},useTransition:function(){var e=pd(ts)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:Dl(e),t]},useSyncExternalStore:O_,useId:sy,useHostTransitionStatus:im,useFormState:tv,useActionState:tv,useOptimistic:function(e,t){var n=qe();return Me!==null?V_(n,Me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:$p,useCacheRefresh:ay},Ar=null,fl=0;function Lc(e){var t=fl;return fl+=1,Ar===null&&(Ar=[]),D_(Ar,e,t)}function Bo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Nc(e,t){throw t.$$typeof===KS?Error(it(525)):(e=Object.prototype.toString.call(t),Error(it(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nv(e){var t=e._init;return t(e._payload)}function hy(e){function t(u,_){if(e){var M=u.deletions;M===null?(u.deletions=[_],u.flags|=16):M.push(_)}}function n(u,_){if(!e)return null;for(;_!==null;)t(u,_),_=_.sibling;return null}function i(u){for(var _=new Map;u!==null;)u.key!==null?_.set(u.key,u):_.set(u.index,u),u=u.sibling;return _}function s(u,_){return u=Qi(u,_),u.index=0,u.sibling=null,u}function a(u,_,M){return u.index=M,e?(M=u.alternate,M!==null?(M=M.index,M<_?(u.flags|=67108866,_):M):(u.flags|=67108866,_)):(u.flags|=1048576,_)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,_,M,y){return _===null||_.tag!==6?(_=hd(M,u.mode,y),_.return=u,_):(_=s(_,M),_.return=u,_)}function l(u,_,M,y){var x=M.type;return x===lr?h(u,_,M.props.children,y,M.key):_!==null&&(_.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ss&&nv(x)===_.type)?(_=s(_,M.props),Bo(_,M),_.return=u,_):(_=Xc(M.type,M.key,M.props,null,u.mode,y),Bo(_,M),_.return=u,_)}function c(u,_,M,y){return _===null||_.tag!==4||_.stateNode.containerInfo!==M.containerInfo||_.stateNode.implementation!==M.implementation?(_=fd(M,u.mode,y),_.return=u,_):(_=s(_,M.children||[]),_.return=u,_)}function h(u,_,M,y,x){return _===null||_.tag!==7?(_=da(M,u.mode,y,x),_.return=u,_):(_=s(_,M),_.return=u,_)}function d(u,_,M){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=hd(""+_,u.mode,M),_.return=u,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case bc:return M=Xc(_.type,_.key,_.props,null,u.mode,M),Bo(M,_),M.return=u,M;case Go:return _=fd(_,u.mode,M),_.return=u,_;case Ss:var y=_._init;return _=y(_._payload),d(u,_,M)}if(ko(_)||Io(_))return _=da(_,u.mode,M,null),_.return=u,_;if(typeof _.then=="function")return d(u,Lc(_),M);if(_.$$typeof===qi)return d(u,Dc(u,_),M);Nc(u,_)}return null}function f(u,_,M,y){var x=_!==null?_.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return x!==null?null:o(u,_,""+M,y);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case bc:return M.key===x?l(u,_,M,y):null;case Go:return M.key===x?c(u,_,M,y):null;case Ss:return x=M._init,M=x(M._payload),f(u,_,M,y)}if(ko(M)||Io(M))return x!==null?null:h(u,_,M,y,null);if(typeof M.then=="function")return f(u,_,Lc(M),y);if(M.$$typeof===qi)return f(u,_,Dc(u,M),y);Nc(u,M)}return null}function p(u,_,M,y,x){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(M)||null,o(_,u,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case bc:return u=u.get(y.key===null?M:y.key)||null,l(_,u,y,x);case Go:return u=u.get(y.key===null?M:y.key)||null,c(_,u,y,x);case Ss:var T=y._init;return y=T(y._payload),p(u,_,M,y,x)}if(ko(y)||Io(y))return u=u.get(M)||null,h(_,u,y,x,null);if(typeof y.then=="function")return p(u,_,M,Lc(y),x);if(y.$$typeof===qi)return p(u,_,M,Dc(_,y),x);Nc(_,y)}return null}function v(u,_,M,y){for(var x=null,T=null,C=_,U=_=0,A=null;C!==null&&U<M.length;U++){C.index>U?(A=C,C=null):A=C.sibling;var S=f(u,C,M[U],y);if(S===null){C===null&&(C=A);break}e&&C&&S.alternate===null&&t(u,C),_=a(S,_,U),T===null?x=S:T.sibling=S,T=S,C=A}if(U===M.length)return n(u,C),fe&&ua(u,U),x;if(C===null){for(;U<M.length;U++)C=d(u,M[U],y),C!==null&&(_=a(C,_,U),T===null?x=C:T.sibling=C,T=C);return fe&&ua(u,U),x}for(C=i(C);U<M.length;U++)A=p(C,u,U,M[U],y),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?U:A.key),_=a(A,_,U),T===null?x=A:T.sibling=A,T=A);return e&&C.forEach(function(L){return t(u,L)}),fe&&ua(u,U),x}function E(u,_,M,y){if(M==null)throw Error(it(151));for(var x=null,T=null,C=_,U=_=0,A=null,S=M.next();C!==null&&!S.done;U++,S=M.next()){C.index>U?(A=C,C=null):A=C.sibling;var L=f(u,C,S.value,y);if(L===null){C===null&&(C=A);break}e&&C&&L.alternate===null&&t(u,C),_=a(L,_,U),T===null?x=L:T.sibling=L,T=L,C=A}if(S.done)return n(u,C),fe&&ua(u,U),x;if(C===null){for(;!S.done;U++,S=M.next())S=d(u,S.value,y),S!==null&&(_=a(S,_,U),T===null?x=S:T.sibling=S,T=S);return fe&&ua(u,U),x}for(C=i(C);!S.done;U++,S=M.next())S=p(C,u,U,S.value,y),S!==null&&(e&&S.alternate!==null&&C.delete(S.key===null?U:S.key),_=a(S,_,U),T===null?x=S:T.sibling=S,T=S);return e&&C.forEach(function(O){return t(u,O)}),fe&&ua(u,U),x}function g(u,_,M,y){if(typeof M=="object"&&M!==null&&M.type===lr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case bc:t:{for(var x=M.key;_!==null;){if(_.key===x){if(x=M.type,x===lr){if(_.tag===7){n(u,_.sibling),y=s(_,M.props.children),y.return=u,u=y;break t}}else if(_.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ss&&nv(x)===_.type){n(u,_.sibling),y=s(_,M.props),Bo(y,M),y.return=u,u=y;break t}n(u,_);break}else t(u,_);_=_.sibling}M.type===lr?(y=da(M.props.children,u.mode,y,M.key),y.return=u,u=y):(y=Xc(M.type,M.key,M.props,null,u.mode,y),Bo(y,M),y.return=u,u=y)}return r(u);case Go:t:{for(x=M.key;_!==null;){if(_.key===x)if(_.tag===4&&_.stateNode.containerInfo===M.containerInfo&&_.stateNode.implementation===M.implementation){n(u,_.sibling),y=s(_,M.children||[]),y.return=u,u=y;break t}else{n(u,_);break}else t(u,_);_=_.sibling}y=fd(M,u.mode,y),y.return=u,u=y}return r(u);case Ss:return x=M._init,M=x(M._payload),g(u,_,M,y)}if(ko(M))return v(u,_,M,y);if(Io(M)){if(x=Io(M),typeof x!="function")throw Error(it(150));return M=x.call(M),E(u,_,M,y)}if(typeof M.then=="function")return g(u,_,Lc(M),y);if(M.$$typeof===qi)return g(u,_,Dc(u,M),y);Nc(u,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,_!==null&&_.tag===6?(n(u,_.sibling),y=s(_,M),y.return=u,u=y):(n(u,_),y=hd(M,u.mode,y),y.return=u,u=y),r(u)):n(u,_)}return function(u,_,M,y){try{fl=0;var x=g(u,_,M,y);return Ar=null,x}catch(C){if(C===Rl||C===Ou)throw C;var T=Fn(29,C,null,u.mode);return T.lanes=y,T.return=u,T}finally{}}}var Ir=hy(!0),fy=hy(!1),si=Ni(null),Li=null;function Ts(e){var t=e.alternate;Pe(Qe,Qe.current&1),Pe(si,e),Li===null&&(t===null||Lr.current!==null||t.memoizedState!==null)&&(Li=e)}function dy(e){if(e.tag===22){if(Pe(Qe,Qe.current),Pe(si,e),Li===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Li=e)}}else As(e)}function As(){Pe(Qe,Qe.current),Pe(si,si.current)}function Ji(e){rn(si),Li===e&&(Li=null),rn(Qe)}var Qe=Ni(0);function du(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||Mp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function md(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ap={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Gn(),s=Ns(i);s.payload=t,n!=null&&(s.callback=n),t=Is(e,s,i),t!==null&&(kn(t,e,i),Qo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Gn(),s=Ns(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Is(e,s,i),t!==null&&(kn(t,e,i),Qo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Gn(),i=Ns(n);i.tag=2,t!=null&&(i.callback=t),t=Is(e,i,n),t!==null&&(kn(t,e,n),Qo(t,e,n))}};function iv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!cl(n,i)||!cl(s,a):!0}function sv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&ap.enqueueReplaceState(t,t.state,null)}function Sa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var pu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function py(e){pu(e)}function my(e){console.error(e)}function gy(e){pu(e)}function mu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function av(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function rp(e,t,n){return n=Ns(n),n.tag=3,n.payload={element:null},n.callback=function(){mu(e,t)},n}function vy(e){return e=Ns(e),e.tag=3,e}function _y(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){av(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){av(t,n,i),typeof s!="function"&&(Os===null?Os=new Set([this]):Os.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function xb(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&wl(t,n,s,!0),n=si.current,n!==null){switch(n.tag){case 13:return Li===null?pp():n.alternate===null&&He===0&&(He=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===jd?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ad(e,i,s)),!1;case 22:return n.flags|=65536,i===jd?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ad(e,i,s)),!1}throw Error(it(435,n.tag))}return Ad(e,i,s),pp(),!1}if(fe)return t=si.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Yd&&(e=Error(it(422),{cause:i}),ul(ni(e,n)))):(i!==Yd&&(t=Error(it(423),{cause:i}),ul(ni(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ni(i,n),s=rp(e.stateNode,i,s),dd(e,s),He!==4&&(He=2)),!1;var a=Error(it(520),{cause:i});if(a=ni(a,n),il===null?il=[a]:il.push(a),He!==4&&(He=2),t===null)return!0;i=ni(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=rp(n.stateNode,i,e),dd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Os===null||!Os.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=vy(s),_y(s,e,n,i),dd(n,s),!1}n=n.return}while(n!==null);return!1}var yy=Error(it(461)),an=!1;function cn(e,t,n,i){t.child=e===null?fy(t,null,n,i):Ir(t,e.child,n,i)}function rv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return xa(t),i=Zp(e,t,n,r,a,s),o=Kp(),e!==null&&!an?(Jp(e,t,s),es(e,t,s)):(fe&&o&&Vp(t),t.flags|=1,cn(e,t,i,s),t.child)}function ov(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Hp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,xy(e,t,a,i,s)):(e=Xc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!am(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:cl,n(r,i)&&e.ref===t.ref)return es(e,t,s)}return t.flags|=1,e=Qi(a,i),e.ref=t.ref,e.return=t,t.child=e}function xy(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(cl(a,i)&&e.ref===t.ref)if(an=!1,t.pendingProps=i=a,am(e,s))(e.flags&131072)!==0&&(an=!0);else return t.lanes=e.lanes,es(e,t,s)}return op(e,t,n,i,s)}function My(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return lv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Wc(t,a!==null?a.cachePool:null),a!==null?K0(t,a):ep(),dy(t);else return t.lanes=t.childLanes=536870912,lv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(Wc(t,a.cachePool),K0(t,a),As(t),t.memoizedState=null):(e!==null&&Wc(t,null),ep(),As(t));return cn(e,t,s,n),t.child}function lv(e,t,n,i){var s=Xp();return s=s===null?null:{parent:Je._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Wc(t,null),ep(),dy(t),e!==null&&wl(e,t,i,!0),null}function Zc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(it(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function op(e,t,n,i,s){return xa(t),n=Zp(e,t,n,i,void 0,s),i=Kp(),e!==null&&!an?(Jp(e,t,s),es(e,t,s)):(fe&&i&&Vp(t),t.flags|=1,cn(e,t,n,s),t.child)}function cv(e,t,n,i,s,a){return xa(t),t.updateQueue=null,n=I_(t,i,n,s),N_(e),i=Kp(),e!==null&&!an?(Jp(e,t,a),es(e,t,a)):(fe&&i&&Vp(t),t.flags|=1,cn(e,t,n,a),t.child)}function uv(e,t,n,i,s){if(xa(t),t.stateNode===null){var a=gr,r=n.contextType;typeof r=="object"&&r!==null&&(a=pn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=ap,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Wp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?pn(r):gr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(md(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&ap.enqueueReplaceState(a,a.state,null),$o(t,i,a,s),jo(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Sa(n,o);a.props=l;var c=a.context,h=n.contextType;r=gr,typeof h=="object"&&h!==null&&(r=pn(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&sv(t,a,i,r),bs=!1;var f=t.memoizedState;a.state=f,$o(t,i,a,s),jo(),c=t.memoizedState,o||f!==c||bs?(typeof d=="function"&&(md(t,n,d,i),c=t.memoizedState),(l=bs||iv(t,n,l,i,f,c,r))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,$d(e,t),r=t.memoizedProps,h=Sa(n,r),a.props=h,d=t.pendingProps,f=a.context,c=n.contextType,l=gr,typeof c=="object"&&c!==null&&(l=pn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||f!==l)&&sv(t,a,i,l),bs=!1,f=t.memoizedState,a.state=f,$o(t,i,a,s),jo();var p=t.memoizedState;r!==d||f!==p||bs||e!==null&&e.dependencies!==null&&lu(e.dependencies)?(typeof o=="function"&&(md(t,n,o,i),p=t.memoizedState),(h=bs||iv(t,n,h,i,f,p,l)||e!==null&&e.dependencies!==null&&lu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Zc(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Ir(t,e.child,null,s),t.child=Ir(t,null,n,s)):cn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=es(e,t,s),e}function hv(e,t,n,i){return Al(),t.flags|=256,cn(e,t,n,i),t.child}var gd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vd(e){return{baseLanes:e,cachePool:C_()}}function _d(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ii),e}function Sy(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(fe){if(s?Ts(t):As(t),fe){var o=Fe,l;if(l=o){t:{for(l=o,o=Ci;l.nodeType!==8;){if(!o){o=null;break t}if(l=mi(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:pa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},l=Fn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,bn=t,Fe=null,l=!0):l=!1}l||ya(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Mp(o)?t.lanes=32:t.lanes=536870912,null;Ji(t)}return o=i.children,i=i.fallback,s?(As(t),s=t.mode,o=gu({mode:"hidden",children:o},s),i=da(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=vd(n),s.childLanes=_d(e,r,n),t.memoizedState=gd,i):(Ts(t),lp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Ts(t),t.flags&=-257,t=yd(e,t,n)):t.memoizedState!==null?(As(t),t.child=e.child,t.flags|=128,t=null):(As(t),s=i.fallback,o=t.mode,i=gu({mode:"visible",children:i.children},o),s=da(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,Ir(t,e.child,null,n),i=t.child,i.memoizedState=vd(n),i.childLanes=_d(e,r,n),t.memoizedState=gd,t=s);else if(Ts(t),Mp(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(it(419)),i.stack="",i.digest=r,ul({value:i,source:null,stack:null}),t=yd(e,t,n)}else if(an||wl(e,t,n,!1),r=(n&e.childLanes)!==0,an||r){if(r=Ce,r!==null&&(i=n&-n,i=(i&42)!==0?1:Rp(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Vr(e,i),kn(r,e,i),yy;o.data==="$?"||pp(),t=yd(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Fe=mi(o.nextSibling),bn=t,fe=!0,ma=null,Ci=!1,e!==null&&($n[ti++]=Yi,$n[ti++]=Zi,$n[ti++]=pa,Yi=e.id,Zi=e.overflow,pa=t),t=lp(t,i.children),t.flags|=4096);return t}return s?(As(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=Qi(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=Qi(c,s):(s=da(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=vd(n):(l=o.cachePool,l!==null?(c=Je._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=C_(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=_d(e,r,n),t.memoizedState=gd,i):(Ts(t),n=e.child,e=n.sibling,n=Qi(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function lp(e,t){return t=gu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gu(e,t){return e=Fn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function yd(e,t,n){return Ir(t,e.child,null,n),e=lp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function fv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Kd(e.return,t,n)}function xd(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function by(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(cn(e,t,i.children,n),i=Qe.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fv(e,n,t);else if(e.tag===19)fv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(Pe(Qe,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&du(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),xd(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&du(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}xd(t,!0,n,null,a);break;case"together":xd(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function es(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gs|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(wl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(it(153));if(t.child!==null){for(e=t.child,n=Qi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Qi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function am(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&lu(e)))}function Mb(e,t,n){switch(t.tag){case 3:tu(t,t.stateNode.containerInfo),Es(t,Je,e.memoizedState.cache),Al();break;case 27:case 5:Bd(t);break;case 4:tu(t,t.stateNode.containerInfo);break;case 10:Es(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Ts(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Sy(e,t,n):(Ts(t),e=es(e,t,n),e!==null?e.sibling:null);Ts(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(wl(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return by(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Pe(Qe,Qe.current),i)break;return null;case 22:case 23:return t.lanes=0,My(e,t,n);case 24:Es(t,Je,e.memoizedState.cache)}return es(e,t,n)}function Ey(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)an=!0;else{if(!am(e,n)&&(t.flags&128)===0)return an=!1,Mb(e,t,n);an=(e.flags&131072)!==0}else an=!1,fe&&(t.flags&1048576)!==0&&A_(t,ou,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Hp(i)?(e=Sa(i,e),t.tag=1,t=uv(null,t,i,e,n)):(t.tag=0,t=op(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Ap){t.tag=11,t=rv(null,t,i,e,n);break t}else if(s===wp){t.tag=14,t=ov(null,t,i,e,n);break t}}throw t=Od(i)||i,Error(it(306,t,""))}}return t;case 0:return op(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Sa(i,t.pendingProps),uv(e,t,i,s,n);case 3:t:{if(tu(t,t.stateNode.containerInfo),e===null)throw Error(it(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,$d(e,t),$o(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Es(t,Je,i),i!==a.cache&&Jd(t,[Je],n,!0),jo(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=hv(e,t,i,n);break t}else if(i!==s){s=ni(Error(it(424)),t),ul(s),t=hv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Fe=mi(e.firstChild),bn=t,fe=!0,ma=null,Ci=!0,n=fy(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Al(),i===s){t=es(e,t,n);break t}cn(e,t,i,n)}t=t.child}return t;case 26:return Zc(e,t),e===null?(n=Uv(t.type,null,t.pendingProps,null))?t.memoizedState=n:fe||(n=t.type,e=t.pendingProps,i=bu(Ls.current).createElement(n),i[dn]=t,i[Un]=e,hn(i,n,e),sn(i),t.stateNode=i):t.memoizedState=Uv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Bd(t),e===null&&fe&&(i=t.stateNode=ux(t.type,t.pendingProps,Ls.current),bn=t,Ci=!0,s=Fe,Xs(t.type)?(Sp=s,Fe=mi(i.firstChild)):Fe=s),cn(e,t,t.pendingProps.children,n),Zc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&fe&&((s=i=Fe)&&(i=Yb(i,t.type,t.pendingProps,Ci),i!==null?(t.stateNode=i,bn=t,Fe=mi(i.firstChild),Ci=!1,s=!0):s=!1),s||ya(t)),Bd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,yp(s,a)?i=null:r!==null&&yp(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Zp(e,t,db,null,null,n),gl._currentValue=s),Zc(e,t),cn(e,t,i,n),t.child;case 6:return e===null&&fe&&((e=n=Fe)&&(n=Zb(n,t.pendingProps,Ci),n!==null?(t.stateNode=n,bn=t,Fe=null,e=!0):e=!1),e||ya(t)),null;case 13:return Sy(e,t,n);case 4:return tu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ir(t,null,i,n):cn(e,t,i,n),t.child;case 11:return rv(e,t,t.type,t.pendingProps,n);case 7:return cn(e,t,t.pendingProps,n),t.child;case 8:return cn(e,t,t.pendingProps.children,n),t.child;case 12:return cn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Es(t,t.type,i.value),cn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,xa(t),s=pn(s),i=i(s),t.flags|=1,cn(e,t,i,n),t.child;case 14:return ov(e,t,t.type,t.pendingProps,n);case 15:return xy(e,t,t.type,t.pendingProps,n);case 19:return by(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=gu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=Qi(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return My(e,t,n);case 24:return xa(t),i=pn(Je),e===null?(s=Xp(),s===null&&(s=Ce,a=kp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Wp(t),Es(t,Je,s)):((e.lanes&n)!==0&&($d(e,t),$o(t,null,null,n),jo()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Es(t,Je,i)):(i=a.cache,Es(t,Je,i),i!==s.cache&&Jd(t,[Je],n,!0))),cn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(it(156,t.tag))}function ki(e){e.flags|=4}function dv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!dx(t)){if(t=si.current,t!==null&&((ae&4194048)===ae?Li!==null:(ae&62914560)!==ae&&(ae&536870912)===0||t!==Li))throw Jo=jd,R_;e.flags|=8192}}function Ic(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Jv():536870912,e.lanes|=t,Or|=t)}function zo(e,t){if(!fe)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Be(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Sb(e,t,n){var i=t.pendingProps;switch(Gp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(t),null;case 1:return Be(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ji(Je),Cr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Po(t)?ki(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,k0())),Be(t),null;case 26:return n=t.memoizedState,e===null?(ki(t),n!==null?(Be(t),dv(t,n)):(Be(t),t.flags&=-16777217)):n?n!==e.memoizedState?(ki(t),Be(t),dv(t,n)):(Be(t),t.flags&=-16777217):(e.memoizedProps!==i&&ki(t),Be(t),t.flags&=-16777217),null;case 27:eu(t),n=Ls.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ki(t);else{if(!i){if(t.stateNode===null)throw Error(it(166));return Be(t),null}e=Di.current,Po(t)?V0(t,e):(e=ux(s,i,n),t.stateNode=e,ki(t))}return Be(t),null;case 5:if(eu(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ki(t);else{if(!i){if(t.stateNode===null)throw Error(it(166));return Be(t),null}if(e=Di.current,Po(t))V0(t,e);else{switch(s=bu(Ls.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[dn]=t,e[Un]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(hn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&ki(t)}}return Be(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ki(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(it(166));if(e=Ls.current,Po(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=bn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[dn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||ox(e.nodeValue,n)),e||ya(t)}else e=bu(e).createTextNode(i),e[dn]=t,t.stateNode=e}return Be(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Po(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(it(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(it(317));s[dn]=t}else Al(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Be(t),s=!1}else s=k0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(Ji(t),t):(Ji(t),null)}if(Ji(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Ic(t,t.updateQueue),Be(t),null;case 4:return Cr(),e===null&&dm(t.stateNode.containerInfo),Be(t),null;case 10:return ji(t.type),Be(t),null;case 19:if(rn(Qe),s=t.memoizedState,s===null)return Be(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)zo(s,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=du(e),a!==null){for(t.flags|=128,zo(s,!1),e=a.updateQueue,t.updateQueue=e,Ic(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)T_(n,e),n=n.sibling;return Pe(Qe,Qe.current&1|2),t.child}e=e.sibling}s.tail!==null&&Ui()>_u&&(t.flags|=128,i=!0,zo(s,!1),t.lanes=4194304)}else{if(!i)if(e=du(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Ic(t,e),zo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!fe)return Be(t),null}else 2*Ui()-s.renderingStartTime>_u&&n!==536870912&&(t.flags|=128,i=!0,zo(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Ui(),t.sibling=null,e=Qe.current,Pe(Qe,i?e&1|2:e&1),t):(Be(t),null);case 22:case 23:return Ji(t),qp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Be(t),t.subtreeFlags&6&&(t.flags|=8192)):Be(t),n=t.updateQueue,n!==null&&Ic(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&rn(ga),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ji(Je),Be(t),null;case 25:return null;case 30:return null}throw Error(it(156,t.tag))}function bb(e,t){switch(Gp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ji(Je),Cr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return eu(t),null;case 13:if(Ji(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(it(340));Al()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return rn(Qe),null;case 4:return Cr(),null;case 10:return ji(t.type),null;case 22:case 23:return Ji(t),qp(),e!==null&&rn(ga),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ji(Je),null;case 25:return null;default:return null}}function Ty(e,t){switch(Gp(t),t.tag){case 3:ji(Je),Cr();break;case 26:case 27:case 5:eu(t);break;case 4:Cr();break;case 13:Ji(t);break;case 19:rn(Qe);break;case 10:ji(t.type);break;case 22:case 23:Ji(t),qp(),e!==null&&rn(ga);break;case 24:ji(Je)}}function Ll(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Ae(t,t.return,o)}}function Vs(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(h){Ae(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){Ae(t,t.return,h)}}function Ay(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{L_(t,n)}catch(i){Ae(e,e.return,i)}}}function wy(e,t,n){n.props=Sa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ae(e,t,i)}}function el(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Ae(e,t,s)}}function Ri(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Ae(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Ae(e,t,s)}else n.current=null}function Cy(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Ae(e,e.return,s)}}function Md(e,t,n){try{var i=e.stateNode;Gb(i,e.type,n,t),i[Un]=t}catch(s){Ae(e,e.return,s)}}function Ry(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Xs(e.type)||e.tag===4}function Sd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Ry(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Xs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Gu));else if(i!==4&&(i===27&&Xs(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(cp(e,t,n),e=e.sibling;e!==null;)cp(e,t,n),e=e.sibling}function vu(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Xs(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(vu(e,t,n),e=e.sibling;e!==null;)vu(e,t,n),e=e.sibling}function Dy(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);hn(t,i,n),t[dn]=e,t[Un]=n}catch(a){Ae(e,e.return,a)}}var Wi=!1,ke=!1,bd=!1,pv=typeof WeakSet=="function"?WeakSet:Set,nn=null;function Eb(e,t){if(e=e.containerInfo,vp=wu,e=v_(e),Bp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,d=e,f=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===e)break e;if(f===n&&++c===s&&(o=r),f===a&&++h===i&&(l=r),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(_p={focusedElem:e,selectionRange:n},wu=!1,nn=t;nn!==null;)if(t=nn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,nn=e;else for(;nn!==null;){switch(t=nn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var v=Sa(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(v,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(E){Ae(n,n.return,E)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)xp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":xp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(it(163))}if(e=t.sibling,e!==null){e.return=t.return,nn=e;break}nn=t.return}}function Uy(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:xs(e,n),i&4&&Ll(5,n);break;case 1:if(xs(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Ae(n,n.return,r)}else{var s=Sa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Ae(n,n.return,r)}}i&64&&Ay(n),i&512&&el(n,n.return);break;case 3:if(xs(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{L_(e,t)}catch(r){Ae(n,n.return,r)}}break;case 27:t===null&&i&4&&Dy(n);case 26:case 5:xs(e,n),t===null&&i&4&&Cy(n),i&512&&el(n,n.return);break;case 12:xs(e,n);break;case 13:xs(e,n),i&4&&Iy(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Nb.bind(null,n),Kb(e,n))));break;case 22:if(i=n.memoizedState!==null||Wi,!i){t=t!==null&&t.memoizedState!==null||ke,s=Wi;var a=ke;Wi=i,(ke=t)&&!a?Ms(e,n,(n.subtreeFlags&8772)!==0):xs(e,n),Wi=s,ke=a}break;case 30:break;default:xs(e,n)}}function Ly(e){var t=e.alternate;t!==null&&(e.alternate=null,Ly(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Up(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,Rn=!1;function Xi(e,t,n){for(n=n.child;n!==null;)Ny(e,t,n),n=n.sibling}function Ny(e,t,n){if(Hn&&typeof Hn.onCommitFiberUnmount=="function")try{Hn.onCommitFiberUnmount(Ml,n)}catch{}switch(n.tag){case 26:ke||Ri(n,t),Xi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ke||Ri(n,t);var i=Oe,s=Rn;Xs(n.type)&&(Oe=n.stateNode,Rn=!1),Xi(e,t,n),al(n.stateNode),Oe=i,Rn=s;break;case 5:ke||Ri(n,t);case 6:if(i=Oe,s=Rn,Oe=null,Xi(e,t,n),Oe=i,Rn=s,Oe!==null)if(Rn)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode)}catch(a){Ae(n,t,a)}else try{Oe.removeChild(n.stateNode)}catch(a){Ae(n,t,a)}break;case 18:Oe!==null&&(Rn?(e=Oe,Cv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),yl(e)):Cv(Oe,n.stateNode));break;case 4:i=Oe,s=Rn,Oe=n.stateNode.containerInfo,Rn=!0,Xi(e,t,n),Oe=i,Rn=s;break;case 0:case 11:case 14:case 15:ke||Vs(2,n,t),ke||Vs(4,n,t),Xi(e,t,n);break;case 1:ke||(Ri(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&wy(n,t,i)),Xi(e,t,n);break;case 21:Xi(e,t,n);break;case 22:ke=(i=ke)||n.memoizedState!==null,Xi(e,t,n),ke=i;break;default:Xi(e,t,n)}}function Iy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yl(e)}catch(n){Ae(t,t.return,n)}}function Tb(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pv),t;default:throw Error(it(435,e.tag))}}function Ed(e,t){var n=Tb(e);t.forEach(function(i){var s=Ib.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Pn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Xs(o.type)){Oe=o.stateNode,Rn=!1;break t}break;case 5:Oe=o.stateNode,Rn=!1;break t;case 3:case 4:Oe=o.stateNode.containerInfo,Rn=!0;break t}o=o.return}if(Oe===null)throw Error(it(160));Ny(a,r,s),Oe=null,Rn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)Oy(t,e),t=t.sibling}var pi=null;function Oy(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Pn(t,e),Bn(e),i&4&&(Vs(3,e,e.return),Ll(3,e),Vs(5,e,e.return));break;case 1:Pn(t,e),Bn(e),i&512&&(ke||n===null||Ri(n,n.return)),i&64&&Wi&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=pi;if(Pn(t,e),Bn(e),i&512&&(ke||n===null||Ri(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[El]||a[dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),hn(a,i,n),a[dn]=e,sn(a),i=a;break t;case"link":var r=Nv("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Nv("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;default:throw Error(it(468,i))}a[dn]=e,sn(a),i=a}e.stateNode=i}else Iv(s,e.type,e.stateNode);else e.stateNode=Lv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Iv(s,e.type,e.stateNode):Lv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Md(e,e.memoizedProps,n.memoizedProps)}break;case 27:Pn(t,e),Bn(e),i&512&&(ke||n===null||Ri(n,n.return)),n!==null&&i&4&&Md(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Pn(t,e),Bn(e),i&512&&(ke||n===null||Ri(n,n.return)),e.flags&32){s=e.stateNode;try{Dr(s,"")}catch(p){Ae(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Md(e,s,n!==null?n.memoizedProps:s)),i&1024&&(bd=!0);break;case 6:if(Pn(t,e),Bn(e),i&4){if(e.stateNode===null)throw Error(it(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Ae(e,e.return,p)}}break;case 3:if(Qc=null,s=pi,pi=Eu(t.containerInfo),Pn(t,e),pi=s,Bn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{yl(t.containerInfo)}catch(p){Ae(e,e.return,p)}bd&&(bd=!1,Py(e));break;case 4:i=pi,pi=Eu(e.stateNode.containerInfo),Pn(t,e),Bn(e),pi=i;break;case 12:Pn(t,e),Bn(e);break;case 13:Pn(t,e),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(um=Ui()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ed(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Wi,h=ke;if(Wi=c||s,ke=h||l,Pn(t,e),ke=h,Wi=c,Bn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Wi||ke||ha(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,f=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(p){Ae(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Ae(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Ed(e,n))));break;case 19:Pn(t,e),Bn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ed(e,i)));break;case 30:break;case 21:break;default:Pn(t,e),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Ry(i)){n=i;break}i=i.return}if(n==null)throw Error(it(160));switch(n.tag){case 27:var s=n.stateNode,a=Sd(e);vu(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Dr(r,""),n.flags&=-33);var o=Sd(e);vu(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Sd(e);cp(e,c,l);break;default:throw Error(it(161))}}catch(h){Ae(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Py(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Py(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xs(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Uy(e,t.alternate,t),t=t.sibling}function ha(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vs(4,t,t.return),ha(t);break;case 1:Ri(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&wy(t,t.return,n),ha(t);break;case 27:al(t.stateNode);case 26:case 5:Ri(t,t.return),ha(t);break;case 22:t.memoizedState===null&&ha(t);break;case 30:ha(t);break;default:ha(t)}e=e.sibling}}function Ms(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ms(s,a,n),Ll(4,a);break;case 1:if(Ms(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Ae(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)U_(l[s],o)}catch(c){Ae(i,i.return,c)}}n&&r&64&&Ay(a),el(a,a.return);break;case 27:Dy(a);case 26:case 5:Ms(s,a,n),n&&i===null&&r&4&&Cy(a),el(a,a.return);break;case 12:Ms(s,a,n);break;case 13:Ms(s,a,n),n&&r&4&&Iy(s,a);break;case 22:a.memoizedState===null&&Ms(s,a,n),el(a,a.return);break;case 30:break;default:Ms(s,a,n)}t=t.sibling}}function rm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Cl(n))}function om(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Cl(e))}function wi(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)By(e,t,n,i),t=t.sibling}function By(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:wi(e,t,n,i),s&2048&&Ll(9,t);break;case 1:wi(e,t,n,i);break;case 3:wi(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Cl(e)));break;case 12:if(s&2048){wi(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Ae(t,t.return,l)}}else wi(e,t,n,i);break;case 13:wi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?wi(e,t,n,i):nl(e,t):a._visibility&2?wi(e,t,n,i):(a._visibility|=2,rr(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&rm(r,t);break;case 24:wi(e,t,n,i),s&2048&&om(t.alternate,t);break;default:wi(e,t,n,i)}}function rr(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:rr(a,r,o,l,s),Ll(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?rr(a,r,o,l,s):nl(a,r):(h._visibility|=2,rr(a,r,o,l,s)),s&&c&2048&&rm(r.alternate,r);break;case 24:rr(a,r,o,l,s),s&&c&2048&&om(r.alternate,r);break;default:rr(a,r,o,l,s)}t=t.sibling}}function nl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:nl(n,i),s&2048&&rm(i.alternate,i);break;case 24:nl(n,i),s&2048&&om(i.alternate,i);break;default:nl(n,i)}t=t.sibling}}var Wo=8192;function ir(e){if(e.subtreeFlags&Wo)for(e=e.child;e!==null;)zy(e),e=e.sibling}function zy(e){switch(e.tag){case 26:ir(e),e.flags&Wo&&e.memoizedState!==null&&lE(pi,e.memoizedState,e.memoizedProps);break;case 5:ir(e);break;case 3:case 4:var t=pi;pi=Eu(e.stateNode.containerInfo),ir(e),pi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Wo,Wo=16777216,ir(e),Wo=t):ir(e));break;default:ir(e)}}function Fy(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,Vy(i,e)}Fy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hy(e),e=e.sibling}function Hy(e){switch(e.tag){case 0:case 11:case 15:Fo(e),e.flags&2048&&Vs(9,e,e.return);break;case 3:Fo(e);break;case 12:Fo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Kc(e)):Fo(e);break;default:Fo(e)}}function Kc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,Vy(i,e)}Fy(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vs(8,t,t.return),Kc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Kc(t));break;default:Kc(t)}e=e.sibling}}function Vy(e,t){for(;nn!==null;){var n=nn;switch(n.tag){case 0:case 11:case 15:Vs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Cl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,nn=i;else t:for(n=e;nn!==null;){i=nn;var s=i.sibling,a=i.return;if(Ly(i),i===n){nn=null;break t}if(s!==null){s.return=a,nn=s;break t}nn=a}}}var Ab={getCacheForType:function(e){var t=pn(Je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},wb=typeof WeakMap=="function"?WeakMap:Map,ve=0,Ce=null,ee=null,ae=0,ge=0,zn=null,Ds=!1,Gr=!1,lm=!1,ns=0,He=0,Gs=0,va=0,cm=0,ii=0,Or=0,il=null,Dn=null,up=!1,um=0,_u=1/0,yu=null,Os=null,un=0,Ps=null,Pr=null,wr=0,hp=0,fp=null,Gy=null,sl=0,dp=null;function Gn(){if((ve&2)!==0&&ae!==0)return ae&-ae;if(Ht.T!==null){var e=Ur;return e!==0?e:fm()}return $v()}function ky(){ii===0&&(ii=(ae&536870912)===0||fe?Kv():536870912);var e=si.current;return e!==null&&(e.flags|=32),ii}function kn(e,t,n){(e===Ce&&(ge===2||ge===9)||e.cancelPendingCommit!==null)&&(Br(e,0),Us(e,ae,ii,!1)),bl(e,n),((ve&2)===0||e!==Ce)&&(e===Ce&&((ve&2)===0&&(va|=n),He===4&&Us(e,ae,ii,!1)),Ii(e))}function Xy(e,t,n){if((ve&6)!==0)throw Error(it(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Sl(e,t),s=i?Db(e,t):Td(e,t,!0),a=i;do{if(s===0){Gr&&!i&&Us(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Cb(n)){s=Td(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=il;var l=o.current.memoizedState.isDehydrated;if(l&&(Br(o,r).flags|=256),r=Td(o,r,!1),r!==2){if(lm&&!l){o.errorRecoveryDisabledLanes|=a,va|=a,s=4;break t}a=Dn,Dn=s,a!==null&&(Dn===null?Dn=a:Dn.push.apply(Dn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Br(e,0),Us(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(it(345));case 4:if((t&4194048)!==t)break;case 6:Us(i,t,ii,!Ds);break t;case 2:Dn=null;break;case 3:case 5:break;default:throw Error(it(329))}if((t&62914560)===t&&(s=um+300-Ui(),10<s)){if(Us(i,t,ii,!Ds),Ru(i,0,!0)!==0)break t;i.timeoutHandle=cx(mv.bind(null,i,n,Dn,yu,up,t,ii,va,Or,Ds,a,2,-0,0),s);break t}mv(i,n,Dn,yu,up,t,ii,va,Or,Ds,a,0,-0,0)}}break}while(!0);Ii(e)}function mv(e,t,n,i,s,a,r,o,l,c,h,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(ml={stylesheets:null,count:0,unsuspend:oE},zy(t),d=cE(),d!==null)){e.cancelPendingCommit=d(vv.bind(null,e,t,a,n,i,s,r,o,l,h,1,f,p)),Us(e,a,r,!c);return}vv(e,t,a,n,i,s,r,o,l)}function Cb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Xn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Us(e,t,n,i){t&=~cm,t&=~va,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Vn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Qv(e,n,t)}function Fu(){return(ve&6)===0?(Nl(0,!1),!1):!0}function hm(){if(ee!==null){if(ge===0)var e=ee.return;else e=ee,Ki=Aa=null,Qp(e),Ar=null,fl=0,e=ee;for(;e!==null;)Ty(e.alternate,e),e=e.return;ee=null}}function Br(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Xb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),hm(),Ce=e,ee=n=Qi(e.current,null),ae=t,ge=0,zn=null,Ds=!1,Gr=Sl(e,t),lm=!1,Or=ii=cm=va=Gs=He=0,Dn=il=null,up=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Vn(i),a=1<<s;t|=e[s],i&=~a}return ns=t,Nu(),n}function Wy(e,t){Qt=null,Ht.H=fu,t===Rl||t===Ou?(t=Y0(),ge=3):t===R_?(t=Y0(),ge=4):ge=t===yy?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,zn=t,ee===null&&(He=1,mu(e,ni(t,e.current)))}function qy(){var e=Ht.H;return Ht.H=fu,e===null?fu:e}function Yy(){var e=Ht.A;return Ht.A=Ab,e}function pp(){He=4,Ds||(ae&4194048)!==ae&&si.current!==null||(Gr=!0),(Gs&134217727)===0&&(va&134217727)===0||Ce===null||Us(Ce,ae,ii,!1)}function Td(e,t,n){var i=ve;ve|=2;var s=qy(),a=Yy();(Ce!==e||ae!==t)&&(yu=null,Br(e,t)),t=!1;var r=He;t:do try{if(ge!==0&&ee!==null){var o=ee,l=zn;switch(ge){case 8:hm(),r=6;break t;case 3:case 2:case 9:case 6:si.current===null&&(t=!0);var c=ge;if(ge=0,zn=null,yr(e,o,l,c),n&&Gr){r=0;break t}break;default:c=ge,ge=0,zn=null,yr(e,o,l,c)}}Rb(),r=He;break}catch(h){Wy(e,h)}while(!0);return t&&e.shellSuspendCounter++,Ki=Aa=null,ve=i,Ht.H=s,Ht.A=a,ee===null&&(Ce=null,ae=0,Nu()),r}function Rb(){for(;ee!==null;)Zy(ee)}function Db(e,t){var n=ve;ve|=2;var i=qy(),s=Yy();Ce!==e||ae!==t?(yu=null,_u=Ui()+500,Br(e,t)):Gr=Sl(e,t);t:do try{if(ge!==0&&ee!==null){t=ee;var a=zn;e:switch(ge){case 1:ge=0,zn=null,yr(e,t,a,1);break;case 2:case 9:if(q0(a)){ge=0,zn=null,gv(t);break}t=function(){ge!==2&&ge!==9||Ce!==e||(ge=7),Ii(e)},a.then(t,t);break t;case 3:ge=7;break t;case 4:ge=5;break t;case 7:q0(a)?(ge=0,zn=null,gv(t)):(ge=0,zn=null,yr(e,t,a,7));break;case 5:var r=null;switch(ee.tag){case 26:r=ee.memoizedState;case 5:case 27:var o=ee;if(!r||dx(r)){ge=0,zn=null;var l=o.sibling;if(l!==null)ee=l;else{var c=o.return;c!==null?(ee=c,Hu(c)):ee=null}break e}}ge=0,zn=null,yr(e,t,a,5);break;case 6:ge=0,zn=null,yr(e,t,a,6);break;case 8:hm(),He=6;break t;default:throw Error(it(462))}}Ub();break}catch(h){Wy(e,h)}while(!0);return Ki=Aa=null,Ht.H=i,Ht.A=s,ve=n,ee!==null?0:(Ce=null,ae=0,Nu(),He)}function Ub(){for(;ee!==null&&!$S();)Zy(ee)}function Zy(e){var t=Ey(e.alternate,e,ns);e.memoizedProps=e.pendingProps,t===null?Hu(e):ee=t}function gv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=cv(n,t,t.pendingProps,t.type,void 0,ae);break;case 11:t=cv(n,t,t.pendingProps,t.type.render,t.ref,ae);break;case 5:Qp(t);default:Ty(n,t),t=ee=T_(t,ns),t=Ey(n,t,ns)}e.memoizedProps=e.pendingProps,t===null?Hu(e):ee=t}function yr(e,t,n,i){Ki=Aa=null,Qp(t),Ar=null,fl=0;var s=t.return;try{if(xb(e,s,t,n,ae)){He=1,mu(e,ni(n,e.current)),ee=null;return}}catch(a){if(s!==null)throw ee=s,a;He=1,mu(e,ni(n,e.current)),ee=null;return}t.flags&32768?(fe||i===1?e=!0:Gr||(ae&536870912)!==0?e=!1:(Ds=e=!0,(i===2||i===9||i===3||i===6)&&(i=si.current,i!==null&&i.tag===13&&(i.flags|=16384))),Ky(t,e)):Hu(t)}function Hu(e){var t=e;do{if((t.flags&32768)!==0){Ky(t,Ds);return}e=t.return;var n=Sb(t.alternate,t,ns);if(n!==null){ee=n;return}if(t=t.sibling,t!==null){ee=t;return}ee=t=e}while(t!==null);He===0&&(He=5)}function Ky(e,t){do{var n=bb(e.alternate,e);if(n!==null){n.flags&=32767,ee=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ee=e;return}ee=e=n}while(e!==null);He=6,ee=null}function vv(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Vu();while(un!==0);if((ve&6)!==0)throw Error(it(327));if(t!==null){if(t===e.current)throw Error(it(177));if(a=t.lanes|t.childLanes,a|=zp,c1(e,n,a,r,o,l),e===Ce&&(ee=Ce=null,ae=0),Pr=t,Ps=e,wr=n,hp=a,fp=s,Gy=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ob(nu,function(){return tx(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null,s=de.p,de.p=2,r=ve,ve|=4;try{Eb(e,t,n)}finally{ve=r,de.p=s,Ht.T=i}}un=1,Jy(),Qy(),jy()}}function Jy(){if(un===1){un=0;var e=Ps,t=Pr,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Ht.T,Ht.T=null;var i=de.p;de.p=2;var s=ve;ve|=4;try{Oy(t,e);var a=_p,r=v_(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&g_(o.ownerDocument.documentElement,o)){if(l!==null&&Bp(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),v=o.textContent.length,E=Math.min(l.start,v),g=l.end===void 0?E:Math.min(l.end,v);!p.extend&&E>g&&(r=g,g=E,E=r);var u=z0(o,E),_=z0(o,g);if(u&&_&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==_.node||p.focusOffset!==_.offset)){var M=d.createRange();M.setStart(u.node,u.offset),p.removeAllRanges(),E>g?(p.addRange(M),p.extend(_.node,_.offset)):(M.setEnd(_.node,_.offset),p.addRange(M))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}wu=!!vp,_p=vp=null}finally{ve=s,de.p=i,Ht.T=n}}e.current=t,un=2}}function Qy(){if(un===2){un=0;var e=Ps,t=Pr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ht.T,Ht.T=null;var i=de.p;de.p=2;var s=ve;ve|=4;try{Uy(e,t.alternate,t)}finally{ve=s,de.p=i,Ht.T=n}}un=3}}function jy(){if(un===4||un===3){un=0,t1();var e=Ps,t=Pr,n=wr,i=Gy;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?un=5:(un=0,Pr=Ps=null,$y(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Os=null),Dp(n),t=t.stateNode,Hn&&typeof Hn.onCommitFiberRoot=="function")try{Hn.onCommitFiberRoot(Ml,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=Ht.T,s=de.p,de.p=2,Ht.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Ht.T=t,de.p=s}}(wr&3)!==0&&Vu(),Ii(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===dp?sl++:(sl=0,dp=e):sl=0,Nl(0,!1)}}function $y(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Cl(t)))}function Vu(e){return Jy(),Qy(),jy(),tx(e)}function tx(){if(un!==5)return!1;var e=Ps,t=hp;hp=0;var n=Dp(wr),i=Ht.T,s=de.p;try{de.p=32>n?32:n,Ht.T=null,n=fp,fp=null;var a=Ps,r=wr;if(un=0,Pr=Ps=null,wr=0,(ve&6)!==0)throw Error(it(331));var o=ve;if(ve|=4,Hy(a.current),By(a,a.current,r,n),ve=o,Nl(0,!1),Hn&&typeof Hn.onPostCommitFiberRoot=="function")try{Hn.onPostCommitFiberRoot(Ml,a)}catch{}return!0}finally{de.p=s,Ht.T=i,$y(e,t)}}function _v(e,t,n){t=ni(n,t),t=rp(e.stateNode,t,2),e=Is(e,t,2),e!==null&&(bl(e,2),Ii(e))}function Ae(e,t,n){if(e.tag===3)_v(e,e,n);else for(;t!==null;){if(t.tag===3){_v(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Os===null||!Os.has(i))){e=ni(n,e),n=vy(2),i=Is(t,n,2),i!==null&&(_y(n,i,t,e),bl(i,2),Ii(i));break}}t=t.return}}function Ad(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new wb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(lm=!0,s.add(n),e=Lb.bind(null,e,t,n),t.then(e,e))}function Lb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(ae&n)===n&&(He===4||He===3&&(ae&62914560)===ae&&300>Ui()-um?(ve&2)===0&&Br(e,0):cm|=n,Or===ae&&(Or=0)),Ii(e)}function ex(e,t){t===0&&(t=Jv()),e=Vr(e,t),e!==null&&(bl(e,t),Ii(e))}function Nb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ex(e,n)}function Ib(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(it(314))}i!==null&&i.delete(t),ex(e,n)}function Ob(e,t){return Cp(e,t)}var xu=null,or=null,mp=!1,Mu=!1,wd=!1,_a=0;function Ii(e){e!==or&&e.next===null&&(or===null?xu=or=e:or=or.next=e),Mu=!0,mp||(mp=!0,Bb())}function Nl(e,t){if(!wd&&Mu){wd=!0;do for(var n=!1,i=xu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Vn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,yv(i,a))}else a=ae,a=Ru(i,i===Ce?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Sl(i,a)||(n=!0,yv(i,a));i=i.next}while(n);wd=!1}}function Pb(){nx()}function nx(){Mu=mp=!1;var e=0;_a!==0&&(kb()&&(e=_a),_a=0);for(var t=Ui(),n=null,i=xu;i!==null;){var s=i.next,a=ix(i,t);a===0?(i.next=null,n===null?xu=s:n.next=s,s===null&&(or=n)):(n=i,(e!==0||(a&3)!==0)&&(Mu=!0)),i=s}Nl(e,!1)}function ix(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Vn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=l1(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ce,n=ae,n=Ru(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ge===2||ge===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&td(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Sl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&td(i),Dp(n)){case 2:case 8:n=Yv;break;case 32:n=nu;break;case 268435456:n=Zv;break;default:n=nu}return i=sx.bind(null,e),n=Cp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&td(i),e.callbackPriority=2,e.callbackNode=null,2}function sx(e,t){if(un!==0&&un!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Vu(!0)&&e.callbackNode!==n)return null;var i=ae;return i=Ru(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Xy(e,i,t),ix(e,Ui()),e.callbackNode!=null&&e.callbackNode===n?sx.bind(null,e):null)}function yv(e,t){if(Vu())return null;Xy(e,t,!0)}function Bb(){Wb(function(){(ve&6)!==0?Cp(qv,Pb):nx()})}function fm(){return _a===0&&(_a=Kv()),_a}function xv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Vc(""+e)}function Mv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function zb(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=xv((s[Un]||null).action),r=i.submitter;r&&(t=(t=r[Un]||null)?xv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Du("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(_a!==0){var l=r?Mv(s,r):new FormData(s);sp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Mv(s,r):new FormData(s),sp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Oc=0;Oc<qd.length;Oc++)Pc=qd[Oc],Sv=Pc.toLowerCase(),bv=Pc[0].toUpperCase()+Pc.slice(1),gi(Sv,"on"+bv);var Pc,Sv,bv,Oc;gi(y_,"onAnimationEnd");gi(x_,"onAnimationIteration");gi(M_,"onAnimationStart");gi("dblclick","onDoubleClick");gi("focusin","onFocus");gi("focusout","onBlur");gi(ib,"onTransitionRun");gi(sb,"onTransitionStart");gi(ab,"onTransitionCancel");gi(S_,"onTransitionEnd");Rr("onMouseEnter",["mouseout","mouseover"]);Rr("onMouseLeave",["mouseout","mouseover"]);Rr("onPointerEnter",["pointerout","pointerover"]);Rr("onPointerLeave",["pointerout","pointerover"]);ba("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ba("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ba("onBeforeInput",["compositionend","keypress","textInput","paste"]);ba("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ba("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ba("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Fb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function ax(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){pu(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){pu(h)}s.currentTarget=null,a=l}}}}function te(e,t){var n=t[Fd];n===void 0&&(n=t[Fd]=new Set);var i=e+"__bubble";n.has(i)||(rx(t,e,2,!1),n.add(i))}function Cd(e,t,n){var i=0;t&&(i|=4),rx(n,e,i,t)}var Bc="_reactListening"+Math.random().toString(36).slice(2);function dm(e){if(!e[Bc]){e[Bc]=!0,t_.forEach(function(n){n!=="selectionchange"&&(Fb.has(n)||Cd(n,!1,e),Cd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Bc]||(t[Bc]=!0,Cd("selectionchange",!1,t))}}function rx(e,t,n,i){switch(_x(t)){case 2:var s=fE;break;case 8:s=dE;break;default:s=vm}n=s.bind(null,t,n,e),s=void 0,!kd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Rd(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=ur(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}l_(function(){var c=a,h=Np(n),d=[];t:{var f=b_.get(e);if(f!==void 0){var p=Du,v=e;switch(e){case"keypress":if(kc(n)===0)break t;case"keydown":case"keyup":p=O1;break;case"focusin":v="focus",p=ld;break;case"focusout":v="blur",p=ld;break;case"beforeblur":case"afterblur":p=ld;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=R0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=b1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=z1;break;case y_:case x_:case M_:p=A1;break;case S_:p=H1;break;case"scroll":case"scrollend":p=M1;break;case"wheel":p=G1;break;case"copy":case"cut":case"paste":p=C1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=U0;break;case"toggle":case"beforetoggle":p=X1}var E=(t&4)!==0,g=!E&&(e==="scroll"||e==="scrollend"),u=E?f!==null?f+"Capture":null:f;E=[];for(var _=c,M;_!==null;){var y=_;if(M=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||M===null||u===null||(y=ol(_,u),y!=null&&E.push(pl(_,y,M))),g)break;_=_.return}0<E.length&&(f=new p(f,v,null,n,h),d.push({event:f,listeners:E}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&n!==Gd&&(v=n.relatedTarget||n.fromElement)&&(ur(v)||v[Fr]))break t;if((p||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?ur(v):null,v!==null&&(g=xl(v),E=v.tag,v!==g||E!==5&&E!==27&&E!==6)&&(v=null)):(p=null,v=c),p!==v)){if(E=R0,y="onMouseLeave",u="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(E=U0,y="onPointerLeave",u="onPointerEnter",_="pointer"),g=p==null?f:Xo(p),M=v==null?f:Xo(v),f=new E(y,_+"leave",p,n,h),f.target=g,f.relatedTarget=M,y=null,ur(h)===c&&(E=new E(u,_+"enter",v,n,h),E.target=M,E.relatedTarget=g,y=E),g=y,p&&v)e:{for(E=p,u=v,_=0,M=E;M;M=sr(M))_++;for(M=0,y=u;y;y=sr(y))M++;for(;0<_-M;)E=sr(E),_--;for(;0<M-_;)u=sr(u),M--;for(;_--;){if(E===u||u!==null&&E===u.alternate)break e;E=sr(E),u=sr(u)}E=null}else E=null;p!==null&&Ev(d,f,p,E,!1),v!==null&&g!==null&&Ev(d,g,v,E,!0)}}t:{if(f=c?Xo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var x=O0;else if(I0(f))if(p_)x=tb;else{x=j1;var T=Q1}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Lp(c.elementType)&&(x=O0):x=$1;if(x&&(x=x(e,c))){d_(d,x,n,h);break t}T&&T(e,f,c),e==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&Vd(f,"number",f.value)}switch(T=c?Xo(c):window,e){case"focusin":(I0(T)||T.contentEditable==="true")&&(dr=T,Xd=c,Zo=null);break;case"focusout":Zo=Xd=dr=null;break;case"mousedown":Wd=!0;break;case"contextmenu":case"mouseup":case"dragend":Wd=!1,F0(d,n,h);break;case"selectionchange":if(nb)break;case"keydown":case"keyup":F0(d,n,h)}var C;if(Pp)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else fr?h_(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(u_&&n.locale!=="ko"&&(fr||U!=="onCompositionStart"?U==="onCompositionEnd"&&fr&&(C=c_()):(Rs=h,Ip="value"in Rs?Rs.value:Rs.textContent,fr=!0)),T=Su(c,U),0<T.length&&(U=new D0(U,e,null,n,h),d.push({event:U,listeners:T}),C?U.data=C:(C=f_(n),C!==null&&(U.data=C)))),(C=q1?Y1(e,n):Z1(e,n))&&(U=Su(c,"onBeforeInput"),0<U.length&&(T=new D0("onBeforeInput","beforeinput",null,n,h),d.push({event:T,listeners:U}),T.data=C)),zb(d,e,c,n,h)}ax(d,t)})}function pl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Su(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=ol(e,n),s!=null&&i.unshift(pl(e,s,a)),s=ol(e,t),s!=null&&i.push(pl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function sr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ev(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=ol(n,a),c!=null&&r.unshift(pl(n,c,l))):s||(c=ol(n,a),c!=null&&r.push(pl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Hb=/\r\n?/g,Vb=/\u0000|\uFFFD/g;function Tv(e){return(typeof e=="string"?e:""+e).replace(Hb,`
`).replace(Vb,"")}function ox(e,t){return t=Tv(t),Tv(e)===t}function Gu(){}function xe(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Dr(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Dr(e,""+i);break;case"className":Ac(e,"class",i);break;case"tabIndex":Ac(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ac(e,n,i);break;case"style":o_(e,i,a);break;case"data":if(t!=="object"){Ac(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Vc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&xe(e,t,"name",s.name,s,null),xe(e,t,"formEncType",s.formEncType,s,null),xe(e,t,"formMethod",s.formMethod,s,null),xe(e,t,"formTarget",s.formTarget,s,null)):(xe(e,t,"encType",s.encType,s,null),xe(e,t,"method",s.method,s,null),xe(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Vc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Gu);break;case"onScroll":i!=null&&te("scroll",e);break;case"onScrollEnd":i!=null&&te("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Vc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":te("beforetoggle",e),te("toggle",e),Hc(e,"popover",i);break;case"xlinkActuate":Gi(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Gi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Gi(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Gi(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Gi(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Gi(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Gi(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Hc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=y1.get(n)||n,Hc(e,n,i))}}function gp(e,t,n,i,s,a){switch(n){case"style":o_(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Dr(e,i):(typeof i=="number"||typeof i=="bigint")&&Dr(e,""+i);break;case"onScroll":i!=null&&te("scroll",e);break;case"onScrollEnd":i!=null&&te("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Gu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!e_.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[Un]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Hc(e,n,i)}}}function hn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":te("error",e),te("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(it(137,t));default:xe(e,t,a,r,n,null)}}s&&xe(e,t,"srcSet",n.srcSet,n,null),i&&xe(e,t,"src",n.src,n,null);return;case"input":te("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(it(137,t));break;default:xe(e,t,i,h,n,null)}}s_(e,a,o,l,c,r,s,!1),iu(e);return;case"select":te("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:xe(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Mr(e,!!i,t,!1):n!=null&&Mr(e,!!i,n,!0);return;case"textarea":te("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(it(91));break;default:xe(e,t,r,o,n,null)}r_(e,i,s,a),iu(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:xe(e,t,l,i,n,null)}return;case"dialog":te("beforetoggle",e),te("toggle",e),te("cancel",e),te("close",e);break;case"iframe":case"object":te("load",e);break;case"video":case"audio":for(i=0;i<dl.length;i++)te(dl[i],e);break;case"image":te("error",e),te("load",e);break;case"details":te("toggle",e);break;case"embed":case"source":case"link":te("error",e),te("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(it(137,t));default:xe(e,t,c,i,n,null)}return;default:if(Lp(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&gp(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&xe(e,t,o,i,n,null))}function Gb(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||xe(e,t,p,null,i,d)}}for(var f in i){var p=i[f];if(d=n[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(it(137,t));break;default:p!==d&&xe(e,t,f,p,i,d)}}Hd(e,r,o,l,c,h,a,s);return;case"select":p=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||xe(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":f=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&xe(e,t,s,a,i,l)}t=o,n=r,i=p,f!=null?Mr(e,!!n,f,!1):!!i!=!!n&&(t!=null?Mr(e,!!n,t,!0):Mr(e,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:xe(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":f=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(it(91));break;default:s!==a&&xe(e,t,r,s,i,a)}a_(e,f,p);return;case"option":for(var v in n)if(f=n[v],n.hasOwnProperty(v)&&f!=null&&!i.hasOwnProperty(v))switch(v){case"selected":e.selected=!1;break;default:xe(e,t,v,null,i,f)}for(l in i)if(f=i[l],p=n[l],i.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case"selected":e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:xe(e,t,l,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var E in n)f=n[E],n.hasOwnProperty(E)&&f!=null&&!i.hasOwnProperty(E)&&xe(e,t,E,null,i,f);for(c in i)if(f=i[c],p=n[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(it(137,t));break;default:xe(e,t,c,f,i,p)}return;default:if(Lp(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&gp(e,t,g,void 0,i,f);for(h in i)f=i[h],p=n[h],!i.hasOwnProperty(h)||f===p||f===void 0&&p===void 0||gp(e,t,h,f,i,p);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&xe(e,t,u,null,i,f);for(d in i)f=i[d],p=n[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||xe(e,t,d,f,i,p)}var vp=null,_p=null;function bu(e){return e.nodeType===9?e:e.ownerDocument}function Av(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function yp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Dd=null;function kb(){var e=window.event;return e&&e.type==="popstate"?e===Dd?!1:(Dd=e,!0):(Dd=null,!1)}var cx=typeof setTimeout=="function"?setTimeout:void 0,Xb=typeof clearTimeout=="function"?clearTimeout:void 0,wv=typeof Promise=="function"?Promise:void 0,Wb=typeof queueMicrotask=="function"?queueMicrotask:typeof wv<"u"?function(e){return wv.resolve(null).then(e).catch(qb)}:cx;function qb(e){setTimeout(function(){throw e})}function Xs(e){return e==="head"}function Cv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&al(r.documentElement),n&2&&al(r.body),n&4)for(n=r.head,al(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[El]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),yl(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);yl(t)}function xp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":xp(n),Up(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Yb(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[El])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=mi(e.nextSibling),e===null)break}return null}function Zb(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=mi(e.nextSibling),e===null))return null;return e}function Mp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Kb(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function mi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Sp=null;function Rv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function ux(e,t,n){switch(t=bu(n),e){case"html":if(e=t.documentElement,!e)throw Error(it(452));return e;case"head":if(e=t.head,!e)throw Error(it(453));return e;case"body":if(e=t.body,!e)throw Error(it(454));return e;default:throw Error(it(451))}}function al(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Up(e)}var ai=new Map,Dv=new Set;function Eu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var is=de.d;de.d={f:Jb,r:Qb,D:jb,C:$b,L:tE,m:eE,X:iE,S:nE,M:sE};function Jb(){var e=is.f(),t=Fu();return e||t}function Qb(e){var t=Hr(e);t!==null&&t.tag===5&&t.type==="form"?iy(t):is.r(e)}var kr=typeof document>"u"?null:document;function hx(e,t,n){var i=kr;if(i&&typeof t=="string"&&t){var s=ei(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Dv.has(s)||(Dv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function jb(e){is.D(e),hx("dns-prefetch",e,null)}function $b(e,t){is.C(e,t),hx("preconnect",e,t)}function tE(e,t,n){is.L(e,t,n);var i=kr;if(i&&e&&t){var s='link[rel="preload"][as="'+ei(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ei(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ei(n.imageSizes)+'"]')):s+='[href="'+ei(e)+'"]';var a=s;switch(t){case"style":a=zr(e);break;case"script":a=Xr(e)}ai.has(a)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ai.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Il(a))||t==="script"&&i.querySelector(Ol(a))||(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function eE(e,t){is.m(e,t);var n=kr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ei(i)+'"][href="'+ei(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Xr(e)}if(!ai.has(a)&&(e=Ue({rel:"modulepreload",href:e},t),ai.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ol(a)))return}i=n.createElement("link"),hn(i,"link",e),sn(i),n.head.appendChild(i)}}}function nE(e,t,n){is.S(e,t,n);var i=kr;if(i&&e){var s=xr(i).hoistableStyles,a=zr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Il(a)))o.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ai.get(a))&&pm(e,n);var l=r=i.createElement("link");sn(l),hn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Jc(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function iE(e,t){is.X(e,t);var n=kr;if(n&&e){var i=xr(n).hoistableScripts,s=Xr(e),a=i.get(s);a||(a=n.querySelector(Ol(s)),a||(e=Ue({src:e,async:!0},t),(t=ai.get(s))&&mm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function sE(e,t){is.M(e,t);var n=kr;if(n&&e){var i=xr(n).hoistableScripts,s=Xr(e),a=i.get(s);a||(a=n.querySelector(Ol(s)),a||(e=Ue({src:e,async:!0,type:"module"},t),(t=ai.get(s))&&mm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Uv(e,t,n,i){var s=(s=Ls.current)?Eu(s):null;if(!s)throw Error(it(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=zr(n.href),n=xr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=zr(n.href);var a=xr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Il(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ai.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ai.set(e,n),a||aE(s,e,n,r.state))),t&&i===null)throw Error(it(528,""));return r}if(t&&i!==null)throw Error(it(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Xr(n),n=xr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(it(444,e))}}function zr(e){return'href="'+ei(e)+'"'}function Il(e){return'link[rel="stylesheet"]['+e+"]"}function fx(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function aE(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),hn(t,"link",n),sn(t),e.head.appendChild(t))}function Xr(e){return'[src="'+ei(e)+'"]'}function Ol(e){return"script[async]"+e}function Lv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ei(n.href)+'"]');if(i)return t.instance=i,sn(i),i;var s=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),sn(i),hn(i,"style",s),Jc(i,n.precedence,e),t.instance=i;case"stylesheet":s=zr(n.href);var a=e.querySelector(Il(s));if(a)return t.state.loading|=4,t.instance=a,sn(a),a;i=fx(n),(s=ai.get(s))&&pm(i,s),a=(e.ownerDocument||e).createElement("link"),sn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",i),t.state.loading|=4,Jc(a,n.precedence,e),t.instance=a;case"script":return a=Xr(n.src),(s=e.querySelector(Ol(a)))?(t.instance=s,sn(s),s):(i=n,(s=ai.get(a))&&(i=Ue({},n),mm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),sn(s),hn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(it(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Jc(i,n.precedence,e));return t.instance}function Jc(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function pm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function mm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Qc=null;function Nv(e,t,n){if(Qc===null){var i=new Map,s=Qc=new Map;s.set(n,i)}else s=Qc,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[El]||a[dn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Iv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function rE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function dx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var ml=null;function oE(){}function lE(e,t,n){if(ml===null)throw Error(it(475));var i=ml;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=zr(n.href),a=e.querySelector(Il(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Tu.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,sn(a);return}a=e.ownerDocument||e,n=fx(n),(s=ai.get(s))&&pm(n,s),a=a.createElement("link"),sn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Tu.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function cE(){if(ml===null)throw Error(it(475));var e=ml;return e.stylesheets&&e.count===0&&bp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&bp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Tu(){if(this.count--,this.count===0){if(this.stylesheets)bp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Au=null;function bp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Au=new Map,t.forEach(uE,e),Au=null,Tu.call(e))}function uE(e,t){if(!(t.state.loading&4)){var n=Au.get(e);if(n)var i=n.get(null);else{n=new Map,Au.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Tu.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var gl={$$typeof:qi,Provider:null,Consumer:null,_currentValue:fa,_currentValue2:fa,_threadCount:0};function hE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ed(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ed(0),this.hiddenUpdates=ed(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function px(e,t,n,i,s,a,r,o,l,c,h,d){return e=new hE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Fn(3,null,null,t),e.current=a,a.stateNode=e,t=kp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Wp(a),e}function mx(e){return e?(e=gr,e):gr}function gx(e,t,n,i,s,a){s=mx(s),i.context===null?i.context=s:i.pendingContext=s,i=Ns(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Is(e,i,t),n!==null&&(kn(n,e,t),Qo(n,e,t))}function Ov(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function gm(e,t){Ov(e,t),(e=e.alternate)&&Ov(e,t)}function vx(e){if(e.tag===13){var t=Vr(e,67108864);t!==null&&kn(t,e,67108864),gm(e,67108864)}}var wu=!0;function fE(e,t,n,i){var s=Ht.T;Ht.T=null;var a=de.p;try{de.p=2,vm(e,t,n,i)}finally{de.p=a,Ht.T=s}}function dE(e,t,n,i){var s=Ht.T;Ht.T=null;var a=de.p;try{de.p=8,vm(e,t,n,i)}finally{de.p=a,Ht.T=s}}function vm(e,t,n,i){if(wu){var s=Ep(i);if(s===null)Rd(e,t,i,Cu,n),Pv(e,i);else if(mE(s,e,t,n,i))i.stopPropagation();else if(Pv(e,i),t&4&&-1<pE.indexOf(e)){for(;s!==null;){var a=Hr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ca(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Vn(r);o.entanglements[1]|=l,r&=~l}Ii(a),(ve&6)===0&&(_u=Ui()+500,Nl(0,!1))}}break;case 13:o=Vr(a,2),o!==null&&kn(o,a,2),Fu(),gm(a,2)}if(a=Ep(i),a===null&&Rd(e,t,i,Cu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Rd(e,t,i,null,n)}}function Ep(e){return e=Np(e),_m(e)}var Cu=null;function _m(e){if(Cu=null,e=ur(e),e!==null){var t=xl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Gv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Cu=e,null}function _x(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(e1()){case qv:return 2;case Yv:return 8;case nu:case n1:return 32;case Zv:return 268435456;default:return 32}default:return 32}}var Tp=!1,Bs=null,zs=null,Fs=null,vl=new Map,_l=new Map,ws=[],pE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Pv(e,t){switch(e){case"focusin":case"focusout":Bs=null;break;case"dragenter":case"dragleave":zs=null;break;case"mouseover":case"mouseout":Fs=null;break;case"pointerover":case"pointerout":vl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":_l.delete(t.pointerId)}}function Ho(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Hr(t),t!==null&&vx(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function mE(e,t,n,i,s){switch(t){case"focusin":return Bs=Ho(Bs,e,t,n,i,s),!0;case"dragenter":return zs=Ho(zs,e,t,n,i,s),!0;case"mouseover":return Fs=Ho(Fs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return vl.set(a,Ho(vl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,_l.set(a,Ho(_l.get(a)||null,e,t,n,i,s)),!0}return!1}function yx(e){var t=ur(e.target);if(t!==null){var n=xl(t);if(n!==null){if(t=n.tag,t===13){if(t=Gv(n),t!==null){e.blockedOn=t,u1(e.priority,function(){if(n.tag===13){var i=Gn();i=Rp(i);var s=Vr(n,i);s!==null&&kn(s,n,i),gm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ep(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Gd=i,n.target.dispatchEvent(i),Gd=null}else return t=Hr(n),t!==null&&vx(t),e.blockedOn=n,!1;t.shift()}return!0}function Bv(e,t,n){jc(e)&&n.delete(t)}function gE(){Tp=!1,Bs!==null&&jc(Bs)&&(Bs=null),zs!==null&&jc(zs)&&(zs=null),Fs!==null&&jc(Fs)&&(Fs=null),vl.forEach(Bv),_l.forEach(Bv)}function zc(e,t){e.blockedOn===t&&(e.blockedOn=null,Tp||(Tp=!0,je.unstable_scheduleCallback(je.unstable_NormalPriority,gE)))}var Fc=null;function zv(e){Fc!==e&&(Fc=e,je.unstable_scheduleCallback(je.unstable_NormalPriority,function(){Fc===e&&(Fc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(_m(i||n)===null)continue;break}var a=Hr(n);a!==null&&(e.splice(t,3),t-=3,sp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function yl(e){function t(l){return zc(l,e)}Bs!==null&&zc(Bs,e),zs!==null&&zc(zs,e),Fs!==null&&zc(Fs,e),vl.forEach(t),_l.forEach(t);for(var n=0;n<ws.length;n++){var i=ws[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ws.length&&(n=ws[0],n.blockedOn===null);)yx(n),n.blockedOn===null&&ws.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Un]||null;if(typeof a=="function")r||zv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Un]||null)o=r.formAction;else if(_m(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),zv(n)}}}function ym(e){this._internalRoot=e}ku.prototype.render=ym.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(it(409));var n=t.current,i=Gn();gx(n,i,e,t,null,null)};ku.prototype.unmount=ym.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;gx(e.current,2,null,e,null,null),Fu(),t[Fr]=null}};function ku(e){this._internalRoot=e}ku.prototype.unstable_scheduleHydration=function(e){if(e){var t=$v();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ws.length&&t!==0&&t<ws[n].priority;n++);ws.splice(n,0,e),n===0&&yx(e)}};var Fv=Hv.version;if(Fv!=="19.1.1")throw Error(it(527,Fv,"19.1.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(it(188)):(e=Object.keys(e).join(","),Error(it(268,e)));return e=ZS(t),e=e!==null?kv(e):null,e=e===null?null:e.stateNode,e};var vE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:Ht,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Vo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Vo.isDisabled&&Vo.supportsFiber))try{Ml=Vo.inject(vE),Hn=Vo}catch{}var Vo;Xu.createRoot=function(e,t){if(!Vv(e))throw Error(it(299));var n=!1,i="",s=py,a=my,r=gy,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=px(e,1,!1,null,null,n,i,s,a,r,o,null),e[Fr]=t.current,dm(e),new ym(t)};Xu.hydrateRoot=function(e,t,n){if(!Vv(e))throw Error(it(299));var i=!1,s="",a=py,r=my,o=gy,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=px(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=mx(null),n=t.current,i=Gn(),i=Rp(i),s=Ns(i),s.callback=null,Is(n,s,i),n=i,t.current.lanes=n,bl(t,n),Ii(t),e[Fr]=t.current,dm(e),new ku(t)};Xu.version="19.1.1"});var bx=vs((jC,Sx)=>{"use strict";function Mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mx)}catch(e){console.error(e)}}Mx(),Sx.exports=xx()});var st=Gg(_c()),MS=Gg(bx());var Xx=0,Jm=1,Wx=2;var Qm=1,qx=2,ui=3,us=0,wn=1,Nn=2,ds=0,Na=1,jm=2,$m=3,tg=4,Yx=5,$s=100,Zx=101,Kx=102,Jx=103,Qx=104,jx=200,$x=201,tM=202,eM=203,uh=204,hh=205,nM=206,iM=207,sM=208,aM=209,rM=210,oM=211,lM=212,cM=213,uM=214,Nh=0,Ih=1,Oh=2,Ia=3,Ph=4,Bh=5,zh=6,Fh=7,Hh=0,hM=1,fM=2,ps=0,dM=1,pM=2,mM=3,gM=4,vM=5,_M=6,yM=7;var eg=300,Fa=301,Ha=302,Vh=303,Gh=304,oc=306,fh=1e3,js=1001,dh=1002,li=1003,xM=1004;var lc=1005;var Mi=1006,kh=1007;var sa=1008;var bi=1009,ng=1010,ig=1011,po=1012,Xh=1013,aa=1014,Bi=1015,mo=1016,Wh=1017,qh=1018,go=1020,sg=35902,ag=35899,rg=1021,og=1022,hi=1023,ao=1026,vo=1027,lg=1028,Yh=1029,cg=1030,Zh=1031;var Kh=1033,cc=33776,uc=33777,hc=33778,fc=33779,Jh=35840,Qh=35841,jh=35842,$h=35843,tf=36196,ef=37492,nf=37496,sf=37808,af=37809,rf=37810,of=37811,lf=37812,cf=37813,uf=37814,hf=37815,ff=37816,df=37817,pf=37818,mf=37819,gf=37820,vf=37821,_f=36492,yf=36494,xf=36495,Mf=36283,Sf=36284,bf=36285,Ef=36286;var Gl=2300,ph=2301,ch=2302,Gm=2400,km=2401,Xm=2402;var MM=3200,SM=3201;var ug=0,bM=1,ms="",Tn="srgb",Oa="srgb-linear",kl="linear",_e="srgb";var Ua=7680;var Wm=519,EM=512,TM=513,AM=514,hg=515,wM=516,CM=517,RM=518,DM=519,qm=35044,fg=35048;var dg="300 es",xi=2e3,Xl=2001;var hs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ex=1234567,Hl=Math.PI/180,ro=180/Math.PI;function _o(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ne(e,t,n){return Math.max(t,Math.min(n,e))}function pg(e,t){return(e%t+t)%t}function _E(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function yE(e,t,n){return e!==t?(n-e)/(t-e):0}function Vl(e,t,n){return(1-n)*e+n*t}function xE(e,t,n,i){return Vl(e,t,1-Math.exp(-n*i))}function ME(e,t=1){return t-Math.abs(pg(e,t*2)-t)}function SE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function bE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function EE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function TE(e,t){return e+Math.random()*(t-e)}function AE(e){return e*(.5-Math.random())}function wE(e){e!==void 0&&(Ex=e);let t=Ex+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function CE(e){return e*Hl}function RE(e){return e*ro}function DE(e){return(e&e-1)===0&&e!==0}function UE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function LE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function NE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),h=r((t+i)/2),d=a((t-i)/2),f=r((t-i)/2),p=a((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*f,o*c);break;case"YZY":e.set(l*f,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*f,o*h,o*c);break;case"XZX":e.set(o*h,l*v,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*v,o*c);break;case"ZYZ":e.set(l*v,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function io(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function En(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var mg={DEG2RAD:Hl,RAD2DEG:ro,generateUUID:_o,clamp:ne,euclideanModulo:pg,mapLinear:_E,inverseLerp:yE,lerp:Vl,damp:xE,pingpong:ME,smoothstep:SE,smootherstep:bE,randInt:EE,randFloat:TE,randFloatSpread:AE,seededRandom:wE,degToRad:CE,radToDeg:RE,isPowerOfTwo:DE,ceilPowerOfTwo:UE,floorPowerOfTwo:LE,setQuaternionFromProperEuler:NE,normalize:En,denormalize:io},re=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=a[r+0],p=a[r+1],v=a[r+2],E=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d;return}if(o===1){t[n+0]=f,t[n+1]=p,t[n+2]=v,t[n+3]=E;return}if(d!==E||l!==f||c!==p||h!==v){let g=1-o,u=l*f+c*p+h*v+d*E,_=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let x=Math.sqrt(M),T=Math.atan2(x,u*_);g=Math.sin(g*T)/x,o=Math.sin(o*T)/x}let y=o*_;if(l=l*g+f*y,c=c*g+p*y,h=h*g+v*y,d=d*g+E*y,g===1-o){let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],f=a[r+1],p=a[r+2],v=a[r+3];return t[n]=o*v+h*d+l*p-c*f,t[n+1]=l*v+h*f+c*d-o*p,t[n+2]=c*v+h*p+o*f-l*d,t[n+3]=h*v-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),f=l(i/2),p=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d+f*p*v;break;case"YZX":this._x=f*h*d+c*p*v,this._y=c*p*d+f*h*v,this._z=c*h*v-f*p*d,this._w=c*h*d-f*p*v;break;case"XZY":this._x=f*h*d-c*p*v,this._y=c*p*d-f*h*v,this._z=c*h*v+f*p*d,this._w=c*h*d+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Tx.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Tx.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xm.copy(this).projectOnVector(t),this.sub(xm)}reflect(t){return this.sub(xm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xm=new W,Tx=new fs,qt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],v=i[8],E=s[0],g=s[3],u=s[6],_=s[1],M=s[4],y=s[7],x=s[2],T=s[5],C=s[8];return a[0]=r*E+o*_+l*x,a[3]=r*g+o*M+l*T,a[6]=r*u+o*y+l*C,a[1]=c*E+h*_+d*x,a[4]=c*g+h*M+d*T,a[7]=c*u+h*y+d*C,a[2]=f*E+p*_+v*x,a[5]=f*g+p*M+v*T,a[8]=f*u+p*y+v*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,f=o*l-h*a,p=c*a-r*l,v=n*d+i*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=d*E,t[1]=(s*c-h*i)*E,t[2]=(o*i-s*r)*E,t[3]=f*E,t[4]=(h*n-s*l)*E,t[5]=(s*a-o*n)*E,t[6]=p*E,t[7]=(i*l-c*n)*E,t[8]=(r*n-i*a)*E,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Mm.makeScale(t,n)),this}rotate(t){return this.premultiply(Mm.makeRotation(-t)),this}translate(t,n){return this.premultiply(Mm.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mm=new qt;function gg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Wl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function UM(){let e=Wl("canvas");return e.style.display="block",e}var Ax={};function oo(e){e in Ax||(Ax[e]=!0,console.warn(e))}function LM(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var wx=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cx=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function IE(){let e={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===_e&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?kl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Oa]:{primaries:t,whitePoint:i,transfer:kl,toXYZ:wx,fromXYZ:Cx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:wx,fromXYZ:Cx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),e}var le=IE();function cs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function so(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Wr,mh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wr===void 0&&(Wr=Wl("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Wl("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=cs(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(cs(n[i]/255)*255):n[i]=cs(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},OE=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:OE++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Sm(s[r].image)):a.push(Sm(s[r]))}else a=Sm(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Sm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?mh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var PE=0,bm=new W,Yn=class e extends hs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=js,s=js,a=Mi,r=sa,o=hi,l=bi,c=e.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=_o(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bm).x}get height(){return this.source.getSize(bm).y}get depth(){return this.source.getSize(bm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fh:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fh:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=eg;Yn.DEFAULT_ANISOTROPY=1;var ze=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],v=l[9],E=l[2],g=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-E)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+E)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(c+1)/2,y=(p+1)/2,x=(u+1)/2,T=(h+f)/4,C=(d+E)/4,U=(v+g)/4;return M>y&&M>x?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=T/i,a=C/i):y>x?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=T/s,a=U/s):x<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(x),i=C/a,s=U/a),this.set(i,s,a,n),this}let _=Math.sqrt((g-v)*(g-v)+(d-E)*(d-E)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(d-E)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ne(this.x,t.x,n.x),this.y=ne(this.y,t.y,n.y),this.z=ne(this.z,t.z,n.z),this.w=ne(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ne(this.x,t,n),this.y=ne(this.y,t,n),this.z=ne(this.z,t,n),this.w=ne(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends hs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ze(0,0,t,n),this.scissorTest=!1,this.viewport=new ze(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Yn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new lo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends gh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},ql=class extends Yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vh=class extends Yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class{constructor(t=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(vi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vi):vi.fromBufferAttribute(a,r),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wu.copy(i.boundingBox)),Wu.applyMatrix4(t.matrixWorld),this.union(Wu)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pl),qu.subVectors(this.max,Pl),qr.subVectors(t.a,Pl),Yr.subVectors(t.b,Pl),Zr.subVectors(t.c,Pl),Ws.subVectors(Yr,qr),qs.subVectors(Zr,Yr),wa.subVectors(qr,Zr);let n=[0,-Ws.z,Ws.y,0,-qs.z,qs.y,0,-wa.z,wa.y,Ws.z,0,-Ws.x,qs.z,0,-qs.x,wa.z,0,-wa.x,-Ws.y,Ws.x,0,-qs.y,qs.x,0,-wa.y,wa.x,0];return!Em(n,qr,Yr,Zr,qu)||(n=[1,0,0,0,1,0,0,0,1],!Em(n,qr,Yr,Zr,qu))?!1:(Yu.crossVectors(Ws,qs),n=[Yu.x,Yu.y,Yu.z],Em(n,qr,Yr,Zr,qu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new W,new W,new W,new W,new W,new W,new W,new W],vi=new W,Wu=new ta,qr=new W,Yr=new W,Zr=new W,Ws=new W,qs=new W,wa=new W,Pl=new W,qu=new W,Yu=new W,Ca=new W;function Em(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ca.fromArray(e,a);let o=s.x*Math.abs(Ca.x)+s.y*Math.abs(Ca.y)+s.z*Math.abs(Ca.z),l=t.dot(Ca),c=n.dot(Ca),h=i.dot(Ca);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var BE=new ta,Bl=new W,Tm=new W,co=class{constructor(t=new W,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):BE.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bl.subVectors(t,this.center);let n=Bl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Bl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bl.copy(t.center).add(Tm)),this.expandByPoint(Bl.copy(t.center).sub(Tm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},as=new W,Am=new W,Zu=new W,Ys=new W,wm=new W,Ku=new W,Cm=new W,_h=class{constructor(t=new W,n=new W(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=as.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,n),as.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Am.copy(t).add(n).multiplyScalar(.5),Zu.copy(n).sub(t).normalize(),Ys.copy(this.origin).sub(Am);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Zu),o=Ys.dot(this.direction),l=-Ys.dot(Zu),c=Ys.lengthSq(),h=Math.abs(1-r*r),d,f,p,v;if(h>0)if(d=r*l-o,f=r*o-l,v=a*h,d>=0)if(f>=-v)if(f<=v){let E=1/h;d*=E,f*=E,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Am).addScaledVector(Zu,f),p}intersectSphere(t,n){as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,n,i,s,a){wm.subVectors(n,t),Ku.subVectors(i,t),Cm.crossVectors(wm,Ku);let r=this.direction.dot(Cm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ys.subVectors(this.origin,t);let l=o*this.direction.dot(Ku.crossVectors(Ys,Ku));if(l<0)return null;let c=o*this.direction.dot(wm.cross(Ys));if(c<0||l+c>r)return null;let h=-o*Ys.dot(Cm);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class e{constructor(t,n,i,s,a,r,o,l,c,h,d,f,p,v,E,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,h,d,f,p,v,E,g)}set(t,n,i,s,a,r,o,l,c,h,d,f,p,v,E,g){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=E,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),a=1/Kr.setFromMatrixColumn(t,1).length(),r=1/Kr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=r*h,p=r*d,v=o*h,E=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+v*c,n[5]=f-E*c,n[9]=-o*l,n[2]=E-f*c,n[6]=v+p*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,v=c*h,E=c*d;n[0]=f+E*o,n[4]=v*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-v,n[6]=E+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,v=c*h,E=c*d;n[0]=f-E*o,n[4]=-r*d,n[8]=v+p*o,n[1]=p+v*o,n[5]=r*h,n[9]=E-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*h,p=r*d,v=o*h,E=o*d;n[0]=l*h,n[4]=v*c-p,n[8]=f*c+E,n[1]=l*d,n[5]=E*c+f,n[9]=p*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,v=o*l,E=o*c;n[0]=l*h,n[4]=E-f*d,n[8]=v*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*d+v,n[10]=f-E*d}else if(t.order==="XZY"){let f=r*l,p=r*c,v=o*l,E=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=f*d+E,n[5]=r*h,n[9]=p*d-v,n[2]=v*d-p,n[6]=o*h,n[10]=E*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zE,t,FE)}lookAt(t,n,i){let s=this.elements;return Wn.subVectors(t,n),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Zs.crossVectors(i,Wn),Zs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Zs.crossVectors(i,Wn)),Zs.normalize(),Ju.crossVectors(Wn,Zs),s[0]=Zs.x,s[4]=Ju.x,s[8]=Wn.x,s[1]=Zs.y,s[5]=Ju.y,s[9]=Wn.y,s[2]=Zs.z,s[6]=Ju.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],v=i[2],E=i[6],g=i[10],u=i[14],_=i[3],M=i[7],y=i[11],x=i[15],T=s[0],C=s[4],U=s[8],A=s[12],S=s[1],L=s[5],O=s[9],V=s[13],k=s[2],K=s[6],J=s[10],at=s[14],X=s[3],gt=s[7],Mt=s[11],dt=s[15];return a[0]=r*T+o*S+l*k+c*X,a[4]=r*C+o*L+l*K+c*gt,a[8]=r*U+o*O+l*J+c*Mt,a[12]=r*A+o*V+l*at+c*dt,a[1]=h*T+d*S+f*k+p*X,a[5]=h*C+d*L+f*K+p*gt,a[9]=h*U+d*O+f*J+p*Mt,a[13]=h*A+d*V+f*at+p*dt,a[2]=v*T+E*S+g*k+u*X,a[6]=v*C+E*L+g*K+u*gt,a[10]=v*U+E*O+g*J+u*Mt,a[14]=v*A+E*V+g*at+u*dt,a[3]=_*T+M*S+y*k+x*X,a[7]=_*C+M*L+y*K+x*gt,a[11]=_*U+M*O+y*J+x*Mt,a[15]=_*A+M*V+y*at+x*dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],v=t[3],E=t[7],g=t[11],u=t[15];return v*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*p-i*l*p)+E*(+n*l*p-n*c*f+a*r*f-s*r*p+s*c*h-a*l*h)+g*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*h-i*c*h)+u*(-s*o*h-n*l*d+n*o*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],v=t[12],E=t[13],g=t[14],u=t[15],_=d*g*c-E*f*c+E*l*p-o*g*p-d*l*u+o*f*u,M=v*f*c-h*g*c-v*l*p+r*g*p+h*l*u-r*f*u,y=h*E*c-v*d*c+v*o*p-r*E*p-h*o*u+r*d*u,x=v*d*l-h*E*l-v*o*f+r*E*f+h*o*g-r*d*g,T=n*_+i*M+s*y+a*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=_*C,t[1]=(E*f*a-d*g*a-E*s*p+i*g*p+d*s*u-i*f*u)*C,t[2]=(o*g*a-E*l*a+E*s*c-i*g*c-o*s*u+i*l*u)*C,t[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=M*C,t[5]=(h*g*a-v*f*a+v*s*p-n*g*p-h*s*u+n*f*u)*C,t[6]=(v*l*a-r*g*a-v*s*c+n*g*c+r*s*u-n*l*u)*C,t[7]=(r*f*a-h*l*a+h*s*c-n*f*c-r*s*p+n*l*p)*C,t[8]=y*C,t[9]=(v*d*a-h*E*a-v*i*p+n*E*p+h*i*u-n*d*u)*C,t[10]=(r*E*a-v*o*a+v*i*c-n*E*c-r*i*u+n*o*u)*C,t[11]=(h*o*a-r*d*a-h*i*c+n*d*c+r*i*p-n*o*p)*C,t[12]=x*C,t[13]=(h*E*s-v*d*s+v*i*f-n*E*f-h*i*g+n*d*g)*C,t[14]=(v*o*s-r*E*s-v*i*l+n*E*l+r*i*g-n*o*g)*C,t[15]=(r*d*s-h*o*s+h*i*l-n*d*l-r*i*f+n*o*f)*C,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,h=r+r,d=o+o,f=a*c,p=a*h,v=a*d,E=r*h,g=r*d,u=o*d,_=l*c,M=l*h,y=l*d,x=i.x,T=i.y,C=i.z;return s[0]=(1-(E+u))*x,s[1]=(p+y)*x,s[2]=(v-M)*x,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(f+u))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(v+M)*C,s[9]=(g-_)*C,s[10]=(1-(f+E))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=Kr.set(s[0],s[1],s[2]).length(),r=Kr.set(s[4],s[5],s[6]).length(),o=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);let c=1/a,h=1/r,d=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,n.setFromRotationMatrix(_i),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=xi,l=!1){let c=this.elements,h=2*a/(n-t),d=2*a/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s),v,E;if(l)v=a/(r-a),E=r*a/(r-a);else if(o===xi)v=-(r+a)/(r-a),E=-2*r*a/(r-a);else if(o===Xl)v=-r/(r-a),E=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=xi,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s),v,E;if(l)v=1/(r-a),E=r/(r-a);else if(o===xi)v=-2/(r-a),E=-(r+a)/(r-a);else if(o===Xl)v=-1/(r-a),E=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Kr=new W,_i=new Xe,zE=new W(0,0,0),FE=new W(1,1,1),Zs=new W,Ju=new W,Wn=new W,Rx=new Xe,Dx=new fs,Si=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Rx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rx,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Dx.setFromEuler(this),this.setFromQuaternion(Dx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Yl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},HE=0,Ux=new W,Jr=new fs,rs=new Xe,Qu=new W,zl=new W,VE=new W,GE=new fs,Lx=new W(1,0,0),Nx=new W(0,1,0),Ix=new W(0,0,1),Ox={type:"added"},kE={type:"removed"},Qr={type:"childadded",child:null},Rm={type:"childremoved",child:null},An=class e extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Si,i=new fs,s=new W(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new qt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Jr.setFromAxisAngle(t,n),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(t,n){return Jr.setFromAxisAngle(t,n),this.quaternion.premultiply(Jr),this}rotateX(t){return this.rotateOnAxis(Lx,t)}rotateY(t){return this.rotateOnAxis(Nx,t)}rotateZ(t){return this.rotateOnAxis(Ix,t)}translateOnAxis(t,n){return Ux.copy(t).applyQuaternion(this.quaternion),this.position.add(Ux.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Lx,t)}translateY(t){return this.translateOnAxis(Nx,t)}translateZ(t){return this.translateOnAxis(Ix,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Qu.copy(t):Qu.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(zl,Qu,this.up):rs.lookAt(Qu,zl,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Jr.setFromRotationMatrix(rs),this.quaternion.premultiply(Jr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ox),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(kE),Rm.child=t,this.dispatchEvent(Rm),Rm.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ox),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,t,VE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zl,GE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new W(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new W,os=new W,Dm=new W,ls=new W,jr=new W,$r=new W,Px=new W,Um=new W,Lm=new W,Nm=new W,Im=new ze,Om=new ze,Pm=new ze,Qs=class e{constructor(t=new W,n=new W,i=new W){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),yi.subVectors(t,n),s.cross(yi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){yi.subVectors(s,n),os.subVectors(i,n),Dm.subVectors(t,n);let r=yi.dot(yi),o=yi.dot(os),l=yi.dot(Dm),c=os.dot(os),h=os.dot(Dm),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,v=(r*h-o*l)*f;return a.set(1-p-v,v,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ls.x),l.addScaledVector(r,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Im.setScalar(0),Om.setScalar(0),Pm.setScalar(0),Im.fromBufferAttribute(t,n),Om.fromBufferAttribute(t,i),Pm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Im,a.x),r.addScaledVector(Om,a.y),r.addScaledVector(Pm,a.z),r}static isFrontFacing(t,n,i,s){return yi.subVectors(i,n),os.subVectors(t,n),yi.cross(os).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),os.subVectors(this.a,this.b),yi.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;jr.subVectors(s,i),$r.subVectors(a,i),Um.subVectors(t,i);let l=jr.dot(Um),c=$r.dot(Um);if(l<=0&&c<=0)return n.copy(i);Lm.subVectors(t,s);let h=jr.dot(Lm),d=$r.dot(Lm);if(h>=0&&d<=h)return n.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(jr,r);Nm.subVectors(t,a);let p=jr.dot(Nm),v=$r.dot(Nm);if(v>=0&&p<=v)return n.copy(a);let E=p*c-l*v;if(E<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector($r,o);let g=h*v-p*d;if(g<=0&&d-h>=0&&p-v>=0)return Px.subVectors(a,s),o=(d-h)/(d-h+(p-v)),n.copy(s).addScaledVector(Px,o);let u=1/(g+E+f);return r=E*u,o=f*u,n.copy(i).addScaledVector(jr,r).addScaledVector($r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},NM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},ju={h:0,s:0,l:0};function Bm(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=le.workingColorSpace){return this.r=t,this.g=n,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=le.workingColorSpace){if(t=pg(t,1),n=ne(n,0,1),i=ne(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Bm(r,a,t+1/3),this.g=Bm(r,a,t),this.b=Bm(r,a,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,n=Tn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Tn){let i=NM[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return le.workingToColorSpace(gn.copy(this),t),Math.round(ne(gn.r*255,0,255))*65536+Math.round(ne(gn.g*255,0,255))*256+Math.round(ne(gn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=le.workingColorSpace){le.workingToColorSpace(gn.copy(this),n);let i=gn.r,s=gn.g,a=gn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=le.workingColorSpace){return le.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Tn){le.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,s=gn.b;return t!==Tn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ks),this.setHSL(Ks.h+t,Ks.s+n,Ks.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ks),t.getHSL(ju);let i=Vl(Ks.h,ju.h,n),s=Vl(Ks.s,ju.s,n),a=Vl(Ks.l,ju.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new jt;jt.NAMES=NM;var XE=0,ea=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=Na,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=hh,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Na&&(i.blending=this.blending),this.side!==us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==hh&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ia&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ua&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ua&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ua&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zl=class extends ea{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new W,$u=new re,WE=0,_n=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=qm,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)$u.fromBufferAttribute(this,n),$u.applyMatrix3(t),this.setXY(n,$u.x,$u.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix3(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix4(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyNormalMatrix(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.transformDirection(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=io(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=En(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=io(n,this.array)),n}setX(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=io(n,this.array)),n}setY(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=io(n,this.array)),n}setZ(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=io(n,this.array)),n}setW(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array),a=En(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qm&&(t.usage=this.usage),t}};var Kl=class extends _n{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Jl=class extends _n{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var oi=class extends _n{constructor(t,n,i){super(new Float32Array(t),n,i)}},qE=0,ri=new Xe,zm=new An,to=new W,qn=new ta,Fl=new ta,on=new W,ci=class e extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gg(t)?Jl:Kl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,n,i){return ri.makeTranslation(t,n,i),this.applyMatrix4(ri),this}scale(t,n,i){return ri.makeScale(t,n,i),this.applyMatrix4(ri),this}lookAt(t){return zm.lookAt(t),zm.updateMatrix(),this.applyMatrix4(zm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];qn.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Fl.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(qn.min,Fl.min),qn.expandByPoint(on),on.addVectors(qn.max,Fl.max),qn.expandByPoint(on)):(qn.expandByPoint(Fl.min),qn.expandByPoint(Fl.max))}qn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)on.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(on));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(to.fromBufferAttribute(t,c),on.add(to)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new W,l[U]=new W;let c=new W,h=new W,d=new W,f=new re,p=new re,v=new re,E=new W,g=new W;function u(U,A,S){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,S),h.sub(c),d.sub(c),p.sub(f),v.sub(f);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(E.copy(h).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(L),o[U].add(E),o[A].add(E),o[S].add(E),l[U].add(g),l[A].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,A=_.length;U<A;++U){let S=_[U],L=S.start,O=S.count;for(let V=L,k=L+O;V<k;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new W,y=new W,x=new W,T=new W;function C(U){x.fromBufferAttribute(s,U),T.copy(x);let A=o[U];M.copy(A),M.sub(x.multiplyScalar(x.dot(A))).normalize(),y.crossVectors(T,A);let L=y.dot(l[U])<0?-1:1;r.setXYZW(U,M.x,M.y,M.z,L)}for(let U=0,A=_.length;U<A;++U){let S=_[U],L=S.start,O=S.count;for(let V=L,k=L+O;V<k;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new W,a=new W,r=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),E=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,E),r.fromBufferAttribute(n,g),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,v=0;for(let E=0,g=l.length;E<g;E++){o.isInterleavedBufferAttribute?p=l[E]*o.data.stride+o.offset:p=l[E]*h;for(let u=0;u<h;u++)f[v++]=c[p++]}return new _n(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bx=new Xe,Ra=new _h,th=new co,zx=new W,eh=new W,nh=new W,ih=new W,Fm=new W,sh=new W,Fx=new W,ah=new W,yn=class extends An{constructor(t=new ci,n=new Zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){sh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Fm.fromBufferAttribute(d,t),r?sh.addScaledVector(Fm,h):sh.addScaledVector(Fm.sub(n),h))}n.add(sh)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),th.copy(i.boundingSphere),th.applyMatrix4(a),Ra.copy(t.ray).recast(t.near),!(th.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(th,zx)===null||Ra.origin.distanceToSquared(zx)>(t.far-t.near)**2))&&(Bx.copy(a).invert(),Ra.copy(t.ray).applyMatrix4(Bx),!(i.boundingBox!==null&&Ra.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ra)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,E=f.length;v<E;v++){let g=f[v],u=r[g.materialIndex],_=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,x=M;y<x;y+=3){let T=o.getX(y),C=o.getX(y+1),U=o.getX(y+2);s=rh(this,u,t,i,c,h,d,T,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),E=Math.min(o.count,p.start+p.count);for(let g=v,u=E;g<u;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=rh(this,r,t,i,c,h,d,_,M,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,E=f.length;v<E;v++){let g=f[v],u=r[g.materialIndex],_=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=_,x=M;y<x;y+=3){let T=y,C=y+1,U=y+2;s=rh(this,u,t,i,c,h,d,T,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),E=Math.min(l.count,p.start+p.count);for(let g=v,u=E;g<u;g+=3){let _=g,M=g+1,y=g+2;s=rh(this,r,t,i,c,h,d,_,M,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function YE(e,t,n,i,s,a,r,o){let l;if(t.side===wn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===us,o),l===null)return null;ah.copy(o),ah.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ah);return c<n.near||c>n.far?null:{distance:c,point:ah.clone(),object:e}}function rh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,eh),e.getVertexPosition(l,nh),e.getVertexPosition(c,ih);let h=YE(e,t,n,i,eh,nh,ih,Fx);if(h){let d=new W;Qs.getBarycoord(Fx,eh,nh,ih,d),s&&(h.uv=Qs.getInterpolatedAttribute(s,o,l,c,d,new re)),a&&(h.uv1=Qs.getInterpolatedAttribute(a,o,l,c,d,new re)),r&&(h.normal=Qs.getInterpolatedAttribute(r,o,l,c,d,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};Qs.getNormal(eh,nh,ih,f.normal),h.face=f,h.barycoord=d}return h}var uo=class e extends ci{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,p=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new oi(c,3)),this.setAttribute("normal",new oi(h,3)),this.setAttribute("uv",new oi(d,2));function v(E,g,u,_,M,y,x,T,C,U,A){let S=y/C,L=x/U,O=y/2,V=x/2,k=T/2,K=C+1,J=U+1,at=0,X=0,gt=new W;for(let Mt=0;Mt<J;Mt++){let dt=Mt*L-V;for(let Yt=0;Yt<K;Yt++){let Vt=Yt*S-O;gt[E]=Vt*_,gt[g]=dt*M,gt[u]=k,c.push(gt.x,gt.y,gt.z),gt[E]=0,gt[g]=0,gt[u]=T>0?1:-1,h.push(gt.x,gt.y,gt.z),d.push(Yt/C),d.push(1-Mt/U),at+=1}}for(let Mt=0;Mt<U;Mt++)for(let dt=0;dt<C;dt++){let Yt=f+dt+K*Mt,Vt=f+dt+K*(Mt+1),Se=f+(dt+1)+K*(Mt+1),oe=f+(dt+1)+K*Mt;l.push(Yt,Vt,oe),l.push(Vt,Se,oe),X+=6}o.addGroup(p,X,A),p+=X,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Va(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function xn(e){let t={};for(let n=0;n<e.length;n++){let i=Va(e[n]);for(let s in i)t[s]=i[s]}return t}function ZE(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var IM={clone:Va,merge:xn},KE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends ea{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=KE,this.fragmentShader=JE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Va(t.uniforms),this.uniformsGroups=ZE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ql=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Js=new W,Hx=new re,Vx=new re,vn=class extends Ql{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,n){return this.getViewBounds(t,Hx,Vx),n.subVectors(Vx,Hx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Hl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},eo=-90,no=1,yh=class extends An{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(eo,no,t,n);s.layers=this.layers,this.add(s);let a=new vn(eo,no,t,n);a.layers=this.layers,this.add(a);let r=new vn(eo,no,t,n);r.layers=this.layers,this.add(r);let o=new vn(eo,no,t,n);o.layers=this.layers,this.add(o);let l=new vn(eo,no,t,n);l.layers=this.layers,this.add(l);let c=new vn(eo,no,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=E,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(d,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},jl=class extends Yn{constructor(t=[],n=Fa,i,s,a,r,o,l,c,h){super(t,n,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xh=class extends Pi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jl(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new uo(5,5,5),a=new Zn({name:"CubemapFromEquirect",uniforms:Va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ds});a.uniforms.tEquirect.value=n;let r=new yn(s,a),o=n.minFilter;return n.minFilter===sa&&(n.minFilter=Mi),new yh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},La=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},QE={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new La,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new La,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new La,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let E of t.hand.values()){let g=n.getJointPose(E,i),u=this._getHandJoint(c,E);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(QE)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new La;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Pa=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Hm=new W,jE=new W,$E=new qt,Oi=class{constructor(t=new W(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Hm.subVectors(i,n).cross(jE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Hm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||$E.getNormalMatrix(t),s=this.coplanarPoint(Hm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Da=new co,tT=new re(.5,.5),oh=new W,fo=class{constructor(t=new Oi,n=new Oi,i=new Oi,s=new Oi,a=new Oi,r=new Oi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=xi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],p=a[7],v=a[8],E=a[9],g=a[10],u=a[11],_=a[12],M=a[13],y=a[14],x=a[15];if(s[0].setComponents(c-r,p-h,u-v,x-_).normalize(),s[1].setComponents(c+r,p+h,u+v,x+_).normalize(),s[2].setComponents(c+o,p+d,u+E,x+M).normalize(),s[3].setComponents(c-o,p-d,u-E,x-M).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,p-f,u-g,x-y).normalize();else if(s[4].setComponents(c-l,p-f,u-g,x-y).normalize(),n===xi)s[5].setComponents(c+l,p+f,u+g,x+y).normalize();else if(n===Xl)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Da.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Da)}intersectsSprite(t){Da.center.set(0,0,0);let n=tT.distanceTo(t.center);return Da.radius=.7071067811865476+n,Da.applyMatrix4(t.matrixWorld),this.intersectsSphere(Da)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(oh.x=s.normal.x>0?t.max.x:t.min.x,oh.y=s.normal.y>0?t.max.y:t.min.y,oh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $l=class extends Yn{constructor(t,n,i=aa,s,a,r,o=li,l=li,c,h=ao,d=1){if(h!==ao&&h!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},tc=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ec=class e extends ci{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=n/l,p=[],v=[],E=[],g=[];for(let u=0;u<h;u++){let _=u*f-r;for(let M=0;M<c;M++){let y=M*d-a;v.push(y,-_,0),E.push(0,0,1),g.push(M/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let M=_+c*u,y=_+c*(u+1),x=_+1+c*(u+1),T=_+1+c*u;p.push(M,y,T),p.push(y,x,T)}this.setIndex(p),this.setAttribute("position",new oi(v,3)),this.setAttribute("normal",new oi(E,3)),this.setAttribute("uv",new oi(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var nc=class extends ea{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ug,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mh=class extends ea{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=MM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sh=class extends ea{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function eT(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ba=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bh=class extends Ba{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gm,endingEnd:Gm}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case km:a=t,o=2*n-i;break;case Xm:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case km:r=t,l=2*i-n;break;case Xm:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-n)/(s-n),E=v*v,g=E*v,u=-f*g+2*f*E-f*v,_=(1+f)*g+(-1.5-2*f)*E+(-.5+f)*v+1,M=(-1-p)*g+(1.5+p)*E+.5*v,y=p*g-p*E;for(let x=0;x!==o;++x)a[x]=u*r[h+x]+_*r[c+x]+M*r[l+x]+y*r[d+x];return a}},Eh=class extends Ba{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}},Th=class extends Ba{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lh(n,this.TimeBufferType),this.values=lh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:lh(t.times,Array),values:lh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Gl:n=this.InterpolantFactoryMethodDiscrete;break;case ph:n=this.InterpolantFactoryMethodLinear;break;case ch:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return ph;case this.InterpolantFactoryMethodSmooth:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&eT(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ch,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let v=0;v!==i;++v){let E=n[d+v];if(E!==n[f+v]||E!==n[p+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,f=r*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=ph;var na=class extends Kn{constructor(t,n,i){super(t,n,i)}};na.prototype.ValueTypeName="bool";na.prototype.ValueBufferType=Array;na.prototype.DefaultInterpolation=Gl;na.prototype.InterpolantFactoryMethodLinear=void 0;na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Kn{constructor(t,n,i,s){super(t,n,i,s)}};Ah.prototype.ValueTypeName="color";var wh=class extends Kn{constructor(t,n,i,s){super(t,n,i,s)}};wh.prototype.ValueTypeName="number";var Ch=class extends Ba{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)fs.slerpFlat(a,0,r,c-o,r,c,l);return a}},ic=class extends Kn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends Kn{constructor(t,n,i){super(t,n,i)}};ia.prototype.ValueTypeName="string";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=Gl;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends Kn{constructor(t,n,i,s){super(t,n,i,s)}};Rh.prototype.ValueTypeName="vector";var Dh=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},OM=new Dh,Uh=class{constructor(t){this.manager=t!==void 0?t:OM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Uh.DEFAULT_MATERIAL_NAME="__DEFAULT";var sc=class extends An{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var Vm=new Xe,Gx=new W,kx=new W,Ym=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Gx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gx),kx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(kx),n.updateMatrixWorld(),Vm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vm,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var za=class extends Ql{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Zm=class extends Ym{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ac=class extends sc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Zm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},rc=class extends sc{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Lh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _g="\\[\\]\\.:\\/",nT=new RegExp("["+_g+"]","g"),yg="[^"+_g+"]",iT="[^"+_g.replace("\\.","")+"]",sT=/((?:WC+[\/:])*)/.source.replace("WC",yg),aT=/(WCOD+)?/.source.replace("WCOD",iT),rT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yg),oT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yg),lT=new RegExp("^"+sT+aT+rT+oT+"$"),cT=["material","materials","bones","map"],Km=class{constructor(t,n,i){let s=i||Le.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Le=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nT,"")}static parseTrackName(t){let n=lT.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);cT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Km;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $C=new Float32Array(1);function xg(e,t,n,i){let s=uT(i);switch(n){case rg:return e*t;case lg:return e*t/s.components*s.byteLength;case Yh:return e*t/s.components*s.byteLength;case cg:return e*t*2/s.components*s.byteLength;case Zh:return e*t*2/s.components*s.byteLength;case og:return e*t*3/s.components*s.byteLength;case hi:return e*t*4/s.components*s.byteLength;case Kh:return e*t*4/s.components*s.byteLength;case cc:case uc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hc:case fc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qh:case $h:return Math.max(e,16)*Math.max(t,8)/4;case Jh:case jh:return Math.max(e,8)*Math.max(t,8)/2;case tf:case ef:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case of:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case lf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case uf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ff:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case df:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _f:case yf:case xf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Mf:case Sf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bf:case Ef:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function uT(e){switch(e){case bi:case ng:return{byteLength:1,components:1};case po:case ig:case mo:return{byteLength:2,components:1};case Wh:case qh:return{byteLength:2,components:4};case aa:case Xh:case Bi:return{byteLength:4,components:1};case sg:case ag:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function aS(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function fT(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){let v=d[f],E=d[p];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++f,d[f]=E)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let E=d[p];e.bufferSubData(c,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var dT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pT=`#ifdef USE_ALPHAHASH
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
#endif`,mT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_T=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yT=`#ifdef USE_AOMAP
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
#endif`,xT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MT=`#ifdef USE_BATCHING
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
#endif`,ST=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ET=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AT=`#ifdef USE_IRIDESCENCE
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
#endif`,wT=`#ifdef USE_BUMPMAP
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
#endif`,CT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,NT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,OT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PT=`#define PI 3.141592653589793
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
} // validated`,BT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zT=`vec3 transformedNormal = objectNormal;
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
#endif`,FT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,HT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kT="gl_FragColor = linearToOutputTexel( gl_FragColor );",XT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,WT=`#ifdef USE_ENVMAP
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
#endif`,qT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,YT=`#ifdef USE_ENVMAP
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
#endif`,ZT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,JT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tA=`#ifdef USE_GRADIENTMAP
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
}`,eA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sA=`uniform bool receiveShadow;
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
#endif`,aA=`#ifdef USE_ENVMAP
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
#endif`,rA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uA=`PhysicalMaterial material;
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
#endif`,hA=`struct PhysicalMaterial {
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
}`,fA=`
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
#endif`,dA=`#if defined( RE_IndirectDiffuse )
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
#endif`,pA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_A=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SA=`#if defined( USE_POINTS_UV )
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
#endif`,bA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CA=`#ifdef USE_MORPHTARGETS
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
#endif`,RA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,OA=`#ifdef USE_NORMALMAP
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
#endif`,PA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QA=`float getShadowMask() {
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
}`,jA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$A=`#ifdef USE_SKINNING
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
#endif`,tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ew=`#ifdef USE_SKINNING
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
#endif`,nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dw=`uniform sampler2D t2D;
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
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`#include <common>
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
}`,yw=`#if DEPTH_PACKING == 3200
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
}`,xw=`#define DISTANCE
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
}`,Mw=`#define DISTANCE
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
}`,Sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ew=`uniform float scale;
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
}`,Tw=`uniform vec3 diffuse;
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
}`,Aw=`#include <common>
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
}`,ww=`uniform vec3 diffuse;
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
}`,Cw=`#define LAMBERT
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
}`,Rw=`#define LAMBERT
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
}`,Dw=`#define MATCAP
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
}`,Uw=`#define MATCAP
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
}`,Lw=`#define NORMAL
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
}`,Nw=`#define NORMAL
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
}`,Iw=`#define PHONG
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
}`,Ow=`#define PHONG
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
}`,Pw=`#define STANDARD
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
}`,Bw=`#define STANDARD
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
}`,zw=`#define TOON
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
}`,Fw=`#define TOON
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
}`,Hw=`uniform float size;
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Gw=`#include <common>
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
}`,kw=`uniform vec3 color;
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
}`,Xw=`uniform float rotation;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:dT,alphahash_pars_fragment:pT,alphamap_fragment:mT,alphamap_pars_fragment:gT,alphatest_fragment:vT,alphatest_pars_fragment:_T,aomap_fragment:yT,aomap_pars_fragment:xT,batching_pars_vertex:MT,batching_vertex:ST,begin_vertex:bT,beginnormal_vertex:ET,bsdfs:TT,iridescence_fragment:AT,bumpmap_pars_fragment:wT,clipping_planes_fragment:CT,clipping_planes_pars_fragment:RT,clipping_planes_pars_vertex:DT,clipping_planes_vertex:UT,color_fragment:LT,color_pars_fragment:NT,color_pars_vertex:IT,color_vertex:OT,common:PT,cube_uv_reflection_fragment:BT,defaultnormal_vertex:zT,displacementmap_pars_vertex:FT,displacementmap_vertex:HT,emissivemap_fragment:VT,emissivemap_pars_fragment:GT,colorspace_fragment:kT,colorspace_pars_fragment:XT,envmap_fragment:WT,envmap_common_pars_fragment:qT,envmap_pars_fragment:YT,envmap_pars_vertex:ZT,envmap_physical_pars_fragment:aA,envmap_vertex:KT,fog_vertex:JT,fog_pars_vertex:QT,fog_fragment:jT,fog_pars_fragment:$T,gradientmap_pars_fragment:tA,lightmap_pars_fragment:eA,lights_lambert_fragment:nA,lights_lambert_pars_fragment:iA,lights_pars_begin:sA,lights_toon_fragment:rA,lights_toon_pars_fragment:oA,lights_phong_fragment:lA,lights_phong_pars_fragment:cA,lights_physical_fragment:uA,lights_physical_pars_fragment:hA,lights_fragment_begin:fA,lights_fragment_maps:dA,lights_fragment_end:pA,logdepthbuf_fragment:mA,logdepthbuf_pars_fragment:gA,logdepthbuf_pars_vertex:vA,logdepthbuf_vertex:_A,map_fragment:yA,map_pars_fragment:xA,map_particle_fragment:MA,map_particle_pars_fragment:SA,metalnessmap_fragment:bA,metalnessmap_pars_fragment:EA,morphinstance_vertex:TA,morphcolor_vertex:AA,morphnormal_vertex:wA,morphtarget_pars_vertex:CA,morphtarget_vertex:RA,normal_fragment_begin:DA,normal_fragment_maps:UA,normal_pars_fragment:LA,normal_pars_vertex:NA,normal_vertex:IA,normalmap_pars_fragment:OA,clearcoat_normal_fragment_begin:PA,clearcoat_normal_fragment_maps:BA,clearcoat_pars_fragment:zA,iridescence_pars_fragment:FA,opaque_fragment:HA,packing:VA,premultiplied_alpha_fragment:GA,project_vertex:kA,dithering_fragment:XA,dithering_pars_fragment:WA,roughnessmap_fragment:qA,roughnessmap_pars_fragment:YA,shadowmap_pars_fragment:ZA,shadowmap_pars_vertex:KA,shadowmap_vertex:JA,shadowmask_pars_fragment:QA,skinbase_vertex:jA,skinning_pars_vertex:$A,skinning_vertex:tw,skinnormal_vertex:ew,specularmap_fragment:nw,specularmap_pars_fragment:iw,tonemapping_fragment:sw,tonemapping_pars_fragment:aw,transmission_fragment:rw,transmission_pars_fragment:ow,uv_pars_fragment:lw,uv_pars_vertex:cw,uv_vertex:uw,worldpos_vertex:hw,background_vert:fw,background_frag:dw,backgroundCube_vert:pw,backgroundCube_frag:mw,cube_vert:gw,cube_frag:vw,depth_vert:_w,depth_frag:yw,distanceRGBA_vert:xw,distanceRGBA_frag:Mw,equirect_vert:Sw,equirect_frag:bw,linedashed_vert:Ew,linedashed_frag:Tw,meshbasic_vert:Aw,meshbasic_frag:ww,meshlambert_vert:Cw,meshlambert_frag:Rw,meshmatcap_vert:Dw,meshmatcap_frag:Uw,meshnormal_vert:Lw,meshnormal_frag:Nw,meshphong_vert:Iw,meshphong_frag:Ow,meshphysical_vert:Pw,meshphysical_frag:Bw,meshtoon_vert:zw,meshtoon_frag:Fw,points_vert:Hw,points_frag:Vw,shadow_vert:Gw,shadow_frag:kw,sprite_vert:Xw,sprite_frag:Ww},xt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},zi={basic:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:xn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:xn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:xn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:xn([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:xn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:xn([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:xn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:xn([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:xn([xt.common,xt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:xn([xt.lights,xt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};zi.physical={uniforms:xn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Tf={r:0,b:0,g:0},Ga=new Si,qw=new Xe;function Yw(e,t,n,i,s,a,r){let o=new jt(0),l=a===!0?0:1,c,h,d=null,f=0,p=null;function v(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?n:t).get(y)),y}function E(M){let y=!1,x=v(M);x===null?u(o,l):x&&x.isColor&&(u(x,1),y=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(M,y){let x=v(y);x&&(x.isCubeTexture||x.mapping===oc)?(h===void 0&&(h=new yn(new uo(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Va(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ga.copy(y.backgroundRotation),Ga.x*=-1,Ga.y*=-1,Ga.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ga.y*=-1,Ga.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(Ga)),h.material.toneMapped=le.getTransfer(x.colorSpace)!==_e,(d!==x||f!==x.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new yn(new ec(2,2),new Zn({name:"BackgroundMaterial",uniforms:Va(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=le.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,y){M.getRGB(Tf,vg(e)),i.buffers.color.setClear(Tf.r,Tf.g,Tf.b,y,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:E,addToRenderList:g,dispose:_}}function Zw(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(S,L,O,V,k){let K=!1,J=d(V,O,L);a!==J&&(a=J,c(a.object)),K=p(S,V,O,k),K&&v(S,V,O,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,y(S,L,O,V),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function d(S,L,O){let V=O.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let K=k[L.id];K===void 0&&(K={},k[L.id]=K);let J=K[V];return J===void 0&&(J=f(l()),K[V]=J),J}function f(S){let L=[],O=[],V=[];for(let k=0;k<n;k++)L[k]=0,O[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:V,object:S,attributes:{},index:null}}function p(S,L,O,V){let k=a.attributes,K=L.attributes,J=0,at=O.getAttributes();for(let X in at)if(at[X].location>=0){let Mt=k[X],dt=K[X];if(dt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor)),Mt===void 0||Mt.attribute!==dt||dt&&Mt.data!==dt.data)return!0;J++}return a.attributesNum!==J||a.index!==V}function v(S,L,O,V){let k={},K=L.attributes,J=0,at=O.getAttributes();for(let X in at)if(at[X].location>=0){let Mt=K[X];Mt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));let dt={};dt.attribute=Mt,Mt&&Mt.data&&(dt.data=Mt.data),k[X]=dt,J++}a.attributes=k,a.attributesNum=J,a.index=V}function E(){let S=a.newAttributes;for(let L=0,O=S.length;L<O;L++)S[L]=0}function g(S){u(S,0)}function u(S,L){let O=a.newAttributes,V=a.enabledAttributes,k=a.attributeDivisors;O[S]=1,V[S]===0&&(e.enableVertexAttribArray(S),V[S]=1),k[S]!==L&&(e.vertexAttribDivisor(S,L),k[S]=L)}function _(){let S=a.newAttributes,L=a.enabledAttributes;for(let O=0,V=L.length;O<V;O++)L[O]!==S[O]&&(e.disableVertexAttribArray(O),L[O]=0)}function M(S,L,O,V,k,K,J){J===!0?e.vertexAttribIPointer(S,L,O,k,K):e.vertexAttribPointer(S,L,O,V,k,K)}function y(S,L,O,V){E();let k=V.attributes,K=O.getAttributes(),J=L.defaultAttributeValues;for(let at in K){let X=K[at];if(X.location>=0){let gt=k[at];if(gt===void 0&&(at==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),at==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),gt!==void 0){let Mt=gt.normalized,dt=gt.itemSize,Yt=t.get(gt);if(Yt===void 0)continue;let Vt=Yt.buffer,Se=Yt.type,oe=Yt.bytesPerElement,$=Se===e.INT||Se===e.UNSIGNED_INT||gt.gpuType===Xh;if(gt.isInterleavedBufferAttribute){let rt=gt.data,_t=rt.stride,Bt=gt.offset;if(rt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<X.locationSize;Ot++)u(X.location+Ot,rt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)g(X.location+Ot);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let Ot=0;Ot<X.locationSize;Ot++)M(X.location+Ot,dt/X.locationSize,Se,Mt,_t*oe,(Bt+dt/X.locationSize*Ot)*oe,$)}else{if(gt.isInstancedBufferAttribute){for(let rt=0;rt<X.locationSize;rt++)u(X.location+rt,gt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let rt=0;rt<X.locationSize;rt++)g(X.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let rt=0;rt<X.locationSize;rt++)M(X.location+rt,dt/X.locationSize,Se,Mt,dt*oe,dt/X.locationSize*rt*oe,$)}}else if(J!==void 0){let Mt=J[at];if(Mt!==void 0)switch(Mt.length){case 2:e.vertexAttrib2fv(X.location,Mt);break;case 3:e.vertexAttrib3fv(X.location,Mt);break;case 4:e.vertexAttrib4fv(X.location,Mt);break;default:e.vertexAttrib1fv(X.location,Mt)}}}}_()}function x(){U();for(let S in i){let L=i[S];for(let O in L){let V=L[O];for(let k in V)h(V[k].object),delete V[k];delete L[O]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let O in L){let V=L[O];for(let k in V)h(V[k].object),delete V[k];delete L[O]}delete i[S.id]}function C(S){for(let L in i){let O=i[L];if(O[S.id]===void 0)continue;let V=O[S.id];for(let k in V)h(V[k].object),delete V[k];delete O[S.id]}}function U(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:x,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:E,enableAttribute:g,disableUnusedAttributes:_}}function Kw(e,t,n){let i;function s(c){i=c}function a(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function r(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let v=0;v<d;v++)p+=h[v];n.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)r(c[v],h[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let E=0;E<d;E++)v+=h[E]*f[E];n.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Jw(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==hi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==bi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Bi&&!U)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=v>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:x,maxSamples:T}}function Qw(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Oi,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){n=h(d,f,0)},this.setState=function(d,f,p){let v=d.clippingPlanes,E=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!s||v===null||v.length===0||a&&!g)a?h(null):c();else{let _=a?0:i,M=_*4,y=u.clippingState||null;l.value=y,y=h(v,f,M,p);for(let x=0;x!==M;++x)y[x]=n[x];u.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,v){let E=d!==null?d.length:0,g=null;if(E!==0){if(g=l.value,v!==!0||g===null){let u=p+E*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let M=0,y=p;M!==E;++M,y+=4)r.copy(d[M]).applyMatrix4(_,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}function jw(e){let t=new WeakMap;function n(r,o){return o===Vh?r.mapping=Fa:o===Gh&&(r.mapping=Ha),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Vh||o===Gh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new xh(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var xo=4,PM=[.125,.215,.35,.446,.526,.582],Wa=20,Mg=new za,BM=new jt,Sg=null,bg=0,Eg=0,Tg=!1,Xa=(1+Math.sqrt(5))/2,yo=1/Xa,zM=[new W(-Xa,yo,0),new W(Xa,yo,0),new W(-yo,0,Xa),new W(yo,0,Xa),new W(0,Xa,-yo),new W(0,Xa,yo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],$w=new W,Cf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=$w}=a;Sg=this._renderer.getRenderTarget(),bg=this._renderer.getActiveCubeFace(),Eg=this._renderer.getActiveMipmapLevel(),Tg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=VM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=HM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sg,bg,Eg),this._renderer.xr.enabled=Tg,t.scissorTest=!1,Af(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Fa||t.mapping===Ha?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sg=this._renderer.getRenderTarget(),bg=this._renderer.getActiveCubeFace(),Eg=this._renderer.getActiveMipmapLevel(),Tg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:mo,format:hi,colorSpace:Oa,depthBuffer:!1},s=FM(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=FM(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t2(a)),this._blurMaterial=e2(a,t,n)}return s}_compileMaterial(t){let n=new yn(this._lodPlanes[0],t);this._renderer.compile(n,Mg)}_sceneToCubeUV(t,n,i,s,a){let l=new vn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(BM),d.toneMapping=ps,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let E=new Zl({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new yn(new uo,E),u=!1,_=t.background;_?_.isColor&&(E.color.copy(_),t.background=null,u=!0):(E.color.copy(BM),u=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[M],a.y,a.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[M]));let x=this._cubeSize;Af(s,y*x,M>2?x:0,x,x),d.setRenderTarget(s),u&&d.render(g,l),d.render(t,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Fa||t.mapping===Ha;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=VM()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=HM());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new yn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Af(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Mg)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=zM[(s-a-1)%zM.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new yn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Wa-1),E=a/v,g=isFinite(a)?1+Math.floor(h*E):Wa;g>Wa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wa}`);let u=[],_=0;for(let C=0;C<Wa;++C){let U=C/E,A=Math.exp(-U*U/2);u.push(A),C===0?_+=A:C<g&&(_+=2*A)}for(let C=0;C<u.length;C++)u[C]=u[C]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-i;let y=this._sizeLods[s],x=3*y*(s>M-xo?s-M+xo:0),T=4*(this._cubeSize-y);Af(n,x,T,3*y,2*y),l.setRenderTarget(n),l.render(d,Mg)}};function t2(e){let t=[],n=[],i=[],s=e,a=e-xo+1+PM.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-xo?l=PM[r-e+xo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,v=6,E=3,g=2,u=1,_=new Float32Array(E*v*p),M=new Float32Array(g*v*p),y=new Float32Array(u*v*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,U=T>2?0:-1,A=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];_.set(A,E*v*T),M.set(f,g*v*T);let S=[T,T,T,T,T,T];y.set(S,u*v*T)}let x=new ci;x.setAttribute("position",new _n(_,E)),x.setAttribute("uv",new _n(M,g)),x.setAttribute("faceIndex",new _n(y,u)),t.push(x),s>xo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function FM(e,t,n){let i=new Pi(e,t,n);return i.texture.mapping=oc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Af(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function e2(e,t,n){let i=new Float32Array(Wa),s=new W(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Wa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Og(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function HM(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Og(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function VM(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Og(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Og(){return`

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
	`}function n2(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Vh||l===Gh,h=l===Fa||l===Ha;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Cf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Cf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function i2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function s2(e,t,n,i){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(t.remove(p),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,v=d.attributes.position,E=0;if(p!==null){let _=p.array;E=p.version;for(let M=0,y=_.length;M<y;M+=3){let x=_[M+0],T=_[M+1],C=_[M+2];f.push(x,T,T,C,C,x)}}else if(v!==void 0){let _=v.array;E=v.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let x=M+0,T=M+1,C=M+2;f.push(x,T,T,C,C,x)}}else return;let g=new(gg(f)?Jl:Kl)(f,1);g.version=E;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function a2(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){e.drawElements(i,p,a,f*r),n.update(p,i,1)}function c(f,p,v){v!==0&&(e.drawElementsInstanced(i,p,a,f*r,v),n.update(p,i,v))}function h(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,v);let g=0;for(let u=0;u<v;u++)g+=p[u];n.update(g,i,1)}function d(f,p,v,E){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],E[u]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,a,f,0,E,0,v);let u=0;for(let _=0;_<v;_++)u+=p[_]*E[_];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function r2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function o2(e,t,n){let i=new WeakMap,s=new ze;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;p===!0&&(M=1),v===!0&&(M=2),E===!0&&(M=3);let y=o.attributes.position.count*M,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*x*4*d),C=new ql(T,y,x,d);C.type=Bi,C.needsUpdate=!0;let U=M*4;for(let S=0;S<d;S++){let L=g[S],O=u[S],V=_[S],k=y*x*4*S;for(let K=0;K<L.count;K++){let J=K*U;p===!0&&(s.fromBufferAttribute(L,K),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),v===!0&&(s.fromBufferAttribute(O,K),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),E===!0&&(s.fromBufferAttribute(V,K),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new re(y,x)},i.set(o,f),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let E=0;E<c.length;E++)p+=c[E];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function l2(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var rS=new Yn,GM=new $l(1,1),oS=new ql,lS=new vh,cS=new jl,kM=[],XM=[],WM=new Float32Array(16),qM=new Float32Array(9),YM=new Float32Array(4);function bo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=kM[s];if(a===void 0&&(a=new Float32Array(s),kM[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function $e(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function tn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Rf(e,t){let n=XM[t];n===void 0&&(n=new Int32Array(t),XM[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function c2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2fv(this.addr,t),tn(n,t)}}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($e(n,t))return;e.uniform3fv(this.addr,t),tn(n,t)}}function f2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4fv(this.addr,t),tn(n,t)}}function d2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;YM.set(i),e.uniformMatrix2fv(this.addr,!1,YM),tn(n,i)}}function p2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;qM.set(i),e.uniformMatrix3fv(this.addr,!1,qM),tn(n,i)}}function m2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if($e(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tn(n,t)}else{if($e(n,i))return;WM.set(i),e.uniformMatrix4fv(this.addr,!1,WM),tn(n,i)}}function g2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2iv(this.addr,t),tn(n,t)}}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3iv(this.addr,t),tn(n,t)}}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4iv(this.addr,t),tn(n,t)}}function x2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function M2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($e(n,t))return;e.uniform2uiv(this.addr,t),tn(n,t)}}function S2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($e(n,t))return;e.uniform3uiv(this.addr,t),tn(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($e(n,t))return;e.uniform4uiv(this.addr,t),tn(n,t)}}function E2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(GM.compareFunction=hg,a=GM):a=rS,n.setTexture2D(t||a,s)}function T2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||lS,s)}function A2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||cS,s)}function w2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||oS,s)}function C2(e){switch(e){case 5126:return c2;case 35664:return u2;case 35665:return h2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return v2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return x2;case 36294:return M2;case 36295:return S2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return E2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return w2}}function R2(e,t){e.uniform1fv(this.addr,t)}function D2(e,t){let n=bo(t,this.size,2);e.uniform2fv(this.addr,n)}function U2(e,t){let n=bo(t,this.size,3);e.uniform3fv(this.addr,n)}function L2(e,t){let n=bo(t,this.size,4);e.uniform4fv(this.addr,n)}function N2(e,t){let n=bo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function I2(e,t){let n=bo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function O2(e,t){let n=bo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function P2(e,t){e.uniform1iv(this.addr,t)}function B2(e,t){e.uniform2iv(this.addr,t)}function z2(e,t){e.uniform3iv(this.addr,t)}function F2(e,t){e.uniform4iv(this.addr,t)}function H2(e,t){e.uniform1uiv(this.addr,t)}function V2(e,t){e.uniform2uiv(this.addr,t)}function G2(e,t){e.uniform3uiv(this.addr,t)}function k2(e,t){e.uniform4uiv(this.addr,t)}function X2(e,t,n){let i=this.cache,s=t.length,a=Rf(n,s);$e(i,a)||(e.uniform1iv(this.addr,a),tn(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||rS,a[r])}function W2(e,t,n){let i=this.cache,s=t.length,a=Rf(n,s);$e(i,a)||(e.uniform1iv(this.addr,a),tn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||lS,a[r])}function q2(e,t,n){let i=this.cache,s=t.length,a=Rf(n,s);$e(i,a)||(e.uniform1iv(this.addr,a),tn(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||cS,a[r])}function Y2(e,t,n){let i=this.cache,s=t.length,a=Rf(n,s);$e(i,a)||(e.uniform1iv(this.addr,a),tn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||oS,a[r])}function Z2(e){switch(e){case 5126:return R2;case 35664:return D2;case 35665:return U2;case 35666:return L2;case 35674:return N2;case 35675:return I2;case 35676:return O2;case 5124:case 35670:return P2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return F2;case 5125:return H2;case 36294:return V2;case 36295:return G2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}var wg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=C2(n.type)}},Cg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Z2(n.type)}},Rg=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Ag=/(\w+)(\])?(\[|\.)?/g;function ZM(e,t){e.seq.push(t),e.map[t.id]=t}function K2(e,t,n){let i=e.name,s=i.length;for(Ag.lastIndex=0;;){let a=Ag.exec(i),r=Ag.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){ZM(n,c===void 0?new wg(o,e,t):new Cg(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new Rg(o),ZM(n,d)),n=d}}}var Mo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);K2(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function KM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var J2=37297,Q2=0;function j2(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var JM=new qt;function $2(e){le._getMatrix(JM,le.workingColorSpace,e);let t=`mat3( ${JM.elements.map(n=>n.toFixed(4))} )`;switch(le.getTransfer(e)){case kl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function QM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+j2(e.getShaderSource(t),o)}else return a}function tC(e,t){let n=$2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function eC(e,t){let n;switch(t){case dM:n="Linear";break;case pM:n="Reinhard";break;case mM:n="Cineon";break;case gM:n="ACESFilmic";break;case _M:n="AgX";break;case yM:n="Neutral";break;case vM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wf=new W;function nC(){le.getLuminanceCoefficients(wf);let e=wf.x.toFixed(4),t=wf.y.toFixed(4),n=wf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function sC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function aC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function dc(e){return e!==""}function jM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $M(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dg(e){return e.replace(rC,lC)}var oC=new Map;function lC(e,t){let n=Kt[t];if(n===void 0){let i=oC.get(t);if(i!==void 0)n=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Dg(n)}var cC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tS(e){return e.replace(cC,uC)}function uC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function eS(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function hC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Qm?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===qx?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function fC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Fa:case Ha:t="ENVMAP_TYPE_CUBE";break;case oc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ha:t="ENVMAP_MODE_REFRACTION";break}return t}function pC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Hh:t="ENVMAP_BLENDING_MULTIPLY";break;case hM:t="ENVMAP_BLENDING_MIX";break;case fM:t="ENVMAP_BLENDING_ADD";break}return t}function mC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function gC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=hC(n),c=fC(n),h=dC(n),d=pC(n),f=mC(n),p=iC(n),v=sC(a),E=s.createProgram(),g,u,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(dc).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(dc).join(`
`),u.length>0&&(u+=`
`)):(g=[eS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),u=[eS(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ps?"#define TONE_MAPPING":"",n.toneMapping!==ps?Kt.tonemapping_pars_fragment:"",n.toneMapping!==ps?eC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,tC("linearToOutputTexel",n.outputColorSpace),nC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),r=Dg(r),r=jM(r,n),r=$M(r,n),o=Dg(o),o=jM(o,n),o=$M(o,n),r=tS(r),o=tS(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",n.glslVersion===dg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===dg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=_+g+r,y=_+u+o,x=KM(s,s.VERTEX_SHADER,M),T=KM(s,s.FRAGMENT_SHADER,y);s.attachShader(E,x),s.attachShader(E,T),n.index0AttributeName!==void 0?s.bindAttribLocation(E,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function C(L){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(E)||"",V=s.getShaderInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",K=O.trim(),J=V.trim(),at=k.trim(),X=!0,gt=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,E,x,T);else{let Mt=QM(s,x,"vertex"),dt=QM(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+Mt+`
`+dt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(J===""||at==="")&&(gt=!1);gt&&(L.diagnostics={runnable:X,programLog:K,vertexShader:{log:J,prefix:g},fragmentShader:{log:at,prefix:u}})}s.deleteShader(x),s.deleteShader(T),U=new Mo(s,E),A=aC(s,E)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(E,J2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Q2++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=x,this.fragmentShader=T,this}var vC=0,Ug=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Lg(t),n.set(t,i)),i}},Lg=class{constructor(t){this.id=vC++,this.code=t,this.usedTimes=0}};function _C(e,t,n,i,s,a,r){let o=new Yl,l=new Ug,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,S,L,O,V){let k=O.fog,K=V.geometry,J=A.isMeshStandardMaterial?O.environment:null,at=(A.isMeshStandardMaterial?n:t).get(A.envMap||J),X=at&&at.mapping===oc?at.image.height:null,gt=v[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=Mt!==void 0?Mt.length:0,Yt=0;K.morphAttributes.position!==void 0&&(Yt=1),K.morphAttributes.normal!==void 0&&(Yt=2),K.morphAttributes.color!==void 0&&(Yt=3);let Vt,Se,oe,$;if(gt){let ie=zi[gt];Vt=ie.vertexShader,Se=ie.fragmentShader}else Vt=A.vertexShader,Se=A.fragmentShader,l.update(A),oe=l.getVertexShaderID(A),$=l.getFragmentShaderID(A);let rt=e.getRenderTarget(),_t=e.state.buffers.depth.getReversed(),Bt=V.isInstancedMesh===!0,Ot=V.isBatchedMesh===!0,$t=!!A.map,Ke=!!A.matcap,N=!!at,we=!!A.aoMap,Gt=!!A.lightMap,Pt=!!A.bumpMap,Tt=!!A.normalMap,be=!!A.displacementMap,wt=!!A.emissiveMap,kt=!!A.metalnessMap,Re=!!A.roughnessMap,De=A.anisotropy>0,R=A.clearcoat>0,b=A.dispersion>0,G=A.iridescence>0,j=A.sheen>0,ot=A.transmission>0,Q=De&&!!A.anisotropyMap,It=R&&!!A.clearcoatMap,mt=R&&!!A.clearcoatNormalMap,Rt=R&&!!A.clearcoatRoughnessMap,Lt=G&&!!A.iridescenceMap,ht=G&&!!A.iridescenceThicknessMap,St=j&&!!A.sheenColorMap,zt=j&&!!A.sheenRoughnessMap,Ut=!!A.specularMap,yt=!!A.specularColorMap,Wt=!!A.specularIntensityMap,P=ot&&!!A.transmissionMap,ct=ot&&!!A.thicknessMap,pt=!!A.gradientMap,Et=!!A.alphaMap,lt=A.alphaTest>0,et=!!A.alphaHash,At=!!A.extensions,Ft=ps;A.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ft=e.toneMapping);let pe={shaderID:gt,shaderType:A.type,shaderName:A.name,vertexShader:Vt,fragmentShader:Se,defines:A.defines,customVertexShaderID:oe,customFragmentShaderID:$,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&V._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&V.instanceColor!==null,instancingMorph:Bt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?e.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Oa,alphaToCoverage:!!A.alphaToCoverage,map:$t,matcap:Ke,envMap:N,envMapMode:N&&at.mapping,envMapCubeUVHeight:X,aoMap:we,lightMap:Gt,bumpMap:Pt,normalMap:Tt,displacementMap:f&&be,emissiveMap:wt,normalMapObjectSpace:Tt&&A.normalMapType===bM,normalMapTangentSpace:Tt&&A.normalMapType===ug,metalnessMap:kt,roughnessMap:Re,anisotropy:De,anisotropyMap:Q,clearcoat:R,clearcoatMap:It,clearcoatNormalMap:mt,clearcoatRoughnessMap:Rt,dispersion:b,iridescence:G,iridescenceMap:Lt,iridescenceThicknessMap:ht,sheen:j,sheenColorMap:St,sheenRoughnessMap:zt,specularMap:Ut,specularColorMap:yt,specularIntensityMap:Wt,transmission:ot,transmissionMap:P,thicknessMap:ct,gradientMap:pt,opaque:A.transparent===!1&&A.blending===Na&&A.alphaToCoverage===!1,alphaMap:Et,alphaTest:lt,alphaHash:et,combine:A.combine,mapUv:$t&&E(A.map.channel),aoMapUv:we&&E(A.aoMap.channel),lightMapUv:Gt&&E(A.lightMap.channel),bumpMapUv:Pt&&E(A.bumpMap.channel),normalMapUv:Tt&&E(A.normalMap.channel),displacementMapUv:be&&E(A.displacementMap.channel),emissiveMapUv:wt&&E(A.emissiveMap.channel),metalnessMapUv:kt&&E(A.metalnessMap.channel),roughnessMapUv:Re&&E(A.roughnessMap.channel),anisotropyMapUv:Q&&E(A.anisotropyMap.channel),clearcoatMapUv:It&&E(A.clearcoatMap.channel),clearcoatNormalMapUv:mt&&E(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&E(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&E(A.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&E(A.iridescenceThicknessMap.channel),sheenColorMapUv:St&&E(A.sheenColorMap.channel),sheenRoughnessMapUv:zt&&E(A.sheenRoughnessMap.channel),specularMapUv:Ut&&E(A.specularMap.channel),specularColorMapUv:yt&&E(A.specularColorMap.channel),specularIntensityMapUv:Wt&&E(A.specularIntensityMap.channel),transmissionMapUv:P&&E(A.transmissionMap.channel),thicknessMapUv:ct&&E(A.thicknessMap.channel),alphaMapUv:Et&&E(A.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Tt||De),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&($t||Et),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Yt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ft,decodeVideoTexture:$t&&A.map.isVideoTexture===!0&&le.getTransfer(A.map.colorSpace)===_e,decodeVideoTextureEmissive:wt&&A.emissiveMap.isVideoTexture===!0&&le.getTransfer(A.emissiveMap.colorSpace)===_e,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Nn,flipSided:A.side===wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:At&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&A.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function u(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)S.push(L),S.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(_(S,A),M(S,A),S.push(e.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function _(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function y(A){let S=v[A.type],L;if(S){let O=zi[S];L=IM.clone(O.uniforms)}else L=A.uniforms;return L}function x(A,S){let L;for(let O=0,V=h.length;O<V;O++){let k=h[O];if(k.cacheKey===S){L=k,++L.usedTimes;break}}return L===void 0&&(L=new gC(e,S,A,a),h.push(L)),L}function T(A){if(--A.usedTimes===0){let S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function C(A){l.remove(A)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:x,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:U}}function yC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function xC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function nS(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function iS(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,f,p,v,E,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:v,renderOrder:d.renderOrder,z:E,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=E,u.group=g),t++,u}function o(d,f,p,v,E,g){let u=r(d,f,p,v,E,g);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,f,p,v,E,g){let u=r(d,f,p,v,E,g);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,f){n.length>1&&n.sort(d||xC),i.length>1&&i.sort(f||nS),s.length>1&&s.sort(f||nS)}function h(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function MC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new iS,e.set(i,[r])):s>=a.length?(r=new iS,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function SC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new W,color:new jt};break;case"SpotLight":n={position:new W,direction:new W,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new W,halfWidth:new W,halfHeight:new W};break}return e[t.id]=n,n}}}function bC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var EC=0;function TC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function AC(e){let t=new SC,n=bC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,a=new Xe,r=new Xe;function o(c){let h=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,v=0,E=0,g=0,u=0,_=0,M=0,y=0,x=0,T=0,C=0;c.sort(TC);for(let A=0,S=c.length;A<S;A++){let L=c[A],O=L.color,V=L.intensity,k=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*V,d+=O.g*V,f+=O.b*V;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],V);C++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let at=L.shadow,X=n.get(L);X.shadowIntensity=at.intensity,X.shadowBias=at.bias,X.shadowNormalBias=at.normalBias,X.shadowRadius=at.radius,X.shadowMapSize=at.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=L.shadow.matrix,_++}i.directional[p]=J,p++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(O).multiplyScalar(V),J.distance=k,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[E]=J;let at=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,at.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[E]=at.matrix,L.castShadow){let X=n.get(L);X.shadowIntensity=at.intensity,X.shadowBias=at.bias,X.shadowNormalBias=at.normalBias,X.shadowRadius=at.radius,X.shadowMapSize=at.mapSize,i.spotShadow[E]=X,i.spotShadowMap[E]=K,y++}E++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(O).multiplyScalar(V),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=J,g++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let at=L.shadow,X=n.get(L);X.shadowIntensity=at.intensity,X.shadowBias=at.bias,X.shadowNormalBias=at.normalBias,X.shadowRadius=at.radius,X.shadowMapSize=at.mapSize,X.shadowCameraNear=at.camera.near,X.shadowCameraFar=at.camera.far,i.pointShadow[v]=X,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=L.shadow.matrix,M++}i.point[v]=J,v++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(V),J.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[u]=J,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==p||U.pointLength!==v||U.spotLength!==E||U.rectAreaLength!==g||U.hemiLength!==u||U.numDirectionalShadows!==_||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==x||U.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=E,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,U.directionalLength=p,U.pointLength=v,U.spotLength=E,U.rectAreaLength=g,U.hemiLength=u,U.numDirectionalShadows=_,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=x,U.numLightProbes=C,i.version=EC++)}function l(c,h){let d=0,f=0,p=0,v=0,E=0,g=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let M=c[u];if(M.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),r.identity(),a.copy(M.matrixWorld),a.premultiply(g),r.extractRotation(a),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let y=i.hemi[E];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),E++}}}return{setup:o,setupView:l,state:i}}function sS(e){let t=new AC(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function a(h){n.push(h)}function r(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function wC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new sS(e),t.set(s,[o])):a>=r.length?(o=new sS(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var CC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RC=`uniform sampler2D shadow_pass;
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
}`;function DC(e,t,n){let i=new fo,s=new re,a=new re,r=new ze,o=new Mh({depthPacking:SM}),l=new Sh,c={},h=n.maxTextureSize,d={[us]:wn,[wn]:us,[Nn]:Nn},f=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:CC,fragmentShader:RC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new ci;v.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new yn(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qm;let u=this.type;this.render=function(T,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let A=e.getRenderTarget(),S=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(ds),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=u!==ui&&this.type===ui,k=u===ui&&this.type!==ui;for(let K=0,J=T.length;K<J;K++){let at=T[K],X=at.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let gt=X.getFrameExtents();if(s.multiply(gt),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/gt.x),s.x=a.x*gt.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/gt.y),s.y=a.y*gt.y,X.mapSize.y=a.y)),X.map===null||V===!0||k===!0){let dt=this.type!==ui?{minFilter:li,magFilter:li}:{};X.map!==null&&X.map.dispose(),X.map=new Pi(s.x,s.y,dt),X.map.texture.name=at.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let Mt=X.getViewportCount();for(let dt=0;dt<Mt;dt++){let Yt=X.getViewport(dt);r.set(a.x*Yt.x,a.y*Yt.y,a.x*Yt.z,a.y*Yt.w),O.viewport(r),X.updateMatrices(at,dt),i=X.getFrustum(),y(C,U,X.camera,at,this.type)}X.isPointLightShadow!==!0&&this.type===ui&&_(X,U),X.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(A,S,L)};function _(T,C){let U=t.update(E);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,U,f,E,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,U,p,E,null)}function M(T,C,U,A){let S=null,L=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=U.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=S.uuid,V=C.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let K=k[V];K===void 0&&(K=S.clone(),k[V]=K,C.addEventListener("dispose",x)),S=K}if(S.visible=C.visible,S.wireframe=C.wireframe,A===ui?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=e.properties.get(S);O.light=U}return S}function y(T,C,U,A,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let V=t.update(T),k=T.material;if(Array.isArray(k)){let K=V.groups;for(let J=0,at=K.length;J<at;J++){let X=K[J],gt=k[X.materialIndex];if(gt&&gt.visible){let Mt=M(T,gt,A,S);T.onBeforeShadow(e,T,C,U,V,Mt,X),e.renderBufferDirect(U,null,V,Mt,T,X),T.onAfterShadow(e,T,C,U,V,Mt,X)}}}else if(k.visible){let K=M(T,k,A,S);T.onBeforeShadow(e,T,C,U,V,K,null),e.renderBufferDirect(U,null,V,K,T,null),T.onAfterShadow(e,T,C,U,V,K,null)}}let O=T.children;for(let V=0,k=O.length;V<k;V++)y(O[V],C,U,A,S)}function x(T){T.target.removeEventListener("dispose",x);for(let U in c){let A=c[U],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var UC={[Nh]:Ih,[Oh]:zh,[Ph]:Fh,[Ia]:Bh,[Ih]:Nh,[zh]:Oh,[Fh]:Ph,[Bh]:Ia};function LC(e,t){function n(){let P=!1,ct=new ze,pt=null,Et=new ze(0,0,0,0);return{setMask:function(lt){pt!==lt&&!P&&(e.colorMask(lt,lt,lt,lt),pt=lt)},setLocked:function(lt){P=lt},setClear:function(lt,et,At,Ft,pe){pe===!0&&(lt*=Ft,et*=Ft,At*=Ft),ct.set(lt,et,At,Ft),Et.equals(ct)===!1&&(e.clearColor(lt,et,At,Ft),Et.copy(ct))},reset:function(){P=!1,pt=null,Et.set(-1,0,0,0)}}}function i(){let P=!1,ct=!1,pt=null,Et=null,lt=null;return{setReversed:function(et){if(ct!==et){let At=t.get("EXT_clip_control");et?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ct=et;let Ft=lt;lt=null,this.setClear(Ft)}},getReversed:function(){return ct},setTest:function(et){et?rt(e.DEPTH_TEST):_t(e.DEPTH_TEST)},setMask:function(et){pt!==et&&!P&&(e.depthMask(et),pt=et)},setFunc:function(et){if(ct&&(et=UC[et]),Et!==et){switch(et){case Nh:e.depthFunc(e.NEVER);break;case Ih:e.depthFunc(e.ALWAYS);break;case Oh:e.depthFunc(e.LESS);break;case Ia:e.depthFunc(e.LEQUAL);break;case Ph:e.depthFunc(e.EQUAL);break;case Bh:e.depthFunc(e.GEQUAL);break;case zh:e.depthFunc(e.GREATER);break;case Fh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Et=et}},setLocked:function(et){P=et},setClear:function(et){lt!==et&&(ct&&(et=1-et),e.clearDepth(et),lt=et)},reset:function(){P=!1,pt=null,Et=null,lt=null,ct=!1}}}function s(){let P=!1,ct=null,pt=null,Et=null,lt=null,et=null,At=null,Ft=null,pe=null;return{setTest:function(ie){P||(ie?rt(e.STENCIL_TEST):_t(e.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!P&&(e.stencilMask(ie),ct=ie)},setFunc:function(ie,di,Ee){(pt!==ie||Et!==di||lt!==Ee)&&(e.stencilFunc(ie,di,Ee),pt=ie,Et=di,lt=Ee)},setOp:function(ie,di,Ee){(et!==ie||At!==di||Ft!==Ee)&&(e.stencilOp(ie,di,Ee),et=ie,At=di,Ft=Ee)},setLocked:function(ie){P=ie},setClear:function(ie){pe!==ie&&(e.clearStencil(ie),pe=ie)},reset:function(){P=!1,ct=null,pt=null,Et=null,lt=null,et=null,At=null,Ft=null,pe=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],v=null,E=!1,g=null,u=null,_=null,M=null,y=null,x=null,T=null,C=new jt(0,0,0),U=0,A=!1,S=null,L=null,O=null,V=null,k=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,at=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=at>=1):X.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=at>=2);let gt=null,Mt={},dt=e.getParameter(e.SCISSOR_BOX),Yt=e.getParameter(e.VIEWPORT),Vt=new ze().fromArray(dt),Se=new ze().fromArray(Yt);function oe(P,ct,pt,Et){let lt=new Uint8Array(4),et=e.createTexture();e.bindTexture(P,et),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let At=0;At<pt;At++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(ct,0,e.RGBA,1,1,Et,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D(ct+At,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return et}let $={};$[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),r.setFunc(Ia),Pt(!1),Tt(Jm),rt(e.CULL_FACE),we(ds);function rt(P){h[P]!==!0&&(e.enable(P),h[P]=!0)}function _t(P){h[P]!==!1&&(e.disable(P),h[P]=!1)}function Bt(P,ct){return d[P]!==ct?(e.bindFramebuffer(P,ct),d[P]=ct,P===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=ct),P===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=ct),!0):!1}function Ot(P,ct){let pt=p,Et=!1;if(P){pt=f.get(ct),pt===void 0&&(pt=[],f.set(ct,pt));let lt=P.textures;if(pt.length!==lt.length||pt[0]!==e.COLOR_ATTACHMENT0){for(let et=0,At=lt.length;et<At;et++)pt[et]=e.COLOR_ATTACHMENT0+et;pt.length=lt.length,Et=!0}}else pt[0]!==e.BACK&&(pt[0]=e.BACK,Et=!0);Et&&e.drawBuffers(pt)}function $t(P){return v!==P?(e.useProgram(P),v=P,!0):!1}let Ke={[$s]:e.FUNC_ADD,[Zx]:e.FUNC_SUBTRACT,[Kx]:e.FUNC_REVERSE_SUBTRACT};Ke[Jx]=e.MIN,Ke[Qx]=e.MAX;let N={[jx]:e.ZERO,[$x]:e.ONE,[tM]:e.SRC_COLOR,[uh]:e.SRC_ALPHA,[rM]:e.SRC_ALPHA_SATURATE,[sM]:e.DST_COLOR,[nM]:e.DST_ALPHA,[eM]:e.ONE_MINUS_SRC_COLOR,[hh]:e.ONE_MINUS_SRC_ALPHA,[aM]:e.ONE_MINUS_DST_COLOR,[iM]:e.ONE_MINUS_DST_ALPHA,[oM]:e.CONSTANT_COLOR,[lM]:e.ONE_MINUS_CONSTANT_COLOR,[cM]:e.CONSTANT_ALPHA,[uM]:e.ONE_MINUS_CONSTANT_ALPHA};function we(P,ct,pt,Et,lt,et,At,Ft,pe,ie){if(P===ds){E===!0&&(_t(e.BLEND),E=!1);return}if(E===!1&&(rt(e.BLEND),E=!0),P!==Yx){if(P!==g||ie!==A){if((u!==$s||y!==$s)&&(e.blendEquation(e.FUNC_ADD),u=$s,y=$s),ie)switch(P){case Na:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jm:e.blendFunc(e.ONE,e.ONE);break;case $m:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case tg:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Na:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jm:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $m:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}_=null,M=null,x=null,T=null,C.set(0,0,0),U=0,g=P,A=ie}return}lt=lt||ct,et=et||pt,At=At||Et,(ct!==u||lt!==y)&&(e.blendEquationSeparate(Ke[ct],Ke[lt]),u=ct,y=lt),(pt!==_||Et!==M||et!==x||At!==T)&&(e.blendFuncSeparate(N[pt],N[Et],N[et],N[At]),_=pt,M=Et,x=et,T=At),(Ft.equals(C)===!1||pe!==U)&&(e.blendColor(Ft.r,Ft.g,Ft.b,pe),C.copy(Ft),U=pe),g=P,A=!1}function Gt(P,ct){P.side===Nn?_t(e.CULL_FACE):rt(e.CULL_FACE);let pt=P.side===wn;ct&&(pt=!pt),Pt(pt),P.blending===Na&&P.transparent===!1?we(ds):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let Et=P.stencilWrite;o.setTest(Et),Et&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),wt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):_t(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(P){S!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),S=P)}function Tt(P){P!==Xx?(rt(e.CULL_FACE),P!==L&&(P===Jm?e.cullFace(e.BACK):P===Wx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):_t(e.CULL_FACE),L=P}function be(P){P!==O&&(J&&e.lineWidth(P),O=P)}function wt(P,ct,pt){P?(rt(e.POLYGON_OFFSET_FILL),(V!==ct||k!==pt)&&(e.polygonOffset(ct,pt),V=ct,k=pt)):_t(e.POLYGON_OFFSET_FILL)}function kt(P){P?rt(e.SCISSOR_TEST):_t(e.SCISSOR_TEST)}function Re(P){P===void 0&&(P=e.TEXTURE0+K-1),gt!==P&&(e.activeTexture(P),gt=P)}function De(P,ct,pt){pt===void 0&&(gt===null?pt=e.TEXTURE0+K-1:pt=gt);let Et=Mt[pt];Et===void 0&&(Et={type:void 0,texture:void 0},Mt[pt]=Et),(Et.type!==P||Et.texture!==ct)&&(gt!==pt&&(e.activeTexture(pt),gt=pt),e.bindTexture(P,ct||$[P]),Et.type=P,Et.texture=ct)}function R(){let P=Mt[gt];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function b(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(P){Vt.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),Vt.copy(P))}function zt(P){Se.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),Se.copy(P))}function Ut(P,ct){let pt=c.get(ct);pt===void 0&&(pt=new WeakMap,c.set(ct,pt));let Et=pt.get(P);Et===void 0&&(Et=e.getUniformBlockIndex(ct,P.name),pt.set(P,Et))}function yt(P,ct){let Et=c.get(ct).get(P);l.get(ct)!==Et&&(e.uniformBlockBinding(ct,Et,P.__bindingPointIndex),l.set(ct,Et))}function Wt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},gt=null,Mt={},d={},f=new WeakMap,p=[],v=null,E=!1,g=null,u=null,_=null,M=null,y=null,x=null,T=null,C=new jt(0,0,0),U=0,A=!1,S=null,L=null,O=null,V=null,k=null,Vt.set(0,0,e.canvas.width,e.canvas.height),Se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:rt,disable:_t,bindFramebuffer:Bt,drawBuffers:Ot,useProgram:$t,setBlending:we,setMaterial:Gt,setFlipSided:Pt,setCullFace:Tt,setLineWidth:be,setPolygonOffset:wt,setScissorTest:kt,activeTexture:Re,bindTexture:De,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Lt,texImage3D:ht,updateUBOMapping:Ut,uniformBlockBinding:yt,texStorage2D:mt,texStorage3D:Rt,texSubImage2D:j,texSubImage3D:ot,compressedTexSubImage2D:Q,compressedTexSubImage3D:It,scissor:St,viewport:zt,reset:Wt}}function NC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return p?new OffscreenCanvas(R,b):Wl("canvas")}function E(R,b,G){let j=1,ot=De(R);if((ot.width>G||ot.height>G)&&(j=G/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(j*ot.width),It=Math.floor(j*ot.height);d===void 0&&(d=v(Q,It));let mt=b?v(Q,It):d;return mt.width=Q,mt.height=It,mt.getContext("2d").drawImage(R,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+It+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function g(R){return R.generateMipmaps}function u(R){e.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(R,b,G,j,ot=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=b;if(b===e.RED&&(G===e.FLOAT&&(Q=e.R32F),G===e.HALF_FLOAT&&(Q=e.R16F),G===e.UNSIGNED_BYTE&&(Q=e.R8)),b===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(Q=e.R8UI),G===e.UNSIGNED_SHORT&&(Q=e.R16UI),G===e.UNSIGNED_INT&&(Q=e.R32UI),G===e.BYTE&&(Q=e.R8I),G===e.SHORT&&(Q=e.R16I),G===e.INT&&(Q=e.R32I)),b===e.RG&&(G===e.FLOAT&&(Q=e.RG32F),G===e.HALF_FLOAT&&(Q=e.RG16F),G===e.UNSIGNED_BYTE&&(Q=e.RG8)),b===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(Q=e.RG8UI),G===e.UNSIGNED_SHORT&&(Q=e.RG16UI),G===e.UNSIGNED_INT&&(Q=e.RG32UI),G===e.BYTE&&(Q=e.RG8I),G===e.SHORT&&(Q=e.RG16I),G===e.INT&&(Q=e.RG32I)),b===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),G===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),G===e.UNSIGNED_INT&&(Q=e.RGB32UI),G===e.BYTE&&(Q=e.RGB8I),G===e.SHORT&&(Q=e.RGB16I),G===e.INT&&(Q=e.RGB32I)),b===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),G===e.UNSIGNED_INT&&(Q=e.RGBA32UI),G===e.BYTE&&(Q=e.RGBA8I),G===e.SHORT&&(Q=e.RGBA16I),G===e.INT&&(Q=e.RGBA32I)),b===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),b===e.RGBA){let It=ot?kl:le.getTransfer(j);G===e.FLOAT&&(Q=e.RGBA32F),G===e.HALF_FLOAT&&(Q=e.RGBA16F),G===e.UNSIGNED_BYTE&&(Q=It===_e?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(R,b){let G;return R?b===null||b===aa||b===go?G=e.DEPTH24_STENCIL8:b===Bi?G=e.DEPTH32F_STENCIL8:b===po&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===aa||b===go?G=e.DEPTH_COMPONENT24:b===Bi?G=e.DEPTH_COMPONENT32F:b===po&&(G=e.DEPTH_COMPONENT16),G}function x(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==li&&R.minFilter!==Mi?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function T(R){let b=R.target;b.removeEventListener("dispose",T),U(b),b.isVideoTexture&&h.delete(b)}function C(R){let b=R.target;b.removeEventListener("dispose",C),S(b)}function U(R){let b=i.get(R);if(b.__webglInit===void 0)return;let G=R.source,j=f.get(G);if(j){let ot=j[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(R),Object.keys(j).length===0&&f.delete(G)}i.remove(R)}function A(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let G=R.source,j=f.get(G);delete j[b.__cacheKey],r.memory.textures--}function S(R){let b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ot=0;ot<b.__webglFramebuffer[j].length;ot++)e.deleteFramebuffer(b.__webglFramebuffer[j][ot]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=R.textures;for(let j=0,ot=G.length;j<ot;j++){let Q=i.get(G[j]);Q.__webglTexture&&(e.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(G[j])}i.remove(R)}let L=0;function O(){L=0}function V(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function k(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function K(R,b){let G=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,R,b);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+b)}function J(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,b);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+b)}function at(R,b){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$(G,R,b);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+b)}function X(R,b){let G=i.get(R);if(R.version>0&&G.__version!==R.version){rt(G,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+b)}let gt={[fh]:e.REPEAT,[js]:e.CLAMP_TO_EDGE,[dh]:e.MIRRORED_REPEAT},Mt={[li]:e.NEAREST,[xM]:e.NEAREST_MIPMAP_NEAREST,[lc]:e.NEAREST_MIPMAP_LINEAR,[Mi]:e.LINEAR,[kh]:e.LINEAR_MIPMAP_NEAREST,[sa]:e.LINEAR_MIPMAP_LINEAR},dt={[EM]:e.NEVER,[DM]:e.ALWAYS,[TM]:e.LESS,[hg]:e.LEQUAL,[AM]:e.EQUAL,[RM]:e.GEQUAL,[wM]:e.GREATER,[CM]:e.NOTEQUAL};function Yt(R,b){if(b.type===Bi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Mi||b.magFilter===kh||b.magFilter===lc||b.magFilter===sa||b.minFilter===Mi||b.minFilter===kh||b.minFilter===lc||b.minFilter===sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,gt[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,gt[b.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,gt[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Mt[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Mt[b.minFilter]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===li||b.minFilter!==lc&&b.minFilter!==sa||b.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Vt(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",T));let j=b.source,ot=f.get(j);ot===void 0&&(ot={},f.set(j,ot));let Q=k(b);if(Q!==R.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ot[Q].usedTimes++;let It=ot[R.__cacheKey];It!==void 0&&(ot[R.__cacheKey].usedTimes--,It.usedTimes===0&&A(b)),R.__cacheKey=Q,R.__webglTexture=ot[Q].texture}return G}function Se(R,b,G){return Math.floor(Math.floor(R/G)/b)}function oe(R,b,G,j){let Q=R.updateRanges;if(Q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,G,j,b.data);else{Q.sort((ht,St)=>ht.start-St.start);let It=0;for(let ht=1;ht<Q.length;ht++){let St=Q[It],zt=Q[ht],Ut=St.start+St.count,yt=Se(zt.start,b.width,4),Wt=Se(St.start,b.width,4);zt.start<=Ut+1&&yt===Wt&&Se(zt.start+zt.count-1,b.width,4)===yt?St.count=Math.max(St.count,zt.start+zt.count-St.start):(++It,Q[It]=zt)}Q.length=It+1;let mt=e.getParameter(e.UNPACK_ROW_LENGTH),Rt=e.getParameter(e.UNPACK_SKIP_PIXELS),Lt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let ht=0,St=Q.length;ht<St;ht++){let zt=Q[ht],Ut=Math.floor(zt.start/4),yt=Math.ceil(zt.count/4),Wt=Ut%b.width,P=Math.floor(Ut/b.width),ct=yt,pt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,Wt,P,ct,pt,G,j,b.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,mt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Lt)}}function $(R,b,G){let j=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=e.TEXTURE_3D);let ot=Vt(R,b),Q=b.source;n.bindTexture(j,R.__webglTexture,e.TEXTURE0+G);let It=i.get(Q);if(Q.version!==It.__version||ot===!0){n.activeTexture(e.TEXTURE0+G);let mt=le.getPrimaries(le.workingColorSpace),Rt=b.colorSpace===ms?null:le.getPrimaries(b.colorSpace),Lt=b.colorSpace===ms||mt===Rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ht=E(b.image,!1,s.maxTextureSize);ht=Re(b,ht);let St=a.convert(b.format,b.colorSpace),zt=a.convert(b.type),Ut=M(b.internalFormat,St,zt,b.colorSpace,b.isVideoTexture);Yt(j,b);let yt,Wt=b.mipmaps,P=b.isVideoTexture!==!0,ct=It.__version===void 0||ot===!0,pt=Q.dataReady,Et=x(b,ht);if(b.isDepthTexture)Ut=y(b.format===vo,b.type),ct&&(P?n.texStorage2D(e.TEXTURE_2D,1,Ut,ht.width,ht.height):n.texImage2D(e.TEXTURE_2D,0,Ut,ht.width,ht.height,0,St,zt,null));else if(b.isDataTexture)if(Wt.length>0){P&&ct&&n.texStorage2D(e.TEXTURE_2D,Et,Ut,Wt[0].width,Wt[0].height);for(let lt=0,et=Wt.length;lt<et;lt++)yt=Wt[lt],P?pt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,yt.width,yt.height,St,zt,yt.data):n.texImage2D(e.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,St,zt,yt.data);b.generateMipmaps=!1}else P?(ct&&n.texStorage2D(e.TEXTURE_2D,Et,Ut,ht.width,ht.height),pt&&oe(b,ht,St,zt)):n.texImage2D(e.TEXTURE_2D,0,Ut,ht.width,ht.height,0,St,zt,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){P&&ct&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Et,Ut,Wt[0].width,Wt[0].height,ht.depth);for(let lt=0,et=Wt.length;lt<et;lt++)if(yt=Wt[lt],b.format!==hi)if(St!==null)if(P){if(pt)if(b.layerUpdates.size>0){let At=xg(yt.width,yt.height,b.format,b.type);for(let Ft of b.layerUpdates){let pe=yt.data.subarray(Ft*At/yt.data.BYTES_PER_ELEMENT,(Ft+1)*At/yt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,Ft,yt.width,yt.height,1,St,pe)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,ht.depth,St,yt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lt,Ut,yt.width,yt.height,ht.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?pt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,yt.width,yt.height,ht.depth,St,zt,yt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,lt,Ut,yt.width,yt.height,ht.depth,0,St,zt,yt.data)}else{P&&ct&&n.texStorage2D(e.TEXTURE_2D,Et,Ut,Wt[0].width,Wt[0].height);for(let lt=0,et=Wt.length;lt<et;lt++)yt=Wt[lt],b.format!==hi?St!==null?P?pt&&n.compressedTexSubImage2D(e.TEXTURE_2D,lt,0,0,yt.width,yt.height,St,yt.data):n.compressedTexImage2D(e.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?pt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,yt.width,yt.height,St,zt,yt.data):n.texImage2D(e.TEXTURE_2D,lt,Ut,yt.width,yt.height,0,St,zt,yt.data)}else if(b.isDataArrayTexture)if(P){if(ct&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Et,Ut,ht.width,ht.height,ht.depth),pt)if(b.layerUpdates.size>0){let lt=xg(ht.width,ht.height,b.format,b.type);for(let et of b.layerUpdates){let At=ht.data.subarray(et*lt/ht.data.BYTES_PER_ELEMENT,(et+1)*lt/ht.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,St,zt,At)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,zt,ht.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ut,ht.width,ht.height,ht.depth,0,St,zt,ht.data);else if(b.isData3DTexture)P?(ct&&n.texStorage3D(e.TEXTURE_3D,Et,Ut,ht.width,ht.height,ht.depth),pt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,zt,ht.data)):n.texImage3D(e.TEXTURE_3D,0,Ut,ht.width,ht.height,ht.depth,0,St,zt,ht.data);else if(b.isFramebufferTexture){if(ct)if(P)n.texStorage2D(e.TEXTURE_2D,Et,Ut,ht.width,ht.height);else{let lt=ht.width,et=ht.height;for(let At=0;At<Et;At++)n.texImage2D(e.TEXTURE_2D,At,Ut,lt,et,0,St,zt,null),lt>>=1,et>>=1}}else if(Wt.length>0){if(P&&ct){let lt=De(Wt[0]);n.texStorage2D(e.TEXTURE_2D,Et,Ut,lt.width,lt.height)}for(let lt=0,et=Wt.length;lt<et;lt++)yt=Wt[lt],P?pt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,St,zt,yt):n.texImage2D(e.TEXTURE_2D,lt,Ut,St,zt,yt);b.generateMipmaps=!1}else if(P){if(ct){let lt=De(ht);n.texStorage2D(e.TEXTURE_2D,Et,Ut,lt.width,lt.height)}pt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,St,zt,ht)}else n.texImage2D(e.TEXTURE_2D,0,Ut,St,zt,ht);g(b)&&u(j),It.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function rt(R,b,G){if(b.image.length!==6)return;let j=Vt(R,b),ot=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+G);let Q=i.get(ot);if(ot.version!==Q.__version||j===!0){n.activeTexture(e.TEXTURE0+G);let It=le.getPrimaries(le.workingColorSpace),mt=b.colorSpace===ms?null:le.getPrimaries(b.colorSpace),Rt=b.colorSpace===ms||It===mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Lt=b.isCompressedTexture||b.image[0].isCompressedTexture,ht=b.image[0]&&b.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!Lt&&!ht?St[et]=E(b.image[et],!0,s.maxCubemapSize):St[et]=ht?b.image[et].image:b.image[et],St[et]=Re(b,St[et]);let zt=St[0],Ut=a.convert(b.format,b.colorSpace),yt=a.convert(b.type),Wt=M(b.internalFormat,Ut,yt,b.colorSpace),P=b.isVideoTexture!==!0,ct=Q.__version===void 0||j===!0,pt=ot.dataReady,Et=x(b,zt);Yt(e.TEXTURE_CUBE_MAP,b);let lt;if(Lt){P&&ct&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Et,Wt,zt.width,zt.height);for(let et=0;et<6;et++){lt=St[et].mipmaps;for(let At=0;At<lt.length;At++){let Ft=lt[At];b.format!==hi?Ut!==null?P?pt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,Ft.width,Ft.height,Ut,Ft.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,Wt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,Ft.width,Ft.height,Ut,yt,Ft.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,Wt,Ft.width,Ft.height,0,Ut,yt,Ft.data)}}}else{if(lt=b.mipmaps,P&&ct){lt.length>0&&Et++;let et=De(St[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Et,Wt,et.width,et.height)}for(let et=0;et<6;et++)if(ht){P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,Ut,yt,St[et].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,St[et].width,St[et].height,0,Ut,yt,St[et].data);for(let At=0;At<lt.length;At++){let pe=lt[At].image[et].image;P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,pe.width,pe.height,Ut,yt,pe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,Wt,pe.width,pe.height,0,Ut,yt,pe.data)}}else{P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,yt,St[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,Ut,yt,St[et]);for(let At=0;At<lt.length;At++){let Ft=lt[At];P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Ut,yt,Ft.image[et]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,Wt,Ut,yt,Ft.image[et])}}}g(b)&&u(e.TEXTURE_CUBE_MAP),Q.__version=ot.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,G,j,ot,Q){let It=a.convert(G.format,G.colorSpace),mt=a.convert(G.type),Rt=M(G.internalFormat,It,mt,G.colorSpace),Lt=i.get(b),ht=i.get(G);if(ht.__renderTarget=b,!Lt.__hasExternalTextures){let St=Math.max(1,b.width>>Q),zt=Math.max(1,b.height>>Q);ot===e.TEXTURE_3D||ot===e.TEXTURE_2D_ARRAY?n.texImage3D(ot,Q,Rt,St,zt,b.depth,0,It,mt,null):n.texImage2D(ot,Q,Rt,St,zt,0,It,mt,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),wt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,ot,ht.__webglTexture,0,be(b)):(ot===e.TEXTURE_2D||ot>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,ot,ht.__webglTexture,Q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(R,b,G){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let j=b.depthTexture,ot=j&&j.isDepthTexture?j.type:null,Q=y(b.stencilBuffer,ot),It=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,mt=be(b);wt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,mt,Q,b.width,b.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,mt,Q,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Q,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,It,e.RENDERBUFFER,R)}else{let j=b.textures;for(let ot=0;ot<j.length;ot++){let Q=j[ot],It=a.convert(Q.format,Q.colorSpace),mt=a.convert(Q.type),Rt=M(Q.internalFormat,It,mt,Q.colorSpace),Lt=be(b);G&&wt(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,Rt,b.width,b.height):wt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Lt,Rt,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Rt,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ot(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(b.depthTexture);j.__renderTarget=b,(!j.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);let ot=j.__webglTexture,Q=be(b);if(b.depthTexture.format===ao)wt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ot,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ot,0);else if(b.depthTexture.format===vo)wt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ot,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function $t(R){let b=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=j}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let j=R.texture.mipmaps;j&&j.length>0?Ot(b.__webglFramebuffer[0],R):Ot(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=e.createRenderbuffer(),Bt(b.__webglDepthbuffer[j],R,!1);else{let ot=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,Q)}}else{let j=R.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Bt(b.__webglDepthbuffer,R,!1);else{let ot=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,Q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ke(R,b,G){let j=i.get(R);b!==void 0&&_t(j.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&$t(R)}function N(R){let b=R.texture,G=i.get(R),j=i.get(b);R.addEventListener("dispose",C);let ot=R.textures,Q=R.isWebGLCubeRenderTarget===!0,It=ot.length>1;if(It||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=b.version,r.memory.textures++),Q){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)G.__webglFramebuffer[mt][Rt]=e.createFramebuffer()}else G.__webglFramebuffer[mt]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[mt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(It)for(let mt=0,Rt=ot.length;mt<Rt;mt++){let Lt=i.get(ot[mt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&wt(R)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<ot.length;mt++){let Rt=ot[mt];G.__webglColorRenderbuffer[mt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let Lt=a.convert(Rt.format,Rt.colorSpace),ht=a.convert(Rt.type),St=M(Rt.internalFormat,Lt,ht,Rt.colorSpace,R.isXRRenderTarget===!0),zt=be(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,zt,St,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(G.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Yt(e.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)_t(G.__webglFramebuffer[mt][Rt],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Rt);else _t(G.__webglFramebuffer[mt],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(b)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(It){for(let mt=0,Rt=ot.length;mt<Rt;mt++){let Lt=ot[mt],ht=i.get(Lt),St=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(St,ht.__webglTexture),Yt(St,Lt),_t(G.__webglFramebuffer,R,Lt,e.COLOR_ATTACHMENT0+mt,St,0),g(Lt)&&u(St)}n.unbindTexture()}else{let mt=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(mt,j.__webglTexture),Yt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let Rt=0;Rt<b.mipmaps.length;Rt++)_t(G.__webglFramebuffer[Rt],R,b,e.COLOR_ATTACHMENT0,mt,Rt);else _t(G.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,mt,0);g(b)&&u(mt),n.unbindTexture()}R.depthBuffer&&$t(R)}function we(R){let b=R.textures;for(let G=0,j=b.length;G<j;G++){let ot=b[G];if(g(ot)){let Q=_(R),It=i.get(ot).__webglTexture;n.bindTexture(Q,It),u(Q),n.unbindTexture()}}}let Gt=[],Pt=[];function Tt(R){if(R.samples>0){if(wt(R)===!1){let b=R.textures,G=R.width,j=R.height,ot=e.COLOR_BUFFER_BIT,Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,It=i.get(R),mt=b.length>1;if(mt)for(let Lt=0;Lt<b.length;Lt++)n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Rt=R.texture.mipmaps;Rt&&Rt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<b.length;Lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=e.STENCIL_BUFFER_BIT)),mt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let ht=i.get(b[Lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ht,0)}e.blitFramebuffer(0,0,G,j,0,0,G,j,ot,e.NEAREST),l===!0&&(Gt.length=0,Pt.length=0,Gt.push(e.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push(Q),Pt.push(Q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),mt)for(let Lt=0;Lt<b.length;Lt++){n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let ht=i.get(b[Lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,ht,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function be(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function kt(R){let b=r.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Re(R,b){let G=R.colorSpace,j=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Oa&&G!==ms&&(le.getTransfer(G)===_e?(j!==hi||ot!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function De(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=at,this.setTextureCube=X,this.rebindTextures=Ke,this.setupRenderTarget=N,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=wt}function IC(e,t){function n(i,s=ms){let a,r=le.getTransfer(s);if(i===bi)return e.UNSIGNED_BYTE;if(i===Wh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sg)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ag)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ng)return e.BYTE;if(i===ig)return e.SHORT;if(i===po)return e.UNSIGNED_SHORT;if(i===Xh)return e.INT;if(i===aa)return e.UNSIGNED_INT;if(i===Bi)return e.FLOAT;if(i===mo)return e.HALF_FLOAT;if(i===rg)return e.ALPHA;if(i===og)return e.RGB;if(i===hi)return e.RGBA;if(i===ao)return e.DEPTH_COMPONENT;if(i===vo)return e.DEPTH_STENCIL;if(i===lg)return e.RED;if(i===Yh)return e.RED_INTEGER;if(i===cg)return e.RG;if(i===Zh)return e.RG_INTEGER;if(i===Kh)return e.RGBA_INTEGER;if(i===cc||i===uc||i===hc||i===fc)if(r===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===Qh||i===jh||i===$h)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Jh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tf||i===ef||i===nf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===tf||i===ef)return r===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===nf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===sf||i===af||i===rf||i===of||i===lf||i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===sf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===af)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===of)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ff)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===df)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vf)return r===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_f||i===yf||i===xf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===_f)return r===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mf||i===Sf||i===bf||i===Ef)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Mf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Sf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ef)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var OC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PC=`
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

}`,Ng=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new tc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Zn({vertexShader:OC,fragmentShader:PC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yn(new ec(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ig=class extends hs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,v=null,E=typeof XRWebGLBinding<"u",g=new Ng,u={},_=n.getContextAttributes(),M=null,y=null,x=[],T=[],C=new re,U=null,A=new vn;A.viewport=new ze;let S=new vn;S.viewport=new ze;let L=[A,S],O=new Lh,V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=x[$];return rt===void 0&&(rt=new ho,x[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=x[$];return rt===void 0&&(rt=new ho,x[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=x[$];return rt===void 0&&(rt=new ho,x[$]=rt),rt.getHandSpace()};function K($){let rt=T.indexOf($.inputSource);if(rt===-1)return;let _t=x[rt];_t!==void 0&&(_t.update($.inputSource,$.frame,c||r),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",at);for(let $=0;$<x.length;$++){let rt=T[$];rt!==null&&(T[$]=null,x[$].disconnect(rt))}V=null,k=null,g.reset();for(let $ in u)delete u[$];t.setRenderTarget(M),p=null,f=null,d=null,s=null,y=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&E&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await n.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Bt=null,Ot=null;_.depth&&(Ot=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_t=_.stencil?vo:ao,Bt=_.stencil?go:aa);let $t={colorFormat:n.RGBA8,depthFormat:Ot,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer($t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Pi(f.textureWidth,f.textureHeight,{format:hi,type:bi,depthTexture:new $l(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,_t),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Pi(p.framebufferWidth,p.framebufferHeight,{format:hi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at($){for(let rt=0;rt<$.removed.length;rt++){let _t=$.removed[rt],Bt=T.indexOf(_t);Bt>=0&&(T[Bt]=null,x[Bt].disconnect(_t))}for(let rt=0;rt<$.added.length;rt++){let _t=$.added[rt],Bt=T.indexOf(_t);if(Bt===-1){for(let $t=0;$t<x.length;$t++)if($t>=T.length){T.push(_t),Bt=$t;break}else if(T[$t]===null){T[$t]=_t,Bt=$t;break}if(Bt===-1)break}let Ot=x[Bt];Ot&&Ot.connect(_t)}}let X=new W,gt=new W;function Mt($,rt,_t){X.setFromMatrixPosition(rt.matrixWorld),gt.setFromMatrixPosition(_t.matrixWorld);let Bt=X.distanceTo(gt),Ot=rt.projectionMatrix.elements,$t=_t.projectionMatrix.elements,Ke=Ot[14]/(Ot[10]-1),N=Ot[14]/(Ot[10]+1),we=(Ot[9]+1)/Ot[5],Gt=(Ot[9]-1)/Ot[5],Pt=(Ot[8]-1)/Ot[0],Tt=($t[8]+1)/$t[0],be=Ke*Pt,wt=Ke*Tt,kt=Bt/(-Pt+Tt),Re=kt*-Pt;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Re),$.translateZ(kt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ot[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let De=Ke+kt,R=N+kt,b=be-Re,G=wt+(Bt-Re),j=we*N/R*De,ot=Gt*N/R*De;$.projectionMatrix.makePerspective(b,G,j,ot,De,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function dt($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,_t=$.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),O.near=S.near=A.near=rt,O.far=S.far=A.far=_t,(V!==O.near||k!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,k=O.far),O.layers.mask=$.layers.mask|6,A.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;let Bt=$.parent,Ot=O.cameras;dt(O,Bt);for(let $t=0;$t<Ot.length;$t++)dt(Ot[$t],Bt);Ot.length===2?Mt(O,A,S):O.projectionMatrix.copy(A.projectionMatrix),Yt($,O,Bt)};function Yt($,rt,_t){_t===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ro*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function($){return u[$]};let Vt=null;function Se($,rt){if(h=rt.getViewerPose(c||r),v=rt,h!==null){let _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Bt=!1;_t.length!==O.cameras.length&&(O.cameras.length=0,Bt=!0);for(let N=0;N<_t.length;N++){let we=_t[N],Gt=null;if(p!==null)Gt=p.getViewport(we);else{let Tt=d.getViewSubImage(f,we);Gt=Tt.viewport,N===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let Pt=L[N];Pt===void 0&&(Pt=new vn,Pt.layers.enable(N),Pt.viewport=new ze,L[N]=Pt),Pt.matrix.fromArray(we.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(we.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),N===0&&(O.matrix.copy(Pt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Bt===!0&&O.cameras.push(Pt)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){d=i.getBinding();let N=d.getDepthInformation(_t[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Ot&&Ot.includes("camera-access")&&E){t.state.unbindTexture(),d=i.getBinding();for(let N=0;N<_t.length;N++){let we=_t[N].camera;if(we){let Gt=u[we];Gt||(Gt=new tc,u[we]=Gt);let Pt=d.getCameraImage(we);Gt.sourceTexture=Pt}}}}for(let _t=0;_t<x.length;_t++){let Bt=T[_t],Ot=x[_t];Bt!==null&&Ot!==void 0&&Ot.update(Bt,rt,c||r)}Vt&&Vt($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),v=null}let oe=new aS;oe.setAnimationLoop(Se),this.setAnimationLoop=function($){Vt=$},this.dispose=function(){}}},ka=new Si,BC=new Xe;function zC(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,vg(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,_,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),f(g,u),u.isMeshPhysicalMaterial&&p(g,u,y)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),E(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,_,M):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===wn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===wn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=t.get(u),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,ka.copy(y),ka.x*=-1,ka.y*=-1,ka.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ka.y*=-1,ka.z*=-1),g.envMapRotation.value.setFromMatrix4(BC.makeRotationFromEuler(ka)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,_,M){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=M*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function E(g,u){let _=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function FC(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let y=M.program;i.uniformBlockBinding(_,y)}function c(_,M){let y=s[_.id];y===void 0&&(v(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let x=M.program;i.updateUBOMapping(_,x);let T=t.render.frame;a[_.id]!==T&&(f(_),a[_.id]=T)}function h(_){let M=d();_.__bindingPointIndex=M;let y=e.createBuffer(),x=_.__size,T=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,y),y}function d(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],y=_.uniforms,x=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let T=0,C=y.length;T<C;T++){let U=Array.isArray(y[T])?y[T]:[y[T]];for(let A=0,S=U.length;A<S;A++){let L=U[A];if(p(L,T,A,x)===!0){let O=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],k=0;for(let K=0;K<V.length;K++){let J=V[K],at=E(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,e.bufferSubData(e.UNIFORM_BUFFER,O+k,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,k),k+=at.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(_,M,y,x){let T=_.value,C=M+"_"+y;if(x[C]===void 0)return typeof T=="number"||typeof T=="boolean"?x[C]=T:x[C]=T.clone(),!0;{let U=x[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return x[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function v(_){let M=_.uniforms,y=0,x=16;for(let C=0,U=M.length;C<U;C++){let A=Array.isArray(M[C])?M[C]:[M[C]];for(let S=0,L=A.length;S<L;S++){let O=A[S],V=Array.isArray(O.value)?O.value:[O.value];for(let k=0,K=V.length;k<K;k++){let J=V[k],at=E(J),X=y%x,gt=X%at.boundary,Mt=X+gt;y+=gt,Mt!==0&&x-Mt<at.storage&&(y+=x-Mt),O.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=at.storage}}}let T=y%x;return T>0&&(y+=x-T),_.__size=y,_.__cache={},this}function E(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(let _ in s)e.deleteBuffer(s[_]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var So=class{constructor(t={}){let{canvas:n=UM(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let v=new Uint32Array(4),E=new Int32Array(4),g=null,u=null,_=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,x=!1;this._outputColorSpace=Tn;let T=0,C=0,U=null,A=-1,S=null,L=new ze,O=new ze,V=null,k=new jt(0),K=0,J=n.width,at=n.height,X=1,gt=null,Mt=null,dt=new ze(0,0,J,at),Yt=new ze(0,0,J,at),Vt=!1,Se=new fo,oe=!1,$=!1,rt=new Xe,_t=new W,Bt=new ze,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function Ke(){return U===null?X:1}let N=i;function we(w,B){return n.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",pt,!1),n.addEventListener("webglcontextrestored",Et,!1),n.addEventListener("webglcontextcreationerror",lt,!1),N===null){let B="webgl2";if(N=we(B,w),N===null)throw we(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Pt,Tt,be,wt,kt,Re,De,R,b,G,j,ot,Q,It,mt,Rt,Lt,ht,St,zt,Ut,yt,Wt;function P(){Gt=new i2(N),Gt.init(),Ut=new IC(N,Gt),Pt=new Jw(N,Gt,t,Ut),Tt=new LC(N,Gt),Pt.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),be=new r2(N),wt=new yC,kt=new NC(N,Gt,Tt,wt,Pt,Ut,be),Re=new jw(y),De=new n2(y),R=new fT(N),yt=new Zw(N,R),b=new s2(N,R,be,yt),G=new l2(N,b,R,be),ht=new o2(N,Pt,kt),mt=new Qw(wt),j=new _C(y,Re,De,Gt,Pt,yt,mt),ot=new zC(y,wt),Q=new MC,It=new wC(Gt),Lt=new Yw(y,Re,De,Tt,G,p,l),Rt=new DC(y,G,Pt),Wt=new FC(N,be,Pt,Tt),St=new Kw(N,Gt,be),zt=new a2(N,Gt,be),be.programs=j.programs,y.capabilities=Pt,y.extensions=Gt,y.properties=wt,y.renderLists=Q,y.shadowMap=Rt,y.state=Tt,y.info=be}P();let ct=new Ig(y,N);this.xr=ct,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(J,at,!1))},this.getSize=function(w){return w.set(J,at)},this.setSize=function(w,B,q=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,at=B,n.width=Math.floor(w*X),n.height=Math.floor(B*X),q===!0&&(n.style.width=w+"px",n.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(J*X,at*X).floor()},this.setDrawingBufferSize=function(w,B,q){J=w,at=B,X=q,n.width=Math.floor(w*q),n.height=Math.floor(B*q),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,B,q,Y){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,B,q,Y),Tt.viewport(L.copy(dt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Yt)},this.setScissor=function(w,B,q,Y){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,B,q,Y),Tt.scissor(O.copy(Yt).multiplyScalar(X).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(w){Tt.setScissorTest(Vt=w)},this.setOpaqueSort=function(w){gt=w},this.setTransparentSort=function(w){Mt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,q=!0){let Y=0;if(w){let z=!1;if(U!==null){let m=U.texture.format;z=m===Kh||m===Zh||m===Yh}if(z){let m=U.texture.type,D=m===bi||m===aa||m===po||m===go||m===Wh||m===qh,I=Lt.getClearColor(),F=Lt.getClearAlpha(),H=I.r,Z=I.g,tt=I.b;D?(v[0]=H,v[1]=Z,v[2]=tt,v[3]=F,N.clearBufferuiv(N.COLOR,0,v)):(E[0]=H,E[1]=Z,E[2]=tt,E[3]=F,N.clearBufferiv(N.COLOR,0,E))}else Y|=N.COLOR_BUFFER_BIT}B&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pt,!1),n.removeEventListener("webglcontextrestored",Et,!1),n.removeEventListener("webglcontextcreationerror",lt,!1),Lt.dispose(),Q.dispose(),It.dispose(),wt.dispose(),Re.dispose(),De.dispose(),G.dispose(),yt.dispose(),Wt.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ee),ct.removeEventListener("sessionend",mc),Fi.stop()};function pt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let w=be.autoReset,B=Rt.enabled,q=Rt.autoUpdate,Y=Rt.needsUpdate,z=Rt.type;P(),be.autoReset=w,Rt.enabled=B,Rt.autoUpdate=q,Rt.needsUpdate=Y,Rt.type=z}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let B=w.target;B.removeEventListener("dispose",et),At(B)}function At(w){Ft(w),wt.remove(w)}function Ft(w){let B=wt.get(w).programs;B!==void 0&&(B.forEach(function(q){j.releaseProgram(q)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,Y,z,m){B===null&&(B=Ot);let D=z.isMesh&&z.matrixWorld.determinant()<0,I=Ja(w,B,q,Y,z);Tt.setMaterial(Y,D);let F=q.index,H=1;if(Y.wireframe===!0){if(F=b.getWireframeAttribute(q),F===void 0)return;H=2}let Z=q.drawRange,tt=q.attributes.position,nt=Z.start*H,ft=(Z.start+Z.count)*H;m!==null&&(nt=Math.max(nt,m.start*H),ft=Math.min(ft,(m.start+m.count)*H)),F!==null?(nt=Math.max(nt,0),ft=Math.min(ft,F.count)):tt!=null&&(nt=Math.max(nt,0),ft=Math.min(ft,tt.count));let Dt=ft-nt;if(Dt<0||Dt===1/0)return;yt.setup(z,Y,I,q,F);let Ct,vt=St;if(F!==null&&(Ct=R.get(F),vt=zt,vt.setIndex(Ct)),z.isMesh)Y.wireframe===!0?(Tt.setLineWidth(Y.wireframeLinewidth*Ke()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(z.isLine){let ut=Y.linewidth;ut===void 0&&(ut=1),Tt.setLineWidth(ut*Ke()),z.isLineSegments?vt.setMode(N.LINES):z.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else z.isPoints?vt.setMode(N.POINTS):z.isSprite&&vt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))vt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ut=z._multiDrawStarts,Nt=z._multiDrawCounts,bt=z._multiDrawCount,Jt=F?R.get(F).bytesPerElement:1,ue=wt.get(Y).currentProgram.getUniforms();for(let he=0;he<bt;he++)ue.setValue(N,"_gl_DrawID",he),vt.render(ut[he]/Jt,Nt[he])}else if(z.isInstancedMesh)vt.renderInstances(nt,Dt,z.count);else if(q.isInstancedBufferGeometry){let ut=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,ut);vt.renderInstances(nt,Dt,Nt)}else vt.render(nt,Dt)};function pe(w,B,q){w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,gs(w,B,q),w.side=us,w.needsUpdate=!0,gs(w,B,q),w.side=Nn):gs(w,B,q)}this.compile=function(w,B,q=null){q===null&&(q=w),u=It.get(q),u.init(B),M.push(u),q.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),w!==q&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();let Y=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let m=z.material;if(m)if(Array.isArray(m))for(let D=0;D<m.length;D++){let I=m[D];pe(I,q,z),Y.add(I)}else pe(m,q,z),Y.add(m)}),u=M.pop(),Y},this.compileAsync=function(w,B,q=null){let Y=this.compile(w,B,q);return new Promise(z=>{function m(){if(Y.forEach(function(D){wt.get(D).currentProgram.isReady()&&Y.delete(D)}),Y.size===0){z(w);return}setTimeout(m,10)}Gt.get("KHR_parallel_shader_compile")!==null?m():setTimeout(m,10)})};let ie=null;function di(w){ie&&ie(w)}function Ee(){Fi.stop()}function mc(){Fi.start()}let Fi=new aS;Fi.setAnimationLoop(di),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){ie=w,ct.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},ct.addEventListener("sessionstart",Ee),ct.addEventListener("sessionend",mc),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,U),u=It.get(w,M.length),u.init(B),M.push(u),rt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Se.setFromProjectionMatrix(rt,xi,B.reversedDepth),$=this.localClippingEnabled,oe=mt.init(this.clippingPlanes,$),g=Q.get(w,_.length),g.init(),_.push(g),ct.enabled===!0&&ct.isPresenting===!0){let m=y.xr.getDepthSensingMesh();m!==null&&ln(m,B,-1/0,y.sortObjects)}ln(w,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(gt,Mt),$t=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,$t&&Lt.addToRenderList(g,w),this.info.render.frame++,oe===!0&&mt.beginShadows();let q=u.state.shadowsArray;Rt.render(q,w,B),oe===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,z=g.transmissive;if(u.setupLights(),B.isArrayCamera){let m=B.cameras;if(z.length>0)for(let D=0,I=m.length;D<I;D++){let F=m[D];Ka(Y,z,w,F)}$t&&Lt.render(w);for(let D=0,I=m.length;D<I;D++){let F=m[D];Hi(g,w,F,F.viewport)}}else z.length>0&&Ka(Y,z,w,B),$t&&Lt.render(w),Hi(g,w,B);U!==null&&C===0&&(kt.updateMultisampleRenderTarget(U),kt.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,B),yt.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(u=M[M.length-1],oe===!0&&mt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ln(w,B,q,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Se.intersectsSprite(w)){Y&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(rt);let D=G.update(w),I=w.material;I.visible&&g.push(w,D,I,q,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Se.intersectsObject(w))){let D=G.update(w),I=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(D.boundingSphere===null&&D.computeBoundingSphere(),Bt.copy(D.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(rt)),Array.isArray(I)){let F=D.groups;for(let H=0,Z=F.length;H<Z;H++){let tt=F[H],nt=I[tt.materialIndex];nt&&nt.visible&&g.push(w,D,nt,q,Bt.z,tt)}}else I.visible&&g.push(w,D,I,q,Bt.z,null)}}let m=w.children;for(let D=0,I=m.length;D<I;D++)ln(m[D],B,q,Y)}function Hi(w,B,q,Y){let z=w.opaque,m=w.transmissive,D=w.transparent;u.setupLightsView(q),oe===!0&&mt.setGlobalState(y.clippingPlanes,q),Y&&Tt.viewport(L.copy(Y)),z.length>0&&ra(z,B,q),m.length>0&&ra(m,B,q),D.length>0&&ra(D,B,q),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ka(w,B,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Y.id]===void 0&&(u.state.transmissionRenderTarget[Y.id]=new Pi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?mo:bi,minFilter:sa,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let m=u.state.transmissionRenderTarget[Y.id],D=Y.viewport||L;m.setSize(D.z*y.transmissionResolutionScale,D.w*y.transmissionResolutionScale);let I=y.getRenderTarget(),F=y.getActiveCubeFace(),H=y.getActiveMipmapLevel();y.setRenderTarget(m),y.getClearColor(k),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),$t&&Lt.render(q);let Z=y.toneMapping;y.toneMapping=ps;let tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),u.setupLightsView(Y),oe===!0&&mt.setGlobalState(y.clippingPlanes,Y),ra(w,q,Y),kt.updateMultisampleRenderTarget(m),kt.updateRenderTargetMipmap(m),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ft=0,Dt=B.length;ft<Dt;ft++){let Ct=B[ft],vt=Ct.object,ut=Ct.geometry,Nt=Ct.material,bt=Ct.group;if(Nt.side===Nn&&vt.layers.test(Y.layers)){let Jt=Nt.side;Nt.side=wn,Nt.needsUpdate=!0,Ei(vt,q,Y,ut,Nt,bt),Nt.side=Jt,Nt.needsUpdate=!0,nt=!0}}nt===!0&&(kt.updateMultisampleRenderTarget(m),kt.updateRenderTargetMipmap(m))}y.setRenderTarget(I,F,H),y.setClearColor(k,K),tt!==void 0&&(Y.viewport=tt),y.toneMapping=Z}function ra(w,B,q){let Y=B.isScene===!0?B.overrideMaterial:null;for(let z=0,m=w.length;z<m;z++){let D=w[z],I=D.object,F=D.geometry,H=D.group,Z=D.material;Z.allowOverride===!0&&Y!==null&&(Z=Y),I.layers.test(q.layers)&&Ei(I,B,q,F,Z,H)}}function Ei(w,B,q,Y,z,m){w.onBeforeRender(y,B,q,Y,z,m),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,B,q,Y,w,m),z.transparent===!0&&z.side===Nn&&z.forceSinglePass===!1?(z.side=wn,z.needsUpdate=!0,y.renderBufferDirect(q,B,Y,z,w,m),z.side=us,z.needsUpdate=!0,y.renderBufferDirect(q,B,Y,z,w,m),z.side=Nn):y.renderBufferDirect(q,B,Y,z,w,m),w.onAfterRender(y,B,q,Y,z,m)}function gs(w,B,q){B.isScene!==!0&&(B=Ot);let Y=wt.get(w),z=u.state.lights,m=u.state.shadowsArray,D=z.state.version,I=j.getParameters(w,z.state,m,B,q),F=j.getProgramCacheKey(I),H=Y.programs;Y.environment=w.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(w.isMeshStandardMaterial?De:Re).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,H===void 0&&(w.addEventListener("dispose",et),H=new Map,Y.programs=H);let Z=H.get(F);if(Z!==void 0){if(Y.currentProgram===Z&&Y.lightsStateVersion===D)return To(w,I),Z}else I.uniforms=j.getUniforms(w),w.onBeforeCompile(I,y),Z=j.acquireProgram(I,F),H.set(F,Z),Y.uniforms=I.uniforms;let tt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(tt.clippingPlanes=mt.uniform),To(w,I),Y.needsLights=Qa(w),Y.lightsStateVersion=D,Y.needsLights&&(tt.ambientLightColor.value=z.state.ambient,tt.lightProbe.value=z.state.probe,tt.directionalLights.value=z.state.directional,tt.directionalLightShadows.value=z.state.directionalShadow,tt.spotLights.value=z.state.spot,tt.spotLightShadows.value=z.state.spotShadow,tt.rectAreaLights.value=z.state.rectArea,tt.ltc_1.value=z.state.rectAreaLTC1,tt.ltc_2.value=z.state.rectAreaLTC2,tt.pointLights.value=z.state.point,tt.pointLightShadows.value=z.state.pointShadow,tt.hemisphereLights.value=z.state.hemi,tt.directionalShadowMap.value=z.state.directionalShadowMap,tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,tt.spotShadowMap.value=z.state.spotShadowMap,tt.spotLightMatrix.value=z.state.spotLightMatrix,tt.spotLightMap.value=z.state.spotLightMap,tt.pointShadowMap.value=z.state.pointShadowMap,tt.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Z,Y.uniformsList=null,Z}function Eo(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Mo.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function To(w,B){let q=wt.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function Ja(w,B,q,Y,z){B.isScene!==!0&&(B=Ot),kt.resetTextureUnits();let m=B.fog,D=Y.isMeshStandardMaterial?B.environment:null,I=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Oa,F=(Y.isMeshStandardMaterial?De:Re).get(Y.envMap||D),H=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Z=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),tt=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,ft=!!q.morphAttributes.color,Dt=ps;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Dt=y.toneMapping);let Ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,vt=Ct!==void 0?Ct.length:0,ut=wt.get(Y),Nt=u.state.lights;if(oe===!0&&($===!0||w!==S)){let ye=w===S&&Y.id===A;mt.setState(Y,w,ye)}let bt=!1;Y.version===ut.__version?(ut.needsLights&&ut.lightsStateVersion!==Nt.state.version||ut.outputColorSpace!==I||z.isBatchedMesh&&ut.batching===!1||!z.isBatchedMesh&&ut.batching===!0||z.isBatchedMesh&&ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ut.instancing===!1||!z.isInstancedMesh&&ut.instancing===!0||z.isSkinnedMesh&&ut.skinning===!1||!z.isSkinnedMesh&&ut.skinning===!0||z.isInstancedMesh&&ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ut.instancingMorph===!1&&z.morphTexture!==null||ut.envMap!==F||Y.fog===!0&&ut.fog!==m||ut.numClippingPlanes!==void 0&&(ut.numClippingPlanes!==mt.numPlanes||ut.numIntersection!==mt.numIntersection)||ut.vertexAlphas!==H||ut.vertexTangents!==Z||ut.morphTargets!==tt||ut.morphNormals!==nt||ut.morphColors!==ft||ut.toneMapping!==Dt||ut.morphTargetsCount!==vt)&&(bt=!0):(bt=!0,ut.__version=Y.version);let Jt=ut.currentProgram;bt===!0&&(Jt=gs(Y,B,z));let ue=!1,he=!1,en=!1,Xt=Jt.getUniforms(),Te=ut.uniforms;if(Tt.useProgram(Jt.program)&&(ue=!0,he=!0,en=!0),Y.id!==A&&(A=Y.id,he=!0),ue||S!==w){Tt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Xt.setValue(N,"projectionMatrix",w.projectionMatrix),Xt.setValue(N,"viewMatrix",w.matrixWorldInverse);let se=Xt.map.cameraPosition;se!==void 0&&se.setValue(N,_t.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&Xt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Xt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,he=!0,en=!0)}if(z.isSkinnedMesh){Xt.setOptional(N,z,"bindMatrix"),Xt.setOptional(N,z,"bindMatrixInverse");let ye=z.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),Xt.setValue(N,"boneTexture",ye.boneTexture,kt))}z.isBatchedMesh&&(Xt.setOptional(N,z,"batchingTexture"),Xt.setValue(N,"batchingTexture",z._matricesTexture,kt),Xt.setOptional(N,z,"batchingIdTexture"),Xt.setValue(N,"batchingIdTexture",z._indirectTexture,kt),Xt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(N,"batchingColorTexture",z._colorsTexture,kt));let me=q.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&ht.update(z,q,Jt),(he||ut.receiveShadow!==z.receiveShadow)&&(ut.receiveShadow=z.receiveShadow,Xt.setValue(N,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Te.envMap.value=F,Te.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Te.envMapIntensity.value=B.environmentIntensity),he&&(Xt.setValue(N,"toneMappingExposure",y.toneMappingExposure),ut.needsLights&&gc(Te,en),m&&Y.fog===!0&&ot.refreshFogUniforms(Te,m),ot.refreshMaterialUniforms(Te,Y,X,at,u.state.transmissionRenderTarget[w.id]),Mo.upload(N,Eo(ut),Te,kt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Mo.upload(N,Eo(ut),Te,kt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Xt.setValue(N,"center",z.center),Xt.setValue(N,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(N,"normalMatrix",z.normalMatrix),Xt.setValue(N,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let ye=Y.uniformsGroups;for(let se=0,ce=ye.length;se<ce;se++){let Ve=ye[se];Wt.update(Ve,Jt),Wt.bind(Ve,Jt)}}return Jt}function gc(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Qa(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,B,q){let Y=wt.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),wt.get(w.texture).__webglTexture=B,wt.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let q=wt.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};let Ao=N.createFramebuffer();this.setRenderTarget=function(w,B=0,q=0){U=w,T=B,C=q;let Y=!0,z=null,m=!1,D=!1;if(w){let F=wt.get(w);if(F.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(F.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(F.__hasExternalTextures)kt.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(F.__boundDepthTexture!==tt){if(tt!==null&&wt.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let H=w.texture;(H.isData3DTexture||H.isDataArrayTexture||H.isCompressedArrayTexture)&&(D=!0);let Z=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Z[B])?z=Z[B][q]:z=Z[B],m=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?z=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Z)?z=Z[q]:z=Z,L.copy(w.viewport),O.copy(w.scissor),V=w.scissorTest}else L.copy(dt).multiplyScalar(X).floor(),O.copy(Yt).multiplyScalar(X).floor(),V=Vt;if(q!==0&&(z=Ao),Tt.bindFramebuffer(N.FRAMEBUFFER,z)&&Y&&Tt.drawBuffers(w,z),Tt.viewport(L),Tt.scissor(O),Tt.setScissorTest(V),m){let F=wt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,F.__webglTexture,q)}else if(D){let F=B;for(let H=0;H<w.textures.length;H++){let Z=wt.get(w.textures[H]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+H,Z.__webglTexture,q,F)}}else if(w!==null&&q!==0){let F=wt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,F.__webglTexture,q)}A=-1},this.readRenderTargetPixels=function(w,B,q,Y,z,m,D,I=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let F=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&D!==void 0&&(F=F[D]),F){Tt.bindFramebuffer(N.FRAMEBUFFER,F);try{let H=w.textures[I],Z=H.format,tt=H.type;if(!Pt.textureFormatReadable(Z)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&q>=0&&q<=w.height-z&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+I),N.readPixels(B,q,Y,z,Ut.convert(Z),Ut.convert(tt),m))}finally{let H=U!==null?wt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,Y,z,m,D,I=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let F=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&D!==void 0&&(F=F[D]),F)if(B>=0&&B<=w.width-Y&&q>=0&&q<=w.height-z){Tt.bindFramebuffer(N.FRAMEBUFFER,F);let H=w.textures[I],Z=H.format,tt=H.type;if(!Pt.textureFormatReadable(Z))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,m.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+I),N.readPixels(B,q,Y,z,Ut.convert(Z),Ut.convert(tt),0);let ft=U!==null?wt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,ft);let Dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await LM(N,Dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,m),N.deleteBuffer(nt),N.deleteSync(Dt),m}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,q=0){let Y=Math.pow(2,-q),z=Math.floor(w.image.width*Y),m=Math.floor(w.image.height*Y),D=B!==null?B.x:0,I=B!==null?B.y:0;kt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,D,I,z,m),Tt.unbindTexture()};let wo=N.createFramebuffer(),Co=N.createFramebuffer();this.copyTextureToTexture=function(w,B,q=null,Y=null,z=0,m=null){m===null&&(z!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),m=z,z=0):m=0);let D,I,F,H,Z,tt,nt,ft,Dt,Ct=w.isCompressedTexture?w.mipmaps[m]:w.image;if(q!==null)D=q.max.x-q.min.x,I=q.max.y-q.min.y,F=q.isBox3?q.max.z-q.min.z:1,H=q.min.x,Z=q.min.y,tt=q.isBox3?q.min.z:0;else{let me=Math.pow(2,-z);D=Math.floor(Ct.width*me),I=Math.floor(Ct.height*me),w.isDataArrayTexture?F=Ct.depth:w.isData3DTexture?F=Math.floor(Ct.depth*me):F=1,H=0,Z=0,tt=0}Y!==null?(nt=Y.x,ft=Y.y,Dt=Y.z):(nt=0,ft=0,Dt=0);let vt=Ut.convert(B.format),ut=Ut.convert(B.type),Nt;B.isData3DTexture?(kt.setTexture3D(B,0),Nt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(kt.setTexture2DArray(B,0),Nt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(B,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let bt=N.getParameter(N.UNPACK_ROW_LENGTH),Jt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ue=N.getParameter(N.UNPACK_SKIP_PIXELS),he=N.getParameter(N.UNPACK_SKIP_ROWS),en=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,H),N.pixelStorei(N.UNPACK_SKIP_ROWS,Z),N.pixelStorei(N.UNPACK_SKIP_IMAGES,tt);let Xt=w.isDataArrayTexture||w.isData3DTexture,Te=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let me=wt.get(w),ye=wt.get(B),se=wt.get(me.__renderTarget),ce=wt.get(ye.__renderTarget);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,se.__webglFramebuffer),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ve=0;Ve<F;Ve++)Xt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,z,tt+Ve),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,m,Dt+Ve)),N.blitFramebuffer(H,Z,D,I,nt,ft,D,I,N.DEPTH_BUFFER_BIT,N.NEAREST);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||wt.has(w)){let me=wt.get(w),ye=wt.get(B);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,wo),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Co);for(let se=0;se<F;se++)Xt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.__webglTexture,z,tt+se):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,z),Te?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.__webglTexture,m,Dt+se):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,m),z!==0?N.blitFramebuffer(H,Z,D,I,nt,ft,D,I,N.COLOR_BUFFER_BIT,N.NEAREST):Te?N.copyTexSubImage3D(Nt,m,nt,ft,Dt+se,H,Z,D,I):N.copyTexSubImage2D(Nt,m,nt,ft,H,Z,D,I);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Te?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Nt,m,nt,ft,Dt,D,I,F,vt,ut,Ct.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,m,nt,ft,Dt,D,I,F,vt,Ct.data):N.texSubImage3D(Nt,m,nt,ft,Dt,D,I,F,vt,ut,Ct):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,m,nt,ft,D,I,vt,ut,Ct.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,m,nt,ft,Ct.width,Ct.height,vt,Ct.data):N.texSubImage2D(N.TEXTURE_2D,m,nt,ft,D,I,vt,ut,Ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Jt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ue),N.pixelStorei(N.UNPACK_SKIP_ROWS,he),N.pixelStorei(N.UNPACK_SKIP_IMAGES,en),m===0&&B.generateMipmaps&&N.generateMipmap(Nt),Tt.unbindTexture()},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),Tt.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,Tt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),n.unpackColorSpace=le._getUnpackColorSpace()}};var Df=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],fi={...Object.fromEntries(Df.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},Pg="quiet-sea-settings-v4";function hS(){try{let e=JSON.parse(localStorage.getItem(Pg)||"null");return!e||typeof e!="object"?{...fi}:{...Object.fromEntries(Df.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:fi.outlineColor}}catch{return{...fi}}}var fS=`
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
`,Uf=class{constructor(){this.renderer=new So({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Tn,this.camera=new vn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Pa;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,h=c+1;s.push(o,c,l,l,c,h)}this.geometry=new ci,this.geometry.setAttribute("position",new oi(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:fi.blockSize},uCohesion:{value:fi.cohesion},uDarkAmount:{value:fi.darkAmount},uCreamAmount:{value:fi.creamAmount},uOutline:{value:fi.outline},uOutlineColor:{value:new W(241/255,213/255,156/255)},uResolution:{value:new re(1440,900)}},this.material=new Zn({uniforms:this.uniforms,side:Nn,transparent:!0,vertexShader:fS+`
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
        }`,fragmentShader:fS+`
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
        }`}),this.mesh=new yn(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...fi},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let h=this.uniforms;h.uTime.value=s.elapsed,h.uWind.value=s.wind,h.uDay.value=s.time,h.uCloud.value=s.cloud,h.uHeight.value=this.settings.height,h.uLength.value=this.settings.length,h.uGlint.value=this.settings.glint,h.uBlockSize.value=this.settings.blockSize,h.uCohesion.value=this.settings.cohesion,h.uDarkAmount.value=this.settings.darkAmount,h.uCreamAmount.value=this.settings.creamAmount,h.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;h.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var Lf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],qa={...Object.fromEntries(Lf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},Bg="quiet-sea-paper-v1";function dS(){try{let e=JSON.parse(localStorage.getItem(Bg)||"null");if(!e||typeof e!="object")return{...qa};let t=Object.fromEntries(Lf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:qa[n];return t}catch{return{...qa}}}var Nf=class{constructor(){this.settings={...qa},this.renderer=new So({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ui,this.scene=new Pa,this.camera=new za(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new rc(16777215,.65),this.scene.add(this.ambient),this.light=new ac(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new jt,front:new jt,mix:new jt}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new ci,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let f=i*2+d;o.push(f,f+i,f+1,f+1,f+i,f+i+1)}a.setAttribute("position",new _n(r,3).setUsage(fg)),a.setIndex(o);let l=new _n(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new nc({color:16777215,side:Nn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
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
        `)};let h=new yn(a,c);h.renderOrder=s,h.castShadow=s>0,h.receiveShadow=!0,h.frustumCulled=!1,this.scene.add(h),this.sheets.push({mesh:h,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,h=t.canvas.height,d=Math.min(1,1920/c),f=Math.round(c*d),p=Math.round(h*d);if(f!==this.width||p!==this.height){this.width=f,this.height=p,this.renderer.setSize(f,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let y=this.light.shadow.camera;y.left=-n*.8,y.right=n*.8,y.top=800,y.bottom=-800,y.updateProjectionMatrix()}let v=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=v*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let E=mg.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-E*.25,1-E*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let g=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,_=i/2+24+u+20*g;this.contactContour=[];let M=(y,x)=>Math.sin(y*(4.2+x*.32)+x*1.87+this.clock*.35)*.65+Math.sin(y*9.1-x*.8-this.clock*.22)*.22+Math.sin(y*2.1+x)*.3;for(let y=0;y<r;y++){let x=this.sheets[y],T=y/(r-1),C=y*(a.thickness+3),U=x.geometry.attributes.position;for(let A=0;A<=o;A++){let S=A/o*2-1,L=S*(n/2+65),O;if(y===0)O=i*.39+(Math.sin(S*3.9+this.clock*.22)*19+Math.sin(S*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(y===1)O=(i*.39+_)*.5+(M(S,y)-M(0,y))*13*a.amplitude,O-=Math.pow(Math.abs(S),1.7)*a.curvature*20;else{let K=(y-2)/Math.max(1,r-3),J=_+Math.pow(K,1.08)*(i-_+65)*a.spacing,at=Math.pow(Math.abs(S),1.7)*a.curvature*(28+K*110),X=(M(S,y)-M(0,y))*(17+K*32)*a.amplitude*(1+s.wind*.45);O=J-at+X,y===2&&this.contactContour.push([L+n/2,O])}let V=x.geometry.attributes.paperPattern,k=L+y*19;V.setXY(A,k,0),V.setXY(l+A,k,i+150-O),V.setXY(l*2+A,k,0),V.setXY(l*3+A,k,0),U.setXYZ(A,L,-O,C),U.setXYZ(l+A,L,-i-150,C),U.setXYZ(l*2+A,L,-O,C),U.setXYZ(l*3+A,L,-O,C-a.thickness)}U.needsUpdate=!0,x.geometry.attributes.paperPattern.needsUpdate=!0,x.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,T),this.colors.mix.multiplyScalar(1-E*.57-s.cloud*.12),x.material.color.copy(this.colors.mix),x.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var If=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Ya={...Object.fromEntries(If.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},zg="quiet-sea-mineral-bands-v1";function pS(){try{let e=JSON.parse(localStorage.getItem(zg)||"null");if(!e||typeof e!="object")return{...Ya};let t=Object.fromEntries(If.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ya[n];return t}catch{return{...Ya}}}var In=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},mS=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),pc=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),gS=(e,t=1)=>`rgba(${e.join(",")},${t})`,Of=class{constructor(){this.settings={...Ya},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=In(a+43)*t,o=In(a+971)*n,l=.4+In(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*In(a+136))}for(let a=0;a<t*n/1100;a++){let r=In(a+727)*t,o=In(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(In(a*19+l)-.5)*13,o+(In(a*23+l+74)-.5)*10,.7+In(l+a)*2,.6+In(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=mS(a.waterColor),f=mS(a.threadColor),p=[d,pc(d,[88,135,162],.57),pc(d,f,.24),pc(d,f,.57),f].map(g=>pc(g,[17,45,59],h*.63+s.cloud*.055)),v=[0,.075,.225,.445,.74],E=[0,.018,-.035,-.075,-.12];t.save();for(let g=0;g<5;g++){let u=Math.sin(c*.7+g*1.6)*l*.008,_=o+l*Math.pow(v[g],1/a.height),M=l*E[g]*(.5+a.length*.5),y=(g%2?1:-1)*l*.012*a.transparency,x=_-M*.5+u,T=_+M*.5+u,C=l*(.012+g*.009)*a.height*(1+s.wind*.2),U=S=>{let L=S/n,O=L*(6.5+a.length*1.3);return x+(T-x)*L+y*Math.sin(L*3)+C*(Math.sin(O-c*1.4+g*1.35)+.22*Math.sin(O*2.1+c*.8-g*.6))};t.beginPath(),t.moveTo(-8,U(-8));for(let S=0;S<=n+8;S+=6)t.lineTo(S,U(S));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=gS(p[g]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(g*2.4)*3,o-20+g*2,n,l+30),t.restore(),t.save(),t.clip();let A=Math.round(n*l/2600*a.density/50);for(let S=0;S<A;S++){let L=In(S+g*523)*n,O=o+In(S+g*922+48)*l;t.fillStyle=gS(pc(p[g],[193,206,179],.24),.16);let V=1+In(S+683)*3;t.fillRect(L,O,V,1+In(S+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Pf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],Za={...Object.fromEntries(Pf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},Fg="quiet-sea-gold-ink-v1";function vS(){try{let e=JSON.parse(localStorage.getItem(Fg)||"null");if(!e||typeof e!="object")return{...Za};let t=Object.fromEntries(Pf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Za[n];return t}catch{return{...Za}}}var Ze=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},_S=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),yS=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),Bf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...Za},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=Ze(a+23)*t,o=Ze(a+492)*n,l=.3+Ze(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+Ze(a+172)))}for(let a=0;a<t*n/230;a++){let r=Ze(a+715)*t,o=Ze(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+Ze(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+Ze(a+192)*5,o+(Ze(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=yS(_S(a.baseColor),[5,22,52],h*.53),f=yS(_S(a.lineColor),[204,170,96],h*.2),p=(T=1)=>`rgba(${f.join(",")},${T})`,v=T=>l+Math.min(31,c*.048)*a.height*(Math.sin(T/Math.max(400,n)*9+o*.14)+.38*Math.sin(T/Math.max(400,n)*19-.7))+Math.sin(T*.075)*.65,E=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],g=(T,C)=>{for(let U of E){let A=(T-U.x)/U.rx,S=(C-U.y)/U.ry,L=A*A+S*S,O=(2.65+.13*Math.sin(o*.2+U.seed))*Math.exp(-L*.65),V=Math.cos(O),k=Math.sin(O);T=U.x+(A*V-S*k)*U.rx,C=U.y+(A*k+S*V)*U.ry}return[T,C]},u=(T,C)=>{if(T.length<2)return;let U=T.map((A,S)=>{let L=T[Math.max(0,S-1)],O=T[Math.min(T.length-1,S+1)],V=O[0]-L[0],k=O[1]-L[1],K=Math.hypot(V,k)||1;return[-k/K,V/K]});t.fillStyle=p(C),t.beginPath();for(let A=0;A<T.length;A++){let[S,L,O]=T[A],[V,k]=U[A];A===0?t.moveTo(S+V*O,L+k*O):t.lineTo(S+V*O,L+k*O)}for(let A=T.length-1;A>=0;A--){let[S,L,O]=T[A],[V,k]=U[A];t.lineTo(S-V*O,L-k*O)}t.closePath(),t.fill()},_=(T,C)=>{let U=(T-n*.5)/Math.max(500,n)*8/a.length,A=Math.min(.145,.105*a.height*(1+s.wind*.2)),S=c*A*(.35+.65*C),L=C*3.2+.3*Math.sin(C*4);return v(T)+C*(i-v(T))+S*(Math.sin(U+o*.28+L)+.32*Math.sin(U*1.65-o*.17-C*2)+.09*Math.sin(U*5.7+C*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,v(0));for(let T=0;T<=n+8;T+=5)t.lineTo(T,v(T));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let M=Math.round(a.density);for(let T=-2;T<M+3;T++){let C=(T+.8*Ze(T+75))/M,U=Ze(T+153)*6.283,A=(.4+Ze(T+941)*.33)*(1-s.cloud*.12),S=(.45+a.width*2.15)*(.6+.4*Math.max(0,C))*(.6+Ze(T+623)),L=k=>_(k,C)+Math.sin(k*.1+U)*.65+Math.sin(k*.43+T)*.32,O=[],V=()=>{if(O.length<2){O=[];return}u(O,A*(.5+.5*Ze(O[0][0]+T*331))),O=[]};for(let k=-8;k<=n+8;k+=3){let K=Math.floor((k+8)/Math.max(13,n/49));if(Ze(T*137+K)>.82){V();continue}let J=.05+1.35*Math.pow(.5+.5*Math.sin(k*.023+U),2.1)+.32*Ze(Math.floor(k/3)+T*739),[at,X]=g(k,L(k));O.push([at,X,Math.max(.08,S*J*.5)])}V()}let y=Math.round(a.spectrum*n*c/10500);for(let T=0;T<y;T++){let C=(.02+.96*Ze(T+1923))*n,U=.025+.95*Ze(T+836),[A,S]=g(C,_(C,U)),L=(2.2+Ze(T+418)*4.2)*(.65+.35*U),O=.78+.15*Math.sin(o*.65+T*3.7);t.fillStyle=p(O),t.beginPath(),t.moveTo(A,S-L*1.5),t.quadraticCurveTo(A+L*.2,S-L*.18,A+L*.75,S),t.quadraticCurveTo(A+L*.17,S+L*.2,A,S+L*1.5),t.quadraticCurveTo(A-L*.2,S+L*.2,A-L*.75,S),t.quadraticCurveTo(A-L*.18,S-L*.2,A,S-L*1.5),t.fill(),T%4===0&&(t.fillStyle=p(.45),t.fillRect(A+L*1.6,S+L,1,1))}let x=[];for(let T=0;T<=n+3;T+=3){if(Ze(Math.floor(T/19)+319)>.9){u(x,.8),x=[];continue}let C=.25+1.1*Math.pow(.5+.5*Math.sin(T*.028+.8),1.6);x.push([T,v(T)+.7,(.6+a.width*1.4)*C])}u(x,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};function xS(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=m=>document.querySelector(m),o=Math.PI*2,l=(m,D=0,I=1)=>Math.max(D,Math.min(I,m)),c=(m,D,I)=>m+(D-m)*I,h=(m,D,I)=>{let F=l((I-m)/(D-m));return F*F*(3-2*F)},d=m=>{let D=Math.sin(m*127.1+311.7)*43758.5453;return D-Math.floor(D)},f=m=>m.match(/\w\w/g).map(D=>parseInt(D,16)),p=(m,D,I)=>m.map((F,H)=>c(F,D[H],I)),v=(m,D=1)=>`rgba(${m.map(Math.round).join(",")},${D})`,E=(m,D,I)=>p(f(m),f(D),l(I)),g=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],_=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],M=m=>`<svg viewBox="0 0 24 24" aria-hidden="true">${_[m]}</svg>`,y=matchMedia("(prefers-reduced-motion: reduce)").matches,x={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:y,flash:0},T=1440,C=900,U=1,A=0,S=-1,L=!1,O=[document.createElement("canvas"),document.createElement("canvas")],V=O.map(m=>m.getContext("2d")),k=document.createElement("canvas"),K=k.getContext("2d"),J=document.createElement("canvas"),at=J.getContext("2d"),X=1;function gt(){let m=innerWidth,D=innerHeight;U=Math.min(devicePixelRatio||1,1.65),X=D/C,T=m/X;for(let I of[s,...O,k,J])I.width=Math.round(m*U),I.height=Math.round(D*U);document.documentElement.style.setProperty("--cord-length",m<700?"89px":"105px"),S=-1}let Mt=(m,D=!0)=>{m.setTransform(1,0,0,1,0,0),D&&m.clearRect(0,0,m.canvas.width,m.canvas.height),m.setTransform(X*U,0,0,X*U,0,0)},dt=365,Yt=m=>{let D=c(-390,C+460,x.time);return(1-h(D-240,D+240,m))*h(.37,.77,x.time)},Vt=(m,D,I,F,H)=>{let Z=x.time,tt=p(f(m),f(D),h(0,.27,Z));return tt=p(tt,f(I),h(.35,.66,Z)),p(tt,f(F),Yt(H))},Se=19;function oe(m){let F=(x.time<=.59?Math.PI*x.time/.59:Math.PI+Math.PI/2*(x.time-.59)/.41000000000000003)+(m?Math.PI:0),H=Math.min(T*.37,240),Z=Math.sin(F);return{x:T/2-H*Math.cos(F),y:dt-9-H*Z,elevation:Z}}function $(m,D=!1){let I,F,H;if(D)I=f("101f38"),F=f("2b4961"),H=f("6b8190");else{let nt=h(0,.26,x.time),ft=h(.38,.64,x.time);I=p(E("507da6","2673ad",nt),f("344c75"),ft),F=p(E("a2bdcd","77b6dc",nt),f("a995ac"),ft),H=p(E("f0c7a2","d3e9eb",nt),f("f0a479"),ft)}let Z=x.cloud*.5;I=p(I,f(D?"111c2a":"435569"),Z),F=p(F,f(D?"293846":"82919b"),Z),H=p(H,f(D?"4d5a65":"b0b9b8"),Z);let tt=m.createLinearGradient(0,0,0,dt+44);if(tt.addColorStop(0,v(I)),tt.addColorStop(.61,v(F)),tt.addColorStop(1,v(H)),m.fillStyle=tt,m.fillRect(0,0,T,C),m.save(),m.beginPath(),m.rect(0,0,T,dt),m.clip(),D){m.fillStyle="#d7e7df";for(let Nt=0;Nt<75;Nt++){let bt=d(Nt+40)*T,Jt=30+d(Nt+190)*285;m.globalAlpha=(.25+.5*d(Nt+150))*(1-x.cloud)*(.8+.2*Math.sin(x.elapsed*.4+Nt)),m.beginPath(),m.arc(bt,Jt,.5+d(Nt+23)*.8,0,o),m.fill()}m.globalAlpha=1;let{x:nt,y:ft}=oe(!0),Dt=Se,Ct=h(-Dt,4,dt-ft)*(1-x.cloud*.94),vt=m.createRadialGradient(nt,ft,Dt*.5,nt,ft,118);vt.addColorStop(0,v([227,241,255],Ct*.48)),vt.addColorStop(.16,v([211,232,255],Ct*.33)),vt.addColorStop(.38,v([170,210,249],Ct*.13)),vt.addColorStop(.7,v([154,194,243],Ct*.035)),vt.addColorStop(1,v([154,194,243],0)),m.fillStyle=vt,m.fillRect(nt-118,ft-118,236,236);let ut=m.createRadialGradient(nt-5,ft-6,2,nt,ft,Dt);ut.addColorStop(0,v([255,255,241],Ct)),ut.addColorStop(.76,v([234,244,246],Ct)),ut.addColorStop(1,v([191,214,231],Ct)),m.beginPath(),m.arc(nt,ft,Dt,0,o),m.fillStyle=ut,m.fill()}else{let{x:nt,y:ft,elevation:Dt}=oe(!1),Ct=Math.max(0,Dt),vt=Se,ut=h(-vt,4,dt-ft)*(1-x.cloud*.94),Nt=ut*(.55+.45*Ct),bt=p(f(x.time<.33?"ffaf6b":"ff8652"),f("fff3d0"),Ct),Jt=(8.5+(1-Ct)*3)*(17+x.cloud*7),ue=m.createRadialGradient(nt,ft,vt*.25,nt,ft,Jt);ue.addColorStop(0,v(bt,.62*Nt)),ue.addColorStop(.1,v(bt,.4*Nt)),ue.addColorStop(.26,v(bt,.16*Nt)),ue.addColorStop(.46,v(bt,.04*Nt)),ue.addColorStop(.56,v(bt,.065*Nt)),ue.addColorStop(.66,v(bt,.025*Nt)),ue.addColorStop(1,v(bt,0)),m.fillStyle=ue,m.fillRect(nt-Jt,ft-Jt,Jt*2,Jt*2);let he=m.createRadialGradient(nt-1,ft-1,0,nt,ft,vt+1);he.addColorStop(0,v(p(bt,f("fffefa"),.8),ut)),he.addColorStop(.75,v(bt,ut)),he.addColorStop(1,v(bt,0)),m.fillStyle=he,m.fillRect(nt-vt-2,ft-vt-2,2*vt+4,2*vt+4)}m.restore(),N(m,D)}function rt(m,D,I,F){let H=Math.floor(m),Z=Math.floor(D),tt=h(0,1,m-H),nt=h(0,1,D-Z),ft=(Dt,Ct)=>d((Dt%I+I)%I+Ct*293+F*619);return c(c(ft(H,Z),ft(H+1,Z),tt),c(ft(H,Z+1),ft(H+1,Z+1),tt),nt)}let _t=512,Bt=152,Ot=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((m,D)=>{let I=new Float32Array(_t*Bt);for(let H=0;H<Bt;H++)for(let Z=0;Z<_t;Z++){let tt=Z/_t*m.period,nt=H/Bt*m.vertical,ft=tt+(rt(tt,nt,m.period,m.seed+18)-.5)*1.4,Dt=nt+(rt(tt,nt,m.period,m.seed+39)-.5)*.9,Ct=0;for(let ut=0;ut<6;ut++){let Nt=2**ut;Ct+=rt(ft*Nt,Dt*Nt,m.period*Nt,m.seed+ut)*.5**ut*.51}let vt=rt(tt,nt*.65,m.period,m.seed+8);I[H*_t+Z]=Ct*.74+vt*.26}let F=[!1,!0].map(()=>{let H=document.createElement("canvas");H.width=_t,H.height=Bt;let Z=H.getContext("2d");return{canvas:H,context:Z,image:Z.createImageData(_t,Bt),key:-1}});return{...m,index:D,density:I,layers:F}}),$t=0,Ke=0;function N(m,D){$t+=(x.elapsed-Ke)*(5+x.wind*19),Ke=x.elapsed;let I=Math.round(x.cloud*18),F=Math.round((1-Math.sin(l(x.time/.66)*Math.PI))*5),H=I/18,Z=F/5,tt=I*6+F;for(let nt of Ot){let ft=nt.layers[Number(D)];if(ft.key!==tt){ft.key=tt;let Nt=D?[119,142,173]:p([248,250,251],[250,205,173],Z*.68),bt=D?[21,34,54]:p([144,171,194],[47,61,81],H),Jt=1-nt.index/2,ue=[.49,.57,.66][nt.index]-H*[.06,.1,.19][nt.index];for(let he=0;he<Bt;he++)for(let en=0;en<_t;en++){let Xt=he*_t+en,Te=he/Bt,me=nt.density[Xt],ye=nt.density[Math.max(0,he-5)*_t+(en+_t-5)%_t],se=nt.density[Math.max(0,he-15)*_t+(en+_t-14)%_t],ce=Math.max(0,ye-ue)*2.8+Math.max(0,se-ue)*2.1,Ve=l(.95-ce-Te*.28+(me-ye)*1.4-H*.17),Ti=h(0,.16,Te)*(1-h(.7,1,Te)),oa=h(ue-.027,ue+.1,me)*Ti*(.71+.29*H);for(let On=0;On<3;On++){let Ro=c(bt[On],Nt[On],Ve);ft.image.data[Xt*4+On]=c(Ro,[163,182,203][On],Jt*(D?.13:.29))}ft.image.data[Xt*4+3]=255*oa}ft.context.putImageData(ft.image,0,0)}let Dt=Math.max(850,T)*nt.stretch,Ct=($t*nt.speed+Dt*.31*nt.index)%Dt,vt=nt.top*dt,ut=nt.height*dt;m.drawImage(ft.canvas,Ct-Dt,vt,Dt+1,ut),m.drawImage(ft.canvas,Ct,vt,Dt+1,ut)}}function we(m){if($(m),x.time>.37){Mt(at),$(at,!0),at.globalCompositeOperation="destination-in";let D=c(-390,C+460,x.time),I=h(.37,.77,x.time),F=at.createLinearGradient(0,D-240,0,D+240);F.addColorStop(0,`rgba(0,0,0,${I})`),F.addColorStop(1,"rgba(0,0,0,0)"),at.fillStyle=F,at.fillRect(0,0,T,C),at.globalCompositeOperation="source-over",m.drawImage(J,0,0,T,C)}}function Gt(m){let D=Math.pow(m/19,1.72);return{i:m,z:D,y:dt+D*(C-dt+100),amp:(1.1+D*21)*(1+x.wind*1.7),length:85+D*430,phase:m*2.394+d(m+8)*2}}function Pt(m,D){let I=m/D.length*o+D.phase-x.elapsed*(.25+D.z*.24)*(1+x.wind*.6);return D.y+D.amp*(Math.sin(I)*.65+Math.sin(I*1.9+.8)*.21+Math.sin(I*.41+D.i)*.2)}function Tt(m,D,I=0,F=-60,H=T+60){m.beginPath(),m.moveTo(F,Pt(F,D)+I);for(let Z=F+7;Z<H+7;Z+=7)m.lineTo(Z,Pt(Z,D)+I)}function be(m,D){Tt(m,D),m.lineTo(T+70,C+60),m.lineTo(-70,C+60),m.closePath()}function wt(m,D,I=0){let H=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][I];return Vt(kt(p(f(H[0]),f(H[1]),m)),kt(p(f(H[2]),f(H[3]),m)),kt(p(f(H[4]),f(H[5]),m)),kt(p(f(H[6]),f(H[7]),m)),D)}function kt(m){return m.map(D=>Math.round(l(D,0,255)).toString(16).padStart(2,"0")).join("")}function Re(m,D=1){return v(Vt("edf3de","e7f4e9","d8ddd2","8daebe",m),D)}function De(m,D){let I=m.createLinearGradient(0,dt,0,C);I.addColorStop(0,v(wt(0,dt,D))),I.addColorStop(1,v(wt(1,C,D))),m.fillStyle=I,m.fillRect(0,dt-2,T,C-dt+2)}function R(m){if(e){e.draw(m,T,C,x);return}let D=x.elapsed,I=x.wind;m.fillStyle=v(Vt("328acb","298bd1","427fac","233f60",dt)),m.fillRect(0,dt-2,T,C-dt+2);for(let F=1;F<=12;F++){let vt=function(bt,Jt,ue,he,en){m.beginPath();for(let Xt=0;Xt<=32;Xt++){let Te=Xt/32,me=bt+Jt*Te,ye=Dt(me)+ue*Math.pow(Math.sin(Te*Math.PI),.7);Xt?m.lineTo(me,ye):m.moveTo(me,ye)}for(let Xt=32;Xt>=0;Xt--){let Te=Xt/32,me=bt+Jt*Te;m.lineTo(me,Dt(me)+(ue+he)*Math.pow(Math.sin(Te*Math.PI),.7))}m.closePath(),m.fillStyle=en,m.fill()},H=Math.pow(F/12,1.85),Z=dt+H*(C-dt+75),tt=(1.8+H*35)*(1+I*1.15),nt=125+H*530,ft=F*2.43-D*(.27+H*.23)*(1+I*.4),Dt=bt=>Z+tt*(Math.sin(bt/nt*o+ft)*.8+Math.sin(bt/nt*o*.48+ft*.7)*.28);m.beginPath(),m.moveTo(-80,Dt(-80));for(let bt=-72;bt<T+88;bt+=8)m.lineTo(bt,Dt(bt));m.lineTo(T+90,C+100),m.lineTo(-90,C+100),m.closePath();let Ct=p(Vt("338ed0","3195d8","497eab","294b6b",Z),Vt("1971b5","1b79bd","315e91","193653",Z),.24+H*.5);m.fillStyle=v(Ct),m.fill();let ut=nt*1.35,Nt=D*(3+H*7);for(let bt=-2;bt<T/ut+2;bt++){let Jt=bt*ut+F%3*ut*.29+Nt%ut;vt(Jt,ut*.92,5+H*9,6+H*34,v(Vt("185b9b","155da2","294d7d","102a46",Z))),F%2===0&&vt(Jt+ut*.28,ut*.65,1,3+H*13,v(Vt("65b1dc","66b8e1","8ba6bc","50758e",Z)))}if(F%2===1||F<4){let bt=T*.64+Math.sin(F*1.73)*(.015+H*.09)*T,Jt=25+H*190;m.globalAlpha=(1-x.cloud*.65)*(1-Yt(Z)*.55),vt(bt-Jt*.5,Jt,0,1.4+H*4.5,v(Vt("fff8e1","fffcea","f5dec7","a5bac5",Z))),F>7&&vt(bt-Jt*.8-45,Jt*.4,8+H*5,1+H*2,v(Vt("c6e5e9","ccecf2","c6c4d1","7d9caf",Z))),m.globalAlpha=1}}}function b(m,D,I,F,H,Z){m.save(),m.translate(D,I),m.scale(F/40,F/40),m.beginPath(),m.moveTo(-58,15),m.bezierCurveTo(-30,17,-19,9,-7,-10),m.bezierCurveTo(7,-31,40,-30,40,-8),m.bezierCurveTo(40,9,14,14,13,-1),m.bezierCurveTo(11,-12,28,-16,28,-6),m.bezierCurveTo(23,-11,17,-5,20,0),m.bezierCurveTo(28,7,36,-3,31,-12),m.bezierCurveTo(14,-26,1,-5,-7,6),m.bezierCurveTo(-25,25,-42,23,-58,22),m.closePath(),m.fillStyle=Re(I,Z===0?.8:.65),m.fill(),Z===0&&(m.strokeStyle=v(Vt("3a7580","29677b","536883","294c65",I),.65),m.lineWidth=.7,m.stroke()),m.restore()}function G(m){if(t){t.draw(m,T,C,x);return}De(m,1);for(let D=1;D<20;D++){let I=Gt(D);if(m.save(),m.shadowColor=`rgba(35,77,104,${.12+I.z*.1})`,m.shadowBlur=3+I.z*5,m.shadowOffsetY=3+I.z*5,be(m,I),m.fillStyle=v(wt(I.z,I.y,1)),m.fill(),m.restore(),Tt(m,I),m.strokeStyle=Re(I.y,.72),m.lineWidth=1+I.z*1.5,m.stroke(),D>9)for(let F=0;F<Math.ceil(T/I.length)+1;F++){let H=F*I.length+(D*79-x.elapsed*(8+I.z*9))%I.length-I.length*.25;m.save(),m.shadowColor="#254d6740",m.shadowBlur=3,m.shadowOffsetY=3,b(m,H,Pt(H,I)+8,10+I.z*30,I.z,1),m.restore()}}}function j(m){if(n){n.draw(m,T,C,x);return}De(m,2);for(let D=1;D<20;D++){let I=Gt(D);m.strokeStyle=v(Vt("538a99","4c859c","6b7798","7ca4b7",I.y),.57),m.lineWidth=.5+I.z*.55,Tt(m,I),m.stroke();for(let F=1;F<3;F++)Tt(m,I,F*(2+I.z*3)),m.strokeStyle=v(Vt("8ab3b6","7aa4b3","97a6b8","7099ae",I.y),.34),m.lineWidth=.4+I.z*.3,m.stroke();if(D<19){let F=Gt(D+1),H=19+I.z*27;m.strokeStyle=v(Vt("6f9eaa","568b9f","8491a7","7298b3",I.y),.23),m.lineWidth=.55;for(let Z=-H;Z<T+H;Z+=H)m.beginPath(),m.moveTo(Z,Pt(Z,I)),m.bezierCurveTo(Z-8-I.z*10,Pt(Z,I)+12,Z+H*.75,Pt(Z+H*.5,F)-8,Z+H*.5,Pt(Z+H*.5,F)),m.stroke()}if(D>6)for(let F=0;F<Math.ceil(T/(120+I.z*120));F++){let H=F*(120+I.z*120)+(D*35-x.elapsed*7)%120,Z=Pt(H,I);m.strokeStyle=v(Vt("598d9c","437a92","707c9b","a5bbca",Z),.5),m.lineWidth=.6;for(let tt=0;tt<3;tt++)m.beginPath(),m.ellipse(H,Z-2-tt*.6,6+I.z*20+tt*2,3+I.z*8+tt*1.5,-.35,0,o),m.stroke()}}}function ot(m,D,I,F,H,Z){let tt=[];for(let ft=0;ft<=88;ft++){let Dt=ft/88,Ct=H+Dt*o*1.65,vt=F*(1-Dt*.91);tt.push([D+Math.cos(Ct)*vt,I+Math.sin(Ct)*vt*.55])}let nt=ft=>{m.beginPath(),tt.forEach((Dt,Ct)=>Ct?m.lineTo(Dt[0],Dt[1]+ft):m.moveTo(Dt[0],Dt[1]+ft))};nt(3+Z*4),m.strokeStyle=v(Vt("447e95","2e728e","4e6c89","173d58",I),.45),m.lineWidth=2.6+Z*2,m.stroke(),nt(0),m.strokeStyle=v(Vt("d9ebe2","cde8e6","c5cdda","82abbc",I),.94),m.lineWidth=1.6+Z*1.4,m.stroke(),nt(-1),m.strokeStyle=Re(I,.7),m.lineWidth=.5+Z*.5,m.stroke()}function Q(m){if(i){i.draw(m,T,C,x);return}De(m,3);for(let D=1;D<20;D++){let I=Gt(D);be(m,I),m.fillStyle=v(wt(I.z,I.y,3)),m.fill();for(let F=5;F>=0;F--)Tt(m,I,F*(2+I.z*2)),m.strokeStyle=F%2?v(Vt("4e94a9","3e809c","647f9b","24536d",I.y),.35):Re(I.y,.6),m.lineWidth=1+I.z*.8,m.stroke();if(D>5){let F=55+I.z*155;for(let H=-1;H<T/F+1;H++){let Z=D*89+H*7,tt=H*F+(D*79-x.elapsed*(8+I.z*9))%F+(d(Z)-.5)*F*.3,nt=Pt(tt,I)+12+I.z*10;ot(m,tt,nt,(12+I.z*49)*(.65+d(Z+1)*.55),-.8+d(Z+2)*.8,I.z),D>11&&d(Z+3)>.3&&ot(m,tt+F*.51,nt+13,8+I.z*20,-.9,I.z*.7)}}}}function It(m){let D=Math.max(4,Math.min(9,Math.round(T/150))),I=Math.ceil(T/D),F=Math.floor(C*.405/D),H=Math.ceil(C/D),Z=H-F,tt=Math.floor(x.elapsed*7)/7,nt=Yt(C*.7),ft=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(vt=>p(f(vt),f("092744"),nt*.68)),Dt=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Ct=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((vt,ut)=>p(f(vt),f(Dt[ut]),nt));m.save(),m.imageSmoothingEnabled=!1;for(let vt=F-3;vt<H;vt++){let ut=(vt-F)/Z;for(let Nt=0;Nt<I;Nt++){let bt=Nt*D,Jt=vt*D,ue=Nt/I,he=Math.round(1.1*Math.sin(ue*11+tt*.2)+.5*Math.sin(ue*27));if(vt<F+he)continue;let en=vt*733+Nt*17,Xt=d(en),Te=Nt*.12+Math.sin(vt*.12-tt*.45)*1.8,me=Math.sin(vt*.31+Math.sin(Te)*1.5-tt*1.1)+Math.sin(Nt*.16-vt*.13+tt*.65)*.45,ye=Math.max(0,Math.min(4,Math.floor(2+me*.9+(Xt-.5)*1.7)));me>.92&&(ye=0);let se=.5+Math.sin(vt*.31-tt*.7)*(.022+ut*.025)+Math.sin(vt*.77+tt*.2)*.023,ce=.055+ut*.16+nt*(.035+ut*.055),Ve=Math.exp(-Math.pow((ue-se)/ce,2)),Ti=(Math.sin(vt*.72+Nt*.46+tt*1.4)+1)*.5,oa=Ve*(.55+.45*Ti)*(1-x.cloud*.8)*(1-nt*.75),On=ft[ye],Ro=Ve*(.6+.4*Ti)*nt*(1-x.cloud*.55);if(Xt<Math.max(oa*.8,Ro*.43)){let Ff=Math.max(0,Math.min(4,Math.floor(ut*3.3+Ti*1.4)));On=Ct[Ff]}else nt>.01&&Xt>1-nt*.035*(1-x.cloud*.6)&&me<.7&&(On=Ct[2+Math.floor(d(en+91)*3)]);let zf=.85+.045*Math.sin(ue*17-tt*.65)+.018*Math.sin(ue*39+tt*.4);ut>.65&&Math.abs(ut-zf)<.012+(ue<.35?.006:0)&&Xt>.22&&(On=Ct[4]),m.fillStyle=v(On),m.fillRect(bt,Jt,D,D),Xt>.31&&Xt<.8&&(m.fillStyle=v(ft[Math.min(4,ye+1)],.65),m.fillRect(bt+Math.max(1,Math.floor(D*.2)),Jt+1,Math.max(1,D-2),Math.max(1,D-3)))}}m.restore()}function mt(m){if(!(x.cloud>.9))for(let D=0;D<53;D++){let I=d(D+732)*T,F=d(D+957),H=dt+F*(C-dt),Z=Math.pow(Math.max(0,Math.sin(x.elapsed*.8+D*3.7)),10);m.strokeStyle=Re(H,Z*(1-x.cloud)*.8),m.lineWidth=.8,m.beginPath(),m.moveTo(I-2-F*4,H),m.lineTo(I+2+F*4,H),D%4===0&&(m.moveTo(I,H-2-F*2),m.lineTo(I,H+2+F*2)),m.stroke()}}let Rt=[R,G,j,Q,It];function Lt(m){if(x.transition>=1){Rt[x.style](m);return}Mt(V[0]),Rt[x.from](V[0]),Mt(V[1]),Rt[x.to](V[1]),Mt(K);let D=h(0,1,x.transition),I=Math.min(T*.34,370),F=c(-I,T+I,D);for(let H=dt-15;H<C;H+=4){let Z=Math.sin(H*.012+x.elapsed*.18)*23+Math.sin(H*.027)*7,tt=x.direction>0?F+Z:T-F+Z,nt=K.createLinearGradient(tt-I,H,tt+I,H);x.direction>0?(nt.addColorStop(0,"#000"),nt.addColorStop(1,"#0000")):(nt.addColorStop(0,"#0000"),nt.addColorStop(1,"#000")),K.fillStyle=nt,K.fillRect(0,H,T,4.5)}V[1].globalCompositeOperation="destination-in",V[1].drawImage(k,0,0,T,C),V[1].globalCompositeOperation="source-over",m.drawImage(O[0],0,0,T,C),m.drawImage(O[1],0,0,T,C)}function ht(m){if((x.style===0||x.style===1&&t||x.style===2&&n||x.style===3&&i||x.style===4)&&x.transition===1)return;let D=m.createLinearGradient(0,dt-8,0,dt+45);D.addColorStop(0,v(Vt("efdfc3","e4eee0","dbc2b9","87959b",dt),.63)),D.addColorStop(1,v(Vt("efdfc3","e4eee0","dbc2b9","87959b",dt),0)),m.fillStyle=D,m.fillRect(0,dt-8,T,53)}function St(m){let D=x.rain;if(D<.005)return;let I=x.elapsed;m.lineCap="round",m.lineWidth=.65,m.strokeStyle=v(Vt("e6eee7","deefed","d6deea","b9cdda",450),D*.48),m.beginPath();let F=Math.ceil(35+D*240);for(let H=0;H<F;H++){let Z=.45+d(H+340),tt=((d(H+310)*T-I*(25+x.wind*80)*Z)%(T+150)+T+150)%(T+150)-60,nt=(d(H+542)*C+I*(240+x.wind*220)*Z)%(C+60)-40;m.moveTo(tt,nt),m.lineTo(tt-3-x.wind*7,nt+7+Z*8)}m.stroke();for(let H=0;H<D*32;H++){let Z=(I*.8+d(H+978))%1,tt=d(H+231)*T,nt=dt+30+d(H+246)*(C-dt-30);m.strokeStyle=Re(nt,(1-Z)*D*.35),m.lineWidth=.65,m.beginPath(),m.ellipse(tt,nt,2+Z*9,.6+Z*2,0,0,o),m.stroke()}if(x.weather===4&&!y){let H=I%13;if(x.flash=H>10&&H<10.3?Math.sin((H-10)/.3*Math.PI)*.19:0,x.flash>0){m.fillStyle=`rgba(220,233,244,${x.flash})`,m.fillRect(0,0,T,C),m.strokeStyle=`rgba(226,238,247,${x.flash*3})`,m.lineWidth=1.2;let Z=T*.76;m.beginPath(),m.moveTo(Z,70),m.lineTo(Z-13,111),m.lineTo(Z+3,108),m.lineTo(Z-21,160),m.stroke()}}else x.flash=0}function zt(){let m=Math.round(x.time*1e3);if(m===S)return;S=m;let D=x.time,I=D<.12?"\u65E5\u51FA":D<.4?"\u767D\u663C":D<.59?"\u9EC4\u660F":D<.78?"\u5165\u591C":"\u6DF1\u591C",F=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],H=F.findIndex((Nt,bt)=>bt<F.length-1&&D<=F[bt+1][0]),Z=Math.max(0,H),tt=F[Z],nt=F[Z+1],ft=Math.round(c(tt[1],nt[1],l((D-tt[0])/(nt[0]-tt[0])))),Dt=`${String(Math.floor(ft/60)).padStart(2,"0")}:${String(ft%60).padStart(2,"0")}`;r("#time-name").textContent=I,r("#clock").textContent=Dt;let Ct=Math.min(innerHeight*.28,230)*D;document.documentElement.style.setProperty("--cord-extra",`${Ct}px`);let vt=r("#cord");vt.setAttribute("aria-valuenow",Math.round(D*100)),vt.setAttribute("aria-valuetext",`${I}\uFF0C${Dt}`);let ut=D>.64;ut!==L&&(document.body.classList.toggle("night",ut),L=ut)}let Ut=0,yt=!1;function Wt(m){if(yt)return;let D=Math.min(.25,(m-A)/1e3||.016),I=Math.min(.08,D);A=m,!x.paused&&!document.hidden&&(x.elapsed+=I);let F=1-Math.exp(-I*4);x.time=c(x.time,x.targetTime,1-Math.exp(-I*5));let H=u[x.weather];x.cloud=c(x.cloud,H.cloud,F),x.wind=c(x.wind,H.wind,F),x.rain=c(x.rain,H.rain,F);let Z=(T<700?89:105)+Math.min(innerHeight*.28,230)*x.time-3;w(Z),x.transition<1&&(x.transition=Math.min(1,x.transition+D/(y?.2:1.55)),x.transition===1&&(x.from=x.to)),Mt(a,!1),we(a),Lt(a),ht(a),St(a),zt(),Ut=requestAnimationFrame(Wt)}function P(m){r("#announcement").textContent=m}function ct(m,D){if(m=(m+g.length)%g.length,m!==x.style){if(x.transition<1){pt={n:m,direction:D};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:m})),document.body.classList.toggle("cel-sea",m===0),document.body.classList.toggle("paper-sea",m===1),document.body.classList.toggle("thread-sea",m===2),document.body.classList.toggle("quill-sea",m===3),x.from=x.style,x.to=m,x.style=m,x.direction=D||((m-x.from+5)%5<=2?1:-1),x.transition=0,document.querySelectorAll("[data-style]").forEach((I,F)=>{I.classList.toggle("selected",F===m),I.setAttribute("aria-pressed",F===m)}),r("#style-description").textContent=g[m].description,r("#chapter-number").textContent=String(m+1).padStart(2,"0"),P(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${g[m].name}`)}}let pt=null;setInterval(()=>{if(pt&&x.transition===1){let m=pt;pt=null,ct(m.n,m.direction)}},100),document.querySelectorAll("[data-style]").forEach(m=>m.addEventListener("click",()=>ct(Number(m.dataset.style)))),r(".previous").addEventListener("click",()=>ct(x.style-1,-1)),r(".next").addEventListener("click",()=>ct(x.style+1,1));let Et=null;s.addEventListener("pointerdown",m=>{m.button===0&&(Et={x:m.clientX,y:m.clientY},s.setPointerCapture(m.pointerId),ie())}),s.addEventListener("pointerup",m=>{if(!Et)return;let D=m.clientX-Et.x,I=m.clientY-Et.y;Math.abs(D)>48&&Math.abs(D)>Math.abs(I)*1.3&&ct(x.style+(D<0?1:-1),D<0?1:-1),Et=null}),s.addEventListener("pointercancel",()=>Et=null);let lt=0,et=0;s.addEventListener("wheel",m=>{let D=Math.abs(m.deltaX)>Math.abs(m.deltaY)?m.deltaX:m.shiftKey?m.deltaY:0;D&&(m.preventDefault(),performance.now()-et>180&&(lt=0),lt+=D,et=performance.now(),Math.abs(lt)>55&&(ct(x.style+Math.sign(lt),Math.sign(lt)),lt=0))},{passive:!1});let At=r("#weather-area"),Ft=r("#weather-options"),pe=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((m,D)=>{let I=document.createElement("button");I.className="weather-choice",I.dataset.name=m.name,I.setAttribute("aria-label",m.name),I.setAttribute("aria-pressed",D===0),I.style.setProperty("--i",D),I.style.setProperty("--x",`${pe[D][0]}px`),I.style.setProperty("--y",`${pe[D][1]}px`),I.innerHTML=M(D),I.addEventListener("click",()=>{di(D),ie(),r("#weather-toggle").focus({preventScroll:!0})}),Ft.appendChild(I)}),r(".weather-symbol").innerHTML=M(0);function ie(){At.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Ft.inert=!0}function di(m){x.weather=l(m,0,4),r("#weather-name").textContent=u[m].name,r(".weather-symbol").innerHTML=M(m),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[m].name}`),Ft.querySelectorAll("button").forEach((D,I)=>D.setAttribute("aria-pressed",I===m)),P(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[m].name}`)}r("#weather-toggle").addEventListener("click",()=>{let m=!At.classList.contains("open");At.classList.toggle("open",m),Ft.inert=!m,r("#weather-toggle").setAttribute("aria-expanded",m),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",m=>{At.contains(m.target)||ie()});let Ee=null,mc=r("#cord-line"),Fi=r(".curtain-sway"),ln=13,Hi=1/120,Ka=23.5,ra=Math.PI/3,Ei=new Float64Array(ln),gs=new Float64Array(ln),Eo=new Float64Array(ln),To=new Float64Array(ln),Ja=0,gc=performance.now(),Qa=0,Ao,wo,Co;function w(m){let D=performance.now();Qa+=Math.min(.066,(D-gc)/1e3),gc=D,(Ao!==innerWidth||wo!==innerHeight)&&(Ao=innerWidth,wo=innerHeight,Co=Fi.getBoundingClientRect());let I=Math.max(1,wo-Co.top-27),F=Math.min(m,I),H=F/ln,Z=1.8+x.wind*7.4,tt=920/F;for(;Qa>=Hi;){Qa-=Hi,Ja+=Hi,To.set(Ei);let se=-.28+.62*Math.sin(Ja*2.15)+.27*Math.sin(Ja*3.73+.8);for(let ce=0;ce<ln;ce++){let Ve=Ei[ce],Ti=ce===ln-1,oa=Ti?1.7:1,On=ce===0?Ve:Ei[ce-1],Ro=Ti?Ve:Ei[ce+1],zf=26*(On+Ro-2*Ve),Ff=Ee?32*(Ee.angle+Ee.dx/F-Ve)*(ce+1)/ln:0;Eo[ce]=(zf+Z*(se+.2*Math.sin(Ja*3.2-ce*.33))+Ff)/oa-tt*Ve-(Ee?7:2.6)*gs[ce]}for(let ce=0;ce<ln;ce++)gs[ce]+=Eo[ce]*Hi,Ei[ce]+=gs[ce]*Hi}let nt=Qa/Hi,ft=[[0,0]],Dt=0,Ct=0,vt=0,ut=0;for(let se=0;se<ln;se++){let ce=ra*Math.tanh(c(To[se],Ei[se],nt)/ra);Dt+=H*Math.sin(ce)*.32,Ct+=H*Math.cos(ce),vt=Math.min(vt,Dt),ut=Math.max(ut,Dt),ft.push([Dt,Ct])}let Nt=Co.left+Ka,bt=Math.max(1,Nt-15),Jt=Math.max(1,Ao-Nt-15),he=(1+Math.max(-vt/bt,ut/Jt)**8)**(-1/8),en=4*Math.tanh((F-Ct)/4),Xt=(F-en)/Ct;for(let se of ft)se[0]=Ka+se[0]*he,se[1]*=Xt;let Te="M23.5 0";for(let se=1;se<ln;se++){let[ce,Ve]=ft[se],[Ti,oa]=ft[se+1];Te+=` Q${ce.toFixed(2)} ${Ve.toFixed(2)} ${((ce+Ti)/2).toFixed(2)} ${((Ve+oa)/2).toFixed(2)}`}let[me,ye]=ft[ln];mc.setAttribute("d",Te+` L${me.toFixed(2)} ${ye.toFixed(2)}`),B.style.top=ye-12+"px",B.style.transform=`translateX(${me-Ka}px)`}let B=r("#cord");B.addEventListener("pointerdown",m=>{m.button===0&&(Ee={x:m.clientX,y:m.clientY,dx:0,angle:Ei[ln-1],t:x.targetTime,moved:!1},B.setPointerCapture(m.pointerId),r(".time-area").classList.add("used"),m.preventDefault())}),B.addEventListener("pointermove",m=>{if(!Ee)return;Ee.dx=m.clientX-Ee.x;let D=m.clientY-Ee.y;(Math.abs(D)>3||Math.abs(Ee.dx)>3)&&(Ee.moved=!0),x.targetTime=l(Ee.t+D/Math.min(innerHeight*.28,230))}),B.addEventListener("pointerup",()=>{Ee&&(Ee.moved||(x.targetTime=x.targetTime>.92?0:Math.min(1,(Math.floor(x.targetTime*4)+1)/4)),Ee=null)}),B.addEventListener("lostpointercapture",()=>{Ee=null}),B.addEventListener("keydown",m=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(m.key)&&(m.preventDefault(),m.stopPropagation(),r(".time-area").classList.add("used"),x.targetTime=m.key==="Home"?0:m.key==="End"?1:l(x.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[m.key]))});function q(){x.paused=!x.paused,Y()}function Y(){let m=r("#motion-toggle");m.setAttribute("aria-label",x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),m.title=x.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",m.innerHTML=x.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",q),Y();let z=r("#guide");return r("#guide-open").addEventListener("click",()=>z.showModal()),r(".close-guide").addEventListener("click",()=>z.close()),z.addEventListener("click",m=>{let D=z.getBoundingClientRect();(m.clientX<D.left||m.clientX>D.right||m.clientY<D.top||m.clientY>D.bottom)&&z.close()}),document.addEventListener("keydown",m=>{z.open||(m.key==="Escape"&&ie(),m.target!==B&&(m.target instanceof HTMLInputElement||m.target instanceof HTMLTextAreaElement||m.target.isContentEditable||(m.key==="ArrowRight"&&(m.preventDefault(),ct(x.style+1,1)),m.key==="ArrowLeft"&&(m.preventDefault(),ct(x.style-1,-1)),m.code==="Space"&&m.target===document.body&&(m.preventDefault(),q()))))}),addEventListener("resize",gt),gt(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({...x,styleName:g[x.style].name,weatherName:u[x.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:T,logicalHeight:C})}})}),document.body.classList.add("cel-sea"),Ut=requestAnimationFrame(Wt),()=>{yt=!0,cancelAnimationFrame(Ut)}}function HC({settings:e,setSettings:t}){let n=(i,s)=>st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),st.default.createElement("output",null,e[i].toUpperCase())));return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Lf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>st.default.createElement("div",{className:"tuner-row",key:i},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:h=>{let d=+h.target.value;t(f=>({...f,[i]:d}))}}),st.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&st.default.createElement("small",null,l))),st.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...qa})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function VC({settings:e,setSettings:t}){return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),st.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),st.default.createElement("output",null,e.threadColor.toUpperCase()))),st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),st.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),st.default.createElement("output",null,e.waterColor.toUpperCase()))),If.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>st.default.createElement("div",{className:"tuner-row",key:n},st.default.createElement("label",null,st.default.createElement("span",null,i),st.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(h=>({...h,[n]:c}))}}),st.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),st.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ya})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function GC({settings:e,setSettings:t}){let n=(i,s)=>st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),st.default.createElement("output",null,e[i].toUpperCase())));return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Pf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>st.default.createElement("div",{className:"tuner-row",key:i},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let h=+c.target.value;t(d=>({...d,[i]:h}))}}),st.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),st.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Za})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function kC(){let[e,t]=(0,st.useState)(null),[n,i]=(0,st.useState)(!1),[s,a]=(0,st.useState)(0),[r,o]=(0,st.useState)(hS),[l,c]=(0,st.useState)(null),[h,d]=(0,st.useState)(dS),[f,p]=(0,st.useState)(!1),[v,E]=(0,st.useState)(!1),[g,u]=(0,st.useState)(null),[_,M]=(0,st.useState)(pS),[y,x]=(0,st.useState)(!1),[T,C]=(0,st.useState)(null),[U,A]=(0,st.useState)(vS),[S,L]=(0,st.useState)(!1);return(0,st.useEffect)(()=>{let O;try{O=new Uf,t(O)}catch(X){console.warn("WebGL unavailable; using Canvas fallback.",X),E(!0)}let V;try{V=new Nf,c(V)}catch(X){console.warn("Paper WebGL unavailable.",X),p(!0)}let k;try{k=new Of,u(k)}catch(X){console.warn("Thread WebGL unavailable.",X),x(!0)}let K;try{K=new Bf,C(K)}catch(X){console.warn("Quilling WebGL unavailable.",X),L(!0)}let J=xS(O,V,k,K),at=X=>a(X.detail);return window.addEventListener("sea-style-change",at),()=>{J(),O?.dispose(),V?.dispose(),k?.dispose(),K?.dispose(),window.removeEventListener("sea-style-change",at)}},[]),(0,st.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(Pg,JSON.stringify(r))}catch{}},[e,r]),(0,st.useEffect)(()=>{l&&(l.settings=h);try{localStorage.setItem(Bg,JSON.stringify(h))}catch{}},[l,h]),(0,st.useEffect)(()=>{g&&(g.settings=_);try{localStorage.setItem(zg,JSON.stringify(_))}catch{}},[g,_]),(0,st.useEffect)(()=>{T&&(T.settings=U);try{localStorage.setItem(Fg,JSON.stringify(U))}catch{}},[T,U]),s<0||s>3?null:st.default.createElement("div",{className:"ocean-tuner"},st.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",st.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&st.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?S?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(GC,{settings:U,setSettings:A}):s===2?y?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(VC,{settings:_,setSettings:M}):s===1?f?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(HC,{settings:h,setSettings:d}):st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),v?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(st.default.Fragment,null,st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),st.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:O=>{let V=O.currentTarget.value;o(k=>({...k,outlineColor:V}))},onChange:O=>{let V=O.target.value;o(k=>({...k,outlineColor:V}))}}),st.default.createElement("output",null,r.outlineColor.toUpperCase())),st.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([O,V])=>st.default.createElement("button",{key:O,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${V}`,"aria-pressed":r.outlineColor.toLowerCase()===O,title:V,style:{backgroundColor:O},onClick:()=>o(k=>({...k,outlineColor:O}))})))),Df.map(({key:O,label:V,min:k,max:K,step:J,hint:at,unit:X})=>st.default.createElement("div",{className:"tuner-row",key:O},st.default.createElement("label",null,st.default.createElement("span",null,V),st.default.createElement("input",{type:"range","aria-label":V,min:k,max:K,step:J,value:r[O],onChange:gt=>{let Mt=+gt.target.value;o(dt=>({...dt,[O]:Mt}))}}),st.default.createElement("output",null,X?`${r[O].toFixed(1)} ${X}`:`${Math.round(r[O]*100)}%`)),at&&st.default.createElement("small",null,at))),st.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...fi})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var Hg=document.createElement("div");Hg.id="react-controls";document.querySelector("#voyage").appendChild(Hg);(0,MS.createRoot)(Hg).render(st.default.createElement(kC,null));})();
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
