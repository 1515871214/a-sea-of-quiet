(()=>{var HM=Object.create;var Q0=Object.defineProperty;var VM=Object.getOwnPropertyDescriptor;var kM=Object.getOwnPropertyNames;var GM=Object.getPrototypeOf,XM=Object.prototype.hasOwnProperty;var Ss=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var WM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of kM(t))!XM.call(e,s)&&s!==n&&Q0(e,s,{get:()=>t[s],enumerable:!(i=VM(t,s))||i.enumerable});return e};var j0=(e,t,n)=>(n=e!=null?HM(GM(e)):{},WM(t||!e||!e.__esModule?Q0(n,"default",{value:e,enumerable:!0}):n,e));var ug=Ss(te=>{"use strict";var Yf=Symbol.for("react.transitional.element"),qM=Symbol.for("react.portal"),YM=Symbol.for("react.fragment"),ZM=Symbol.for("react.strict_mode"),KM=Symbol.for("react.profiler"),JM=Symbol.for("react.consumer"),QM=Symbol.for("react.context"),jM=Symbol.for("react.forward_ref"),$M=Symbol.for("react.suspense"),tS=Symbol.for("react.memo"),sg=Symbol.for("react.lazy"),$0=Symbol.iterator;function eS(e){return e===null||typeof e!="object"?null:(e=$0&&e[$0]||e["@@iterator"],typeof e=="function"?e:null)}var ag={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rg=Object.assign,og={};function sr(e,t,n){this.props=e,this.context=t,this.refs=og,this.updater=n||ag}sr.prototype.isReactComponent={};sr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};sr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function lg(){}lg.prototype=sr.prototype;function Zf(e,t,n){this.props=e,this.context=t,this.refs=og,this.updater=n||ag}var Kf=Zf.prototype=new lg;Kf.constructor=Zf;rg(Kf,sr.prototype);Kf.isPureReactComponent=!0;var tg=Array.isArray,Be={H:null,A:null,T:null,S:null,V:null},cg=Object.prototype.hasOwnProperty;function Jf(e,t,n,i,s,a){return n=a.ref,{$$typeof:Yf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function nS(e,t){return Jf(e.type,t,void 0,void 0,void 0,e.props)}function Qf(e){return typeof e=="object"&&e!==null&&e.$$typeof===Yf}function iS(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var eg=/\/+/g;function qf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?iS(""+e.key):t.toString(36)}function ng(){}function sS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ng,ng):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ir(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Yf:case qM:r=!0;break;case sg:return r=e._init,ir(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+qf(e,0):i,tg(s)?(n="",r!=null&&(n=r.replace(eg,"$&/")+"/"),ir(s,t,n,"",function(c){return c})):s!=null&&(Qf(s)&&(s=nS(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(eg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(tg(e))for(var l=0;l<e.length;l++)i=e[l],a=o+qf(i,l),r+=ir(i,t,n,a,s);else if(l=eS(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+qf(i,l++),r+=ir(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return ir(sS(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function bc(e,t,n){if(e==null)return e;var i=[],s=0;return ir(e,i,"","",function(a){return t.call(n,a,s++)}),i}function aS(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ig=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function rS(){}te.Children={map:bc,forEach:function(e,t,n){bc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return bc(e,function(){t++}),t},toArray:function(e){return bc(e,function(t){return t})||[]},only:function(e){if(!Qf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};te.Component=sr;te.Fragment=YM;te.Profiler=KM;te.PureComponent=Zf;te.StrictMode=ZM;te.Suspense=$M;te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Be;te.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Be.H.useMemoCache(e)}};te.cache=function(e){return function(){return e.apply(null,arguments)}};te.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=rg({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!cg.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Jf(e.type,s,void 0,void 0,a,i)};te.createContext=function(e){return e={$$typeof:QM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:JM,_context:e},e};te.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)cg.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Jf(e,a,void 0,void 0,null,s)};te.createRef=function(){return{current:null}};te.forwardRef=function(e){return{$$typeof:jM,render:e}};te.isValidElement=Qf;te.lazy=function(e){return{$$typeof:sg,_payload:{_status:-1,_result:e},_init:aS}};te.memo=function(e,t){return{$$typeof:tS,type:e,compare:t===void 0?null:t}};te.startTransition=function(e){var t=Be.T,n={};Be.T=n;try{var i=e(),s=Be.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(rS,ig)}catch(a){ig(a)}finally{Be.T=t}};te.unstable_useCacheRefresh=function(){return Be.H.useCacheRefresh()};te.use=function(e){return Be.H.use(e)};te.useActionState=function(e,t,n){return Be.H.useActionState(e,t,n)};te.useCallback=function(e,t){return Be.H.useCallback(e,t)};te.useContext=function(e){return Be.H.useContext(e)};te.useDebugValue=function(){};te.useDeferredValue=function(e,t){return Be.H.useDeferredValue(e,t)};te.useEffect=function(e,t,n){var i=Be.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};te.useId=function(){return Be.H.useId()};te.useImperativeHandle=function(e,t,n){return Be.H.useImperativeHandle(e,t,n)};te.useInsertionEffect=function(e,t){return Be.H.useInsertionEffect(e,t)};te.useLayoutEffect=function(e,t){return Be.H.useLayoutEffect(e,t)};te.useMemo=function(e,t){return Be.H.useMemo(e,t)};te.useOptimistic=function(e,t){return Be.H.useOptimistic(e,t)};te.useReducer=function(e,t,n){return Be.H.useReducer(e,t,n)};te.useRef=function(e){return Be.H.useRef(e)};te.useState=function(e){return Be.H.useState(e)};te.useSyncExternalStore=function(e,t,n){return Be.H.useSyncExternalStore(e,t,n)};te.useTransition=function(){return Be.H.useTransition()};te.version="19.1.1"});var Ec=Ss((yR,hg)=>{"use strict";hg.exports=ug()});var Mg=Ss(ze=>{"use strict";function ed(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Tc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Ui(e){return e.length===0?null:e[0]}function wc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Tc(o,n))l<s&&0>Tc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Tc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Tc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ze.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(fg=performance,ze.unstable_now=function(){return fg.now()}):(jf=Date,dg=jf.now(),ze.unstable_now=function(){return jf.now()-dg});var fg,jf,dg,qi=[],bs=[],oS=1,ei=null,gn=3,nd=!1,Po=!1,Bo=!1,id=!1,gg=typeof setTimeout=="function"?setTimeout:null,vg=typeof clearTimeout=="function"?clearTimeout:null,pg=typeof setImmediate<"u"?setImmediate:null;function Ac(e){for(var t=Ui(bs);t!==null;){if(t.callback===null)wc(bs);else if(t.startTime<=e)wc(bs),t.sortIndex=t.expirationTime,ed(qi,t);else break;t=Ui(bs)}}function sd(e){if(Bo=!1,Ac(e),!Po)if(Ui(qi)!==null)Po=!0,rr||(rr=!0,ar());else{var t=Ui(bs);t!==null&&ad(sd,t.startTime-e)}}var rr=!1,zo=-1,yg=5,_g=-1;function xg(){return id?!0:!(ze.unstable_now()-_g<yg)}function $f(){if(id=!1,rr){var e=ze.unstable_now();_g=e;var t=!0;try{t:{Po=!1,Bo&&(Bo=!1,vg(zo),zo=-1),nd=!0;var n=gn;try{e:{for(Ac(e),ei=Ui(qi);ei!==null&&!(ei.expirationTime>e&&xg());){var i=ei.callback;if(typeof i=="function"){ei.callback=null,gn=ei.priorityLevel;var s=i(ei.expirationTime<=e);if(e=ze.unstable_now(),typeof s=="function"){ei.callback=s,Ac(e),t=!0;break e}ei===Ui(qi)&&wc(qi),Ac(e)}else wc(qi);ei=Ui(qi)}if(ei!==null)t=!0;else{var a=Ui(bs);a!==null&&ad(sd,a.startTime-e),t=!1}}break t}finally{ei=null,gn=n,nd=!1}t=void 0}}finally{t?ar():rr=!1}}}var ar;typeof pg=="function"?ar=function(){pg($f)}:typeof MessageChannel<"u"?(td=new MessageChannel,mg=td.port2,td.port1.onmessage=$f,ar=function(){mg.postMessage(null)}):ar=function(){gg($f,0)};var td,mg;function ad(e,t){zo=gg(function(){e(ze.unstable_now())},t)}ze.unstable_IdlePriority=5;ze.unstable_ImmediatePriority=1;ze.unstable_LowPriority=4;ze.unstable_NormalPriority=3;ze.unstable_Profiling=null;ze.unstable_UserBlockingPriority=2;ze.unstable_cancelCallback=function(e){e.callback=null};ze.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):yg=0<e?Math.floor(1e3/e):5};ze.unstable_getCurrentPriorityLevel=function(){return gn};ze.unstable_next=function(e){switch(gn){case 1:case 2:case 3:var t=3;break;default:t=gn}var n=gn;gn=t;try{return e()}finally{gn=n}};ze.unstable_requestPaint=function(){id=!0};ze.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=gn;gn=e;try{return t()}finally{gn=n}};ze.unstable_scheduleCallback=function(e,t,n){var i=ze.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:oS++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,ed(bs,e),Ui(qi)===null&&e===Ui(bs)&&(Bo?(vg(zo),zo=-1):Bo=!0,ad(sd,n-i))):(e.sortIndex=s,ed(qi,e),Po||nd||(Po=!0,rr||(rr=!0,ar()))),e};ze.unstable_shouldYield=xg;ze.unstable_wrapCallback=function(e){var t=gn;return function(){var n=gn;gn=t;try{return e.apply(this,arguments)}finally{gn=n}}}});var bg=Ss((xR,Sg)=>{"use strict";Sg.exports=Mg()});var Tg=Ss(An=>{"use strict";var lS=Ec();function Eg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Es(){}var Tn={d:{f:Es,r:function(){throw Error(Eg(522))},D:Es,C:Es,L:Es,m:Es,X:Es,S:Es,M:Es},p:0,findDOMNode:null},cS=Symbol.for("react.portal");function uS(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:cS,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Fo=lS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Cc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tn;An.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Eg(299));return uS(e,t,null,n)};An.flushSync=function(e){var t=Fo.T,n=Tn.p;try{if(Fo.T=null,Tn.p=2,e)return e()}finally{Fo.T=t,Tn.p=n,Tn.d.f()}};An.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Tn.d.C(e,t))};An.prefetchDNS=function(e){typeof e=="string"&&Tn.d.D(e)};An.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Cc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Tn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Tn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};An.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Cc(t.as,t.crossOrigin);Tn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Tn.d.M(e)};An.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Cc(n,t.crossOrigin);Tn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};An.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Cc(t.as,t.crossOrigin);Tn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Tn.d.m(e)};An.requestFormReset=function(e){Tn.d.r(e)};An.unstable_batchedUpdates=function(e,t){return e(t)};An.useFormState=function(e,t,n){return Fo.H.useFormState(e,t,n)};An.useFormStatus=function(){return Fo.H.useHostTransitionStatus()};An.version="19.1.1"});var Cg=Ss((SR,wg)=>{"use strict";function Ag(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ag)}catch(e){console.error(e)}}Ag(),wg.exports=Tg()});var Dx=Ss(Ju=>{"use strict";var nn=bg(),Jv=Ec(),hS=Cg();function rt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Al(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function jv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Rg(e){if(Al(e)!==e)throw Error(rt(188))}function fS(e){var t=e.alternate;if(!t){if(t=Al(e),t===null)throw Error(rt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return Rg(s),e;if(a===i)return Rg(s),t;a=a.sibling}throw Error(rt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(rt(189))}}if(n.alternate!==i)throw Error(rt(190))}if(n.tag!==3)throw Error(rt(188));return n.stateNode.current===n?e:t}function $v(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=$v(e),t!==null)return t;e=e.sibling}return null}var Oe=Object.assign,dS=Symbol.for("react.element"),Rc=Symbol.for("react.transitional.element"),Zo=Symbol.for("react.portal"),dr=Symbol.for("react.fragment"),ty=Symbol.for("react.strict_mode"),Bd=Symbol.for("react.profiler"),pS=Symbol.for("react.provider"),ey=Symbol.for("react.consumer"),Qi=Symbol.for("react.context"),Lp=Symbol.for("react.forward_ref"),zd=Symbol.for("react.suspense"),Fd=Symbol.for("react.suspense_list"),Np=Symbol.for("react.memo"),ws=Symbol.for("react.lazy");Symbol.for("react.scope");var Hd=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var mS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var Dg=Symbol.iterator;function Ho(e){return e===null||typeof e!="object"?null:(e=Dg&&e[Dg]||e["@@iterator"],typeof e=="function"?e:null)}var gS=Symbol.for("react.client.reference");function Vd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===gS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case dr:return"Fragment";case Bd:return"Profiler";case ty:return"StrictMode";case zd:return"Suspense";case Fd:return"SuspenseList";case Hd:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Zo:return"Portal";case Qi:return(e.displayName||"Context")+".Provider";case ey:return(e._context.displayName||"Context")+".Consumer";case Lp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Np:return t=e.displayName||null,t!==null?t:Vd(e.type)||"Memo";case ws:t=e._payload,e=e._init;try{return Vd(e(t))}catch{}}return null}var Ko=Array.isArray,qt=Jv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=hS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,va={pending:!1,data:null,method:null,action:null},kd=[],pr=-1;function zi(e){return{current:e}}function cn(e){0>pr||(e.current=kd[pr],kd[pr]=null,pr--)}function He(e,t){pr++,kd[pr]=e.current,e.current=t}var Oi=zi(null),fl=zi(null),Bs=zi(null),au=zi(null);function ru(e,t){switch(He(Bs,t),He(fl,e),He(Oi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Pv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Pv(t),e=yx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}cn(Oi),He(Oi,e)}function Nr(){cn(Oi),cn(fl),cn(Bs)}function Gd(e){e.memoizedState!==null&&He(au,e);var t=Oi.current,n=yx(t,e.type);t!==n&&(He(fl,e),He(Oi,n))}function ou(e){fl.current===e&&(cn(Oi),cn(fl)),au.current===e&&(cn(au),Sl._currentValue=va)}var Xd=Object.prototype.hasOwnProperty,Ip=nn.unstable_scheduleCallback,rd=nn.unstable_cancelCallback,vS=nn.unstable_shouldYield,yS=nn.unstable_requestPaint,Pi=nn.unstable_now,_S=nn.unstable_getCurrentPriorityLevel,ny=nn.unstable_ImmediatePriority,iy=nn.unstable_UserBlockingPriority,lu=nn.unstable_NormalPriority,xS=nn.unstable_LowPriority,sy=nn.unstable_IdlePriority,MS=nn.log,SS=nn.unstable_setDisableYieldValue,wl=null,Wn=null;function Ns(e){if(typeof MS=="function"&&SS(e),Wn&&typeof Wn.setStrictMode=="function")try{Wn.setStrictMode(wl,e)}catch{}}var qn=Math.clz32?Math.clz32:TS,bS=Math.log,ES=Math.LN2;function TS(e){return e>>>=0,e===0?32:31-(bS(e)/ES|0)|0}var Dc=256,Uc=4194304;function pa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ou(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=pa(i):(r&=o,r!==0?s=pa(r):n||(n=o&~e,n!==0&&(s=pa(n))))):(o=i&~a,o!==0?s=pa(o):r!==0?s=pa(r):n||(n=i&~e,n!==0&&(s=pa(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Cl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function AS(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ay(){var e=Dc;return Dc<<=1,(Dc&4194048)===0&&(Dc=256),e}function ry(){var e=Uc;return Uc<<=1,(Uc&62914560)===0&&(Uc=4194304),e}function od(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Rl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-qn(n),d=1<<h;o[h]=0,l[h]=-1;var f=c[h];if(f!==null)for(c[h]=null,h=0;h<f.length;h++){var p=f[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&oy(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function oy(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-qn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function ly(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-qn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Op(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Pp(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cy(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:Cx(e.type))}function CS(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Zs=Math.random().toString(36).slice(2),vn="__reactFiber$"+Zs,On="__reactProps$"+Zs,Xr="__reactContainer$"+Zs,Wd="__reactEvents$"+Zs,RS="__reactListeners$"+Zs,DS="__reactHandles$"+Zs,Ug="__reactResources$"+Zs,Dl="__reactMarker$"+Zs;function Bp(e){delete e[vn],delete e[On],delete e[Wd],delete e[RS],delete e[DS]}function mr(e){var t=e[vn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Xr]||n[vn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Fv(e);e!==null;){if(n=e[vn])return n;e=Fv(e)}return t}e=n,n=e.parentNode}return null}function Wr(e){if(e=e[vn]||e[Xr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Jo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(rt(33))}function Tr(e){var t=e[Ug];return t||(t=e[Ug]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function on(e){e[Dl]=!0}var uy=new Set,hy={};function Ca(e,t){Ir(e,t),Ir(e+"Capture",t)}function Ir(e,t){for(hy[e]=t,e=0;e<t.length;e++)uy.add(t[e])}var US=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Lg={},Ng={};function LS(e){return Xd.call(Ng,e)?!0:Xd.call(Lg,e)?!1:US.test(e)?Ng[e]=!0:(Lg[e]=!0,!1)}function qc(e,t,n){if(LS(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Lc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function Yi(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var ld,Ig;function ur(e){if(ld===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ld=t&&t[1]||"",Ig=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ld+e+Ig}var cd=!1;function ud(e,t){if(!e||cd)return"";cd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var f=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){f=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){f=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=s);break}}}finally{cd=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ur(n):""}function NS(e){switch(e.tag){case 26:case 27:case 5:return ur(e.type);case 16:return ur("Lazy");case 13:return ur("Suspense");case 19:return ur("SuspenseList");case 0:case 15:return ud(e.type,!1);case 11:return ud(e.type.render,!1);case 1:return ud(e.type,!0);case 31:return ur("Activity");default:return""}}function Og(e){try{var t="";do t+=NS(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ii(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function IS(e){var t=fy(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function cu(e){e._valueTracker||(e._valueTracker=IS(e))}function dy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=fy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function uu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var OS=/[\n"\\]/g;function ri(e){return e.replace(OS,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function qd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ii(t)):e.value!==""+ii(t)&&(e.value=""+ii(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Yd(e,r,ii(t)):n!=null?Yd(e,r,ii(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ii(o):e.removeAttribute("name")}function py(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+ii(n):"",t=t!=null?""+ii(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Yd(e,t,n){t==="number"&&uu(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Ar(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ii(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function my(e,t,n){if(t!=null&&(t=""+ii(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ii(n):""}function gy(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(rt(92));if(Ko(i)){if(1<i.length)throw Error(rt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ii(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Or(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var PS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pg(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||PS.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function vy(e,t,n){if(t!=null&&typeof t!="object")throw Error(rt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&Pg(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&Pg(e,a,t[a])}function zp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var BS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yc(e){return zS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Zd=null;function Fp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gr=null,wr=null;function Bg(e){var t=Wr(e);if(t&&(e=t.stateNode)){var n=e[On]||null;t:switch(e=t.stateNode,t.type){case"input":if(qd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ri(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[On]||null;if(!s)throw Error(rt(90));qd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&dy(i)}break t;case"textarea":my(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Ar(e,!!n.multiple,t,!1)}}}var hd=!1;function yy(e,t,n){if(hd)return e(t,n);hd=!0;try{var i=e(t);return i}finally{if(hd=!1,(gr!==null||wr!==null)&&(Wu(),gr&&(t=gr,e=wr,wr=gr=null,Bg(t),e)))for(t=0;t<e.length;t++)Bg(e[t])}}function dl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[On]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(rt(231,t,typeof n));return n}var ss=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Kd=!1;if(ss)try{or={},Object.defineProperty(or,"passive",{get:function(){Kd=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{Kd=!1}var or,Is=null,Hp=null,Zc=null;function _y(){if(Zc)return Zc;var e,t=Hp,n=t.length,i,s="value"in Is?Is.value:Is.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Zc=s.slice(e,1<i?1-i:void 0)}function Kc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Nc(){return!0}function zg(){return!1}function Pn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Nc:zg,this.isPropagationStopped=zg,this}return Oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Nc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Nc)},persist:function(){},isPersistent:Nc}),t}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pu=Pn(Ra),Ul=Oe({},Ra,{view:0,detail:0}),FS=Pn(Ul),fd,dd,Vo,Bu=Oe({},Ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Vo&&(Vo&&e.type==="mousemove"?(fd=e.screenX-Vo.screenX,dd=e.screenY-Vo.screenY):dd=fd=0,Vo=e),fd)},movementY:function(e){return"movementY"in e?e.movementY:dd}}),Fg=Pn(Bu),HS=Oe({},Bu,{dataTransfer:0}),VS=Pn(HS),kS=Oe({},Ul,{relatedTarget:0}),pd=Pn(kS),GS=Oe({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),XS=Pn(GS),WS=Oe({},Ra,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),qS=Pn(WS),YS=Oe({},Ra,{data:0}),Hg=Pn(YS),ZS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function QS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=JS[e])?!!t[e]:!1}function Vp(){return QS}var jS=Oe({},Ul,{key:function(e){if(e.key){var t=ZS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Kc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?KS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vp,charCode:function(e){return e.type==="keypress"?Kc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Kc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$S=Pn(jS),tb=Oe({},Bu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vg=Pn(tb),eb=Oe({},Ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vp}),nb=Pn(eb),ib=Oe({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),sb=Pn(ib),ab=Oe({},Bu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rb=Pn(ab),ob=Oe({},Ra,{newState:0,oldState:0}),lb=Pn(ob),cb=[9,13,27,32],kp=ss&&"CompositionEvent"in window,jo=null;ss&&"documentMode"in document&&(jo=document.documentMode);var ub=ss&&"TextEvent"in window&&!jo,xy=ss&&(!kp||jo&&8<jo&&11>=jo),kg=" ",Gg=!1;function My(e,t){switch(e){case"keyup":return cb.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function hb(e,t){switch(e){case"compositionend":return Sy(t);case"keypress":return t.which!==32?null:(Gg=!0,kg);case"textInput":return e=t.data,e===kg&&Gg?null:e;default:return null}}function fb(e,t){if(vr)return e==="compositionend"||!kp&&My(e,t)?(e=_y(),Zc=Hp=Is=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xy&&t.locale!=="ko"?null:t.data;default:return null}}var db={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Xg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!db[e.type]:t==="textarea"}function by(e,t,n,i){gr?wr?wr.push(i):wr=[i]:gr=i,t=Cu(t,"onChange"),0<t.length&&(n=new Pu("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var $o=null,pl=null;function pb(e){mx(e,0)}function zu(e){var t=Jo(e);if(dy(t))return e}function Wg(e,t){if(e==="change")return t}var Ey=!1;ss&&(ss?(Oc="oninput"in document,Oc||(md=document.createElement("div"),md.setAttribute("oninput","return;"),Oc=typeof md.oninput=="function"),Ic=Oc):Ic=!1,Ey=Ic&&(!document.documentMode||9<document.documentMode));var Ic,Oc,md;function qg(){$o&&($o.detachEvent("onpropertychange",Ty),pl=$o=null)}function Ty(e){if(e.propertyName==="value"&&zu(pl)){var t=[];by(t,pl,e,Fp(e)),yy(pb,t)}}function mb(e,t,n){e==="focusin"?(qg(),$o=t,pl=n,$o.attachEvent("onpropertychange",Ty)):e==="focusout"&&qg()}function gb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zu(pl)}function vb(e,t){if(e==="click")return zu(t)}function yb(e,t){if(e==="input"||e==="change")return zu(t)}function _b(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kn=typeof Object.is=="function"?Object.is:_b;function ml(e,t){if(Kn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Xd.call(t,s)||!Kn(e[s],t[s]))return!1}return!0}function Yg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zg(e,t){var n=Yg(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Yg(n)}}function Ay(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ay(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=uu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=uu(e.document)}return t}function Gp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var xb=ss&&"documentMode"in document&&11>=document.documentMode,yr=null,Jd=null,tl=null,Qd=!1;function Kg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qd||yr==null||yr!==uu(i)||(i=yr,"selectionStart"in i&&Gp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),tl&&ml(tl,i)||(tl=i,i=Cu(Jd,"onSelect"),0<i.length&&(t=new Pu("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=yr)))}function da(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var _r={animationend:da("Animation","AnimationEnd"),animationiteration:da("Animation","AnimationIteration"),animationstart:da("Animation","AnimationStart"),transitionrun:da("Transition","TransitionRun"),transitionstart:da("Transition","TransitionStart"),transitioncancel:da("Transition","TransitionCancel"),transitionend:da("Transition","TransitionEnd")},gd={},Cy={};ss&&(Cy=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Da(e){if(gd[e])return gd[e];if(!_r[e])return e;var t=_r[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Cy)return gd[e]=t[n];return e}var Ry=Da("animationend"),Dy=Da("animationiteration"),Uy=Da("animationstart"),Mb=Da("transitionrun"),Sb=Da("transitionstart"),bb=Da("transitioncancel"),Ly=Da("transitionend"),Ny=new Map,jd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jd.push("scrollEnd");function Mi(e,t){Ny.set(e,t),Ca(t,[e])}var Jg=new WeakMap;function oi(e,t){if(typeof e=="object"&&e!==null){var n=Jg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Og(t)},Jg.set(e,t),t)}return{value:e,source:t,stack:Og(t)}}var ni=[],xr=0,Xp=0;function Fu(){for(var e=xr,t=Xp=xr=0;t<e;){var n=ni[t];ni[t++]=null;var i=ni[t];ni[t++]=null;var s=ni[t];ni[t++]=null;var a=ni[t];if(ni[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Iy(n,s,a)}}function Hu(e,t,n,i){ni[xr++]=e,ni[xr++]=t,ni[xr++]=n,ni[xr++]=i,Xp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Wp(e,t,n,i){return Hu(e,t,n,i),hu(e)}function qr(e,t){return Hu(e,null,null,t),hu(e)}function Iy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-qn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function hu(e){if(50<ul)throw ul=0,_p=null,Error(rt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Mr={};function Eb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(e,t,n,i){return new Eb(e,t,n,i)}function qp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ns(e,t){var n=e.alternate;return n===null?(n=Xn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Oy(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Jc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")qp(e)&&(r=1);else if(typeof e=="string")r=EE(e,n,Oi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Hd:return e=Xn(31,n,t,s),e.elementType=Hd,e.lanes=a,e;case dr:return ya(n.children,s,a,t);case ty:r=8,s|=24;break;case Bd:return e=Xn(12,n,t,s|2),e.elementType=Bd,e.lanes=a,e;case zd:return e=Xn(13,n,t,s),e.elementType=zd,e.lanes=a,e;case Fd:return e=Xn(19,n,t,s),e.elementType=Fd,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case pS:case Qi:r=10;break t;case ey:r=9;break t;case Lp:r=11;break t;case Np:r=14;break t;case ws:r=16,i=null;break t}r=29,n=Error(rt(130,e===null?"null":typeof e,"")),i=null}return t=Xn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function ya(e,t,n,i){return e=Xn(7,e,i,t),e.lanes=n,e}function vd(e,t,n){return e=Xn(6,e,null,t),e.lanes=n,e}function yd(e,t,n){return t=Xn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Sr=[],br=0,fu=null,du=0,si=[],ai=0,_a=null,ji=1,$i="";function ma(e,t){Sr[br++]=du,Sr[br++]=fu,fu=e,du=t}function Py(e,t,n){si[ai++]=ji,si[ai++]=$i,si[ai++]=_a,_a=e;var i=ji;e=$i;var s=32-qn(i)-1;i&=~(1<<s),n+=1;var a=32-qn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,ji=1<<32-qn(t)+s|n<<s|i,$i=a+e}else ji=1<<a|n<<s|i,$i=e}function Yp(e){e.return!==null&&(ma(e,1),Py(e,1,0))}function Zp(e){for(;e===fu;)fu=Sr[--br],Sr[br]=null,du=Sr[--br],Sr[br]=null;for(;e===_a;)_a=si[--ai],si[ai]=null,$i=si[--ai],si[ai]=null,ji=si[--ai],si[ai]=null}var wn=null,Xe=null,ge=!1,xa=null,Ni=!1,$d=Error(rt(519));function Ea(e){var t=Error(rt(418,""));throw gl(oi(t,e)),$d}function Qg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[vn]=e,t[On]=i,n){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(n=0;n<_l.length;n++)ae(_l[n],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),py(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),cu(t);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),gy(t,i.value,i.defaultValue,i.children),cu(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||vx(t.textContent,n)?(i.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),i.onScroll!=null&&ae("scroll",t),i.onScrollEnd!=null&&ae("scrollend",t),i.onClick!=null&&(t.onclick=Zu),t=!0):t=!1,t||Ea(e)}function jg(e){for(wn=e.return;wn;)switch(wn.tag){case 5:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:wn=wn.return}}function ko(e){if(e!==wn)return!1;if(!ge)return jg(e),ge=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Tp(e.type,e.memoizedProps)),n=!n),n&&Xe&&Ea(e),jg(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(rt(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Xe=xi(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Xe=null}}else t===27?(t=Xe,Ks(e.type)?(e=Cp,Cp=null,Xe=e):Xe=t):Xe=wn?xi(e.stateNode.nextSibling):null;return!0}function Ll(){Xe=wn=null,ge=!1}function $g(){var e=xa;return e!==null&&(In===null?In=e:In.push.apply(In,e),xa=null),e}function gl(e){xa===null?xa=[e]:xa.push(e)}var tp=zi(null),Ua=null,ts=null;function Rs(e,t,n){He(tp,t._currentValue),t._currentValue=n}function is(e){e._currentValue=tp.current,cn(tp)}function ep(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function np(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),ep(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(rt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),ep(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Nl(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(rt(387));if(r=r.memoizedProps,r!==null){var o=s.type;Kn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===au.current){if(r=s.alternate,r===null)throw Error(rt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Sl):e=[Sl])}s=s.return}e!==null&&np(t,e,n,i),t.flags|=262144}function pu(e){for(e=e.firstContext;e!==null;){if(!Kn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){Ua=e,ts=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return By(Ua,e)}function Pc(e,t){return Ua===null&&Ta(e),By(e,t)}function By(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ts===null){if(e===null)throw Error(rt(308));ts=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ts=ts.next=t;return n}var Tb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Ab=nn.unstable_scheduleCallback,wb=nn.unstable_NormalPriority,tn={$$typeof:Qi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kp(){return{controller:new Tb,data:new Map,refCount:0}}function Il(e){e.refCount--,e.refCount===0&&Ab(wb,function(){e.controller.abort()})}var el=null,ip=0,Pr=0,Cr=null;function Cb(e,t){if(el===null){var n=el=[];ip=0,Pr=ym(),Cr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return ip++,t.then(tv,tv),t}function tv(){if(--ip===0&&el!==null){Cr!==null&&(Cr.status="fulfilled");var e=el;el=null,Pr=0,Cr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Rb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ev=qt.S;qt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&Cb(e,t),ev!==null&&ev(e,t)};var Ma=zi(null);function Jp(){var e=Ma.current;return e!==null?e:Ne.pooledCache}function Qc(e,t){t===null?He(Ma,Ma.current):He(Ma,t.pool)}function zy(){var e=Jp();return e===null?null:{parent:tn._currentValue,pool:e}}var Ol=Error(rt(460)),Fy=Error(rt(474)),Vu=Error(rt(542)),sp={then:function(){}};function nv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Bc(){}function Hy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Bc,Bc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sv(e),e;default:if(typeof t.status=="string")t.then(Bc,Bc);else{if(e=Ne,e!==null&&100<e.shellSuspendCounter)throw Error(rt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,sv(e),e}throw nl=t,Ol}}var nl=null;function iv(){if(nl===null)throw Error(rt(459));var e=nl;return nl=null,e}function sv(e){if(e===Ol||e===Vu)throw Error(rt(483))}var Cs=!1;function Qp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ap(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function zs(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fs(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(be&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=hu(e),Iy(e,null,n),t}return Hu(e,i,t,n),hu(e)}function il(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ly(e,n)}}function _d(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var rp=!1;function sl(){if(rp){var e=Cr;if(e!==null)throw e}}function al(e,t,n,i){rp=!1;var s=e.updateQueue;Cs=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(ue&f)===f:(i&f)===f){f!==0&&f===Pr&&(rp=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var g=e,S=o;f=t;var m=n;switch(S.tag){case 1:if(g=S.payload,typeof g=="function"){d=g.call(m,d,f);break t}d=g;break t;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,f=typeof g=="function"?g.call(m,d,f):g,f==null)break t;d=Oe({},d,f);break t;case 2:Cs=!0}}f=o.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),Ys|=r,e.lanes=r,e.memoizedState=d}}function Vy(e,t){if(typeof e!="function")throw Error(rt(191,e));e.call(t)}function ky(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Vy(n[e],t)}var Br=zi(null),mu=zi(0);function av(e,t){e=os,He(mu,e),He(Br,t),os=e|t.baseLanes}function op(){He(mu,os),He(Br,Br.current)}function jp(){os=mu.current,cn(Br),cn(mu)}var Ws=0,ie=null,Ce=null,Je=null,gu=!1,Rr=!1,Aa=!1,vu=0,vl=0,Dr=null,Db=0;function qe(){throw Error(rt(321))}function $p(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Kn(e[n],t[n]))return!1;return!0}function tm(e,t,n,i,s,a){return Ws=a,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qt.H=e===null||e.memoizedState===null?__:x_,Aa=!1,a=n(i,s),Aa=!1,Rr&&(a=Xy(t,n,i,s)),Gy(e),a}function Gy(e){qt.H=yu;var t=Ce!==null&&Ce.next!==null;if(Ws=0,Je=Ce=ie=null,gu=!1,vl=0,Dr=null,t)throw Error(rt(300));e===null||ln||(e=e.dependencies,e!==null&&pu(e)&&(ln=!0))}function Xy(e,t,n,i){ie=e;var s=0;do{if(Rr&&(Dr=null),vl=0,Rr=!1,25<=s)throw Error(rt(301));if(s+=1,Je=Ce=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}qt.H=Bb,a=t(n,i)}while(Rr);return a}function Ub(){var e=qt.H,t=e.useState()[0];return t=typeof t.then=="function"?Pl(t):t,e=e.useState()[0],(Ce!==null?Ce.memoizedState:null)!==e&&(ie.flags|=1024),t}function em(){var e=vu!==0;return vu=0,e}function nm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function im(e){if(gu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}gu=!1}Ws=0,Je=Ce=ie=null,Rr=!1,vl=vu=0,Dr=null}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?ie.memoizedState=Je=e:Je=Je.next=e,Je}function Qe(){if(Ce===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=Ce.next;var t=Je===null?ie.memoizedState:Je.next;if(t!==null)Je=t,Ce=e;else{if(e===null)throw ie.alternate===null?Error(rt(467)):Error(rt(310));Ce=e,e={memoizedState:Ce.memoizedState,baseState:Ce.baseState,baseQueue:Ce.baseQueue,queue:Ce.queue,next:null},Je===null?ie.memoizedState=Je=e:Je=Je.next=e}return Je}function sm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pl(e){var t=vl;return vl+=1,Dr===null&&(Dr=[]),e=Hy(Dr,e,t),t=ie,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,qt.H=t===null||t.memoizedState===null?__:x_),e}function ku(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Pl(e);if(e.$$typeof===Qi)return yn(e)}throw Error(rt(438,String(e)))}function am(e){var t=null,n=ie.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=ie.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=sm(),ie.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=mS;return t.index++,n}function as(e,t){return typeof t=="function"?t(e):t}function jc(e){var t=Qe();return rm(t,Ce,e)}function rm(e,t,n){var i=e.queue;if(i===null)throw Error(rt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ue&d)===d:(Ws&d)===d){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Pr&&(h=!0);else if((Ws&f)===f){c=c.next,f===Pr&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,ie.lanes|=f,Ys|=f;d=c.action,Aa&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,ie.lanes|=d,Ys|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Kn(a,e.memoizedState)&&(ln=!0,h&&(n=Cr,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function xd(e){var t=Qe(),n=t.queue;if(n===null)throw Error(rt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Kn(a,t.memoizedState)||(ln=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Wy(e,t,n){var i=ie,s=Qe(),a=ge;if(a){if(n===void 0)throw Error(rt(407));n=n()}else n=t();var r=!Kn((Ce||s).memoizedState,n);r&&(s.memoizedState=n,ln=!0),s=s.queue;var o=Zy.bind(null,i,s,e);if(Bl(2048,8,o,[e]),s.getSnapshot!==t||r||Je!==null&&Je.memoizedState.tag&1){if(i.flags|=2048,zr(9,Gu(),Yy.bind(null,i,s,n,t),null),Ne===null)throw Error(rt(349));a||(Ws&124)!==0||qy(i,t,n)}return n}function qy(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t=sm(),ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Yy(e,t,n,i){t.value=n,t.getSnapshot=i,Ky(t)&&Jy(e)}function Zy(e,t,n){return n(function(){Ky(t)&&Jy(e)})}function Ky(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Kn(e,n)}catch{return!0}}function Jy(e){var t=qr(e,2);t!==null&&Zn(t,e,2)}function lp(e){var t=Ln();if(typeof e=="function"){var n=e;if(e=n(),Aa){Ns(!0);try{n()}finally{Ns(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:as,lastRenderedState:e},t}function Qy(e,t,n,i){return e.baseState=n,rm(e,Ce,typeof i=="function"?i:as)}function Lb(e,t,n,i,s){if(Xu(e))throw Error(rt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};qt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,jy(t,a)):(a.next=n.next,t.pending=n.next=a)}}function jy(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=qt.T,r={};qt.T=r;try{var o=n(s,i),l=qt.S;l!==null&&l(r,o),rv(e,t,o)}catch(c){cp(e,t,c)}finally{qt.T=a}}else try{a=n(s,i),rv(e,t,a)}catch(c){cp(e,t,c)}}function rv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){ov(e,t,i)},function(i){return cp(e,t,i)}):ov(e,t,n)}function ov(e,t,n){t.status="fulfilled",t.value=n,$y(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,jy(e,n)))}function cp(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,$y(t),t=t.next;while(t!==i)}e.action=null}function $y(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function t_(e,t){return t}function lv(e,t){if(ge){var n=Ne.formState;if(n!==null){t:{var i=ie;if(ge){if(Xe){e:{for(var s=Xe,a=Ni;s.nodeType!==8;){if(!a){s=null;break e}if(s=xi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Xe=xi(s.nextSibling),i=s.data==="F!";break t}}Ea(i)}i=!1}i&&(t=n[0])}}return n=Ln(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t_,lastRenderedState:t},n.queue=i,n=g_.bind(null,ie,i),i.dispatch=n,i=lp(!1),a=um.bind(null,ie,!1,i.queue),i=Ln(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Lb.bind(null,ie,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function cv(e){var t=Qe();return e_(t,Ce,e)}function e_(e,t,n){if(t=rm(e,t,t_)[0],e=jc(as)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Pl(t)}catch(r){throw r===Ol?Vu:r}else i=t;t=Qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(ie.flags|=2048,zr(9,Gu(),Nb.bind(null,s,n),null)),[i,a,e]}function Nb(e,t){e.action=t}function uv(e){var t=Qe(),n=Ce;if(n!==null)return e_(t,n,e);Qe(),t=t.memoizedState,n=Qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function zr(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=ie.updateQueue,t===null&&(t=sm(),ie.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Gu(){return{destroy:void 0,resource:void 0}}function n_(){return Qe().memoizedState}function $c(e,t,n,i){var s=Ln();i=i===void 0?null:i,ie.flags|=e,s.memoizedState=zr(1|t,Gu(),n,i)}function Bl(e,t,n,i){var s=Qe();i=i===void 0?null:i;var a=s.memoizedState.inst;Ce!==null&&i!==null&&$p(i,Ce.memoizedState.deps)?s.memoizedState=zr(t,a,n,i):(ie.flags|=e,s.memoizedState=zr(1|t,a,n,i))}function hv(e,t){$c(8390656,8,e,t)}function i_(e,t){Bl(2048,8,e,t)}function s_(e,t){return Bl(4,2,e,t)}function a_(e,t){return Bl(4,4,e,t)}function r_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function o_(e,t,n){n=n!=null?n.concat([e]):null,Bl(4,4,r_.bind(null,t,e),n)}function om(){}function l_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&$p(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function c_(e,t){var n=Qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&$p(t,i[1]))return i[0];if(i=e(),Aa){Ns(!0);try{e()}finally{Ns(!1)}}return n.memoizedState=[i,t],i}function lm(e,t,n){return n===void 0||(Ws&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=$_(),ie.lanes|=e,Ys|=e,n)}function u_(e,t,n,i){return Kn(n,t)?n:Br.current!==null?(e=lm(e,n,i),Kn(e,t)||(ln=!0),e):(Ws&42)===0?(ln=!0,e.memoizedState=n):(e=$_(),ie.lanes|=e,Ys|=e,t)}function h_(e,t,n,i,s){var a=ve.p;ve.p=a!==0&&8>a?a:8;var r=qt.T,o={};qt.T=o,um(e,!1,t,n);try{var l=s(),c=qt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=Rb(l,i);rl(e,t,h,Yn(e))}else rl(e,t,i,Yn(e))}catch(d){rl(e,t,{then:function(){},status:"rejected",reason:d},Yn())}finally{ve.p=a,qt.T=r}}function Ib(){}function up(e,t,n,i){if(e.tag!==5)throw Error(rt(476));var s=f_(e).queue;h_(e,s,t,va,n===null?Ib:function(){return d_(e),n(i)})}function f_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:va,baseState:va,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:as,lastRenderedState:va},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:as,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function d_(e){var t=f_(e).next.queue;rl(e,t,{},Yn())}function cm(){return yn(Sl)}function p_(){return Qe().memoizedState}function m_(){return Qe().memoizedState}function Ob(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Yn();e=zs(n);var i=Fs(t,e,n);i!==null&&(Zn(i,t,n),il(i,t,n)),t={cache:Kp()},e.payload=t;return}t=t.return}}function Pb(e,t,n){var i=Yn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Xu(e)?v_(t,n):(n=Wp(e,t,n,i),n!==null&&(Zn(n,e,i),y_(n,t,i)))}function g_(e,t,n){var i=Yn();rl(e,t,n,i)}function rl(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Xu(e))v_(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Kn(o,r))return Hu(e,t,s,0),Ne===null&&Fu(),!1}catch{}finally{}if(n=Wp(e,t,s,i),n!==null)return Zn(n,e,i),y_(n,t,i),!0}return!1}function um(e,t,n,i){if(i={lane:2,revertLane:ym(),action:i,hasEagerState:!1,eagerState:null,next:null},Xu(e)){if(t)throw Error(rt(479))}else t=Wp(e,n,i,2),t!==null&&Zn(t,e,2)}function Xu(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function v_(e,t){Rr=gu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function y_(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ly(e,n)}}var yu={readContext:yn,use:ku,useCallback:qe,useContext:qe,useEffect:qe,useImperativeHandle:qe,useLayoutEffect:qe,useInsertionEffect:qe,useMemo:qe,useReducer:qe,useRef:qe,useState:qe,useDebugValue:qe,useDeferredValue:qe,useTransition:qe,useSyncExternalStore:qe,useId:qe,useHostTransitionStatus:qe,useFormState:qe,useActionState:qe,useOptimistic:qe,useMemoCache:qe,useCacheRefresh:qe},__={readContext:yn,use:ku,useCallback:function(e,t){return Ln().memoizedState=[e,t===void 0?null:t],e},useContext:yn,useEffect:hv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,$c(4194308,4,r_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $c(4194308,4,e,t)},useInsertionEffect:function(e,t){$c(4,2,e,t)},useMemo:function(e,t){var n=Ln();t=t===void 0?null:t;var i=e();if(Aa){Ns(!0);try{e()}finally{Ns(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Ln();if(n!==void 0){var s=n(t);if(Aa){Ns(!0);try{n(t)}finally{Ns(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Pb.bind(null,ie,e),[i.memoizedState,e]},useRef:function(e){var t=Ln();return e={current:e},t.memoizedState=e},useState:function(e){e=lp(e);var t=e.queue,n=g_.bind(null,ie,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:om,useDeferredValue:function(e,t){var n=Ln();return lm(n,e,t)},useTransition:function(){var e=lp(!1);return e=h_.bind(null,ie,e.queue,!0,!1),Ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=ie,s=Ln();if(ge){if(n===void 0)throw Error(rt(407));n=n()}else{if(n=t(),Ne===null)throw Error(rt(349));(ue&124)!==0||qy(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,hv(Zy.bind(null,i,a,e),[e]),i.flags|=2048,zr(9,Gu(),Yy.bind(null,i,a,n,t),null),n},useId:function(){var e=Ln(),t=Ne.identifierPrefix;if(ge){var n=$i,i=ji;n=(i&~(1<<32-qn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=vu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=Db++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:cm,useFormState:lv,useActionState:lv,useOptimistic:function(e){var t=Ln();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=um.bind(null,ie,!0,n),n.dispatch=t,[e,t]},useMemoCache:am,useCacheRefresh:function(){return Ln().memoizedState=Ob.bind(null,ie)}},x_={readContext:yn,use:ku,useCallback:l_,useContext:yn,useEffect:i_,useImperativeHandle:o_,useInsertionEffect:s_,useLayoutEffect:a_,useMemo:c_,useReducer:jc,useRef:n_,useState:function(){return jc(as)},useDebugValue:om,useDeferredValue:function(e,t){var n=Qe();return u_(n,Ce.memoizedState,e,t)},useTransition:function(){var e=jc(as)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Pl(e),t]},useSyncExternalStore:Wy,useId:p_,useHostTransitionStatus:cm,useFormState:cv,useActionState:cv,useOptimistic:function(e,t){var n=Qe();return Qy(n,Ce,e,t)},useMemoCache:am,useCacheRefresh:m_},Bb={readContext:yn,use:ku,useCallback:l_,useContext:yn,useEffect:i_,useImperativeHandle:o_,useInsertionEffect:s_,useLayoutEffect:a_,useMemo:c_,useReducer:xd,useRef:n_,useState:function(){return xd(as)},useDebugValue:om,useDeferredValue:function(e,t){var n=Qe();return Ce===null?lm(n,e,t):u_(n,Ce.memoizedState,e,t)},useTransition:function(){var e=xd(as)[0],t=Qe().memoizedState;return[typeof e=="boolean"?e:Pl(e),t]},useSyncExternalStore:Wy,useId:p_,useHostTransitionStatus:cm,useFormState:uv,useActionState:uv,useOptimistic:function(e,t){var n=Qe();return Ce!==null?Qy(n,Ce,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:am,useCacheRefresh:m_},Ur=null,yl=0;function zc(e){var t=yl;return yl+=1,Ur===null&&(Ur=[]),Hy(Ur,e,t)}function Go(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Fc(e,t){throw t.$$typeof===dS?Error(rt(525)):(e=Object.prototype.toString.call(t),Error(rt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function fv(e){var t=e._init;return t(e._payload)}function M_(e){function t(u,y){if(e){var M=u.deletions;M===null?(u.deletions=[y],u.flags|=16):M.push(y)}}function n(u,y){if(!e)return null;for(;y!==null;)t(u,y),y=y.sibling;return null}function i(u){for(var y=new Map;u!==null;)u.key!==null?y.set(u.key,u):y.set(u.index,u),u=u.sibling;return y}function s(u,y){return u=ns(u,y),u.index=0,u.sibling=null,u}function a(u,y,M){return u.index=M,e?(M=u.alternate,M!==null?(M=M.index,M<y?(u.flags|=67108866,y):M):(u.flags|=67108866,y)):(u.flags|=1048576,y)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,y,M,v){return y===null||y.tag!==6?(y=vd(M,u.mode,v),y.return=u,y):(y=s(y,M),y.return=u,y)}function l(u,y,M,v){var _=M.type;return _===dr?h(u,y,M.props.children,v,M.key):y!==null&&(y.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===ws&&fv(_)===y.type)?(y=s(y,M.props),Go(y,M),y.return=u,y):(y=Jc(M.type,M.key,M.props,null,u.mode,v),Go(y,M),y.return=u,y)}function c(u,y,M,v){return y===null||y.tag!==4||y.stateNode.containerInfo!==M.containerInfo||y.stateNode.implementation!==M.implementation?(y=yd(M,u.mode,v),y.return=u,y):(y=s(y,M.children||[]),y.return=u,y)}function h(u,y,M,v,_){return y===null||y.tag!==7?(y=ya(M,u.mode,v,_),y.return=u,y):(y=s(y,M),y.return=u,y)}function d(u,y,M){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=vd(""+y,u.mode,M),y.return=u,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Rc:return M=Jc(y.type,y.key,y.props,null,u.mode,M),Go(M,y),M.return=u,M;case Zo:return y=yd(y,u.mode,M),y.return=u,y;case ws:var v=y._init;return y=v(y._payload),d(u,y,M)}if(Ko(y)||Ho(y))return y=ya(y,u.mode,M,null),y.return=u,y;if(typeof y.then=="function")return d(u,zc(y),M);if(y.$$typeof===Qi)return d(u,Pc(u,y),M);Fc(u,y)}return null}function f(u,y,M,v){var _=y!==null?y.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return _!==null?null:o(u,y,""+M,v);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Rc:return M.key===_?l(u,y,M,v):null;case Zo:return M.key===_?c(u,y,M,v):null;case ws:return _=M._init,M=_(M._payload),f(u,y,M,v)}if(Ko(M)||Ho(M))return _!==null?null:h(u,y,M,v,null);if(typeof M.then=="function")return f(u,y,zc(M),v);if(M.$$typeof===Qi)return f(u,y,Pc(u,M),v);Fc(u,M)}return null}function p(u,y,M,v,_){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return u=u.get(M)||null,o(y,u,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Rc:return u=u.get(v.key===null?M:v.key)||null,l(y,u,v,_);case Zo:return u=u.get(v.key===null?M:v.key)||null,c(y,u,v,_);case ws:var E=v._init;return v=E(v._payload),p(u,y,M,v,_)}if(Ko(v)||Ho(v))return u=u.get(M)||null,h(y,u,v,_,null);if(typeof v.then=="function")return p(u,y,M,zc(v),_);if(v.$$typeof===Qi)return p(u,y,M,Pc(y,v),_);Fc(y,v)}return null}function g(u,y,M,v){for(var _=null,E=null,w=y,D=y=0,T=null;w!==null&&D<M.length;D++){w.index>D?(T=w,w=null):T=w.sibling;var b=f(u,w,M[D],v);if(b===null){w===null&&(w=T);break}e&&w&&b.alternate===null&&t(u,w),y=a(b,y,D),E===null?_=b:E.sibling=b,E=b,w=T}if(D===M.length)return n(u,w),ge&&ma(u,D),_;if(w===null){for(;D<M.length;D++)w=d(u,M[D],v),w!==null&&(y=a(w,y,D),E===null?_=w:E.sibling=w,E=w);return ge&&ma(u,D),_}for(w=i(w);D<M.length;D++)T=p(w,u,D,M[D],v),T!==null&&(e&&T.alternate!==null&&w.delete(T.key===null?D:T.key),y=a(T,y,D),E===null?_=T:E.sibling=T,E=T);return e&&w.forEach(function(R){return t(u,R)}),ge&&ma(u,D),_}function S(u,y,M,v){if(M==null)throw Error(rt(151));for(var _=null,E=null,w=y,D=y=0,T=null,b=M.next();w!==null&&!b.done;D++,b=M.next()){w.index>D?(T=w,w=null):T=w.sibling;var R=f(u,w,b.value,v);if(R===null){w===null&&(w=T);break}e&&w&&R.alternate===null&&t(u,w),y=a(R,y,D),E===null?_=R:E.sibling=R,E=R,w=T}if(b.done)return n(u,w),ge&&ma(u,D),_;if(w===null){for(;!b.done;D++,b=M.next())b=d(u,b.value,v),b!==null&&(y=a(b,y,D),E===null?_=b:E.sibling=b,E=b);return ge&&ma(u,D),_}for(w=i(w);!b.done;D++,b=M.next())b=p(w,u,D,b.value,v),b!==null&&(e&&b.alternate!==null&&w.delete(b.key===null?D:b.key),y=a(b,y,D),E===null?_=b:E.sibling=b,E=b);return e&&w.forEach(function(N){return t(u,N)}),ge&&ma(u,D),_}function m(u,y,M,v){if(typeof M=="object"&&M!==null&&M.type===dr&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Rc:t:{for(var _=M.key;y!==null;){if(y.key===_){if(_=M.type,_===dr){if(y.tag===7){n(u,y.sibling),v=s(y,M.props.children),v.return=u,u=v;break t}}else if(y.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===ws&&fv(_)===y.type){n(u,y.sibling),v=s(y,M.props),Go(v,M),v.return=u,u=v;break t}n(u,y);break}else t(u,y);y=y.sibling}M.type===dr?(v=ya(M.props.children,u.mode,v,M.key),v.return=u,u=v):(v=Jc(M.type,M.key,M.props,null,u.mode,v),Go(v,M),v.return=u,u=v)}return r(u);case Zo:t:{for(_=M.key;y!==null;){if(y.key===_)if(y.tag===4&&y.stateNode.containerInfo===M.containerInfo&&y.stateNode.implementation===M.implementation){n(u,y.sibling),v=s(y,M.children||[]),v.return=u,u=v;break t}else{n(u,y);break}else t(u,y);y=y.sibling}v=yd(M,u.mode,v),v.return=u,u=v}return r(u);case ws:return _=M._init,M=_(M._payload),m(u,y,M,v)}if(Ko(M))return g(u,y,M,v);if(Ho(M)){if(_=Ho(M),typeof _!="function")throw Error(rt(150));return M=_.call(M),S(u,y,M,v)}if(typeof M.then=="function")return m(u,y,zc(M),v);if(M.$$typeof===Qi)return m(u,y,Pc(u,M),v);Fc(u,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,y!==null&&y.tag===6?(n(u,y.sibling),v=s(y,M),v.return=u,u=v):(n(u,y),v=vd(M,u.mode,v),v.return=u,u=v),r(u)):n(u,y)}return function(u,y,M,v){try{yl=0;var _=m(u,y,M,v);return Ur=null,_}catch(w){if(w===Ol||w===Vu)throw w;var E=Xn(29,w,null,u.mode);return E.lanes=v,E.return=u,E}finally{}}}var Fr=M_(!0),S_=M_(!1),ci=zi(null),Bi=null;function Ds(e){var t=e.alternate;He(en,en.current&1),He(ci,e),Bi===null&&(t===null||Br.current!==null||t.memoizedState!==null)&&(Bi=e)}function b_(e){if(e.tag===22){if(He(en,en.current),He(ci,e),Bi===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Bi=e)}}else Us(e)}function Us(){He(en,en.current),He(ci,ci.current)}function es(e){cn(ci),Bi===e&&(Bi=null),cn(en)}var en=zi(0);function _u(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||wp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Md(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var hp={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Yn(),s=zs(i);s.payload=t,n!=null&&(s.callback=n),t=Fs(e,s,i),t!==null&&(Zn(t,e,i),il(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Yn(),s=zs(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Fs(e,s,i),t!==null&&(Zn(t,e,i),il(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Yn(),i=zs(n);i.tag=2,t!=null&&(i.callback=t),t=Fs(e,i,n),t!==null&&(Zn(t,e,n),il(t,e,n))}};function dv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!ml(n,i)||!ml(s,a):!0}function pv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&hp.enqueueReplaceState(t,t.state,null)}function wa(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Oe({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var xu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function E_(e){xu(e)}function T_(e){console.error(e)}function A_(e){xu(e)}function Mu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function mv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function fp(e,t,n){return n=zs(n),n.tag=3,n.payload={element:null},n.callback=function(){Mu(e,t)},n}function w_(e){return e=zs(e),e.tag=3,e}function C_(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){mv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){mv(t,n,i),typeof s!="function"&&(Hs===null?Hs=new Set([this]):Hs.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function zb(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Nl(t,n,s,!0),n=ci.current,n!==null){switch(n.tag){case 13:return Bi===null?xp():n.alternate===null&&We===0&&(We=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===sp?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ld(e,i,s)),!1;case 22:return n.flags|=65536,i===sp?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ld(e,i,s)),!1}throw Error(rt(435,n.tag))}return Ld(e,i,s),xp(),!1}if(ge)return t=ci.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==$d&&(e=Error(rt(422),{cause:i}),gl(oi(e,n)))):(i!==$d&&(t=Error(rt(423),{cause:i}),gl(oi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=oi(i,n),s=fp(e.stateNode,i,s),_d(e,s),We!==4&&(We=2)),!1;var a=Error(rt(520),{cause:i});if(a=oi(a,n),cl===null?cl=[a]:cl.push(a),We!==4&&(We=2),t===null)return!0;i=oi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=fp(n.stateNode,i,e),_d(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Hs===null||!Hs.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=w_(s),C_(s,e,n,i),_d(n,s),!1}n=n.return}while(n!==null);return!1}var R_=Error(rt(461)),ln=!1;function fn(e,t,n,i){t.child=e===null?S_(t,null,n,i):Fr(t,e.child,n,i)}function gv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ta(t),i=tm(e,t,n,r,a,s),o=em(),e!==null&&!ln?(nm(e,t,s),rs(e,t,s)):(ge&&o&&Yp(t),t.flags|=1,fn(e,t,i,s),t.child)}function vv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!qp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,D_(e,t,a,i,s)):(e=Jc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!hm(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:ml,n(r,i)&&e.ref===t.ref)return rs(e,t,s)}return t.flags|=1,e=ns(a,i),e.ref=t.ref,e.return=t,t.child=e}function D_(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(ml(a,i)&&e.ref===t.ref)if(ln=!1,t.pendingProps=i=a,hm(e,s))(e.flags&131072)!==0&&(ln=!0);else return t.lanes=e.lanes,rs(e,t,s)}return dp(e,t,n,i,s)}function U_(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return yv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qc(t,a!==null?a.cachePool:null),a!==null?av(t,a):op(),b_(t);else return t.lanes=t.childLanes=536870912,yv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(Qc(t,a.cachePool),av(t,a),Us(t),t.memoizedState=null):(e!==null&&Qc(t,null),op(),Us(t));return fn(e,t,s,n),t.child}function yv(e,t,n,i){var s=Jp();return s=s===null?null:{parent:tn._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Qc(t,null),op(),b_(t),e!==null&&Nl(e,t,i,!0),null}function tu(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(rt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function dp(e,t,n,i,s){return Ta(t),n=tm(e,t,n,i,void 0,s),i=em(),e!==null&&!ln?(nm(e,t,s),rs(e,t,s)):(ge&&i&&Yp(t),t.flags|=1,fn(e,t,n,s),t.child)}function _v(e,t,n,i,s,a){return Ta(t),t.updateQueue=null,n=Xy(t,i,n,s),Gy(e),i=em(),e!==null&&!ln?(nm(e,t,a),rs(e,t,a)):(ge&&i&&Yp(t),t.flags|=1,fn(e,t,n,a),t.child)}function xv(e,t,n,i,s){if(Ta(t),t.stateNode===null){var a=Mr,r=n.contextType;typeof r=="object"&&r!==null&&(a=yn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=hp,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Qp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?yn(r):Mr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Md(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&hp.enqueueReplaceState(a,a.state,null),al(t,i,a,s),sl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=wa(n,o);a.props=l;var c=a.context,h=n.contextType;r=Mr,typeof h=="object"&&h!==null&&(r=yn(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&pv(t,a,i,r),Cs=!1;var f=t.memoizedState;a.state=f,al(t,i,a,s),sl(),c=t.memoizedState,o||f!==c||Cs?(typeof d=="function"&&(Md(t,n,d,i),c=t.memoizedState),(l=Cs||dv(t,n,l,i,f,c,r))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,ap(e,t),r=t.memoizedProps,h=wa(n,r),a.props=h,d=t.pendingProps,f=a.context,c=n.contextType,l=Mr,typeof c=="object"&&c!==null&&(l=yn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||f!==l)&&pv(t,a,i,l),Cs=!1,f=t.memoizedState,a.state=f,al(t,i,a,s),sl();var p=t.memoizedState;r!==d||f!==p||Cs||e!==null&&e.dependencies!==null&&pu(e.dependencies)?(typeof o=="function"&&(Md(t,n,o,i),p=t.memoizedState),(h=Cs||dv(t,n,h,i,f,p,l)||e!==null&&e.dependencies!==null&&pu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,tu(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Fr(t,e.child,null,s),t.child=Fr(t,null,n,s)):fn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=rs(e,t,s),e}function Mv(e,t,n,i){return Ll(),t.flags|=256,fn(e,t,n,i),t.child}var Sd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bd(e){return{baseLanes:e,cachePool:zy()}}function Ed(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=li),e}function L_(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(en.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ge){if(s?Ds(t):Us(t),ge){var o=Xe,l;if(l=o){t:{for(l=o,o=Ni;l.nodeType!==8;){if(!o){o=null;break t}if(l=xi(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:_a!==null?{id:ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},l=Xn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,wn=t,Xe=null,l=!0):l=!1}l||Ea(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return wp(o)?t.lanes=32:t.lanes=536870912,null;es(t)}return o=i.children,i=i.fallback,s?(Us(t),s=t.mode,o=Su({mode:"hidden",children:o},s),i=ya(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=bd(n),s.childLanes=Ed(e,r,n),t.memoizedState=Sd,i):(Ds(t),pp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(Ds(t),t.flags&=-257,t=Td(e,t,n)):t.memoizedState!==null?(Us(t),t.child=e.child,t.flags|=128,t=null):(Us(t),s=i.fallback,o=t.mode,i=Su({mode:"visible",children:i.children},o),s=ya(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,Fr(t,e.child,null,n),i=t.child,i.memoizedState=bd(n),i.childLanes=Ed(e,r,n),t.memoizedState=Sd,t=s);else if(Ds(t),wp(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(rt(419)),i.stack="",i.digest=r,gl({value:i,source:null,stack:null}),t=Td(e,t,n)}else if(ln||Nl(e,t,n,!1),r=(n&e.childLanes)!==0,ln||r){if(r=Ne,r!==null&&(i=n&-n,i=(i&42)!==0?1:Op(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,qr(e,i),Zn(r,e,i),R_;o.data==="$?"||xp(),t=Td(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Xe=xi(o.nextSibling),wn=t,ge=!0,xa=null,Ni=!1,e!==null&&(si[ai++]=ji,si[ai++]=$i,si[ai++]=_a,ji=e.id,$i=e.overflow,_a=t),t=pp(t,i.children),t.flags|=4096);return t}return s?(Us(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=ns(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=ns(c,s):(s=ya(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=bd(n):(l=o.cachePool,l!==null?(c=tn._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=zy(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=Ed(e,r,n),t.memoizedState=Sd,i):(Ds(t),n=e.child,e=n.sibling,n=ns(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function pp(e,t){return t=Su({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Su(e,t){return e=Xn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Td(e,t,n){return Fr(t,e.child,null,n),e=pp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),ep(e.return,t,n)}function Ad(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function N_(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(fn(e,t,i.children,n),i=en.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Sv(e,n,t);else if(e.tag===19)Sv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(He(en,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&_u(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Ad(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&_u(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Ad(t,!0,n,null,a);break;case"together":Ad(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function rs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ys|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Nl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(rt(153));if(t.child!==null){for(e=t.child,n=ns(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ns(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function hm(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&pu(e)))}function Fb(e,t,n){switch(t.tag){case 3:ru(t,t.stateNode.containerInfo),Rs(t,tn,e.memoizedState.cache),Ll();break;case 27:case 5:Gd(t);break;case 4:ru(t,t.stateNode.containerInfo);break;case 10:Rs(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Ds(t),t.flags|=128,null):(n&t.child.childLanes)!==0?L_(e,t,n):(Ds(t),e=rs(e,t,n),e!==null?e.sibling:null);Ds(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Nl(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return N_(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),He(en,en.current),i)break;return null;case 22:case 23:return t.lanes=0,U_(e,t,n);case 24:Rs(t,tn,e.memoizedState.cache)}return rs(e,t,n)}function I_(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ln=!0;else{if(!hm(e,n)&&(t.flags&128)===0)return ln=!1,Fb(e,t,n);ln=(e.flags&131072)!==0}else ln=!1,ge&&(t.flags&1048576)!==0&&Py(t,du,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")qp(i)?(e=wa(i,e),t.tag=1,t=xv(null,t,i,e,n)):(t.tag=0,t=dp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Lp){t.tag=11,t=gv(null,t,i,e,n);break t}else if(s===Np){t.tag=14,t=vv(null,t,i,e,n);break t}}throw t=Vd(i)||i,Error(rt(306,t,""))}}return t;case 0:return dp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=wa(i,t.pendingProps),xv(e,t,i,s,n);case 3:t:{if(ru(t,t.stateNode.containerInfo),e===null)throw Error(rt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,ap(e,t),al(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Rs(t,tn,i),i!==a.cache&&np(t,[tn],n,!0),sl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Mv(e,t,i,n);break t}else if(i!==s){s=oi(Error(rt(424)),t),gl(s),t=Mv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Xe=xi(e.firstChild),wn=t,ge=!0,xa=null,Ni=!0,n=S_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ll(),i===s){t=rs(e,t,n);break t}fn(e,t,i,n)}t=t.child}return t;case 26:return tu(e,t),e===null?(n=Vv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ge||(n=t.type,e=t.pendingProps,i=Ru(Bs.current).createElement(n),i[vn]=t,i[On]=e,pn(i,n,e),on(i),t.stateNode=i):t.memoizedState=Vv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Gd(t),e===null&&ge&&(i=t.stateNode=xx(t.type,t.pendingProps,Bs.current),wn=t,Ni=!0,s=Xe,Ks(t.type)?(Cp=s,Xe=xi(i.firstChild)):Xe=s),fn(e,t,t.pendingProps.children,n),tu(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ge&&((s=i=Xe)&&(i=hE(i,t.type,t.pendingProps,Ni),i!==null?(t.stateNode=i,wn=t,Xe=xi(i.firstChild),Ni=!1,s=!0):s=!1),s||Ea(t)),Gd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Tp(s,a)?i=null:r!==null&&Tp(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=tm(e,t,Ub,null,null,n),Sl._currentValue=s),tu(e,t),fn(e,t,i,n),t.child;case 6:return e===null&&ge&&((e=n=Xe)&&(n=fE(n,t.pendingProps,Ni),n!==null?(t.stateNode=n,wn=t,Xe=null,e=!0):e=!1),e||Ea(t)),null;case 13:return L_(e,t,n);case 4:return ru(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Fr(t,null,i,n):fn(e,t,i,n),t.child;case 11:return gv(e,t,t.type,t.pendingProps,n);case 7:return fn(e,t,t.pendingProps,n),t.child;case 8:return fn(e,t,t.pendingProps.children,n),t.child;case 12:return fn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Rs(t,t.type,i.value),fn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ta(t),s=yn(s),i=i(s),t.flags|=1,fn(e,t,i,n),t.child;case 14:return vv(e,t,t.type,t.pendingProps,n);case 15:return D_(e,t,t.type,t.pendingProps,n);case 19:return N_(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=Su(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=ns(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return U_(e,t,n);case 24:return Ta(t),i=yn(tn),e===null?(s=Jp(),s===null&&(s=Ne,a=Kp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Qp(t),Rs(t,tn,s)):((e.lanes&n)!==0&&(ap(e,t),al(t,null,null,n),sl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Rs(t,tn,i)):(i=a.cache,Rs(t,tn,i),i!==s.cache&&np(t,[tn],n,!0))),fn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(rt(156,t.tag))}function Zi(e){e.flags|=4}function bv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bx(t)){if(t=ci.current,t!==null&&((ue&4194048)===ue?Bi!==null:(ue&62914560)!==ue&&(ue&536870912)===0||t!==Bi))throw nl=sp,Fy;e.flags|=8192}}function Hc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ry():536870912,e.lanes|=t,Hr|=t)}function Xo(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ve(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Hb(e,t,n){var i=t.pendingProps;switch(Zp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ve(t),null;case 1:return Ve(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),is(tn),Nr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ko(t)?Zi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$g())),Ve(t),null;case 26:return n=t.memoizedState,e===null?(Zi(t),n!==null?(Ve(t),bv(t,n)):(Ve(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Zi(t),Ve(t),bv(t,n)):(Ve(t),t.flags&=-16777217):(e.memoizedProps!==i&&Zi(t),Ve(t),t.flags&=-16777217),null;case 27:ou(t),n=Bs.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Zi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return Ve(t),null}e=Oi.current,ko(t)?Qg(t,e):(e=xx(s,i,n),t.stateNode=e,Zi(t))}return Ve(t),null;case 5:if(ou(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Zi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return Ve(t),null}if(e=Oi.current,ko(t))Qg(t,e);else{switch(s=Ru(Bs.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[vn]=t,e[On]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(pn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Zi(t)}}return Ve(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Zi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(rt(166));if(e=Bs.current,ko(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=wn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[vn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||vx(e.nodeValue,n)),e||Ea(t)}else e=Ru(e).createTextNode(i),e[vn]=t,t.stateNode=e}return Ve(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=ko(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(rt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(rt(317));s[vn]=t}else Ll(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ve(t),s=!1}else s=$g(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(es(t),t):(es(t),null)}if(es(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Hc(t,t.updateQueue),Ve(t),null;case 4:return Nr(),e===null&&_m(t.stateNode.containerInfo),Ve(t),null;case 10:return is(t.type),Ve(t),null;case 19:if(cn(en),s=t.memoizedState,s===null)return Ve(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Xo(s,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=_u(e),a!==null){for(t.flags|=128,Xo(s,!1),e=a.updateQueue,t.updateQueue=e,Hc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Oy(n,e),n=n.sibling;return He(en,en.current&1|2),t.child}e=e.sibling}s.tail!==null&&Pi()>Eu&&(t.flags|=128,i=!0,Xo(s,!1),t.lanes=4194304)}else{if(!i)if(e=_u(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Hc(t,e),Xo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ge)return Ve(t),null}else 2*Pi()-s.renderingStartTime>Eu&&n!==536870912&&(t.flags|=128,i=!0,Xo(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Pi(),t.sibling=null,e=en.current,He(en,i?e&1|2:e&1),t):(Ve(t),null);case 22:case 23:return es(t),jp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ve(t),t.subtreeFlags&6&&(t.flags|=8192)):Ve(t),n=t.updateQueue,n!==null&&Hc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&cn(Ma),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),is(tn),Ve(t),null;case 25:return null;case 30:return null}throw Error(rt(156,t.tag))}function Vb(e,t){switch(Zp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return is(tn),Nr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ou(t),null;case 13:if(es(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(rt(340));Ll()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return cn(en),null;case 4:return Nr(),null;case 10:return is(t.type),null;case 22:case 23:return es(t),jp(),e!==null&&cn(Ma),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return is(tn),null;case 25:return null;default:return null}}function O_(e,t){switch(Zp(t),t.tag){case 3:is(tn),Nr();break;case 26:case 27:case 5:ou(t);break;case 4:Nr();break;case 13:es(t);break;case 19:cn(en);break;case 10:is(t.type);break;case 22:case 23:es(t),jp(),e!==null&&cn(Ma);break;case 24:is(tn)}}function zl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Le(t,t.return,o)}}function qs(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(h){Le(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){Le(t,t.return,h)}}function P_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ky(t,n)}catch(i){Le(e,e.return,i)}}}function B_(e,t,n){n.props=wa(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Le(e,t,i)}}function ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Le(e,t,s)}}function Ii(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Le(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Le(e,t,s)}else n.current=null}function z_(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Le(e,e.return,s)}}function wd(e,t,n){try{var i=e.stateNode;rE(i,e.type,n,t),i[On]=t}catch(s){Le(e,e.return,s)}}function F_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ks(e.type)||e.tag===4}function Cd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||F_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ks(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Zu));else if(i!==4&&(i===27&&Ks(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(mp(e,t,n),e=e.sibling;e!==null;)mp(e,t,n),e=e.sibling}function bu(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Ks(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(bu(e,t,n),e=e.sibling;e!==null;)bu(e,t,n),e=e.sibling}function H_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);pn(t,i,n),t[vn]=e,t[On]=n}catch(a){Le(e,e.return,a)}}var Ji=!1,Ye=!1,Rd=!1,Ev=typeof WeakSet=="function"?WeakSet:Set,rn=null;function kb(e,t){if(e=e.containerInfo,bp=Nu,e=wy(e),Gp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,d=e,f=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===e)break e;if(f===n&&++c===s&&(o=r),f===a&&++h===i&&(l=r),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ep={focusedElem:e,selectionRange:n},Nu=!1,rn=t;rn!==null;)if(t=rn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,rn=e;else for(;rn!==null;){switch(t=rn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var g=wa(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(g,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(S){Le(n,n.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Ap(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Ap(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(rt(163))}if(e=t.sibling,e!==null){e.return=t.return,rn=e;break}rn=t.return}}function V_(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ts(e,n),i&4&&zl(5,n);break;case 1:if(Ts(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Le(n,n.return,r)}else{var s=wa(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Le(n,n.return,r)}}i&64&&P_(n),i&512&&ol(n,n.return);break;case 3:if(Ts(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ky(e,t)}catch(r){Le(n,n.return,r)}}break;case 27:t===null&&i&4&&H_(n);case 26:case 5:Ts(e,n),t===null&&i&4&&z_(n),i&512&&ol(n,n.return);break;case 12:Ts(e,n);break;case 13:Ts(e,n),i&4&&X_(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Qb.bind(null,n),dE(e,n))));break;case 22:if(i=n.memoizedState!==null||Ji,!i){t=t!==null&&t.memoizedState!==null||Ye,s=Ji;var a=Ye;Ji=i,(Ye=t)&&!a?As(e,n,(n.subtreeFlags&8772)!==0):Ts(e,n),Ji=s,Ye=a}break;case 30:break;default:Ts(e,n)}}function k_(e){var t=e.alternate;t!==null&&(e.alternate=null,k_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Bp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Fe=null,Nn=!1;function Ki(e,t,n){for(n=n.child;n!==null;)G_(e,t,n),n=n.sibling}function G_(e,t,n){if(Wn&&typeof Wn.onCommitFiberUnmount=="function")try{Wn.onCommitFiberUnmount(wl,n)}catch{}switch(n.tag){case 26:Ye||Ii(n,t),Ki(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ye||Ii(n,t);var i=Fe,s=Nn;Ks(n.type)&&(Fe=n.stateNode,Nn=!1),Ki(e,t,n),hl(n.stateNode),Fe=i,Nn=s;break;case 5:Ye||Ii(n,t);case 6:if(i=Fe,s=Nn,Fe=null,Ki(e,t,n),Fe=i,Nn=s,Fe!==null)if(Nn)try{(Fe.nodeType===9?Fe.body:Fe.nodeName==="HTML"?Fe.ownerDocument.body:Fe).removeChild(n.stateNode)}catch(a){Le(n,t,a)}else try{Fe.removeChild(n.stateNode)}catch(a){Le(n,t,a)}break;case 18:Fe!==null&&(Nn?(e=Fe,zv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Tl(e)):zv(Fe,n.stateNode));break;case 4:i=Fe,s=Nn,Fe=n.stateNode.containerInfo,Nn=!0,Ki(e,t,n),Fe=i,Nn=s;break;case 0:case 11:case 14:case 15:Ye||qs(2,n,t),Ye||qs(4,n,t),Ki(e,t,n);break;case 1:Ye||(Ii(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&B_(n,t,i)),Ki(e,t,n);break;case 21:Ki(e,t,n);break;case 22:Ye=(i=Ye)||n.memoizedState!==null,Ki(e,t,n),Ye=i;break;default:Ki(e,t,n)}}function X_(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Tl(e)}catch(n){Le(t,t.return,n)}}function Gb(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Ev),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Ev),t;default:throw Error(rt(435,e.tag))}}function Dd(e,t){var n=Gb(e);t.forEach(function(i){var s=jb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Vn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ks(o.type)){Fe=o.stateNode,Nn=!1;break t}break;case 5:Fe=o.stateNode,Nn=!1;break t;case 3:case 4:Fe=o.stateNode.containerInfo,Nn=!0;break t}o=o.return}if(Fe===null)throw Error(rt(160));G_(a,r,s),Fe=null,Nn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)W_(t,e),t=t.sibling}var _i=null;function W_(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Vn(t,e),kn(e),i&4&&(qs(3,e,e.return),zl(3,e),qs(5,e,e.return));break;case 1:Vn(t,e),kn(e),i&512&&(Ye||n===null||Ii(n,n.return)),i&64&&Ji&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=_i;if(Vn(t,e),kn(e),i&512&&(Ye||n===null||Ii(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Dl]||a[vn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),pn(a,i,n),a[vn]=e,on(a),i=a;break t;case"link":var r=Gv("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Gv("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),pn(a,i,n),s.head.appendChild(a);break;default:throw Error(rt(468,i))}a[vn]=e,on(a),i=a}e.stateNode=i}else Xv(s,e.type,e.stateNode);else e.stateNode=kv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Xv(s,e.type,e.stateNode):kv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&wd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Vn(t,e),kn(e),i&512&&(Ye||n===null||Ii(n,n.return)),n!==null&&i&4&&wd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Vn(t,e),kn(e),i&512&&(Ye||n===null||Ii(n,n.return)),e.flags&32){s=e.stateNode;try{Or(s,"")}catch(p){Le(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,wd(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Rd=!0);break;case 6:if(Vn(t,e),kn(e),i&4){if(e.stateNode===null)throw Error(rt(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Le(e,e.return,p)}}break;case 3:if(iu=null,s=_i,_i=Du(t.containerInfo),Vn(t,e),_i=s,kn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Tl(t.containerInfo)}catch(p){Le(e,e.return,p)}Rd&&(Rd=!1,q_(e));break;case 4:i=_i,_i=Du(e.stateNode.containerInfo),Vn(t,e),kn(e),_i=i;break;case 12:Vn(t,e),kn(e);break;case 13:Vn(t,e),kn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(gm=Pi()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Dd(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=Ji,h=Ye;if(Ji=c||s,Ye=h||l,Vn(t,e),Ye=h,Ji=c,kn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||Ji||Ye||ga(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,f=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(p){Le(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Le(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Dd(e,n))));break;case 19:Vn(t,e),kn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Dd(e,i)));break;case 30:break;case 21:break;default:Vn(t,e),kn(e)}}function kn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(F_(i)){n=i;break}i=i.return}if(n==null)throw Error(rt(160));switch(n.tag){case 27:var s=n.stateNode,a=Cd(e);bu(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Or(r,""),n.flags&=-33);var o=Cd(e);bu(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Cd(e);mp(e,c,l);break;default:throw Error(rt(161))}}catch(h){Le(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function q_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;q_(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ts(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)V_(e,t.alternate,t),t=t.sibling}function ga(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:qs(4,t,t.return),ga(t);break;case 1:Ii(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&B_(t,t.return,n),ga(t);break;case 27:hl(t.stateNode);case 26:case 5:Ii(t,t.return),ga(t);break;case 22:t.memoizedState===null&&ga(t);break;case 30:ga(t);break;default:ga(t)}e=e.sibling}}function As(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:As(s,a,n),zl(4,a);break;case 1:if(As(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Le(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)Vy(l[s],o)}catch(c){Le(i,i.return,c)}}n&&r&64&&P_(a),ol(a,a.return);break;case 27:H_(a);case 26:case 5:As(s,a,n),n&&i===null&&r&4&&z_(a),ol(a,a.return);break;case 12:As(s,a,n);break;case 13:As(s,a,n),n&&r&4&&X_(s,a);break;case 22:a.memoizedState===null&&As(s,a,n),ol(a,a.return);break;case 30:break;default:As(s,a,n)}t=t.sibling}}function fm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Il(n))}function dm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Il(e))}function Li(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Y_(e,t,n,i),t=t.sibling}function Y_(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Li(e,t,n,i),s&2048&&zl(9,t);break;case 1:Li(e,t,n,i);break;case 3:Li(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Il(e)));break;case 12:if(s&2048){Li(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Le(t,t.return,l)}}else Li(e,t,n,i);break;case 13:Li(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Li(e,t,n,i):ll(e,t):a._visibility&2?Li(e,t,n,i):(a._visibility|=2,hr(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&fm(r,t);break;case 24:Li(e,t,n,i),s&2048&&dm(t.alternate,t);break;default:Li(e,t,n,i)}}function hr(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:hr(a,r,o,l,s),zl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?hr(a,r,o,l,s):ll(a,r):(h._visibility|=2,hr(a,r,o,l,s)),s&&c&2048&&fm(r.alternate,r);break;case 24:hr(a,r,o,l,s),s&&c&2048&&dm(r.alternate,r);break;default:hr(a,r,o,l,s)}t=t.sibling}}function ll(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ll(n,i),s&2048&&fm(i.alternate,i);break;case 24:ll(n,i),s&2048&&dm(i.alternate,i);break;default:ll(n,i)}t=t.sibling}}var Qo=8192;function lr(e){if(e.subtreeFlags&Qo)for(e=e.child;e!==null;)Z_(e),e=e.sibling}function Z_(e){switch(e.tag){case 26:lr(e),e.flags&Qo&&e.memoizedState!==null&&AE(_i,e.memoizedState,e.memoizedProps);break;case 5:lr(e);break;case 3:case 4:var t=_i;_i=Du(e.stateNode.containerInfo),lr(e),_i=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Qo,Qo=16777216,lr(e),Qo=t):lr(e));break;default:lr(e)}}function K_(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Wo(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,Q_(i,e)}K_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)J_(e),e=e.sibling}function J_(e){switch(e.tag){case 0:case 11:case 15:Wo(e),e.flags&2048&&qs(9,e,e.return);break;case 3:Wo(e);break;case 12:Wo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,eu(e)):Wo(e);break;default:Wo(e)}}function eu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];rn=i,Q_(i,e)}K_(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:qs(8,t,t.return),eu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,eu(t));break;default:eu(t)}e=e.sibling}}function Q_(e,t){for(;rn!==null;){var n=rn;switch(n.tag){case 0:case 11:case 15:qs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Il(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,rn=i;else t:for(n=e;rn!==null;){i=rn;var s=i.sibling,a=i.return;if(k_(i),i===n){rn=null;break t}if(s!==null){s.return=a,rn=s;break t}rn=a}}}var Xb={getCacheForType:function(e){var t=yn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Wb=typeof WeakMap=="function"?WeakMap:Map,be=0,Ne=null,re=null,ue=0,Se=0,Gn=null,Os=!1,Yr=!1,pm=!1,os=0,We=0,Ys=0,Sa=0,mm=0,li=0,Hr=0,cl=null,In=null,gp=!1,gm=0,Eu=1/0,Tu=null,Hs=null,dn=0,Vs=null,Vr=null,Lr=0,vp=0,yp=null,j_=null,ul=0,_p=null;function Yn(){if((be&2)!==0&&ue!==0)return ue&-ue;if(qt.T!==null){var e=Pr;return e!==0?e:ym()}return cy()}function $_(){li===0&&(li=(ue&536870912)===0||ge?ay():536870912);var e=ci.current;return e!==null&&(e.flags|=32),li}function Zn(e,t,n){(e===Ne&&(Se===2||Se===9)||e.cancelPendingCommit!==null)&&(kr(e,0),Ps(e,ue,li,!1)),Rl(e,n),((be&2)===0||e!==Ne)&&(e===Ne&&((be&2)===0&&(Sa|=n),We===4&&Ps(e,ue,li,!1)),Fi(e))}function tx(e,t,n){if((be&6)!==0)throw Error(rt(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||Cl(e,t),s=i?Zb(e,t):Ud(e,t,!0),a=i;do{if(s===0){Yr&&!i&&Ps(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!qb(n)){s=Ud(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=cl;var l=o.current.memoizedState.isDehydrated;if(l&&(kr(o,r).flags|=256),r=Ud(o,r,!1),r!==2){if(pm&&!l){o.errorRecoveryDisabledLanes|=a,Sa|=a,s=4;break t}a=In,In=s,a!==null&&(In===null?In=a:In.push.apply(In,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){kr(e,0),Ps(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(rt(345));case 4:if((t&4194048)!==t)break;case 6:Ps(i,t,li,!Os);break t;case 2:In=null;break;case 3:case 5:break;default:throw Error(rt(329))}if((t&62914560)===t&&(s=gm+300-Pi(),10<s)){if(Ps(i,t,li,!Os),Ou(i,0,!0)!==0)break t;i.timeoutHandle=_x(Tv.bind(null,i,n,In,Tu,gp,t,li,Sa,Hr,Os,a,2,-0,0),s);break t}Tv(i,n,In,Tu,gp,t,li,Sa,Hr,Os,a,0,-0,0)}}break}while(!0);Fi(e)}function Tv(e,t,n,i,s,a,r,o,l,c,h,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(Ml={stylesheets:null,count:0,unsuspend:TE},Z_(t),d=wE(),d!==null)){e.cancelPendingCommit=d(wv.bind(null,e,t,a,n,i,s,r,o,l,h,1,f,p)),Ps(e,a,r,!c);return}wv(e,t,a,n,i,s,r,o,l)}function qb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Kn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ps(e,t,n,i){t&=~mm,t&=~Sa,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-qn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&oy(e,n,t)}function Wu(){return(be&6)===0?(Fl(0,!1),!1):!0}function vm(){if(re!==null){if(Se===0)var e=re.return;else e=re,ts=Ua=null,im(e),Ur=null,yl=0,e=re;for(;e!==null;)O_(e.alternate,e),e=e.return;re=null}}function kr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,lE(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vm(),Ne=e,re=n=ns(e.current,null),ue=t,Se=0,Gn=null,Os=!1,Yr=Cl(e,t),pm=!1,Hr=li=mm=Sa=Ys=We=0,In=cl=null,gp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-qn(i),a=1<<s;t|=e[s],i&=~a}return os=t,Fu(),n}function ex(e,t){ie=null,qt.H=yu,t===Ol||t===Vu?(t=iv(),Se=3):t===Fy?(t=iv(),Se=4):Se=t===R_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Gn=t,re===null&&(We=1,Mu(e,oi(t,e.current)))}function nx(){var e=qt.H;return qt.H=yu,e===null?yu:e}function ix(){var e=qt.A;return qt.A=Xb,e}function xp(){We=4,Os||(ue&4194048)!==ue&&ci.current!==null||(Yr=!0),(Ys&134217727)===0&&(Sa&134217727)===0||Ne===null||Ps(Ne,ue,li,!1)}function Ud(e,t,n){var i=be;be|=2;var s=nx(),a=ix();(Ne!==e||ue!==t)&&(Tu=null,kr(e,t)),t=!1;var r=We;t:do try{if(Se!==0&&re!==null){var o=re,l=Gn;switch(Se){case 8:vm(),r=6;break t;case 3:case 2:case 9:case 6:ci.current===null&&(t=!0);var c=Se;if(Se=0,Gn=null,Er(e,o,l,c),n&&Yr){r=0;break t}break;default:c=Se,Se=0,Gn=null,Er(e,o,l,c)}}Yb(),r=We;break}catch(h){ex(e,h)}while(!0);return t&&e.shellSuspendCounter++,ts=Ua=null,be=i,qt.H=s,qt.A=a,re===null&&(Ne=null,ue=0,Fu()),r}function Yb(){for(;re!==null;)sx(re)}function Zb(e,t){var n=be;be|=2;var i=nx(),s=ix();Ne!==e||ue!==t?(Tu=null,Eu=Pi()+500,kr(e,t)):Yr=Cl(e,t);t:do try{if(Se!==0&&re!==null){t=re;var a=Gn;e:switch(Se){case 1:Se=0,Gn=null,Er(e,t,a,1);break;case 2:case 9:if(nv(a)){Se=0,Gn=null,Av(t);break}t=function(){Se!==2&&Se!==9||Ne!==e||(Se=7),Fi(e)},a.then(t,t);break t;case 3:Se=7;break t;case 4:Se=5;break t;case 7:nv(a)?(Se=0,Gn=null,Av(t)):(Se=0,Gn=null,Er(e,t,a,7));break;case 5:var r=null;switch(re.tag){case 26:r=re.memoizedState;case 5:case 27:var o=re;if(!r||bx(r)){Se=0,Gn=null;var l=o.sibling;if(l!==null)re=l;else{var c=o.return;c!==null?(re=c,qu(c)):re=null}break e}}Se=0,Gn=null,Er(e,t,a,5);break;case 6:Se=0,Gn=null,Er(e,t,a,6);break;case 8:vm(),We=6;break t;default:throw Error(rt(462))}}Kb();break}catch(h){ex(e,h)}while(!0);return ts=Ua=null,qt.H=i,qt.A=s,be=n,re!==null?0:(Ne=null,ue=0,Fu(),We)}function Kb(){for(;re!==null&&!vS();)sx(re)}function sx(e){var t=I_(e.alternate,e,os);e.memoizedProps=e.pendingProps,t===null?qu(e):re=t}function Av(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_v(n,t,t.pendingProps,t.type,void 0,ue);break;case 11:t=_v(n,t,t.pendingProps,t.type.render,t.ref,ue);break;case 5:im(t);default:O_(n,t),t=re=Oy(t,os),t=I_(n,t,os)}e.memoizedProps=e.pendingProps,t===null?qu(e):re=t}function Er(e,t,n,i){ts=Ua=null,im(t),Ur=null,yl=0;var s=t.return;try{if(zb(e,s,t,n,ue)){We=1,Mu(e,oi(n,e.current)),re=null;return}}catch(a){if(s!==null)throw re=s,a;We=1,Mu(e,oi(n,e.current)),re=null;return}t.flags&32768?(ge||i===1?e=!0:Yr||(ue&536870912)!==0?e=!1:(Os=e=!0,(i===2||i===9||i===3||i===6)&&(i=ci.current,i!==null&&i.tag===13&&(i.flags|=16384))),ax(t,e)):qu(t)}function qu(e){var t=e;do{if((t.flags&32768)!==0){ax(t,Os);return}e=t.return;var n=Hb(t.alternate,t,os);if(n!==null){re=n;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);We===0&&(We=5)}function ax(e,t){do{var n=Vb(e.alternate,e);if(n!==null){n.flags&=32767,re=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=n}while(e!==null);We=6,re=null}function wv(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Yu();while(dn!==0);if((be&6)!==0)throw Error(rt(327));if(t!==null){if(t===e.current)throw Error(rt(177));if(a=t.lanes|t.childLanes,a|=Xp,wS(e,n,a,r,o,l),e===Ne&&(re=Ne=null,ue=0),Vr=t,Vs=e,Lr=n,vp=a,yp=s,j_=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,$b(lu,function(){return ux(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=qt.T,qt.T=null,s=ve.p,ve.p=2,r=be,be|=4;try{kb(e,t,n)}finally{be=r,ve.p=s,qt.T=i}}dn=1,rx(),ox(),lx()}}function rx(){if(dn===1){dn=0;var e=Vs,t=Vr,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=qt.T,qt.T=null;var i=ve.p;ve.p=2;var s=be;be|=4;try{W_(t,e);var a=Ep,r=wy(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ay(o.ownerDocument.documentElement,o)){if(l!==null&&Gp(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),g=o.textContent.length,S=Math.min(l.start,g),m=l.end===void 0?S:Math.min(l.end,g);!p.extend&&S>m&&(r=m,m=S,S=r);var u=Zg(o,S),y=Zg(o,m);if(u&&y&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==y.node||p.focusOffset!==y.offset)){var M=d.createRange();M.setStart(u.node,u.offset),p.removeAllRanges(),S>m?(p.addRange(M),p.extend(y.node,y.offset)):(M.setEnd(y.node,y.offset),p.addRange(M))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var v=d[o];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Nu=!!bp,Ep=bp=null}finally{be=s,ve.p=i,qt.T=n}}e.current=t,dn=2}}function ox(){if(dn===2){dn=0;var e=Vs,t=Vr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=qt.T,qt.T=null;var i=ve.p;ve.p=2;var s=be;be|=4;try{V_(e,t.alternate,t)}finally{be=s,ve.p=i,qt.T=n}}dn=3}}function lx(){if(dn===4||dn===3){dn=0,yS();var e=Vs,t=Vr,n=Lr,i=j_;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dn=5:(dn=0,Vr=Vs=null,cx(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Hs=null),Pp(n),t=t.stateNode,Wn&&typeof Wn.onCommitFiberRoot=="function")try{Wn.onCommitFiberRoot(wl,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=qt.T,s=ve.p,ve.p=2,qt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{qt.T=t,ve.p=s}}(Lr&3)!==0&&Yu(),Fi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===_p?ul++:(ul=0,_p=e):ul=0,Fl(0,!1)}}function cx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Il(t)))}function Yu(e){return rx(),ox(),lx(),ux(e)}function ux(){if(dn!==5)return!1;var e=Vs,t=vp;vp=0;var n=Pp(Lr),i=qt.T,s=ve.p;try{ve.p=32>n?32:n,qt.T=null,n=yp,yp=null;var a=Vs,r=Lr;if(dn=0,Vr=Vs=null,Lr=0,(be&6)!==0)throw Error(rt(331));var o=be;if(be|=4,J_(a.current),Y_(a,a.current,r,n),be=o,Fl(0,!1),Wn&&typeof Wn.onPostCommitFiberRoot=="function")try{Wn.onPostCommitFiberRoot(wl,a)}catch{}return!0}finally{ve.p=s,qt.T=i,cx(e,t)}}function Cv(e,t,n){t=oi(n,t),t=fp(e.stateNode,t,2),e=Fs(e,t,2),e!==null&&(Rl(e,2),Fi(e))}function Le(e,t,n){if(e.tag===3)Cv(e,e,n);else for(;t!==null;){if(t.tag===3){Cv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Hs===null||!Hs.has(i))){e=oi(n,e),n=w_(2),i=Fs(t,n,2),i!==null&&(C_(n,i,t,e),Rl(i,2),Fi(i));break}}t=t.return}}function Ld(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Wb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(pm=!0,s.add(n),e=Jb.bind(null,e,t,n),t.then(e,e))}function Jb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ne===e&&(ue&n)===n&&(We===4||We===3&&(ue&62914560)===ue&&300>Pi()-gm?(be&2)===0&&kr(e,0):mm|=n,Hr===ue&&(Hr=0)),Fi(e)}function hx(e,t){t===0&&(t=ry()),e=qr(e,t),e!==null&&(Rl(e,t),Fi(e))}function Qb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hx(e,n)}function jb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(rt(314))}i!==null&&i.delete(t),hx(e,n)}function $b(e,t){return Ip(e,t)}var Au=null,fr=null,Mp=!1,wu=!1,Nd=!1,ba=0;function Fi(e){e!==fr&&e.next===null&&(fr===null?Au=fr=e:fr=fr.next=e),wu=!0,Mp||(Mp=!0,eE())}function Fl(e,t){if(!Nd&&wu){Nd=!0;do for(var n=!1,i=Au;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-qn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Rv(i,a))}else a=ue,a=Ou(i,i===Ne?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Cl(i,a)||(n=!0,Rv(i,a));i=i.next}while(n);Nd=!1}}function tE(){fx()}function fx(){wu=Mp=!1;var e=0;ba!==0&&(oE()&&(e=ba),ba=0);for(var t=Pi(),n=null,i=Au;i!==null;){var s=i.next,a=dx(i,t);a===0?(i.next=null,n===null?Au=s:n.next=s,s===null&&(fr=n)):(n=i,(e!==0||(a&3)!==0)&&(wu=!0)),i=s}Fl(e,!1)}function dx(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-qn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=AS(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ne,n=ue,n=Ou(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Se===2||Se===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&rd(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Cl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&rd(i),Pp(n)){case 2:case 8:n=iy;break;case 32:n=lu;break;case 268435456:n=sy;break;default:n=lu}return i=px.bind(null,e),n=Ip(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&rd(i),e.callbackPriority=2,e.callbackNode=null,2}function px(e,t){if(dn!==0&&dn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Yu(!0)&&e.callbackNode!==n)return null;var i=ue;return i=Ou(e,e===Ne?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(tx(e,i,t),dx(e,Pi()),e.callbackNode!=null&&e.callbackNode===n?px.bind(null,e):null)}function Rv(e,t){if(Yu())return null;tx(e,t,!0)}function eE(){cE(function(){(be&6)!==0?Ip(ny,tE):fx()})}function ym(){return ba===0&&(ba=ay()),ba}function Dv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Yc(""+e)}function Uv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function nE(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Dv((s[On]||null).action),r=i.submitter;r&&(t=(t=r[On]||null)?Dv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Pu("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ba!==0){var l=r?Uv(s,r):new FormData(s);up(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?Uv(s,r):new FormData(s),up(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Vc=0;Vc<jd.length;Vc++)kc=jd[Vc],Lv=kc.toLowerCase(),Nv=kc[0].toUpperCase()+kc.slice(1),Mi(Lv,"on"+Nv);var kc,Lv,Nv,Vc;Mi(Ry,"onAnimationEnd");Mi(Dy,"onAnimationIteration");Mi(Uy,"onAnimationStart");Mi("dblclick","onDoubleClick");Mi("focusin","onFocus");Mi("focusout","onBlur");Mi(Mb,"onTransitionRun");Mi(Sb,"onTransitionStart");Mi(bb,"onTransitionCancel");Mi(Ly,"onTransitionEnd");Ir("onMouseEnter",["mouseout","mouseover"]);Ir("onMouseLeave",["mouseout","mouseover"]);Ir("onPointerEnter",["pointerout","pointerover"]);Ir("onPointerLeave",["pointerout","pointerover"]);Ca("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ca("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ca("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ca("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ca("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ca("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _l="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_l));function mx(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){xu(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){xu(h)}s.currentTarget=null,a=l}}}}function ae(e,t){var n=t[Wd];n===void 0&&(n=t[Wd]=new Set);var i=e+"__bubble";n.has(i)||(gx(t,e,2,!1),n.add(i))}function Id(e,t,n){var i=0;t&&(i|=4),gx(n,e,i,t)}var Gc="_reactListening"+Math.random().toString(36).slice(2);function _m(e){if(!e[Gc]){e[Gc]=!0,uy.forEach(function(n){n!=="selectionchange"&&(iE.has(n)||Id(n,!1,e),Id(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Gc]||(t[Gc]=!0,Id("selectionchange",!1,t))}}function gx(e,t,n,i){switch(Cx(t)){case 2:var s=DE;break;case 8:s=UE;break;default:s=bm}n=s.bind(null,t,n,e),s=void 0,!Kd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Od(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=mr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}yy(function(){var c=a,h=Fp(n),d=[];t:{var f=Ny.get(e);if(f!==void 0){var p=Pu,g=e;switch(e){case"keypress":if(Kc(n)===0)break t;case"keydown":case"keyup":p=$S;break;case"focusin":g="focus",p=pd;break;case"focusout":g="blur",p=pd;break;case"beforeblur":case"afterblur":p=pd;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Fg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=VS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=nb;break;case Ry:case Dy:case Uy:p=XS;break;case Ly:p=sb;break;case"scroll":case"scrollend":p=FS;break;case"wheel":p=rb;break;case"copy":case"cut":case"paste":p=qS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Vg;break;case"toggle":case"beforetoggle":p=lb}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),u=S?f!==null?f+"Capture":null:f;S=[];for(var y=c,M;y!==null;){var v=y;if(M=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||M===null||u===null||(v=dl(y,u),v!=null&&S.push(xl(y,v,M))),m)break;y=y.return}0<S.length&&(f=new p(f,g,null,n,h),d.push({event:f,listeners:S}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&n!==Zd&&(g=n.relatedTarget||n.fromElement)&&(mr(g)||g[Xr]))break t;if((p||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?mr(g):null,g!==null&&(m=Al(g),S=g.tag,g!==m||S!==5&&S!==27&&S!==6)&&(g=null)):(p=null,g=c),p!==g)){if(S=Fg,v="onMouseLeave",u="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(S=Vg,v="onPointerLeave",u="onPointerEnter",y="pointer"),m=p==null?f:Jo(p),M=g==null?f:Jo(g),f=new S(v,y+"leave",p,n,h),f.target=m,f.relatedTarget=M,v=null,mr(h)===c&&(S=new S(u,y+"enter",g,n,h),S.target=M,S.relatedTarget=m,v=S),m=v,p&&g)e:{for(S=p,u=g,y=0,M=S;M;M=cr(M))y++;for(M=0,v=u;v;v=cr(v))M++;for(;0<y-M;)S=cr(S),y--;for(;0<M-y;)u=cr(u),M--;for(;y--;){if(S===u||u!==null&&S===u.alternate)break e;S=cr(S),u=cr(u)}S=null}else S=null;p!==null&&Iv(d,f,p,S,!1),g!==null&&m!==null&&Iv(d,m,g,S,!0)}}t:{if(f=c?Jo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var _=Wg;else if(Xg(f))if(Ey)_=yb;else{_=gb;var E=mb}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&zp(c.elementType)&&(_=Wg):_=vb;if(_&&(_=_(e,c))){by(d,_,n,h);break t}E&&E(e,f,c),e==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&Yd(f,"number",f.value)}switch(E=c?Jo(c):window,e){case"focusin":(Xg(E)||E.contentEditable==="true")&&(yr=E,Jd=c,tl=null);break;case"focusout":tl=Jd=yr=null;break;case"mousedown":Qd=!0;break;case"contextmenu":case"mouseup":case"dragend":Qd=!1,Kg(d,n,h);break;case"selectionchange":if(xb)break;case"keydown":case"keyup":Kg(d,n,h)}var w;if(kp)t:{switch(e){case"compositionstart":var D="onCompositionStart";break t;case"compositionend":D="onCompositionEnd";break t;case"compositionupdate":D="onCompositionUpdate";break t}D=void 0}else vr?My(e,n)&&(D="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(D="onCompositionStart");D&&(xy&&n.locale!=="ko"&&(vr||D!=="onCompositionStart"?D==="onCompositionEnd"&&vr&&(w=_y()):(Is=h,Hp="value"in Is?Is.value:Is.textContent,vr=!0)),E=Cu(c,D),0<E.length&&(D=new Hg(D,e,null,n,h),d.push({event:D,listeners:E}),w?D.data=w:(w=Sy(n),w!==null&&(D.data=w)))),(w=ub?hb(e,n):fb(e,n))&&(D=Cu(c,"onBeforeInput"),0<D.length&&(E=new Hg("onBeforeInput","beforeinput",null,n,h),d.push({event:E,listeners:D}),E.data=w)),nE(d,e,c,n,h)}mx(d,t)})}function xl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Cu(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=dl(e,n),s!=null&&i.unshift(xl(e,s,a)),s=dl(e,t),s!=null&&i.push(xl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function cr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Iv(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=dl(n,a),c!=null&&r.unshift(xl(n,c,l))):s||(c=dl(n,a),c!=null&&r.push(xl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var sE=/\r\n?/g,aE=/\u0000|\uFFFD/g;function Ov(e){return(typeof e=="string"?e:""+e).replace(sE,`
`).replace(aE,"")}function vx(e,t){return t=Ov(t),Ov(e)===t}function Zu(){}function we(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Or(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Or(e,""+i);break;case"className":Lc(e,"class",i);break;case"tabIndex":Lc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Lc(e,n,i);break;case"style":vy(e,i,a);break;case"data":if(t!=="object"){Lc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Yc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&we(e,t,"name",s.name,s,null),we(e,t,"formEncType",s.formEncType,s,null),we(e,t,"formMethod",s.formMethod,s,null),we(e,t,"formTarget",s.formTarget,s,null)):(we(e,t,"encType",s.encType,s,null),we(e,t,"method",s.method,s,null),we(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Yc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Zu);break;case"onScroll":i!=null&&ae("scroll",e);break;case"onScrollEnd":i!=null&&ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Yc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ae("beforetoggle",e),ae("toggle",e),qc(e,"popover",i);break;case"xlinkActuate":Yi(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Yi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Yi(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Yi(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Yi(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Yi(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Yi(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Yi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Yi(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":qc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=BS.get(n)||n,qc(e,n,i))}}function Sp(e,t,n,i,s,a){switch(n){case"style":vy(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Or(e,i):(typeof i=="number"||typeof i=="bigint")&&Or(e,""+i);break;case"onScroll":i!=null&&ae("scroll",e);break;case"onScrollEnd":i!=null&&ae("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Zu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!hy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[On]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):qc(e,n,i)}}}function pn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:we(e,t,a,r,n,null)}}s&&we(e,t,"srcSet",n.srcSet,n,null),i&&we(e,t,"src",n.src,n,null);return;case"input":ae("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(rt(137,t));break;default:we(e,t,i,h,n,null)}}py(e,a,o,l,c,r,s,!1),cu(e);return;case"select":ae("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:we(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Ar(e,!!i,t,!1):n!=null&&Ar(e,!!i,n,!0);return;case"textarea":ae("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(rt(91));break;default:we(e,t,r,o,n,null)}gy(e,i,s,a),cu(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:we(e,t,l,i,n,null)}return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(i=0;i<_l.length;i++)ae(_l[i],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:we(e,t,c,i,n,null)}return;default:if(zp(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Sp(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&we(e,t,o,i,n,null))}function rE(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||we(e,t,p,null,i,d)}}for(var f in i){var p=i[f];if(d=n[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(rt(137,t));break;default:p!==d&&we(e,t,f,p,i,d)}}qd(e,r,o,l,c,h,a,s);return;case"select":p=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||we(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":f=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&we(e,t,s,a,i,l)}t=o,n=r,i=p,f!=null?Ar(e,!!n,f,!1):!!i!=!!n&&(t!=null?Ar(e,!!n,t,!0):Ar(e,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:we(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":f=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(rt(91));break;default:s!==a&&we(e,t,r,s,i,a)}my(e,f,p);return;case"option":for(var g in n)if(f=n[g],n.hasOwnProperty(g)&&f!=null&&!i.hasOwnProperty(g))switch(g){case"selected":e.selected=!1;break;default:we(e,t,g,null,i,f)}for(l in i)if(f=i[l],p=n[l],i.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case"selected":e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:we(e,t,l,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!=null&&!i.hasOwnProperty(S)&&we(e,t,S,null,i,f);for(c in i)if(f=i[c],p=n[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(rt(137,t));break;default:we(e,t,c,f,i,p)}return;default:if(zp(t)){for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!==void 0&&!i.hasOwnProperty(m)&&Sp(e,t,m,void 0,i,f);for(h in i)f=i[h],p=n[h],!i.hasOwnProperty(h)||f===p||f===void 0&&p===void 0||Sp(e,t,h,f,i,p);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&we(e,t,u,null,i,f);for(d in i)f=i[d],p=n[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||we(e,t,d,f,i,p)}var bp=null,Ep=null;function Ru(e){return e.nodeType===9?e:e.ownerDocument}function Pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function yx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Tp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pd=null;function oE(){var e=window.event;return e&&e.type==="popstate"?e===Pd?!1:(Pd=e,!0):(Pd=null,!1)}var _x=typeof setTimeout=="function"?setTimeout:void 0,lE=typeof clearTimeout=="function"?clearTimeout:void 0,Bv=typeof Promise=="function"?Promise:void 0,cE=typeof queueMicrotask=="function"?queueMicrotask:typeof Bv<"u"?function(e){return Bv.resolve(null).then(e).catch(uE)}:_x;function uE(e){setTimeout(function(){throw e})}function Ks(e){return e==="head"}function zv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&hl(r.documentElement),n&2&&hl(r.body),n&4)for(n=r.head,hl(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Dl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),Tl(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);Tl(t)}function Ap(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ap(n),Bp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function hE(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Dl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=xi(e.nextSibling),e===null)break}return null}function fE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=xi(e.nextSibling),e===null))return null;return e}function wp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function dE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function xi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Cp=null;function Fv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function xx(e,t,n){switch(t=Ru(n),e){case"html":if(e=t.documentElement,!e)throw Error(rt(452));return e;case"head":if(e=t.head,!e)throw Error(rt(453));return e;case"body":if(e=t.body,!e)throw Error(rt(454));return e;default:throw Error(rt(451))}}function hl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Bp(e)}var ui=new Map,Hv=new Set;function Du(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ls=ve.d;ve.d={f:pE,r:mE,D:gE,C:vE,L:yE,m:_E,X:ME,S:xE,M:SE};function pE(){var e=ls.f(),t=Wu();return e||t}function mE(e){var t=Wr(e);t!==null&&t.tag===5&&t.type==="form"?d_(t):ls.r(e)}var Zr=typeof document>"u"?null:document;function Mx(e,t,n){var i=Zr;if(i&&typeof t=="string"&&t){var s=ri(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Hv.has(s)||(Hv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function gE(e){ls.D(e),Mx("dns-prefetch",e,null)}function vE(e,t){ls.C(e,t),Mx("preconnect",e,t)}function yE(e,t,n){ls.L(e,t,n);var i=Zr;if(i&&e&&t){var s='link[rel="preload"][as="'+ri(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ri(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ri(n.imageSizes)+'"]')):s+='[href="'+ri(e)+'"]';var a=s;switch(t){case"style":a=Gr(e);break;case"script":a=Kr(e)}ui.has(a)||(e=Oe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ui.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Hl(a))||t==="script"&&i.querySelector(Vl(a))||(t=i.createElement("link"),pn(t,"link",e),on(t),i.head.appendChild(t)))}}function _E(e,t){ls.m(e,t);var n=Zr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ri(i)+'"][href="'+ri(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Kr(e)}if(!ui.has(a)&&(e=Oe({rel:"modulepreload",href:e},t),ui.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Vl(a)))return}i=n.createElement("link"),pn(i,"link",e),on(i),n.head.appendChild(i)}}}function xE(e,t,n){ls.S(e,t,n);var i=Zr;if(i&&e){var s=Tr(i).hoistableStyles,a=Gr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Hl(a)))o.loading=5;else{e=Oe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ui.get(a))&&xm(e,n);var l=r=i.createElement("link");on(l),pn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,nu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function ME(e,t){ls.X(e,t);var n=Zr;if(n&&e){var i=Tr(n).hoistableScripts,s=Kr(e),a=i.get(s);a||(a=n.querySelector(Vl(s)),a||(e=Oe({src:e,async:!0},t),(t=ui.get(s))&&Mm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function SE(e,t){ls.M(e,t);var n=Zr;if(n&&e){var i=Tr(n).hoistableScripts,s=Kr(e),a=i.get(s);a||(a=n.querySelector(Vl(s)),a||(e=Oe({src:e,async:!0,type:"module"},t),(t=ui.get(s))&&Mm(e,t),a=n.createElement("script"),on(a),pn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Vv(e,t,n,i){var s=(s=Bs.current)?Du(s):null;if(!s)throw Error(rt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Gr(n.href),n=Tr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Gr(n.href);var a=Tr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Hl(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ui.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ui.set(e,n),a||bE(s,e,n,r.state))),t&&i===null)throw Error(rt(528,""));return r}if(t&&i!==null)throw Error(rt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Kr(n),n=Tr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(rt(444,e))}}function Gr(e){return'href="'+ri(e)+'"'}function Hl(e){return'link[rel="stylesheet"]['+e+"]"}function Sx(e){return Oe({},e,{"data-precedence":e.precedence,precedence:null})}function bE(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),pn(t,"link",n),on(t),e.head.appendChild(t))}function Kr(e){return'[src="'+ri(e)+'"]'}function Vl(e){return"script[async]"+e}function kv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ri(n.href)+'"]');if(i)return t.instance=i,on(i),i;var s=Oe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),on(i),pn(i,"style",s),nu(i,n.precedence,e),t.instance=i;case"stylesheet":s=Gr(n.href);var a=e.querySelector(Hl(s));if(a)return t.state.loading|=4,t.instance=a,on(a),a;i=Sx(n),(s=ui.get(s))&&xm(i,s),a=(e.ownerDocument||e).createElement("link"),on(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",i),t.state.loading|=4,nu(a,n.precedence,e),t.instance=a;case"script":return a=Kr(n.src),(s=e.querySelector(Vl(a)))?(t.instance=s,on(s),s):(i=n,(s=ui.get(a))&&(i=Oe({},n),Mm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),on(s),pn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(rt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,nu(i,n.precedence,e));return t.instance}function nu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function xm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Mm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var iu=null;function Gv(e,t,n){if(iu===null){var i=new Map,s=iu=new Map;s.set(n,i)}else s=iu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Dl]||a[vn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Xv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function EE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function bx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Ml=null;function TE(){}function AE(e,t,n){if(Ml===null)throw Error(rt(475));var i=Ml;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=Gr(n.href),a=e.querySelector(Hl(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Uu.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,on(a);return}a=e.ownerDocument||e,n=Sx(n),(s=ui.get(s))&&xm(n,s),a=a.createElement("link"),on(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),pn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Uu.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function wE(){if(Ml===null)throw Error(rt(475));var e=Ml;return e.stylesheets&&e.count===0&&Rp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Rp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Uu(){if(this.count--,this.count===0){if(this.stylesheets)Rp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Lu=null;function Rp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Lu=new Map,t.forEach(CE,e),Lu=null,Uu.call(e))}function CE(e,t){if(!(t.state.loading&4)){var n=Lu.get(e);if(n)var i=n.get(null);else{n=new Map,Lu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Uu.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Sl={$$typeof:Qi,Provider:null,Consumer:null,_currentValue:va,_currentValue2:va,_threadCount:0};function RE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=od(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=od(0),this.hiddenUpdates=od(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Ex(e,t,n,i,s,a,r,o,l,c,h,d){return e=new RE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Xn(3,null,null,t),e.current=a,a.stateNode=e,t=Kp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Qp(a),e}function Tx(e){return e?(e=Mr,e):Mr}function Ax(e,t,n,i,s,a){s=Tx(s),i.context===null?i.context=s:i.pendingContext=s,i=zs(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Fs(e,i,t),n!==null&&(Zn(n,e,t),il(n,e,t))}function Wv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Sm(e,t){Wv(e,t),(e=e.alternate)&&Wv(e,t)}function wx(e){if(e.tag===13){var t=qr(e,67108864);t!==null&&Zn(t,e,67108864),Sm(e,67108864)}}var Nu=!0;function DE(e,t,n,i){var s=qt.T;qt.T=null;var a=ve.p;try{ve.p=2,bm(e,t,n,i)}finally{ve.p=a,qt.T=s}}function UE(e,t,n,i){var s=qt.T;qt.T=null;var a=ve.p;try{ve.p=8,bm(e,t,n,i)}finally{ve.p=a,qt.T=s}}function bm(e,t,n,i){if(Nu){var s=Dp(i);if(s===null)Od(e,t,i,Iu,n),qv(e,i);else if(NE(s,e,t,n,i))i.stopPropagation();else if(qv(e,i),t&4&&-1<LE.indexOf(e)){for(;s!==null;){var a=Wr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=pa(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-qn(r);o.entanglements[1]|=l,r&=~l}Fi(a),(be&6)===0&&(Eu=Pi()+500,Fl(0,!1))}}break;case 13:o=qr(a,2),o!==null&&Zn(o,a,2),Wu(),Sm(a,2)}if(a=Dp(i),a===null&&Od(e,t,i,Iu,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Od(e,t,i,null,n)}}function Dp(e){return e=Fp(e),Em(e)}var Iu=null;function Em(e){if(Iu=null,e=mr(e),e!==null){var t=Al(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=jv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Iu=e,null}function Cx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_S()){case ny:return 2;case iy:return 8;case lu:case xS:return 32;case sy:return 268435456;default:return 32}default:return 32}}var Up=!1,ks=null,Gs=null,Xs=null,bl=new Map,El=new Map,Ls=[],LE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qv(e,t){switch(e){case"focusin":case"focusout":ks=null;break;case"dragenter":case"dragleave":Gs=null;break;case"mouseover":case"mouseout":Xs=null;break;case"pointerover":case"pointerout":bl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":El.delete(t.pointerId)}}function qo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Wr(t),t!==null&&wx(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function NE(e,t,n,i,s){switch(t){case"focusin":return ks=qo(ks,e,t,n,i,s),!0;case"dragenter":return Gs=qo(Gs,e,t,n,i,s),!0;case"mouseover":return Xs=qo(Xs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return bl.set(a,qo(bl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,El.set(a,qo(El.get(a)||null,e,t,n,i,s)),!0}return!1}function Rx(e){var t=mr(e.target);if(t!==null){var n=Al(t);if(n!==null){if(t=n.tag,t===13){if(t=jv(n),t!==null){e.blockedOn=t,CS(e.priority,function(){if(n.tag===13){var i=Yn();i=Op(i);var s=qr(n,i);s!==null&&Zn(s,n,i),Sm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function su(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Zd=i,n.target.dispatchEvent(i),Zd=null}else return t=Wr(n),t!==null&&wx(t),e.blockedOn=n,!1;t.shift()}return!0}function Yv(e,t,n){su(e)&&n.delete(t)}function IE(){Up=!1,ks!==null&&su(ks)&&(ks=null),Gs!==null&&su(Gs)&&(Gs=null),Xs!==null&&su(Xs)&&(Xs=null),bl.forEach(Yv),El.forEach(Yv)}function Xc(e,t){e.blockedOn===t&&(e.blockedOn=null,Up||(Up=!0,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,IE)))}var Wc=null;function Zv(e){Wc!==e&&(Wc=e,nn.unstable_scheduleCallback(nn.unstable_NormalPriority,function(){Wc===e&&(Wc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Em(i||n)===null)continue;break}var a=Wr(n);a!==null&&(e.splice(t,3),t-=3,up(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Tl(e){function t(l){return Xc(l,e)}ks!==null&&Xc(ks,e),Gs!==null&&Xc(Gs,e),Xs!==null&&Xc(Xs,e),bl.forEach(t),El.forEach(t);for(var n=0;n<Ls.length;n++){var i=Ls[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ls.length&&(n=Ls[0],n.blockedOn===null);)Rx(n),n.blockedOn===null&&Ls.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[On]||null;if(typeof a=="function")r||Zv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[On]||null)o=r.formAction;else if(Em(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Zv(n)}}}function Tm(e){this._internalRoot=e}Ku.prototype.render=Tm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(rt(409));var n=t.current,i=Yn();Ax(n,i,e,t,null,null)};Ku.prototype.unmount=Tm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ax(e.current,2,null,e,null,null),Wu(),t[Xr]=null}};function Ku(e){this._internalRoot=e}Ku.prototype.unstable_scheduleHydration=function(e){if(e){var t=cy();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ls.length&&t!==0&&t<Ls[n].priority;n++);Ls.splice(n,0,e),n===0&&Rx(e)}};var Kv=Jv.version;if(Kv!=="19.1.1")throw Error(rt(527,Kv,"19.1.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(rt(188)):(e=Object.keys(e).join(","),Error(rt(268,e)));return e=fS(t),e=e!==null?$v(e):null,e=e===null?null:e.stateNode,e};var OE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:qt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Yo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Yo.isDisabled&&Yo.supportsFiber))try{wl=Yo.inject(OE),Wn=Yo}catch{}var Yo;Ju.createRoot=function(e,t){if(!Qv(e))throw Error(rt(299));var n=!1,i="",s=E_,a=T_,r=A_,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=Ex(e,1,!1,null,null,n,i,s,a,r,o,null),e[Xr]=t.current,_m(e),new Tm(t)};Ju.hydrateRoot=function(e,t,n){if(!Qv(e))throw Error(rt(299));var i=!1,s="",a=E_,r=T_,o=A_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=Ex(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=Tx(null),n=t.current,i=Yn(),i=Op(i),s=zs(i),s.callback=null,Fs(n,s,i),n=i,t.current.lanes=n,Rl(t,n),Fi(t),e[Xr]=t.current,_m(e),new Ku(t)};Ju.version="19.1.1"});var Nx=Ss((ER,Lx)=>{"use strict";function Ux(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ux)}catch(e){console.error(e)}}Ux(),Lx.exports=Dx()});var ut=j0(Ec()),FM=j0(Nx());var t1=0,n0=1,e1=2;var i0=1,n1=2,mi=3,ms=0,Un=1,Bn=2,ys=0,za=1,s0=2,a0=3,r0=4,i1=5,sa=100,s1=101,a1=102,r1=103,o1=104,l1=200,c1=201,u1=202,h1=203,gh=204,vh=205,f1=206,d1=207,p1=208,m1=209,g1=210,v1=211,y1=212,_1=213,x1=214,Fh=0,Hh=1,Vh=2,Fa=3,kh=4,Gh=5,Xh=6,Wh=7,qh=0,M1=1,S1=2,_s=0,b1=1,E1=2,T1=3,A1=4,w1=5,C1=6,R1=7;var o0=300,Xa=301,Wa=302,Yh=303,Zh=304,dc=306,yh=1e3,ia=1001,_h=1002,di=1003,D1=1004;var pc=1005;var Ai=1006,Kh=1007;var ca=1008;var Ci=1009,l0=1010,c0=1011,_o=1012,Jh=1013,ua=1014,ki=1015,xo=1016,Qh=1017,jh=1018,Mo=1020,u0=35902,h0=35899,f0=1021,d0=1022,gi=1023,uo=1026,So=1027,p0=1028,$h=1029,m0=1030,tf=1031;var ef=1033,mc=33776,gc=33777,vc=33778,yc=33779,nf=35840,sf=35841,af=35842,rf=35843,of=36196,lf=37492,cf=37496,uf=37808,hf=37809,ff=37810,df=37811,pf=37812,mf=37813,gf=37814,vf=37815,yf=37816,_f=37817,xf=37818,Mf=37819,Sf=37820,bf=37821,Ef=36492,Tf=36494,Af=36495,wf=36283,Cf=36284,Rf=36285,Df=36286;var Zl=2300,xh=2301,mh=2302,Zm=2400,Km=2401,Jm=2402;var U1=3200,L1=3201;var g0=0,N1=1,xs="",Rn="srgb",Ha="srgb-linear",Kl="linear",Ee="srgb";var Pa=7680;var Qm=519,I1=512,O1=513,P1=514,v0=515,B1=516,z1=517,F1=518,H1=519,jm=35044,y0=35048;var _0="300 es",Ti=2e3,Jl=2001;var gs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ix=1234567,ql=Math.PI/180,ho=180/Math.PI;function bo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[e&255]+_n[e>>8&255]+_n[e>>16&255]+_n[e>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function x0(e,t){return(e%t+t)%t}function PE(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function BE(e,t,n){return e!==t?(n-e)/(t-e):0}function Yl(e,t,n){return(1-n)*e+n*t}function zE(e,t,n,i){return Yl(e,t,1-Math.exp(-n*i))}function FE(e,t=1){return t-Math.abs(x0(e,t*2)-t)}function HE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function VE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function kE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function GE(e,t){return e+Math.random()*(t-e)}function XE(e){return e*(.5-Math.random())}function WE(e){e!==void 0&&(Ix=e);let t=Ix+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qE(e){return e*ql}function YE(e){return e*ho}function ZE(e){return(e&e-1)===0&&e!==0}function KE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function JE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function QE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),h=r((t+i)/2),d=a((t-i)/2),f=r((t-i)/2),p=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*f,o*c);break;case"YZY":e.set(l*f,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*f,o*h,o*c);break;case"XZX":e.set(o*h,l*g,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*g,o*c);break;case"ZYZ":e.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Cn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var M0={DEG2RAD:ql,RAD2DEG:ho,generateUUID:bo,clamp:oe,euclideanModulo:x0,mapLinear:PE,inverseLerp:BE,lerp:Yl,damp:zE,pingpong:FE,smoothstep:HE,smootherstep:VE,randInt:kE,randFloat:GE,randFloatSpread:XE,seededRandom:WE,degToRad:qE,radToDeg:YE,isPowerOfTwo:ZE,ceilPowerOfTwo:KE,floorPowerOfTwo:JE,setQuaternionFromProperEuler:QE,normalize:Cn,denormalize:lo},he=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=a[r+0],p=a[r+1],g=a[r+2],S=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d;return}if(o===1){t[n+0]=f,t[n+1]=p,t[n+2]=g,t[n+3]=S;return}if(d!==S||l!==f||c!==p||h!==g){let m=1-o,u=l*f+c*p+h*g+d*S,y=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let _=Math.sqrt(M),E=Math.atan2(_,u*y);m=Math.sin(m*E)/_,o=Math.sin(o*E)/_}let v=o*y;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,d=d*m+S*v,m===1-o){let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],f=a[r+1],p=a[r+2],g=a[r+3];return t[n]=o*g+h*d+l*p-c*f,t[n+1]=l*g+h*f+c*d-o*p,t[n+2]=c*g+h*p+o*f-l*d,t[n+3]=h*g-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),f=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ox.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ox.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Am.copy(this).projectOnVector(t),this.sub(Am)}reflect(t){return this.sub(Am.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Am=new Z,Ox=new vs,Qt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],g=i[8],S=s[0],m=s[3],u=s[6],y=s[1],M=s[4],v=s[7],_=s[2],E=s[5],w=s[8];return a[0]=r*S+o*y+l*_,a[3]=r*m+o*M+l*E,a[6]=r*u+o*v+l*w,a[1]=c*S+h*y+d*_,a[4]=c*m+h*M+d*E,a[7]=c*u+h*v+d*w,a[2]=f*S+p*y+g*_,a[5]=f*m+p*M+g*E,a[8]=f*u+p*v+g*w,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,f=o*l-h*a,p=c*a-r*l,g=n*d+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=d*S,t[1]=(s*c-h*i)*S,t[2]=(o*i-s*r)*S,t[3]=f*S,t[4]=(h*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=p*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(wm.makeScale(t,n)),this}rotate(t){return this.premultiply(wm.makeRotation(-t)),this}translate(t,n){return this.premultiply(wm.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wm=new Qt;function S0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ql(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function V1(){let e=Ql("canvas");return e.style.display="block",e}var Px={};function fo(e){e in Px||(Px[e]=!0,console.warn(e))}function k1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Bx=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zx=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jE(){let e={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ee&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ee&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Kl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ha]:{primaries:t,whitePoint:i,transfer:Kl,toXYZ:Bx,fromXYZ:zx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Bx,fromXYZ:zx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),e}var fe=jE();function ps(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function co(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Jr,Mh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jr===void 0&&(Jr=Ql("canvas")),Jr.width=t.width,Jr.height=t.height;let s=Jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Jr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ql("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ps(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ps(n[i]/255)*255):n[i]=ps(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$E=0,po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=bo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Cm(s[r].image)):a.push(Cm(s[r]))}else a=Cm(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Cm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Mh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tT=0,Rm=new Z,jn=class e extends gs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ia,s=ia,a=Ai,r=ca,o=gi,l=Ci,c=e.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=bo(),this.name="",this.source=new po(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Rm).x}get height(){return this.source.getSize(Rm).y}get depth(){return this.source.getSize(Rm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==o0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yh:t.x=t.x-Math.floor(t.x);break;case ia:t.x=t.x<0?0:1;break;case _h:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yh:t.y=t.y-Math.floor(t.y);break;case ia:t.y=t.y<0?0:1;break;case _h:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=o0;jn.DEFAULT_ANISOTROPY=1;var ke=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(c+1)/2,v=(p+1)/2,_=(u+1)/2,E=(h+f)/4,w=(d+S)/4,D=(g+m)/4;return M>v&&M>_?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=E/i,a=w/i):v>_?v<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),i=E/s,a=D/s):_<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),i=w/a,s=D/a),this.set(i,s,a,n),this}let y=Math.sqrt((m-g)*(m-g)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-S)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sh=class extends gs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ke(0,0,t,n),this.scissorTest=!1,this.viewport=new ke(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new jn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new po(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends Sh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},jl=class extends jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=ia,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bh=class extends jn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=di,this.minFilter=di,this.wrapR=ia,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var aa=class{constructor(t=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Si.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Si.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Si.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Si):Si.fromBufferAttribute(a,r),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qu.copy(i.boundingBox)),Qu.applyMatrix4(t.matrixWorld),this.union(Qu)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kl),ju.subVectors(this.max,kl),Qr.subVectors(t.a,kl),jr.subVectors(t.b,kl),$r.subVectors(t.c,kl),Js.subVectors(jr,Qr),Qs.subVectors($r,jr),La.subVectors(Qr,$r);let n=[0,-Js.z,Js.y,0,-Qs.z,Qs.y,0,-La.z,La.y,Js.z,0,-Js.x,Qs.z,0,-Qs.x,La.z,0,-La.x,-Js.y,Js.x,0,-Qs.y,Qs.x,0,-La.y,La.x,0];return!Dm(n,Qr,jr,$r,ju)||(n=[1,0,0,0,1,0,0,0,1],!Dm(n,Qr,jr,$r,ju))?!1:($u.crossVectors(Js,Qs),n=[$u.x,$u.y,$u.z],Dm(n,Qr,jr,$r,ju))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Si=new Z,Qu=new aa,Qr=new Z,jr=new Z,$r=new Z,Js=new Z,Qs=new Z,La=new Z,kl=new Z,ju=new Z,$u=new Z,Na=new Z;function Dm(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Na.fromArray(e,a);let o=s.x*Math.abs(Na.x)+s.y*Math.abs(Na.y)+s.z*Math.abs(Na.z),l=t.dot(Na),c=n.dot(Na),h=i.dot(Na);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var eT=new aa,Gl=new Z,Um=new Z,mo=class{constructor(t=new Z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):eT.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gl.subVectors(t,this.center);let n=Gl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Gl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Um.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gl.copy(t.center).add(Um)),this.expandByPoint(Gl.copy(t.center).sub(Um))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new Z,Lm=new Z,th=new Z,js=new Z,Nm=new Z,eh=new Z,Im=new Z,Eh=class{constructor(t=new Z,n=new Z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=us.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,n),us.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Lm.copy(t).add(n).multiplyScalar(.5),th.copy(n).sub(t).normalize(),js.copy(this.origin).sub(Lm);let a=t.distanceTo(n)*.5,r=-this.direction.dot(th),o=js.dot(this.direction),l=-js.dot(th),c=js.lengthSq(),h=Math.abs(1-r*r),d,f,p,g;if(h>0)if(d=r*l-o,f=r*o-l,g=a*h,d>=0)if(f>=-g)if(f<=g){let S=1/h;d*=S,f*=S,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lm).addScaledVector(th,f),p}intersectSphere(t,n){us.subVectors(t.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,n,i,s,a){Nm.subVectors(n,t),eh.subVectors(i,t),Im.crossVectors(Nm,eh);let r=this.direction.dot(Im),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;js.subVectors(this.origin,t);let l=o*this.direction.dot(eh.crossVectors(js,eh));if(l<0)return null;let c=o*this.direction.dot(Nm.cross(js));if(c<0||l+c>r)return null;let h=-o*js.dot(Im);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class e{constructor(t,n,i,s,a,r,o,l,c,h,d,f,p,g,S,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,h,d,f,p,g,S,m)}set(t,n,i,s,a,r,o,l,c,h,d,f,p,g,S,m){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),a=1/to.setFromMatrixColumn(t,1).length(),r=1/to.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=r*h,p=r*d,g=o*h,S=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=f-S*c,n[9]=-o*l,n[2]=S-f*c,n[6]=g+p*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,S=c*d;n[0]=f+S*o,n[4]=g*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-g,n[6]=S+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,S=c*d;n[0]=f-S*o,n[4]=-r*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=r*h,n[9]=S-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*h,p=r*d,g=o*h,S=o*d;n[0]=l*h,n[4]=g*c-p,n[8]=f*c+S,n[1]=l*d,n[5]=S*c+f,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*h,n[4]=S-f*d,n[8]=g*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*d+g,n[10]=f-S*d}else if(t.order==="XZY"){let f=r*l,p=r*c,g=o*l,S=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=f*d+S,n[5]=r*h,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*h,n[10]=S*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nT,t,iT)}lookAt(t,n,i){let s=this.elements;return Jn.subVectors(t,n),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),$s.crossVectors(i,Jn),$s.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),$s.crossVectors(i,Jn)),$s.normalize(),nh.crossVectors(Jn,$s),s[0]=$s.x,s[4]=nh.x,s[8]=Jn.x,s[1]=$s.y,s[5]=nh.y,s[9]=Jn.y,s[2]=$s.z,s[6]=nh.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],g=i[2],S=i[6],m=i[10],u=i[14],y=i[3],M=i[7],v=i[11],_=i[15],E=s[0],w=s[4],D=s[8],T=s[12],b=s[1],R=s[5],N=s[9],z=s[13],H=s[2],Y=s[6],Q=s[10],ot=s[14],W=s[3],_t=s[7],St=s[11],mt=s[15];return a[0]=r*E+o*b+l*H+c*W,a[4]=r*w+o*R+l*Y+c*_t,a[8]=r*D+o*N+l*Q+c*St,a[12]=r*T+o*z+l*ot+c*mt,a[1]=h*E+d*b+f*H+p*W,a[5]=h*w+d*R+f*Y+p*_t,a[9]=h*D+d*N+f*Q+p*St,a[13]=h*T+d*z+f*ot+p*mt,a[2]=g*E+S*b+m*H+u*W,a[6]=g*w+S*R+m*Y+u*_t,a[10]=g*D+S*N+m*Q+u*St,a[14]=g*T+S*z+m*ot+u*mt,a[3]=y*E+M*b+v*H+_*W,a[7]=y*w+M*R+v*Y+_*_t,a[11]=y*D+M*N+v*Q+_*St,a[15]=y*T+M*z+v*ot+_*mt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],S=t[7],m=t[11],u=t[15];return g*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*p-i*l*p)+S*(+n*l*p-n*c*f+a*r*f-s*r*p+s*c*h-a*l*h)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*h-i*c*h)+u*(-s*o*h-n*l*d+n*o*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],S=t[13],m=t[14],u=t[15],y=d*m*c-S*f*c+S*l*p-o*m*p-d*l*u+o*f*u,M=g*f*c-h*m*c-g*l*p+r*m*p+h*l*u-r*f*u,v=h*S*c-g*d*c+g*o*p-r*S*p-h*o*u+r*d*u,_=g*d*l-h*S*l-g*o*f+r*S*f+h*o*m-r*d*m,E=n*y+i*M+s*v+a*_;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=y*w,t[1]=(S*f*a-d*m*a-S*s*p+i*m*p+d*s*u-i*f*u)*w,t[2]=(o*m*a-S*l*a+S*s*c-i*m*c-o*s*u+i*l*u)*w,t[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*p-i*l*p)*w,t[4]=M*w,t[5]=(h*m*a-g*f*a+g*s*p-n*m*p-h*s*u+n*f*u)*w,t[6]=(g*l*a-r*m*a-g*s*c+n*m*c+r*s*u-n*l*u)*w,t[7]=(r*f*a-h*l*a+h*s*c-n*f*c-r*s*p+n*l*p)*w,t[8]=v*w,t[9]=(g*d*a-h*S*a-g*i*p+n*S*p+h*i*u-n*d*u)*w,t[10]=(r*S*a-g*o*a+g*i*c-n*S*c-r*i*u+n*o*u)*w,t[11]=(h*o*a-r*d*a-h*i*c+n*d*c+r*i*p-n*o*p)*w,t[12]=_*w,t[13]=(h*S*s-g*d*s+g*i*f-n*S*f-h*i*m+n*d*m)*w,t[14]=(g*o*s-r*S*s-g*i*l+n*S*l+r*i*m-n*o*m)*w,t[15]=(r*d*s-h*o*s+h*i*l-n*d*l-r*i*f+n*o*f)*w,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,h=r+r,d=o+o,f=a*c,p=a*h,g=a*d,S=r*h,m=r*d,u=o*d,y=l*c,M=l*h,v=l*d,_=i.x,E=i.y,w=i.z;return s[0]=(1-(S+u))*_,s[1]=(p+v)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+u))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+M)*w,s[9]=(m-y)*w,s[10]=(1-(f+S))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=to.set(s[0],s[1],s[2]).length(),r=to.set(s[4],s[5],s[6]).length(),o=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let c=1/a,h=1/r,d=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,n.setFromRotationMatrix(bi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Ti,l=!1){let c=this.elements,h=2*a/(n-t),d=2*a/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s),g,S;if(l)g=a/(r-a),S=r*a/(r-a);else if(o===Ti)g=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Jl)g=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ti,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s),g,S;if(l)g=1/(r-a),S=r/(r-a);else if(o===Ti)g=-2/(r-a),S=-(r+a)/(r-a);else if(o===Jl)g=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},to=new Z,bi=new Ze,nT=new Z(0,0,0),iT=new Z(1,1,1),$s=new Z,nh=new Z,Jn=new Z,Fx=new Ze,Hx=new vs,wi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Fx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fx,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Hx.setFromEuler(this),this.setFromQuaternion(Hx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var $l=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sT=0,Vx=new Z,eo=new vs,hs=new Ze,ih=new Z,Xl=new Z,aT=new Z,rT=new vs,kx=new Z(1,0,0),Gx=new Z(0,1,0),Xx=new Z(0,0,1),Wx={type:"added"},oT={type:"removed"},no={type:"childadded",child:null},Om={type:"childremoved",child:null},Dn=class e extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sT++}),this.uuid=bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new wi,i=new vs,s=new Z(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Qt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return eo.setFromAxisAngle(t,n),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,n){return eo.setFromAxisAngle(t,n),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(kx,t)}rotateY(t){return this.rotateOnAxis(Gx,t)}rotateZ(t){return this.rotateOnAxis(Xx,t)}translateOnAxis(t,n){return Vx.copy(t).applyQuaternion(this.quaternion),this.position.add(Vx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(kx,t)}translateY(t){return this.translateOnAxis(Gx,t)}translateZ(t){return this.translateOnAxis(Xx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?ih.copy(t):ih.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(Xl,ih,this.up):hs.lookAt(ih,Xl,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(hs),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wx),no.child=t,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(oT),Om.child=t,this.dispatchEvent(Om),Om.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wx),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,t,aT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xl,rT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Dn.DEFAULT_UP=new Z(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new Z,fs=new Z,Pm=new Z,ds=new Z,io=new Z,so=new Z,qx=new Z,Bm=new Z,zm=new Z,Fm=new Z,Hm=new ke,Vm=new ke,km=new ke,na=class e{constructor(t=new Z,n=new Z,i=new Z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ei.subVectors(t,n),s.cross(Ei);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Ei.subVectors(s,n),fs.subVectors(i,n),Pm.subVectors(t,n);let r=Ei.dot(Ei),o=Ei.dot(fs),l=Ei.dot(Pm),c=fs.dot(fs),h=fs.dot(Pm),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,g=(r*h-o*l)*f;return a.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,ds.x),l.addScaledVector(r,ds.y),l.addScaledVector(o,ds.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Hm.setScalar(0),Vm.setScalar(0),km.setScalar(0),Hm.fromBufferAttribute(t,n),Vm.fromBufferAttribute(t,i),km.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Hm,a.x),r.addScaledVector(Vm,a.y),r.addScaledVector(km,a.z),r}static isFrontFacing(t,n,i,s){return Ei.subVectors(i,n),fs.subVectors(t,n),Ei.cross(fs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ei.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;io.subVectors(s,i),so.subVectors(a,i),Bm.subVectors(t,i);let l=io.dot(Bm),c=so.dot(Bm);if(l<=0&&c<=0)return n.copy(i);zm.subVectors(t,s);let h=io.dot(zm),d=so.dot(zm);if(h>=0&&d<=h)return n.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(io,r);Fm.subVectors(t,a);let p=io.dot(Fm),g=so.dot(Fm);if(g>=0&&p<=g)return n.copy(a);let S=p*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(so,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return qx.subVectors(a,s),o=(d-h)/(d-h+(p-g)),n.copy(s).addScaledVector(qx,o);let u=1/(m+S+f);return r=S*u,o=f*u,n.copy(i).addScaledVector(io,r).addScaledVector(so,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ta={h:0,s:0,l:0},sh={h:0,s:0,l:0};function Gm(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var se=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=fe.workingColorSpace){return this.r=t,this.g=n,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=fe.workingColorSpace){if(t=x0(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Gm(r,a,t+1/3),this.g=Gm(r,a,t),this.b=Gm(r,a,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,n=Rn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Rn){let i=G1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return fe.workingToColorSpace(xn.copy(this),t),Math.round(oe(xn.r*255,0,255))*65536+Math.round(oe(xn.g*255,0,255))*256+Math.round(oe(xn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=fe.workingColorSpace){fe.workingToColorSpace(xn.copy(this),n);let i=xn.r,s=xn.g,a=xn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=fe.workingColorSpace){return fe.workingToColorSpace(xn.copy(this),n),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Rn){fe.workingToColorSpace(xn.copy(this),t);let n=xn.r,i=xn.g,s=xn.b;return t!==Rn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ta),this.setHSL(ta.h+t,ta.s+n,ta.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ta),t.getHSL(sh);let i=Yl(ta.h,sh.h,n),s=Yl(ta.s,sh.s,n),a=Yl(ta.l,sh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new se;se.NAMES=G1;var lT=0,ra=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lT++}),this.uuid=bo(),this.name="",this.type="Material",this.blending=za,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=vh,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==za&&(i.blending=this.blending),this.side!==ms&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gh&&(i.blendSrc=this.blendSrc),this.blendDst!==vh&&(i.blendDst=this.blendDst),this.blendEquation!==sa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pa&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pa&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pa&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tc=class extends ra{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new Z,ah=new he,cT=0,Sn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cT++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=jm,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ah.fromBufferAttribute(this,n),ah.applyMatrix3(t),this.setXY(n,ah.x,ah.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix3(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyMatrix4(t),this.setXYZ(n,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.applyNormalMatrix(t),this.setXYZ(n,je.x,je.y,je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)je.fromBufferAttribute(this,n),je.transformDirection(t),this.setXYZ(n,je.x,je.y,je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=lo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Cn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=lo(n,this.array)),n}setX(t,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=lo(n,this.array)),n}setY(t,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=lo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=lo(n,this.array)),n}setW(t,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=Cn(n,this.array),i=Cn(i,this.array),s=Cn(s,this.array),a=Cn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jm&&(t.usage=this.usage),t}};var ec=class extends Sn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var nc=class extends Sn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var fi=class extends Sn{constructor(t,n,i){super(new Float32Array(t),n,i)}},uT=0,hi=new Ze,Xm=new Dn,ao=new Z,Qn=new aa,Wl=new aa,un=new Z,pi=class e extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(S0(t)?nc:ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Qt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,n,i){return hi.makeTranslation(t,n,i),this.applyMatrix4(hi),this}scale(t,n,i){return hi.makeScale(t,n,i),this.applyMatrix4(hi),this}lookAt(t){return Xm.lookAt(t),Xm.updateMatrix(),this.applyMatrix4(Xm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fi(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Qn.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Wl.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Qn.min,Wl.min),Qn.expandByPoint(un),un.addVectors(Qn.max,Wl.max),Qn.expandByPoint(un)):(Qn.expandByPoint(Wl.min),Qn.expandByPoint(Wl.max))}Qn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(ao.fromBufferAttribute(t,c),un.add(ao)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new Z,l[D]=new Z;let c=new Z,h=new Z,d=new Z,f=new he,p=new he,g=new he,S=new Z,m=new Z;function u(D,T,b){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),f.fromBufferAttribute(a,D),p.fromBufferAttribute(a,T),g.fromBufferAttribute(a,b),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(S.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(S),o[T].add(S),o[b].add(S),l[D].add(m),l[T].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,T=y.length;D<T;++D){let b=y[D],R=b.start,N=b.count;for(let z=R,H=R+N;z<H;z+=3)u(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new Z,v=new Z,_=new Z,E=new Z;function w(D){_.fromBufferAttribute(s,D),E.copy(_);let T=o[D];M.copy(T),M.sub(_.multiplyScalar(_.dot(T))).normalize(),v.crossVectors(E,T);let R=v.dot(l[D])<0?-1:1;r.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,T=y.length;D<T;++D){let b=y[D],R=b.start,N=b.count;for(let z=R,H=R+N;z<H;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Sn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new Z,a=new Z,r=new Z,o=new Z,l=new Z,c=new Z,h=new Z,d=new Z;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),S=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(n,g),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)un.fromBufferAttribute(t,n),un.normalize(),t.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Sn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yx=new Ze,Ia=new Eh,rh=new mo,Zx=new Z,oh=new Z,lh=new Z,ch=new Z,Wm=new Z,uh=new Z,Kx=new Z,hh=new Z,bn=class extends Dn{constructor(t=new pi,n=new tc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){uh.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Wm.fromBufferAttribute(d,t),r?uh.addScaledVector(Wm,h):uh.addScaledVector(Wm.sub(n),h))}n.add(uh)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rh.copy(i.boundingSphere),rh.applyMatrix4(a),Ia.copy(t.ray).recast(t.near),!(rh.containsPoint(Ia.origin)===!1&&(Ia.intersectSphere(rh,Zx)===null||Ia.origin.distanceToSquared(Zx)>(t.far-t.near)**2))&&(Yx.copy(a).invert(),Ia.copy(t.ray).applyMatrix4(Yx),!(i.boundingBox!==null&&Ia.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ia)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,S=f.length;g<S;g++){let m=f[g],u=r[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,_=M;v<_;v+=3){let E=o.getX(v),w=o.getX(v+1),D=o.getX(v+2);s=fh(this,u,t,i,c,h,d,E,w,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let y=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);s=fh(this,r,t,i,c,h,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,S=f.length;g<S;g++){let m=f[g],u=r[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,_=M;v<_;v+=3){let E=v,w=v+1,D=v+2;s=fh(this,u,t,i,c,h,d,E,w,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=g,u=S;m<u;m+=3){let y=m,M=m+1,v=m+2;s=fh(this,r,t,i,c,h,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function hT(e,t,n,i,s,a,r,o){let l;if(t.side===Un?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ms,o),l===null)return null;hh.copy(o),hh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hh);return c<n.near||c>n.far?null:{distance:c,point:hh.clone(),object:e}}function fh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,oh),e.getVertexPosition(l,lh),e.getVertexPosition(c,ch);let h=hT(e,t,n,i,oh,lh,ch,Kx);if(h){let d=new Z;na.getBarycoord(Kx,oh,lh,ch,d),s&&(h.uv=na.getInterpolatedAttribute(s,o,l,c,d,new he)),a&&(h.uv1=na.getInterpolatedAttribute(a,o,l,c,d,new he)),r&&(h.normal=na.getInterpolatedAttribute(r,o,l,c,d,new Z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Z,materialIndex:0};na.getNormal(oh,lh,ch,f.normal),h.face=f,h.barycoord=d}return h}var go=class e extends pi{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,i,n,t,r,a,0),g("z","y","x",1,-1,i,n,-t,r,a,1),g("x","z","y",1,1,t,i,n,s,r,2),g("x","z","y",1,-1,t,i,-n,s,r,3),g("x","y","z",1,-1,t,n,i,s,a,4),g("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new fi(c,3)),this.setAttribute("normal",new fi(h,3)),this.setAttribute("uv",new fi(d,2));function g(S,m,u,y,M,v,_,E,w,D,T){let b=v/w,R=_/D,N=v/2,z=_/2,H=E/2,Y=w+1,Q=D+1,ot=0,W=0,_t=new Z;for(let St=0;St<Q;St++){let mt=St*R-z;for(let Gt=0;Gt<Y;Gt++){let Vt=Gt*b-N;_t[S]=Vt*y,_t[m]=mt*M,_t[u]=H,c.push(_t.x,_t.y,_t.z),_t[S]=0,_t[m]=0,_t[u]=E>0?1:-1,h.push(_t.x,_t.y,_t.z),d.push(Gt/w),d.push(1-St/D),ot+=1}}for(let St=0;St<D;St++)for(let mt=0;mt<w;mt++){let Gt=f+mt+Y*St,Vt=f+mt+Y*(St+1),jt=f+(mt+1)+Y*(St+1),Zt=f+(mt+1)+Y*St;l.push(Gt,Vt,Zt),l.push(Vt,jt,Zt),W+=6}o.addGroup(p,W,T),p+=W,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qa(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function En(e){let t={};for(let n=0;n<e.length;n++){let i=qa(e[n]);for(let s in i)t[s]=i[s]}return t}function fT(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function b0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var X1={clone:qa,merge:En},dT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends ra{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dT,this.fragmentShader=pT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qa(t.uniforms),this.uniformsGroups=fT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},ic=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ea=new Z,Jx=new he,Qx=new he,Mn=class extends ic{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ea.x,ea.y).multiplyScalar(-t/ea.z),ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ea.x,ea.y).multiplyScalar(-t/ea.z)}getViewSize(t,n){return this.getViewBounds(t,Jx,Qx),n.subVectors(Qx,Jx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ql*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ro=-90,oo=1,Th=class extends Dn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(ro,oo,t,n);s.layers=this.layers,this.add(s);let a=new Mn(ro,oo,t,n);a.layers=this.layers,this.add(a);let r=new Mn(ro,oo,t,n);r.layers=this.layers,this.add(r);let o=new Mn(ro,oo,t,n);o.layers=this.layers,this.add(o);let l=new Mn(ro,oo,t,n);l.layers=this.layers,this.add(l);let c=new Mn(ro,oo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sc=class extends jn{constructor(t=[],n=Xa,i,s,a,r,o,l,c,h){super(t,n,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ah=class extends Vi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new go(5,5,5),a=new $n({name:"CubemapFromEquirect",uniforms:qa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:ys});a.uniforms.tEquirect.value=n;let r=new bn(s,a),o=n.minFilter;return n.minFilter===ca&&(n.minFilter=Ai),new Th(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Ba=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mT={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ba,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ba,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ba,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mT)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Ba;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Va=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var qm=new Z,gT=new Z,vT=new Qt,Hi=class{constructor(t=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=qm.subVectors(i,n).cross(gT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(qm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||vT.getNormalMatrix(t),s=this.coplanarPoint(qm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oa=new mo,yT=new he(.5,.5),dh=new Z,yo=class{constructor(t=new Hi,n=new Hi,i=new Hi,s=new Hi,a=new Hi,r=new Hi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ti,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],p=a[7],g=a[8],S=a[9],m=a[10],u=a[11],y=a[12],M=a[13],v=a[14],_=a[15];if(s[0].setComponents(c-r,p-h,u-g,_-y).normalize(),s[1].setComponents(c+r,p+h,u+g,_+y).normalize(),s[2].setComponents(c+o,p+d,u+S,_+M).normalize(),s[3].setComponents(c-o,p-d,u-S,_-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,u-m,_-v).normalize();else if(s[4].setComponents(c-l,p-f,u-m,_-v).normalize(),n===Ti)s[5].setComponents(c+l,p+f,u+m,_+v).normalize();else if(n===Jl)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oa.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oa)}intersectsSprite(t){Oa.center.set(0,0,0);let n=yT.distanceTo(t.center);return Oa.radius=.7071067811865476+n,Oa.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oa)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(dh.x=s.normal.x>0?t.max.x:t.min.x,dh.y=s.normal.y>0?t.max.y:t.min.y,dh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ac=class extends jn{constructor(t,n,i=ua,s,a,r,o=di,l=di,c,h=uo,d=1){if(h!==uo&&h!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},rc=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var oc=class e extends pi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=n/l,p=[],g=[],S=[],m=[];for(let u=0;u<h;u++){let y=u*f-r;for(let M=0;M<c;M++){let v=M*d-a;g.push(v,-y,0),S.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let M=y+c*u,v=y+c*(u+1),_=y+1+c*(u+1),E=y+1+c*u;p.push(M,v,E),p.push(v,_,E)}this.setIndex(p),this.setAttribute("position",new fi(g,3)),this.setAttribute("normal",new fi(S,3)),this.setAttribute("uv",new fi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var lc=class extends ra{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=g0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wh=class extends ra{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ch=class extends ra{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ph(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function _T(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var ka=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rh=class extends ka{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zm,endingEnd:Zm}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Km:a=t,o=2*n-i;break;case Jm:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Km:r=t,l=2*i-n;break;case Jm:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),S=g*g,m=S*g,u=-f*m+2*f*S-f*g,y=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*S+.5*g,v=p*m-p*S;for(let _=0;_!==o;++_)a[_]=u*r[h+_]+y*r[c+_]+M*r[l+_]+v*r[d+_];return a}},Dh=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}},Uh=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ph(n,this.TimeBufferType),this.values=ph(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ph(t.times,Array),values:ph(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case Zl:n=this.InterpolantFactoryMethodDiscrete;break;case xh:n=this.InterpolantFactoryMethodLinear;break;case mh:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zl;case this.InterpolantFactoryMethodLinear:return xh;case this.InterpolantFactoryMethodSmooth:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&_T(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let g=0;g!==i;++g){let S=n[d+g];if(S!==n[f+g]||S!==n[p+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,f=r*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=xh;var oa=class extends ti{constructor(t,n,i){super(t,n,i)}};oa.prototype.ValueTypeName="bool";oa.prototype.ValueBufferType=Array;oa.prototype.DefaultInterpolation=Zl;oa.prototype.InterpolantFactoryMethodLinear=void 0;oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Lh.prototype.ValueTypeName="color";var Nh=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Nh.prototype.ValueTypeName="number";var Ih=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)vs.slerpFlat(a,0,r,c-o,r,c,l);return a}},cc=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Ih(this.times,this.values,this.getValueSize(),t)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends ti{constructor(t,n,i){super(t,n,i)}};la.prototype.ValueTypeName="string";la.prototype.ValueBufferType=Array;la.prototype.DefaultInterpolation=Zl;la.prototype.InterpolantFactoryMethodLinear=void 0;la.prototype.InterpolantFactoryMethodSmooth=void 0;var Oh=class extends ti{constructor(t,n,i,s){super(t,n,i,s)}};Oh.prototype.ValueTypeName="vector";var Ph=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},W1=new Ph,Bh=class{constructor(t){this.manager=t!==void 0?t:W1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bh.DEFAULT_MATERIAL_NAME="__DEFAULT";var uc=class extends Dn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var Ym=new Ze,jx=new Z,$x=new Z,$m=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;jx.setFromMatrixPosition(t.matrixWorld),n.position.copy(jx),$x.setFromMatrixPosition(t.target.matrixWorld),n.lookAt($x),n.updateMatrixWorld(),Ym.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ym,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ym)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ga=class extends ic{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},t0=class extends $m{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hc=class extends uc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new t0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},fc=class extends uc{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var zh=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var E0="\\[\\]\\.:\\/",xT=new RegExp("["+E0+"]","g"),T0="[^"+E0+"]",MT="[^"+E0.replace("\\.","")+"]",ST=/((?:WC+[\/:])*)/.source.replace("WC",T0),bT=/(WCOD+)?/.source.replace("WCOD",MT),ET=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",T0),TT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",T0),AT=new RegExp("^"+ST+bT+ET+TT+"$"),wT=["material","materials","bones","map"],e0=class{constructor(t,n,i){let s=i||Pe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Pe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xT,"")}static parseTrackName(t){let n=AT.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);wT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=e0;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TR=new Float32Array(1);function A0(e,t,n,i){let s=CT(i);switch(n){case f0:return e*t;case p0:return e*t/s.components*s.byteLength;case $h:return e*t/s.components*s.byteLength;case m0:return e*t*2/s.components*s.byteLength;case tf:return e*t*2/s.components*s.byteLength;case d0:return e*t*3/s.components*s.byteLength;case gi:return e*t*4/s.components*s.byteLength;case ef:return e*t*4/s.components*s.byteLength;case mc:case gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vc:case yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sf:case rf:return Math.max(e,16)*Math.max(t,8)/4;case nf:case af:return Math.max(e,8)*Math.max(t,8)/2;case of:case lf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ff:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case df:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case gf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vf:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _f:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Mf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case bf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ef:case Tf:case Af:return Math.ceil(e/4)*Math.ceil(t/4)*16;case wf:case Cf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Rf:case Df:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function CT(e){switch(e){case Ci:case l0:return{byteLength:1,components:1};case _o:case c0:case xo:return{byteLength:2,components:1};case Qh:case jh:return{byteLength:2,components:4};case ua:case Jh:case ki:return{byteLength:4,components:1};case u0:case h0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function DT(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],S=d[p];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let S=d[p];e.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var UT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,LT=`#ifdef USE_ALPHAHASH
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
#endif`,NT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,IT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BT=`#ifdef USE_AOMAP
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
#endif`,zT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FT=`#ifdef USE_BATCHING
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
#endif`,HT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,GT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XT=`#ifdef USE_IRIDESCENCE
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
#endif`,WT=`#ifdef USE_BUMPMAP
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
#endif`,qT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,YT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,KT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,JT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,QT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$T=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tA=`#define PI 3.141592653589793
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
} // validated`,eA=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nA=`vec3 transformedNormal = objectNormal;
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
#endif`,iA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oA="gl_FragColor = linearToOutputTexel( gl_FragColor );",lA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cA=`#ifdef USE_ENVMAP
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
#endif`,uA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hA=`#ifdef USE_ENVMAP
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
#endif`,fA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dA=`#ifdef USE_ENVMAP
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
#endif`,pA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yA=`#ifdef USE_GRADIENTMAP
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
}`,_A=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SA=`uniform bool receiveShadow;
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
#endif`,bA=`#ifdef USE_ENVMAP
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
#endif`,EA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CA=`PhysicalMaterial material;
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
#endif`,RA=`struct PhysicalMaterial {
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
}`,DA=`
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
#endif`,UA=`#if defined( RE_IndirectDiffuse )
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
#endif`,LA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,IA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HA=`#if defined( USE_POINTS_UV )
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
#endif`,VA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,WA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qA=`#ifdef USE_MORPHTARGETS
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
#endif`,YA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,KA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$A=`#ifdef USE_NORMALMAP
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
#endif`,t2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m2=`float getShadowMask() {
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
}`,g2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_2=`#ifdef USE_SKINNING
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
#endif`,x2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,A2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U2=`uniform sampler2D t2D;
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
}`,L2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`#include <common>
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
}`,B2=`#if DEPTH_PACKING == 3200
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
}`,z2=`#define DISTANCE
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
}`,F2=`#define DISTANCE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k2=`uniform float scale;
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
}`,G2=`uniform vec3 diffuse;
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
}`,X2=`#include <common>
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
}`,W2=`uniform vec3 diffuse;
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
}`,q2=`#define LAMBERT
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
}`,Y2=`#define LAMBERT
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
}`,Z2=`#define MATCAP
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
}`,K2=`#define MATCAP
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
}`,J2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,j2=`#define PHONG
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
}`,$2=`#define PHONG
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
}`,tw=`#define STANDARD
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
}`,ew=`#define STANDARD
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
}`,nw=`#define TOON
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
}`,iw=`#define TOON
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
}`,sw=`uniform float size;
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
}`,aw=`uniform vec3 diffuse;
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
}`,rw=`#include <common>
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
}`,ow=`uniform vec3 color;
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
}`,lw=`uniform float rotation;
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
}`,cw=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:UT,alphahash_pars_fragment:LT,alphamap_fragment:NT,alphamap_pars_fragment:IT,alphatest_fragment:OT,alphatest_pars_fragment:PT,aomap_fragment:BT,aomap_pars_fragment:zT,batching_pars_vertex:FT,batching_vertex:HT,begin_vertex:VT,beginnormal_vertex:kT,bsdfs:GT,iridescence_fragment:XT,bumpmap_pars_fragment:WT,clipping_planes_fragment:qT,clipping_planes_pars_fragment:YT,clipping_planes_pars_vertex:ZT,clipping_planes_vertex:KT,color_fragment:JT,color_pars_fragment:QT,color_pars_vertex:jT,color_vertex:$T,common:tA,cube_uv_reflection_fragment:eA,defaultnormal_vertex:nA,displacementmap_pars_vertex:iA,displacementmap_vertex:sA,emissivemap_fragment:aA,emissivemap_pars_fragment:rA,colorspace_fragment:oA,colorspace_pars_fragment:lA,envmap_fragment:cA,envmap_common_pars_fragment:uA,envmap_pars_fragment:hA,envmap_pars_vertex:fA,envmap_physical_pars_fragment:bA,envmap_vertex:dA,fog_vertex:pA,fog_pars_vertex:mA,fog_fragment:gA,fog_pars_fragment:vA,gradientmap_pars_fragment:yA,lightmap_pars_fragment:_A,lights_lambert_fragment:xA,lights_lambert_pars_fragment:MA,lights_pars_begin:SA,lights_toon_fragment:EA,lights_toon_pars_fragment:TA,lights_phong_fragment:AA,lights_phong_pars_fragment:wA,lights_physical_fragment:CA,lights_physical_pars_fragment:RA,lights_fragment_begin:DA,lights_fragment_maps:UA,lights_fragment_end:LA,logdepthbuf_fragment:NA,logdepthbuf_pars_fragment:IA,logdepthbuf_pars_vertex:OA,logdepthbuf_vertex:PA,map_fragment:BA,map_pars_fragment:zA,map_particle_fragment:FA,map_particle_pars_fragment:HA,metalnessmap_fragment:VA,metalnessmap_pars_fragment:kA,morphinstance_vertex:GA,morphcolor_vertex:XA,morphnormal_vertex:WA,morphtarget_pars_vertex:qA,morphtarget_vertex:YA,normal_fragment_begin:ZA,normal_fragment_maps:KA,normal_pars_fragment:JA,normal_pars_vertex:QA,normal_vertex:jA,normalmap_pars_fragment:$A,clearcoat_normal_fragment_begin:t2,clearcoat_normal_fragment_maps:e2,clearcoat_pars_fragment:n2,iridescence_pars_fragment:i2,opaque_fragment:s2,packing:a2,premultiplied_alpha_fragment:r2,project_vertex:o2,dithering_fragment:l2,dithering_pars_fragment:c2,roughnessmap_fragment:u2,roughnessmap_pars_fragment:h2,shadowmap_pars_fragment:f2,shadowmap_pars_vertex:d2,shadowmap_vertex:p2,shadowmask_pars_fragment:m2,skinbase_vertex:g2,skinning_pars_vertex:v2,skinning_vertex:y2,skinnormal_vertex:_2,specularmap_fragment:x2,specularmap_pars_fragment:M2,tonemapping_fragment:S2,tonemapping_pars_fragment:b2,transmission_fragment:E2,transmission_pars_fragment:T2,uv_pars_fragment:A2,uv_pars_vertex:w2,uv_vertex:C2,worldpos_vertex:R2,background_vert:D2,background_frag:U2,backgroundCube_vert:L2,backgroundCube_frag:N2,cube_vert:I2,cube_frag:O2,depth_vert:P2,depth_frag:B2,distanceRGBA_vert:z2,distanceRGBA_frag:F2,equirect_vert:H2,equirect_frag:V2,linedashed_vert:k2,linedashed_frag:G2,meshbasic_vert:X2,meshbasic_frag:W2,meshlambert_vert:q2,meshlambert_frag:Y2,meshmatcap_vert:Z2,meshmatcap_frag:K2,meshnormal_vert:J2,meshnormal_frag:Q2,meshphong_vert:j2,meshphong_frag:$2,meshphysical_vert:tw,meshphysical_frag:ew,meshtoon_vert:nw,meshtoon_frag:iw,points_vert:sw,points_frag:aw,shadow_vert:rw,shadow_frag:ow,sprite_vert:lw,sprite_frag:cw},Rt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Gi={basic:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new se(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:En([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:En([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:En([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new se(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:En([Rt.points,Rt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:En([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:En([Rt.common,Rt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:En([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:En([Rt.sprite,Rt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:En([Rt.common,Rt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:En([Rt.lights,Rt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Gi.physical={uniforms:En([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Uf={r:0,b:0,g:0},Ya=new wi,uw=new Ze;function hw(e,t,n,i,s,a,r){let o=new se(0),l=a===!0?0:1,c,h,d=null,f=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?n:t).get(v)),v}function S(M){let v=!1,_=g(M);_===null?u(o,l):_&&_.isColor&&(u(_,1),v=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===dc)?(h===void 0&&(h=new bn(new go(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:qa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ya.copy(v.backgroundRotation),Ya.x*=-1,Ya.y*=-1,Ya.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ya.y*=-1,Ya.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(uw.makeRotationFromEuler(Ya)),h.material.toneMapped=fe.getTransfer(_.colorSpace)!==Ee,(d!==_||f!==_.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new bn(new oc(2,2),new $n({name:"BackgroundMaterial",uniforms:qa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,v){M.getRGB(Uf,b0(e)),i.buffers.color.setClear(Uf.r,Uf.g,Uf.b,v,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:S,addToRenderList:m,dispose:y}}function fw(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(b,R,N,z,H){let Y=!1,Q=d(z,N,R);a!==Q&&(a=Q,c(a.object)),Y=p(b,z,N,H),Y&&g(b,z,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,v(b,R,N,z),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function h(b){return e.deleteVertexArray(b)}function d(b,R,N){let z=N.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let Y=H[R.id];Y===void 0&&(Y={},H[R.id]=Y);let Q=Y[z];return Q===void 0&&(Q=f(l()),Y[z]=Q),Q}function f(b){let R=[],N=[],z=[];for(let H=0;H<n;H++)R[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,R,N,z){let H=a.attributes,Y=R.attributes,Q=0,ot=N.getAttributes();for(let W in ot)if(ot[W].location>=0){let St=H[W],mt=Y[W];if(mt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),St===void 0||St.attribute!==mt||mt&&St.data!==mt.data)return!0;Q++}return a.attributesNum!==Q||a.index!==z}function g(b,R,N,z){let H={},Y=R.attributes,Q=0,ot=N.getAttributes();for(let W in ot)if(ot[W].location>=0){let St=Y[W];St===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));let mt={};mt.attribute=St,St&&St.data&&(mt.data=St.data),H[W]=mt,Q++}a.attributes=H,a.attributesNum=Q,a.index=z}function S(){let b=a.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function m(b){u(b,0)}function u(b,R){let N=a.newAttributes,z=a.enabledAttributes,H=a.attributeDivisors;N[b]=1,z[b]===0&&(e.enableVertexAttribArray(b),z[b]=1),H[b]!==R&&(e.vertexAttribDivisor(b,R),H[b]=R)}function y(){let b=a.newAttributes,R=a.enabledAttributes;for(let N=0,z=R.length;N<z;N++)R[N]!==b[N]&&(e.disableVertexAttribArray(N),R[N]=0)}function M(b,R,N,z,H,Y,Q){Q===!0?e.vertexAttribIPointer(b,R,N,H,Y):e.vertexAttribPointer(b,R,N,z,H,Y)}function v(b,R,N,z){S();let H=z.attributes,Y=N.getAttributes(),Q=R.defaultAttributeValues;for(let ot in Y){let W=Y[ot];if(W.location>=0){let _t=H[ot];if(_t===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),_t!==void 0){let St=_t.normalized,mt=_t.itemSize,Gt=t.get(_t);if(Gt===void 0)continue;let Vt=Gt.buffer,jt=Gt.type,Zt=Gt.bytesPerElement,et=jt===e.INT||jt===e.UNSIGNED_INT||_t.gpuType===Jh;if(_t.isInterleavedBufferAttribute){let lt=_t.data,bt=lt.stride,Bt=_t.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)u(W.location+zt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let zt=0;zt<W.locationSize;zt++)M(W.location+zt,mt/W.locationSize,jt,St,bt*Zt,(Bt+mt/W.locationSize*zt)*Zt,et)}else{if(_t.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)u(W.location+lt,_t.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let lt=0;lt<W.locationSize;lt++)M(W.location+lt,mt/W.locationSize,jt,St,mt*Zt,mt/W.locationSize*lt*Zt,et)}}else if(Q!==void 0){let St=Q[ot];if(St!==void 0)switch(St.length){case 2:e.vertexAttrib2fv(W.location,St);break;case 3:e.vertexAttrib3fv(W.location,St);break;case 4:e.vertexAttrib4fv(W.location,St);break;default:e.vertexAttrib1fv(W.location,St)}}}}y()}function _(){D();for(let b in i){let R=i[b];for(let N in R){let z=R[N];for(let H in z)h(z[H].object),delete z[H];delete R[N]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let N in R){let z=R[N];for(let H in z)h(z[H].object),delete z[H];delete R[N]}delete i[b.id]}function w(b){for(let R in i){let N=i[R];if(N[b.id]===void 0)continue;let z=N[b.id];for(let H in z)h(z[H].object),delete z[H];delete N[b.id]}}function D(){T(),r=!0,a!==s&&(a=s,c(a.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function dw(e,t,n){let i;function s(c){i=c}function a(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function r(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];n.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let g=0;for(let S=0;S<d;S++)g+=h[S]*f[S];n.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pw(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==gi&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let D=w===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ci&&i.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ki&&!D)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,E=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:_,maxSamples:E}}function mw(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Hi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){n=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,u=e.get(d);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{let y=a?0:i,M=y*4,v=u.clippingState||null;l.value=v,v=h(g,f,M,p);for(let _=0;_!==M;++_)v[_]=n[_];u.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,g){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let u=p+S*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,v=p;M!==S;++M,v+=4)r.copy(d[M]).applyMatrix4(y,o),r.normal.toArray(m,v),m[v+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function gw(e){let t=new WeakMap;function n(r,o){return o===Yh?r.mapping=Xa:o===Zh&&(r.mapping=Wa),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Yh||o===Zh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Ah(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var To=4,q1=[.125,.215,.35,.446,.526,.582],Ja=20,w0=new Ga,Y1=new se,C0=null,R0=0,D0=0,U0=!1,Ka=(1+Math.sqrt(5))/2,Eo=1/Ka,Z1=[new Z(-Ka,Eo,0),new Z(Ka,Eo,0),new Z(-Eo,0,Ka),new Z(Eo,0,Ka),new Z(0,Ka,-Eo),new Z(0,Ka,Eo),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],vw=new Z,If=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=vw}=a;C0=this._renderer.getRenderTarget(),R0=this._renderer.getActiveCubeFace(),D0=this._renderer.getActiveMipmapLevel(),U0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=J1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(C0,R0,D0),this._renderer.xr.enabled=U0,t.scissorTest=!1,Lf(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Xa||t.mapping===Wa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),C0=this._renderer.getRenderTarget(),R0=this._renderer.getActiveCubeFace(),D0=this._renderer.getActiveMipmapLevel(),U0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ai,minFilter:Ai,generateMipmaps:!1,type:xo,format:gi,colorSpace:Ha,depthBuffer:!1},s=K1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yw(a)),this._blurMaterial=_w(a,t,n)}return s}_compileMaterial(t){let n=new bn(this._lodPlanes[0],t);this._renderer.compile(n,w0)}_sceneToCubeUV(t,n,i,s,a){let l=new Mn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Y1),d.toneMapping=_s,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let S=new tc({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),m=new bn(new go,S),u=!1,y=t.background;y?y.isColor&&(S.color.copy(y),t.background=null,u=!0):(S.color.copy(Y1),u=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[M],a.y,a.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[M],a.z)):(l.up.set(0,c[M],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[M]));let _=this._cubeSize;Lf(s,v*_,M>2?_:0,_,_),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Xa||t.mapping===Wa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=J1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new bn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;Lf(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,w0)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Z1[(s-a-1)%Z1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new bn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Ja-1),S=a/g,m=isFinite(a)?1+Math.floor(h*S):Ja;m>Ja&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ja}`);let u=[],y=0;for(let w=0;w<Ja;++w){let D=w/S,T=Math.exp(-D*D/2);u.push(T),w===0?y+=T:w<m&&(y+=2*T)}for(let w=0;w<u.length;w++)u[w]=u[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let v=this._sizeLods[s],_=3*v*(s>M-To?s-M+To:0),E=4*(this._cubeSize-v);Lf(n,_,E,3*v,2*v),l.setRenderTarget(n),l.render(d,w0)}};function yw(e){let t=[],n=[],i=[],s=e,a=e-To+1+q1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-To?l=q1[r-e+To-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,S=3,m=2,u=1,y=new Float32Array(S*g*p),M=new Float32Array(m*g*p),v=new Float32Array(u*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,D=E>2?0:-1,T=[w,D,0,w+2/3,D,0,w+2/3,D+1,0,w,D,0,w+2/3,D+1,0,w,D+1,0];y.set(T,S*g*E),M.set(f,m*g*E);let b=[E,E,E,E,E,E];v.set(b,u*g*E)}let _=new pi;_.setAttribute("position",new Sn(y,S)),_.setAttribute("uv",new Sn(M,m)),_.setAttribute("faceIndex",new Sn(v,u)),t.push(_),s>To&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function K1(e,t,n){let i=new Vi(e,t,n);return i.texture.mapping=dc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lf(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function _w(e,t,n){let i=new Float32Array(Ja),s=new Z(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:Ja,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:V0(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function J1(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:V0(),fragmentShader:`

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
		`,blending:ys,depthTest:!1,depthWrite:!1})}function Q1(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:V0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ys,depthTest:!1,depthWrite:!1})}function V0(){return`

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
	`}function xw(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yh||l===Zh,h=l===Xa||l===Wa;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new If(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new If(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function Mw(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&fo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sw(e,t,n,i){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(t.remove(p),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,S=0;if(p!==null){let y=p.array;S=p.version;for(let M=0,v=y.length;M<v;M+=3){let _=y[M+0],E=y[M+1],w=y[M+2];f.push(_,E,E,w,w,_)}}else if(g!==void 0){let y=g.array;S=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let _=M+0,E=M+1,w=M+2;f.push(_,E,E,w,w,_)}}else return;let m=new(S0(f)?nc:ec)(f,1);m.version=S;let u=a.get(d);u&&t.remove(u),a.set(d,m)}function h(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function bw(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){e.drawElements(i,p,a,f*r),n.update(p,i,1)}function c(f,p,g){g!==0&&(e.drawElementsInstanced(i,p,a,f*r,g),n.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];n.update(m,i,1)}function d(f,p,g,S){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,f,0,S,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*S[y];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ew(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Tw(e,t,n){let i=new WeakMap,s=new ke;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let T=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),S===!0&&(M=3);let v=o.attributes.position.count*M,_=1;v>t.maxTextureSize&&(_=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*_*4*d),w=new jl(E,v,_,d);w.type=ki,w.needsUpdate=!0;let D=M*4;for(let b=0;b<d;b++){let R=m[b],N=u[b],z=y[b],H=v*_*4*b;for(let Y=0;Y<R.count;Y++){let Q=Y*D;p===!0&&(s.fromBufferAttribute(R,Y),E[H+Q+0]=s.x,E[H+Q+1]=s.y,E[H+Q+2]=s.z,E[H+Q+3]=0),g===!0&&(s.fromBufferAttribute(N,Y),E[H+Q+4]=s.x,E[H+Q+5]=s.y,E[H+Q+6]=s.z,E[H+Q+7]=0),S===!0&&(s.fromBufferAttribute(z,Y),E[H+Q+8]=s.x,E[H+Q+9]=s.y,E[H+Q+10]=s.z,E[H+Q+11]=z.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new he(v,_)},i.set(o,f),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function Aw(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var gM=new jn,j1=new ac(1,1),vM=new jl,yM=new bh,_M=new sc,$1=[],tM=[],eM=new Float32Array(16),nM=new Float32Array(9),iM=new Float32Array(4);function Co(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=$1[s];if(a===void 0&&(a=new Float32Array(s),$1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function sn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Of(e,t){let n=tM[t];n===void 0&&(n=new Int32Array(t),tM[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function ww(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function Rw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function Dw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function Uw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;iM.set(i),e.uniformMatrix2fv(this.addr,!1,iM),an(n,i)}}function Lw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;nM.set(i),e.uniformMatrix3fv(this.addr,!1,nM),an(n,i)}}function Nw(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(sn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(sn(n,i))return;eM.set(i),e.uniformMatrix4fv(this.addr,!1,eM),an(n,i)}}function Iw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ow(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function Pw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function Bw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function zw(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Fw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function Hw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function Vw(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function kw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(j1.compareFunction=v0,a=j1):a=gM,n.setTexture2D(t||a,s)}function Gw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||yM,s)}function Xw(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||_M,s)}function Ww(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||vM,s)}function qw(e){switch(e){case 5126:return ww;case 35664:return Cw;case 35665:return Rw;case 35666:return Dw;case 35674:return Uw;case 35675:return Lw;case 35676:return Nw;case 5124:case 35670:return Iw;case 35667:case 35671:return Ow;case 35668:case 35672:return Pw;case 35669:case 35673:return Bw;case 5125:return zw;case 36294:return Fw;case 36295:return Hw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Gw;case 35680:case 36300:case 36308:case 36293:return Xw;case 36289:case 36303:case 36311:case 36292:return Ww}}function Yw(e,t){e.uniform1fv(this.addr,t)}function Zw(e,t){let n=Co(t,this.size,2);e.uniform2fv(this.addr,n)}function Kw(e,t){let n=Co(t,this.size,3);e.uniform3fv(this.addr,n)}function Jw(e,t){let n=Co(t,this.size,4);e.uniform4fv(this.addr,n)}function Qw(e,t){let n=Co(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function jw(e,t){let n=Co(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $w(e,t){let n=Co(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tC(e,t){e.uniform1iv(this.addr,t)}function eC(e,t){e.uniform2iv(this.addr,t)}function nC(e,t){e.uniform3iv(this.addr,t)}function iC(e,t){e.uniform4iv(this.addr,t)}function sC(e,t){e.uniform1uiv(this.addr,t)}function aC(e,t){e.uniform2uiv(this.addr,t)}function rC(e,t){e.uniform3uiv(this.addr,t)}function oC(e,t){e.uniform4uiv(this.addr,t)}function lC(e,t,n){let i=this.cache,s=t.length,a=Of(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||gM,a[r])}function cC(e,t,n){let i=this.cache,s=t.length,a=Of(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||yM,a[r])}function uC(e,t,n){let i=this.cache,s=t.length,a=Of(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||_M,a[r])}function hC(e,t,n){let i=this.cache,s=t.length,a=Of(n,s);sn(i,a)||(e.uniform1iv(this.addr,a),an(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||vM,a[r])}function fC(e){switch(e){case 5126:return Yw;case 35664:return Zw;case 35665:return Kw;case 35666:return Jw;case 35674:return Qw;case 35675:return jw;case 35676:return $w;case 5124:case 35670:return tC;case 35667:case 35671:return eC;case 35668:case 35672:return nC;case 35669:case 35673:return iC;case 5125:return sC;case 36294:return aC;case 36295:return rC;case 36296:return oC;case 35678:case 36198:case 36298:case 36306:case 35682:return lC;case 35679:case 36299:case 36307:return cC;case 35680:case 36300:case 36308:case 36293:return uC;case 36289:case 36303:case 36311:case 36292:return hC}}var N0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qw(n.type)}},I0=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=fC(n.type)}},O0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},L0=/(\w+)(\])?(\[|\.)?/g;function sM(e,t){e.seq.push(t),e.map[t.id]=t}function dC(e,t,n){let i=e.name,s=i.length;for(L0.lastIndex=0;;){let a=L0.exec(i),r=L0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){sM(n,c===void 0?new N0(o,e,t):new I0(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new O0(o),sM(n,d)),n=d}}}var Ao=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);dC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function aM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var pC=37297,mC=0;function gC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var rM=new Qt;function vC(e){fe._getMatrix(rM,fe.workingColorSpace,e);let t=`mat3( ${rM.elements.map(n=>n.toFixed(4))} )`;switch(fe.getTransfer(e)){case Kl:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function oM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+gC(e.getShaderSource(t),o)}else return a}function yC(e,t){let n=vC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function _C(e,t){let n;switch(t){case b1:n="Linear";break;case E1:n="Reinhard";break;case T1:n="Cineon";break;case A1:n="ACESFilmic";break;case C1:n="AgX";break;case R1:n="Neutral";break;case w1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Nf=new Z;function xC(){fe.getLuminanceCoefficients(Nf);let e=Nf.x.toFixed(4),t=Nf.y.toFixed(4),n=Nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_c).join(`
`)}function SC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function bC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function _c(e){return e!==""}function lM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var EC=/^[ \t]*#include +<([\w\d./]+)>/gm;function P0(e){return e.replace(EC,AC)}var TC=new Map;function AC(e,t){let n=ee[t];if(n===void 0){let i=TC.get(t);if(i!==void 0)n=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return P0(n)}var wC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uM(e){return e.replace(wC,CC)}function CC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function hM(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function RC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===i0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===n1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function DC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Xa:case Wa:t="ENVMAP_TYPE_CUBE";break;case dc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function UC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Wa:t="ENVMAP_MODE_REFRACTION";break}return t}function LC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case M1:t="ENVMAP_BLENDING_MIX";break;case S1:t="ENVMAP_BLENDING_ADD";break}return t}function NC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function IC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=RC(n),c=DC(n),h=UC(n),d=LC(n),f=NC(n),p=MC(n),g=SC(a),S=s.createProgram(),m,u,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_c).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(_c).join(`
`),u.length>0&&(u+=`
`)):(m=[hM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_c).join(`
`),u=[hM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_s?"#define TONE_MAPPING":"",n.toneMapping!==_s?ee.tonemapping_pars_fragment:"",n.toneMapping!==_s?_C("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,yC("linearToOutputTexel",n.outputColorSpace),xC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(_c).join(`
`)),r=P0(r),r=lM(r,n),r=cM(r,n),o=P0(o),o=lM(o,n),o=cM(o,n),r=uM(r),o=uM(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===_0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=y+m+r,v=y+u+o,_=aM(s,s.VERTEX_SHADER,M),E=aM(s,s.FRAGMENT_SHADER,v);s.attachShader(S,_),s.attachShader(S,E),n.index0AttributeName!==void 0?s.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function w(R){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(S)||"",z=s.getShaderInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",Y=N.trim(),Q=z.trim(),ot=H.trim(),W=!0,_t=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,S,_,E);else{let St=oM(s,_,"vertex"),mt=oM(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+St+`
`+mt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Q===""||ot==="")&&(_t=!1);_t&&(R.diagnostics={runnable:W,programLog:Y,vertexShader:{log:Q,prefix:m},fragmentShader:{log:ot,prefix:u}})}s.deleteShader(_),s.deleteShader(E),D=new Ao(s,S),T=bC(s,S)}let D;this.getUniforms=function(){return D===void 0&&w(this),D};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(S,pC)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mC++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=_,this.fragmentShader=E,this}var OC=0,B0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new z0(t),n.set(t,i)),i}},z0=class{constructor(t){this.id=OC++,this.code=t,this.usedTimes=0}};function PC(e,t,n,i,s,a,r){let o=new $l,l=new B0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,R,N,z){let H=N.fog,Y=z.geometry,Q=T.isMeshStandardMaterial?N.environment:null,ot=(T.isMeshStandardMaterial?n:t).get(T.envMap||Q),W=ot&&ot.mapping===dc?ot.image.height:null,_t=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,mt=St!==void 0?St.length:0,Gt=0;Y.morphAttributes.position!==void 0&&(Gt=1),Y.morphAttributes.normal!==void 0&&(Gt=2),Y.morphAttributes.color!==void 0&&(Gt=3);let Vt,jt,Zt,et;if(_t){let le=Gi[_t];Vt=le.vertexShader,jt=le.fragmentShader}else Vt=T.vertexShader,jt=T.fragmentShader,l.update(T),Zt=l.getVertexShaderID(T),et=l.getFragmentShaderID(T);let lt=e.getRenderTarget(),bt=e.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,Jt=!!T.map,Te=!!T.matcap,I=!!ot,de=!!T.aoMap,kt=!!T.lightMap,Ft=!!T.bumpMap,Ut=!!T.normalMap,pe=!!T.displacementMap,Lt=!!T.emissiveMap,Wt=!!T.metalnessMap,xe=!!T.roughnessMap,Re=T.anisotropy>0,U=T.clearcoat>0,A=T.dispersion>0,G=T.iridescence>0,nt=T.sheen>0,ht=T.transmission>0,j=Re&&!!T.anisotropyMap,Pt=U&&!!T.clearcoatMap,xt=U&&!!T.clearcoatNormalMap,Nt=U&&!!T.clearcoatRoughnessMap,B=G&&!!T.iridescenceMap,X=G&&!!T.iridescenceThicknessMap,at=nt&&!!T.sheenColorMap,Et=nt&&!!T.sheenRoughnessMap,vt=!!T.specularMap,ct=!!T.specularColorMap,It=!!T.specularIntensityMap,O=ht&&!!T.transmissionMap,it=ht&&!!T.thicknessMap,ft=!!T.gradientMap,Tt=!!T.alphaMap,st=T.alphaTest>0,tt=!!T.alphaHash,Dt=!!T.extensions,Ht=_s;T.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ht=e.toneMapping);let Me={shaderID:_t,shaderType:T.type,shaderName:T.name,vertexShader:Vt,fragmentShader:jt,defines:T.defines,customVertexShaderID:Zt,customFragmentShaderID:et,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ha,alphaToCoverage:!!T.alphaToCoverage,map:Jt,matcap:Te,envMap:I,envMapMode:I&&ot.mapping,envMapCubeUVHeight:W,aoMap:de,lightMap:kt,bumpMap:Ft,normalMap:Ut,displacementMap:f&&pe,emissiveMap:Lt,normalMapObjectSpace:Ut&&T.normalMapType===N1,normalMapTangentSpace:Ut&&T.normalMapType===g0,metalnessMap:Wt,roughnessMap:xe,anisotropy:Re,anisotropyMap:j,clearcoat:U,clearcoatMap:Pt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Nt,dispersion:A,iridescence:G,iridescenceMap:B,iridescenceThicknessMap:X,sheen:nt,sheenColorMap:at,sheenRoughnessMap:Et,specularMap:vt,specularColorMap:ct,specularIntensityMap:It,transmission:ht,transmissionMap:O,thicknessMap:it,gradientMap:ft,opaque:T.transparent===!1&&T.blending===za&&T.alphaToCoverage===!1,alphaMap:Tt,alphaTest:st,alphaHash:tt,combine:T.combine,mapUv:Jt&&S(T.map.channel),aoMapUv:de&&S(T.aoMap.channel),lightMapUv:kt&&S(T.lightMap.channel),bumpMapUv:Ft&&S(T.bumpMap.channel),normalMapUv:Ut&&S(T.normalMap.channel),displacementMapUv:pe&&S(T.displacementMap.channel),emissiveMapUv:Lt&&S(T.emissiveMap.channel),metalnessMapUv:Wt&&S(T.metalnessMap.channel),roughnessMapUv:xe&&S(T.roughnessMap.channel),anisotropyMapUv:j&&S(T.anisotropyMap.channel),clearcoatMapUv:Pt&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:X&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:at&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:Et&&S(T.sheenRoughnessMap.channel),specularMapUv:vt&&S(T.specularMap.channel),specularColorMapUv:ct&&S(T.specularColorMap.channel),specularIntensityMapUv:It&&S(T.specularIntensityMap.channel),transmissionMapUv:O&&S(T.transmissionMap.channel),thicknessMapUv:it&&S(T.thicknessMap.channel),alphaMapUv:Tt&&S(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ut||Re),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(Jt||Tt),fog:!!H,useFog:T.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ht,decodeVideoTexture:Jt&&T.map.isVideoTexture===!0&&fe.getTransfer(T.map.colorSpace)===Ee,decodeVideoTextureEmissive:Lt&&T.emissiveMap.isVideoTexture===!0&&fe.getTransfer(T.emissiveMap.colorSpace)===Ee,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Bn,flipSided:T.side===Un,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Dt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&T.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function u(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)b.push(R),b.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(y(b,T),M(b,T),b.push(e.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function y(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){let b=g[T.type],R;if(b){let N=Gi[b];R=X1.clone(N.uniforms)}else R=T.uniforms;return R}function _(T,b){let R;for(let N=0,z=h.length;N<z;N++){let H=h[N];if(H.cacheKey===b){R=H,++R.usedTimes;break}}return R===void 0&&(R=new IC(e,b,T,a),h.push(R)),R}function E(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:_,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:D}}function BC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function zC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function fM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function dM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,f,p,g,S,m){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:S,group:m},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=S,u.group=m),t++,u}function o(d,f,p,g,S,m){let u=r(d,f,p,g,S,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,f,p,g,S,m){let u=r(d,f,p,g,S,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,f){n.length>1&&n.sort(d||zC),i.length>1&&i.sort(f||fM),s.length>1&&s.sort(f||fM)}function h(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function FC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new dM,e.set(i,[r])):s>=a.length?(r=new dM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function HC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Z,color:new se};break;case"SpotLight":n={position:new Z,direction:new Z,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new se,groundColor:new se};break;case"RectAreaLight":n={color:new se,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=n,n}}}function VC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var kC=0;function GC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function XC(e){let t=new HC,n=VC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let s=new Z,a=new Ze,r=new Ze;function o(c){let h=0,d=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,S=0,m=0,u=0,y=0,M=0,v=0,_=0,E=0,w=0;c.sort(GC);for(let T=0,b=c.length;T<b;T++){let R=c[T],N=R.color,z=R.intensity,H=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*z,d+=N.g*z,f+=N.b*z;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(R.sh.coefficients[Q],z);w++}else if(R.isDirectionalLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,W=n.get(R);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=R.shadow.matrix,y++}i.directional[p]=Q,p++}else if(R.isSpotLight){let Q=t.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(N).multiplyScalar(z),Q.distance=H,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,i.spot[S]=Q;let ot=R.shadow;if(R.map&&(i.spotLightMap[_]=R.map,_++,ot.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[S]=ot.matrix,R.castShadow){let W=n.get(R);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,i.spotShadow[S]=W,i.spotShadowMap[S]=Y,v++}S++}else if(R.isRectAreaLight){let Q=t.get(R);Q.color.copy(N).multiplyScalar(z),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=Q,m++}else if(R.isPointLight){let Q=t.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let ot=R.shadow,W=n.get(R);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,W.shadowCameraNear=ot.camera.near,W.shadowCameraFar=ot.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=Q,g++}else if(R.isHemisphereLight){let Q=t.get(R);Q.skyColor.copy(R.color).multiplyScalar(z),Q.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[u]=Q,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==y||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==_||D.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+_-E,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,D.directionalLength=p,D.pointLength=g,D.spotLength=S,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=y,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=_,D.numLightProbes=w,i.version=kC++)}function l(c,h){let d=0,f=0,p=0,g=0,S=0,m=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let M=c[u];if(M.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[S];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:i}}function pM(e){let t=new XC(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function a(h){n.push(h)}function r(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function WC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new pM(e),t.set(s,[o])):a>=r.length?(o=new pM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var qC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YC=`uniform sampler2D shadow_pass;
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
}`;function ZC(e,t,n){let i=new yo,s=new he,a=new he,r=new ke,o=new wh({depthPacking:L1}),l=new Ch,c={},h=n.maxTextureSize,d={[ms]:Un,[Un]:ms,[Bn]:Bn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:qC,fragmentShader:YC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new pi;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new bn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i0;let u=this.type;this.render=function(E,w,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let T=e.getRenderTarget(),b=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),N=e.state;N.setBlending(ys),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=u!==mi&&this.type===mi,H=u===mi&&this.type!==mi;for(let Y=0,Q=E.length;Y<Q;Y++){let ot=E[Y],W=ot.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let _t=W.getFrameExtents();if(s.multiply(_t),a.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/_t.x),s.x=a.x*_t.x,W.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/_t.y),s.y=a.y*_t.y,W.mapSize.y=a.y)),W.map===null||z===!0||H===!0){let mt=this.type!==mi?{minFilter:di,magFilter:di}:{};W.map!==null&&W.map.dispose(),W.map=new Vi(s.x,s.y,mt),W.map.texture.name=ot.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let St=W.getViewportCount();for(let mt=0;mt<St;mt++){let Gt=W.getViewport(mt);r.set(a.x*Gt.x,a.y*Gt.y,a.x*Gt.z,a.y*Gt.w),N.viewport(r),W.updateMatrices(ot,mt),i=W.getFrustum(),v(w,D,W.camera,ot,this.type)}W.isPointLightShadow!==!0&&this.type===mi&&y(W,D),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(T,b,R)};function y(E,w){let D=t.update(S);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(w,null,D,f,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(w,null,D,p,S,null)}function M(E,w,D,T){let b=null,R=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=D.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let N=b.uuid,z=w.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Y=H[z];Y===void 0&&(Y=b.clone(),H[z]=Y,w.addEventListener("dispose",_)),b=Y}if(b.visible=w.visible,b.wireframe=w.wireframe,T===mi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=e.properties.get(b);N.light=D}return b}function v(E,w,D,T,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===mi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let z=t.update(E),H=E.material;if(Array.isArray(H)){let Y=z.groups;for(let Q=0,ot=Y.length;Q<ot;Q++){let W=Y[Q],_t=H[W.materialIndex];if(_t&&_t.visible){let St=M(E,_t,T,b);E.onBeforeShadow(e,E,w,D,z,St,W),e.renderBufferDirect(D,null,z,St,E,W),E.onAfterShadow(e,E,w,D,z,St,W)}}}else if(H.visible){let Y=M(E,H,T,b);E.onBeforeShadow(e,E,w,D,z,Y,null),e.renderBufferDirect(D,null,z,Y,E,null),E.onAfterShadow(e,E,w,D,z,Y,null)}}let N=E.children;for(let z=0,H=N.length;z<H;z++)v(N[z],w,D,T,b)}function _(E){E.target.removeEventListener("dispose",_);for(let D in c){let T=c[D],b=E.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var KC={[Fh]:Hh,[Vh]:Xh,[kh]:Wh,[Fa]:Gh,[Hh]:Fh,[Xh]:Vh,[Wh]:kh,[Gh]:Fa};function JC(e,t){function n(){let O=!1,it=new ke,ft=null,Tt=new ke(0,0,0,0);return{setMask:function(st){ft!==st&&!O&&(e.colorMask(st,st,st,st),ft=st)},setLocked:function(st){O=st},setClear:function(st,tt,Dt,Ht,Me){Me===!0&&(st*=Ht,tt*=Ht,Dt*=Ht),it.set(st,tt,Dt,Ht),Tt.equals(it)===!1&&(e.clearColor(st,tt,Dt,Ht),Tt.copy(it))},reset:function(){O=!1,ft=null,Tt.set(-1,0,0,0)}}}function i(){let O=!1,it=!1,ft=null,Tt=null,st=null;return{setReversed:function(tt){if(it!==tt){let Dt=t.get("EXT_clip_control");tt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),it=tt;let Ht=st;st=null,this.setClear(Ht)}},getReversed:function(){return it},setTest:function(tt){tt?lt(e.DEPTH_TEST):bt(e.DEPTH_TEST)},setMask:function(tt){ft!==tt&&!O&&(e.depthMask(tt),ft=tt)},setFunc:function(tt){if(it&&(tt=KC[tt]),Tt!==tt){switch(tt){case Fh:e.depthFunc(e.NEVER);break;case Hh:e.depthFunc(e.ALWAYS);break;case Vh:e.depthFunc(e.LESS);break;case Fa:e.depthFunc(e.LEQUAL);break;case kh:e.depthFunc(e.EQUAL);break;case Gh:e.depthFunc(e.GEQUAL);break;case Xh:e.depthFunc(e.GREATER);break;case Wh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Tt=tt}},setLocked:function(tt){O=tt},setClear:function(tt){st!==tt&&(it&&(tt=1-tt),e.clearDepth(tt),st=tt)},reset:function(){O=!1,ft=null,Tt=null,st=null,it=!1}}}function s(){let O=!1,it=null,ft=null,Tt=null,st=null,tt=null,Dt=null,Ht=null,Me=null;return{setTest:function(le){O||(le?lt(e.STENCIL_TEST):bt(e.STENCIL_TEST))},setMask:function(le){it!==le&&!O&&(e.stencilMask(le),it=le)},setFunc:function(le,yi,De){(ft!==le||Tt!==yi||st!==De)&&(e.stencilFunc(le,yi,De),ft=le,Tt=yi,st=De)},setOp:function(le,yi,De){(tt!==le||Dt!==yi||Ht!==De)&&(e.stencilOp(le,yi,De),tt=le,Dt=yi,Ht=De)},setLocked:function(le){O=le},setClear:function(le){Me!==le&&(e.clearStencil(le),Me=le)},reset:function(){O=!1,it=null,ft=null,Tt=null,st=null,tt=null,Dt=null,Ht=null,Me=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,S=!1,m=null,u=null,y=null,M=null,v=null,_=null,E=null,w=new se(0,0,0),D=0,T=!1,b=null,R=null,N=null,z=null,H=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=ot>=2);let _t=null,St={},mt=e.getParameter(e.SCISSOR_BOX),Gt=e.getParameter(e.VIEWPORT),Vt=new ke().fromArray(mt),jt=new ke().fromArray(Gt);function Zt(O,it,ft,Tt){let st=new Uint8Array(4),tt=e.createTexture();e.bindTexture(O,tt),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<ft;Dt++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D(it,0,e.RGBA,1,1,Tt,0,e.RGBA,e.UNSIGNED_BYTE,st):e.texImage2D(it+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,st);return tt}let et={};et[e.TEXTURE_2D]=Zt(e.TEXTURE_2D,e.TEXTURE_2D,1),et[e.TEXTURE_CUBE_MAP]=Zt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[e.TEXTURE_2D_ARRAY]=Zt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),et[e.TEXTURE_3D]=Zt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(Fa),Ft(!1),Ut(n0),lt(e.CULL_FACE),de(ys);function lt(O){h[O]!==!0&&(e.enable(O),h[O]=!0)}function bt(O){h[O]!==!1&&(e.disable(O),h[O]=!1)}function Bt(O,it){return d[O]!==it?(e.bindFramebuffer(O,it),d[O]=it,O===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=it),O===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(O,it){let ft=p,Tt=!1;if(O){ft=f.get(it),ft===void 0&&(ft=[],f.set(it,ft));let st=O.textures;if(ft.length!==st.length||ft[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,Dt=st.length;tt<Dt;tt++)ft[tt]=e.COLOR_ATTACHMENT0+tt;ft.length=st.length,Tt=!0}}else ft[0]!==e.BACK&&(ft[0]=e.BACK,Tt=!0);Tt&&e.drawBuffers(ft)}function Jt(O){return g!==O?(e.useProgram(O),g=O,!0):!1}let Te={[sa]:e.FUNC_ADD,[s1]:e.FUNC_SUBTRACT,[a1]:e.FUNC_REVERSE_SUBTRACT};Te[r1]=e.MIN,Te[o1]=e.MAX;let I={[l1]:e.ZERO,[c1]:e.ONE,[u1]:e.SRC_COLOR,[gh]:e.SRC_ALPHA,[g1]:e.SRC_ALPHA_SATURATE,[p1]:e.DST_COLOR,[f1]:e.DST_ALPHA,[h1]:e.ONE_MINUS_SRC_COLOR,[vh]:e.ONE_MINUS_SRC_ALPHA,[m1]:e.ONE_MINUS_DST_COLOR,[d1]:e.ONE_MINUS_DST_ALPHA,[v1]:e.CONSTANT_COLOR,[y1]:e.ONE_MINUS_CONSTANT_COLOR,[_1]:e.CONSTANT_ALPHA,[x1]:e.ONE_MINUS_CONSTANT_ALPHA};function de(O,it,ft,Tt,st,tt,Dt,Ht,Me,le){if(O===ys){S===!0&&(bt(e.BLEND),S=!1);return}if(S===!1&&(lt(e.BLEND),S=!0),O!==i1){if(O!==m||le!==T){if((u!==sa||v!==sa)&&(e.blendEquation(e.FUNC_ADD),u=sa,v=sa),le)switch(O){case za:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case s0:e.blendFunc(e.ONE,e.ONE);break;case a0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case r0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case za:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case s0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case a0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case r0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,M=null,_=null,E=null,w.set(0,0,0),D=0,m=O,T=le}return}st=st||it,tt=tt||ft,Dt=Dt||Tt,(it!==u||st!==v)&&(e.blendEquationSeparate(Te[it],Te[st]),u=it,v=st),(ft!==y||Tt!==M||tt!==_||Dt!==E)&&(e.blendFuncSeparate(I[ft],I[Tt],I[tt],I[Dt]),y=ft,M=Tt,_=tt,E=Dt),(Ht.equals(w)===!1||Me!==D)&&(e.blendColor(Ht.r,Ht.g,Ht.b,Me),w.copy(Ht),D=Me),m=O,T=!1}function kt(O,it){O.side===Bn?bt(e.CULL_FACE):lt(e.CULL_FACE);let ft=O.side===Un;it&&(ft=!ft),Ft(ft),O.blending===za&&O.transparent===!1?de(ys):de(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let Tt=O.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):bt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){b!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),b=O)}function Ut(O){O!==t1?(lt(e.CULL_FACE),O!==R&&(O===n0?e.cullFace(e.BACK):O===e1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):bt(e.CULL_FACE),R=O}function pe(O){O!==N&&(Q&&e.lineWidth(O),N=O)}function Lt(O,it,ft){O?(lt(e.POLYGON_OFFSET_FILL),(z!==it||H!==ft)&&(e.polygonOffset(it,ft),z=it,H=ft)):bt(e.POLYGON_OFFSET_FILL)}function Wt(O){O?lt(e.SCISSOR_TEST):bt(e.SCISSOR_TEST)}function xe(O){O===void 0&&(O=e.TEXTURE0+Y-1),_t!==O&&(e.activeTexture(O),_t=O)}function Re(O,it,ft){ft===void 0&&(_t===null?ft=e.TEXTURE0+Y-1:ft=_t);let Tt=St[ft];Tt===void 0&&(Tt={type:void 0,texture:void 0},St[ft]=Tt),(Tt.type!==O||Tt.texture!==it)&&(_t!==ft&&(e.activeTexture(ft),_t=ft),e.bindTexture(O,it||et[O]),Tt.type=O,Tt.texture=it)}function U(){let O=St[_t];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{e.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{e.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{e.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{e.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function B(){try{e.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{e.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(O){Vt.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function Et(O){jt.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),jt.copy(O))}function vt(O,it){let ft=c.get(it);ft===void 0&&(ft=new WeakMap,c.set(it,ft));let Tt=ft.get(O);Tt===void 0&&(Tt=e.getUniformBlockIndex(it,O.name),ft.set(O,Tt))}function ct(O,it){let Tt=c.get(it).get(O);l.get(it)!==Tt&&(e.uniformBlockBinding(it,Tt,O.__bindingPointIndex),l.set(it,Tt))}function It(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},_t=null,St={},d={},f=new WeakMap,p=[],g=null,S=!1,m=null,u=null,y=null,M=null,v=null,_=null,E=null,w=new se(0,0,0),D=0,T=!1,b=null,R=null,N=null,z=null,H=null,Vt.set(0,0,e.canvas.width,e.canvas.height),jt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:bt,bindFramebuffer:Bt,drawBuffers:zt,useProgram:Jt,setBlending:de,setMaterial:kt,setFlipSided:Ft,setCullFace:Ut,setLineWidth:pe,setPolygonOffset:Lt,setScissorTest:Wt,activeTexture:xe,bindTexture:Re,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:B,texImage3D:X,updateUBOMapping:vt,uniformBlockBinding:ct,texStorage2D:xt,texStorage3D:Nt,texSubImage2D:nt,texSubImage3D:ht,compressedTexSubImage2D:j,compressedTexSubImage3D:Pt,scissor:at,viewport:Et,reset:It}}function QC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return p?new OffscreenCanvas(U,A):Ql("canvas")}function S(U,A,G){let nt=1,ht=Re(U);if((ht.width>G||ht.height>G)&&(nt=G/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let j=Math.floor(nt*ht.width),Pt=Math.floor(nt*ht.height);d===void 0&&(d=g(j,Pt));let xt=A?g(j,Pt):d;return xt.width=j,xt.height=Pt,xt.getContext("2d").drawImage(U,0,0,j,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+j+"x"+Pt+")."),xt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function m(U){return U.generateMipmaps}function u(U){e.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(U,A,G,nt,ht=!1){if(U!==null){if(e[U]!==void 0)return e[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let j=A;if(A===e.RED&&(G===e.FLOAT&&(j=e.R32F),G===e.HALF_FLOAT&&(j=e.R16F),G===e.UNSIGNED_BYTE&&(j=e.R8)),A===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.R8UI),G===e.UNSIGNED_SHORT&&(j=e.R16UI),G===e.UNSIGNED_INT&&(j=e.R32UI),G===e.BYTE&&(j=e.R8I),G===e.SHORT&&(j=e.R16I),G===e.INT&&(j=e.R32I)),A===e.RG&&(G===e.FLOAT&&(j=e.RG32F),G===e.HALF_FLOAT&&(j=e.RG16F),G===e.UNSIGNED_BYTE&&(j=e.RG8)),A===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RG8UI),G===e.UNSIGNED_SHORT&&(j=e.RG16UI),G===e.UNSIGNED_INT&&(j=e.RG32UI),G===e.BYTE&&(j=e.RG8I),G===e.SHORT&&(j=e.RG16I),G===e.INT&&(j=e.RG32I)),A===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RGB8UI),G===e.UNSIGNED_SHORT&&(j=e.RGB16UI),G===e.UNSIGNED_INT&&(j=e.RGB32UI),G===e.BYTE&&(j=e.RGB8I),G===e.SHORT&&(j=e.RGB16I),G===e.INT&&(j=e.RGB32I)),A===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),G===e.UNSIGNED_INT&&(j=e.RGBA32UI),G===e.BYTE&&(j=e.RGBA8I),G===e.SHORT&&(j=e.RGBA16I),G===e.INT&&(j=e.RGBA32I)),A===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),A===e.RGBA){let Pt=ht?Kl:fe.getTransfer(nt);G===e.FLOAT&&(j=e.RGBA32F),G===e.HALF_FLOAT&&(j=e.RGBA16F),G===e.UNSIGNED_BYTE&&(j=Pt===Ee?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(U,A){let G;return U?A===null||A===ua||A===Mo?G=e.DEPTH24_STENCIL8:A===ki?G=e.DEPTH32F_STENCIL8:A===_o&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ua||A===Mo?G=e.DEPTH_COMPONENT24:A===ki?G=e.DEPTH_COMPONENT32F:A===_o&&(G=e.DEPTH_COMPONENT16),G}function _(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==di&&U.minFilter!==Ai?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function E(U){let A=U.target;A.removeEventListener("dispose",E),D(A),A.isVideoTexture&&h.delete(A)}function w(U){let A=U.target;A.removeEventListener("dispose",w),b(A)}function D(U){let A=i.get(U);if(A.__webglInit===void 0)return;let G=U.source,nt=f.get(G);if(nt){let ht=nt[A.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&T(U),Object.keys(nt).length===0&&f.delete(G)}i.remove(U)}function T(U){let A=i.get(U);e.deleteTexture(A.__webglTexture);let G=U.source,nt=f.get(G);delete nt[A.__cacheKey],r.memory.textures--}function b(U){let A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let ht=0;ht<A.__webglFramebuffer[nt].length;ht++)e.deleteFramebuffer(A.__webglFramebuffer[nt][ht]);else e.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)e.deleteFramebuffer(A.__webglFramebuffer[nt]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=U.textures;for(let nt=0,ht=G.length;nt<ht;nt++){let j=i.get(G[nt]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(G[nt])}i.remove(U)}let R=0;function N(){R=0}function z(){let U=R;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function H(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function Y(U,A){let G=i.get(U);if(U.isVideoTexture&&Wt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(G,U,A);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+A)}function Q(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){et(G,U,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+A)}function ot(U,A){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){et(G,U,A);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+A)}function W(U,A){let G=i.get(U);if(U.version>0&&G.__version!==U.version){lt(G,U,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+A)}let _t={[yh]:e.REPEAT,[ia]:e.CLAMP_TO_EDGE,[_h]:e.MIRRORED_REPEAT},St={[di]:e.NEAREST,[D1]:e.NEAREST_MIPMAP_NEAREST,[pc]:e.NEAREST_MIPMAP_LINEAR,[Ai]:e.LINEAR,[Kh]:e.LINEAR_MIPMAP_NEAREST,[ca]:e.LINEAR_MIPMAP_LINEAR},mt={[I1]:e.NEVER,[H1]:e.ALWAYS,[O1]:e.LESS,[v0]:e.LEQUAL,[P1]:e.EQUAL,[F1]:e.GEQUAL,[B1]:e.GREATER,[z1]:e.NOTEQUAL};function Gt(U,A){if(A.type===ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ai||A.magFilter===Kh||A.magFilter===pc||A.magFilter===ca||A.minFilter===Ai||A.minFilter===Kh||A.minFilter===pc||A.minFilter===ca)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,_t[A.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,_t[A.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,_t[A.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,St[A.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,mt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===di||A.minFilter!==pc&&A.minFilter!==ca||A.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Vt(U,A){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",E));let nt=A.source,ht=f.get(nt);ht===void 0&&(ht={},f.set(nt,ht));let j=H(A);if(j!==U.__cacheKey){ht[j]===void 0&&(ht[j]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ht[j].usedTimes++;let Pt=ht[U.__cacheKey];Pt!==void 0&&(ht[U.__cacheKey].usedTimes--,Pt.usedTimes===0&&T(A)),U.__cacheKey=j,U.__webglTexture=ht[j].texture}return G}function jt(U,A,G){return Math.floor(Math.floor(U/G)/A)}function Zt(U,A,G,nt){let j=U.updateRanges;if(j.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,G,nt,A.data);else{j.sort((X,at)=>X.start-at.start);let Pt=0;for(let X=1;X<j.length;X++){let at=j[Pt],Et=j[X],vt=at.start+at.count,ct=jt(Et.start,A.width,4),It=jt(at.start,A.width,4);Et.start<=vt+1&&ct===It&&jt(Et.start+Et.count-1,A.width,4)===ct?at.count=Math.max(at.count,Et.start+Et.count-at.start):(++Pt,j[Pt]=Et)}j.length=Pt+1;let xt=e.getParameter(e.UNPACK_ROW_LENGTH),Nt=e.getParameter(e.UNPACK_SKIP_PIXELS),B=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let X=0,at=j.length;X<at;X++){let Et=j[X],vt=Math.floor(Et.start/4),ct=Math.ceil(Et.count/4),It=vt%A.width,O=Math.floor(vt/A.width),it=ct,ft=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,It),e.pixelStorei(e.UNPACK_SKIP_ROWS,O),n.texSubImage2D(e.TEXTURE_2D,0,It,O,it,ft,G,nt,A.data)}U.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,xt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(e.UNPACK_SKIP_ROWS,B)}}function et(U,A,G){let nt=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(nt=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&(nt=e.TEXTURE_3D);let ht=Vt(U,A),j=A.source;n.bindTexture(nt,U.__webglTexture,e.TEXTURE0+G);let Pt=i.get(j);if(j.version!==Pt.__version||ht===!0){n.activeTexture(e.TEXTURE0+G);let xt=fe.getPrimaries(fe.workingColorSpace),Nt=A.colorSpace===xs?null:fe.getPrimaries(A.colorSpace),B=A.colorSpace===xs||xt===Nt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let X=S(A.image,!1,s.maxTextureSize);X=xe(A,X);let at=a.convert(A.format,A.colorSpace),Et=a.convert(A.type),vt=M(A.internalFormat,at,Et,A.colorSpace,A.isVideoTexture);Gt(nt,A);let ct,It=A.mipmaps,O=A.isVideoTexture!==!0,it=Pt.__version===void 0||ht===!0,ft=j.dataReady,Tt=_(A,X);if(A.isDepthTexture)vt=v(A.format===So,A.type),it&&(O?n.texStorage2D(e.TEXTURE_2D,1,vt,X.width,X.height):n.texImage2D(e.TEXTURE_2D,0,vt,X.width,X.height,0,at,Et,null));else if(A.isDataTexture)if(It.length>0){O&&it&&n.texStorage2D(e.TEXTURE_2D,Tt,vt,It[0].width,It[0].height);for(let st=0,tt=It.length;st<tt;st++)ct=It[st],O?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,Et,ct.data):n.texImage2D(e.TEXTURE_2D,st,vt,ct.width,ct.height,0,at,Et,ct.data);A.generateMipmaps=!1}else O?(it&&n.texStorage2D(e.TEXTURE_2D,Tt,vt,X.width,X.height),ft&&Zt(A,X,at,Et)):n.texImage2D(e.TEXTURE_2D,0,vt,X.width,X.height,0,at,Et,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){O&&it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,vt,It[0].width,It[0].height,X.depth);for(let st=0,tt=It.length;st<tt;st++)if(ct=It[st],A.format!==gi)if(at!==null)if(O){if(ft)if(A.layerUpdates.size>0){let Dt=A0(ct.width,ct.height,A.format,A.type);for(let Ht of A.layerUpdates){let Me=ct.data.subarray(Ht*Dt/ct.data.BYTES_PER_ELEMENT,(Ht+1)*Dt/ct.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,Ht,ct.width,ct.height,1,at,Me)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,X.depth,at,ct.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,vt,ct.width,ct.height,X.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ft&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,X.depth,at,Et,ct.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,vt,ct.width,ct.height,X.depth,0,at,Et,ct.data)}else{O&&it&&n.texStorage2D(e.TEXTURE_2D,Tt,vt,It[0].width,It[0].height);for(let st=0,tt=It.length;st<tt;st++)ct=It[st],A.format!==gi?at!==null?O?ft&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,ct.data):n.compressedTexImage2D(e.TEXTURE_2D,st,vt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,ct.width,ct.height,at,Et,ct.data):n.texImage2D(e.TEXTURE_2D,st,vt,ct.width,ct.height,0,at,Et,ct.data)}else if(A.isDataArrayTexture)if(O){if(it&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,vt,X.width,X.height,X.depth),ft)if(A.layerUpdates.size>0){let st=A0(X.width,X.height,A.format,A.type);for(let tt of A.layerUpdates){let Dt=X.data.subarray(tt*st/X.data.BYTES_PER_ELEMENT,(tt+1)*st/X.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,tt,X.width,X.height,1,at,Et,Dt)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,at,Et,X.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,vt,X.width,X.height,X.depth,0,at,Et,X.data);else if(A.isData3DTexture)O?(it&&n.texStorage3D(e.TEXTURE_3D,Tt,vt,X.width,X.height,X.depth),ft&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,at,Et,X.data)):n.texImage3D(e.TEXTURE_3D,0,vt,X.width,X.height,X.depth,0,at,Et,X.data);else if(A.isFramebufferTexture){if(it)if(O)n.texStorage2D(e.TEXTURE_2D,Tt,vt,X.width,X.height);else{let st=X.width,tt=X.height;for(let Dt=0;Dt<Tt;Dt++)n.texImage2D(e.TEXTURE_2D,Dt,vt,st,tt,0,at,Et,null),st>>=1,tt>>=1}}else if(It.length>0){if(O&&it){let st=Re(It[0]);n.texStorage2D(e.TEXTURE_2D,Tt,vt,st.width,st.height)}for(let st=0,tt=It.length;st<tt;st++)ct=It[st],O?ft&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,at,Et,ct):n.texImage2D(e.TEXTURE_2D,st,vt,at,Et,ct);A.generateMipmaps=!1}else if(O){if(it){let st=Re(X);n.texStorage2D(e.TEXTURE_2D,Tt,vt,st.width,st.height)}ft&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,at,Et,X)}else n.texImage2D(e.TEXTURE_2D,0,vt,at,Et,X);m(A)&&u(nt),Pt.__version=j.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function lt(U,A,G){if(A.image.length!==6)return;let nt=Vt(U,A),ht=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+G);let j=i.get(ht);if(ht.version!==j.__version||nt===!0){n.activeTexture(e.TEXTURE0+G);let Pt=fe.getPrimaries(fe.workingColorSpace),xt=A.colorSpace===xs?null:fe.getPrimaries(A.colorSpace),Nt=A.colorSpace===xs||Pt===xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let B=A.isCompressedTexture||A.image[0].isCompressedTexture,X=A.image[0]&&A.image[0].isDataTexture,at=[];for(let tt=0;tt<6;tt++)!B&&!X?at[tt]=S(A.image[tt],!0,s.maxCubemapSize):at[tt]=X?A.image[tt].image:A.image[tt],at[tt]=xe(A,at[tt]);let Et=at[0],vt=a.convert(A.format,A.colorSpace),ct=a.convert(A.type),It=M(A.internalFormat,vt,ct,A.colorSpace),O=A.isVideoTexture!==!0,it=j.__version===void 0||nt===!0,ft=ht.dataReady,Tt=_(A,Et);Gt(e.TEXTURE_CUBE_MAP,A);let st;if(B){O&&it&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,It,Et.width,Et.height);for(let tt=0;tt<6;tt++){st=at[tt].mipmaps;for(let Dt=0;Dt<st.length;Dt++){let Ht=st[Dt];A.format!==gi?vt!==null?O?ft&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,Ht.width,Ht.height,vt,Ht.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,It,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,Ht.width,Ht.height,vt,ct,Ht.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,It,Ht.width,Ht.height,0,vt,ct,Ht.data)}}}else{if(st=A.mipmaps,O&&it){st.length>0&&Tt++;let tt=Re(at[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,It,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(X){O?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,at[tt].width,at[tt].height,vt,ct,at[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,It,at[tt].width,at[tt].height,0,vt,ct,at[tt].data);for(let Dt=0;Dt<st.length;Dt++){let Me=st[Dt].image[tt].image;O?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,Me.width,Me.height,vt,ct,Me.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,It,Me.width,Me.height,0,vt,ct,Me.data)}}else{O?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt,ct,at[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,It,vt,ct,at[tt]);for(let Dt=0;Dt<st.length;Dt++){let Ht=st[Dt];O?ft&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,vt,ct,Ht.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,It,vt,ct,Ht.image[tt])}}}m(A)&&u(e.TEXTURE_CUBE_MAP),j.__version=ht.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function bt(U,A,G,nt,ht,j){let Pt=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),Nt=M(G.internalFormat,Pt,xt,G.colorSpace),B=i.get(A),X=i.get(G);if(X.__renderTarget=A,!B.__hasExternalTextures){let at=Math.max(1,A.width>>j),Et=Math.max(1,A.height>>j);ht===e.TEXTURE_3D||ht===e.TEXTURE_2D_ARRAY?n.texImage3D(ht,j,Nt,at,Et,A.depth,0,Pt,xt,null):n.texImage2D(ht,j,Nt,at,Et,0,Pt,xt,null)}n.bindFramebuffer(e.FRAMEBUFFER,U),Lt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,nt,ht,X.__webglTexture,0,pe(A)):(ht===e.TEXTURE_2D||ht>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,nt,ht,X.__webglTexture,j),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(U,A,G){if(e.bindRenderbuffer(e.RENDERBUFFER,U),A.depthBuffer){let nt=A.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,j=v(A.stencilBuffer,ht),Pt=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=pe(A);Lt(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt,j,A.width,A.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,j,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,j,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pt,e.RENDERBUFFER,U)}else{let nt=A.textures;for(let ht=0;ht<nt.length;ht++){let j=nt[ht],Pt=a.convert(j.format,j.colorSpace),xt=a.convert(j.type),Nt=M(j.internalFormat,Pt,xt,j.colorSpace),B=pe(A);G&&Lt(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,B,Nt,A.width,A.height):Lt(A)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B,Nt,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,Nt,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function zt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(A.depthTexture);nt.__renderTarget=A,(!nt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);let ht=nt.__webglTexture,j=pe(A);if(A.depthTexture.format===uo)Lt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ht,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ht,0);else if(A.depthTexture.format===So)Lt(A)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ht,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Jt(U){let A=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let nt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),nt){let ht=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),A.__depthDisposeCallback=ht}A.__boundDepthTexture=nt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let nt=U.texture.mipmaps;nt&&nt.length>0?zt(A.__webglFramebuffer[0],U):zt(A.__webglFramebuffer,U)}else if(G){A.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[nt]),A.__webglDepthbuffer[nt]===void 0)A.__webglDepthbuffer[nt]=e.createRenderbuffer(),Bt(A.__webglDepthbuffer[nt],U,!1);else{let ht=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer[nt];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,ht,e.RENDERBUFFER,j)}}else{let nt=U.texture.mipmaps;if(nt&&nt.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Bt(A.__webglDepthbuffer,U,!1);else{let ht=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,ht,e.RENDERBUFFER,j)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(U,A,G){let nt=i.get(U);A!==void 0&&bt(nt.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Jt(U)}function I(U){let A=U.texture,G=i.get(U),nt=i.get(A);U.addEventListener("dispose",w);let ht=U.textures,j=U.isWebGLCubeRenderTarget===!0,Pt=ht.length>1;if(Pt||(nt.__webglTexture===void 0&&(nt.__webglTexture=e.createTexture()),nt.__version=A.version,r.memory.textures++),j){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)G.__webglFramebuffer[xt][Nt]=e.createFramebuffer()}else G.__webglFramebuffer[xt]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)G.__webglFramebuffer[xt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Pt)for(let xt=0,Nt=ht.length;xt<Nt;xt++){let B=i.get(ht[xt]);B.__webglTexture===void 0&&(B.__webglTexture=e.createTexture(),r.memory.textures++)}if(U.samples>0&&Lt(U)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<ht.length;xt++){let Nt=ht[xt];G.__webglColorRenderbuffer[xt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let B=a.convert(Nt.format,Nt.colorSpace),X=a.convert(Nt.type),at=M(Nt.internalFormat,B,X,Nt.colorSpace,U.isXRRenderTarget===!0),Et=pe(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,Et,at,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xt,e.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(G.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){n.bindTexture(e.TEXTURE_CUBE_MAP,nt.__webglTexture),Gt(e.TEXTURE_CUBE_MAP,A);for(let xt=0;xt<6;xt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)bt(G.__webglFramebuffer[xt][Nt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt);else bt(G.__webglFramebuffer[xt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(A)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pt){for(let xt=0,Nt=ht.length;xt<Nt;xt++){let B=ht[xt],X=i.get(B),at=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(at,X.__webglTexture),Gt(at,B),bt(G.__webglFramebuffer,U,B,e.COLOR_ATTACHMENT0+xt,at,0),m(B)&&u(at)}n.unbindTexture()}else{let xt=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xt,nt.__webglTexture),Gt(xt,A),A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)bt(G.__webglFramebuffer[Nt],U,A,e.COLOR_ATTACHMENT0,xt,Nt);else bt(G.__webglFramebuffer,U,A,e.COLOR_ATTACHMENT0,xt,0);m(A)&&u(xt),n.unbindTexture()}U.depthBuffer&&Jt(U)}function de(U){let A=U.textures;for(let G=0,nt=A.length;G<nt;G++){let ht=A[G];if(m(ht)){let j=y(U),Pt=i.get(ht).__webglTexture;n.bindTexture(j,Pt),u(j),n.unbindTexture()}}}let kt=[],Ft=[];function Ut(U){if(U.samples>0){if(Lt(U)===!1){let A=U.textures,G=U.width,nt=U.height,ht=e.COLOR_BUFFER_BIT,j=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pt=i.get(U),xt=A.length>1;if(xt)for(let B=0;B<A.length;B++)n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Nt=U.texture.mipmaps;Nt&&Nt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let B=0;B<A.length;B++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=e.STENCIL_BUFFER_BIT)),xt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[B]);let X=i.get(A[B]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,G,nt,0,0,G,nt,ht,e.NEAREST),l===!0&&(kt.length=0,Ft.length=0,kt.push(e.COLOR_ATTACHMENT0+B),U.depthBuffer&&U.resolveDepthBuffer===!1&&(kt.push(j),Ft.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ft)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,kt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),xt)for(let B=0;B<A.length;B++){n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[B]);let X=i.get(A[B]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+B,e.TEXTURE_2D,X,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let A=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function pe(U){return Math.min(s.maxSamples,U.samples)}function Lt(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Wt(U){let A=r.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function xe(U,A){let G=U.colorSpace,nt=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==Ha&&G!==xs&&(fe.getTransfer(G)===Ee?(nt!==gi||ht!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Re(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=Y,this.setTexture2DArray=Q,this.setTexture3D=ot,this.setTextureCube=W,this.rebindTextures=Te,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Lt}function jC(e,t){function n(i,s=xs){let a,r=fe.getTransfer(s);if(i===Ci)return e.UNSIGNED_BYTE;if(i===Qh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===jh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===u0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===h0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===l0)return e.BYTE;if(i===c0)return e.SHORT;if(i===_o)return e.UNSIGNED_SHORT;if(i===Jh)return e.INT;if(i===ua)return e.UNSIGNED_INT;if(i===ki)return e.FLOAT;if(i===xo)return e.HALF_FLOAT;if(i===f0)return e.ALPHA;if(i===d0)return e.RGB;if(i===gi)return e.RGBA;if(i===uo)return e.DEPTH_COMPONENT;if(i===So)return e.DEPTH_STENCIL;if(i===p0)return e.RED;if(i===$h)return e.RED_INTEGER;if(i===m0)return e.RG;if(i===tf)return e.RG_INTEGER;if(i===ef)return e.RGBA_INTEGER;if(i===mc||i===gc||i===vc||i===yc)if(r===Ee)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===mc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===mc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nf||i===sf||i===af||i===rf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===nf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===af)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===of||i===lf||i===cf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===of||i===lf)return r===Ee?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===cf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===yf||i===_f||i===xf||i===Mf||i===Sf||i===bf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===uf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ff)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===df)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_f)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bf)return r===Ee?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ef||i===Tf||i===Af)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ef)return r===Ee?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wf||i===Cf||i===Rf||i===Df)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===wf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Cf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Df)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var $C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tR=`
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

}`,F0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new rc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new $n({vertexShader:$C,fragmentShader:tR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new bn(new oc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},H0=class extends gs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,S=typeof XRWebGLBinding<"u",m=new F0,u={},y=n.getContextAttributes(),M=null,v=null,_=[],E=[],w=new he,D=null,T=new Mn;T.viewport=new ke;let b=new Mn;b.viewport=new ke;let R=[T,b],N=new zh,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let lt=_[et];return lt===void 0&&(lt=new vo,_[et]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(et){let lt=_[et];return lt===void 0&&(lt=new vo,_[et]=lt),lt.getGripSpace()},this.getHand=function(et){let lt=_[et];return lt===void 0&&(lt=new vo,_[et]=lt),lt.getHandSpace()};function Y(et){let lt=E.indexOf(et.inputSource);if(lt===-1)return;let bt=_[lt];bt!==void 0&&(bt.update(et.inputSource,et.frame,c||r),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let et=0;et<_.length;et++){let lt=E[et];lt!==null&&(E[et]=null,_[et].disconnect(lt))}z=null,H=null,m.reset();for(let et in u)delete u[et];t.setRenderTarget(M),p=null,f=null,d=null,s=null,v=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await n.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Bt=null,zt=null;y.depth&&(zt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,bt=y.stencil?So:uo,Bt=y.stencil?Mo:ua);let Jt={colorFormat:n.RGBA8,depthFormat:zt,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:gi,type:Ci,depthTexture:new ac(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,bt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Vi(p.framebufferWidth,p.framebufferHeight,{format:gi,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(et){for(let lt=0;lt<et.removed.length;lt++){let bt=et.removed[lt],Bt=E.indexOf(bt);Bt>=0&&(E[Bt]=null,_[Bt].disconnect(bt))}for(let lt=0;lt<et.added.length;lt++){let bt=et.added[lt],Bt=E.indexOf(bt);if(Bt===-1){for(let Jt=0;Jt<_.length;Jt++)if(Jt>=E.length){E.push(bt),Bt=Jt;break}else if(E[Jt]===null){E[Jt]=bt,Bt=Jt;break}if(Bt===-1)break}let zt=_[Bt];zt&&zt.connect(bt)}}let W=new Z,_t=new Z;function St(et,lt,bt){W.setFromMatrixPosition(lt.matrixWorld),_t.setFromMatrixPosition(bt.matrixWorld);let Bt=W.distanceTo(_t),zt=lt.projectionMatrix.elements,Jt=bt.projectionMatrix.elements,Te=zt[14]/(zt[10]-1),I=zt[14]/(zt[10]+1),de=(zt[9]+1)/zt[5],kt=(zt[9]-1)/zt[5],Ft=(zt[8]-1)/zt[0],Ut=(Jt[8]+1)/Jt[0],pe=Te*Ft,Lt=Te*Ut,Wt=Bt/(-Ft+Ut),xe=Wt*-Ft;if(lt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(xe),et.translateZ(Wt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),zt[10]===-1)et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Re=Te+Wt,U=I+Wt,A=pe-xe,G=Lt+(Bt-xe),nt=de*I/U*Re,ht=kt*I/U*Re;et.projectionMatrix.makePerspective(A,G,nt,ht,Re,U),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function mt(et,lt){lt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(lt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let lt=et.near,bt=et.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=b.near=T.near=lt,N.far=b.far=T.far=bt,(z!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,H=N.far),N.layers.mask=et.layers.mask|6,T.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Bt=et.parent,zt=N.cameras;mt(N,Bt);for(let Jt=0;Jt<zt.length;Jt++)mt(zt[Jt],Bt);zt.length===2?St(N,T,b):N.projectionMatrix.copy(T.projectionMatrix),Gt(et,N,Bt)};function Gt(et,lt,bt){bt===null?et.matrix.copy(lt.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(lt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(lt.projectionMatrix),et.projectionMatrixInverse.copy(lt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=ho*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(et){return u[et]};let Vt=null;function jt(et,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Bt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Bt=!0);for(let I=0;I<bt.length;I++){let de=bt[I],kt=null;if(p!==null)kt=p.getViewport(de);else{let Ut=d.getViewSubImage(f,de);kt=Ut.viewport,I===0&&(t.setRenderTargetTextures(v,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(v))}let Ft=R[I];Ft===void 0&&(Ft=new Mn,Ft.layers.enable(I),Ft.viewport=new ke,R[I]=Ft),Ft.matrix.fromArray(de.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(de.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(N.matrix.copy(Ft.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Bt===!0&&N.cameras.push(Ft)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let I=d.getDepthInformation(bt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(zt&&zt.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let I=0;I<bt.length;I++){let de=bt[I].camera;if(de){let kt=u[de];kt||(kt=new rc,u[de]=kt);let Ft=d.getCameraImage(de);kt.sourceTexture=Ft}}}}for(let bt=0;bt<_.length;bt++){let Bt=E[bt],zt=_[bt];Bt!==null&&zt!==void 0&&zt.update(Bt,lt,c||r)}Vt&&Vt(et,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Zt=new mM;Zt.setAnimationLoop(jt),this.setAnimationLoop=function(et){Vt=et},this.dispose=function(){}}},Za=new wi,eR=new Ze;function nR(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,b0(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u)):u.isMeshStandardMaterial?(a(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(a(m,u),g(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),S(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,y,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Un&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Un&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Za.copy(v),Za.x*=-1,Za.y*=-1,Za.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Za.y*=-1,Za.z*=-1),m.envMapRotation.value.setFromMatrix4(eR.makeRotationFromEuler(Za)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=M*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Un&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iR(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;i.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let _=M.program;i.updateUBOMapping(y,_);let E=t.render.frame;a[y.id]!==E&&(f(y),a[y.id]=E)}function h(y){let M=d();y.__bindingPointIndex=M;let v=e.createBuffer(),_=y.__size,E=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,_,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,v),v}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],v=y.uniforms,_=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let E=0,w=v.length;E<w;E++){let D=Array.isArray(v[E])?v[E]:[v[E]];for(let T=0,b=D.length;T<b;T++){let R=D[T];if(p(R,E,T,_)===!0){let N=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Y=0;Y<z.length;Y++){let Q=z[Y],ot=S(Q);typeof Q=="number"||typeof Q=="boolean"?(R.__data[0]=Q,e.bufferSubData(e.UNIFORM_BUFFER,N+H,R.__data)):Q.isMatrix3?(R.__data[0]=Q.elements[0],R.__data[1]=Q.elements[1],R.__data[2]=Q.elements[2],R.__data[3]=0,R.__data[4]=Q.elements[3],R.__data[5]=Q.elements[4],R.__data[6]=Q.elements[5],R.__data[7]=0,R.__data[8]=Q.elements[6],R.__data[9]=Q.elements[7],R.__data[10]=Q.elements[8],R.__data[11]=0):(Q.toArray(R.__data,H),H+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,N,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,M,v,_){let E=y.value,w=M+"_"+v;if(_[w]===void 0)return typeof E=="number"||typeof E=="boolean"?_[w]=E:_[w]=E.clone(),!0;{let D=_[w];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return _[w]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(y){let M=y.uniforms,v=0,_=16;for(let w=0,D=M.length;w<D;w++){let T=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,R=T.length;b<R;b++){let N=T[b],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Y=z.length;H<Y;H++){let Q=z[H],ot=S(Q),W=v%_,_t=W%ot.boundary,St=W+_t;v+=_t,St!==0&&_-St<ot.storage&&(v+=_-St),N.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=ot.storage}}}let E=v%_;return E>0&&(v+=_-E),y.__size=v,y.__cache={},this}function S(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=r.indexOf(M.__bindingPointIndex);r.splice(v,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(let y in s)e.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var wo=class{constructor(t={}){let{canvas:n=V1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=Rn;let E=0,w=0,D=null,T=-1,b=null,R=new ke,N=new ke,z=null,H=new se(0),Y=0,Q=n.width,ot=n.height,W=1,_t=null,St=null,mt=new ke(0,0,Q,ot),Gt=new ke(0,0,Q,ot),Vt=!1,jt=new yo,Zt=!1,et=!1,lt=new Ze,bt=new Z,Bt=new ke,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function Te(){return D===null?W:1}let I=i;function de(C,F){return n.getContext(C,F)}try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",ft,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",st,!1),I===null){let F="webgl2";if(I=de(F,C),I===null)throw de(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let kt,Ft,Ut,pe,Lt,Wt,xe,Re,U,A,G,nt,ht,j,Pt,xt,Nt,B,X,at,Et,vt,ct,It;function O(){kt=new Mw(I),kt.init(),vt=new jC(I,kt),Ft=new pw(I,kt,t,vt),Ut=new JC(I,kt),Ft.reversedDepthBuffer&&f&&Ut.buffers.depth.setReversed(!0),pe=new Ew(I),Lt=new BC,Wt=new QC(I,kt,Ut,Lt,Ft,vt,pe),xe=new gw(v),Re=new xw(v),U=new DT(I),ct=new fw(I,U),A=new Sw(I,U,pe,ct),G=new Aw(I,A,U,pe),X=new Tw(I,Ft,Wt),xt=new mw(Lt),nt=new PC(v,xe,Re,kt,Ft,ct,xt),ht=new nR(v,Lt),j=new FC,Pt=new WC(kt),B=new hw(v,xe,Re,Ut,G,p,l),Nt=new ZC(v,G,Ft),It=new iR(I,pe,Ft,Ut),at=new dw(I,kt,pe),Et=new bw(I,kt,pe),pe.programs=nt.programs,v.capabilities=Ft,v.extensions=kt,v.properties=Lt,v.renderLists=j,v.shadowMap=Nt,v.state=Ut,v.info=pe}O();let it=new H0(v,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(Q,ot,!1))},this.getSize=function(C){return C.set(Q,ot)},this.setSize=function(C,F,K=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=C,ot=F,n.width=Math.floor(C*W),n.height=Math.floor(F*W),K===!0&&(n.style.width=C+"px",n.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(Q*W,ot*W).floor()},this.setDrawingBufferSize=function(C,F,K){Q=C,ot=F,W=K,n.width=Math.floor(C*K),n.height=Math.floor(F*K),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,F,K,J){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,F,K,J),Ut.viewport(R.copy(mt).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Gt)},this.setScissor=function(C,F,K,J){C.isVector4?Gt.set(C.x,C.y,C.z,C.w):Gt.set(C,F,K,J),Ut.scissor(N.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){Ut.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,F=!0,K=!0){let J=0;if(C){let k=!1;if(D!==null){let pt=D.texture.format;k=pt===ef||pt===tf||pt===$h}if(k){let pt=D.texture.type,At=pt===Ci||pt===ua||pt===_o||pt===Mo||pt===Qh||pt===jh,x=B.getClearColor(),L=B.getClearAlpha(),P=x.r,q=x.g,V=x.b;At?(g[0]=P,g[1]=q,g[2]=V,g[3]=L,I.clearBufferuiv(I.COLOR,0,g)):(S[0]=P,S[1]=q,S[2]=V,S[3]=L,I.clearBufferiv(I.COLOR,0,S))}else J|=I.COLOR_BUFFER_BIT}F&&(J|=I.DEPTH_BUFFER_BIT),K&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ft,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",st,!1),B.dispose(),j.dispose(),Pt.dispose(),Lt.dispose(),xe.dispose(),Re.dispose(),G.dispose(),ct.dispose(),It.dispose(),nt.dispose(),it.dispose(),it.removeEventListener("sessionstart",De),it.removeEventListener("sessionend",Mc),Xi.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=pe.autoReset,F=Nt.enabled,K=Nt.autoUpdate,J=Nt.needsUpdate,k=Nt.type;O(),pe.autoReset=C,Nt.enabled=F,Nt.autoUpdate=K,Nt.needsUpdate=J,Nt.type=k}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let F=C.target;F.removeEventListener("dispose",tt),Dt(F)}function Dt(C){Ht(C),Lt.remove(C)}function Ht(C){let F=Lt.get(C).programs;F!==void 0&&(F.forEach(function(K){nt.releaseProgram(K)}),C.isShaderMaterial&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,K,J,k,pt){F===null&&(F=zt);let At=k.isMesh&&k.matrixWorld.determinant()<0,x=er(C,F,K,J,k);Ut.setMaterial(J,At);let L=K.index,P=1;if(J.wireframe===!0){if(L=A.getWireframeAttribute(K),L===void 0)return;P=2}let q=K.drawRange,V=K.attributes.position,$=q.start*P,yt=(q.start+q.count)*P;pt!==null&&($=Math.max($,pt.start*P),yt=Math.min(yt,(pt.start+pt.count)*P)),L!==null?($=Math.max($,0),yt=Math.min(yt,L.count)):V!=null&&($=Math.max($,0),yt=Math.min(yt,V.count));let dt=yt-$;if(dt<0||dt===1/0)return;ct.setup(k,J,x,K,L);let Mt,Ot=at;if(L!==null&&(Mt=U.get(L),Ot=Et,Ot.setIndex(Mt)),k.isMesh)J.wireframe===!0?(Ut.setLineWidth(J.wireframeLinewidth*Te()),Ot.setMode(I.LINES)):Ot.setMode(I.TRIANGLES);else if(k.isLine){let gt=J.linewidth;gt===void 0&&(gt=1),Ut.setLineWidth(gt*Te()),k.isLineSegments?Ot.setMode(I.LINES):k.isLineLoop?Ot.setMode(I.LINE_LOOP):Ot.setMode(I.LINE_STRIP)}else k.isPoints?Ot.setMode(I.POINTS):k.isSprite&&Ot.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let gt=k._multiDrawStarts,wt=k._multiDrawCounts,Ct=k._multiDrawCount,Xt=L?U.get(L).bytesPerElement:1,Kt=Lt.get(J).currentProgram.getUniforms();for(let ne=0;ne<Ct;ne++)Kt.setValue(I,"_gl_DrawID",ne),Ot.render(gt[ne]/Xt,wt[ne])}else if(k.isInstancedMesh)Ot.renderInstances($,dt,k.count);else if(K.isInstancedBufferGeometry){let gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,gt);Ot.renderInstances($,dt,wt)}else Ot.render($,dt)};function Me(C,F,K){C.transparent===!0&&C.side===Bn&&C.forceSinglePass===!1?(C.side=Un,C.needsUpdate=!0,Ms(C,F,K),C.side=ms,C.needsUpdate=!0,Ms(C,F,K),C.side=Bn):Ms(C,F,K)}this.compile=function(C,F,K=null){K===null&&(K=C),u=Pt.get(K),u.init(F),M.push(u),K.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),C!==K&&C.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();let J=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pt=k.material;if(pt)if(Array.isArray(pt))for(let At=0;At<pt.length;At++){let x=pt[At];Me(x,K,k),J.add(x)}else Me(pt,K,k),J.add(pt)}),u=M.pop(),J},this.compileAsync=function(C,F,K=null){let J=this.compile(C,F,K);return new Promise(k=>{function pt(){if(J.forEach(function(At){Lt.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){k(C);return}setTimeout(pt,10)}kt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let le=null;function yi(C){le&&le(C)}function De(){Xi.stop()}function Mc(){Xi.start()}let Xi=new mM;Xi.setAnimationLoop(yi),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(C){le=C,it.setAnimationLoop(C),C===null?Xi.stop():Xi.start()},it.addEventListener("sessionstart",De),it.addEventListener("sessionend",Mc),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,F,D),u=Pt.get(C,M.length),u.init(F),M.push(u),lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),jt.setFromProjectionMatrix(lt,Ti,F.reversedDepth),et=this.localClippingEnabled,Zt=xt.init(this.clippingPlanes,et),m=j.get(C,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&hn(pt,F,-1/0,v.sortObjects)}hn(C,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(_t,St),Jt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Jt&&B.addToRenderList(m,C),this.info.render.frame++,Zt===!0&&xt.beginShadows();let K=u.state.shadowsArray;Nt.render(K,C,F),Zt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,k=m.transmissive;if(u.setupLights(),F.isArrayCamera){let pt=F.cameras;if(k.length>0)for(let At=0,x=pt.length;At<x;At++){let L=pt[At];tr(J,k,C,L)}Jt&&B.render(C);for(let At=0,x=pt.length;At<x;At++){let L=pt[At];Wi(m,C,L,L.viewport)}}else k.length>0&&tr(J,k,C,F),Jt&&B.render(C),Wi(m,C,F);D!==null&&w===0&&(Wt.updateMultisampleRenderTarget(D),Wt.updateRenderTargetMipmap(D)),C.isScene===!0&&C.onAfterRender(v,C,F),ct.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(u=M[M.length-1],Zt===!0&&xt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function hn(C,F,K,J){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||jt.intersectsSprite(C)){J&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(lt);let At=G.update(C),x=C.material;x.visible&&m.push(C,At,x,K,Bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||jt.intersectsObject(C))){let At=G.update(C),x=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Bt.copy(At.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(lt)),Array.isArray(x)){let L=At.groups;for(let P=0,q=L.length;P<q;P++){let V=L[P],$=x[V.materialIndex];$&&$.visible&&m.push(C,At,$,K,Bt.z,V)}}else x.visible&&m.push(C,At,x,K,Bt.z,null)}}let pt=C.children;for(let At=0,x=pt.length;At<x;At++)hn(pt[At],F,K,J)}function Wi(C,F,K,J){let k=C.opaque,pt=C.transmissive,At=C.transparent;u.setupLightsView(K),Zt===!0&&xt.setGlobalState(v.clippingPlanes,K),J&&Ut.viewport(R.copy(J)),k.length>0&&ha(k,F,K),pt.length>0&&ha(pt,F,K),At.length>0&&ha(At,F,K),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function tr(C,F,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[J.id]===void 0&&(u.state.transmissionRenderTarget[J.id]=new Vi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?xo:Ci,minFilter:ca,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let pt=u.state.transmissionRenderTarget[J.id],At=J.viewport||R;pt.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let x=v.getRenderTarget(),L=v.getActiveCubeFace(),P=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(H),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Jt&&B.render(K);let q=v.toneMapping;v.toneMapping=_s;let V=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),u.setupLightsView(J),Zt===!0&&xt.setGlobalState(v.clippingPlanes,J),ha(C,K,J),Wt.updateMultisampleRenderTarget(pt),Wt.updateRenderTargetMipmap(pt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let $=!1;for(let yt=0,dt=F.length;yt<dt;yt++){let Mt=F[yt],Ot=Mt.object,gt=Mt.geometry,wt=Mt.material,Ct=Mt.group;if(wt.side===Bn&&Ot.layers.test(J.layers)){let Xt=wt.side;wt.side=Un,wt.needsUpdate=!0,Ri(Ot,K,J,gt,wt,Ct),wt.side=Xt,wt.needsUpdate=!0,$=!0}}$===!0&&(Wt.updateMultisampleRenderTarget(pt),Wt.updateRenderTargetMipmap(pt))}v.setRenderTarget(x,L,P),v.setClearColor(H,Y),V!==void 0&&(J.viewport=V),v.toneMapping=q}function ha(C,F,K){let J=F.isScene===!0?F.overrideMaterial:null;for(let k=0,pt=C.length;k<pt;k++){let At=C[k],x=At.object,L=At.geometry,P=At.group,q=At.material;q.allowOverride===!0&&J!==null&&(q=J),x.layers.test(K.layers)&&Ri(x,F,K,L,q,P)}}function Ri(C,F,K,J,k,pt){C.onBeforeRender(v,F,K,J,k,pt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(v,F,K,J,C,pt),k.transparent===!0&&k.side===Bn&&k.forceSinglePass===!1?(k.side=Un,k.needsUpdate=!0,v.renderBufferDirect(K,F,J,k,C,pt),k.side=ms,k.needsUpdate=!0,v.renderBufferDirect(K,F,J,k,C,pt),k.side=Bn):v.renderBufferDirect(K,F,J,k,C,pt),C.onAfterRender(v,F,K,J,k,pt)}function Ms(C,F,K){F.isScene!==!0&&(F=zt);let J=Lt.get(C),k=u.state.lights,pt=u.state.shadowsArray,At=k.state.version,x=nt.getParameters(C,k.state,pt,F,K),L=nt.getProgramCacheKey(x),P=J.programs;J.environment=C.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(C.isMeshStandardMaterial?Re:xe).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,P===void 0&&(C.addEventListener("dispose",tt),P=new Map,J.programs=P);let q=P.get(L);if(q!==void 0){if(J.currentProgram===q&&J.lightsStateVersion===At)return Uo(C,x),q}else x.uniforms=nt.getUniforms(C),C.onBeforeCompile(x,v),q=nt.acquireProgram(x,L),P.set(L,q),J.uniforms=x.uniforms;let V=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(V.clippingPlanes=xt.uniform),Uo(C,x),J.needsLights=nr(C),J.lightsStateVersion=At,J.needsLights&&(V.ambientLightColor.value=k.state.ambient,V.lightProbe.value=k.state.probe,V.directionalLights.value=k.state.directional,V.directionalLightShadows.value=k.state.directionalShadow,V.spotLights.value=k.state.spot,V.spotLightShadows.value=k.state.spotShadow,V.rectAreaLights.value=k.state.rectArea,V.ltc_1.value=k.state.rectAreaLTC1,V.ltc_2.value=k.state.rectAreaLTC2,V.pointLights.value=k.state.point,V.pointLightShadows.value=k.state.pointShadow,V.hemisphereLights.value=k.state.hemi,V.directionalShadowMap.value=k.state.directionalShadowMap,V.directionalShadowMatrix.value=k.state.directionalShadowMatrix,V.spotShadowMap.value=k.state.spotShadowMap,V.spotLightMatrix.value=k.state.spotLightMatrix,V.spotLightMap.value=k.state.spotLightMap,V.pointShadowMap.value=k.state.pointShadowMap,V.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=q,J.uniformsList=null,q}function Do(C){if(C.uniformsList===null){let F=C.currentProgram.getUniforms();C.uniformsList=Ao.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Uo(C,F){let K=Lt.get(C);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function er(C,F,K,J,k){F.isScene!==!0&&(F=zt),Wt.resetTextureUnits();let pt=F.fog,At=J.isMeshStandardMaterial?F.environment:null,x=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ha,L=(J.isMeshStandardMaterial?Re:xe).get(J.envMap||At),P=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,q=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),V=!!K.morphAttributes.position,$=!!K.morphAttributes.normal,yt=!!K.morphAttributes.color,dt=_s;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(dt=v.toneMapping);let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ot=Mt!==void 0?Mt.length:0,gt=Lt.get(J),wt=u.state.lights;if(Zt===!0&&(et===!0||C!==b)){let _e=C===b&&J.id===T;xt.setState(J,C,_e)}let Ct=!1;J.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==wt.state.version||gt.outputColorSpace!==x||k.isBatchedMesh&&gt.batching===!1||!k.isBatchedMesh&&gt.batching===!0||k.isBatchedMesh&&gt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&gt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&gt.instancing===!1||!k.isInstancedMesh&&gt.instancing===!0||k.isSkinnedMesh&&gt.skinning===!1||!k.isSkinnedMesh&&gt.skinning===!0||k.isInstancedMesh&&gt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&gt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&gt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&gt.instancingMorph===!1&&k.morphTexture!==null||gt.envMap!==L||J.fog===!0&&gt.fog!==pt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==xt.numPlanes||gt.numIntersection!==xt.numIntersection)||gt.vertexAlphas!==P||gt.vertexTangents!==q||gt.morphTargets!==V||gt.morphNormals!==$||gt.morphColors!==yt||gt.toneMapping!==dt||gt.morphTargetsCount!==Ot)&&(Ct=!0):(Ct=!0,gt.__version=J.version);let Xt=gt.currentProgram;Ct===!0&&(Xt=Ms(J,F,k));let Kt=!1,ne=!1,ye=!1,$t=Xt.getUniforms(),Ie=gt.uniforms;if(Ut.useProgram(Xt.program)&&(Kt=!0,ne=!0,ye=!0),J.id!==T&&(T=J.id,ne=!0),Kt||b!==C){Ut.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),$t.setValue(I,"projectionMatrix",C.projectionMatrix),$t.setValue(I,"viewMatrix",C.matrixWorldInverse);let me=$t.map.cameraPosition;me!==void 0&&me.setValue(I,bt.setFromMatrixPosition(C.matrixWorld)),Ft.logarithmicDepthBuffer&&$t.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&$t.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,ne=!0,ye=!0)}if(k.isSkinnedMesh){$t.setOptional(I,k,"bindMatrix"),$t.setOptional(I,k,"bindMatrixInverse");let _e=k.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),$t.setValue(I,"boneTexture",_e.boneTexture,Wt))}k.isBatchedMesh&&($t.setOptional(I,k,"batchingTexture"),$t.setValue(I,"batchingTexture",k._matricesTexture,Wt),$t.setOptional(I,k,"batchingIdTexture"),$t.setValue(I,"batchingIdTexture",k._indirectTexture,Wt),$t.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&$t.setValue(I,"batchingColorTexture",k._colorsTexture,Wt));let ce=K.morphAttributes;if((ce.position!==void 0||ce.normal!==void 0||ce.color!==void 0)&&X.update(k,K,Xt),(ne||gt.receiveShadow!==k.receiveShadow)&&(gt.receiveShadow=k.receiveShadow,$t.setValue(I,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ie.envMap.value=L,Ie.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(Ie.envMapIntensity.value=F.environmentIntensity),ne&&($t.setValue(I,"toneMappingExposure",v.toneMappingExposure),gt.needsLights&&Sc(Ie,ye),pt&&J.fog===!0&&ht.refreshFogUniforms(Ie,pt),ht.refreshMaterialUniforms(Ie,J,W,ot,u.state.transmissionRenderTarget[C.id]),Ao.upload(I,Do(gt),Ie,Wt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ao.upload(I,Do(gt),Ie,Wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&$t.setValue(I,"center",k.center),$t.setValue(I,"modelViewMatrix",k.modelViewMatrix),$t.setValue(I,"normalMatrix",k.normalMatrix),$t.setValue(I,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let _e=J.uniformsGroups;for(let me=0,mn=_e.length;me<mn;me++){let Ue=_e[me];It.update(Ue,Xt),It.bind(Ue,Xt)}}return Xt}function Sc(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function nr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(C,F,K){let J=Lt.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Lt.get(C.texture).__webglTexture=F,Lt.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,F){let K=Lt.get(C);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0};let Lo=I.createFramebuffer();this.setRenderTarget=function(C,F=0,K=0){D=C,E=F,w=K;let J=!0,k=null,pt=!1,At=!1;if(C){let L=Lt.get(C);if(L.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(L.__webglFramebuffer===void 0)Wt.setupRenderTarget(C);else if(L.__hasExternalTextures)Wt.rebindTextures(C,Lt.get(C.texture).__webglTexture,Lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let V=C.depthTexture;if(L.__boundDepthTexture!==V){if(V!==null&&Lt.has(V)&&(C.width!==V.image.width||C.height!==V.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(C)}}let P=C.texture;(P.isData3DTexture||P.isDataArrayTexture||P.isCompressedArrayTexture)&&(At=!0);let q=Lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(q[F])?k=q[F][K]:k=q[F],pt=!0):C.samples>0&&Wt.useMultisampledRTT(C)===!1?k=Lt.get(C).__webglMultisampledFramebuffer:Array.isArray(q)?k=q[K]:k=q,R.copy(C.viewport),N.copy(C.scissor),z=C.scissorTest}else R.copy(mt).multiplyScalar(W).floor(),N.copy(Gt).multiplyScalar(W).floor(),z=Vt;if(K!==0&&(k=Lo),Ut.bindFramebuffer(I.FRAMEBUFFER,k)&&J&&Ut.drawBuffers(C,k),Ut.viewport(R),Ut.scissor(N),Ut.setScissorTest(z),pt){let L=Lt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,L.__webglTexture,K)}else if(At){let L=F;for(let P=0;P<C.textures.length;P++){let q=Lt.get(C.textures[P]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+P,q.__webglTexture,K,L)}}else if(C!==null&&K!==0){let L=Lt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,L.__webglTexture,K)}T=-1},this.readRenderTargetPixels=function(C,F,K,J,k,pt,At,x=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L=Lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(L=L[At]),L){Ut.bindFramebuffer(I.FRAMEBUFFER,L);try{let P=C.textures[x],q=P.format,V=P.type;if(!Ft.textureFormatReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(V)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-J&&K>=0&&K<=C.height-k&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+x),I.readPixels(F,K,J,k,vt.convert(q),vt.convert(V),pt))}finally{let P=D!==null?Lt.get(D).__webglFramebuffer:null;Ut.bindFramebuffer(I.FRAMEBUFFER,P)}}},this.readRenderTargetPixelsAsync=async function(C,F,K,J,k,pt,At,x=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L=Lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(L=L[At]),L)if(F>=0&&F<=C.width-J&&K>=0&&K<=C.height-k){Ut.bindFramebuffer(I.FRAMEBUFFER,L);let P=C.textures[x],q=P.format,V=P.type;if(!Ft.textureFormatReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(V))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,$),I.bufferData(I.PIXEL_PACK_BUFFER,pt.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+x),I.readPixels(F,K,J,k,vt.convert(q),vt.convert(V),0);let yt=D!==null?Lt.get(D).__webglFramebuffer:null;Ut.bindFramebuffer(I.FRAMEBUFFER,yt);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await k1(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,$),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pt),I.deleteBuffer($),I.deleteSync(dt),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,F=null,K=0){let J=Math.pow(2,-K),k=Math.floor(C.image.width*J),pt=Math.floor(C.image.height*J),At=F!==null?F.x:0,x=F!==null?F.y:0;Wt.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,K,0,0,At,x,k,pt),Ut.unbindTexture()};let No=I.createFramebuffer(),Io=I.createFramebuffer();this.copyTextureToTexture=function(C,F,K=null,J=null,k=0,pt=null){pt===null&&(k!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=k,k=0):pt=0);let At,x,L,P,q,V,$,yt,dt,Mt=C.isCompressedTexture?C.mipmaps[pt]:C.image;if(K!==null)At=K.max.x-K.min.x,x=K.max.y-K.min.y,L=K.isBox3?K.max.z-K.min.z:1,P=K.min.x,q=K.min.y,V=K.isBox3?K.min.z:0;else{let ce=Math.pow(2,-k);At=Math.floor(Mt.width*ce),x=Math.floor(Mt.height*ce),C.isDataArrayTexture?L=Mt.depth:C.isData3DTexture?L=Math.floor(Mt.depth*ce):L=1,P=0,q=0,V=0}J!==null?($=J.x,yt=J.y,dt=J.z):($=0,yt=0,dt=0);let Ot=vt.convert(F.format),gt=vt.convert(F.type),wt;F.isData3DTexture?(Wt.setTexture3D(F,0),wt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),wt=I.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let Ct=I.getParameter(I.UNPACK_ROW_LENGTH),Xt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Kt=I.getParameter(I.UNPACK_SKIP_PIXELS),ne=I.getParameter(I.UNPACK_SKIP_ROWS),ye=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,P),I.pixelStorei(I.UNPACK_SKIP_ROWS,q),I.pixelStorei(I.UNPACK_SKIP_IMAGES,V);let $t=C.isDataArrayTexture||C.isData3DTexture,Ie=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){let ce=Lt.get(C),_e=Lt.get(F),me=Lt.get(ce.__renderTarget),mn=Lt.get(_e.__renderTarget);Ut.bindFramebuffer(I.READ_FRAMEBUFFER,me.__webglFramebuffer),Ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let Ue=0;Ue<L;Ue++)$t&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get(C).__webglTexture,k,V+Ue),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,pt,dt+Ue)),I.blitFramebuffer(P,q,At,x,$,yt,At,x,I.DEPTH_BUFFER_BIT,I.NEAREST);Ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||Lt.has(C)){let ce=Lt.get(C),_e=Lt.get(F);Ut.bindFramebuffer(I.READ_FRAMEBUFFER,No),Ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Io);for(let me=0;me<L;me++)$t?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.__webglTexture,k,V+me):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ce.__webglTexture,k),Ie?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.__webglTexture,pt,dt+me):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_e.__webglTexture,pt),k!==0?I.blitFramebuffer(P,q,At,x,$,yt,At,x,I.COLOR_BUFFER_BIT,I.NEAREST):Ie?I.copyTexSubImage3D(wt,pt,$,yt,dt+me,P,q,At,x):I.copyTexSubImage2D(wt,pt,$,yt,P,q,At,x);Ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ie?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(wt,pt,$,yt,dt,At,x,L,Ot,gt,Mt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,pt,$,yt,dt,At,x,L,Ot,Mt.data):I.texSubImage3D(wt,pt,$,yt,dt,At,x,L,Ot,gt,Mt):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pt,$,yt,At,x,Ot,gt,Mt.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pt,$,yt,Mt.width,Mt.height,Ot,Mt.data):I.texSubImage2D(I.TEXTURE_2D,pt,$,yt,At,x,Ot,gt,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ye),pt===0&&F.generateMipmaps&&I.generateMipmap(wt),Ut.unbindTexture()},this.initRenderTarget=function(C){Lt.get(C).__webglFramebuffer===void 0&&Wt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Wt.setTextureCube(C,0):C.isData3DTexture?Wt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Wt.setTexture2DArray(C,0):Wt.setTexture2D(C,0),Ut.unbindTexture()},this.resetState=function(){E=0,w=0,D=null,Ut.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),n.unpackColorSpace=fe._getUnpackColorSpace()}};var Pf=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],vi={...Object.fromEntries(Pf.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},k0="quiet-sea-settings-v4";function MM(){try{let e=JSON.parse(localStorage.getItem(k0)||"null");return!e||typeof e!="object"?{...vi}:{...Object.fromEntries(Pf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:vi.outlineColor}}catch{return{...vi}}}var SM=`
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
`,Bf=class{constructor(){this.renderer=new wo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Rn,this.camera=new Mn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Va;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,h=c+1;s.push(o,c,l,l,c,h)}this.geometry=new pi,this.geometry.setAttribute("position",new fi(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:vi.blockSize},uCohesion:{value:vi.cohesion},uDarkAmount:{value:vi.darkAmount},uCreamAmount:{value:vi.creamAmount},uOutline:{value:vi.outline},uOutlineColor:{value:new Z(241/255,213/255,156/255)},uResolution:{value:new he(1440,900)}},this.material=new $n({uniforms:this.uniforms,side:Bn,transparent:!0,vertexShader:SM+`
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
        }`,fragmentShader:SM+`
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
        }`}),this.mesh=new bn(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...vi},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let h=this.uniforms;h.uTime.value=s.elapsed,h.uWind.value=s.wind,h.uDay.value=s.time,h.uCloud.value=s.cloud,h.uHeight.value=this.settings.height,h.uLength.value=this.settings.length,h.uGlint.value=this.settings.glint,h.uBlockSize.value=this.settings.blockSize,h.uCohesion.value=this.settings.cohesion,h.uDarkAmount.value=this.settings.darkAmount,h.uCreamAmount.value=this.settings.creamAmount,h.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;h.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var zf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],Qa={...Object.fromEntries(zf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},G0="quiet-sea-paper-v1";function bM(){try{let e=JSON.parse(localStorage.getItem(G0)||"null");if(!e||typeof e!="object")return{...Qa};let t=Object.fromEntries(zf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Qa[n];return t}catch{return{...Qa}}}var Ff=class{constructor(){this.settings={...Qa},this.renderer=new wo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mi,this.scene=new Va,this.camera=new Ga(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new fc(16777215,.65),this.scene.add(this.ambient),this.light=new hc(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new se,front:new se,mix:new se}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new pi,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let f=i*2+d;o.push(f,f+i,f+1,f+1,f+i,f+i+1)}a.setAttribute("position",new Sn(r,3).setUsage(y0)),a.setIndex(o);let l=new Sn(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new lc({color:16777215,side:Bn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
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
        `)};let h=new bn(a,c);h.renderOrder=s,h.castShadow=s>0,h.receiveShadow=!0,h.frustumCulled=!1,this.scene.add(h),this.sheets.push({mesh:h,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,h=t.canvas.height,d=Math.min(1,1920/c),f=Math.round(c*d),p=Math.round(h*d);if(f!==this.width||p!==this.height){this.width=f,this.height=p,this.renderer.setSize(f,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let v=this.light.shadow.camera;v.left=-n*.8,v.right=n*.8,v.top=800,v.bottom=-800,v.updateProjectionMatrix()}let g=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=g*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let S=M0.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-S*.25,1-S*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,y=i/2+24+u+20*m;this.contactContour=[];let M=(v,_)=>Math.sin(v*(4.2+_*.32)+_*1.87+this.clock*.35)*.65+Math.sin(v*9.1-_*.8-this.clock*.22)*.22+Math.sin(v*2.1+_)*.3;for(let v=0;v<r;v++){let _=this.sheets[v],E=v/(r-1),w=v*(a.thickness+3),D=_.geometry.attributes.position;for(let T=0;T<=o;T++){let b=T/o*2-1,R=b*(n/2+65),N;if(v===0)N=i*.39+(Math.sin(b*3.9+this.clock*.22)*19+Math.sin(b*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(v===1)N=(i*.39+y)*.5+(M(b,v)-M(0,v))*13*a.amplitude,N-=Math.pow(Math.abs(b),1.7)*a.curvature*20;else{let Y=(v-2)/Math.max(1,r-3),Q=y+Math.pow(Y,1.08)*(i-y+65)*a.spacing,ot=Math.pow(Math.abs(b),1.7)*a.curvature*(28+Y*110),W=(M(b,v)-M(0,v))*(17+Y*32)*a.amplitude*(1+s.wind*.45);N=Q-ot+W,v===2&&this.contactContour.push([R+n/2,N])}let z=_.geometry.attributes.paperPattern,H=R+v*19;z.setXY(T,H,0),z.setXY(l+T,H,i+150-N),z.setXY(l*2+T,H,0),z.setXY(l*3+T,H,0),D.setXYZ(T,R,-N,w),D.setXYZ(l+T,R,-i-150,w),D.setXYZ(l*2+T,R,-N,w),D.setXYZ(l*3+T,R,-N,w-a.thickness)}D.needsUpdate=!0,_.geometry.attributes.paperPattern.needsUpdate=!0,_.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,E),this.colors.mix.multiplyScalar(1-S*.57-s.cloud*.12),_.material.color.copy(this.colors.mix),_.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var Hf=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],ja={...Object.fromEntries(Hf.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},X0="quiet-sea-mineral-bands-v1";function EM(){try{let e=JSON.parse(localStorage.getItem(X0)||"null");if(!e||typeof e!="object")return{...ja};let t=Object.fromEntries(Hf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:ja[n];return t}catch{return{...ja}}}var zn=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},TM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),xc=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),AM=(e,t=1)=>`rgba(${e.join(",")},${t})`,Vf=class{constructor(){this.settings={...ja},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=zn(a+43)*t,o=zn(a+971)*n,l=.4+zn(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*zn(a+136))}for(let a=0;a<t*n/1100;a++){let r=zn(a+727)*t,o=zn(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(zn(a*19+l)-.5)*13,o+(zn(a*23+l+74)-.5)*10,.7+zn(l+a)*2,.6+zn(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=TM(a.waterColor),f=TM(a.threadColor),p=[d,xc(d,[88,135,162],.57),xc(d,f,.24),xc(d,f,.57),f].map(m=>xc(m,[17,45,59],h*.63+s.cloud*.055)),g=[0,.075,.225,.445,.74],S=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let u=Math.sin(c*.7+m*1.6)*l*.008,y=o+l*Math.pow(g[m],1/a.height),M=l*S[m]*(.5+a.length*.5),v=(m%2?1:-1)*l*.012*a.transparency,_=y-M*.5+u,E=y+M*.5+u,w=l*(.012+m*.009)*a.height*(1+s.wind*.2),D=b=>{let R=b/n,N=R*(6.5+a.length*1.3);return _+(E-_)*R+v*Math.sin(R*3)+w*(Math.sin(N-c*1.4+m*1.35)+.22*Math.sin(N*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,D(-8));for(let b=0;b<=n+8;b+=6)t.lineTo(b,D(b));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=AM(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let T=Math.round(n*l/2600*a.density/50);for(let b=0;b<T;b++){let R=zn(b+m*523)*n,N=o+zn(b+m*922+48)*l;t.fillStyle=AM(xc(p[m],[193,206,179],.24),.16);let z=1+zn(b+683)*3;t.fillRect(R,N,z,1+zn(b+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var kf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],$a={...Object.fromEntries(kf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},W0="quiet-sea-gold-ink-v1";function wM(){try{let e=JSON.parse(localStorage.getItem(W0)||"null");if(!e||typeof e!="object")return{...$a};let t=Object.fromEntries(kf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:$a[n];return t}catch{return{...$a}}}var $e=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},CM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),RM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),Gf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...$a},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=$e(a+23)*t,o=$e(a+492)*n,l=.3+$e(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+$e(a+172)))}for(let a=0;a<t*n/230;a++){let r=$e(a+715)*t,o=$e(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+$e(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+$e(a+192)*5,o+($e(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=RM(CM(a.baseColor),[5,22,52],h*.53),f=RM(CM(a.lineColor),[204,170,96],h*.2),p=(E=1)=>`rgba(${f.join(",")},${E})`,g=E=>l+Math.min(31,c*.048)*a.height*(Math.sin(E/Math.max(400,n)*9+o*.14)+.38*Math.sin(E/Math.max(400,n)*19-.7))+Math.sin(E*.075)*.65,S=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(E,w)=>{for(let D of S){let T=(E-D.x)/D.rx,b=(w-D.y)/D.ry,R=T*T+b*b,N=(2.65+.13*Math.sin(o*.2+D.seed))*Math.exp(-R*.65),z=Math.cos(N),H=Math.sin(N);E=D.x+(T*z-b*H)*D.rx,w=D.y+(T*H+b*z)*D.ry}return[E,w]},u=(E,w)=>{if(E.length<2)return;let D=E.map((T,b)=>{let R=E[Math.max(0,b-1)],N=E[Math.min(E.length-1,b+1)],z=N[0]-R[0],H=N[1]-R[1],Y=Math.hypot(z,H)||1;return[-H/Y,z/Y]});t.fillStyle=p(w),t.beginPath();for(let T=0;T<E.length;T++){let[b,R,N]=E[T],[z,H]=D[T];T===0?t.moveTo(b+z*N,R+H*N):t.lineTo(b+z*N,R+H*N)}for(let T=E.length-1;T>=0;T--){let[b,R,N]=E[T],[z,H]=D[T];t.lineTo(b-z*N,R-H*N)}t.closePath(),t.fill()},y=(E,w)=>{let D=(E-n*.5)/Math.max(500,n)*8/a.length,T=Math.min(.145,.105*a.height*(1+s.wind*.2)),b=c*T*(.35+.65*w),R=w*3.2+.3*Math.sin(w*4);return g(E)+w*(i-g(E))+b*(Math.sin(D+o*.28+R)+.32*Math.sin(D*1.65-o*.17-w*2)+.09*Math.sin(D*5.7+w*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,g(0));for(let E=0;E<=n+8;E+=5)t.lineTo(E,g(E));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let M=Math.round(a.density);for(let E=-2;E<M+3;E++){let w=(E+.8*$e(E+75))/M,D=$e(E+153)*6.283,T=(.4+$e(E+941)*.33)*(1-s.cloud*.12),b=(.45+a.width*2.15)*(.6+.4*Math.max(0,w))*(.6+$e(E+623)),R=H=>y(H,w)+Math.sin(H*.1+D)*.65+Math.sin(H*.43+E)*.32,N=[],z=()=>{if(N.length<2){N=[];return}u(N,T*(.5+.5*$e(N[0][0]+E*331))),N=[]};for(let H=-8;H<=n+8;H+=3){let Y=Math.floor((H+8)/Math.max(13,n/49));if($e(E*137+Y)>.82){z();continue}let Q=.05+1.35*Math.pow(.5+.5*Math.sin(H*.023+D),2.1)+.32*$e(Math.floor(H/3)+E*739),[ot,W]=m(H,R(H));N.push([ot,W,Math.max(.08,b*Q*.5)])}z()}let v=Math.round(a.spectrum*n*c/10500);for(let E=0;E<v;E++){let w=(.02+.96*$e(E+1923))*n,D=.025+.95*$e(E+836),[T,b]=m(w,y(w,D)),R=(2.2+$e(E+418)*4.2)*(.65+.35*D),N=.78+.15*Math.sin(o*.65+E*3.7);t.fillStyle=p(N),t.beginPath(),t.moveTo(T,b-R*1.5),t.quadraticCurveTo(T+R*.2,b-R*.18,T+R*.75,b),t.quadraticCurveTo(T+R*.17,b+R*.2,T,b+R*1.5),t.quadraticCurveTo(T-R*.2,b+R*.2,T-R*.75,b),t.quadraticCurveTo(T-R*.18,b-R*.2,T,b-R*1.5),t.fill(),E%4===0&&(t.fillStyle=p(.45),t.fillRect(T+R*1.6,b+R,1,1))}let _=[];for(let E=0;E<=n+3;E+=3){if($e(Math.floor(E/19)+319)>.9){u(_,.8),_=[];continue}let w=.25+1.1*Math.pow(.5+.5*Math.sin(E*.028+.8),1.6);_.push([E,g(E)+.7,(.6+a.width*1.4)*w])}u(_,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var sR=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],aR=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],q0=sR.map((e,t)=>({title:e,works:aR.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var Y0=Math.PI*2,Yt=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ke=(e,t,n)=>e.map((i,s)=>i+(t[s]-i)*n),Ge=(e,t=1)=>`rgba(${e.map(n=>Math.round(Math.max(0,Math.min(255,n)))).join(",")},${t})`,Z0=(e,t,n)=>{let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)},Ro=new Map;function DM(e,t,n,i,s){let a=Yt(s+2701)*Y0,r=.45+Yt(s+2801)*.8,o=4+s%3;e.beginPath();for(let l=0;l<o;l++){let c=a+l*Y0/o,h=i*(.55+Yt(s*7+l+2901)*.45),d=t+Math.cos(c)*h,f=n+Math.sin(c)*h*r;l?e.lineTo(d,f):e.moveTo(d,f)}e.closePath()}function K0(e,t,n,i,s,a){let r=Ke(i,[225,220,199],.4),o=Ke(i,[0,0,0],.65);for(let l=0;l<t*n/s;l++){let c=.5+Yt(l+40)*1.8;e.fillStyle=Ge(l%3?r:o,a*(.35+Yt(l+14))),e.fillRect(Yt(l+12)*t,Yt(l+18)*n,c,c*(.5+Yt(l+20)*.5))}}function rR(e,t,n,i,s){for(let a=0;a<4;a++){let r=t*(a*.32-.3);e.fillStyle=Ge(Ke(s,i,.35),.09),e.beginPath(),e.moveTo(r,0),e.lineTo(r+t*.035,0),e.lineTo(r+t*.5,n),e.lineTo(r+t*.22,n),e.closePath(),e.fill()}}function oR(e,t,n,i,s){let a=Ke(s,i,.34),r=Ke(s,i,.68),o=Math.max(t,n);e.save(),e.translate((t-o)/2,(n-o)/2),e.scale(o/1e3,o/1e3);let l=[[[-60,1e3],[170,650],[420,940],[545,710]],[[545,710],[670,475],[800,720],[1010,460]],[[290,840],[70,580],[380,535],[430,650]],[[545,710],[305,570],[360,360],[630,410]],[[720,640],[980,610],[960,285],[735,330]],[[630,410],[650,210],[375,130],[335,280]]],c=(p,g)=>{let S=1-g;return[S*S*S*p[0][0]+3*S*S*g*p[1][0]+3*S*g*g*p[2][0]+g*g*g*p[3][0],S*S*S*p[0][1]+3*S*S*g*p[1][1]+3*S*g*g*p[2][1]+g*g*g*p[3][1]]};function h(p,g){e.save(),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.strokeStyle=Ge(a),e.lineWidth=g,e.lineCap="round",e.stroke(p),e.shadowColor="transparent",e.strokeStyle=Ge(r,.5),e.lineWidth=.7,e.stroke(p),e.restore()}function d(p,g,S,m,u,y,M){let v=D=>[S*D,Math.sin(D*Math.PI)*S*y],_=D=>Math.pow(Math.sin(D*Math.PI),.75)*m*(.76+.24*Math.sin(D*Math.PI*13+M)),E=new Path2D;for(let D=0;D<2;D++)for(let T=0;T<=48;T++){let b=D?1-T/48:T/48,[R,N]=v(b),z=_(b)*(D?-1:1);!D&&!T?E.moveTo(R,N+z):E.lineTo(R,N+z)}E.closePath();for(let D of[.18,.3,.44,.59,.73,.84])for(let T of[-1,1]){let b=v(D-.035),R=v(D+.07),N=T*_(D+.07)*.7;E.moveTo(b[0],b[1]+T*2),E.bezierCurveTo(b[0]+S*.055,b[1]+N*.16,R[0]+S*.035,R[1]+N*.65,R[0],R[1]+N),E.bezierCurveTo(R[0]-S*.07,R[1]+N*.55,b[0]-S*.035,b[1]+N*.2,b[0],b[1]+T*2),E.closePath()}e.save(),e.translate(p,g),e.rotate(u),e.shadowColor=Ge(Ke(s,[0,0,0],.8),.8),e.shadowBlur=3.5,e.shadowOffsetY=2,e.fillStyle=Ge(a),e.fill(E,"evenodd"),e.shadowColor="transparent",e.strokeStyle=Ge(r,.46),e.lineWidth=.65,e.stroke(E);let w=new Path2D;w.moveTo(0,0);for(let D=1;D<=32;D++){let T=v(D/32);w.lineTo(...T)}e.strokeStyle=Ge(r,.45),e.lineWidth=.65,e.stroke(w),e.restore()}function f(p,g,S,m,u){let y=p-Math.cos(m)*S,M=g-Math.sin(m)*S,v=new Path2D;for(let _=0;_<=96;_++){let E=_/96,w=m+E*Y0*1.35,D=S*Math.pow(1-E,1.15),T=y+Math.cos(w)*D,b=M+Math.sin(w)*D;_?v.lineTo(T,b):v.moveTo(T,b)}h(v,u)}l.forEach((p,g)=>{let S=new Path2D;S.moveTo(...p[0]),S.bezierCurveTo(...p[1],...p[2],...p[3]),h(S,8-g*.6),[.16,.35,.57,.79].forEach((M,v)=>{let _=M+(Yt(g*19+v+85)-.5)*.06,E=c(p,_),w=c(p,_+.01),D=Math.atan2(w[1]-E[1],w[0]-E[0]);for(let T of[-1,1]){if(g>3&&v===0&&T===1)continue;let b=g*71+v*13+T+200;d(E[0],E[1],100+Yt(b)*86,22+Yt(b+15)*27,D+T*(.65+Yt(b+25)*.5),T*(.12+Yt(b+35)*.19),b)}});let u=p[3],y=Math.atan2(u[1]-p[2][1],u[0]-p[2][0]);f(u[0],u[1],47+Yt(g+800)*31,y-Math.PI/2,4.6-g*.3)}),[[258,786,63,.3],[470,582,72,2.2],[813,506,67,-.5],[493,326,56,2.7]].forEach(([p,g,S,m])=>{f(p,g,S,m,3.6),f(p+7,g-5,S*.77,m+.08,1.1)}),e.restore(),e.save(),e.globalCompositeOperation="destination-in",e.fillStyle="rgba(0,0,0,.23)",e.fillRect(0,0,t,n),e.restore(),K0(e,t,n,s,280,.035)}function lR(e,t,n,i,s){K0(e,t,n,s,70,.23);let a=[Ke(i,[228,239,235],.7),Ke(i,[210,188,229],.65),Ke(i,[239,214,159],.65)];for(let r=0;r<t*n/650;r++){let o=Yt(r+100)*t,l=Yt(r+200)*n,c=.9+Yt(r+300)*2.9;e.fillStyle=Ge(a[r%3],.12+Yt(r+400)*.28),DM(e,o,l,c,r),e.fill(),r%4===0&&(e.strokeStyle=Ge(a[(r+1)%3],.25),e.lineWidth=.6,e.stroke())}for(let r=0;r<25;r++){let o=Yt(r+510)*t,l=Yt(r+610)*n,c=8+Yt(r+710)*32,h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,Ge(a[r%3],.035)),h.addColorStop(1,Ge(a[r%3],0)),e.fillStyle=h,e.fillRect(o-c,l-c,c*2,c*2)}}function cR(e,t,n,i,s){let r=[Ke(s,i,.08),Ke(s,i,.2),Ke(s,i,.34),Ke(s,[0,2,7],.25)];for(let o=0;o<n;o+=8)for(let l=0;l<t;l+=8){let c=l/8,h=o/8,d=Yt(c*73+h*193+811);if(d<.34)continue;let f=Yt(Math.floor(c/6)*97+Math.floor(h/6)*251);e.fillStyle=Ge(r[Math.floor((d*.7+f*.3)*4)%4],.18+d*.38),e.fillRect(l,o,8,8)}for(let o=0;o<t*n/1300;o++){let l=Math.floor(Yt(o+912)*t/8)*8,c=Math.floor(Yt(o+1012)*n/8)*8;e.fillStyle=Ge(Ke(i,[202,222,207],.3),.1+Yt(o+111)*.14),e.fillRect(l,c,8,8)}}function uR(e,t){let n=[...e,...t].map(o=>Math.round(o/8)).join(":");if(Ro.has(n))return Ro.get(n);let i=document.createElement("canvas");i.width=96,i.height=96;let s=i.getContext("2d"),a=s.createImageData(96,96),r=[Ke(t,e,.5),Ke(e,[177,220,229],.46),Ke(e,[247,243,215],.78)];for(let o=0;o<96;o++)for(let l=0;l<96;l++){let c=(l-47.5)/45,h=(o-47.5)/45,d=c*c+h*h;if(d>=1)continue;let f=Math.sqrt(1-d),p=-.45*c-.55*h+.7*f,g=p>.91?2:p>.64?1:0,S=Math.sqrt(d),m=(S>.91?.66:S>.72?.25:.055)+(g===2?.46:0),u=1-Z0(.97,1,S),y=(o*96+l)*4;for(let M=0;M<3;M++)a.data[y+M]=r[g][M];a.data[y+3]=Math.min(1,m)*u*255}return s.putImageData(a,0,0),Ro.set(n,i),Ro.size>4&&Ro.delete(Ro.keys().next().value),i}function UM(e,{w:t,h:n,ratio:i,color:s,deep:a}){let r=document.createElement("canvas");r.width=Math.ceil(t*i),r.height=Math.ceil(n*i);let o=r.getContext("2d");o.scale(i,i),e===0&&rR(o,t,n,s,a),e===1&&oR(o,t,n,s,a),e===2&&lR(o,t,n,s,a),e===3&&K0(o,t,n,a,190,.05),e===4&&cR(o,t,n,s,a),o.globalCompositeOperation="destination-in";let l=o.createLinearGradient(0,0,0,n*.33);return l.addColorStop(0,"#0000"),l.addColorStop(.25,"#0000"),l.addColorStop(1,"#000"),o.fillStyle=l,o.fillRect(0,0,t,n),o.globalCompositeOperation="source-over",r}function LM(e,t,{w:n,h:i,color:s,deep:a,time:r,alpha:o}){if(o<=.001)return;e.save(),e.globalAlpha=o;let l=c=>Z0(i*.13,i*.33,c)*(1-Z0(i*.95,i*1.06,c));if(t===0){let c=uR(s,a),h=Math.max(12,Math.round(n/62));for(let d=0;d<h;d++){let f=i*.94,p=15+Yt(d+21)*18,g=Yt(d+41)*n+Math.sin(r*.5+d)*8+Math.sin(r*.17+d*2)*5,S=i*.1+((Yt(d+61)*f-r*p)%f+f)%f,m=8+Yt(d+81)*24;e.globalAlpha=o*l(S)*(.55+Yt(d+101)*.4),e.drawImage(c,g-m,S-m,m*2,m*2)}}if(t===3){let c=Ke(s,[235,204,143],.88),h=Math.max(14,Math.round(n/36));for(let d=0;d<h;d++){let f=i*.94,p=11+Yt(d+31)*12,g=Yt(d+71)*n,S=E=>g+Math.sin(E*.35+d)*9+Math.sin(E*.11+d*2)*5,m=S(r),u=i*.1+((Yt(d+91)*f-r*p)%f+f)%f,y=2.7+Yt(d+131)*3.4,M=60+Yt(d+151)*100,v=(.45+Yt(d+171)*.4)*l(u),_=e.createLinearGradient(m,u,m,u+M);_.addColorStop(0,Ge(c,v*.7)),_.addColorStop(.45,Ge(c,v*.28)),_.addColorStop(1,Ge(c,0)),e.strokeStyle=_,e.lineWidth=.65+Yt(d+191)*.55,e.lineCap="round",e.beginPath(),e.moveTo(m,u);for(let E=1;E<=22;E++){let w=E/22,D=S(r-w*M/p)+Math.sin(w*9+d)*2*w;e.lineTo(D,u+w*M)}e.stroke(),e.fillStyle=Ge(c,v),e.beginPath(),e.moveTo(m,u-y*1.8),e.lineTo(m+y*.27,u-y*.3),e.lineTo(m+y,u),e.lineTo(m+y*.27,u+y*.3),e.lineTo(m,u+y*1.8),e.lineTo(m-y*.27,u+y*.3),e.lineTo(m-y,u),e.lineTo(m-y*.27,u-y*.3),e.closePath(),e.fill()}}if(t===2)for(let c=0;c<45;c++){let h=Yt(c+1131)*n,d=Yt(c+1251)*i,f=1.8+Yt(c+1381)*3.3,p=5.5+Yt(c+7001)*5,g=r+Yt(c+7101)*23,S=Math.floor(g/p),m=0;for(let u=S-1;u<=S+1;u++){let y=c*97+u*173,M=(u+.22+Yt(y+7201)*.56)*p,v=1.6+Yt(y+7301)*1.8,_=.4+Yt(y+7401)*.6;m+=Math.exp(-Math.pow((g-M)/v,2)*2)*_}e.fillStyle=Ge(Ke(s,c%2?[240,217,174]:[204,226,243],.77),Math.min(1,m)*.62*l(d)),DM(e,h,d,f,c+5e3),e.fill()}if(t===4){let h=Math.max(16,Math.round(n/42)),d=Ke(s,[239,225,174],.72);for(let f=0;f<h;f++){let p=Math.round(Yt(f+1511)*n/4)*4,g=Math.round(Yt(f+1611)*i/4)*4,S=(.35+.45*Math.pow(.5+.5*Math.sin(r*.6+f*2.1),3))*l(g);e.fillStyle=Ge(d,S*.55),e.fillRect(p-8,g,20,4),e.fillRect(p,g-8,4,20),e.fillStyle=Ge(d,S),e.fillRect(p,g,4,4),e.fillStyle=Ge(d,S*.14),e.fillRect(p-12,g,4,4),e.fillRect(p+12,g,4,4),e.fillRect(p,g-12,4,4),e.fillRect(p,g+12,4,4)}}e.restore()}var NM=["cel","paper","mineral","gold","pixel"],hR=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function IM(e){let t=document.createElement("canvas");t.className="is-current",t.setAttribute("aria-hidden","true"),e.append(t);let n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas");i.width=48,i.height=12;let s=i.getContext("2d",{willReadFrequently:!0}),a=matchMedia("(prefers-reduced-motion: reduce)"),r=new Map,o=null,l=-1/0,c=-1/0,h=!0,d=0,f=0,p=-1/0,g=new ResizeObserver(()=>{h=!0,r.clear()});g.observe(e);function S(m,u){let y=e.getBoundingClientRect(),M=y.width,v=y.height;if(!M||!v||!o)return;let _=Math.min(devicePixelRatio||1,1.25,1440/M),E=Math.ceil(M*_),w=Math.ceil(v*_);(t.width!==E||t.height!==w)&&(t.width=E,t.height=w,r.clear()),n.setTransform(_,0,0,_,0,0);let D=H=>"rgb("+H.map(Math.round).join(",")+")",T=o.map(H=>Math.max(4,H*.23)),b=[[0,o],[.1624,o.map((H,Y)=>H*.55+T[Y]*.45)],[.406,o.map((H,Y)=>H*.12+T[Y]*.88)],[.58,T]];function R(H){for(let Y=1;Y<b.length;Y++)if(H<=b[Y][0]){let[Q,ot]=b[Y-1],[W,_t]=b[Y],St=(H-Q)/(W-Q);return ot.map((mt,Gt)=>mt+(_t[Gt]-mt)*St)}return T}if(d===4&&m-p>=850)for(let H=0;H<v;H+=8)n.fillStyle=D(R(H/v)),n.fillRect(0,H,M,8);else{let H=n.createLinearGradient(0,0,0,v);for(let[Y,Q]of b)H.addColorStop(Y,D(Q));H.addColorStop(1,D(T)),n.fillStyle=H,n.fillRect(0,0,M,v)}let N=hR((m-p)/850);function z(H,Y){if(Y<.001)return;let Q=[H,E,w,...o.map(ot=>Math.round(ot/8))].join(":");r.has(Q)||(r.set(Q,UM(H,{w:M,h:v,ratio:_,color:o,deep:T})),r.size>4&&r.delete(r.keys().next().value)),n.globalAlpha=Y,n.drawImage(r.get(Q),0,0,M,v),n.globalAlpha=1,LM(n,H,{w:M,h:v,color:o,deep:T,time:u,alpha:Y})}N<1&&z(f,1-N),z(d,N),e.dataset.surfaceColor=D(o),e.dataset.deepColor=D(T),e.dataset.material=NM[d],h=!1,c=m}return{setTheme(m){e.dataset.theme=NM[m],m!==d&&(f=d,d=m,p=performance.now(),h=!0)},syncSurface(m,u,{elapsed:y=u/1e3,paused:M=!1}={}){if(!m.width||!m.height)return;let v=u-p<850,_=(d!==1||v&&f!==1)&&!M&&!a.matches&&e.closest("#voyage").classList.contains("is-dived"),E=u-l>=180;if(!(!h&&!E&&!v&&!_)&&!(!h&&!E&&u-c<40)){if(E||!o){l=u,s.drawImage(m,0,m.height*.72,m.width,m.height*.26,0,0,i.width,i.height);let w=s.getImageData(0,0,i.width,i.height).data,D=new Map;for(let R=0;R<w.length;R+=4){let N=(w[R]>>4)*256+(w[R+1]>>4)*16+(w[R+2]>>4),z=D.get(N);z||(z=[0,0,0,0],D.set(N,z)),z[0]+=w[R],z[1]+=w[R+1],z[2]+=w[R+2],z[3]++}let T=[...D.values()].reduce((R,N)=>N[3]>R[3]?N:R),b=T.slice(0,3).map(R=>R/T[3]);o=o?o.map((R,N)=>R+(b[N]-R)*.35):b}S(u,a.matches?0:y)}},dispose(){g.disconnect(),r.clear(),t.remove()}}}function OM(e){let t=e.querySelector(".dive-slider-handle"),n=document.createElement("span");n.className="slider-light-field",n.setAttribute("aria-hidden","true"),e.append(n);let i=new Set,s=-1,a=0,r=0,o=f=>(f+.5)/5*100,l=document.createElement("span");l.className="slider-stops",l.setAttribute("aria-hidden","true");let c=Array.from({length:5},(f,p)=>{let g=document.createElement("i");return g.className="slider-stop",g.style.left=o(p)+"%",g.dataset.stop=String(p),l.append(g),g});e.insertBefore(l,t);function h(){clearTimeout(r);for(let f of i)f.cancel();i.clear(),n.replaceChildren()}function d(f,p,g,S=!1,m){let u=f.animate(p,{fill:"both",...g});i.add(u);let y=()=>{i.delete(u),S&&f.remove()};return u.onfinish=()=>{y(),u.oncancel=null,u.cancel(),m?.()},u.oncancel=y,u}return{select(f,p=!0){if(f===s)return;let g=s,S=++a;if(s=f,h(),c.forEach((_,E)=>{_.classList.toggle("is-current",E===f),_.classList.remove("is-lit")}),t.style.left=o(f)+"%",e.style.setProperty("--stop",String(f)),e.dataset.lightMotion="idle",!p||g<0||matchMedia("(prefers-reduced-motion: reduce)").matches){c[f].classList.add("is-lit");return}e.dataset.lightMotion="attracting";let m=e.clientWidth,u=o(g)/100*m,y=o(f)/100*m,M=t.cloneNode(!1);M.classList.add("slider-old-light"),M.style.left=o(g)+"%",n.append(M),d(M,[{opacity:.85,transform:"translateX(-50%) scaleX(1)"},{opacity:0,transform:"translateX(-50%) scaleX(.25)"}],{duration:380,easing:"ease-in"},!0);let v=document.createElement("i");v.className="slider-attractor",v.style.left=o(f)+"%",n.append(v),d(v,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:.15,offset:.3,transform:"translate(-50%,-50%) scale(.7)"},{opacity:.55,offset:.8,transform:"translate(-50%,-50%) scale(1.2)"},{opacity:0,transform:"translate(-50%,-50%) scale(.8)"}],{duration:900},!0);for(let _=0;_<14;_++){let E=document.createElement("i");E.className="slider-light-mote",n.append(E);let w=u+Math.sin(_*2.4)*Math.min(32,m*.04),D=Math.sin(_*1.7)*5,T=y-w,b=(R,N,z)=>`translate3d(${w+T*R}px,${N}px,0) scaleX(${z})`;d(E,[{offset:0,opacity:0,transform:b(0,D,.5)},{offset:.16,opacity:.8,transform:b(.025,D*.9,1)},{offset:.52,opacity:1,transform:b(.22,D*.6,2.5)},{offset:.83,opacity:.9,transform:b(.66,D*.2,4)},{offset:1,opacity:0,transform:b(1,0,.25)}],{duration:560+_%4*45,delay:_%5*16,easing:"cubic-bezier(.3,0,.9,.55)"},!0)}r=setTimeout(()=>{S===a&&(c[f].classList.add("is-lit"),e.dataset.lightMotion="igniting")},780),d(t,[{offset:0,opacity:.03,transform:"translateX(-50%) scaleX(.15)"},{offset:.5,opacity:.08,transform:"translateX(-50%) scaleX(.25)"},{offset:.72,opacity:.7,transform:"translateX(-50%) scaleX(.8)"},{offset:1,opacity:1,transform:"translateX(-50%) scaleX(1)"}],{duration:1100,easing:"ease-out"},!1,()=>{S===a&&(e.dataset.lightMotion="idle")})},dispose(){h(),l.remove(),n.remove()}}}function PM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui";let o=Array.from({length:49},(B,X)=>{let at=-Math.PI/2+X*Math.PI/48,Et=X%4===0?274:280;return`<path d="M${(Et*Math.cos(at)).toFixed(2)} ${(300+Et*Math.sin(at)).toFixed(2)}L${(286*Math.cos(at)).toFixed(2)} ${(300+286*Math.sin(at)).toFixed(2)}"/>`}).join(""),l=Array.from({length:12},(B,X)=>`<path d="${Array.from({length:145},(Et,vt)=>{let ct=-Math.PI/2+vt*Math.PI/144,It=90+X*10+7*Math.sin(ct*20+X*.8);return`${vt?"L":"M"}${(It*Math.cos(ct)).toFixed(2)} ${(300+It*Math.sin(ct)).toFixed(2)}`}).join("")}"/>`).join(""),c=[-1,1].map(B=>`<g transform="translate(0 300) scale(1 ${B})"><path d="M293 0C287 28 299 42 282 67C275 80 271 67 280 62C294 57 288 100 265 119C255 127 256 110 267 112M251 143C244 156 255 164 240 177C228 188 223 175 234 170C245 167 224 204 205 212M184 230C171 235 179 250 159 253C145 256 150 240 159 242M130 266C117 272 122 282 103 283C90 283 96 271 105 273M76 287C62 293 54 282 42 293L10 296"/><path d="M279 62l6-9 2 11-8-2M234 170l9-4-3 10-6-6M159 242l7-7 1 10-8-3M105 273l8-5-1 9-7-4"/></g>`).join(""),h=[],d=[11,5,17,7,9,4,14],f=[5,3,6,4,7];for(let B=0,X=0;B<360;X++){let at=Math.min(360,B+d[X%d.length]),Et=B*Math.PI/180,vt=at*Math.PI/180;h.push(`<path class="dial-ring-segment" d="M${(298*Math.cos(Et)).toFixed(2)} ${(300+298*Math.sin(Et)).toFixed(2)}A298 298 0 0 1 ${(298*Math.cos(vt)).toFixed(2)} ${(300+298*Math.sin(vt)).toFixed(2)}"/>`),B=at+f[X%f.length]}let p=[.38,.51,.68,.79,1].map((B,X)=>`<span class="light-ripple" aria-hidden="true" style="--ring-ratio:${(X===4?1:B+(Math.random()-.5)*.045).toFixed(3)};--ring-width:${(.8+Math.random()*2).toFixed(2)}px;--ring-time:${(5.8+Math.random()*4).toFixed(2)}s;--ring-phase:${(-Math.random()*9).toFixed(2)}s;--ring-delay:${X*.11}s"></span>`).join("");r.innerHTML=`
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
          <g mask="url(#dial-outer-reveal)"><g class="dial-ring-rotor">${h.join("")}<g class="dial-vines">${c}<g transform="rotate(180 0 300)">${c}</g></g></g></g>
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
    </section>`,e.append(r);let g=B=>r.querySelector(B),S=g(".work-light"),m=g(".dive-view"),u=IM(a),y=g(".dive-story"),M=g(".dive-display"),v=g(".dive-dial-face"),_=g(".dive-surface"),E=g("#portfolio-sea"),w=OM(E),D=q0.map(()=>0),T=[...e.children].filter(B=>B!==r),b=new AbortController,R=b.signal,N=g(".dive-dial"),z=g(".dive-dial-toggle"),H=g(".dial-ring-rotor"),Y=g(".dial-cloak"),Q=g(".dial-rift"),ot=Q.querySelector("path"),W=0,_t=0,St=0;function mt(B){St=B;let X=N.clientWidth,Et=(ct=>{let It=Math.max(0,Math.min(1,ct));return It*It*(3-2*It)})((B-.68)/.32);function vt(ct){let It=ct,O=30/X+(.7-30/X)*B,it=(O+(1.05-O)*Et)*ct,ft=1.05*ct*Math.pow(B,.85),Tt=Math.sin(B*Math.PI)*Math.sin(B*Math.PI*2)*ct*.045,st=it*(.14+.412*Et),tt=.1+.452*Et;return`M0 ${It-ft}C${st} ${It-ft+Tt} ${it} ${It-ft*tt} ${it} ${It}C${it} ${It+ft*tt} ${st} ${It+ft-Tt} 0 ${It+ft}Z`}Y.style.clipPath=`path('${vt(X)}')`,Y.style.opacity=B>0?"1":"0",Y.style.transform=`perspective(700px) rotateY(${-9*(1-B)}deg) skewY(${Math.sin(B*Math.PI)*1.2}deg)`,z.style.width=30+(.7*X-30)*B+"px",ot.setAttribute("d",vt(300)),Q.style.opacity=String(Math.sin(B*Math.PI)*.55),N.style.setProperty("--cloak-tension",String(Math.sin(B*Math.PI))),N.dataset.revealProgress=B.toFixed(3)}function Gt(B){if(clearTimeout(W),B===N.classList.contains("is-open"))return;N.classList.toggle("is-open",B),N.classList.remove("is-arrived"),z.setAttribute("aria-expanded",String(B)),!B&&v.contains(document.activeElement)&&z.focus({preventScroll:!0}),v.inert=!B,cancelAnimationFrame(_t);let X=St,at=B?1:0,Et=performance.now(),vt=(matchMedia("(prefers-reduced-motion: reduce)").matches?120:B?1250:700)*Math.abs(at-X);function ct(It){let O=vt?Math.min(1,(It-Et)/vt):1,it=O*O*(3-2*O);mt(X+(at-X)*it),O<1?_t=requestAnimationFrame(ct):B&&N.classList.add("is-arrived")}_t=requestAnimationFrame(ct)}mt(0),window.addEventListener("resize",()=>mt(St),{signal:R});function Vt(){clearTimeout(W),W=setTimeout(()=>{if(Nt){Vt();return}Gt(!1)},1e3)}N.addEventListener("pointerenter",B=>{B.pointerType!=="touch"&&Gt(!0)},{signal:R}),N.addEventListener("pointerleave",B=>{B.pointerType!=="touch"&&Vt()},{signal:R}),z.addEventListener("click",()=>Gt(!0),{signal:R}),z.addEventListener("keydown",B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),Gt(!0))},{signal:R}),N.addEventListener("focusin",()=>clearTimeout(W),{signal:R}),N.addEventListener("focusout",B=>{N.contains(B.relatedTarget)||Vt()},{signal:R}),e.addEventListener("pointerdown",B=>{N.contains(B.target)||Gt(!1)},{signal:R});let jt=0,Zt=0,et=!1,lt=null,bt=0,Bt=0,zt=0,Jt=0,Te=()=>q0[jt],I=()=>Te().works[Zt];function de(B,X=!0){Zt=B,D[jt]=B,X&&n(I().time),G()}function kt(B,X){jt!==B&&(jt=B,Zt=D[jt],n(I().time),G()),X&&t(B)}let Ft=-1,Ut=0,pe=0,Lt=.57,Wt=(B,X)=>(B%X+X)%X,xe=(B,X)=>Wt(B+X/2,X)-X/2,Re=matchMedia("(prefers-reduced-motion: reduce)");function U(){let B=v.children.length;H.setAttribute("transform",`rotate(${-Ut*Lt*180/Math.PI} 0 300)`);let X=Math.min(1.46,B*Lt/2);[...v.children].forEach((at,Et)=>{let vt=xe(Et-Ut,B)*Lt,ct=Math.max(0,Math.min(1,(X-Math.abs(vt))/.24));at.style.left=86*Math.cos(vt)+"%",at.style.top=50+43*Math.sin(vt)+"%",at.style.setProperty("--tick-visibility",String(ct)),at.style.visibility=ct<=.001?"hidden":"visible",at.tabIndex=ct<=.001?-1:0})}function A(){let B=Te().works,X=B.length;cancelAnimationFrame(pe),Ft!==jt&&(Ft=jt,Ut=Zt,v.replaceChildren(...B.map((O,it)=>{let ft=document.createElement("button");ft.type="button";let Tt=document.createElement("span");Tt.className="dial-time-ink",[...O.label].forEach((tt,Dt)=>{let Ht=document.createElement("span");Ht.className="time-glyph",Ht.textContent=tt,Ht.style.setProperty("--glyph",Dt),Tt.append(Ht)});let st=document.createElement("span");st.className="dial-time-motes",st.setAttribute("aria-hidden","true");for(let tt=0;tt<15;tt++){let Dt=document.createElement("i"),Ht=tt*2.4;Dt.style.setProperty("--tx",(tt%5-2)*8+"px"),Dt.style.setProperty("--dx",Math.cos(Ht)*(25+tt%4*8)+"px"),Dt.style.setProperty("--dy",Math.sin(Ht)*(20+tt%3*9)+"px"),Dt.style.setProperty("--spark",tt%5),st.append(Dt)}return ft.append(Tt,st),ft.setAttribute("aria-label",O.label+" "+O.title),ft.onclick=()=>de(it),ft}))),[...v.children].forEach((O,it)=>{O.setAttribute("aria-pressed",String(it===Zt)),O.style.setProperty("--reveal-order",Math.abs(xe(it-Zt,X)))});let at=Ut,Et=xe(Zt-at,X);if(!et||Re.matches||Math.abs(Et)<.001){Ut=at+Et,U();return}let vt=performance.now(),ct=380+Math.abs(Et)*210;function It(O){let it=Math.min(1,(O-vt)/ct),ft=it*it*(3-2*it);Ut=at+Et*ft,U(),it<1&&(pe=requestAnimationFrame(It))}pe=requestAnimationFrame(It)}function G(){let B=I();u.setTheme(jt,B.time);let X=document.createElement("h1");X.textContent=B.title;let at=document.createElement("p");at.className="dive-kicker",at.textContent=Te().title+" \xB7 "+B.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let Et=document.createElement("p");Et.textContent=B.summary;let vt=document.createElement("div");if(vt.className="dive-cover",B.cover){let ct=document.createElement("img");ct.src=B.cover,ct.alt=B.title,vt.append(ct)}else vt.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";y.replaceChildren(at,X,Et),M.replaceChildren(vt),M.scrollTop=0;for(let ct of B.sections){let It=document.createElement("section"),O=document.createElement("h2"),it=document.createElement("p");O.textContent=ct.title,it.textContent=ct.text,It.append(O,it),y.append(It)}y.scrollTop=0,A(),E.setAttribute("aria-valuenow",String(jt+1)),E.setAttribute("aria-valuetext",Te().title),w.select(jt,et)}function nt(B){if(B!==et){et=B,Bt=0,Jt=performance.now()+1550,Gt(!1),e.classList.toggle("is-dived",B),m.inert=!B;for(let X of T)X.inert=B;S.inert=B,B?(y.scrollTop=0,_.focus({preventScroll:!0})):(n(I().time),S.hidden=!1,S.focus({preventScroll:!0}))}}function ht(){lt&&de(lt.index),nt(!0)}S.onclick=ht,_.onclick=()=>nt(!1);let j=null;function Pt(B){let X=E.getBoundingClientRect(),at=Math.max(0,Math.min(4,Math.floor((B.clientX-X.left)/X.width*5)));at!==jt&&kt(at,!0)}E.addEventListener("pointerdown",B=>{B.button===0&&(j=B.pointerId,E.setPointerCapture(j),E.focus({preventScroll:!0}),Pt(B))},{signal:R}),E.addEventListener("pointermove",B=>{B.pointerId===j&&Pt(B)},{signal:R}),E.addEventListener("lostpointercapture",()=>{j=null},{signal:R}),E.addEventListener("keydown",B=>{let X={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};B.key in X&&(B.preventDefault(),kt(Math.max(0,Math.min(4,jt+X[B.key])),!0))},{signal:R});function xt(B){let X=v.getBoundingClientRect();return Math.atan2(B.clientY-X.top-X.height/2,Math.max(1,B.clientX-X.left))}let Nt=null;return v.addEventListener("pointerdown",B=>{B.button!==0||B.target.closest("button")||(Nt={pointer:B.pointerId,angle:xt(B),work:Zt},v.setPointerCapture(B.pointerId))},{signal:R}),v.addEventListener("pointermove",B=>{if(Nt?.pointer!==B.pointerId)return;let X=Math.round((Nt.angle-xt(B))/Lt),at=Wt(Nt.work+X,Te().works.length);at!==Zt&&de(at)},{signal:R}),v.addEventListener("lostpointercapture",()=>{Nt=null,N.matches(":hover")||Vt()},{signal:R}),v.addEventListener("wheel",B=>{if(B.preventDefault(),B.stopPropagation(),performance.now()<Jt)return;let X=Te().works.length;de((Zt+Math.sign(B.deltaY||B.deltaX)+X)%X),Jt=performance.now()+220},{passive:!1,signal:R}),v.addEventListener("keydown",B=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(B.key))return;B.preventDefault(),B.stopPropagation();let X=Te().works.length,at=["ArrowRight","ArrowDown"].includes(B.key)?1:-1;de((Zt+at+X)%X),v.querySelector('[aria-pressed="true"]')?.focus()},{signal:R}),e.addEventListener("wheel",B=>{if(e.querySelector("dialog[open]")||B.shiftKey||Math.abs(B.deltaX)>Math.abs(B.deltaY))return;let X=Math.sign(B.deltaY);if(!X||performance.now()<Jt)return;if(et&&X<0&&(B.target.closest(".dive-display")?M:y).scrollTop>2){Bt=0;return}if(et&&X>0||!et&&X<0)return;B.preventDefault();let at=performance.now();(at-zt>320||Math.sign(Bt)!==X)&&(Bt=0),zt=at,Bt+=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?innerHeight:1),Math.abs(Bt)>125&&(et?nt(!1):ht())},{passive:!1,signal:R}),e.addEventListener("keydown",B=>{et&&(B.key==="Escape"&&(B.preventDefault(),nt(!1)),B.key.startsWith("Arrow")&&B.stopPropagation())},{signal:R}),G(),{syncSea(B){kt(B,!1)},update({time:B,sun:X,moon:at,scale:Et,horizon:vt,radius:ct,elapsed:It,paused:O}){u.syncSurface(i,performance.now(),{elapsed:It,paused:O}),bt=B;let it=at.y<vt&&B>.58?"moon":"sun",ft=it==="sun"?X:at;if(lt=Te().works.map((st,tt)=>({entry:st,index:tt})).filter(({entry:st})=>st.light===it).reduce((st,tt)=>!st||Math.abs(tt.entry.time-bt)<Math.abs(st.entry.time-bt)?tt:st,null),S.hidden=et||!lt||ft.y>vt,!S.hidden){S.style.transform=`translate3d(${ft.x*Et}px,${ft.y*Et}px,0)`,S.style.setProperty("--light-ring",ct*2*Et+16+"px"),S.style.setProperty("--halo-extent",ct*2*Et*8+"px"),S.style.setProperty("--light-size",Math.max(64,ct*2*Et+32)+"px"),S.dataset.light=it;let st=lt.entry.title+" \xB7 \u4E0B\u6F5C";S.getAttribute("aria-label")!==st&&(S.setAttribute("aria-label",st),S.title=st)}},dispose(){clearTimeout(W),cancelAnimationFrame(pe),cancelAnimationFrame(_t),w.dispose(),u.dispose(),b.abort();for(let B of T)B.inert=!1;s.before(i),s.remove(),r.remove()}}}function BM(e){let t=document.createElement("span");t.className="surface-water-field",t.setAttribute("aria-hidden","true"),e.append(t);let n=matchMedia("(prefers-reduced-motion: reduce)"),i=new Set,s=0,a=0,r=0,o=!1,l=!1,c=u=>(u+.5)*20,h=(u,y)=>u+Math.random()*(y-u);function d(){for(let u of i)u.cancel();i.clear(),t.replaceChildren()}function f(u,y,M){let v=u.animate(y,{fill:"both",...M});return i.add(v),o&&v.pause(),v.finished.catch(()=>{}).finally(()=>{i.delete(v),u.remove()})}function p(){let u=document.createElement("i"),y=h(2,6),M=h(-18,18),v=h(36,94);u.className="surface-bubble",u.style.left=c(s)+"%",u.style.width=y+"px",u.style.height=y*h(.85,1.15)+"px",t.append(u);let _=h(-7,7),E=h(-6,6);f(u,[{opacity:0,transform:`translate(${_}px,5px) scale(.45)`},{offset:.16,opacity:.72,transform:`translate(${_+E}px,-7px) scale(.8)`},{offset:.57,opacity:.5,transform:`translate(${_+M*.35-E}px,${-v*.52}px) scale(1)`},{opacity:0,transform:`translate(${_+M}px,${-v}px) scale(1.12)`}],{duration:h(1900,3400),easing:"linear"})}function g(u,y=!0){if(u===s&&e.dataset.waterPhase&&y)return;let M=s,v=++a;if(s=u,d(),e.dataset.waterTarget=String(u),r=0,!y||n.matches){e.dataset.waterPhase="bubbling";return}e.dataset.waterPhase="flowing";let _=document.createElementNS("http://www.w3.org/2000/svg","svg");_.setAttribute("viewBox","0 0 1000 140"),_.setAttribute("preserveAspectRatio","none"),_.classList.add("surface-current"),t.append(_);let E=c(M)*10,w=c(u)*10,D=[];for(let T=0;T<9;T++){let b=document.createElementNS(_.namespaceURI,"path"),R=70+h(-5,5),N=h(-12,12);b.setAttribute("d",`M${E} ${R} C${E+(w-E)*.32} ${R+N} ${E+(w-E)*.64} ${R-N} ${w} 70`),b.setAttribute("pathLength","1000"),b.setAttribute("stroke-dasharray",`${h(110,240)} 1400`),b.style.strokeWidth=h(.6,1.7)+"px",_.append(b),D.push(f(b,[{strokeDashoffset:"260",opacity:0},{offset:.12,strokeDashoffset:"110",opacity:.7},{offset:.8,strokeDashoffset:"-780",opacity:.65},{strokeDashoffset:"-1000",opacity:0}],{duration:h(1e3,1200),delay:T*32,easing:"cubic-bezier(.3,.1,.65,.9)"}))}Promise.all(D).then(()=>{_.remove(),!(l||v!==a)&&(e.dataset.waterPhase="bubbling",r=0)})}function S(u,y,M){let v=y||M||document.hidden||n.matches;if(v!==o){o=v,e.dataset.waterPaused=String(v);for(let _ of i)v?_.pause():_.play()}v||e.dataset.waterPhase!=="bubbling"||u>=r&&(p(),r=u+h(220,650))}let m=()=>{n.matches&&g(s,!1)};return n.addEventListener("change",m),g(0,!1),{select:g,update:S,dispose(){l=!0,++a,d(),t.remove(),n.removeEventListener("change",m)}}}function zM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=x=>document.querySelector(x),o=Math.PI*2,l=(x,L=0,P=1)=>Math.max(L,Math.min(P,x)),c=(x,L,P)=>x+(L-x)*P,h=(x,L,P)=>{let q=l((P-x)/(L-x));return q*q*(3-2*q)},d=x=>{let L=Math.sin(x*127.1+311.7)*43758.5453;return L-Math.floor(L)},f=x=>x.match(/\w\w/g).map(L=>parseInt(L,16)),p=(x,L,P)=>x.map((q,V)=>c(q,L[V],P)),g=(x,L=1)=>`rgba(${x.map(Math.round).join(",")},${L})`,S=(x,L,P)=>p(f(x),f(L),l(P)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],y=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],M=x=>`<svg viewBox="0 0 24 24" aria-hidden="true">${y[x]}</svg>`,v=matchMedia("(prefers-reduced-motion: reduce)").matches,_={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:v,flash:0},E=1440,w=900,D=1,T=0,b=-1,R=!1,N=[document.createElement("canvas"),document.createElement("canvas")],z=N.map(x=>x.getContext("2d")),H=document.createElement("canvas"),Y=H.getContext("2d"),Q=document.createElement("canvas"),ot=Q.getContext("2d"),W=1;function _t(){let x=innerWidth,L=innerHeight;D=Math.min(devicePixelRatio||1,1.65),W=L/w,E=x/W;for(let P of[s,...N,H,Q])P.width=Math.round(x*D),P.height=Math.round(L*D);document.documentElement.style.setProperty("--cord-length",x<700?"89px":"105px"),b=-1}let St=(x,L=!0)=>{x.setTransform(1,0,0,1,0,0),L&&x.clearRect(0,0,x.canvas.width,x.canvas.height),x.setTransform(W*D,0,0,W*D,0,0)},mt=365,Gt=x=>{let L=c(-390,w+460,_.time);return(1-h(L-240,L+240,x))*h(.37,.77,_.time)},Vt=(x,L,P,q,V)=>{let $=_.time,yt=p(f(x),f(L),h(0,.27,$));return yt=p(yt,f(P),h(.35,.66,$)),p(yt,f(q),Gt(V))},jt=19;function Zt(x){let q=(_.time<=.59?Math.PI*_.time/.59:Math.PI+Math.PI/2*(_.time-.59)/.41000000000000003)+(x?Math.PI:0),V=Math.min(E*.37,240),$=Math.sin(q);return{x:E/2-V*Math.cos(q),y:mt-9-V*$,elevation:$}}function et(x,L=!1){let P,q,V;if(L)P=f("101f38"),q=f("2b4961"),V=f("6b8190");else{let dt=h(0,.26,_.time),Mt=h(.38,.64,_.time);P=p(S("507da6","2673ad",dt),f("344c75"),Mt),q=p(S("a2bdcd","77b6dc",dt),f("a995ac"),Mt),V=p(S("f0c7a2","d3e9eb",dt),f("f0a479"),Mt)}let $=_.cloud*.5;P=p(P,f(L?"111c2a":"435569"),$),q=p(q,f(L?"293846":"82919b"),$),V=p(V,f(L?"4d5a65":"b0b9b8"),$);let yt=x.createLinearGradient(0,0,0,mt+44);if(yt.addColorStop(0,g(P)),yt.addColorStop(.61,g(q)),yt.addColorStop(1,g(V)),x.fillStyle=yt,x.fillRect(0,0,E,w),x.save(),x.beginPath(),x.rect(0,0,E,mt),x.clip(),L){x.fillStyle="#d7e7df";for(let Xt=0;Xt<75;Xt++){let Kt=d(Xt+40)*E,ne=30+d(Xt+190)*285;x.globalAlpha=(.25+.5*d(Xt+150))*(1-_.cloud)*(.8+.2*Math.sin(_.elapsed*.4+Xt)),x.beginPath(),x.arc(Kt,ne,.5+d(Xt+23)*.8,0,o),x.fill()}x.globalAlpha=1;let{x:dt,y:Mt}=Zt(!0),Ot=jt,gt=h(-Ot,4,mt-Mt)*(1-_.cloud*.94),wt=x.createRadialGradient(dt,Mt,Ot*.5,dt,Mt,118);wt.addColorStop(0,g([227,241,255],gt*.48)),wt.addColorStop(.16,g([211,232,255],gt*.33)),wt.addColorStop(.38,g([170,210,249],gt*.13)),wt.addColorStop(.7,g([154,194,243],gt*.035)),wt.addColorStop(1,g([154,194,243],0)),x.fillStyle=wt,x.fillRect(dt-118,Mt-118,236,236);let Ct=x.createRadialGradient(dt-5,Mt-6,2,dt,Mt,Ot);Ct.addColorStop(0,g([255,255,241],gt)),Ct.addColorStop(.76,g([234,244,246],gt)),Ct.addColorStop(1,g([191,214,231],gt)),x.beginPath(),x.arc(dt,Mt,Ot,0,o),x.fillStyle=Ct,x.fill()}else{let{x:dt,y:Mt,elevation:Ot}=Zt(!1),gt=Math.max(0,Ot),wt=jt,Ct=h(-wt,4,mt-Mt)*(1-_.cloud*.94),Xt=Ct*(.55+.45*gt),Kt=p(f(_.time<.33?"ffaf6b":"ff8652"),f("fff3d0"),gt),ne=(8.5+(1-gt)*3)*(17+_.cloud*7),ye=x.createRadialGradient(dt,Mt,wt*.25,dt,Mt,ne);ye.addColorStop(0,g(Kt,.62*Xt)),ye.addColorStop(.1,g(Kt,.4*Xt)),ye.addColorStop(.26,g(Kt,.16*Xt)),ye.addColorStop(.46,g(Kt,.04*Xt)),ye.addColorStop(.56,g(Kt,.065*Xt)),ye.addColorStop(.66,g(Kt,.025*Xt)),ye.addColorStop(1,g(Kt,0)),x.fillStyle=ye,x.fillRect(dt-ne,Mt-ne,ne*2,ne*2);let $t=x.createRadialGradient(dt-1,Mt-1,0,dt,Mt,wt+1);$t.addColorStop(0,g(p(Kt,f("fffefa"),.8),Ct)),$t.addColorStop(.75,g(Kt,Ct)),$t.addColorStop(1,g(Kt,0)),x.fillStyle=$t,x.fillRect(dt-wt-2,Mt-wt-2,2*wt+4,2*wt+4)}x.restore(),I(x,L)}function lt(x,L,P,q){let V=Math.floor(x),$=Math.floor(L),yt=h(0,1,x-V),dt=h(0,1,L-$),Mt=(Ot,gt)=>d((Ot%P+P)%P+gt*293+q*619);return c(c(Mt(V,$),Mt(V+1,$),yt),c(Mt(V,$+1),Mt(V+1,$+1),yt),dt)}let bt=512,Bt=152,zt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((x,L)=>{let P=new Float32Array(bt*Bt);for(let V=0;V<Bt;V++)for(let $=0;$<bt;$++){let yt=$/bt*x.period,dt=V/Bt*x.vertical,Mt=yt+(lt(yt,dt,x.period,x.seed+18)-.5)*1.4,Ot=dt+(lt(yt,dt,x.period,x.seed+39)-.5)*.9,gt=0;for(let Ct=0;Ct<6;Ct++){let Xt=2**Ct;gt+=lt(Mt*Xt,Ot*Xt,x.period*Xt,x.seed+Ct)*.5**Ct*.51}let wt=lt(yt,dt*.65,x.period,x.seed+8);P[V*bt+$]=gt*.74+wt*.26}let q=[!1,!0].map(()=>{let V=document.createElement("canvas");V.width=bt,V.height=Bt;let $=V.getContext("2d");return{canvas:V,context:$,image:$.createImageData(bt,Bt),key:-1}});return{...x,index:L,density:P,layers:q}}),Jt=0,Te=0;function I(x,L){Jt+=(_.elapsed-Te)*(5+_.wind*19),Te=_.elapsed;let P=Math.round(_.cloud*18),q=Math.round((1-Math.sin(l(_.time/.66)*Math.PI))*5),V=P/18,$=q/5,yt=P*6+q;for(let dt of zt){let Mt=dt.layers[Number(L)];if(Mt.key!==yt){Mt.key=yt;let Xt=L?[119,142,173]:p([248,250,251],[250,205,173],$*.68),Kt=L?[21,34,54]:p([144,171,194],[47,61,81],V),ne=1-dt.index/2,ye=[.49,.57,.66][dt.index]-V*[.06,.1,.19][dt.index];for(let $t=0;$t<Bt;$t++)for(let Ie=0;Ie<bt;Ie++){let ce=$t*bt+Ie,_e=$t/Bt,me=dt.density[ce],mn=dt.density[Math.max(0,$t-5)*bt+(Ie+bt-5)%bt],Ue=dt.density[Math.max(0,$t-15)*bt+(Ie+bt-14)%bt],Ae=Math.max(0,mn-ye)*2.8+Math.max(0,Ue-ye)*2.1,Fn=l(.95-Ae-_e*.28+(me-mn)*1.4-V*.17),Di=h(0,.16,_e)*(1-h(.7,1,_e)),fa=h(ye-.027,ye+.1,me)*Di*(.71+.29*V);for(let Hn=0;Hn<3;Hn++){let Oo=c(Kt[Hn],Xt[Hn],Fn);Mt.image.data[ce*4+Hn]=c(Oo,[163,182,203][Hn],ne*(L?.13:.29))}Mt.image.data[ce*4+3]=255*fa}Mt.context.putImageData(Mt.image,0,0)}let Ot=Math.max(850,E)*dt.stretch,gt=(Jt*dt.speed+Ot*.31*dt.index)%Ot,wt=dt.top*mt,Ct=dt.height*mt;x.drawImage(Mt.canvas,gt-Ot,wt,Ot+1,Ct),x.drawImage(Mt.canvas,gt,wt,Ot+1,Ct)}}function de(x){if(et(x),_.time>.37){St(ot),et(ot,!0),ot.globalCompositeOperation="destination-in";let L=c(-390,w+460,_.time),P=h(.37,.77,_.time),q=ot.createLinearGradient(0,L-240,0,L+240);q.addColorStop(0,`rgba(0,0,0,${P})`),q.addColorStop(1,"rgba(0,0,0,0)"),ot.fillStyle=q,ot.fillRect(0,0,E,w),ot.globalCompositeOperation="source-over",x.drawImage(Q,0,0,E,w)}}function kt(x){let L=Math.pow(x/19,1.72);return{i:x,z:L,y:mt+L*(w-mt+100),amp:(1.1+L*21)*(1+_.wind*1.7),length:85+L*430,phase:x*2.394+d(x+8)*2}}function Ft(x,L){let P=x/L.length*o+L.phase-_.elapsed*(.25+L.z*.24)*(1+_.wind*.6);return L.y+L.amp*(Math.sin(P)*.65+Math.sin(P*1.9+.8)*.21+Math.sin(P*.41+L.i)*.2)}function Ut(x,L,P=0,q=-60,V=E+60){x.beginPath(),x.moveTo(q,Ft(q,L)+P);for(let $=q+7;$<V+7;$+=7)x.lineTo($,Ft($,L)+P)}function pe(x,L){Ut(x,L),x.lineTo(E+70,w+60),x.lineTo(-70,w+60),x.closePath()}function Lt(x,L,P=0){let V=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][P];return Vt(Wt(p(f(V[0]),f(V[1]),x)),Wt(p(f(V[2]),f(V[3]),x)),Wt(p(f(V[4]),f(V[5]),x)),Wt(p(f(V[6]),f(V[7]),x)),L)}function Wt(x){return x.map(L=>Math.round(l(L,0,255)).toString(16).padStart(2,"0")).join("")}function xe(x,L=1){return g(Vt("edf3de","e7f4e9","d8ddd2","8daebe",x),L)}function Re(x,L){let P=x.createLinearGradient(0,mt,0,w);P.addColorStop(0,g(Lt(0,mt,L))),P.addColorStop(1,g(Lt(1,w,L))),x.fillStyle=P,x.fillRect(0,mt-2,E,w-mt+2)}function U(x){if(e){e.draw(x,E,w,_);return}let L=_.elapsed,P=_.wind;x.fillStyle=g(Vt("328acb","298bd1","427fac","233f60",mt)),x.fillRect(0,mt-2,E,w-mt+2);for(let q=1;q<=12;q++){let wt=function(Kt,ne,ye,$t,Ie){x.beginPath();for(let ce=0;ce<=32;ce++){let _e=ce/32,me=Kt+ne*_e,mn=Ot(me)+ye*Math.pow(Math.sin(_e*Math.PI),.7);ce?x.lineTo(me,mn):x.moveTo(me,mn)}for(let ce=32;ce>=0;ce--){let _e=ce/32,me=Kt+ne*_e;x.lineTo(me,Ot(me)+(ye+$t)*Math.pow(Math.sin(_e*Math.PI),.7))}x.closePath(),x.fillStyle=Ie,x.fill()},V=Math.pow(q/12,1.85),$=mt+V*(w-mt+75),yt=(1.8+V*35)*(1+P*1.15),dt=125+V*530,Mt=q*2.43-L*(.27+V*.23)*(1+P*.4),Ot=Kt=>$+yt*(Math.sin(Kt/dt*o+Mt)*.8+Math.sin(Kt/dt*o*.48+Mt*.7)*.28);x.beginPath(),x.moveTo(-80,Ot(-80));for(let Kt=-72;Kt<E+88;Kt+=8)x.lineTo(Kt,Ot(Kt));x.lineTo(E+90,w+100),x.lineTo(-90,w+100),x.closePath();let gt=p(Vt("338ed0","3195d8","497eab","294b6b",$),Vt("1971b5","1b79bd","315e91","193653",$),.24+V*.5);x.fillStyle=g(gt),x.fill();let Ct=dt*1.35,Xt=L*(3+V*7);for(let Kt=-2;Kt<E/Ct+2;Kt++){let ne=Kt*Ct+q%3*Ct*.29+Xt%Ct;wt(ne,Ct*.92,5+V*9,6+V*34,g(Vt("185b9b","155da2","294d7d","102a46",$))),q%2===0&&wt(ne+Ct*.28,Ct*.65,1,3+V*13,g(Vt("65b1dc","66b8e1","8ba6bc","50758e",$)))}if(q%2===1||q<4){let Kt=E*.64+Math.sin(q*1.73)*(.015+V*.09)*E,ne=25+V*190;x.globalAlpha=(1-_.cloud*.65)*(1-Gt($)*.55),wt(Kt-ne*.5,ne,0,1.4+V*4.5,g(Vt("fff8e1","fffcea","f5dec7","a5bac5",$))),q>7&&wt(Kt-ne*.8-45,ne*.4,8+V*5,1+V*2,g(Vt("c6e5e9","ccecf2","c6c4d1","7d9caf",$))),x.globalAlpha=1}}}function A(x,L,P,q,V,$){x.save(),x.translate(L,P),x.scale(q/40,q/40),x.beginPath(),x.moveTo(-58,15),x.bezierCurveTo(-30,17,-19,9,-7,-10),x.bezierCurveTo(7,-31,40,-30,40,-8),x.bezierCurveTo(40,9,14,14,13,-1),x.bezierCurveTo(11,-12,28,-16,28,-6),x.bezierCurveTo(23,-11,17,-5,20,0),x.bezierCurveTo(28,7,36,-3,31,-12),x.bezierCurveTo(14,-26,1,-5,-7,6),x.bezierCurveTo(-25,25,-42,23,-58,22),x.closePath(),x.fillStyle=xe(P,$===0?.8:.65),x.fill(),$===0&&(x.strokeStyle=g(Vt("3a7580","29677b","536883","294c65",P),.65),x.lineWidth=.7,x.stroke()),x.restore()}function G(x){if(t){t.draw(x,E,w,_);return}Re(x,1);for(let L=1;L<20;L++){let P=kt(L);if(x.save(),x.shadowColor=`rgba(35,77,104,${.12+P.z*.1})`,x.shadowBlur=3+P.z*5,x.shadowOffsetY=3+P.z*5,pe(x,P),x.fillStyle=g(Lt(P.z,P.y,1)),x.fill(),x.restore(),Ut(x,P),x.strokeStyle=xe(P.y,.72),x.lineWidth=1+P.z*1.5,x.stroke(),L>9)for(let q=0;q<Math.ceil(E/P.length)+1;q++){let V=q*P.length+(L*79-_.elapsed*(8+P.z*9))%P.length-P.length*.25;x.save(),x.shadowColor="#254d6740",x.shadowBlur=3,x.shadowOffsetY=3,A(x,V,Ft(V,P)+8,10+P.z*30,P.z,1),x.restore()}}}function nt(x){if(n){n.draw(x,E,w,_);return}Re(x,2);for(let L=1;L<20;L++){let P=kt(L);x.strokeStyle=g(Vt("538a99","4c859c","6b7798","7ca4b7",P.y),.57),x.lineWidth=.5+P.z*.55,Ut(x,P),x.stroke();for(let q=1;q<3;q++)Ut(x,P,q*(2+P.z*3)),x.strokeStyle=g(Vt("8ab3b6","7aa4b3","97a6b8","7099ae",P.y),.34),x.lineWidth=.4+P.z*.3,x.stroke();if(L<19){let q=kt(L+1),V=19+P.z*27;x.strokeStyle=g(Vt("6f9eaa","568b9f","8491a7","7298b3",P.y),.23),x.lineWidth=.55;for(let $=-V;$<E+V;$+=V)x.beginPath(),x.moveTo($,Ft($,P)),x.bezierCurveTo($-8-P.z*10,Ft($,P)+12,$+V*.75,Ft($+V*.5,q)-8,$+V*.5,Ft($+V*.5,q)),x.stroke()}if(L>6)for(let q=0;q<Math.ceil(E/(120+P.z*120));q++){let V=q*(120+P.z*120)+(L*35-_.elapsed*7)%120,$=Ft(V,P);x.strokeStyle=g(Vt("598d9c","437a92","707c9b","a5bbca",$),.5),x.lineWidth=.6;for(let yt=0;yt<3;yt++)x.beginPath(),x.ellipse(V,$-2-yt*.6,6+P.z*20+yt*2,3+P.z*8+yt*1.5,-.35,0,o),x.stroke()}}}function ht(x,L,P,q,V,$){let yt=[];for(let Mt=0;Mt<=88;Mt++){let Ot=Mt/88,gt=V+Ot*o*1.65,wt=q*(1-Ot*.91);yt.push([L+Math.cos(gt)*wt,P+Math.sin(gt)*wt*.55])}let dt=Mt=>{x.beginPath(),yt.forEach((Ot,gt)=>gt?x.lineTo(Ot[0],Ot[1]+Mt):x.moveTo(Ot[0],Ot[1]+Mt))};dt(3+$*4),x.strokeStyle=g(Vt("447e95","2e728e","4e6c89","173d58",P),.45),x.lineWidth=2.6+$*2,x.stroke(),dt(0),x.strokeStyle=g(Vt("d9ebe2","cde8e6","c5cdda","82abbc",P),.94),x.lineWidth=1.6+$*1.4,x.stroke(),dt(-1),x.strokeStyle=xe(P,.7),x.lineWidth=.5+$*.5,x.stroke()}function j(x){if(i){i.draw(x,E,w,_);return}Re(x,3);for(let L=1;L<20;L++){let P=kt(L);pe(x,P),x.fillStyle=g(Lt(P.z,P.y,3)),x.fill();for(let q=5;q>=0;q--)Ut(x,P,q*(2+P.z*2)),x.strokeStyle=q%2?g(Vt("4e94a9","3e809c","647f9b","24536d",P.y),.35):xe(P.y,.6),x.lineWidth=1+P.z*.8,x.stroke();if(L>5){let q=55+P.z*155;for(let V=-1;V<E/q+1;V++){let $=L*89+V*7,yt=V*q+(L*79-_.elapsed*(8+P.z*9))%q+(d($)-.5)*q*.3,dt=Ft(yt,P)+12+P.z*10;ht(x,yt,dt,(12+P.z*49)*(.65+d($+1)*.55),-.8+d($+2)*.8,P.z),L>11&&d($+3)>.3&&ht(x,yt+q*.51,dt+13,8+P.z*20,-.9,P.z*.7)}}}}function Pt(x){let L=Math.max(4,Math.min(9,Math.round(E/150))),P=Math.ceil(E/L),q=Math.floor(w*.405/L),V=Math.ceil(w/L),$=V-q,yt=Math.floor(_.elapsed*7)/7,dt=Gt(w*.7),Mt=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(wt=>p(f(wt),f("092744"),dt*.68)),Ot=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],gt=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((wt,Ct)=>p(f(wt),f(Ot[Ct]),dt));x.save(),x.imageSmoothingEnabled=!1;for(let wt=q-3;wt<V;wt++){let Ct=(wt-q)/$;for(let Xt=0;Xt<P;Xt++){let Kt=Xt*L,ne=wt*L,ye=Xt/P,$t=Math.round(1.1*Math.sin(ye*11+yt*.2)+.5*Math.sin(ye*27));if(wt<q+$t)continue;let Ie=wt*733+Xt*17,ce=d(Ie),_e=Xt*.12+Math.sin(wt*.12-yt*.45)*1.8,me=Math.sin(wt*.31+Math.sin(_e)*1.5-yt*1.1)+Math.sin(Xt*.16-wt*.13+yt*.65)*.45,mn=Math.max(0,Math.min(4,Math.floor(2+me*.9+(ce-.5)*1.7)));me>.92&&(mn=0);let Ue=.5+Math.sin(wt*.31-yt*.7)*(.022+Ct*.025)+Math.sin(wt*.77+yt*.2)*.023,Ae=.055+Ct*.16+dt*(.035+Ct*.055),Fn=Math.exp(-Math.pow((ye-Ue)/Ae,2)),Di=(Math.sin(wt*.72+Xt*.46+yt*1.4)+1)*.5,fa=Fn*(.55+.45*Di)*(1-_.cloud*.8)*(1-dt*.75),Hn=Mt[mn],Oo=Fn*(.6+.4*Di)*dt*(1-_.cloud*.55);if(ce<Math.max(fa*.8,Oo*.43)){let Wf=Math.max(0,Math.min(4,Math.floor(Ct*3.3+Di*1.4)));Hn=gt[Wf]}else dt>.01&&ce>1-dt*.035*(1-_.cloud*.6)&&me<.7&&(Hn=gt[2+Math.floor(d(Ie+91)*3)]);let Xf=.85+.045*Math.sin(ye*17-yt*.65)+.018*Math.sin(ye*39+yt*.4);Ct>.65&&Math.abs(Ct-Xf)<.012+(ye<.35?.006:0)&&ce>.22&&(Hn=gt[4]),x.fillStyle=g(Hn),x.fillRect(Kt,ne,L,L),ce>.31&&ce<.8&&(x.fillStyle=g(Mt[Math.min(4,mn+1)],.65),x.fillRect(Kt+Math.max(1,Math.floor(L*.2)),ne+1,Math.max(1,L-2),Math.max(1,L-3)))}}x.restore()}function xt(x){if(!(_.cloud>.9))for(let L=0;L<53;L++){let P=d(L+732)*E,q=d(L+957),V=mt+q*(w-mt),$=Math.pow(Math.max(0,Math.sin(_.elapsed*.8+L*3.7)),10);x.strokeStyle=xe(V,$*(1-_.cloud)*.8),x.lineWidth=.8,x.beginPath(),x.moveTo(P-2-q*4,V),x.lineTo(P+2+q*4,V),L%4===0&&(x.moveTo(P,V-2-q*2),x.lineTo(P,V+2+q*2)),x.stroke()}}let Nt=[U,G,nt,j,Pt];function B(x){if(_.transition>=1){Nt[_.style](x);return}St(z[0]),Nt[_.from](z[0]),St(z[1]),Nt[_.to](z[1]),St(Y);let L=h(0,1,_.transition),P=Math.min(E*.34,370),q=c(-P,E+P,L);for(let V=mt-15;V<w;V+=4){let $=Math.sin(V*.012+_.elapsed*.18)*23+Math.sin(V*.027)*7,yt=_.direction>0?q+$:E-q+$,dt=Y.createLinearGradient(yt-P,V,yt+P,V);_.direction>0?(dt.addColorStop(0,"#000"),dt.addColorStop(1,"#0000")):(dt.addColorStop(0,"#0000"),dt.addColorStop(1,"#000")),Y.fillStyle=dt,Y.fillRect(0,V,E,4.5)}z[1].globalCompositeOperation="destination-in",z[1].drawImage(H,0,0,E,w),z[1].globalCompositeOperation="source-over",x.drawImage(N[0],0,0,E,w),x.drawImage(N[1],0,0,E,w)}function X(x){if((_.style===0||_.style===1&&t||_.style===2&&n||_.style===3&&i||_.style===4)&&_.transition===1)return;let L=x.createLinearGradient(0,mt-8,0,mt+45);L.addColorStop(0,g(Vt("efdfc3","e4eee0","dbc2b9","87959b",mt),.63)),L.addColorStop(1,g(Vt("efdfc3","e4eee0","dbc2b9","87959b",mt),0)),x.fillStyle=L,x.fillRect(0,mt-8,E,53)}function at(x){let L=_.rain;if(L<.005)return;let P=_.elapsed;x.lineCap="round",x.lineWidth=.65,x.strokeStyle=g(Vt("e6eee7","deefed","d6deea","b9cdda",450),L*.48),x.beginPath();let q=Math.ceil(35+L*240);for(let V=0;V<q;V++){let $=.45+d(V+340),yt=((d(V+310)*E-P*(25+_.wind*80)*$)%(E+150)+E+150)%(E+150)-60,dt=(d(V+542)*w+P*(240+_.wind*220)*$)%(w+60)-40;x.moveTo(yt,dt),x.lineTo(yt-3-_.wind*7,dt+7+$*8)}x.stroke();for(let V=0;V<L*32;V++){let $=(P*.8+d(V+978))%1,yt=d(V+231)*E,dt=mt+30+d(V+246)*(w-mt-30);x.strokeStyle=xe(dt,(1-$)*L*.35),x.lineWidth=.65,x.beginPath(),x.ellipse(yt,dt,2+$*9,.6+$*2,0,0,o),x.stroke()}if(_.weather===4&&!v){let V=P%13;if(_.flash=V>10&&V<10.3?Math.sin((V-10)/.3*Math.PI)*.19:0,_.flash>0){x.fillStyle=`rgba(220,233,244,${_.flash})`,x.fillRect(0,0,E,w),x.strokeStyle=`rgba(226,238,247,${_.flash*3})`,x.lineWidth=1.2;let $=E*.76;x.beginPath(),x.moveTo($,70),x.lineTo($-13,111),x.lineTo($+3,108),x.lineTo($-21,160),x.stroke()}}else _.flash=0}function Et(){let x=Math.round(_.time*1e3);if(x===b)return;b=x;let L=_.time,P=L<.12?"\u65E5\u51FA":L<.4?"\u767D\u663C":L<.59?"\u9EC4\u660F":L<.78?"\u5165\u591C":"\u6DF1\u591C",q=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],V=q.findIndex((Xt,Kt)=>Kt<q.length-1&&L<=q[Kt+1][0]),$=Math.max(0,V),yt=q[$],dt=q[$+1],Mt=Math.round(c(yt[1],dt[1],l((L-yt[0])/(dt[0]-yt[0])))),Ot=`${String(Math.floor(Mt/60)).padStart(2,"0")}:${String(Mt%60).padStart(2,"0")}`;r("#time-name").textContent=P,r("#clock").textContent=Ot;let gt=Math.min(innerHeight*.28,230)*L;document.documentElement.style.setProperty("--cord-extra",`${gt}px`);let wt=r("#cord");wt.setAttribute("aria-valuenow",Math.round(L*100)),wt.setAttribute("aria-valuetext",`${P}\uFF0C${Ot}`);let Ct=L>.64;Ct!==R&&(document.body.classList.toggle("night",Ct),R=Ct)}let vt=0,ct=!1;function It(x){if(ct)return;let L=Math.min(.25,(x-T)/1e3||.016),P=Math.min(.08,L);T=x,!_.paused&&!document.hidden&&(_.elapsed+=P);let q=1-Math.exp(-P*4);_.time=c(_.time,_.targetTime,1-Math.exp(-P*5));let V=u[_.weather];_.cloud=c(_.cloud,V.cloud,q),_.wind=c(_.wind,V.wind,q),_.rain=c(_.rain,V.rain,q);let $=(E<700?89:105)+Math.min(innerHeight*.28,230)*_.time-3;C($),_.transition<1&&(_.transition=Math.min(1,_.transition+L/(v?.2:1.55)),_.transition===1&&(_.from=_.to)),St(a,!1),de(a),B(a),X(a),at(a),Et(),pt.update({time:_.time,sun:Zt(!1),moon:Zt(!0),scale:W,horizon:mt,radius:jt,elapsed:_.elapsed,paused:_.paused}),At.update(performance.now(),_.paused,r("#voyage").classList.contains("is-dived")),vt=requestAnimationFrame(It)}function O(x){r("#announcement").textContent=x}function it(x,L){if(x=(x+m.length)%m.length,x===_.style){ft=null;return}if(_.transition<1){ft={n:x,direction:L};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:x})),document.body.classList.toggle("cel-sea",x===0),document.body.classList.toggle("paper-sea",x===1),document.body.classList.toggle("thread-sea",x===2),document.body.classList.toggle("quill-sea",x===3),_.from=_.style,_.to=x,_.style=x,_.direction=L||((x-_.from+5)%5<=2?1:-1),_.transition=0,document.querySelectorAll("[data-style]").forEach((P,q)=>{P.classList.toggle("selected",q===x),P.setAttribute("aria-pressed",q===x)}),r("#style-description").textContent=m[x].description,r("#chapter-number").textContent=String(x+1).padStart(2,"0"),At.select(x),pt.syncSea(x),O(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[x].name}`)}let ft=null;setInterval(()=>{if(ft&&_.transition===1){let x=ft;ft=null,it(x.n,x.direction)}},100),document.querySelectorAll("[data-style]").forEach(x=>x.addEventListener("click",()=>it(Number(x.dataset.style)))),r(".previous").addEventListener("click",()=>it(_.style-1,-1)),r(".next").addEventListener("click",()=>it(_.style+1,1));let Tt=null;s.addEventListener("pointerdown",x=>{x.button===0&&(Tt={x:x.clientX,y:x.clientY},s.setPointerCapture(x.pointerId),le())}),s.addEventListener("pointerup",x=>{if(!Tt)return;let L=x.clientX-Tt.x,P=x.clientY-Tt.y;Math.abs(L)>48&&Math.abs(L)>Math.abs(P)*1.3&&it(_.style+(L<0?1:-1),L<0?1:-1),Tt=null}),s.addEventListener("pointercancel",()=>Tt=null);let st=0,tt=0;s.addEventListener("wheel",x=>{let L=Math.abs(x.deltaX)>Math.abs(x.deltaY)?x.deltaX:x.shiftKey?x.deltaY:0;L&&(x.preventDefault(),performance.now()-tt>180&&(st=0),st+=L,tt=performance.now(),Math.abs(st)>55&&(it(_.style+Math.sign(st),Math.sign(st)),st=0))},{passive:!1});let Dt=r("#weather-area"),Ht=r("#weather-options"),Me=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((x,L)=>{let P=document.createElement("button");P.className="weather-choice",P.dataset.name=x.name,P.setAttribute("aria-label",x.name),P.setAttribute("aria-pressed",L===0),P.style.setProperty("--i",L),P.style.setProperty("--x",`${Me[L][0]}px`),P.style.setProperty("--y",`${Me[L][1]}px`),P.innerHTML=M(L),P.addEventListener("click",()=>{yi(L),le(),r("#weather-toggle").focus({preventScroll:!0})}),Ht.appendChild(P)}),r(".weather-symbol").innerHTML=M(0);function le(){Dt.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Ht.inert=!0}function yi(x){_.weather=l(x,0,4),r("#weather-name").textContent=u[x].name,r(".weather-symbol").innerHTML=M(x),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[x].name}`),Ht.querySelectorAll("button").forEach((L,P)=>L.setAttribute("aria-pressed",P===x)),O(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[x].name}`)}r("#weather-toggle").addEventListener("click",()=>{let x=!Dt.classList.contains("open");Dt.classList.toggle("open",x),Ht.inert=!x,r("#weather-toggle").setAttribute("aria-expanded",x),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",x=>{Dt.contains(x.target)||le()});let De=null,Mc=r("#cord-line"),Xi=r(".curtain-sway"),hn=13,Wi=1/120,tr=23.5,ha=Math.PI/3,Ri=new Float64Array(hn),Ms=new Float64Array(hn),Do=new Float64Array(hn),Uo=new Float64Array(hn),er=0,Sc=performance.now(),nr=0,Lo,No,Io;function C(x){let L=performance.now();nr+=Math.min(.066,(L-Sc)/1e3),Sc=L,(Lo!==innerWidth||No!==innerHeight)&&(Lo=innerWidth,No=innerHeight,Io=Xi.getBoundingClientRect());let P=Math.max(1,No-Io.top-27),q=Math.min(x,P),V=q/hn,$=1.8+_.wind*7.4,yt=920/q;for(;nr>=Wi;){nr-=Wi,er+=Wi,Uo.set(Ri);let Ue=-.28+.62*Math.sin(er*2.15)+.27*Math.sin(er*3.73+.8);for(let Ae=0;Ae<hn;Ae++){let Fn=Ri[Ae],Di=Ae===hn-1,fa=Di?1.7:1,Hn=Ae===0?Fn:Ri[Ae-1],Oo=Di?Fn:Ri[Ae+1],Xf=26*(Hn+Oo-2*Fn),Wf=De?32*(De.angle+De.dx/q-Fn)*(Ae+1)/hn:0;Do[Ae]=(Xf+$*(Ue+.2*Math.sin(er*3.2-Ae*.33))+Wf)/fa-yt*Fn-(De?7:2.6)*Ms[Ae]}for(let Ae=0;Ae<hn;Ae++)Ms[Ae]+=Do[Ae]*Wi,Ri[Ae]+=Ms[Ae]*Wi}let dt=nr/Wi,Mt=[[0,0]],Ot=0,gt=0,wt=0,Ct=0;for(let Ue=0;Ue<hn;Ue++){let Ae=ha*Math.tanh(c(Uo[Ue],Ri[Ue],dt)/ha);Ot+=V*Math.sin(Ae)*.32,gt+=V*Math.cos(Ae),wt=Math.min(wt,Ot),Ct=Math.max(Ct,Ot),Mt.push([Ot,gt])}let Xt=Io.left+tr,Kt=Math.max(1,Xt-15),ne=Math.max(1,Lo-Xt-15),$t=(1+Math.max(-wt/Kt,Ct/ne)**8)**(-1/8),Ie=4*Math.tanh((q-gt)/4),ce=(q-Ie)/gt;for(let Ue of Mt)Ue[0]=tr+Ue[0]*$t,Ue[1]*=ce;let _e="M23.5 0";for(let Ue=1;Ue<hn;Ue++){let[Ae,Fn]=Mt[Ue],[Di,fa]=Mt[Ue+1];_e+=` Q${Ae.toFixed(2)} ${Fn.toFixed(2)} ${((Ae+Di)/2).toFixed(2)} ${((Fn+fa)/2).toFixed(2)}`}let[me,mn]=Mt[hn];Mc.setAttribute("d",_e+` L${me.toFixed(2)} ${mn.toFixed(2)}`),F.style.top=mn-12+"px",F.style.transform=`translateX(${me-tr}px)`}let F=r("#cord");F.addEventListener("pointerdown",x=>{x.button===0&&(De={x:x.clientX,y:x.clientY,dx:0,angle:Ri[hn-1],t:_.targetTime,moved:!1},F.setPointerCapture(x.pointerId),r(".time-area").classList.add("used"),x.preventDefault())}),F.addEventListener("pointermove",x=>{if(!De)return;De.dx=x.clientX-De.x;let L=x.clientY-De.y;(Math.abs(L)>3||Math.abs(De.dx)>3)&&(De.moved=!0),_.targetTime=l(De.t+L/Math.min(innerHeight*.28,230))}),F.addEventListener("pointerup",()=>{De&&(De.moved||(_.targetTime=_.targetTime>.92?0:Math.min(1,(Math.floor(_.targetTime*4)+1)/4)),De=null)}),F.addEventListener("lostpointercapture",()=>{De=null}),F.addEventListener("keydown",x=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(x.key)&&(x.preventDefault(),x.stopPropagation(),r(".time-area").classList.add("used"),_.targetTime=x.key==="Home"?0:x.key==="End"?1:l(_.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[x.key]))});function K(){_.paused=!_.paused,J()}function J(){let x=r("#motion-toggle");x.setAttribute("aria-label",_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),x.title=_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",x.innerHTML=_.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",K),J();let k=r("#guide");r("#guide-open").addEventListener("click",()=>k.showModal()),r(".close-guide").addEventListener("click",()=>k.close()),k.addEventListener("click",x=>{let L=k.getBoundingClientRect();(x.clientX<L.left||x.clientX>L.right||x.clientY<L.top||x.clientY>L.bottom)&&k.close()}),document.addEventListener("keydown",x=>{k.open||(x.key==="Escape"&&le(),x.target!==F&&(x.target instanceof HTMLInputElement||x.target instanceof HTMLTextAreaElement||x.target.isContentEditable||(x.key==="ArrowRight"&&(x.preventDefault(),it(_.style+1,1)),x.key==="ArrowLeft"&&(x.preventDefault(),it(_.style-1,-1)),x.code==="Space"&&x.target===document.body&&(x.preventDefault(),K()))))}),addEventListener("resize",_t),_t(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({..._,styleName:m[_.style].name,weatherName:u[_.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:E,logicalHeight:w})}})});let pt=PM(r("#voyage"),{setSea:it,setTime:x=>{_.targetTime=x}}),At=BM(r(".style-tabs"));return document.body.classList.add("cel-sea"),vt=requestAnimationFrame(It),()=>{ct=!0,cancelAnimationFrame(vt),pt.dispose(),At.dispose()}}function fR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),zf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:h=>{let d=+h.target.value;t(f=>({...f,[i]:d}))}}),ut.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&ut.default.createElement("small",null,l))),ut.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Qa})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function dR({settings:e,setSettings:t}){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),ut.default.createElement("output",null,e.threadColor.toUpperCase()))),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),ut.default.createElement("output",null,e.waterColor.toUpperCase()))),Hf.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>ut.default.createElement("div",{className:"tuner-row",key:n},ut.default.createElement("label",null,ut.default.createElement("span",null,i),ut.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(h=>({...h,[n]:c}))}}),ut.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...ja})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function pR({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),kf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let h=+c.target.value;t(d=>({...d,[i]:h}))}}),ut.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...$a})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function mR(){let[e,t]=(0,ut.useState)(null),[n,i]=(0,ut.useState)(!1),[s,a]=(0,ut.useState)(0),[r,o]=(0,ut.useState)(MM),[l,c]=(0,ut.useState)(null),[h,d]=(0,ut.useState)(bM),[f,p]=(0,ut.useState)(!1),[g,S]=(0,ut.useState)(!1),[m,u]=(0,ut.useState)(null),[y,M]=(0,ut.useState)(EM),[v,_]=(0,ut.useState)(!1),[E,w]=(0,ut.useState)(null),[D,T]=(0,ut.useState)(wM),[b,R]=(0,ut.useState)(!1);return(0,ut.useEffect)(()=>{let N;try{N=new Bf,t(N)}catch(W){console.warn("WebGL unavailable; using Canvas fallback.",W),S(!0)}let z;try{z=new Ff,c(z)}catch(W){console.warn("Paper WebGL unavailable.",W),p(!0)}let H;try{H=new Vf,u(H)}catch(W){console.warn("Thread WebGL unavailable.",W),_(!0)}let Y;try{Y=new Gf,w(Y)}catch(W){console.warn("Quilling WebGL unavailable.",W),R(!0)}let Q=zM(N,z,H,Y),ot=W=>a(W.detail);return window.addEventListener("sea-style-change",ot),()=>{Q(),N?.dispose(),z?.dispose(),H?.dispose(),Y?.dispose(),window.removeEventListener("sea-style-change",ot)}},[]),(0,ut.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(k0,JSON.stringify(r))}catch{}},[e,r]),(0,ut.useEffect)(()=>{l&&(l.settings=h);try{localStorage.setItem(G0,JSON.stringify(h))}catch{}},[l,h]),(0,ut.useEffect)(()=>{m&&(m.settings=y);try{localStorage.setItem(X0,JSON.stringify(y))}catch{}},[m,y]),(0,ut.useEffect)(()=>{E&&(E.settings=D);try{localStorage.setItem(W0,JSON.stringify(D))}catch{}},[E,D]),s<0||s>3?null:ut.default.createElement("div",{className:"ocean-tuner"},ut.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",ut.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&ut.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?b?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(pR,{settings:D,setSettings:T}):s===2?v?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(dR,{settings:y,setSettings:M}):s===1?f?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(fR,{settings:h,setSettings:d}):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),g?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),ut.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:N=>{let z=N.currentTarget.value;o(H=>({...H,outlineColor:z}))},onChange:N=>{let z=N.target.value;o(H=>({...H,outlineColor:z}))}}),ut.default.createElement("output",null,r.outlineColor.toUpperCase())),ut.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([N,z])=>ut.default.createElement("button",{key:N,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${z}`,"aria-pressed":r.outlineColor.toLowerCase()===N,title:z,style:{backgroundColor:N},onClick:()=>o(H=>({...H,outlineColor:N}))})))),Pf.map(({key:N,label:z,min:H,max:Y,step:Q,hint:ot,unit:W})=>ut.default.createElement("div",{className:"tuner-row",key:N},ut.default.createElement("label",null,ut.default.createElement("span",null,z),ut.default.createElement("input",{type:"range","aria-label":z,min:H,max:Y,step:Q,value:r[N],onChange:_t=>{let St=+_t.target.value;o(mt=>({...mt,[N]:St}))}}),ut.default.createElement("output",null,W?`${r[N].toFixed(1)} ${W}`:`${Math.round(r[N]*100)}%`)),ot&&ut.default.createElement("small",null,ot))),ut.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...vi})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var J0=document.createElement("div");J0.id="react-controls";document.querySelector("#voyage").appendChild(J0);(0,FM.createRoot)(J0).render(ut.default.createElement(mR,null));})();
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
