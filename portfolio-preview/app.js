(()=>{var wM=Object.create;var kg=Object.defineProperty;var CM=Object.getOwnPropertyDescriptor;var RM=Object.getOwnPropertyNames;var DM=Object.getPrototypeOf,UM=Object.prototype.hasOwnProperty;var ys=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var LM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of RM(t))!UM.call(e,s)&&s!==n&&kg(e,s,{get:()=>t[s],enumerable:!(i=CM(t,s))||i.enumerable});return e};var Xg=(e,t,n)=>(n=e!=null?wM(DM(e)):{},LM(t||!e||!e.__esModule?kg(n,"default",{value:e,enumerable:!0}):n,e));var n0=ys(Jt=>{"use strict";var Gf=Symbol.for("react.transitional.element"),NM=Symbol.for("react.portal"),IM=Symbol.for("react.fragment"),OM=Symbol.for("react.strict_mode"),PM=Symbol.for("react.profiler"),BM=Symbol.for("react.consumer"),zM=Symbol.for("react.context"),FM=Symbol.for("react.forward_ref"),HM=Symbol.for("react.suspense"),VM=Symbol.for("react.memo"),Jg=Symbol.for("react.lazy"),Wg=Symbol.iterator;function GM(e){return e===null||typeof e!="object"?null:(e=Wg&&e[Wg]||e["@@iterator"],typeof e=="function"?e:null)}var Qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jg=Object.assign,$g={};function tr(e,t,n){this.props=e,this.context=t,this.refs=$g,this.updater=n||Qg}tr.prototype.isReactComponent={};tr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};tr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function t0(){}t0.prototype=tr.prototype;function kf(e,t,n){this.props=e,this.context=t,this.refs=$g,this.updater=n||Qg}var Xf=kf.prototype=new t0;Xf.constructor=kf;jg(Xf,tr.prototype);Xf.isPureReactComponent=!0;var qg=Array.isArray,Ie={H:null,A:null,T:null,S:null,V:null},e0=Object.prototype.hasOwnProperty;function Wf(e,t,n,i,s,a){return n=a.ref,{$$typeof:Gf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function kM(e,t){return Wf(e.type,t,void 0,void 0,void 0,e.props)}function qf(e){return typeof e=="object"&&e!==null&&e.$$typeof===Gf}function XM(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Yg=/\/+/g;function Vf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?XM(""+e.key):t.toString(36)}function Zg(){}function WM(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Zg,Zg):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $a(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Gf:case NM:r=!0;break;case Jg:return r=e._init,$a(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Vf(e,0):i,qg(s)?(n="",r!=null&&(n=r.replace(Yg,"$&/")+"/"),$a(s,t,n,"",function(c){return c})):s!=null&&(qf(s)&&(s=kM(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Yg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(qg(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Vf(i,l),r+=$a(i,t,n,a,s);else if(l=GM(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Vf(i,l++),r+=$a(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return $a(WM(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function yc(e,t,n){if(e==null)return e;var i=[],s=0;return $a(e,i,"","",function(a){return t.call(n,a,s++)}),i}function qM(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Kg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function YM(){}Jt.Children={map:yc,forEach:function(e,t,n){yc(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return yc(e,function(){t++}),t},toArray:function(e){return yc(e,function(t){return t})||[]},only:function(e){if(!qf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Jt.Component=tr;Jt.Fragment=IM;Jt.Profiler=PM;Jt.PureComponent=kf;Jt.StrictMode=OM;Jt.Suspense=HM;Jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;Jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};Jt.cache=function(e){return function(){return e.apply(null,arguments)}};Jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=jg({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!e0.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return Wf(e.type,s,void 0,void 0,a,i)};Jt.createContext=function(e){return e={$$typeof:zM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:BM,_context:e},e};Jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)e0.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Wf(e,a,void 0,void 0,null,s)};Jt.createRef=function(){return{current:null}};Jt.forwardRef=function(e){return{$$typeof:FM,render:e}};Jt.isValidElement=qf;Jt.lazy=function(e){return{$$typeof:Jg,_payload:{_status:-1,_result:e},_init:qM}};Jt.memo=function(e,t){return{$$typeof:VM,type:e,compare:t===void 0?null:t}};Jt.startTransition=function(e){var t=Ie.T,n={};Ie.T=n;try{var i=e(),s=Ie.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(YM,Kg)}catch(a){Kg(a)}finally{Ie.T=t}};Jt.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};Jt.use=function(e){return Ie.H.use(e)};Jt.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};Jt.useCallback=function(e,t){return Ie.H.useCallback(e,t)};Jt.useContext=function(e){return Ie.H.useContext(e)};Jt.useDebugValue=function(){};Jt.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};Jt.useEffect=function(e,t,n){var i=Ie.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};Jt.useId=function(){return Ie.H.useId()};Jt.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};Jt.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};Jt.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};Jt.useMemo=function(e,t){return Ie.H.useMemo(e,t)};Jt.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};Jt.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};Jt.useRef=function(e){return Ie.H.useRef(e)};Jt.useState=function(e){return Ie.H.useState(e)};Jt.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};Jt.useTransition=function(){return Ie.H.useTransition()};Jt.version="19.1.1"});var _c=ys((tR,i0)=>{"use strict";i0.exports=n0()});var d0=ys(Oe=>{"use strict";function Jf(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<xc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function wi(e){return e.length===0?null:e[0]}function Sc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>xc(o,n))l<s&&0>xc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>xc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function xc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Oe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(s0=performance,Oe.unstable_now=function(){return s0.now()}):(Yf=Date,a0=Yf.now(),Oe.unstable_now=function(){return Yf.now()-a0});var s0,Yf,a0,Gi=[],_s=[],ZM=1,Qn=null,fn=3,Qf=!1,Uo=!1,Lo=!1,jf=!1,l0=typeof setTimeout=="function"?setTimeout:null,c0=typeof clearTimeout=="function"?clearTimeout:null,r0=typeof setImmediate<"u"?setImmediate:null;function Mc(e){for(var t=wi(_s);t!==null;){if(t.callback===null)Sc(_s);else if(t.startTime<=e)Sc(_s),t.sortIndex=t.expirationTime,Jf(Gi,t);else break;t=wi(_s)}}function $f(e){if(Lo=!1,Mc(e),!Uo)if(wi(Gi)!==null)Uo=!0,nr||(nr=!0,er());else{var t=wi(_s);t!==null&&td($f,t.startTime-e)}}var nr=!1,No=-1,u0=5,h0=-1;function f0(){return jf?!0:!(Oe.unstable_now()-h0<u0)}function Zf(){if(jf=!1,nr){var e=Oe.unstable_now();h0=e;var t=!0;try{t:{Uo=!1,Lo&&(Lo=!1,c0(No),No=-1),Qf=!0;var n=fn;try{e:{for(Mc(e),Qn=wi(Gi);Qn!==null&&!(Qn.expirationTime>e&&f0());){var i=Qn.callback;if(typeof i=="function"){Qn.callback=null,fn=Qn.priorityLevel;var s=i(Qn.expirationTime<=e);if(e=Oe.unstable_now(),typeof s=="function"){Qn.callback=s,Mc(e),t=!0;break e}Qn===wi(Gi)&&Sc(Gi),Mc(e)}else Sc(Gi);Qn=wi(Gi)}if(Qn!==null)t=!0;else{var a=wi(_s);a!==null&&td($f,a.startTime-e),t=!1}}break t}finally{Qn=null,fn=n,Qf=!1}t=void 0}}finally{t?er():nr=!1}}}var er;typeof r0=="function"?er=function(){r0(Zf)}:typeof MessageChannel<"u"?(Kf=new MessageChannel,o0=Kf.port2,Kf.port1.onmessage=Zf,er=function(){o0.postMessage(null)}):er=function(){l0(Zf,0)};var Kf,o0;function td(e,t){No=l0(function(){e(Oe.unstable_now())},t)}Oe.unstable_IdlePriority=5;Oe.unstable_ImmediatePriority=1;Oe.unstable_LowPriority=4;Oe.unstable_NormalPriority=3;Oe.unstable_Profiling=null;Oe.unstable_UserBlockingPriority=2;Oe.unstable_cancelCallback=function(e){e.callback=null};Oe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):u0=0<e?Math.floor(1e3/e):5};Oe.unstable_getCurrentPriorityLevel=function(){return fn};Oe.unstable_next=function(e){switch(fn){case 1:case 2:case 3:var t=3;break;default:t=fn}var n=fn;fn=t;try{return e()}finally{fn=n}};Oe.unstable_requestPaint=function(){jf=!0};Oe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=fn;fn=e;try{return t()}finally{fn=n}};Oe.unstable_scheduleCallback=function(e,t,n){var i=Oe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:ZM++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Jf(_s,e),wi(Gi)===null&&e===wi(_s)&&(Lo?(c0(No),No=-1):Lo=!0,td($f,n-i))):(e.sortIndex=s,Jf(Gi,e),Uo||Qf||(Uo=!0,nr||(nr=!0,er()))),e};Oe.unstable_shouldYield=f0;Oe.unstable_wrapCallback=function(e){var t=fn;return function(){var n=fn;fn=t;try{return e.apply(this,arguments)}finally{fn=n}}}});var m0=ys((nR,p0)=>{"use strict";p0.exports=d0()});var v0=ys(Sn=>{"use strict";var KM=_c();function g0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xs(){}var Mn={d:{f:xs,r:function(){throw Error(g0(522))},D:xs,C:xs,L:xs,m:xs,X:xs,S:xs,M:xs},p:0,findDOMNode:null},JM=Symbol.for("react.portal");function QM(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:JM,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Io=KM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function bc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mn;Sn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(g0(299));return QM(e,t,null,n)};Sn.flushSync=function(e){var t=Io.T,n=Mn.p;try{if(Io.T=null,Mn.p=2,e)return e()}finally{Io.T=t,Mn.p=n,Mn.d.f()}};Sn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Mn.d.C(e,t))};Sn.prefetchDNS=function(e){typeof e=="string"&&Mn.d.D(e)};Sn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Mn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Mn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Sn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=bc(t.as,t.crossOrigin);Mn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Mn.d.M(e)};Sn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin);Mn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Sn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=bc(t.as,t.crossOrigin);Mn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Mn.d.m(e)};Sn.requestFormReset=function(e){Mn.d.r(e)};Sn.unstable_batchedUpdates=function(e,t){return e(t)};Sn.useFormState=function(e,t,n){return Io.H.useFormState(e,t,n)};Sn.useFormStatus=function(){return Io.H.useHostTransitionStatus()};Sn.version="19.1.1"});var x0=ys((sR,_0)=>{"use strict";function y0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y0)}catch(e){console.error(e)}}y0(),_0.exports=v0()});var Sx=ys(Wu=>{"use strict";var $e=m0(),Gv=_c(),jM=x0();function rt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function kv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ml(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Xv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M0(e){if(Ml(e)!==e)throw Error(rt(188))}function $M(e){var t=e.alternate;if(!t){if(t=Ml(e),t===null)throw Error(rt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return M0(s),e;if(a===i)return M0(s),t;a=a.sibling}throw Error(rt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(rt(189))}}if(n.alternate!==i)throw Error(rt(190))}if(n.tag!==3)throw Error(rt(188));return n.stateNode.current===n?e:t}function Wv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Wv(e),t!==null)return t;e=e.sibling}return null}var Ue=Object.assign,tS=Symbol.for("react.element"),Ec=Symbol.for("react.transitional.element"),ko=Symbol.for("react.portal"),cr=Symbol.for("react.fragment"),qv=Symbol.for("react.strict_mode"),Ld=Symbol.for("react.profiler"),eS=Symbol.for("react.provider"),Yv=Symbol.for("react.consumer"),Yi=Symbol.for("react.context"),wp=Symbol.for("react.forward_ref"),Nd=Symbol.for("react.suspense"),Id=Symbol.for("react.suspense_list"),Cp=Symbol.for("react.memo"),bs=Symbol.for("react.lazy");Symbol.for("react.scope");var Od=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var nS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var S0=Symbol.iterator;function Oo(e){return e===null||typeof e!="object"?null:(e=S0&&e[S0]||e["@@iterator"],typeof e=="function"?e:null)}var iS=Symbol.for("react.client.reference");function Pd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===iS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case cr:return"Fragment";case Ld:return"Profiler";case qv:return"StrictMode";case Nd:return"Suspense";case Id:return"SuspenseList";case Od:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ko:return"Portal";case Yi:return(e.displayName||"Context")+".Provider";case Yv:return(e._context.displayName||"Context")+".Consumer";case wp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Cp:return t=e.displayName||null,t!==null?t:Pd(e.type)||"Memo";case bs:t=e._payload,e=e._init;try{return Pd(e(t))}catch{}}return null}var Xo=Array.isArray,Wt=Gv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge=jM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,da={pending:!1,data:null,method:null,action:null},Bd=[],ur=-1;function Ii(e){return{current:e}}function rn(e){0>ur||(e.current=Bd[ur],Bd[ur]=null,ur--)}function Be(e,t){ur++,Bd[ur]=e.current,e.current=t}var Ui=Ii(null),ol=Ii(null),Ns=Ii(null),tu=Ii(null);function eu(e,t){switch(Be(Ns,t),Be(ol,e),Be(Ui,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Cv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Cv(t),e=ux(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rn(Ui),Be(Ui,e)}function Rr(){rn(Ui),rn(ol),rn(Ns)}function zd(e){e.memoizedState!==null&&Be(tu,e);var t=Ui.current,n=ux(t,e.type);t!==n&&(Be(ol,e),Be(Ui,n))}function nu(e){ol.current===e&&(rn(Ui),rn(ol)),tu.current===e&&(rn(tu),vl._currentValue=da)}var Fd=Object.prototype.hasOwnProperty,Rp=$e.unstable_scheduleCallback,ed=$e.unstable_cancelCallback,sS=$e.unstable_shouldYield,aS=$e.unstable_requestPaint,Li=$e.unstable_now,rS=$e.unstable_getCurrentPriorityLevel,Zv=$e.unstable_ImmediatePriority,Kv=$e.unstable_UserBlockingPriority,iu=$e.unstable_NormalPriority,oS=$e.unstable_LowPriority,Jv=$e.unstable_IdlePriority,lS=$e.log,cS=$e.unstable_setDisableYieldValue,Sl=null,Vn=null;function Rs(e){if(typeof lS=="function"&&cS(e),Vn&&typeof Vn.setStrictMode=="function")try{Vn.setStrictMode(Sl,e)}catch{}}var Gn=Math.clz32?Math.clz32:fS,uS=Math.log,hS=Math.LN2;function fS(e){return e>>>=0,e===0?32:31-(uS(e)/hS|0)|0}var Tc=256,Ac=4194304;function ua(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Du(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ua(i):(r&=o,r!==0?s=ua(r):n||(n=o&~e,n!==0&&(s=ua(n))))):(o=i&~a,o!==0?s=ua(o):r!==0?s=ua(r):n||(n=i&~e,n!==0&&(s=ua(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function bl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function dS(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qv(){var e=Tc;return Tc<<=1,(Tc&4194048)===0&&(Tc=256),e}function jv(){var e=Ac;return Ac<<=1,(Ac&62914560)===0&&(Ac=4194304),e}function nd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function El(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function pS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-Gn(n),d=1<<f;o[f]=0,l[f]=-1;var h=c[f];if(h!==null)for(c[f]=null,f=0;f<h.length;f++){var p=h[f];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&$v(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function $v(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Gn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function ty(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Gn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Dp(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Up(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function ey(){var e=ge.p;return e!==0?e:(e=window.event,e===void 0?32:xx(e.type))}function mS(e,t){var n=ge.p;try{return ge.p=e,t()}finally{ge.p=n}}var Xs=Math.random().toString(36).slice(2),dn="__reactFiber$"+Xs,Un="__reactProps$"+Xs,Hr="__reactContainer$"+Xs,Hd="__reactEvents$"+Xs,gS="__reactListeners$"+Xs,vS="__reactHandles$"+Xs,b0="__reactResources$"+Xs,Tl="__reactMarker$"+Xs;function Lp(e){delete e[dn],delete e[Un],delete e[Hd],delete e[gS],delete e[vS]}function hr(e){var t=e[dn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Hr]||n[dn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Uv(e);e!==null;){if(n=e[dn])return n;e=Uv(e)}return t}e=n,n=e.parentNode}return null}function Vr(e){if(e=e[dn]||e[Hr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Wo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(rt(33))}function Mr(e){var t=e[b0];return t||(t=e[b0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function sn(e){e[Tl]=!0}var ny=new Set,iy={};function Ea(e,t){Dr(e,t),Dr(e+"Capture",t)}function Dr(e,t){for(iy[e]=t,e=0;e<t.length;e++)ny.add(t[e])}var yS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),E0={},T0={};function _S(e){return Fd.call(T0,e)?!0:Fd.call(E0,e)?!1:yS.test(e)?T0[e]=!0:(E0[e]=!0,!1)}function Vc(e,t,n){if(_S(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function wc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function ki(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var id,A0;function rr(e){if(id===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);id=t&&t[1]||"",A0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+id+e+A0}var sd=!1;function ad(e,t){if(!e||sd)return"";sd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var h=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){h=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){h=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&h&&typeof p.stack=="string")return[p.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{sd=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?rr(n):""}function xS(e){switch(e.tag){case 26:case 27:case 5:return rr(e.type);case 16:return rr("Lazy");case 13:return rr("Suspense");case 19:return rr("SuspenseList");case 0:case 15:return ad(e.type,!1);case 11:return ad(e.type.render,!1);case 1:return ad(e.type,!0);case 31:return rr("Activity");default:return""}}function w0(e){try{var t="";do t+=xS(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function $n(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sy(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function MS(e){var t=sy(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function su(e){e._valueTracker||(e._valueTracker=MS(e))}function ay(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=sy(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function au(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var SS=/[\n"\\]/g;function ni(e){return e.replace(SS,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Vd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$n(t)):e.value!==""+$n(t)&&(e.value=""+$n(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?Gd(e,r,$n(t)):n!=null?Gd(e,r,$n(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+$n(o):e.removeAttribute("name")}function ry(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+$n(n):"",t=t!=null?""+$n(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function Gd(e,t,n){t==="number"&&au(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Sr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+$n(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function oy(e,t,n){if(t!=null&&(t=""+$n(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$n(n):""}function ly(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(rt(92));if(Xo(i)){if(1<i.length)throw Error(rt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=$n(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ur(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function C0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||bS.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function cy(e,t,n){if(t!=null&&typeof t!="object")throw Error(rt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&C0(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&C0(e,a,t[a])}function Np(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ES=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),TS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gc(e){return TS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var kd=null;function Ip(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fr=null,br=null;function R0(e){var t=Vr(e);if(t&&(e=t.stateNode)){var n=e[Un]||null;t:switch(e=t.stateNode,t.type){case"input":if(Vd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ni(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Un]||null;if(!s)throw Error(rt(90));Vd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&ay(i)}break t;case"textarea":oy(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Sr(e,!!n.multiple,t,!1)}}}var rd=!1;function uy(e,t,n){if(rd)return e(t,n);rd=!0;try{var i=e(t);return i}finally{if(rd=!1,(fr!==null||br!==null)&&(Hu(),fr&&(t=fr,e=br,br=fr=null,R0(t),e)))for(t=0;t<e.length;t++)R0(e[t])}}function ll(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Un]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(rt(231,t,typeof n));return n}var ts=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xd=!1;if(ts)try{ir={},Object.defineProperty(ir,"passive",{get:function(){Xd=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{Xd=!1}var ir,Ds=null,Op=null,kc=null;function hy(){if(kc)return kc;var e,t=Op,n=t.length,i,s="value"in Ds?Ds.value:Ds.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return kc=s.slice(e,1<i?1-i:void 0)}function Xc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Cc(){return!0}function D0(){return!1}function Ln(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Cc:D0,this.isPropagationStopped=D0,this}return Ue(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cc)},persist:function(){},isPersistent:Cc}),t}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uu=Ln(Ta),Al=Ue({},Ta,{view:0,detail:0}),AS=Ln(Al),od,ld,Po,Lu=Ue({},Al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Po&&(Po&&e.type==="mousemove"?(od=e.screenX-Po.screenX,ld=e.screenY-Po.screenY):ld=od=0,Po=e),od)},movementY:function(e){return"movementY"in e?e.movementY:ld}}),U0=Ln(Lu),wS=Ue({},Lu,{dataTransfer:0}),CS=Ln(wS),RS=Ue({},Al,{relatedTarget:0}),cd=Ln(RS),DS=Ue({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),US=Ln(DS),LS=Ue({},Ta,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),NS=Ln(LS),IS=Ue({},Ta,{data:0}),L0=Ln(IS),OS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},PS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=BS[e])?!!t[e]:!1}function Pp(){return zS}var FS=Ue({},Al,{key:function(e){if(e.key){var t=OS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?PS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pp,charCode:function(e){return e.type==="keypress"?Xc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),HS=Ln(FS),VS=Ue({},Lu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),N0=Ln(VS),GS=Ue({},Al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pp}),kS=Ln(GS),XS=Ue({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),WS=Ln(XS),qS=Ue({},Lu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),YS=Ln(qS),ZS=Ue({},Ta,{newState:0,oldState:0}),KS=Ln(ZS),JS=[9,13,27,32],Bp=ts&&"CompositionEvent"in window,Yo=null;ts&&"documentMode"in document&&(Yo=document.documentMode);var QS=ts&&"TextEvent"in window&&!Yo,fy=ts&&(!Bp||Yo&&8<Yo&&11>=Yo),I0=" ",O0=!1;function dy(e,t){switch(e){case"keyup":return JS.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function py(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var dr=!1;function jS(e,t){switch(e){case"compositionend":return py(t);case"keypress":return t.which!==32?null:(O0=!0,I0);case"textInput":return e=t.data,e===I0&&O0?null:e;default:return null}}function $S(e,t){if(dr)return e==="compositionend"||!Bp&&dy(e,t)?(e=hy(),kc=Op=Ds=null,dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return fy&&t.locale!=="ko"?null:t.data;default:return null}}var tb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function P0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!tb[e.type]:t==="textarea"}function my(e,t,n,i){fr?br?br.push(i):br=[i]:fr=i,t=bu(t,"onChange"),0<t.length&&(n=new Uu("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Zo=null,cl=null;function eb(e){ox(e,0)}function Nu(e){var t=Wo(e);if(ay(t))return e}function B0(e,t){if(e==="change")return t}var gy=!1;ts&&(ts?(Dc="oninput"in document,Dc||(ud=document.createElement("div"),ud.setAttribute("oninput","return;"),Dc=typeof ud.oninput=="function"),Rc=Dc):Rc=!1,gy=Rc&&(!document.documentMode||9<document.documentMode));var Rc,Dc,ud;function z0(){Zo&&(Zo.detachEvent("onpropertychange",vy),cl=Zo=null)}function vy(e){if(e.propertyName==="value"&&Nu(cl)){var t=[];my(t,cl,e,Ip(e)),uy(eb,t)}}function nb(e,t,n){e==="focusin"?(z0(),Zo=t,cl=n,Zo.attachEvent("onpropertychange",vy)):e==="focusout"&&z0()}function ib(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nu(cl)}function sb(e,t){if(e==="click")return Nu(t)}function ab(e,t){if(e==="input"||e==="change")return Nu(t)}function rb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wn=typeof Object.is=="function"?Object.is:rb;function ul(e,t){if(Wn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Fd.call(t,s)||!Wn(e[s],t[s]))return!1}return!0}function F0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function H0(e,t){var n=F0(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=F0(n)}}function yy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function _y(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=au(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=au(e.document)}return t}function zp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var ob=ts&&"documentMode"in document&&11>=document.documentMode,pr=null,Wd=null,Ko=null,qd=!1;function V0(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qd||pr==null||pr!==au(i)||(i=pr,"selectionStart"in i&&zp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ko&&ul(Ko,i)||(Ko=i,i=bu(Wd,"onSelect"),0<i.length&&(t=new Uu("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=pr)))}function ca(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var mr={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionrun:ca("Transition","TransitionRun"),transitionstart:ca("Transition","TransitionStart"),transitioncancel:ca("Transition","TransitionCancel"),transitionend:ca("Transition","TransitionEnd")},hd={},xy={};ts&&(xy=document.createElement("div").style,"AnimationEvent"in window||(delete mr.animationend.animation,delete mr.animationiteration.animation,delete mr.animationstart.animation),"TransitionEvent"in window||delete mr.transitionend.transition);function Aa(e){if(hd[e])return hd[e];if(!mr[e])return e;var t=mr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xy)return hd[e]=t[n];return e}var My=Aa("animationend"),Sy=Aa("animationiteration"),by=Aa("animationstart"),lb=Aa("transitionrun"),cb=Aa("transitionstart"),ub=Aa("transitioncancel"),Ey=Aa("transitionend"),Ty=new Map,Yd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yd.push("scrollEnd");function vi(e,t){Ty.set(e,t),Ea(t,[e])}var G0=new WeakMap;function ii(e,t){if(typeof e=="object"&&e!==null){var n=G0.get(e);return n!==void 0?n:(t={value:e,source:t,stack:w0(t)},G0.set(e,t),t)}return{value:e,source:t,stack:w0(t)}}var jn=[],gr=0,Fp=0;function Iu(){for(var e=gr,t=Fp=gr=0;t<e;){var n=jn[t];jn[t++]=null;var i=jn[t];jn[t++]=null;var s=jn[t];jn[t++]=null;var a=jn[t];if(jn[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Ay(n,s,a)}}function Ou(e,t,n,i){jn[gr++]=e,jn[gr++]=t,jn[gr++]=n,jn[gr++]=i,Fp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Hp(e,t,n,i){return Ou(e,t,n,i),ru(e)}function Gr(e,t){return Ou(e,null,null,t),ru(e)}function Ay(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Gn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function ru(e){if(50<al)throw al=0,pp=null,Error(rt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var vr={};function hb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(e,t,n,i){return new hb(e,t,n,i)}function Vp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ji(e,t){var n=e.alternate;return n===null?(n=Hn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function wy(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Vp(e)&&(r=1);else if(typeof e=="string")r=hE(e,n,Ui.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Od:return e=Hn(31,n,t,s),e.elementType=Od,e.lanes=a,e;case cr:return pa(n.children,s,a,t);case qv:r=8,s|=24;break;case Ld:return e=Hn(12,n,t,s|2),e.elementType=Ld,e.lanes=a,e;case Nd:return e=Hn(13,n,t,s),e.elementType=Nd,e.lanes=a,e;case Id:return e=Hn(19,n,t,s),e.elementType=Id,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case eS:case Yi:r=10;break t;case Yv:r=9;break t;case wp:r=11;break t;case Cp:r=14;break t;case bs:r=16,i=null;break t}r=29,n=Error(rt(130,e===null?"null":typeof e,"")),i=null}return t=Hn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function pa(e,t,n,i){return e=Hn(7,e,i,t),e.lanes=n,e}function fd(e,t,n){return e=Hn(6,e,null,t),e.lanes=n,e}function dd(e,t,n){return t=Hn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yr=[],_r=0,ou=null,lu=0,ti=[],ei=0,ma=null,Zi=1,Ki="";function ha(e,t){yr[_r++]=lu,yr[_r++]=ou,ou=e,lu=t}function Cy(e,t,n){ti[ei++]=Zi,ti[ei++]=Ki,ti[ei++]=ma,ma=e;var i=Zi;e=Ki;var s=32-Gn(i)-1;i&=~(1<<s),n+=1;var a=32-Gn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Zi=1<<32-Gn(t)+s|n<<s|i,Ki=a+e}else Zi=1<<a|n<<s|i,Ki=e}function Gp(e){e.return!==null&&(ha(e,1),Cy(e,1,0))}function kp(e){for(;e===ou;)ou=yr[--_r],yr[_r]=null,lu=yr[--_r],yr[_r]=null;for(;e===ma;)ma=ti[--ei],ti[ei]=null,Ki=ti[--ei],ti[ei]=null,Zi=ti[--ei],ti[ei]=null}var bn=null,Ge=null,me=!1,ga=null,Ri=!1,Zd=Error(rt(519));function xa(e){var t=Error(rt(418,""));throw hl(ii(t,e)),Zd}function k0(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[dn]=e,t[Un]=i,n){case"dialog":ne("cancel",t),ne("close",t);break;case"iframe":case"object":case"embed":ne("load",t);break;case"video":case"audio":for(n=0;n<pl.length;n++)ne(pl[n],t);break;case"source":ne("error",t);break;case"img":case"image":case"link":ne("error",t),ne("load",t);break;case"details":ne("toggle",t);break;case"input":ne("invalid",t),ry(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),su(t);break;case"select":ne("invalid",t);break;case"textarea":ne("invalid",t),ly(t,i.value,i.defaultValue,i.children),su(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||cx(t.textContent,n)?(i.popover!=null&&(ne("beforetoggle",t),ne("toggle",t)),i.onScroll!=null&&ne("scroll",t),i.onScrollEnd!=null&&ne("scrollend",t),i.onClick!=null&&(t.onclick=ku),t=!0):t=!1,t||xa(e)}function X0(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:bn=bn.return}}function Bo(e){if(e!==bn)return!1;if(!me)return X0(e),me=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||xp(e.type,e.memoizedProps)),n=!n),n&&Ge&&xa(e),X0(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(rt(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Ge=gi(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Ge=null}}else t===27?(t=Ge,Ws(e.type)?(e=bp,bp=null,Ge=e):Ge=t):Ge=bn?gi(e.stateNode.nextSibling):null;return!0}function wl(){Ge=bn=null,me=!1}function W0(){var e=ga;return e!==null&&(Dn===null?Dn=e:Dn.push.apply(Dn,e),ga=null),e}function hl(e){ga===null?ga=[e]:ga.push(e)}var Kd=Ii(null),wa=null,Ji=null;function Ts(e,t,n){Be(Kd,t._currentValue),t._currentValue=n}function $i(e){e._currentValue=Kd.current,rn(Kd)}function Jd(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Qd(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Jd(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(rt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Jd(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Cl(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(rt(387));if(r=r.memoizedProps,r!==null){var o=s.type;Wn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===tu.current){if(r=s.alternate,r===null)throw Error(rt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(vl):e=[vl])}s=s.return}e!==null&&Qd(t,e,n,i),t.flags|=262144}function cu(e){for(e=e.firstContext;e!==null;){if(!Wn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ma(e){wa=e,Ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function pn(e){return Ry(wa,e)}function Uc(e,t){return wa===null&&Ma(e),Ry(e,t)}function Ry(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ji===null){if(e===null)throw Error(rt(308));Ji=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ji=Ji.next=t;return n}var fb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},db=$e.unstable_scheduleCallback,pb=$e.unstable_NormalPriority,Qe={$$typeof:Yi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xp(){return{controller:new fb,data:new Map,refCount:0}}function Rl(e){e.refCount--,e.refCount===0&&db(pb,function(){e.controller.abort()})}var Jo=null,jd=0,Lr=0,Er=null;function mb(e,t){if(Jo===null){var n=Jo=[];jd=0,Lr=dm(),Er={status:"pending",value:void 0,then:function(i){n.push(i)}}}return jd++,t.then(q0,q0),t}function q0(){if(--jd===0&&Jo!==null){Er!==null&&(Er.status="fulfilled");var e=Jo;Jo=null,Lr=0,Er=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function gb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Y0=Wt.S;Wt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&mb(e,t),Y0!==null&&Y0(e,t)};var va=Ii(null);function Wp(){var e=va.current;return e!==null?e:De.pooledCache}function qc(e,t){t===null?Be(va,va.current):Be(va,t.pool)}function Dy(){var e=Wp();return e===null?null:{parent:Qe._currentValue,pool:e}}var Dl=Error(rt(460)),Uy=Error(rt(474)),Pu=Error(rt(542)),$d={then:function(){}};function Z0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Lc(){}function Ly(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Lc,Lc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,J0(e),e;default:if(typeof t.status=="string")t.then(Lc,Lc);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(rt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,J0(e),e}throw Qo=t,Dl}}var Qo=null;function K0(){if(Qo===null)throw Error(rt(459));var e=Qo;return Qo=null,e}function J0(e){if(e===Dl||e===Pu)throw Error(rt(483))}var Es=!1;function qp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function tp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Is(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Os(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(xe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=ru(e),Ay(e,null,n),t}return Ou(e,i,t,n),ru(e)}function jo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ty(e,n)}}function pd(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ep=!1;function $o(){if(ep){var e=Er;if(e!==null)throw e}}function tl(e,t,n,i){ep=!1;var s=e.updateQueue;Es=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,f=c=l=null,o=a;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?(ce&h)===h:(i&h)===h){h!==0&&h===Lr&&(ep=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,b=o;h=t;var m=n;switch(b.tag){case 1:if(v=b.payload,typeof v=="function"){d=v.call(m,d,h);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=b.payload,h=typeof v=="function"?v.call(m,d,h):v,h==null)break t;d=Ue({},d,h);break t;case 2:Es=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=p,l=d):f=f.next=p,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);f===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),ks|=r,e.lanes=r,e.memoizedState=d}}function Ny(e,t){if(typeof e!="function")throw Error(rt(191,e));e.call(t)}function Iy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ny(n[e],t)}var Nr=Ii(null),uu=Ii(0);function Q0(e,t){e=is,Be(uu,e),Be(Nr,t),is=e|t.baseLanes}function np(){Be(uu,is),Be(Nr,Nr.current)}function Yp(){is=uu.current,rn(Nr),rn(uu)}var Vs=0,$t=null,Ee=null,Ye=null,hu=!1,Tr=!1,Sa=!1,fu=0,fl=0,Ar=null,vb=0;function Xe(){throw Error(rt(321))}function Zp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wn(e[n],t[n]))return!1;return!0}function Kp(e,t,n,i,s,a){return Vs=a,$t=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Wt.H=e===null||e.memoizedState===null?h_:f_,Sa=!1,a=n(i,s),Sa=!1,Tr&&(a=Py(t,n,i,s)),Oy(e),a}function Oy(e){Wt.H=du;var t=Ee!==null&&Ee.next!==null;if(Vs=0,Ye=Ee=$t=null,hu=!1,fl=0,Ar=null,t)throw Error(rt(300));e===null||an||(e=e.dependencies,e!==null&&cu(e)&&(an=!0))}function Py(e,t,n,i){$t=e;var s=0;do{if(Tr&&(Ar=null),fl=0,Tr=!1,25<=s)throw Error(rt(301));if(s+=1,Ye=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Wt.H=Eb,a=t(n,i)}while(Tr);return a}function yb(){var e=Wt.H,t=e.useState()[0];return t=typeof t.then=="function"?Ul(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&($t.flags|=1024),t}function Jp(){var e=fu!==0;return fu=0,e}function Qp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function jp(e){if(hu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}hu=!1}Vs=0,Ye=Ee=$t=null,Tr=!1,fl=fu=0,Ar=null}function Cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?$t.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Ze(){if(Ee===null){var e=$t.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=Ye===null?$t.memoizedState:Ye.next;if(t!==null)Ye=t,Ee=e;else{if(e===null)throw $t.alternate===null?Error(rt(467)):Error(rt(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Ye===null?$t.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function $p(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(e){var t=fl;return fl+=1,Ar===null&&(Ar=[]),e=Ly(Ar,e,t),t=$t,(Ye===null?t.memoizedState:Ye.next)===null&&(t=t.alternate,Wt.H=t===null||t.memoizedState===null?h_:f_),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ul(e);if(e.$$typeof===Yi)return pn(e)}throw Error(rt(438,String(e)))}function tm(e){var t=null,n=$t.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=$t.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=$p(),$t.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=nS;return t.index++,n}function es(e,t){return typeof t=="function"?t(e):t}function Yc(e){var t=Ze();return em(t,Ee,e)}function em(e,t,n){var i=e.queue;if(i===null)throw Error(rt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ce&d)===d:(Vs&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Lr&&(f=!0);else if((Vs&h)===h){c=c.next,h===Lr&&(f=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,$t.lanes|=h,ks|=h;d=c.action,Sa&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else h={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,$t.lanes|=d,ks|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Wn(a,e.memoizedState)&&(an=!0,f&&(n=Er,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function md(e){var t=Ze(),n=t.queue;if(n===null)throw Error(rt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Wn(a,t.memoizedState)||(an=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function By(e,t,n){var i=$t,s=Ze(),a=me;if(a){if(n===void 0)throw Error(rt(407));n=n()}else n=t();var r=!Wn((Ee||s).memoizedState,n);r&&(s.memoizedState=n,an=!0),s=s.queue;var o=Hy.bind(null,i,s,e);if(Ll(2048,8,o,[e]),s.getSnapshot!==t||r||Ye!==null&&Ye.memoizedState.tag&1){if(i.flags|=2048,Ir(9,zu(),Fy.bind(null,i,s,n,t),null),De===null)throw Error(rt(349));a||(Vs&124)!==0||zy(i,t,n)}return n}function zy(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$t.updateQueue,t===null?(t=$p(),$t.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Fy(e,t,n,i){t.value=n,t.getSnapshot=i,Vy(t)&&Gy(e)}function Hy(e,t,n){return n(function(){Vy(t)&&Gy(e)})}function Vy(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wn(e,n)}catch{return!0}}function Gy(e){var t=Gr(e,2);t!==null&&Xn(t,e,2)}function ip(e){var t=Cn();if(typeof e=="function"){var n=e;if(e=n(),Sa){Rs(!0);try{n()}finally{Rs(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:e},t}function ky(e,t,n,i){return e.baseState=n,em(e,Ee,typeof i=="function"?i:es)}function _b(e,t,n,i,s){if(Fu(e))throw Error(rt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Wt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,Xy(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Xy(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Wt.T,r={};Wt.T=r;try{var o=n(s,i),l=Wt.S;l!==null&&l(r,o),j0(e,t,o)}catch(c){sp(e,t,c)}finally{Wt.T=a}}else try{a=n(s,i),j0(e,t,a)}catch(c){sp(e,t,c)}}function j0(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){$0(e,t,i)},function(i){return sp(e,t,i)}):$0(e,t,n)}function $0(e,t,n){t.status="fulfilled",t.value=n,Wy(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Xy(e,n)))}function sp(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Wy(t),t=t.next;while(t!==i)}e.action=null}function Wy(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function qy(e,t){return t}function tv(e,t){if(me){var n=De.formState;if(n!==null){t:{var i=$t;if(me){if(Ge){e:{for(var s=Ge,a=Ri;s.nodeType!==8;){if(!a){s=null;break e}if(s=gi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ge=gi(s.nextSibling),i=s.data==="F!";break t}}xa(i)}i=!1}i&&(t=n[0])}}return n=Cn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qy,lastRenderedState:t},n.queue=i,n=l_.bind(null,$t,i),i.dispatch=n,i=ip(!1),a=am.bind(null,$t,!1,i.queue),i=Cn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=_b.bind(null,$t,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function ev(e){var t=Ze();return Yy(t,Ee,e)}function Yy(e,t,n){if(t=em(e,t,qy)[0],e=Yc(es)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Ul(t)}catch(r){throw r===Dl?Pu:r}else i=t;t=Ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&($t.flags|=2048,Ir(9,zu(),xb.bind(null,s,n),null)),[i,a,e]}function xb(e,t){e.action=t}function nv(e){var t=Ze(),n=Ee;if(n!==null)return Yy(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ir(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=$t.updateQueue,t===null&&(t=$p(),$t.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function zu(){return{destroy:void 0,resource:void 0}}function Zy(){return Ze().memoizedState}function Zc(e,t,n,i){var s=Cn();i=i===void 0?null:i,$t.flags|=e,s.memoizedState=Ir(1|t,zu(),n,i)}function Ll(e,t,n,i){var s=Ze();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&Zp(i,Ee.memoizedState.deps)?s.memoizedState=Ir(t,a,n,i):($t.flags|=e,s.memoizedState=Ir(1|t,a,n,i))}function iv(e,t){Zc(8390656,8,e,t)}function Ky(e,t){Ll(2048,8,e,t)}function Jy(e,t){return Ll(4,2,e,t)}function Qy(e,t){return Ll(4,4,e,t)}function jy(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $y(e,t,n){n=n!=null?n.concat([e]):null,Ll(4,4,jy.bind(null,t,e),n)}function nm(){}function t_(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Zp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function e_(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Zp(t,i[1]))return i[0];if(i=e(),Sa){Rs(!0);try{e()}finally{Rs(!1)}}return n.memoizedState=[i,t],i}function im(e,t,n){return n===void 0||(Vs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=W_(),$t.lanes|=e,ks|=e,n)}function n_(e,t,n,i){return Wn(n,t)?n:Nr.current!==null?(e=im(e,n,i),Wn(e,t)||(an=!0),e):(Vs&42)===0?(an=!0,e.memoizedState=n):(e=W_(),$t.lanes|=e,ks|=e,t)}function i_(e,t,n,i,s){var a=ge.p;ge.p=a!==0&&8>a?a:8;var r=Wt.T,o={};Wt.T=o,am(e,!1,t,n);try{var l=s(),c=Wt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=gb(l,i);el(e,t,f,kn(e))}else el(e,t,i,kn(e))}catch(d){el(e,t,{then:function(){},status:"rejected",reason:d},kn())}finally{ge.p=a,Wt.T=r}}function Mb(){}function ap(e,t,n,i){if(e.tag!==5)throw Error(rt(476));var s=s_(e).queue;i_(e,s,t,da,n===null?Mb:function(){return a_(e),n(i)})}function s_(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:da,baseState:da,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:da},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function a_(e){var t=s_(e).next.queue;el(e,t,{},kn())}function sm(){return pn(vl)}function r_(){return Ze().memoizedState}function o_(){return Ze().memoizedState}function Sb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kn();e=Is(n);var i=Os(t,e,n);i!==null&&(Xn(i,t,n),jo(i,t,n)),t={cache:Xp()},e.payload=t;return}t=t.return}}function bb(e,t,n){var i=kn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Fu(e)?c_(t,n):(n=Hp(e,t,n,i),n!==null&&(Xn(n,e,i),u_(n,t,i)))}function l_(e,t,n){var i=kn();el(e,t,n,i)}function el(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fu(e))c_(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Wn(o,r))return Ou(e,t,s,0),De===null&&Iu(),!1}catch{}finally{}if(n=Hp(e,t,s,i),n!==null)return Xn(n,e,i),u_(n,t,i),!0}return!1}function am(e,t,n,i){if(i={lane:2,revertLane:dm(),action:i,hasEagerState:!1,eagerState:null,next:null},Fu(e)){if(t)throw Error(rt(479))}else t=Hp(e,n,i,2),t!==null&&Xn(t,e,2)}function Fu(e){var t=e.alternate;return e===$t||t!==null&&t===$t}function c_(e,t){Tr=hu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function u_(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ty(e,n)}}var du={readContext:pn,use:Bu,useCallback:Xe,useContext:Xe,useEffect:Xe,useImperativeHandle:Xe,useLayoutEffect:Xe,useInsertionEffect:Xe,useMemo:Xe,useReducer:Xe,useRef:Xe,useState:Xe,useDebugValue:Xe,useDeferredValue:Xe,useTransition:Xe,useSyncExternalStore:Xe,useId:Xe,useHostTransitionStatus:Xe,useFormState:Xe,useActionState:Xe,useOptimistic:Xe,useMemoCache:Xe,useCacheRefresh:Xe},h_={readContext:pn,use:Bu,useCallback:function(e,t){return Cn().memoizedState=[e,t===void 0?null:t],e},useContext:pn,useEffect:iv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Zc(4194308,4,jy.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Zc(4194308,4,e,t)},useInsertionEffect:function(e,t){Zc(4,2,e,t)},useMemo:function(e,t){var n=Cn();t=t===void 0?null:t;var i=e();if(Sa){Rs(!0);try{e()}finally{Rs(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Cn();if(n!==void 0){var s=n(t);if(Sa){Rs(!0);try{n(t)}finally{Rs(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=bb.bind(null,$t,e),[i.memoizedState,e]},useRef:function(e){var t=Cn();return e={current:e},t.memoizedState=e},useState:function(e){e=ip(e);var t=e.queue,n=l_.bind(null,$t,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:nm,useDeferredValue:function(e,t){var n=Cn();return im(n,e,t)},useTransition:function(){var e=ip(!1);return e=i_.bind(null,$t,e.queue,!0,!1),Cn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=$t,s=Cn();if(me){if(n===void 0)throw Error(rt(407));n=n()}else{if(n=t(),De===null)throw Error(rt(349));(ce&124)!==0||zy(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,iv(Hy.bind(null,i,a,e),[e]),i.flags|=2048,Ir(9,zu(),Fy.bind(null,i,a,n,t),null),n},useId:function(){var e=Cn(),t=De.identifierPrefix;if(me){var n=Ki,i=Zi;n=(i&~(1<<32-Gn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=fu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=vb++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:sm,useFormState:tv,useActionState:tv,useOptimistic:function(e){var t=Cn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=am.bind(null,$t,!0,n),n.dispatch=t,[e,t]},useMemoCache:tm,useCacheRefresh:function(){return Cn().memoizedState=Sb.bind(null,$t)}},f_={readContext:pn,use:Bu,useCallback:t_,useContext:pn,useEffect:Ky,useImperativeHandle:$y,useInsertionEffect:Jy,useLayoutEffect:Qy,useMemo:e_,useReducer:Yc,useRef:Zy,useState:function(){return Yc(es)},useDebugValue:nm,useDeferredValue:function(e,t){var n=Ze();return n_(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Yc(es)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Ul(e),t]},useSyncExternalStore:By,useId:r_,useHostTransitionStatus:sm,useFormState:ev,useActionState:ev,useOptimistic:function(e,t){var n=Ze();return ky(n,Ee,e,t)},useMemoCache:tm,useCacheRefresh:o_},Eb={readContext:pn,use:Bu,useCallback:t_,useContext:pn,useEffect:Ky,useImperativeHandle:$y,useInsertionEffect:Jy,useLayoutEffect:Qy,useMemo:e_,useReducer:md,useRef:Zy,useState:function(){return md(es)},useDebugValue:nm,useDeferredValue:function(e,t){var n=Ze();return Ee===null?im(n,e,t):n_(n,Ee.memoizedState,e,t)},useTransition:function(){var e=md(es)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Ul(e),t]},useSyncExternalStore:By,useId:r_,useHostTransitionStatus:sm,useFormState:nv,useActionState:nv,useOptimistic:function(e,t){var n=Ze();return Ee!==null?ky(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:tm,useCacheRefresh:o_},wr=null,dl=0;function Nc(e){var t=dl;return dl+=1,wr===null&&(wr=[]),Ly(wr,e,t)}function zo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ic(e,t){throw t.$$typeof===tS?Error(rt(525)):(e=Object.prototype.toString.call(t),Error(rt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function sv(e){var t=e._init;return t(e._payload)}function d_(e){function t(u,y){if(e){var x=u.deletions;x===null?(u.deletions=[y],u.flags|=16):x.push(y)}}function n(u,y){if(!e)return null;for(;y!==null;)t(u,y),y=y.sibling;return null}function i(u){for(var y=new Map;u!==null;)u.key!==null?y.set(u.key,u):y.set(u.index,u),u=u.sibling;return y}function s(u,y){return u=ji(u,y),u.index=0,u.sibling=null,u}function a(u,y,x){return u.index=x,e?(x=u.alternate,x!==null?(x=x.index,x<y?(u.flags|=67108866,y):x):(u.flags|=67108866,y)):(u.flags|=1048576,y)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,y,x,M){return y===null||y.tag!==6?(y=fd(x,u.mode,M),y.return=u,y):(y=s(y,x),y.return=u,y)}function l(u,y,x,M){var _=x.type;return _===cr?f(u,y,x.props.children,M,x.key):y!==null&&(y.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===bs&&sv(_)===y.type)?(y=s(y,x.props),zo(y,x),y.return=u,y):(y=Wc(x.type,x.key,x.props,null,u.mode,M),zo(y,x),y.return=u,y)}function c(u,y,x,M){return y===null||y.tag!==4||y.stateNode.containerInfo!==x.containerInfo||y.stateNode.implementation!==x.implementation?(y=dd(x,u.mode,M),y.return=u,y):(y=s(y,x.children||[]),y.return=u,y)}function f(u,y,x,M,_){return y===null||y.tag!==7?(y=pa(x,u.mode,M,_),y.return=u,y):(y=s(y,x),y.return=u,y)}function d(u,y,x){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return y=fd(""+y,u.mode,x),y.return=u,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ec:return x=Wc(y.type,y.key,y.props,null,u.mode,x),zo(x,y),x.return=u,x;case ko:return y=dd(y,u.mode,x),y.return=u,y;case bs:var M=y._init;return y=M(y._payload),d(u,y,x)}if(Xo(y)||Oo(y))return y=pa(y,u.mode,x,null),y.return=u,y;if(typeof y.then=="function")return d(u,Nc(y),x);if(y.$$typeof===Yi)return d(u,Uc(u,y),x);Ic(u,y)}return null}function h(u,y,x,M){var _=y!==null?y.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return _!==null?null:o(u,y,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ec:return x.key===_?l(u,y,x,M):null;case ko:return x.key===_?c(u,y,x,M):null;case bs:return _=x._init,x=_(x._payload),h(u,y,x,M)}if(Xo(x)||Oo(x))return _!==null?null:f(u,y,x,M,null);if(typeof x.then=="function")return h(u,y,Nc(x),M);if(x.$$typeof===Yi)return h(u,y,Uc(u,x),M);Ic(u,x)}return null}function p(u,y,x,M,_){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return u=u.get(x)||null,o(y,u,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ec:return u=u.get(M.key===null?x:M.key)||null,l(y,u,M,_);case ko:return u=u.get(M.key===null?x:M.key)||null,c(y,u,M,_);case bs:var T=M._init;return M=T(M._payload),p(u,y,x,M,_)}if(Xo(M)||Oo(M))return u=u.get(x)||null,f(y,u,M,_,null);if(typeof M.then=="function")return p(u,y,x,Nc(M),_);if(M.$$typeof===Yi)return p(u,y,x,Uc(y,M),_);Ic(y,M)}return null}function v(u,y,x,M){for(var _=null,T=null,C=y,U=y=0,A=null;C!==null&&U<x.length;U++){C.index>U?(A=C,C=null):A=C.sibling;var S=h(u,C,x[U],M);if(S===null){C===null&&(C=A);break}e&&C&&S.alternate===null&&t(u,C),y=a(S,y,U),T===null?_=S:T.sibling=S,T=S,C=A}if(U===x.length)return n(u,C),me&&ha(u,U),_;if(C===null){for(;U<x.length;U++)C=d(u,x[U],M),C!==null&&(y=a(C,y,U),T===null?_=C:T.sibling=C,T=C);return me&&ha(u,U),_}for(C=i(C);U<x.length;U++)A=p(C,u,U,x[U],M),A!==null&&(e&&A.alternate!==null&&C.delete(A.key===null?U:A.key),y=a(A,y,U),T===null?_=A:T.sibling=A,T=A);return e&&C.forEach(function(D){return t(u,D)}),me&&ha(u,U),_}function b(u,y,x,M){if(x==null)throw Error(rt(151));for(var _=null,T=null,C=y,U=y=0,A=null,S=x.next();C!==null&&!S.done;U++,S=x.next()){C.index>U?(A=C,C=null):A=C.sibling;var D=h(u,C,S.value,M);if(D===null){C===null&&(C=A);break}e&&C&&D.alternate===null&&t(u,C),y=a(D,y,U),T===null?_=D:T.sibling=D,T=D,C=A}if(S.done)return n(u,C),me&&ha(u,U),_;if(C===null){for(;!S.done;U++,S=x.next())S=d(u,S.value,M),S!==null&&(y=a(S,y,U),T===null?_=S:T.sibling=S,T=S);return me&&ha(u,U),_}for(C=i(C);!S.done;U++,S=x.next())S=p(C,u,U,S.value,M),S!==null&&(e&&S.alternate!==null&&C.delete(S.key===null?U:S.key),y=a(S,y,U),T===null?_=S:T.sibling=S,T=S);return e&&C.forEach(function(P){return t(u,P)}),me&&ha(u,U),_}function m(u,y,x,M){if(typeof x=="object"&&x!==null&&x.type===cr&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ec:t:{for(var _=x.key;y!==null;){if(y.key===_){if(_=x.type,_===cr){if(y.tag===7){n(u,y.sibling),M=s(y,x.props.children),M.return=u,u=M;break t}}else if(y.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===bs&&sv(_)===y.type){n(u,y.sibling),M=s(y,x.props),zo(M,x),M.return=u,u=M;break t}n(u,y);break}else t(u,y);y=y.sibling}x.type===cr?(M=pa(x.props.children,u.mode,M,x.key),M.return=u,u=M):(M=Wc(x.type,x.key,x.props,null,u.mode,M),zo(M,x),M.return=u,u=M)}return r(u);case ko:t:{for(_=x.key;y!==null;){if(y.key===_)if(y.tag===4&&y.stateNode.containerInfo===x.containerInfo&&y.stateNode.implementation===x.implementation){n(u,y.sibling),M=s(y,x.children||[]),M.return=u,u=M;break t}else{n(u,y);break}else t(u,y);y=y.sibling}M=dd(x,u.mode,M),M.return=u,u=M}return r(u);case bs:return _=x._init,x=_(x._payload),m(u,y,x,M)}if(Xo(x))return v(u,y,x,M);if(Oo(x)){if(_=Oo(x),typeof _!="function")throw Error(rt(150));return x=_.call(x),b(u,y,x,M)}if(typeof x.then=="function")return m(u,y,Nc(x),M);if(x.$$typeof===Yi)return m(u,y,Uc(u,x),M);Ic(u,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,y!==null&&y.tag===6?(n(u,y.sibling),M=s(y,x),M.return=u,u=M):(n(u,y),M=fd(x,u.mode,M),M.return=u,u=M),r(u)):n(u,y)}return function(u,y,x,M){try{dl=0;var _=m(u,y,x,M);return wr=null,_}catch(C){if(C===Dl||C===Pu)throw C;var T=Hn(29,C,null,u.mode);return T.lanes=M,T.return=u,T}finally{}}}var Or=d_(!0),p_=d_(!1),ai=Ii(null),Ni=null;function As(e){var t=e.alternate;Be(je,je.current&1),Be(ai,e),Ni===null&&(t===null||Nr.current!==null||t.memoizedState!==null)&&(Ni=e)}function m_(e){if(e.tag===22){if(Be(je,je.current),Be(ai,e),Ni===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Ni=e)}}else ws(e)}function ws(){Be(je,je.current),Be(ai,ai.current)}function Qi(e){rn(ai),Ni===e&&(Ni=null),rn(je)}var je=Ii(0);function pu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||Sp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function gd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ue({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var rp={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Is(i);s.payload=t,n!=null&&(s.callback=n),t=Os(e,s,i),t!==null&&(Xn(t,e,i),jo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Is(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Os(e,s,i),t!==null&&(Xn(t,e,i),jo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kn(),i=Is(n);i.tag=2,t!=null&&(i.callback=t),t=Os(e,i,n),t!==null&&(Xn(t,e,n),jo(t,e,n))}};function av(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!ul(n,i)||!ul(s,a):!0}function rv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&rp.enqueueReplaceState(t,t.state,null)}function ba(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ue({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var mu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function g_(e){mu(e)}function v_(e){console.error(e)}function y_(e){mu(e)}function gu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function ov(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function op(e,t,n){return n=Is(n),n.tag=3,n.payload={element:null},n.callback=function(){gu(e,t)},n}function __(e){return e=Is(e),e.tag=3,e}function x_(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){ov(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){ov(t,n,i),typeof s!="function"&&(Ps===null?Ps=new Set([this]):Ps.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Tb(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Cl(t,n,s,!0),n=ai.current,n!==null){switch(n.tag){case 13:return Ni===null?mp():n.alternate===null&&ke===0&&(ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===$d?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),wd(e,i,s)),!1;case 22:return n.flags|=65536,i===$d?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),wd(e,i,s)),!1}throw Error(rt(435,n.tag))}return wd(e,i,s),mp(),!1}if(me)return t=ai.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Zd&&(e=Error(rt(422),{cause:i}),hl(ii(e,n)))):(i!==Zd&&(t=Error(rt(423),{cause:i}),hl(ii(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ii(i,n),s=op(e.stateNode,i,s),pd(e,s),ke!==4&&(ke=2)),!1;var a=Error(rt(520),{cause:i});if(a=ii(a,n),sl===null?sl=[a]:sl.push(a),ke!==4&&(ke=2),t===null)return!0;i=ii(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=op(n.stateNode,i,e),pd(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ps===null||!Ps.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=__(s),x_(s,e,n,i),pd(n,s),!1}n=n.return}while(n!==null);return!1}var M_=Error(rt(461)),an=!1;function cn(e,t,n,i){t.child=e===null?p_(t,null,n,i):Or(t,e.child,n,i)}function lv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ma(t),i=Kp(e,t,n,r,a,s),o=Jp(),e!==null&&!an?(Qp(e,t,s),ns(e,t,s)):(me&&o&&Gp(t),t.flags|=1,cn(e,t,i,s),t.child)}function cv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Vp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,S_(e,t,a,i,s)):(e=Wc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!rm(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:ul,n(r,i)&&e.ref===t.ref)return ns(e,t,s)}return t.flags|=1,e=ji(a,i),e.ref=t.ref,e.return=t,t.child=e}function S_(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(ul(a,i)&&e.ref===t.ref)if(an=!1,t.pendingProps=i=a,rm(e,s))(e.flags&131072)!==0&&(an=!0);else return t.lanes=e.lanes,ns(e,t,s)}return lp(e,t,n,i,s)}function b_(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return uv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&qc(t,a!==null?a.cachePool:null),a!==null?Q0(t,a):np(),m_(t);else return t.lanes=t.childLanes=536870912,uv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(qc(t,a.cachePool),Q0(t,a),ws(t),t.memoizedState=null):(e!==null&&qc(t,null),np(),ws(t));return cn(e,t,s,n),t.child}function uv(e,t,n,i){var s=Wp();return s=s===null?null:{parent:Qe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&qc(t,null),np(),m_(t),e!==null&&Cl(e,t,i,!0),null}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(rt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function lp(e,t,n,i,s){return Ma(t),n=Kp(e,t,n,i,void 0,s),i=Jp(),e!==null&&!an?(Qp(e,t,s),ns(e,t,s)):(me&&i&&Gp(t),t.flags|=1,cn(e,t,n,s),t.child)}function hv(e,t,n,i,s,a){return Ma(t),t.updateQueue=null,n=Py(t,i,n,s),Oy(e),i=Jp(),e!==null&&!an?(Qp(e,t,a),ns(e,t,a)):(me&&i&&Gp(t),t.flags|=1,cn(e,t,n,a),t.child)}function fv(e,t,n,i,s){if(Ma(t),t.stateNode===null){var a=vr,r=n.contextType;typeof r=="object"&&r!==null&&(a=pn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=rp,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},qp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?pn(r):vr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(gd(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&rp.enqueueReplaceState(a,a.state,null),tl(t,i,a,s),$o(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=ba(n,o);a.props=l;var c=a.context,f=n.contextType;r=vr,typeof f=="object"&&f!==null&&(r=pn(f));var d=n.getDerivedStateFromProps;f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&rv(t,a,i,r),Es=!1;var h=t.memoizedState;a.state=h,tl(t,i,a,s),$o(),c=t.memoizedState,o||h!==c||Es?(typeof d=="function"&&(gd(t,n,d,i),c=t.memoizedState),(l=Es||av(t,n,l,i,h,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,tp(e,t),r=t.memoizedProps,f=ba(n,r),a.props=f,d=t.pendingProps,h=a.context,c=n.contextType,l=vr,typeof c=="object"&&c!==null&&(l=pn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||h!==l)&&rv(t,a,i,l),Es=!1,h=t.memoizedState,a.state=h,tl(t,i,a,s),$o();var p=t.memoizedState;r!==d||h!==p||Es||e!==null&&e.dependencies!==null&&cu(e.dependencies)?(typeof o=="function"&&(gd(t,n,o,i),p=t.memoizedState),(f=Es||av(t,n,f,i,h,p,l)||e!==null&&e.dependencies!==null&&cu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Kc(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Or(t,e.child,null,s),t.child=Or(t,null,n,s)):cn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=ns(e,t,s),e}function dv(e,t,n,i){return wl(),t.flags|=256,cn(e,t,n,i),t.child}var vd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yd(e){return{baseLanes:e,cachePool:Dy()}}function _d(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=si),e}function E_(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(je.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(me){if(s?As(t):ws(t),me){var o=Ge,l;if(l=o){t:{for(l=o,o=Ri;l.nodeType!==8;){if(!o){o=null;break t}if(l=gi(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:ma!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},l=Hn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,bn=t,Ge=null,l=!0):l=!1}l||xa(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return Sp(o)?t.lanes=32:t.lanes=536870912,null;Qi(t)}return o=i.children,i=i.fallback,s?(ws(t),s=t.mode,o=vu({mode:"hidden",children:o},s),i=pa(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=yd(n),s.childLanes=_d(e,r,n),t.memoizedState=vd,i):(As(t),cp(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(As(t),t.flags&=-257,t=xd(e,t,n)):t.memoizedState!==null?(ws(t),t.child=e.child,t.flags|=128,t=null):(ws(t),s=i.fallback,o=t.mode,i=vu({mode:"visible",children:i.children},o),s=pa(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,Or(t,e.child,null,n),i=t.child,i.memoizedState=yd(n),i.childLanes=_d(e,r,n),t.memoizedState=vd,t=s);else if(As(t),Sp(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(rt(419)),i.stack="",i.digest=r,hl({value:i,source:null,stack:null}),t=xd(e,t,n)}else if(an||Cl(e,t,n,!1),r=(n&e.childLanes)!==0,an||r){if(r=De,r!==null&&(i=n&-n,i=(i&42)!==0?1:Dp(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Gr(e,i),Xn(r,e,i),M_;o.data==="$?"||mp(),t=xd(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Ge=gi(o.nextSibling),bn=t,me=!0,ga=null,Ri=!1,e!==null&&(ti[ei++]=Zi,ti[ei++]=Ki,ti[ei++]=ma,Zi=e.id,Ki=e.overflow,ma=t),t=cp(t,i.children),t.flags|=4096);return t}return s?(ws(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=ji(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=ji(c,s):(s=pa(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=yd(n):(l=o.cachePool,l!==null?(c=Qe._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=Dy(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=_d(e,r,n),t.memoizedState=vd,i):(As(t),n=e.child,e=n.sibling,n=ji(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function cp(e,t){return t=vu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function vu(e,t){return e=Hn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function xd(e,t,n){return Or(t,e.child,null,n),e=cp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Jd(e.return,t,n)}function Md(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function T_(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(cn(e,t,i.children,n),i=je.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pv(e,n,t);else if(e.tag===19)pv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(Be(je,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&pu(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Md(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&pu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Md(t,!0,n,null,a);break;case"together":Md(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ns(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ks|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Cl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(rt(153));if(t.child!==null){for(e=t.child,n=ji(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ji(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rm(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&cu(e)))}function Ab(e,t,n){switch(t.tag){case 3:eu(t,t.stateNode.containerInfo),Ts(t,Qe,e.memoizedState.cache),wl();break;case 27:case 5:zd(t);break;case 4:eu(t,t.stateNode.containerInfo);break;case 10:Ts(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(As(t),t.flags|=128,null):(n&t.child.childLanes)!==0?E_(e,t,n):(As(t),e=ns(e,t,n),e!==null?e.sibling:null);As(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Cl(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return T_(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Be(je,je.current),i)break;return null;case 22:case 23:return t.lanes=0,b_(e,t,n);case 24:Ts(t,Qe,e.memoizedState.cache)}return ns(e,t,n)}function A_(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)an=!0;else{if(!rm(e,n)&&(t.flags&128)===0)return an=!1,Ab(e,t,n);an=(e.flags&131072)!==0}else an=!1,me&&(t.flags&1048576)!==0&&Cy(t,lu,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Vp(i)?(e=ba(i,e),t.tag=1,t=fv(null,t,i,e,n)):(t.tag=0,t=lp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===wp){t.tag=11,t=lv(null,t,i,e,n);break t}else if(s===Cp){t.tag=14,t=cv(null,t,i,e,n);break t}}throw t=Pd(i)||i,Error(rt(306,t,""))}}return t;case 0:return lp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=ba(i,t.pendingProps),fv(e,t,i,s,n);case 3:t:{if(eu(t,t.stateNode.containerInfo),e===null)throw Error(rt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,tp(e,t),tl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ts(t,Qe,i),i!==a.cache&&Qd(t,[Qe],n,!0),$o(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=dv(e,t,i,n);break t}else if(i!==s){s=ii(Error(rt(424)),t),hl(s),t=dv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=gi(e.firstChild),bn=t,me=!0,ga=null,Ri=!0,n=p_(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(wl(),i===s){t=ns(e,t,n);break t}cn(e,t,i,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nv(t.type,null,t.pendingProps,null))?t.memoizedState=n:me||(n=t.type,e=t.pendingProps,i=Eu(Ns.current).createElement(n),i[dn]=t,i[Un]=e,hn(i,n,e),sn(i),t.stateNode=i):t.memoizedState=Nv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zd(t),e===null&&me&&(i=t.stateNode=fx(t.type,t.pendingProps,Ns.current),bn=t,Ri=!0,s=Ge,Ws(t.type)?(bp=s,Ge=gi(i.firstChild)):Ge=s),cn(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&me&&((s=i=Ge)&&(i=jb(i,t.type,t.pendingProps,Ri),i!==null?(t.stateNode=i,bn=t,Ge=gi(i.firstChild),Ri=!1,s=!0):s=!1),s||xa(t)),zd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,xp(s,a)?i=null:r!==null&&xp(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Kp(e,t,yb,null,null,n),vl._currentValue=s),Kc(e,t),cn(e,t,i,n),t.child;case 6:return e===null&&me&&((e=n=Ge)&&(n=$b(n,t.pendingProps,Ri),n!==null?(t.stateNode=n,bn=t,Ge=null,e=!0):e=!1),e||xa(t)),null;case 13:return E_(e,t,n);case 4:return eu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Or(t,null,i,n):cn(e,t,i,n),t.child;case 11:return lv(e,t,t.type,t.pendingProps,n);case 7:return cn(e,t,t.pendingProps,n),t.child;case 8:return cn(e,t,t.pendingProps.children,n),t.child;case 12:return cn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Ts(t,t.type,i.value),cn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ma(t),s=pn(s),i=i(s),t.flags|=1,cn(e,t,i,n),t.child;case 14:return cv(e,t,t.type,t.pendingProps,n);case 15:return S_(e,t,t.type,t.pendingProps,n);case 19:return T_(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=vu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=ji(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return b_(e,t,n);case 24:return Ma(t),i=pn(Qe),e===null?(s=Wp(),s===null&&(s=De,a=Xp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},qp(t),Ts(t,Qe,s)):((e.lanes&n)!==0&&(tp(e,t),tl(t,null,null,n),$o()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Ts(t,Qe,i)):(i=a.cache,Ts(t,Qe,i),i!==s.cache&&Qd(t,[Qe],n,!0))),cn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(rt(156,t.tag))}function Xi(e){e.flags|=4}function mv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!mx(t)){if(t=ai.current,t!==null&&((ce&4194048)===ce?Ni!==null:(ce&62914560)!==ce&&(ce&536870912)===0||t!==Ni))throw Qo=$d,Uy;e.flags|=8192}}function Oc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?jv():536870912,e.lanes|=t,Pr|=t)}function Fo(e,t){if(!me)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function wb(e,t,n){var i=t.pendingProps;switch(kp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),$i(Qe),Rr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Bo(t)?Xi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,W0())),He(t),null;case 26:return n=t.memoizedState,e===null?(Xi(t),n!==null?(He(t),mv(t,n)):(He(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Xi(t),He(t),mv(t,n)):(He(t),t.flags&=-16777217):(e.memoizedProps!==i&&Xi(t),He(t),t.flags&=-16777217),null;case 27:nu(t),n=Ns.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return He(t),null}e=Ui.current,Bo(t)?k0(t,e):(e=fx(s,i,n),t.stateNode=e,Xi(t))}return He(t),null;case 5:if(nu(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(!i){if(t.stateNode===null)throw Error(rt(166));return He(t),null}if(e=Ui.current,Bo(t))k0(t,e);else{switch(s=Eu(Ns.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[dn]=t,e[Un]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(hn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Xi(t)}}return He(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(rt(166));if(e=Ns.current,Bo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=bn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[dn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||cx(e.nodeValue,n)),e||xa(t)}else e=Eu(e).createTextNode(i),e[dn]=t,t.stateNode=e}return He(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Bo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(rt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(rt(317));s[dn]=t}else wl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),s=!1}else s=W0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(Qi(t),t):(Qi(t),null)}if(Qi(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Oc(t,t.updateQueue),He(t),null;case 4:return Rr(),e===null&&pm(t.stateNode.containerInfo),He(t),null;case 10:return $i(t.type),He(t),null;case 19:if(rn(je),s=t.memoizedState,s===null)return He(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Fo(s,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=pu(e),a!==null){for(t.flags|=128,Fo(s,!1),e=a.updateQueue,t.updateQueue=e,Oc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)wy(n,e),n=n.sibling;return Be(je,je.current&1|2),t.child}e=e.sibling}s.tail!==null&&Li()>_u&&(t.flags|=128,i=!0,Fo(s,!1),t.lanes=4194304)}else{if(!i)if(e=pu(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Oc(t,e),Fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!me)return He(t),null}else 2*Li()-s.renderingStartTime>_u&&n!==536870912&&(t.flags|=128,i=!0,Fo(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Li(),t.sibling=null,e=je.current,Be(je,i?e&1|2:e&1),t):(He(t),null);case 22:case 23:return Qi(t),Yp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),n=t.updateQueue,n!==null&&Oc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&rn(va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),$i(Qe),He(t),null;case 25:return null;case 30:return null}throw Error(rt(156,t.tag))}function Cb(e,t){switch(kp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $i(Qe),Rr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return nu(t),null;case 13:if(Qi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(rt(340));wl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return rn(je),null;case 4:return Rr(),null;case 10:return $i(t.type),null;case 22:case 23:return Qi(t),Yp(),e!==null&&rn(va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $i(Qe),null;case 25:return null;default:return null}}function w_(e,t){switch(kp(t),t.tag){case 3:$i(Qe),Rr();break;case 26:case 27:case 5:nu(t);break;case 4:Rr();break;case 13:Qi(t);break;case 19:rn(je);break;case 10:$i(t.type);break;case 22:case 23:Qi(t),Yp(),e!==null&&rn(va);break;case 24:$i(Qe)}}function Nl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Re(t,t.return,o)}}function Gs(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){Re(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Re(t,t.return,f)}}function C_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Iy(t,n)}catch(i){Re(e,e.return,i)}}}function R_(e,t,n){n.props=ba(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Re(e,t,i)}}function nl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Re(e,t,s)}}function Di(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Re(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Re(e,t,s)}else n.current=null}function D_(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Re(e,e.return,s)}}function Sd(e,t,n){try{var i=e.stateNode;Yb(i,e.type,n,t),i[Un]=t}catch(s){Re(e,e.return,s)}}function U_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ws(e.type)||e.tag===4}function bd(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||U_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ws(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function up(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ku));else if(i!==4&&(i===27&&Ws(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(up(e,t,n),e=e.sibling;e!==null;)up(e,t,n),e=e.sibling}function yu(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Ws(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(yu(e,t,n),e=e.sibling;e!==null;)yu(e,t,n),e=e.sibling}function L_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);hn(t,i,n),t[dn]=e,t[Un]=n}catch(a){Re(e,e.return,a)}}var qi=!1,We=!1,Ed=!1,gv=typeof WeakSet=="function"?WeakSet:Set,nn=null;function Rb(e,t){if(e=e.containerInfo,yp=Cu,e=_y(e),zp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,f=0,d=e,h=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===e)break e;if(h===n&&++c===s&&(o=r),h===a&&++f===i&&(l=r),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(_p={focusedElem:e,selectionRange:n},Cu=!1,nn=t;nn!==null;)if(t=nn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,nn=e;else for(;nn!==null;){switch(t=nn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var v=ba(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(v,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(b){Re(n,n.return,b)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Mp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Mp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(rt(163))}if(e=t.sibling,e!==null){e.return=t.return,nn=e;break}nn=t.return}}function N_(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ms(e,n),i&4&&Nl(5,n);break;case 1:if(Ms(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Re(n,n.return,r)}else{var s=ba(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Re(n,n.return,r)}}i&64&&C_(n),i&512&&nl(n,n.return);break;case 3:if(Ms(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Iy(e,t)}catch(r){Re(n,n.return,r)}}break;case 27:t===null&&i&4&&L_(n);case 26:case 5:Ms(e,n),t===null&&i&4&&D_(n),i&512&&nl(n,n.return);break;case 12:Ms(e,n);break;case 13:Ms(e,n),i&4&&P_(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=zb.bind(null,n),tE(e,n))));break;case 22:if(i=n.memoizedState!==null||qi,!i){t=t!==null&&t.memoizedState!==null||We,s=qi;var a=We;qi=i,(We=t)&&!a?Ss(e,n,(n.subtreeFlags&8772)!==0):Ms(e,n),qi=s,We=a}break;case 30:break;default:Ms(e,n)}}function I_(e){var t=e.alternate;t!==null&&(e.alternate=null,I_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Lp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Pe=null,Rn=!1;function Wi(e,t,n){for(n=n.child;n!==null;)O_(e,t,n),n=n.sibling}function O_(e,t,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Sl,n)}catch{}switch(n.tag){case 26:We||Di(n,t),Wi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:We||Di(n,t);var i=Pe,s=Rn;Ws(n.type)&&(Pe=n.stateNode,Rn=!1),Wi(e,t,n),rl(n.stateNode),Pe=i,Rn=s;break;case 5:We||Di(n,t);case 6:if(i=Pe,s=Rn,Pe=null,Wi(e,t,n),Pe=i,Rn=s,Pe!==null)if(Rn)try{(Pe.nodeType===9?Pe.body:Pe.nodeName==="HTML"?Pe.ownerDocument.body:Pe).removeChild(n.stateNode)}catch(a){Re(n,t,a)}else try{Pe.removeChild(n.stateNode)}catch(a){Re(n,t,a)}break;case 18:Pe!==null&&(Rn?(e=Pe,Dv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),xl(e)):Dv(Pe,n.stateNode));break;case 4:i=Pe,s=Rn,Pe=n.stateNode.containerInfo,Rn=!0,Wi(e,t,n),Pe=i,Rn=s;break;case 0:case 11:case 14:case 15:We||Gs(2,n,t),We||Gs(4,n,t),Wi(e,t,n);break;case 1:We||(Di(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&R_(n,t,i)),Wi(e,t,n);break;case 21:Wi(e,t,n);break;case 22:We=(i=We)||n.memoizedState!==null,Wi(e,t,n),We=i;break;default:Wi(e,t,n)}}function P_(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{xl(e)}catch(n){Re(t,t.return,n)}}function Db(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new gv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new gv),t;default:throw Error(rt(435,e.tag))}}function Td(e,t){var n=Db(e);t.forEach(function(i){var s=Fb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Bn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ws(o.type)){Pe=o.stateNode,Rn=!1;break t}break;case 5:Pe=o.stateNode,Rn=!1;break t;case 3:case 4:Pe=o.stateNode.containerInfo,Rn=!0;break t}o=o.return}if(Pe===null)throw Error(rt(160));O_(a,r,s),Pe=null,Rn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)B_(t,e),t=t.sibling}var mi=null;function B_(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(t,e),zn(e),i&4&&(Gs(3,e,e.return),Nl(3,e),Gs(5,e,e.return));break;case 1:Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),i&64&&qi&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=mi;if(Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Tl]||a[dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),hn(a,i,n),a[dn]=e,sn(a),i=a;break t;case"link":var r=Ov("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Ov("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;default:throw Error(rt(468,i))}a[dn]=e,sn(a),i=a}e.stateNode=i}else Pv(s,e.type,e.stateNode);else e.stateNode=Iv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Pv(s,e.type,e.stateNode):Iv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Sd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),n!==null&&i&4&&Sd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),e.flags&32){s=e.stateNode;try{Ur(s,"")}catch(p){Re(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,Sd(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Ed=!0);break;case 6:if(Bn(t,e),zn(e),i&4){if(e.stateNode===null)throw Error(rt(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Re(e,e.return,p)}}break;case 3:if(jc=null,s=mi,mi=Tu(t.containerInfo),Bn(t,e),mi=s,zn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{xl(t.containerInfo)}catch(p){Re(e,e.return,p)}Ed&&(Ed=!1,z_(e));break;case 4:i=mi,mi=Tu(e.stateNode.containerInfo),Bn(t,e),zn(e),mi=i;break;case 12:Bn(t,e),zn(e);break;case 13:Bn(t,e),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(hm=Li()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Td(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=qi,f=We;if(qi=c||s,We=f||l,Bn(t,e),We=f,qi=c,zn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||qi||We||fa(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,h=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(p){Re(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Re(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Td(e,n))));break;case 19:Bn(t,e),zn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Td(e,i)));break;case 30:break;case 21:break;default:Bn(t,e),zn(e)}}function zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(U_(i)){n=i;break}i=i.return}if(n==null)throw Error(rt(160));switch(n.tag){case 27:var s=n.stateNode,a=bd(e);yu(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Ur(r,""),n.flags&=-33);var o=bd(e);yu(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=bd(e);up(e,c,l);break;default:throw Error(rt(161))}}catch(f){Re(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function z_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;z_(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ms(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)N_(e,t.alternate,t),t=t.sibling}function fa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Gs(4,t,t.return),fa(t);break;case 1:Di(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&R_(t,t.return,n),fa(t);break;case 27:rl(t.stateNode);case 26:case 5:Di(t,t.return),fa(t);break;case 22:t.memoizedState===null&&fa(t);break;case 30:fa(t);break;default:fa(t)}e=e.sibling}}function Ss(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ss(s,a,n),Nl(4,a);break;case 1:if(Ss(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Re(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)Ny(l[s],o)}catch(c){Re(i,i.return,c)}}n&&r&64&&C_(a),nl(a,a.return);break;case 27:L_(a);case 26:case 5:Ss(s,a,n),n&&i===null&&r&4&&D_(a),nl(a,a.return);break;case 12:Ss(s,a,n);break;case 13:Ss(s,a,n),n&&r&4&&P_(s,a);break;case 22:a.memoizedState===null&&Ss(s,a,n),nl(a,a.return);break;case 30:break;default:Ss(s,a,n)}t=t.sibling}}function om(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Rl(n))}function lm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Rl(e))}function Ci(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)F_(e,t,n,i),t=t.sibling}function F_(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Ci(e,t,n,i),s&2048&&Nl(9,t);break;case 1:Ci(e,t,n,i);break;case 3:Ci(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Rl(e)));break;case 12:if(s&2048){Ci(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Re(t,t.return,l)}}else Ci(e,t,n,i);break;case 13:Ci(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Ci(e,t,n,i):il(e,t):a._visibility&2?Ci(e,t,n,i):(a._visibility|=2,or(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&om(r,t);break;case 24:Ci(e,t,n,i),s&2048&&lm(t.alternate,t);break;default:Ci(e,t,n,i)}}function or(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:or(a,r,o,l,s),Nl(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?or(a,r,o,l,s):il(a,r):(f._visibility|=2,or(a,r,o,l,s)),s&&c&2048&&om(r.alternate,r);break;case 24:or(a,r,o,l,s),s&&c&2048&&lm(r.alternate,r);break;default:or(a,r,o,l,s)}t=t.sibling}}function il(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:il(n,i),s&2048&&om(i.alternate,i);break;case 24:il(n,i),s&2048&&lm(i.alternate,i);break;default:il(n,i)}t=t.sibling}}var qo=8192;function sr(e){if(e.subtreeFlags&qo)for(e=e.child;e!==null;)H_(e),e=e.sibling}function H_(e){switch(e.tag){case 26:sr(e),e.flags&qo&&e.memoizedState!==null&&dE(mi,e.memoizedState,e.memoizedProps);break;case 5:sr(e);break;case 3:case 4:var t=mi;mi=Tu(e.stateNode.containerInfo),sr(e),mi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=qo,qo=16777216,sr(e),qo=t):sr(e));break;default:sr(e)}}function V_(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ho(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,k_(i,e)}V_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)G_(e),e=e.sibling}function G_(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&Gs(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Jc(e)):Ho(e);break;default:Ho(e)}}function Jc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,k_(i,e)}V_(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Gs(8,t,t.return),Jc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Jc(t));break;default:Jc(t)}e=e.sibling}}function k_(e,t){for(;nn!==null;){var n=nn;switch(n.tag){case 0:case 11:case 15:Gs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Rl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,nn=i;else t:for(n=e;nn!==null;){i=nn;var s=i.sibling,a=i.return;if(I_(i),i===n){nn=null;break t}if(s!==null){s.return=a,nn=s;break t}nn=a}}}var Ub={getCacheForType:function(e){var t=pn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Lb=typeof WeakMap=="function"?WeakMap:Map,xe=0,De=null,ie=null,ce=0,_e=0,Fn=null,Us=!1,kr=!1,cm=!1,is=0,ke=0,ks=0,ya=0,um=0,si=0,Pr=0,sl=null,Dn=null,hp=!1,hm=0,_u=1/0,xu=null,Ps=null,un=0,Bs=null,Br=null,Cr=0,fp=0,dp=null,X_=null,al=0,pp=null;function kn(){if((xe&2)!==0&&ce!==0)return ce&-ce;if(Wt.T!==null){var e=Lr;return e!==0?e:dm()}return ey()}function W_(){si===0&&(si=(ce&536870912)===0||me?Qv():536870912);var e=ai.current;return e!==null&&(e.flags|=32),si}function Xn(e,t,n){(e===De&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(zr(e,0),Ls(e,ce,si,!1)),El(e,n),((xe&2)===0||e!==De)&&(e===De&&((xe&2)===0&&(ya|=n),ke===4&&Ls(e,ce,si,!1)),Oi(e))}function q_(e,t,n){if((xe&6)!==0)throw Error(rt(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||bl(e,t),s=i?Ob(e,t):Ad(e,t,!0),a=i;do{if(s===0){kr&&!i&&Ls(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Nb(n)){s=Ad(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=sl;var l=o.current.memoizedState.isDehydrated;if(l&&(zr(o,r).flags|=256),r=Ad(o,r,!1),r!==2){if(cm&&!l){o.errorRecoveryDisabledLanes|=a,ya|=a,s=4;break t}a=Dn,Dn=s,a!==null&&(Dn===null?Dn=a:Dn.push.apply(Dn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){zr(e,0),Ls(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(rt(345));case 4:if((t&4194048)!==t)break;case 6:Ls(i,t,si,!Us);break t;case 2:Dn=null;break;case 3:case 5:break;default:throw Error(rt(329))}if((t&62914560)===t&&(s=hm+300-Li(),10<s)){if(Ls(i,t,si,!Us),Du(i,0,!0)!==0)break t;i.timeoutHandle=hx(vv.bind(null,i,n,Dn,xu,hp,t,si,ya,Pr,Us,a,2,-0,0),s);break t}vv(i,n,Dn,xu,hp,t,si,ya,Pr,Us,a,0,-0,0)}}break}while(!0);Oi(e)}function vv(e,t,n,i,s,a,r,o,l,c,f,d,h,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(gl={stylesheets:null,count:0,unsuspend:fE},H_(t),d=pE(),d!==null)){e.cancelPendingCommit=d(_v.bind(null,e,t,a,n,i,s,r,o,l,f,1,h,p)),Ls(e,a,r,!c);return}_v(e,t,a,n,i,s,r,o,l)}function Nb(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Wn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ls(e,t,n,i){t&=~um,t&=~ya,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Gn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&$v(e,n,t)}function Hu(){return(xe&6)===0?(Il(0,!1),!1):!0}function fm(){if(ie!==null){if(_e===0)var e=ie.return;else e=ie,Ji=wa=null,jp(e),wr=null,dl=0,e=ie;for(;e!==null;)w_(e.alternate,e),e=e.return;ie=null}}function zr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Kb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),fm(),De=e,ie=n=ji(e.current,null),ce=t,_e=0,Fn=null,Us=!1,kr=bl(e,t),cm=!1,Pr=si=um=ya=ks=ke=0,Dn=sl=null,hp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Gn(i),a=1<<s;t|=e[s],i&=~a}return is=t,Iu(),n}function Y_(e,t){$t=null,Wt.H=du,t===Dl||t===Pu?(t=K0(),_e=3):t===Uy?(t=K0(),_e=4):_e=t===M_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Fn=t,ie===null&&(ke=1,gu(e,ii(t,e.current)))}function Z_(){var e=Wt.H;return Wt.H=du,e===null?du:e}function K_(){var e=Wt.A;return Wt.A=Ub,e}function mp(){ke=4,Us||(ce&4194048)!==ce&&ai.current!==null||(kr=!0),(ks&134217727)===0&&(ya&134217727)===0||De===null||Ls(De,ce,si,!1)}function Ad(e,t,n){var i=xe;xe|=2;var s=Z_(),a=K_();(De!==e||ce!==t)&&(xu=null,zr(e,t)),t=!1;var r=ke;t:do try{if(_e!==0&&ie!==null){var o=ie,l=Fn;switch(_e){case 8:fm(),r=6;break t;case 3:case 2:case 9:case 6:ai.current===null&&(t=!0);var c=_e;if(_e=0,Fn=null,xr(e,o,l,c),n&&kr){r=0;break t}break;default:c=_e,_e=0,Fn=null,xr(e,o,l,c)}}Ib(),r=ke;break}catch(f){Y_(e,f)}while(!0);return t&&e.shellSuspendCounter++,Ji=wa=null,xe=i,Wt.H=s,Wt.A=a,ie===null&&(De=null,ce=0,Iu()),r}function Ib(){for(;ie!==null;)J_(ie)}function Ob(e,t){var n=xe;xe|=2;var i=Z_(),s=K_();De!==e||ce!==t?(xu=null,_u=Li()+500,zr(e,t)):kr=bl(e,t);t:do try{if(_e!==0&&ie!==null){t=ie;var a=Fn;e:switch(_e){case 1:_e=0,Fn=null,xr(e,t,a,1);break;case 2:case 9:if(Z0(a)){_e=0,Fn=null,yv(t);break}t=function(){_e!==2&&_e!==9||De!==e||(_e=7),Oi(e)},a.then(t,t);break t;case 3:_e=7;break t;case 4:_e=5;break t;case 7:Z0(a)?(_e=0,Fn=null,yv(t)):(_e=0,Fn=null,xr(e,t,a,7));break;case 5:var r=null;switch(ie.tag){case 26:r=ie.memoizedState;case 5:case 27:var o=ie;if(!r||mx(r)){_e=0,Fn=null;var l=o.sibling;if(l!==null)ie=l;else{var c=o.return;c!==null?(ie=c,Vu(c)):ie=null}break e}}_e=0,Fn=null,xr(e,t,a,5);break;case 6:_e=0,Fn=null,xr(e,t,a,6);break;case 8:fm(),ke=6;break t;default:throw Error(rt(462))}}Pb();break}catch(f){Y_(e,f)}while(!0);return Ji=wa=null,Wt.H=i,Wt.A=s,xe=n,ie!==null?0:(De=null,ce=0,Iu(),ke)}function Pb(){for(;ie!==null&&!sS();)J_(ie)}function J_(e){var t=A_(e.alternate,e,is);e.memoizedProps=e.pendingProps,t===null?Vu(e):ie=t}function yv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hv(n,t,t.pendingProps,t.type,void 0,ce);break;case 11:t=hv(n,t,t.pendingProps,t.type.render,t.ref,ce);break;case 5:jp(t);default:w_(n,t),t=ie=wy(t,is),t=A_(n,t,is)}e.memoizedProps=e.pendingProps,t===null?Vu(e):ie=t}function xr(e,t,n,i){Ji=wa=null,jp(t),wr=null,dl=0;var s=t.return;try{if(Tb(e,s,t,n,ce)){ke=1,gu(e,ii(n,e.current)),ie=null;return}}catch(a){if(s!==null)throw ie=s,a;ke=1,gu(e,ii(n,e.current)),ie=null;return}t.flags&32768?(me||i===1?e=!0:kr||(ce&536870912)!==0?e=!1:(Us=e=!0,(i===2||i===9||i===3||i===6)&&(i=ai.current,i!==null&&i.tag===13&&(i.flags|=16384))),Q_(t,e)):Vu(t)}function Vu(e){var t=e;do{if((t.flags&32768)!==0){Q_(t,Us);return}e=t.return;var n=wb(t.alternate,t,is);if(n!==null){ie=n;return}if(t=t.sibling,t!==null){ie=t;return}ie=t=e}while(t!==null);ke===0&&(ke=5)}function Q_(e,t){do{var n=Cb(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);ke=6,ie=null}function _v(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Gu();while(un!==0);if((xe&6)!==0)throw Error(rt(327));if(t!==null){if(t===e.current)throw Error(rt(177));if(a=t.lanes|t.childLanes,a|=Fp,pS(e,n,a,r,o,l),e===De&&(ie=De=null,ce=0),Br=t,Bs=e,Cr=n,fp=a,dp=s,X_=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Hb(iu,function(){return nx(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Wt.T,Wt.T=null,s=ge.p,ge.p=2,r=xe,xe|=4;try{Rb(e,t,n)}finally{xe=r,ge.p=s,Wt.T=i}}un=1,j_(),$_(),tx()}}function j_(){if(un===1){un=0;var e=Bs,t=Br,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Wt.T,Wt.T=null;var i=ge.p;ge.p=2;var s=xe;xe|=4;try{B_(t,e);var a=_p,r=_y(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&yy(o.ownerDocument.documentElement,o)){if(l!==null&&zp(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),v=o.textContent.length,b=Math.min(l.start,v),m=l.end===void 0?b:Math.min(l.end,v);!p.extend&&b>m&&(r=m,m=b,b=r);var u=H0(o,b),y=H0(o,m);if(u&&y&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==y.node||p.focusOffset!==y.offset)){var x=d.createRange();x.setStart(u.node,u.offset),p.removeAllRanges(),b>m?(p.addRange(x),p.extend(y.node,y.offset)):(x.setEnd(y.node,y.offset),p.addRange(x))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var M=d[o];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Cu=!!yp,_p=yp=null}finally{xe=s,ge.p=i,Wt.T=n}}e.current=t,un=2}}function $_(){if(un===2){un=0;var e=Bs,t=Br,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Wt.T,Wt.T=null;var i=ge.p;ge.p=2;var s=xe;xe|=4;try{N_(e,t.alternate,t)}finally{xe=s,ge.p=i,Wt.T=n}}un=3}}function tx(){if(un===4||un===3){un=0,aS();var e=Bs,t=Br,n=Cr,i=X_;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?un=5:(un=0,Br=Bs=null,ex(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Ps=null),Up(n),t=t.stateNode,Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Sl,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=Wt.T,s=ge.p,ge.p=2,Wt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{Wt.T=t,ge.p=s}}(Cr&3)!==0&&Gu(),Oi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===pp?al++:(al=0,pp=e):al=0,Il(0,!1)}}function ex(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Rl(t)))}function Gu(e){return j_(),$_(),tx(),nx(e)}function nx(){if(un!==5)return!1;var e=Bs,t=fp;fp=0;var n=Up(Cr),i=Wt.T,s=ge.p;try{ge.p=32>n?32:n,Wt.T=null,n=dp,dp=null;var a=Bs,r=Cr;if(un=0,Br=Bs=null,Cr=0,(xe&6)!==0)throw Error(rt(331));var o=xe;if(xe|=4,G_(a.current),F_(a,a.current,r,n),xe=o,Il(0,!1),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Sl,a)}catch{}return!0}finally{ge.p=s,Wt.T=i,ex(e,t)}}function xv(e,t,n){t=ii(n,t),t=op(e.stateNode,t,2),e=Os(e,t,2),e!==null&&(El(e,2),Oi(e))}function Re(e,t,n){if(e.tag===3)xv(e,e,n);else for(;t!==null;){if(t.tag===3){xv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ps===null||!Ps.has(i))){e=ii(n,e),n=__(2),i=Os(t,n,2),i!==null&&(x_(n,i,t,e),El(i,2),Oi(i));break}}t=t.return}}function wd(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Lb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(cm=!0,s.add(n),e=Bb.bind(null,e,t,n),t.then(e,e))}function Bb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,De===e&&(ce&n)===n&&(ke===4||ke===3&&(ce&62914560)===ce&&300>Li()-hm?(xe&2)===0&&zr(e,0):um|=n,Pr===ce&&(Pr=0)),Oi(e)}function ix(e,t){t===0&&(t=jv()),e=Gr(e,t),e!==null&&(El(e,t),Oi(e))}function zb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ix(e,n)}function Fb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(rt(314))}i!==null&&i.delete(t),ix(e,n)}function Hb(e,t){return Rp(e,t)}var Mu=null,lr=null,gp=!1,Su=!1,Cd=!1,_a=0;function Oi(e){e!==lr&&e.next===null&&(lr===null?Mu=lr=e:lr=lr.next=e),Su=!0,gp||(gp=!0,Gb())}function Il(e,t){if(!Cd&&Su){Cd=!0;do for(var n=!1,i=Mu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Gn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mv(i,a))}else a=ce,a=Du(i,i===De?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||bl(i,a)||(n=!0,Mv(i,a));i=i.next}while(n);Cd=!1}}function Vb(){sx()}function sx(){Su=gp=!1;var e=0;_a!==0&&(Zb()&&(e=_a),_a=0);for(var t=Li(),n=null,i=Mu;i!==null;){var s=i.next,a=ax(i,t);a===0?(i.next=null,n===null?Mu=s:n.next=s,s===null&&(lr=n)):(n=i,(e!==0||(a&3)!==0)&&(Su=!0)),i=s}Il(e,!1)}function ax(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Gn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=dS(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=De,n=ce,n=Du(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ed(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||bl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ed(i),Up(n)){case 2:case 8:n=Kv;break;case 32:n=iu;break;case 268435456:n=Jv;break;default:n=iu}return i=rx.bind(null,e),n=Rp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ed(i),e.callbackPriority=2,e.callbackNode=null,2}function rx(e,t){if(un!==0&&un!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gu(!0)&&e.callbackNode!==n)return null;var i=ce;return i=Du(e,e===De?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(q_(e,i,t),ax(e,Li()),e.callbackNode!=null&&e.callbackNode===n?rx.bind(null,e):null)}function Mv(e,t){if(Gu())return null;q_(e,t,!0)}function Gb(){Jb(function(){(xe&6)!==0?Rp(Zv,Vb):sx()})}function dm(){return _a===0&&(_a=Qv()),_a}function Sv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gc(""+e)}function bv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function kb(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Sv((s[Un]||null).action),r=i.submitter;r&&(t=(t=r[Un]||null)?Sv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Uu("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(_a!==0){var l=r?bv(s,r):new FormData(s);ap(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?bv(s,r):new FormData(s),ap(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Pc=0;Pc<Yd.length;Pc++)Bc=Yd[Pc],Ev=Bc.toLowerCase(),Tv=Bc[0].toUpperCase()+Bc.slice(1),vi(Ev,"on"+Tv);var Bc,Ev,Tv,Pc;vi(My,"onAnimationEnd");vi(Sy,"onAnimationIteration");vi(by,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(lb,"onTransitionRun");vi(cb,"onTransitionStart");vi(ub,"onTransitionCancel");vi(Ey,"onTransitionEnd");Dr("onMouseEnter",["mouseout","mouseover"]);Dr("onMouseLeave",["mouseout","mouseover"]);Dr("onPointerEnter",["pointerout","pointerover"]);Dr("onPointerLeave",["pointerout","pointerover"]);Ea("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ea("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ea("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ea("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ea("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ea("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pl));function ox(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){mu(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){mu(f)}s.currentTarget=null,a=l}}}}function ne(e,t){var n=t[Hd];n===void 0&&(n=t[Hd]=new Set);var i=e+"__bubble";n.has(i)||(lx(t,e,2,!1),n.add(i))}function Rd(e,t,n){var i=0;t&&(i|=4),lx(n,e,i,t)}var zc="_reactListening"+Math.random().toString(36).slice(2);function pm(e){if(!e[zc]){e[zc]=!0,ny.forEach(function(n){n!=="selectionchange"&&(Xb.has(n)||Rd(n,!1,e),Rd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zc]||(t[zc]=!0,Rd("selectionchange",!1,t))}}function lx(e,t,n,i){switch(xx(t)){case 2:var s=vE;break;case 8:s=yE;break;default:s=ym}n=s.bind(null,t,n,e),s=void 0,!Xd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Dd(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=hr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}uy(function(){var c=a,f=Ip(n),d=[];t:{var h=Ty.get(e);if(h!==void 0){var p=Uu,v=e;switch(e){case"keypress":if(Xc(n)===0)break t;case"keydown":case"keyup":p=HS;break;case"focusin":v="focus",p=cd;break;case"focusout":v="blur",p=cd;break;case"beforeblur":case"afterblur":p=cd;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=U0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=CS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=kS;break;case My:case Sy:case by:p=US;break;case Ey:p=WS;break;case"scroll":case"scrollend":p=AS;break;case"wheel":p=YS;break;case"copy":case"cut":case"paste":p=NS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=N0;break;case"toggle":case"beforetoggle":p=KS}var b=(t&4)!==0,m=!b&&(e==="scroll"||e==="scrollend"),u=b?h!==null?h+"Capture":null:h;b=[];for(var y=c,x;y!==null;){var M=y;if(x=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||x===null||u===null||(M=ll(y,u),M!=null&&b.push(ml(y,M,x))),m)break;y=y.return}0<b.length&&(h=new p(h,v,null,n,f),d.push({event:h,listeners:b}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&n!==kd&&(v=n.relatedTarget||n.fromElement)&&(hr(v)||v[Hr]))break t;if((p||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?hr(v):null,v!==null&&(m=Ml(v),b=v.tag,v!==m||b!==5&&b!==27&&b!==6)&&(v=null)):(p=null,v=c),p!==v)){if(b=U0,M="onMouseLeave",u="onMouseEnter",y="mouse",(e==="pointerout"||e==="pointerover")&&(b=N0,M="onPointerLeave",u="onPointerEnter",y="pointer"),m=p==null?h:Wo(p),x=v==null?h:Wo(v),h=new b(M,y+"leave",p,n,f),h.target=m,h.relatedTarget=x,M=null,hr(f)===c&&(b=new b(u,y+"enter",v,n,f),b.target=x,b.relatedTarget=m,M=b),m=M,p&&v)e:{for(b=p,u=v,y=0,x=b;x;x=ar(x))y++;for(x=0,M=u;M;M=ar(M))x++;for(;0<y-x;)b=ar(b),y--;for(;0<x-y;)u=ar(u),x--;for(;y--;){if(b===u||u!==null&&b===u.alternate)break e;b=ar(b),u=ar(u)}b=null}else b=null;p!==null&&Av(d,h,p,b,!1),v!==null&&m!==null&&Av(d,m,v,b,!0)}}t:{if(h=c?Wo(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var _=B0;else if(P0(h))if(gy)_=ab;else{_=ib;var T=nb}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&Np(c.elementType)&&(_=B0):_=sb;if(_&&(_=_(e,c))){my(d,_,n,f);break t}T&&T(e,h,c),e==="focusout"&&c&&h.type==="number"&&c.memoizedProps.value!=null&&Gd(h,"number",h.value)}switch(T=c?Wo(c):window,e){case"focusin":(P0(T)||T.contentEditable==="true")&&(pr=T,Wd=c,Ko=null);break;case"focusout":Ko=Wd=pr=null;break;case"mousedown":qd=!0;break;case"contextmenu":case"mouseup":case"dragend":qd=!1,V0(d,n,f);break;case"selectionchange":if(ob)break;case"keydown":case"keyup":V0(d,n,f)}var C;if(Bp)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else dr?dy(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(fy&&n.locale!=="ko"&&(dr||U!=="onCompositionStart"?U==="onCompositionEnd"&&dr&&(C=hy()):(Ds=f,Op="value"in Ds?Ds.value:Ds.textContent,dr=!0)),T=bu(c,U),0<T.length&&(U=new L0(U,e,null,n,f),d.push({event:U,listeners:T}),C?U.data=C:(C=py(n),C!==null&&(U.data=C)))),(C=QS?jS(e,n):$S(e,n))&&(U=bu(c,"onBeforeInput"),0<U.length&&(T=new L0("onBeforeInput","beforeinput",null,n,f),d.push({event:T,listeners:U}),T.data=C)),kb(d,e,c,n,f)}ox(d,t)})}function ml(e,t,n){return{instance:e,listener:t,currentTarget:n}}function bu(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=ll(e,n),s!=null&&i.unshift(ml(e,s,a)),s=ll(e,t),s!=null&&i.push(ml(e,s,a))),e.tag===3)return i;e=e.return}return[]}function ar(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Av(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=ll(n,a),c!=null&&r.unshift(ml(n,c,l))):s||(c=ll(n,a),c!=null&&r.push(ml(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Wb=/\r\n?/g,qb=/\u0000|\uFFFD/g;function wv(e){return(typeof e=="string"?e:""+e).replace(Wb,`
`).replace(qb,"")}function cx(e,t){return t=wv(t),wv(e)===t}function ku(){}function be(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ur(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ur(e,""+i);break;case"className":wc(e,"class",i);break;case"tabIndex":wc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":wc(e,n,i);break;case"style":cy(e,i,a);break;case"data":if(t!=="object"){wc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Gc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Gc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ku);break;case"onScroll":i!=null&&ne("scroll",e);break;case"onScrollEnd":i!=null&&ne("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Gc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ne("beforetoggle",e),ne("toggle",e),Vc(e,"popover",i);break;case"xlinkActuate":ki(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ki(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ki(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ki(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ki(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ki(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ki(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ki(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ki(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Vc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=ES.get(n)||n,Vc(e,n,i))}}function vp(e,t,n,i,s,a){switch(n){case"style":cy(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(rt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(rt(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ur(e,i):(typeof i=="number"||typeof i=="bigint")&&Ur(e,""+i);break;case"onScroll":i!=null&&ne("scroll",e);break;case"onScrollEnd":i!=null&&ne("scrollend",e);break;case"onClick":i!=null&&(e.onclick=ku);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!iy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[Un]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Vc(e,n,i)}}}function hn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ne("error",e),ne("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":ne("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(rt(137,t));break;default:be(e,t,i,f,n,null)}}ry(e,a,o,l,c,r,s,!1),su(e);return;case"select":ne("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Sr(e,!!i,t,!1):n!=null&&Sr(e,!!i,n,!0);return;case"textarea":ne("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(rt(91));break;default:be(e,t,r,o,n,null)}ly(e,i,s,a),su(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:be(e,t,l,i,n,null)}return;case"dialog":ne("beforetoggle",e),ne("toggle",e),ne("cancel",e),ne("close",e);break;case"iframe":case"object":ne("load",e);break;case"video":case"audio":for(i=0;i<pl.length;i++)ne(pl[i],e);break;case"image":ne("error",e),ne("load",e);break;case"details":ne("toggle",e);break;case"embed":case"source":case"link":ne("error",e),ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(rt(137,t));default:be(e,t,c,i,n,null)}return;default:if(Np(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&vp(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}function Yb(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||be(e,t,p,null,i,d)}}for(var h in i){var p=i[h];if(d=n[h],i.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":f=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(rt(137,t));break;default:p!==d&&be(e,t,h,p,i,d)}}Vd(e,r,o,l,c,f,a,s);return;case"select":p=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":h=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=p,h!=null?Sr(e,!!n,h,!1):!!i!=!!n&&(t!=null?Sr(e,!!n,t,!0):Sr(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":h=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(rt(91));break;default:s!==a&&be(e,t,r,s,i,a)}oy(e,h,p);return;case"option":for(var v in n)if(h=n[v],n.hasOwnProperty(v)&&h!=null&&!i.hasOwnProperty(v))switch(v){case"selected":e.selected=!1;break;default:be(e,t,v,null,i,h)}for(l in i)if(h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null))switch(l){case"selected":e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:be(e,t,l,h,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)h=n[b],n.hasOwnProperty(b)&&h!=null&&!i.hasOwnProperty(b)&&be(e,t,b,null,i,h);for(c in i)if(h=i[c],p=n[c],i.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(rt(137,t));break;default:be(e,t,c,h,i,p)}return;default:if(Np(t)){for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!==void 0&&!i.hasOwnProperty(m)&&vp(e,t,m,void 0,i,h);for(f in i)h=i[f],p=n[f],!i.hasOwnProperty(f)||h===p||h===void 0&&p===void 0||vp(e,t,f,h,i,p);return}}for(var u in n)h=n[u],n.hasOwnProperty(u)&&h!=null&&!i.hasOwnProperty(u)&&be(e,t,u,null,i,h);for(d in i)h=i[d],p=n[d],!i.hasOwnProperty(d)||h===p||h==null&&p==null||be(e,t,d,h,i,p)}var yp=null,_p=null;function Eu(e){return e.nodeType===9?e:e.ownerDocument}function Cv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ux(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function xp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ud=null;function Zb(){var e=window.event;return e&&e.type==="popstate"?e===Ud?!1:(Ud=e,!0):(Ud=null,!1)}var hx=typeof setTimeout=="function"?setTimeout:void 0,Kb=typeof clearTimeout=="function"?clearTimeout:void 0,Rv=typeof Promise=="function"?Promise:void 0,Jb=typeof queueMicrotask=="function"?queueMicrotask:typeof Rv<"u"?function(e){return Rv.resolve(null).then(e).catch(Qb)}:hx;function Qb(e){setTimeout(function(){throw e})}function Ws(e){return e==="head"}function Dv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&rl(r.documentElement),n&2&&rl(r.body),n&4)for(n=r.head,rl(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Tl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),xl(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);xl(t)}function Mp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Mp(n),Lp(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function jb(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Tl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=gi(e.nextSibling),e===null)break}return null}function $b(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=gi(e.nextSibling),e===null))return null;return e}function Sp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function tE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function gi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var bp=null;function Uv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function fx(e,t,n){switch(t=Eu(n),e){case"html":if(e=t.documentElement,!e)throw Error(rt(452));return e;case"head":if(e=t.head,!e)throw Error(rt(453));return e;case"body":if(e=t.body,!e)throw Error(rt(454));return e;default:throw Error(rt(451))}}function rl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Lp(e)}var ri=new Map,Lv=new Set;function Tu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ss=ge.d;ge.d={f:eE,r:nE,D:iE,C:sE,L:aE,m:rE,X:lE,S:oE,M:cE};function eE(){var e=ss.f(),t=Hu();return e||t}function nE(e){var t=Vr(e);t!==null&&t.tag===5&&t.type==="form"?a_(t):ss.r(e)}var Xr=typeof document>"u"?null:document;function dx(e,t,n){var i=Xr;if(i&&typeof t=="string"&&t){var s=ni(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Lv.has(s)||(Lv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function iE(e){ss.D(e),dx("dns-prefetch",e,null)}function sE(e,t){ss.C(e,t),dx("preconnect",e,t)}function aE(e,t,n){ss.L(e,t,n);var i=Xr;if(i&&e&&t){var s='link[rel="preload"][as="'+ni(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ni(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ni(n.imageSizes)+'"]')):s+='[href="'+ni(e)+'"]';var a=s;switch(t){case"style":a=Fr(e);break;case"script":a=Wr(e)}ri.has(a)||(e=Ue({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ri.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Ol(a))||t==="script"&&i.querySelector(Pl(a))||(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function rE(e,t){ss.m(e,t);var n=Xr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ni(i)+'"][href="'+ni(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Wr(e)}if(!ri.has(a)&&(e=Ue({rel:"modulepreload",href:e},t),ri.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Pl(a)))return}i=n.createElement("link"),hn(i,"link",e),sn(i),n.head.appendChild(i)}}}function oE(e,t,n){ss.S(e,t,n);var i=Xr;if(i&&e){var s=Mr(i).hoistableStyles,a=Fr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Ol(a)))o.loading=5;else{e=Ue({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ri.get(a))&&mm(e,n);var l=r=i.createElement("link");sn(l),hn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Qc(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function lE(e,t){ss.X(e,t);var n=Xr;if(n&&e){var i=Mr(n).hoistableScripts,s=Wr(e),a=i.get(s);a||(a=n.querySelector(Pl(s)),a||(e=Ue({src:e,async:!0},t),(t=ri.get(s))&&gm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function cE(e,t){ss.M(e,t);var n=Xr;if(n&&e){var i=Mr(n).hoistableScripts,s=Wr(e),a=i.get(s);a||(a=n.querySelector(Pl(s)),a||(e=Ue({src:e,async:!0,type:"module"},t),(t=ri.get(s))&&gm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Nv(e,t,n,i){var s=(s=Ns.current)?Tu(s):null;if(!s)throw Error(rt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Fr(n.href),n=Mr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Fr(n.href);var a=Mr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Ol(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ri.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ri.set(e,n),a||uE(s,e,n,r.state))),t&&i===null)throw Error(rt(528,""));return r}if(t&&i!==null)throw Error(rt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Wr(n),n=Mr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(rt(444,e))}}function Fr(e){return'href="'+ni(e)+'"'}function Ol(e){return'link[rel="stylesheet"]['+e+"]"}function px(e){return Ue({},e,{"data-precedence":e.precedence,precedence:null})}function uE(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),hn(t,"link",n),sn(t),e.head.appendChild(t))}function Wr(e){return'[src="'+ni(e)+'"]'}function Pl(e){return"script[async]"+e}function Iv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ni(n.href)+'"]');if(i)return t.instance=i,sn(i),i;var s=Ue({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),sn(i),hn(i,"style",s),Qc(i,n.precedence,e),t.instance=i;case"stylesheet":s=Fr(n.href);var a=e.querySelector(Ol(s));if(a)return t.state.loading|=4,t.instance=a,sn(a),a;i=px(n),(s=ri.get(s))&&mm(i,s),a=(e.ownerDocument||e).createElement("link"),sn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",i),t.state.loading|=4,Qc(a,n.precedence,e),t.instance=a;case"script":return a=Wr(n.src),(s=e.querySelector(Pl(a)))?(t.instance=s,sn(s),s):(i=n,(s=ri.get(a))&&(i=Ue({},n),gm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),sn(s),hn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(rt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Qc(i,n.precedence,e));return t.instance}function Qc(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function mm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function gm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var jc=null;function Ov(e,t,n){if(jc===null){var i=new Map,s=jc=new Map;s.set(n,i)}else s=jc,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Tl]||a[dn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Pv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function hE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function mx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var gl=null;function fE(){}function dE(e,t,n){if(gl===null)throw Error(rt(475));var i=gl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=Fr(n.href),a=e.querySelector(Ol(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Au.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,sn(a);return}a=e.ownerDocument||e,n=px(n),(s=ri.get(s))&&mm(n,s),a=a.createElement("link"),sn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Au.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function pE(){if(gl===null)throw Error(rt(475));var e=gl;return e.stylesheets&&e.count===0&&Ep(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Ep(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Au(){if(this.count--,this.count===0){if(this.stylesheets)Ep(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var wu=null;function Ep(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wu=new Map,t.forEach(mE,e),wu=null,Au.call(e))}function mE(e,t){if(!(t.state.loading&4)){var n=wu.get(e);if(n)var i=n.get(null);else{n=new Map,wu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Au.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var vl={$$typeof:Yi,Provider:null,Consumer:null,_currentValue:da,_currentValue2:da,_threadCount:0};function gE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nd(0),this.hiddenUpdates=nd(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function gx(e,t,n,i,s,a,r,o,l,c,f,d){return e=new gE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Hn(3,null,null,t),e.current=a,a.stateNode=e,t=Xp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},qp(a),e}function vx(e){return e?(e=vr,e):vr}function yx(e,t,n,i,s,a){s=vx(s),i.context===null?i.context=s:i.pendingContext=s,i=Is(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Os(e,i,t),n!==null&&(Xn(n,e,t),jo(n,e,t))}function Bv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function vm(e,t){Bv(e,t),(e=e.alternate)&&Bv(e,t)}function _x(e){if(e.tag===13){var t=Gr(e,67108864);t!==null&&Xn(t,e,67108864),vm(e,67108864)}}var Cu=!0;function vE(e,t,n,i){var s=Wt.T;Wt.T=null;var a=ge.p;try{ge.p=2,ym(e,t,n,i)}finally{ge.p=a,Wt.T=s}}function yE(e,t,n,i){var s=Wt.T;Wt.T=null;var a=ge.p;try{ge.p=8,ym(e,t,n,i)}finally{ge.p=a,Wt.T=s}}function ym(e,t,n,i){if(Cu){var s=Tp(i);if(s===null)Dd(e,t,i,Ru,n),zv(e,i);else if(xE(s,e,t,n,i))i.stopPropagation();else if(zv(e,i),t&4&&-1<_E.indexOf(e)){for(;s!==null;){var a=Vr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ua(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Gn(r);o.entanglements[1]|=l,r&=~l}Oi(a),(xe&6)===0&&(_u=Li()+500,Il(0,!1))}}break;case 13:o=Gr(a,2),o!==null&&Xn(o,a,2),Hu(),vm(a,2)}if(a=Tp(i),a===null&&Dd(e,t,i,Ru,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Dd(e,t,i,null,n)}}function Tp(e){return e=Ip(e),_m(e)}var Ru=null;function _m(e){if(Ru=null,e=hr(e),e!==null){var t=Ml(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Xv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ru=e,null}function xx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(rS()){case Zv:return 2;case Kv:return 8;case iu:case oS:return 32;case Jv:return 268435456;default:return 32}default:return 32}}var Ap=!1,zs=null,Fs=null,Hs=null,yl=new Map,_l=new Map,Cs=[],_E="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zv(e,t){switch(e){case"focusin":case"focusout":zs=null;break;case"dragenter":case"dragleave":Fs=null;break;case"mouseover":case"mouseout":Hs=null;break;case"pointerover":case"pointerout":yl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":_l.delete(t.pointerId)}}function Vo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Vr(t),t!==null&&_x(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function xE(e,t,n,i,s){switch(t){case"focusin":return zs=Vo(zs,e,t,n,i,s),!0;case"dragenter":return Fs=Vo(Fs,e,t,n,i,s),!0;case"mouseover":return Hs=Vo(Hs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return yl.set(a,Vo(yl.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,_l.set(a,Vo(_l.get(a)||null,e,t,n,i,s)),!0}return!1}function Mx(e){var t=hr(e.target);if(t!==null){var n=Ml(t);if(n!==null){if(t=n.tag,t===13){if(t=Xv(n),t!==null){e.blockedOn=t,mS(e.priority,function(){if(n.tag===13){var i=kn();i=Dp(i);var s=Gr(n,i);s!==null&&Xn(s,n,i),vm(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $c(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Tp(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);kd=i,n.target.dispatchEvent(i),kd=null}else return t=Vr(n),t!==null&&_x(t),e.blockedOn=n,!1;t.shift()}return!0}function Fv(e,t,n){$c(e)&&n.delete(t)}function ME(){Ap=!1,zs!==null&&$c(zs)&&(zs=null),Fs!==null&&$c(Fs)&&(Fs=null),Hs!==null&&$c(Hs)&&(Hs=null),yl.forEach(Fv),_l.forEach(Fv)}function Fc(e,t){e.blockedOn===t&&(e.blockedOn=null,Ap||(Ap=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,ME)))}var Hc=null;function Hv(e){Hc!==e&&(Hc=e,$e.unstable_scheduleCallback($e.unstable_NormalPriority,function(){Hc===e&&(Hc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(_m(i||n)===null)continue;break}var a=Vr(n);a!==null&&(e.splice(t,3),t-=3,ap(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function xl(e){function t(l){return Fc(l,e)}zs!==null&&Fc(zs,e),Fs!==null&&Fc(Fs,e),Hs!==null&&Fc(Hs,e),yl.forEach(t),_l.forEach(t);for(var n=0;n<Cs.length;n++){var i=Cs[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Cs.length&&(n=Cs[0],n.blockedOn===null);)Mx(n),n.blockedOn===null&&Cs.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Un]||null;if(typeof a=="function")r||Hv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Un]||null)o=r.formAction;else if(_m(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Hv(n)}}}function xm(e){this._internalRoot=e}Xu.prototype.render=xm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(rt(409));var n=t.current,i=kn();yx(n,i,e,t,null,null)};Xu.prototype.unmount=xm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yx(e.current,2,null,e,null,null),Hu(),t[Hr]=null}};function Xu(e){this._internalRoot=e}Xu.prototype.unstable_scheduleHydration=function(e){if(e){var t=ey();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Cs.length&&t!==0&&t<Cs[n].priority;n++);Cs.splice(n,0,e),n===0&&Mx(e)}};var Vv=Gv.version;if(Vv!=="19.1.1")throw Error(rt(527,Vv,"19.1.1"));ge.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(rt(188)):(e=Object.keys(e).join(","),Error(rt(268,e)));return e=$M(t),e=e!==null?Wv(e):null,e=e===null?null:e.stateNode,e};var SE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:Wt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Go=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Go.isDisabled&&Go.supportsFiber))try{Sl=Go.inject(SE),Vn=Go}catch{}var Go;Wu.createRoot=function(e,t){if(!kv(e))throw Error(rt(299));var n=!1,i="",s=g_,a=v_,r=y_,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=gx(e,1,!1,null,null,n,i,s,a,r,o,null),e[Hr]=t.current,pm(e),new xm(t)};Wu.hydrateRoot=function(e,t,n){if(!kv(e))throw Error(rt(299));var i=!1,s="",a=g_,r=v_,o=y_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=gx(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=vx(null),n=t.current,i=kn(),i=Dp(i),s=Is(i),s.callback=null,Os(n,s,i),n=i,t.current.lanes=n,El(t,n),Oi(t),e[Hr]=t.current,pm(e),new Xu(t)};Wu.version="19.1.1"});var Tx=ys((rR,Ex)=>{"use strict";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(e){console.error(e)}}bx(),Ex.exports=Sx()});var ut=Xg(_c()),AM=Xg(Tx());var qx=0,Qm=1,Yx=2;var jm=1,Zx=2,hi=3,hs=0,wn=1,Nn=2,ps=0,Ia=1,$m=2,tg=3,eg=4,Kx=5,ta=100,Jx=101,Qx=102,jx=103,$x=104,t1=200,e1=201,n1=202,i1=203,hh=204,fh=205,s1=206,a1=207,r1=208,o1=209,l1=210,c1=211,u1=212,h1=213,f1=214,Ih=0,Oh=1,Ph=2,Oa=3,Bh=4,zh=5,Fh=6,Hh=7,Vh=0,d1=1,p1=2,ms=0,m1=1,g1=2,v1=3,y1=4,_1=5,x1=6,M1=7;var ng=300,Ha=301,Va=302,Gh=303,kh=304,lc=306,dh=1e3,$s=1001,ph=1002,ci=1003,S1=1004;var cc=1005;var Si=1006,Xh=1007;var aa=1008;var Ei=1009,ig=1010,sg=1011,mo=1012,Wh=1013,ra=1014,zi=1015,go=1016,qh=1017,Yh=1018,vo=1020,ag=35902,rg=35899,og=1021,lg=1022,fi=1023,ro=1026,yo=1027,cg=1028,Zh=1029,ug=1030,Kh=1031;var Jh=1033,uc=33776,hc=33777,fc=33778,dc=33779,Qh=35840,jh=35841,$h=35842,tf=35843,ef=36196,nf=37492,sf=37496,af=37808,rf=37809,of=37810,lf=37811,cf=37812,uf=37813,hf=37814,ff=37815,df=37816,pf=37817,mf=37818,gf=37819,vf=37820,yf=37821,_f=36492,xf=36494,Mf=36495,Sf=36283,bf=36284,Ef=36285,Tf=36286;var kl=2300,mh=2301,uh=2302,km=2400,Xm=2401,Wm=2402;var b1=3200,E1=3201;var hg=0,T1=1,gs="",Tn="srgb",Pa="srgb-linear",Xl="linear",Me="srgb";var La=7680;var qm=519,A1=512,w1=513,C1=514,fg=515,R1=516,D1=517,U1=518,L1=519,Ym=35044,dg=35048;var pg="300 es",Mi=2e3,Wl=2001;var fs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ax=1234567,Vl=Math.PI/180,oo=180/Math.PI;function _o(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function mg(e,t){return(e%t+t)%t}function bE(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function EE(e,t,n){return e!==t?(n-e)/(t-e):0}function Gl(e,t,n){return(1-n)*e+n*t}function TE(e,t,n,i){return Gl(e,t,1-Math.exp(-n*i))}function AE(e,t=1){return t-Math.abs(mg(e,t*2)-t)}function wE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function CE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function RE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function DE(e,t){return e+Math.random()*(t-e)}function UE(e){return e*(.5-Math.random())}function LE(e){e!==void 0&&(Ax=e);let t=Ax+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function NE(e){return e*Vl}function IE(e){return e*oo}function OE(e){return(e&e-1)===0&&e!==0}function PE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function BE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function zE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),d=a((t-i)/2),h=r((t-i)/2),p=a((i-t)/2),v=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*d,l*h,o*c);break;case"YZY":e.set(l*h,o*f,l*d,o*c);break;case"ZXZ":e.set(l*d,l*h,o*f,o*c);break;case"XZX":e.set(o*f,l*v,l*p,o*c);break;case"YXY":e.set(l*p,o*f,l*v,o*c);break;case"ZYZ":e.set(l*v,l*p,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function so(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function En(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var gg={DEG2RAD:Vl,RAD2DEG:oo,generateUUID:_o,clamp:re,euclideanModulo:mg,mapLinear:bE,inverseLerp:EE,lerp:Gl,damp:TE,pingpong:AE,smoothstep:wE,smootherstep:CE,randInt:RE,randFloat:DE,randFloatSpread:UE,seededRandom:LE,degToRad:NE,radToDeg:IE,isPowerOfTwo:OE,ceilPowerOfTwo:PE,floorPowerOfTwo:BE,setQuaternionFromProperEuler:zE,normalize:En,denormalize:so},ue=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ds=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],h=a[r+0],p=a[r+1],v=a[r+2],b=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d;return}if(o===1){t[n+0]=h,t[n+1]=p,t[n+2]=v,t[n+3]=b;return}if(d!==b||l!==h||c!==p||f!==v){let m=1-o,u=l*h+c*p+f*v+d*b,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let _=Math.sqrt(x),T=Math.atan2(_,u*y);m=Math.sin(m*T)/_,o=Math.sin(o*T)/_}let M=o*y;if(l=l*m+h*M,c=c*m+p*M,f=f*m+v*M,d=d*m+b*M,m===1-o){let _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=a[r],h=a[r+1],p=a[r+2],v=a[r+3];return t[n]=o*v+f*d+l*p-c*h,t[n+1]=l*v+f*h+c*d-o*p,t[n+2]=c*v+f*p+o*h-l*d,t[n+3]=f*v-o*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(a/2),h=l(i/2),p=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=h*f*d+c*p*v,this._y=c*p*d-h*f*v,this._z=c*f*v+h*p*d,this._w=c*f*d-h*p*v;break;case"YXZ":this._x=h*f*d+c*p*v,this._y=c*p*d-h*f*v,this._z=c*f*v-h*p*d,this._w=c*f*d+h*p*v;break;case"ZXY":this._x=h*f*d-c*p*v,this._y=c*p*d+h*f*v,this._z=c*f*v+h*p*d,this._w=c*f*d-h*p*v;break;case"ZYX":this._x=h*f*d-c*p*v,this._y=c*p*d+h*f*v,this._z=c*f*v-h*p*d,this._w=c*f*d+h*p*v;break;case"YZX":this._x=h*f*d+c*p*v,this._y=c*p*d+h*f*v,this._z=c*f*v-h*p*d,this._w=c*f*d-h*p*v;break;case"XZY":this._x=h*f*d-c*p*v,this._y=c*p*d-h*f*v,this._z=c*f*v+h*p*d,this._w=c*f*d+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-n)*f)/c,h=Math.sin(n*f)/c;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(wx.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(wx.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*f,this.y=i+l*f+o*c-a*d,this.z=s+l*d+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mm.copy(this).projectOnVector(t),this.sub(Mm)}reflect(t){return this.sub(Mm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mm=new Y,wx=new ds,Kt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],h=i[2],p=i[5],v=i[8],b=s[0],m=s[3],u=s[6],y=s[1],x=s[4],M=s[7],_=s[2],T=s[5],C=s[8];return a[0]=r*b+o*y+l*_,a[3]=r*m+o*x+l*T,a[6]=r*u+o*M+l*C,a[1]=c*b+f*y+d*_,a[4]=c*m+f*x+d*T,a[7]=c*u+f*M+d*C,a[2]=h*b+p*y+v*_,a[5]=h*m+p*x+v*T,a[8]=h*u+p*M+v*C,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*r-o*c,h=o*l-f*a,p=c*a-r*l,v=n*d+i*h+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return t[0]=d*b,t[1]=(s*c-f*i)*b,t[2]=(o*i-s*r)*b,t[3]=h*b,t[4]=(f*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=p*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Sm.makeScale(t,n)),this}rotate(t){return this.premultiply(Sm.makeRotation(-t)),this}translate(t,n){return this.premultiply(Sm.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sm=new Kt;function vg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ql(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function N1(){let e=ql("canvas");return e.style.display="block",e}var Cx={};function lo(e){e in Cx||(Cx[e]=!0,console.warn(e))}function I1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Rx=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dx=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FE(){let e={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Me&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Xl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Pa]:{primaries:t,whitePoint:i,transfer:Xl,toXYZ:Rx,fromXYZ:Dx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Rx,fromXYZ:Dx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),e}var he=FE();function us(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ao(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var qr,gh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qr===void 0&&(qr=ql("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ql("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=us(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(us(n[i]/255)*255):n[i]=us(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},HE=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HE++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(bm(s[r].image)):a.push(bm(s[r]))}else a=bm(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function bm(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?gh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var VE=0,Em=new Y,Zn=class e extends fs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=$s,s=$s,a=Si,r=aa,o=fi,l=Ei,c=e.DEFAULT_ANISOTROPY,f=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=_o(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Em).x}get height(){return this.source.getSize(Em).y}get depth(){return this.source.getSize(Em).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ng)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case $s:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case $s:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=ng;Zn.DEFAULT_ANISOTROPY=1;var Ve=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],p=l[5],v=l[9],b=l[2],m=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,M=(p+1)/2,_=(u+1)/2,T=(f+h)/4,C=(d+b)/4,U=(v+m)/4;return x>M&&x>_?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=T/i,a=C/i):M>_?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=T/s,a=U/s):_<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(_),i=C/a,s=U/a),this.set(i,s,a,n),this}let y=Math.sqrt((m-v)*(m-v)+(d-b)*(d-b)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-b)/y,this.z=(h-f)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends fs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Zn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends vh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Yl=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yh=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class{constructor(t=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,yi):yi.fromBufferAttribute(a,r),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qu.copy(i.boundingBox)),qu.applyMatrix4(t.matrixWorld),this.union(qu)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bl),Yu.subVectors(this.max,Bl),Yr.subVectors(t.a,Bl),Zr.subVectors(t.b,Bl),Kr.subVectors(t.c,Bl),qs.subVectors(Zr,Yr),Ys.subVectors(Kr,Zr),Ca.subVectors(Yr,Kr);let n=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Ca.z,Ca.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Ca.z,0,-Ca.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Ca.y,Ca.x,0];return!Tm(n,Yr,Zr,Kr,Yu)||(n=[1,0,0,0,1,0,0,0,1],!Tm(n,Yr,Zr,Kr,Yu))?!1:(Zu.crossVectors(qs,Ys),n=[Zu.x,Zu.y,Zu.z],Tm(n,Yr,Zr,Kr,Yu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],yi=new Y,qu=new ea,Yr=new Y,Zr=new Y,Kr=new Y,qs=new Y,Ys=new Y,Ca=new Y,Bl=new Y,Yu=new Y,Zu=new Y,Ra=new Y;function Tm(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ra.fromArray(e,a);let o=s.x*Math.abs(Ra.x)+s.y*Math.abs(Ra.y)+s.z*Math.abs(Ra.z),l=t.dot(Ra),c=n.dot(Ra),f=i.dot(Ra);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var GE=new ea,zl=new Y,Am=new Y,uo=class{constructor(t=new Y,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):GE.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zl.subVectors(t,this.center);let n=zl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(zl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Am.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zl.copy(t.center).add(Am)),this.expandByPoint(zl.copy(t.center).sub(Am))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rs=new Y,wm=new Y,Ku=new Y,Zs=new Y,Cm=new Y,Ju=new Y,Rm=new Y,_h=class{constructor(t=new Y,n=new Y(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=rs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,n),rs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){wm.copy(t).add(n).multiplyScalar(.5),Ku.copy(n).sub(t).normalize(),Zs.copy(this.origin).sub(wm);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Ku),o=Zs.dot(this.direction),l=-Zs.dot(Ku),c=Zs.lengthSq(),f=Math.abs(1-r*r),d,h,p,v;if(f>0)if(d=r*l-o,h=r*o-l,v=a*f,d>=0)if(h>=-v)if(h<=v){let b=1/f;d*=b,h*=b,p=d*(d+r*h+2*o)+h*(r*d+h+2*l)+c}else h=a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h=-a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+h*(h+2*l)+c);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wm).addScaledVector(Ku,h),p}intersectSphere(t,n){rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,n,i,s,a){Cm.subVectors(n,t),Ju.subVectors(i,t),Rm.crossVectors(Cm,Ju);let r=this.direction.dot(Rm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Zs.subVectors(this.origin,t);let l=o*this.direction.dot(Ju.crossVectors(Zs,Ju));if(l<0)return null;let c=o*this.direction.dot(Cm.cross(Zs));if(c<0||l+c>r)return null;let f=-o*Zs.dot(Rm);return f<0?null:this.at(f/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class e{constructor(t,n,i,s,a,r,o,l,c,f,d,h,p,v,b,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,d,h,p,v,b,m)}set(t,n,i,s,a,r,o,l,c,f,d,h,p,v,b,m){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=h,u[3]=p,u[7]=v,u[11]=b,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),a=1/Jr.setFromMatrixColumn(t,1).length(),r=1/Jr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let h=r*f,p=r*d,v=o*f,b=o*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=p+v*c,n[5]=h-b*c,n[9]=-o*l,n[2]=b-h*c,n[6]=v+p*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*f,p=l*d,v=c*f,b=c*d;n[0]=h+b*o,n[4]=v*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*f,n[9]=-o,n[2]=p*o-v,n[6]=b+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*f,p=l*d,v=c*f,b=c*d;n[0]=h-b*o,n[4]=-r*d,n[8]=v+p*o,n[1]=p+v*o,n[5]=r*f,n[9]=b-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*f,p=r*d,v=o*f,b=o*d;n[0]=l*f,n[4]=v*c-p,n[8]=h*c+b,n[1]=l*d,n[5]=b*c+h,n[9]=p*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,v=o*l,b=o*c;n[0]=l*f,n[4]=b-h*d,n[8]=v*d+p,n[1]=d,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*d+v,n[10]=h-b*d}else if(t.order==="XZY"){let h=r*l,p=r*c,v=o*l,b=o*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=h*d+b,n[5]=r*f,n[9]=p*d-v,n[2]=v*d-p,n[6]=o*f,n[10]=b*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kE,t,XE)}lookAt(t,n,i){let s=this.elements;return qn.subVectors(t,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ks.crossVectors(i,qn),Ks.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ks.crossVectors(i,qn)),Ks.normalize(),Qu.crossVectors(qn,Ks),s[0]=Ks.x,s[4]=Qu.x,s[8]=qn.x,s[1]=Ks.y,s[5]=Qu.y,s[9]=qn.y,s[2]=Ks.z,s[6]=Qu.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],h=i[9],p=i[13],v=i[2],b=i[6],m=i[10],u=i[14],y=i[3],x=i[7],M=i[11],_=i[15],T=s[0],C=s[4],U=s[8],A=s[12],S=s[1],D=s[5],P=s[9],V=s[13],k=s[2],Q=s[6],j=s[10],ot=s[14],W=s[3],Mt=s[7],Et=s[11],vt=s[15];return a[0]=r*T+o*S+l*k+c*W,a[4]=r*C+o*D+l*Q+c*Mt,a[8]=r*U+o*P+l*j+c*Et,a[12]=r*A+o*V+l*ot+c*vt,a[1]=f*T+d*S+h*k+p*W,a[5]=f*C+d*D+h*Q+p*Mt,a[9]=f*U+d*P+h*j+p*Et,a[13]=f*A+d*V+h*ot+p*vt,a[2]=v*T+b*S+m*k+u*W,a[6]=v*C+b*D+m*Q+u*Mt,a[10]=v*U+b*P+m*j+u*Et,a[14]=v*A+b*V+m*ot+u*vt,a[3]=y*T+x*S+M*k+_*W,a[7]=y*C+x*D+M*Q+_*Mt,a[11]=y*U+x*P+M*j+_*Et,a[15]=y*A+x*V+M*ot+_*vt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],p=t[14],v=t[3],b=t[7],m=t[11],u=t[15];return v*(+a*l*d-s*c*d-a*o*h+i*c*h+s*o*p-i*l*p)+b*(+n*l*p-n*c*h+a*r*h-s*r*p+s*c*f-a*l*f)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*f-i*c*f)+u*(-s*o*f-n*l*d+n*o*h+s*r*d-i*r*h+i*l*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],p=t[11],v=t[12],b=t[13],m=t[14],u=t[15],y=d*m*c-b*h*c+b*l*p-o*m*p-d*l*u+o*h*u,x=v*h*c-f*m*c-v*l*p+r*m*p+f*l*u-r*h*u,M=f*b*c-v*d*c+v*o*p-r*b*p-f*o*u+r*d*u,_=v*d*l-f*b*l-v*o*h+r*b*h+f*o*m-r*d*m,T=n*y+i*x+s*M+a*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=y*C,t[1]=(b*h*a-d*m*a-b*s*p+i*m*p+d*s*u-i*h*u)*C,t[2]=(o*m*a-b*l*a+b*s*c-i*m*c-o*s*u+i*l*u)*C,t[3]=(d*l*a-o*h*a-d*s*c+i*h*c+o*s*p-i*l*p)*C,t[4]=x*C,t[5]=(f*m*a-v*h*a+v*s*p-n*m*p-f*s*u+n*h*u)*C,t[6]=(v*l*a-r*m*a-v*s*c+n*m*c+r*s*u-n*l*u)*C,t[7]=(r*h*a-f*l*a+f*s*c-n*h*c-r*s*p+n*l*p)*C,t[8]=M*C,t[9]=(v*d*a-f*b*a-v*i*p+n*b*p+f*i*u-n*d*u)*C,t[10]=(r*b*a-v*o*a+v*i*c-n*b*c-r*i*u+n*o*u)*C,t[11]=(f*o*a-r*d*a-f*i*c+n*d*c+r*i*p-n*o*p)*C,t[12]=_*C,t[13]=(f*b*s-v*d*s+v*i*h-n*b*h-f*i*m+n*d*m)*C,t[14]=(v*o*s-r*b*s-v*i*l+n*b*l+r*i*m-n*o*m)*C,t[15]=(r*d*s-f*o*s+f*i*l-n*d*l-r*i*h+n*o*h)*C,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,d=o+o,h=a*c,p=a*f,v=a*d,b=r*f,m=r*d,u=o*d,y=l*c,x=l*f,M=l*d,_=i.x,T=i.y,C=i.z;return s[0]=(1-(b+u))*_,s[1]=(p+M)*_,s[2]=(v-x)*_,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(h+u))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(v+x)*C,s[9]=(m-y)*C,s[10]=(1-(h+b))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=Jr.set(s[0],s[1],s[2]).length(),r=Jr.set(s[4],s[5],s[6]).length(),o=Jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);let c=1/a,f=1/r,d=1/o;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=f,_i.elements[5]*=f,_i.elements[6]*=f,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,n.setFromRotationMatrix(_i),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Mi,l=!1){let c=this.elements,f=2*a/(n-t),d=2*a/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),v,b;if(l)v=a/(r-a),b=r*a/(r-a);else if(o===Mi)v=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Wl)v=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Mi,l=!1){let c=this.elements,f=2/(n-t),d=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),v,b;if(l)v=1/(r-a),b=r/(r-a);else if(o===Mi)v=-2/(r-a),b=-(r+a)/(r-a);else if(o===Wl)v=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Jr=new Y,_i=new qe,kE=new Y(0,0,0),XE=new Y(1,1,1),Ks=new Y,Qu=new Y,qn=new Y,Ux=new qe,Lx=new ds,bi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Ux.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ux,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Lx.setFromEuler(this),this.setFromQuaternion(Lx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Zl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},WE=0,Nx=new Y,Qr=new ds,os=new qe,ju=new Y,Fl=new Y,qE=new Y,YE=new ds,Ix=new Y(1,0,0),Ox=new Y(0,1,0),Px=new Y(0,0,1),Bx={type:"added"},ZE={type:"removed"},jr={type:"childadded",child:null},Dm={type:"childremoved",child:null},An=class e extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:WE++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new bi,i=new ds,s=new Y(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Kt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Qr.setFromAxisAngle(t,n),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,n){return Qr.setFromAxisAngle(t,n),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(Ix,t)}rotateY(t){return this.rotateOnAxis(Ox,t)}rotateZ(t){return this.rotateOnAxis(Px,t)}translateOnAxis(t,n){return Nx.copy(t).applyQuaternion(this.quaternion),this.position.add(Nx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ix,t)}translateY(t){return this.translateOnAxis(Ox,t)}translateZ(t){return this.translateOnAxis(Px,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?ju.copy(t):ju.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Fl,ju,this.up):os.lookAt(ju,Fl,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(os),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bx),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(ZE),Dm.child=t,this.dispatchEvent(Dm),Dm.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bx),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,t,qE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,YE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),d=r(t.shapes),h=r(t.skeletons),p=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new Y(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new Y,ls=new Y,Um=new Y,cs=new Y,$r=new Y,to=new Y,zx=new Y,Lm=new Y,Nm=new Y,Im=new Y,Om=new Ve,Pm=new Ve,Bm=new Ve,js=class e{constructor(t=new Y,n=new Y,i=new Y){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),xi.subVectors(t,n),s.cross(xi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){xi.subVectors(s,n),ls.subVectors(i,n),Um.subVectors(t,n);let r=xi.dot(xi),o=xi.dot(ls),l=xi.dot(Um),c=ls.dot(ls),f=ls.dot(Um),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let h=1/d,p=(c*l-o*f)*h,v=(r*f-o*l)*h;return a.set(1-p-v,v,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,cs.x),l.addScaledVector(r,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Om.setScalar(0),Pm.setScalar(0),Bm.setScalar(0),Om.fromBufferAttribute(t,n),Pm.fromBufferAttribute(t,i),Bm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Om,a.x),r.addScaledVector(Pm,a.y),r.addScaledVector(Bm,a.z),r}static isFrontFacing(t,n,i,s){return xi.subVectors(i,n),ls.subVectors(t,n),xi.cross(ls).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),xi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;$r.subVectors(s,i),to.subVectors(a,i),Lm.subVectors(t,i);let l=$r.dot(Lm),c=to.dot(Lm);if(l<=0&&c<=0)return n.copy(i);Nm.subVectors(t,s);let f=$r.dot(Nm),d=to.dot(Nm);if(f>=0&&d<=f)return n.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0)return r=l/(l-f),n.copy(i).addScaledVector($r,r);Im.subVectors(t,a);let p=$r.dot(Im),v=to.dot(Im);if(v>=0&&p<=v)return n.copy(a);let b=p*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(to,o);let m=f*v-p*d;if(m<=0&&d-f>=0&&p-v>=0)return zx.subVectors(a,s),o=(d-f)/(d-f+(p-v)),n.copy(s).addScaledVector(zx,o);let u=1/(m+b+h);return r=b*u,o=h*u,n.copy(i).addScaledVector($r,r).addScaledVector(to,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},$u={h:0,s:0,l:0};function zm(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ee=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=he.workingColorSpace){return this.r=t,this.g=n,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=he.workingColorSpace){if(t=mg(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=zm(r,a,t+1/3),this.g=zm(r,a,t),this.b=zm(r,a,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,n=Tn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Tn){let i=O1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return he.workingToColorSpace(gn.copy(this),t),Math.round(re(gn.r*255,0,255))*65536+Math.round(re(gn.g*255,0,255))*256+Math.round(re(gn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=he.workingColorSpace){he.workingToColorSpace(gn.copy(this),n);let i=gn.r,s=gn.g,a=gn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=f<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=he.workingColorSpace){return he.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Tn){he.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,s=gn.b;return t!==Tn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Js),this.setHSL(Js.h+t,Js.s+n,Js.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Js),t.getHSL($u);let i=Gl(Js.h,$u.h,n),s=Gl(Js.s,$u.s,n),a=Gl(Js.l,$u.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ee;ee.NAMES=O1;var KE=0,na=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=Ia,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=fh,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hh&&(i.blendSrc=this.blendSrc),this.blendDst!==fh&&(i.blendDst=this.blendDst),this.blendEquation!==ta&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==La&&(i.stencilFail=this.stencilFail),this.stencilZFail!==La&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==La&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kl=class extends na{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new Y,th=new ue,JE=0,yn=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Ym,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)th.fromBufferAttribute(this,n),th.applyMatrix3(t),this.setXY(n,th.x,th.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix3(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix4(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyNormalMatrix(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.transformDirection(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=so(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=En(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=so(n,this.array)),n}setX(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=so(n,this.array)),n}setY(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=so(n,this.array)),n}setZ(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=so(n,this.array)),n}setW(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array),a=En(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ym&&(t.usage=this.usage),t}};var Jl=class extends yn{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ql=class extends yn{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var li=class extends yn{constructor(t,n,i){super(new Float32Array(t),n,i)}},QE=0,oi=new qe,Fm=new An,eo=new Y,Yn=new ea,Hl=new ea,on=new Y,ui=class e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:QE++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?Ql:Jl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,n,i){return oi.makeTranslation(t,n,i),this.applyMatrix4(oi),this}scale(t,n,i){return oi.makeScale(t,n,i),this.applyMatrix4(oi),this}lookAt(t){return Fm.lookAt(t),Fm.updateMatrix(),this.applyMatrix4(Fm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new li(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Hl.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Yn.min,Hl.min),Yn.expandByPoint(on),on.addVectors(Yn.max,Hl.max),Yn.expandByPoint(on)):(Yn.expandByPoint(Hl.min),Yn.expandByPoint(Hl.max))}Yn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)on.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(on));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)on.fromBufferAttribute(o,c),l&&(eo.fromBufferAttribute(t,c),on.add(eo)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new Y,l[U]=new Y;let c=new Y,f=new Y,d=new Y,h=new ue,p=new ue,v=new ue,b=new Y,m=new Y;function u(U,A,S){c.fromBufferAttribute(i,U),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,S),h.fromBufferAttribute(a,U),p.fromBufferAttribute(a,A),v.fromBufferAttribute(a,S),f.sub(c),d.sub(c),p.sub(h),v.sub(h);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(b.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[U].add(b),o[A].add(b),o[S].add(b),l[U].add(m),l[A].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,A=y.length;U<A;++U){let S=y[U],D=S.start,P=S.count;for(let V=D,k=D+P;V<k;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let x=new Y,M=new Y,_=new Y,T=new Y;function C(U){_.fromBufferAttribute(s,U),T.copy(_);let A=o[U];x.copy(A),x.sub(_.multiplyScalar(_.dot(A))).normalize(),M.crossVectors(T,A);let D=M.dot(l[U])<0?-1:1;r.setXYZW(U,x.x,x.y,x.z,D)}for(let U=0,A=y.length;U<A;++U){let S=y[U],D=S.start,P=S.count;for(let V=D,k=D+P;V<k;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new Y,a=new Y,r=new Y,o=new Y,l=new Y,c=new Y,f=new Y,d=new Y;if(t)for(let h=0,p=t.count;h<p;h+=3){let v=t.getX(h+0),b=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,m),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),f.subVectors(r,a),d.subVectors(s,a),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),p=0,v=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*f;for(let u=0;u<f;u++)h[v++]=c[p++]}return new yn(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],d=a[c];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fx=new qe,Da=new _h,eh=new uo,Hx=new Y,nh=new Y,ih=new Y,sh=new Y,Hm=new Y,ah=new Y,Vx=new Y,rh=new Y,_n=class extends An{constructor(t=new ui,n=new Kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){ah.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],d=a[l];f!==0&&(Hm.fromBufferAttribute(d,t),r?ah.addScaledVector(Hm,f):ah.addScaledVector(Hm.sub(n),f))}n.add(ah)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eh.copy(i.boundingSphere),eh.applyMatrix4(a),Da.copy(t.ray).recast(t.near),!(eh.containsPoint(Da.origin)===!1&&(Da.intersectSphere(eh,Hx)===null||Da.origin.distanceToSquared(Hx)>(t.far-t.near)**2))&&(Fx.copy(a).invert(),Da.copy(t.ray).applyMatrix4(Fx),!(i.boundingBox!==null&&Da.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Da)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,b=h.length;v<b;v++){let m=h[v],u=r[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,_=x;M<_;M+=3){let T=o.getX(M),C=o.getX(M+1),U=o.getX(M+2);s=oh(this,u,t,i,c,f,d,T,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=v,u=b;m<u;m+=3){let y=o.getX(m),x=o.getX(m+1),M=o.getX(m+2);s=oh(this,r,t,i,c,f,d,y,x,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,b=h.length;v<b;v++){let m=h[v],u=r[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,_=x;M<_;M+=3){let T=M,C=M+1,U=M+2;s=oh(this,u,t,i,c,f,d,T,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=v,u=b;m<u;m+=3){let y=m,x=m+1,M=m+2;s=oh(this,r,t,i,c,f,d,y,x,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function jE(e,t,n,i,s,a,r,o){let l;if(t.side===wn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===hs,o),l===null)return null;rh.copy(o),rh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rh);return c<n.near||c>n.far?null:{distance:c,point:rh.clone(),object:e}}function oh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,nh),e.getVertexPosition(l,ih),e.getVertexPosition(c,sh);let f=jE(e,t,n,i,nh,ih,sh,Vx);if(f){let d=new Y;js.getBarycoord(Vx,nh,ih,sh,d),s&&(f.uv=js.getInterpolatedAttribute(s,o,l,c,d,new ue)),a&&(f.uv1=js.getInterpolatedAttribute(a,o,l,c,d,new ue)),r&&(f.normal=js.getInterpolatedAttribute(r,o,l,c,d,new Y),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Y,materialIndex:0};js.getNormal(nh,ih,sh,h.normal),f.face=h,f.barycoord=d}return f}var ho=class e extends ui{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],d=[],h=0,p=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(f,3)),this.setAttribute("uv",new li(d,2));function v(b,m,u,y,x,M,_,T,C,U,A){let S=M/C,D=_/U,P=M/2,V=_/2,k=T/2,Q=C+1,j=U+1,ot=0,W=0,Mt=new Y;for(let Et=0;Et<j;Et++){let vt=Et*D-V;for(let qt=0;qt<Q;qt++){let Ft=qt*S-P;Mt[b]=Ft*y,Mt[m]=vt*x,Mt[u]=k,c.push(Mt.x,Mt.y,Mt.z),Mt[b]=0,Mt[m]=0,Mt[u]=T>0?1:-1,f.push(Mt.x,Mt.y,Mt.z),d.push(qt/C),d.push(1-Et/U),ot+=1}}for(let Et=0;Et<U;Et++)for(let vt=0;vt<C;vt++){let qt=h+vt+Q*Et,Ft=h+vt+Q*(Et+1),jt=h+(vt+1)+Q*(Et+1),Yt=h+(vt+1)+Q*Et;l.push(qt,Ft,Yt),l.push(Ft,jt,Yt),W+=6}o.addGroup(p,W,A),p+=W,h+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ga(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function xn(e){let t={};for(let n=0;n<e.length;n++){let i=Ga(e[n]);for(let s in i)t[s]=i[s]}return t}function $E(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var P1={clone:Ga,merge:xn},tT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends na{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tT,this.fragmentShader=eT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ga(t.uniforms),this.uniformsGroups=$E(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},jl=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new Y,Gx=new ue,kx=new ue,vn=class extends jl{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,n){return this.getViewBounds(t,Gx,kx),n.subVectors(kx,Gx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},no=-90,io=1,xh=class extends An{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(no,io,t,n);s.layers=this.layers,this.add(s);let a=new vn(no,io,t,n);a.layers=this.layers,this.add(a);let r=new vn(no,io,t,n);r.layers=this.layers,this.add(r);let o=new vn(no,io,t,n);o.layers=this.layers,this.add(o);let l=new vn(no,io,t,n);l.layers=this.layers,this.add(l);let c=new vn(no,io,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(n,f),t.setRenderTarget(d,h,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},$l=class extends Zn{constructor(t=[],n=Ha,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mh=class extends Bi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $l(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ho(5,5,5),a=new Kn({name:"CubemapFromEquirect",uniforms:Ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ps});a.uniforms.tEquirect.value=n;let r=new _n(s,a),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Si),new xh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Na=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},nT={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let m=n.getJointPose(b,i),u=this._getHandJoint(c,b);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&h>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nT)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Na;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ba=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Vm=new Y,iT=new Y,sT=new Kt,Pi=class{constructor(t=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Vm.subVectors(i,n).cross(iT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Vm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||sT.getNormalMatrix(t),s=this.coplanarPoint(Vm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ua=new uo,aT=new ue(.5,.5),lh=new Y,po=class{constructor(t=new Pi,n=new Pi,i=new Pi,s=new Pi,a=new Pi,r=new Pi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Mi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],d=a[5],h=a[6],p=a[7],v=a[8],b=a[9],m=a[10],u=a[11],y=a[12],x=a[13],M=a[14],_=a[15];if(s[0].setComponents(c-r,p-f,u-v,_-y).normalize(),s[1].setComponents(c+r,p+f,u+v,_+y).normalize(),s[2].setComponents(c+o,p+d,u+b,_+x).normalize(),s[3].setComponents(c-o,p-d,u-b,_-x).normalize(),i)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,u-m,_-M).normalize();else if(s[4].setComponents(c-l,p-h,u-m,_-M).normalize(),n===Mi)s[5].setComponents(c+l,p+h,u+m,_+M).normalize();else if(n===Wl)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ua.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ua)}intersectsSprite(t){Ua.center.set(0,0,0);let n=aT.distanceTo(t.center);return Ua.radius=.7071067811865476+n,Ua.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ua)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(lh.x=s.normal.x>0?t.max.x:t.min.x,lh.y=s.normal.y>0?t.max.y:t.min.y,lh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tc=class extends Zn{constructor(t,n,i=ra,s,a,r,o=ci,l=ci,c,f=ro,d=1){if(f!==ro&&f!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ec=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var nc=class e extends ui{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=n/l,p=[],v=[],b=[],m=[];for(let u=0;u<f;u++){let y=u*h-r;for(let x=0;x<c;x++){let M=x*d-a;v.push(M,-y,0),b.push(0,0,1),m.push(x/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let x=y+c*u,M=y+c*(u+1),_=y+1+c*(u+1),T=y+1+c*u;p.push(x,M,T),p.push(M,_,T)}this.setIndex(p),this.setAttribute("position",new li(v,3)),this.setAttribute("normal",new li(b,3)),this.setAttribute("uv",new li(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var ic=class extends na{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hg,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sh=class extends na{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends na{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ch(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function rT(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var za=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eh=class extends za{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:km,endingEnd:km}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xm:a=t,o=2*n-i;break;case Wm:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xm:r=t,l=2*i-n;break;case Wm:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,v=(i-n)/(s-n),b=v*v,m=b*v,u=-h*m+2*h*b-h*v,y=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*v+1,x=(-1-p)*m+(1.5+p)*b+.5*v,M=p*m-p*b;for(let _=0;_!==o;++_)a[_]=u*r[f+_]+y*r[c+_]+x*r[l+_]+M*r[d+_];return a}},Th=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),d=1-f;for(let h=0;h!==o;++h)a[h]=r[c+h]*d+r[l+h]*f;return a}},Ah=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ch(n,this.TimeBufferType),this.values=ch(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ch(t.times,Array),values:ch(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case kl:n=this.InterpolantFactoryMethodDiscrete;break;case mh:n=this.InterpolantFactoryMethodLinear;break;case uh:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kl;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&rT(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let v=0;v!==i;++v){let b=n[d+v];if(b!==n[h+v]||b!==n[p+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,h=r*i;for(let p=0;p!==i;++p)n[h+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=mh;var ia=class extends Jn{constructor(t,n,i){super(t,n,i)}};ia.prototype.ValueTypeName="bool";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=kl;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};wh.prototype.ValueTypeName="color";var Ch=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Ch.prototype.ValueTypeName="number";var Rh=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)ds.slerpFlat(a,0,r,c-o,r,c,l);return a}},sc=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}};sc.prototype.ValueTypeName="quaternion";sc.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Jn{constructor(t,n,i){super(t,n,i)}};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=kl;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Dh.prototype.ValueTypeName="vector";var Uh=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],v=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},B1=new Uh,Lh=class{constructor(t){this.manager=t!==void 0?t:B1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=class extends An{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var Gm=new qe,Xx=new Y,Wx=new Y,Zm=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Xx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xx),Wx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Wx),n.updateMatrixWorld(),Gm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gm,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fa=class extends jl{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Km=class extends Zm{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends ac{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Km}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},oc=class extends ac{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Nh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _g="\\[\\]\\.:\\/",oT=new RegExp("["+_g+"]","g"),xg="[^"+_g+"]",lT="[^"+_g.replace("\\.","")+"]",cT=/((?:WC+[\/:])*)/.source.replace("WC",xg),uT=/(WCOD+)?/.source.replace("WCOD",lT),hT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xg),fT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xg),dT=new RegExp("^"+cT+uT+hT+fT+"$"),pT=["material","materials","bones","map"],Jm=class{constructor(t,n,i){let s=i||Le.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Le=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oT,"")}static parseTrackName(t){let n=dT.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);pT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Jm;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oR=new Float32Array(1);function Mg(e,t,n,i){let s=mT(i);switch(n){case og:return e*t;case cg:return e*t/s.components*s.byteLength;case Zh:return e*t/s.components*s.byteLength;case ug:return e*t*2/s.components*s.byteLength;case Kh:return e*t*2/s.components*s.byteLength;case lg:return e*t*3/s.components*s.byteLength;case fi:return e*t*4/s.components*s.byteLength;case Jh:return e*t*4/s.components*s.byteLength;case uc:case hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fc:case dc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jh:case tf:return Math.max(e,16)*Math.max(t,8)/4;case Qh:case $h:return Math.max(e,8)*Math.max(t,8)/2;case ef:case nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case of:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case cf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case uf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ff:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case df:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _f:case xf:case Mf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sf:case bf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ef:case Tf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function mT(e){switch(e){case Ei:case ig:return{byteLength:1,components:1};case mo:case sg:case go:return{byteLength:2,components:1};case qh:case Yh:return{byteLength:2,components:4};case ra:case Wh:case zi:return{byteLength:4,components:1};case ag:case rg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function oM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function vT(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,d=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,f);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){let v=d[h],b=d[p];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++h,d[h]=b)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){let b=d[p];e.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var yT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_T=`#ifdef USE_ALPHAHASH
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
#endif`,xT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ST=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ET=`#ifdef USE_AOMAP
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
#endif`,TT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AT=`#ifdef USE_BATCHING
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
#endif`,wT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UT=`#ifdef USE_IRIDESCENCE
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
#endif`,LT=`#ifdef USE_BUMPMAP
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,BT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,FT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,HT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,VT=`#define PI 3.141592653589793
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
} // validated`,GT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kT=`vec3 transformedNormal = objectNormal;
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
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZT="gl_FragColor = linearToOutputTexel( gl_FragColor );",KT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tA=`#ifdef USE_ENVMAP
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
#endif`,eA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aA=`#ifdef USE_GRADIENTMAP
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
}`,rA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cA=`uniform bool receiveShadow;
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
#endif`,uA=`#ifdef USE_ENVMAP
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
#endif`,hA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mA=`PhysicalMaterial material;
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
#endif`,gA=`struct PhysicalMaterial {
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
}`,vA=`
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
#endif`,yA=`#if defined( RE_IndirectDiffuse )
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
#endif`,_A=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,MA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wA=`#if defined( USE_POINTS_UV )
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
#endif`,CA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,LA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NA=`#ifdef USE_MORPHTARGETS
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
#endif`,IA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,HA=`#ifdef USE_NORMALMAP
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
#endif`,VA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,YA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,KA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ew=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nw=`float getShadowMask() {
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
}`,iw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sw=`#ifdef USE_SKINNING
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
#endif`,aw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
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
#endif`,ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#ifdef USE_TRANSMISSION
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yw=`uniform sampler2D t2D;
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
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bw=`#include <common>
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
}`,Ew=`#if DEPTH_PACKING == 3200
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
}`,Tw=`#define DISTANCE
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
}`,Aw=`#define DISTANCE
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
}`,ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rw=`uniform float scale;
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
}`,Dw=`uniform vec3 diffuse;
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
}`,Uw=`#include <common>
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
}`,Lw=`uniform vec3 diffuse;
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
}`,Nw=`#define LAMBERT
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
}`,Iw=`#define LAMBERT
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
}`,Ow=`#define MATCAP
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
}`,Pw=`#define MATCAP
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
}`,Bw=`#define NORMAL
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
}`,zw=`#define NORMAL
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
}`,Fw=`#define PHONG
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
}`,Hw=`#define PHONG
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
}`,Vw=`#define STANDARD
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
}`,Gw=`#define STANDARD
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
}`,kw=`#define TOON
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
}`,Xw=`#define TOON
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
}`,Ww=`uniform float size;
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
}`,qw=`uniform vec3 diffuse;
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
}`,Yw=`#include <common>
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
}`,Zw=`uniform vec3 color;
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
}`,Kw=`uniform float rotation;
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
}`,Jw=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:yT,alphahash_pars_fragment:_T,alphamap_fragment:xT,alphamap_pars_fragment:MT,alphatest_fragment:ST,alphatest_pars_fragment:bT,aomap_fragment:ET,aomap_pars_fragment:TT,batching_pars_vertex:AT,batching_vertex:wT,begin_vertex:CT,beginnormal_vertex:RT,bsdfs:DT,iridescence_fragment:UT,bumpmap_pars_fragment:LT,clipping_planes_fragment:NT,clipping_planes_pars_fragment:IT,clipping_planes_pars_vertex:OT,clipping_planes_vertex:PT,color_fragment:BT,color_pars_fragment:zT,color_pars_vertex:FT,color_vertex:HT,common:VT,cube_uv_reflection_fragment:GT,defaultnormal_vertex:kT,displacementmap_pars_vertex:XT,displacementmap_vertex:WT,emissivemap_fragment:qT,emissivemap_pars_fragment:YT,colorspace_fragment:ZT,colorspace_pars_fragment:KT,envmap_fragment:JT,envmap_common_pars_fragment:QT,envmap_pars_fragment:jT,envmap_pars_vertex:$T,envmap_physical_pars_fragment:uA,envmap_vertex:tA,fog_vertex:eA,fog_pars_vertex:nA,fog_fragment:iA,fog_pars_fragment:sA,gradientmap_pars_fragment:aA,lightmap_pars_fragment:rA,lights_lambert_fragment:oA,lights_lambert_pars_fragment:lA,lights_pars_begin:cA,lights_toon_fragment:hA,lights_toon_pars_fragment:fA,lights_phong_fragment:dA,lights_phong_pars_fragment:pA,lights_physical_fragment:mA,lights_physical_pars_fragment:gA,lights_fragment_begin:vA,lights_fragment_maps:yA,lights_fragment_end:_A,logdepthbuf_fragment:xA,logdepthbuf_pars_fragment:MA,logdepthbuf_pars_vertex:SA,logdepthbuf_vertex:bA,map_fragment:EA,map_pars_fragment:TA,map_particle_fragment:AA,map_particle_pars_fragment:wA,metalnessmap_fragment:CA,metalnessmap_pars_fragment:RA,morphinstance_vertex:DA,morphcolor_vertex:UA,morphnormal_vertex:LA,morphtarget_pars_vertex:NA,morphtarget_vertex:IA,normal_fragment_begin:OA,normal_fragment_maps:PA,normal_pars_fragment:BA,normal_pars_vertex:zA,normal_vertex:FA,normalmap_pars_fragment:HA,clearcoat_normal_fragment_begin:VA,clearcoat_normal_fragment_maps:GA,clearcoat_pars_fragment:kA,iridescence_pars_fragment:XA,opaque_fragment:WA,packing:qA,premultiplied_alpha_fragment:YA,project_vertex:ZA,dithering_fragment:KA,dithering_pars_fragment:JA,roughnessmap_fragment:QA,roughnessmap_pars_fragment:jA,shadowmap_pars_fragment:$A,shadowmap_pars_vertex:tw,shadowmap_vertex:ew,shadowmask_pars_fragment:nw,skinbase_vertex:iw,skinning_pars_vertex:sw,skinning_vertex:aw,skinnormal_vertex:rw,specularmap_fragment:ow,specularmap_pars_fragment:lw,tonemapping_fragment:cw,tonemapping_pars_fragment:uw,transmission_fragment:hw,transmission_pars_fragment:fw,uv_pars_fragment:dw,uv_pars_vertex:pw,uv_vertex:mw,worldpos_vertex:gw,background_vert:vw,background_frag:yw,backgroundCube_vert:_w,backgroundCube_frag:xw,cube_vert:Mw,cube_frag:Sw,depth_vert:bw,depth_frag:Ew,distanceRGBA_vert:Tw,distanceRGBA_frag:Aw,equirect_vert:ww,equirect_frag:Cw,linedashed_vert:Rw,linedashed_frag:Dw,meshbasic_vert:Uw,meshbasic_frag:Lw,meshlambert_vert:Nw,meshlambert_frag:Iw,meshmatcap_vert:Ow,meshmatcap_frag:Pw,meshnormal_vert:Bw,meshnormal_frag:zw,meshphong_vert:Fw,meshphong_frag:Hw,meshphysical_vert:Vw,meshphysical_frag:Gw,meshtoon_vert:kw,meshtoon_frag:Xw,points_vert:Ww,points_frag:qw,shadow_vert:Yw,shadow_frag:Zw,sprite_vert:Kw,sprite_frag:Jw},wt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Fi={basic:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:xn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:xn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:xn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:xn([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:xn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:xn([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:xn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:xn([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:xn([wt.common,wt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:xn([wt.lights,wt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Fi.physical={uniforms:xn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Af={r:0,b:0,g:0},ka=new bi,Qw=new qe;function jw(e,t,n,i,s,a,r){let o=new ee(0),l=a===!0?0:1,c,f,d=null,h=0,p=null;function v(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?n:t).get(M)),M}function b(x){let M=!1,_=v(x);_===null?u(o,l):_&&_.isColor&&(u(_,1),M=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(x,M){let _=v(M);_&&(_.isCubeTexture||_.mapping===lc)?(f===void 0&&(f=new _n(new ho(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Ga(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ka.copy(M.backgroundRotation),ka.x*=-1,ka.y*=-1,ka.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ka.y*=-1,ka.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(ka)),f.material.toneMapped=he.getTransfer(_.colorSpace)!==Me,(d!==_||h!==_.version||p!==e.toneMapping)&&(f.material.needsUpdate=!0,d=_,h=_.version,p=e.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new _n(new nc(2,2),new Kn({name:"BackgroundMaterial",uniforms:Ga(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=he.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,p=e.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,M){x.getRGB(Af,yg(e)),i.buffers.color.setClear(Af.r,Af.g,Af.b,M,r)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(o,l)},render:b,addToRenderList:m,dispose:y}}function $w(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(S,D,P,V,k){let Q=!1,j=d(V,P,D);a!==j&&(a=j,c(a.object)),Q=p(S,V,P,k),Q&&v(S,V,P,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,M(S,D,P,V),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function f(S){return e.deleteVertexArray(S)}function d(S,D,P){let V=P.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let Q=k[D.id];Q===void 0&&(Q={},k[D.id]=Q);let j=Q[V];return j===void 0&&(j=h(l()),Q[V]=j),j}function h(S){let D=[],P=[],V=[];for(let k=0;k<n;k++)D[k]=0,P[k]=0,V[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:V,object:S,attributes:{},index:null}}function p(S,D,P,V){let k=a.attributes,Q=D.attributes,j=0,ot=P.getAttributes();for(let W in ot)if(ot[W].location>=0){let Et=k[W],vt=Q[W];if(vt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),Et===void 0||Et.attribute!==vt||vt&&Et.data!==vt.data)return!0;j++}return a.attributesNum!==j||a.index!==V}function v(S,D,P,V){let k={},Q=D.attributes,j=0,ot=P.getAttributes();for(let W in ot)if(ot[W].location>=0){let Et=Q[W];Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor));let vt={};vt.attribute=Et,Et&&Et.data&&(vt.data=Et.data),k[W]=vt,j++}a.attributes=k,a.attributesNum=j,a.index=V}function b(){let S=a.newAttributes;for(let D=0,P=S.length;D<P;D++)S[D]=0}function m(S){u(S,0)}function u(S,D){let P=a.newAttributes,V=a.enabledAttributes,k=a.attributeDivisors;P[S]=1,V[S]===0&&(e.enableVertexAttribArray(S),V[S]=1),k[S]!==D&&(e.vertexAttribDivisor(S,D),k[S]=D)}function y(){let S=a.newAttributes,D=a.enabledAttributes;for(let P=0,V=D.length;P<V;P++)D[P]!==S[P]&&(e.disableVertexAttribArray(P),D[P]=0)}function x(S,D,P,V,k,Q,j){j===!0?e.vertexAttribIPointer(S,D,P,k,Q):e.vertexAttribPointer(S,D,P,V,k,Q)}function M(S,D,P,V){b();let k=V.attributes,Q=P.getAttributes(),j=D.defaultAttributeValues;for(let ot in Q){let W=Q[ot];if(W.location>=0){let Mt=k[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),Mt!==void 0){let Et=Mt.normalized,vt=Mt.itemSize,qt=t.get(Mt);if(qt===void 0)continue;let Ft=qt.buffer,jt=qt.type,Yt=qt.bytesPerElement,nt=jt===e.INT||jt===e.UNSIGNED_INT||Mt.gpuType===Wh;if(Mt.isInterleavedBufferAttribute){let lt=Mt.data,St=lt.stride,Ht=Mt.offset;if(lt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)u(W.location+Bt,lt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let Bt=0;Bt<W.locationSize;Bt++)x(W.location+Bt,vt/W.locationSize,jt,Et,St*Yt,(Ht+vt/W.locationSize*Bt)*Yt,nt)}else{if(Mt.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)u(W.location+lt,Mt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);e.bindBuffer(e.ARRAY_BUFFER,Ft);for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,vt/W.locationSize,jt,Et,vt*Yt,vt/W.locationSize*lt*Yt,nt)}}else if(j!==void 0){let Et=j[ot];if(Et!==void 0)switch(Et.length){case 2:e.vertexAttrib2fv(W.location,Et);break;case 3:e.vertexAttrib3fv(W.location,Et);break;case 4:e.vertexAttrib4fv(W.location,Et);break;default:e.vertexAttrib1fv(W.location,Et)}}}}y()}function _(){U();for(let S in i){let D=i[S];for(let P in D){let V=D[P];for(let k in V)f(V[k].object),delete V[k];delete D[P]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let D=i[S.id];for(let P in D){let V=D[P];for(let k in V)f(V[k].object),delete V[k];delete D[P]}delete i[S.id]}function C(S){for(let D in i){let P=i[D];if(P[S.id]===void 0)continue;let V=P[S.id];for(let k in V)f(V[k].object),delete V[k];delete P[S.id]}}function U(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function t2(e,t,n){let i;function s(c){i=c}function a(c,f){e.drawArrays(i,c,f),n.update(f,i,1)}function r(c,f,d){d!==0&&(e.drawArraysInstanced(i,c,f,d),n.update(f,i,d))}function o(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let v=0;v<d;v++)p+=f[v];n.update(p,i,1)}function l(c,f,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)r(c[v],f[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,h,0,d);let v=0;for(let b=0;b<d;b++)v+=f[b]*h[b];n.update(v,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function e2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==fi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let U=C===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ei&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zi&&!U)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=v>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:_,maxSamples:T}}function n2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Pi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){n=f(d,h,0)},this.setState=function(d,h,p){let v=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,u=e.get(d);if(!s||v===null||v.length===0||a&&!m)a?f(null):c();else{let y=a?0:i,x=y*4,M=u.clippingState||null;l.value=M,M=f(v,h,x,p);for(let _=0;_!==x;++_)M[_]=n[_];u.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,h,p,v){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let u=p+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,M=p;x!==b;++x,M+=4)r.copy(d[x]).applyMatrix4(y,o),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function i2(e){let t=new WeakMap;function n(r,o){return o===Gh?r.mapping=Ha:o===kh&&(r.mapping=Va),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Gh||o===kh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Mh(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Mo=4,z1=[.125,.215,.35,.446,.526,.582],qa=20,Sg=new Fa,F1=new ee,bg=null,Eg=0,Tg=0,Ag=!1,Wa=(1+Math.sqrt(5))/2,xo=1/Wa,H1=[new Y(-Wa,xo,0),new Y(Wa,xo,0),new Y(-xo,0,Wa),new Y(xo,0,Wa),new Y(0,Wa,-xo),new Y(0,Wa,xo),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],s2=new Y,Rf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=s2}=a;bg=this._renderer.getRenderTarget(),Eg=this._renderer.getActiveCubeFace(),Tg=this._renderer.getActiveMipmapLevel(),Ag=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bg,Eg,Tg),this._renderer.xr.enabled=Ag,t.scissorTest=!1,wf(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ha||t.mapping===Va?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bg=this._renderer.getRenderTarget(),Eg=this._renderer.getActiveCubeFace(),Tg=this._renderer.getActiveMipmapLevel(),Ag=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:go,format:fi,colorSpace:Pa,depthBuffer:!1},s=V1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=V1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a2(a)),this._blurMaterial=r2(a,t,n)}return s}_compileMaterial(t){let n=new _n(this._lodPlanes[0],t);this._renderer.compile(n,Sg)}_sceneToCubeUV(t,n,i,s,a){let l=new vn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(F1),d.toneMapping=ms,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let b=new Kl({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new _n(new ho,b),u=!1,y=t.background;y?y.isColor&&(b.color.copy(y),t.background=null,u=!0):(b.color.copy(F1),u=!0);for(let x=0;x<6;x++){let M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+f[x],a.y,a.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+f[x],a.z)):(l.up.set(0,c[x],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+f[x]));let _=this._cubeSize;wf(s,M*_,x>2?_:0,_,_),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Ha||t.mapping===Va;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=k1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new _n(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;wf(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Sg)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=H1[(s-a-1)%H1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new _n(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*qa-1),b=a/v,m=isFinite(a)?1+Math.floor(f*b):qa;m>qa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qa}`);let u=[],y=0;for(let C=0;C<qa;++C){let U=C/b,A=Math.exp(-U*U/2);u.push(A),C===0?y+=A:C<m&&(y+=2*A)}for(let C=0;C<u.length;C++)u[C]=u[C]/y;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:x}=this;h.dTheta.value=v,h.mipInt.value=x-i;let M=this._sizeLods[s],_=3*M*(s>x-Mo?s-x+Mo:0),T=4*(this._cubeSize-M);wf(n,_,T,3*M,2*M),l.setRenderTarget(n),l.render(d,Sg)}};function a2(e){let t=[],n=[],i=[],s=e,a=e-Mo+1+z1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-Mo?l=z1[r-e+Mo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,d=1+c,h=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,v=6,b=3,m=2,u=1,y=new Float32Array(b*v*p),x=new Float32Array(m*v*p),M=new Float32Array(u*v*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,U=T>2?0:-1,A=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];y.set(A,b*v*T),x.set(h,m*v*T);let S=[T,T,T,T,T,T];M.set(S,u*v*T)}let _=new ui;_.setAttribute("position",new yn(y,b)),_.setAttribute("uv",new yn(x,m)),_.setAttribute("faceIndex",new yn(M,u)),t.push(_),s>Mo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function V1(e,t,n){let i=new Bi(e,t,n);return i.texture.mapping=lc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wf(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function r2(e,t,n){let i=new Float32Array(qa),s=new Y(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:qa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pg(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function G1(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pg(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function k1(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Pg(){return`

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
	`}function o2(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Gh||l===kh,f=l===Ha||l===Va;if(c||f){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return n===null&&(n=new Rf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new Rf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function l2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function c2(e,t,n,i){let s={},a=new WeakMap;function r(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let v in h.attributes)t.remove(h.attributes[v]);h.removeEventListener("dispose",r),delete s[h.id];let p=a.get(h);p&&(t.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,n.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)t.update(h[p],e.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,v=d.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let x=0,M=y.length;x<M;x+=3){let _=y[x+0],T=y[x+1],C=y[x+2];h.push(_,T,T,C,C,_)}}else if(v!==void 0){let y=v.array;b=v.version;for(let x=0,M=y.length/3-1;x<M;x+=3){let _=x+0,T=x+1,C=x+2;h.push(_,T,T,C,C,_)}}else return;let m=new(vg(h)?Ql:Jl)(h,1);m.version=b;let u=a.get(d);u&&t.remove(u),a.set(d,m)}function f(d){let h=a.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function u2(e,t,n){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){e.drawElements(i,p,a,h*r),n.update(p,i,1)}function c(h,p,v){v!==0&&(e.drawElementsInstanced(i,p,a,h*r,v),n.update(p,i,v))}function f(h,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,v);let m=0;for(let u=0;u<v;u++)m+=p[u];n.update(m,i,1)}function d(h,p,v,b){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<h.length;u++)c(h[u]/r,p[u],b[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,b,0,v);let u=0;for(let y=0;y<v;y++)u+=p[y]*b[y];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function h2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function f2(e,t,n){let i=new WeakMap,s=new Ve;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==d){let A=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;p===!0&&(x=1),v===!0&&(x=2),b===!0&&(x=3);let M=o.attributes.position.count*x,_=1;M>t.maxTextureSize&&(_=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*_*4*d),C=new Yl(T,M,_,d);C.type=zi,C.needsUpdate=!0;let U=x*4;for(let S=0;S<d;S++){let D=m[S],P=u[S],V=y[S],k=M*_*4*S;for(let Q=0;Q<D.count;Q++){let j=Q*U;p===!0&&(s.fromBufferAttribute(D,Q),T[k+j+0]=s.x,T[k+j+1]=s.y,T[k+j+2]=s.z,T[k+j+3]=0),v===!0&&(s.fromBufferAttribute(P,Q),T[k+j+4]=s.x,T[k+j+5]=s.y,T[k+j+6]=s.z,T[k+j+7]=0),b===!0&&(s.fromBufferAttribute(V,Q),T[k+j+8]=s.x,T[k+j+9]=s.y,T[k+j+10]=s.z,T[k+j+11]=V.itemSize===4?s.w:1)}}h={count:d,texture:C,size:new ue(M,_)},i.set(o,h),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function d2(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var lM=new Zn,X1=new tc(1,1),cM=new Yl,uM=new yh,hM=new $l,W1=[],q1=[],Y1=new Float32Array(16),Z1=new Float32Array(9),K1=new Float32Array(4);function Eo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=W1[s];if(a===void 0&&(a=new Float32Array(s),W1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function tn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function en(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Df(e,t){let n=q1[t];n===void 0&&(n=new Int32Array(t),q1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function p2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2fv(this.addr,t),en(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(tn(n,t))return;e.uniform3fv(this.addr,t),en(n,t)}}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4fv(this.addr,t),en(n,t)}}function y2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;K1.set(i),e.uniformMatrix2fv(this.addr,!1,K1),en(n,i)}}function _2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;Z1.set(i),e.uniformMatrix3fv(this.addr,!1,Z1),en(n,i)}}function x2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;Y1.set(i),e.uniformMatrix4fv(this.addr,!1,Y1),en(n,i)}}function M2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function S2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2iv(this.addr,t),en(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tn(n,t))return;e.uniform3iv(this.addr,t),en(n,t)}}function E2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4iv(this.addr,t),en(n,t)}}function T2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function A2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2uiv(this.addr,t),en(n,t)}}function w2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tn(n,t))return;e.uniform3uiv(this.addr,t),en(n,t)}}function C2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4uiv(this.addr,t),en(n,t)}}function R2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(X1.compareFunction=fg,a=X1):a=lM,n.setTexture2D(t||a,s)}function D2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||uM,s)}function U2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||hM,s)}function L2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||cM,s)}function N2(e){switch(e){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return v2;case 35674:return y2;case 35675:return _2;case 35676:return x2;case 5124:case 35670:return M2;case 35667:case 35671:return S2;case 35668:case 35672:return b2;case 35669:case 35673:return E2;case 5125:return T2;case 36294:return A2;case 36295:return w2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return R2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return L2}}function I2(e,t){e.uniform1fv(this.addr,t)}function O2(e,t){let n=Eo(t,this.size,2);e.uniform2fv(this.addr,n)}function P2(e,t){let n=Eo(t,this.size,3);e.uniform3fv(this.addr,n)}function B2(e,t){let n=Eo(t,this.size,4);e.uniform4fv(this.addr,n)}function z2(e,t){let n=Eo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function F2(e,t){let n=Eo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function H2(e,t){let n=Eo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function V2(e,t){e.uniform1iv(this.addr,t)}function G2(e,t){e.uniform2iv(this.addr,t)}function k2(e,t){e.uniform3iv(this.addr,t)}function X2(e,t){e.uniform4iv(this.addr,t)}function W2(e,t){e.uniform1uiv(this.addr,t)}function q2(e,t){e.uniform2uiv(this.addr,t)}function Y2(e,t){e.uniform3uiv(this.addr,t)}function Z2(e,t){e.uniform4uiv(this.addr,t)}function K2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||lM,a[r])}function J2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||uM,a[r])}function Q2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||hM,a[r])}function j2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||cM,a[r])}function $2(e){switch(e){case 5126:return I2;case 35664:return O2;case 35665:return P2;case 35666:return B2;case 35674:return z2;case 35675:return F2;case 35676:return H2;case 5124:case 35670:return V2;case 35667:case 35671:return G2;case 35668:case 35672:return k2;case 35669:case 35673:return X2;case 5125:return W2;case 36294:return q2;case 36295:return Y2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return Q2;case 36289:case 36303:case 36311:case 36292:return j2}}var Cg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=N2(n.type)}},Rg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$2(n.type)}},Dg=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},wg=/(\w+)(\])?(\[|\.)?/g;function J1(e,t){e.seq.push(t),e.map[t.id]=t}function tC(e,t,n){let i=e.name,s=i.length;for(wg.lastIndex=0;;){let a=wg.exec(i),r=wg.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){J1(n,c===void 0?new Cg(o,e,t):new Rg(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new Dg(o),J1(n,d)),n=d}}}var So=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);tC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function Q1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var eC=37297,nC=0;function iC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var j1=new Kt;function sC(e){he._getMatrix(j1,he.workingColorSpace,e);let t=`mat3( ${j1.elements.map(n=>n.toFixed(4))} )`;switch(he.getTransfer(e)){case Xl:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+iC(e.getShaderSource(t),o)}else return a}function aC(e,t){let n=sC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function rC(e,t){let n;switch(t){case m1:n="Linear";break;case g1:n="Reinhard";break;case v1:n="Cineon";break;case y1:n="ACESFilmic";break;case x1:n="AgX";break;case M1:n="Neutral";break;case _1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Cf=new Y;function oC(){he.getLuminanceCoefficients(Cf);let e=Cf.x.toFixed(4),t=Cf.y.toFixed(4),n=Cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function cC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function uC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function pc(e){return e!==""}function tM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ug(e){return e.replace(hC,dC)}var fC=new Map;function dC(e,t){let n=Qt[t];if(n===void 0){let i=fC.get(t);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ug(n)}var pC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nM(e){return e.replace(pC,mC)}function mC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function iM(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function gC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===jm?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Zx?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function vC(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ha:case Va:t="ENVMAP_TYPE_CUBE";break;case lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Va:t="ENVMAP_MODE_REFRACTION";break}return t}function _C(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case d1:t="ENVMAP_BLENDING_MIX";break;case p1:t="ENVMAP_BLENDING_ADD";break}return t}function xC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function MC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=gC(n),c=vC(n),f=yC(n),d=_C(n),h=xC(n),p=lC(n),v=cC(a),b=s.createProgram(),m,u,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(pc).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(pc).join(`
`),u.length>0&&(u+=`
`)):(m=[iM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),u=[iM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ms?"#define TONE_MAPPING":"",n.toneMapping!==ms?Qt.tonemapping_pars_fragment:"",n.toneMapping!==ms?rC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,aC("linearToOutputTexel",n.outputColorSpace),oC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pc).join(`
`)),r=Ug(r),r=tM(r,n),r=eM(r,n),o=Ug(o),o=tM(o,n),o=eM(o,n),r=nM(r),o=nM(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===pg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===pg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=y+m+r,M=y+u+o,_=Q1(s,s.VERTEX_SHADER,x),T=Q1(s,s.FRAGMENT_SHADER,M);s.attachShader(b,_),s.attachShader(b,T),n.index0AttributeName!==void 0?s.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function C(D){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(b)||"",V=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(T)||"",Q=P.trim(),j=V.trim(),ot=k.trim(),W=!0,Mt=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(W=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,b,_,T);else{let Et=$1(s,_,"vertex"),vt=$1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Q+`
`+Et+`
`+vt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(j===""||ot==="")&&(Mt=!1);Mt&&(D.diagnostics={runnable:W,programLog:Q,vertexShader:{log:j,prefix:m},fragmentShader:{log:ot,prefix:u}})}s.deleteShader(_),s.deleteShader(T),U=new So(s,b),A=uC(s,b)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,eC)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nC++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=_,this.fragmentShader=T,this}var SC=0,Lg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ng(t),n.set(t,i)),i}},Ng=class{constructor(t){this.id=SC++,this.code=t,this.usedTimes=0}};function bC(e,t,n,i,s,a,r){let o=new Zl,l=new Lg,c=new Set,f=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,D,P,V){let k=P.fog,Q=V.geometry,j=A.isMeshStandardMaterial?P.environment:null,ot=(A.isMeshStandardMaterial?n:t).get(A.envMap||j),W=ot&&ot.mapping===lc?ot.image.height:null,Mt=v[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Et=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,vt=Et!==void 0?Et.length:0,qt=0;Q.morphAttributes.position!==void 0&&(qt=1),Q.morphAttributes.normal!==void 0&&(qt=2),Q.morphAttributes.color!==void 0&&(qt=3);let Ft,jt,Yt,nt;if(Mt){let oe=Fi[Mt];Ft=oe.vertexShader,jt=oe.fragmentShader}else Ft=A.vertexShader,jt=A.fragmentShader,l.update(A),Yt=l.getVertexShaderID(A),nt=l.getFragmentShaderID(A);let lt=e.getRenderTarget(),St=e.state.buffers.depth.getReversed(),Ht=V.isInstancedMesh===!0,Bt=V.isBatchedMesh===!0,Zt=!!A.map,Ne=!!A.matcap,N=!!ot,ve=!!A.aoMap,Gt=!!A.lightMap,Pt=!!A.bumpMap,Rt=!!A.normalMap,fe=!!A.displacementMap,Ut=!!A.emissiveMap,kt=!!A.metalnessMap,Te=!!A.roughnessMap,Se=A.anisotropy>0,R=A.clearcoat>0,E=A.dispersion>0,G=A.iridescence>0,et=A.sheen>0,ct=A.transmission>0,$=Se&&!!A.anisotropyMap,zt=R&&!!A.clearcoatMap,xt=R&&!!A.clearcoatNormalMap,B=R&&!!A.clearcoatRoughnessMap,tt=G&&!!A.iridescenceMap,J=G&&!!A.iridescenceThicknessMap,pt=et&&!!A.sheenColorMap,At=et&&!!A.sheenRoughnessMap,_t=!!A.specularMap,ht=!!A.specularColorMap,Nt=!!A.specularIntensityMap,I=ct&&!!A.transmissionMap,st=ct&&!!A.thicknessMap,yt=!!A.gradientMap,Tt=!!A.alphaMap,at=A.alphaTest>0,it=!!A.alphaHash,Ct=!!A.extensions,Xt=ms;A.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Xt=e.toneMapping);let ye={shaderID:Mt,shaderType:A.type,shaderName:A.name,vertexShader:Ft,fragmentShader:jt,defines:A.defines,customVertexShaderID:Yt,customFragmentShaderID:nt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&V._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&V.instanceColor!==null,instancingMorph:Ht&&V.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:lt===null?e.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Pa,alphaToCoverage:!!A.alphaToCoverage,map:Zt,matcap:Ne,envMap:N,envMapMode:N&&ot.mapping,envMapCubeUVHeight:W,aoMap:ve,lightMap:Gt,bumpMap:Pt,normalMap:Rt,displacementMap:h&&fe,emissiveMap:Ut,normalMapObjectSpace:Rt&&A.normalMapType===T1,normalMapTangentSpace:Rt&&A.normalMapType===hg,metalnessMap:kt,roughnessMap:Te,anisotropy:Se,anisotropyMap:$,clearcoat:R,clearcoatMap:zt,clearcoatNormalMap:xt,clearcoatRoughnessMap:B,dispersion:E,iridescence:G,iridescenceMap:tt,iridescenceThicknessMap:J,sheen:et,sheenColorMap:pt,sheenRoughnessMap:At,specularMap:_t,specularColorMap:ht,specularIntensityMap:Nt,transmission:ct,transmissionMap:I,thicknessMap:st,gradientMap:yt,opaque:A.transparent===!1&&A.blending===Ia&&A.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:it,combine:A.combine,mapUv:Zt&&b(A.map.channel),aoMapUv:ve&&b(A.aoMap.channel),lightMapUv:Gt&&b(A.lightMap.channel),bumpMapUv:Pt&&b(A.bumpMap.channel),normalMapUv:Rt&&b(A.normalMap.channel),displacementMapUv:fe&&b(A.displacementMap.channel),emissiveMapUv:Ut&&b(A.emissiveMap.channel),metalnessMapUv:kt&&b(A.metalnessMap.channel),roughnessMapUv:Te&&b(A.roughnessMap.channel),anisotropyMapUv:$&&b(A.anisotropyMap.channel),clearcoatMapUv:zt&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:xt&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:J&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:At&&b(A.sheenRoughnessMap.channel),specularMapUv:_t&&b(A.specularMap.channel),specularColorMapUv:ht&&b(A.specularColorMap.channel),specularIntensityMapUv:Nt&&b(A.specularIntensityMap.channel),transmissionMapUv:I&&b(A.transmissionMap.channel),thicknessMapUv:st&&b(A.thicknessMap.channel),alphaMapUv:Tt&&b(A.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Rt||Se),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Zt||Tt),fog:!!k,useFog:A.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:qt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Zt&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:Ut&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Nn,flipSided:A.side===wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ct&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&A.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ye.vertexUv1s=c.has(1),ye.vertexUv2s=c.has(2),ye.vertexUv3s=c.has(3),c.clear(),ye}function u(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)S.push(D),S.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(y(S,A),x(S,A),S.push(e.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function x(A,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),A.push(o.mask)}function M(A){let S=v[A.type],D;if(S){let P=Fi[S];D=P1.clone(P.uniforms)}else D=A.uniforms;return D}function _(A,S){let D;for(let P=0,V=f.length;P<V;P++){let k=f[P];if(k.cacheKey===S){D=k,++D.usedTimes;break}}return D===void 0&&(D=new MC(e,S,A,a),f.push(D)),D}function T(A){if(--A.usedTimes===0){let S=f.indexOf(A);f[S]=f[f.length-1],f.pop(),A.destroy()}}function C(A){l.remove(A)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:_,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:U}}function EC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function TC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function sM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function aM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,h,p,v,b,m){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:h,material:p,groupOrder:v,renderOrder:d.renderOrder,z:b,group:m},e[t]=u):(u.id=d.id,u.object=d,u.geometry=h,u.material=p,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=b,u.group=m),t++,u}function o(d,h,p,v,b,m){let u=r(d,h,p,v,b,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,h,p,v,b,m){let u=r(d,h,p,v,b,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,h){n.length>1&&n.sort(d||TC),i.length>1&&i.sort(h||sM),s.length>1&&s.sort(h||sM)}function f(){for(let d=t,h=e.length;d<h;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:f,sort:c}}function AC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new aM,e.set(i,[r])):s>=a.length?(r=new aM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function wC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new Y,color:new ee};break;case"SpotLight":n={position:new Y,direction:new Y,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new ee,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":n={color:new ee,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=n,n}}}function CC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var RC=0;function DC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function UC(e){let t=new wC,n=CC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,a=new qe,r=new qe;function o(c){let f=0,d=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,v=0,b=0,m=0,u=0,y=0,x=0,M=0,_=0,T=0,C=0;c.sort(DC);for(let A=0,S=c.length;A<S;A++){let D=c[A],P=D.color,V=D.intensity,k=D.distance,Q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)f+=P.r*V,d+=P.g*V,h+=P.b*V;else if(D.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(D.sh.coefficients[j],V);C++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ot=D.shadow,W=n.get(D);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=D.shadow.matrix,y++}i.directional[p]=j,p++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(P).multiplyScalar(V),j.distance=k,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[b]=j;let ot=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,ot.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[b]=ot.matrix,D.castShadow){let W=n.get(D);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Q,M++}b++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(P).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=j,m++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let ot=D.shadow,W=n.get(D);W.shadowIntensity=ot.intensity,W.shadowBias=ot.bias,W.shadowNormalBias=ot.normalBias,W.shadowRadius=ot.radius,W.shadowMapSize=ot.mapSize,W.shadowCameraNear=ot.camera.near,W.shadowCameraFar=ot.camera.far,i.pointShadow[v]=W,i.pointShadowMap[v]=Q,i.pointShadowMatrix[v]=D.shadow.matrix,x++}i.point[v]=j,v++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[u]=j,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;let U=i.hash;(U.directionalLength!==p||U.pointLength!==v||U.spotLength!==b||U.rectAreaLength!==m||U.hemiLength!==u||U.numDirectionalShadows!==y||U.numPointShadows!==x||U.numSpotShadows!==M||U.numSpotMaps!==_||U.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+_-T,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,U.directionalLength=p,U.pointLength=v,U.spotLength=b,U.rectAreaLength=m,U.hemiLength=u,U.numDirectionalShadows=y,U.numPointShadows=x,U.numSpotShadows=M,U.numSpotMaps=_,U.numLightProbes=C,i.version=RC++)}function l(c,f){let d=0,h=0,p=0,v=0,b=0,m=f.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let x=c[u];if(x.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(x.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(x.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){let M=i.hemi[b];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function rM(e){let t=new UC(e),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function a(f){n.push(f)}function r(f){i.push(f)}function o(){t.setup(n)}function l(f){t.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function LC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new rM(e),t.set(s,[o])):a>=r.length?(o=new rM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var NC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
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
}`;function OC(e,t,n){let i=new po,s=new ue,a=new ue,r=new Ve,o=new Sh({depthPacking:E1}),l=new bh,c={},f=n.maxTextureSize,d={[hs]:wn,[wn]:hs,[Nn]:Nn},h=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:NC,fragmentShader:IC}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new ui;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new _n(v,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jm;let u=this.type;this.render=function(T,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=e.getRenderTarget(),S=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),P=e.state;P.setBlending(ps),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let V=u!==hi&&this.type===hi,k=u===hi&&this.type!==hi;for(let Q=0,j=T.length;Q<j;Q++){let ot=T[Q],W=ot.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Mt=W.getFrameExtents();if(s.multiply(Mt),a.copy(W.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/Mt.x),s.x=a.x*Mt.x,W.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/Mt.y),s.y=a.y*Mt.y,W.mapSize.y=a.y)),W.map===null||V===!0||k===!0){let vt=this.type!==hi?{minFilter:ci,magFilter:ci}:{};W.map!==null&&W.map.dispose(),W.map=new Bi(s.x,s.y,vt),W.map.texture.name=ot.name+".shadowMap",W.camera.updateProjectionMatrix()}e.setRenderTarget(W.map),e.clear();let Et=W.getViewportCount();for(let vt=0;vt<Et;vt++){let qt=W.getViewport(vt);r.set(a.x*qt.x,a.y*qt.y,a.x*qt.z,a.y*qt.w),P.viewport(r),W.updateMatrices(ot,vt),i=W.getFrustum(),M(C,U,W.camera,ot,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&y(W,U),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(A,S,D)};function y(T,C){let U=t.update(b);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,U,h,b,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,U,p,b,null)}function x(T,C,U,A){let S=null,D=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=U.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=S.uuid,V=C.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let Q=k[V];Q===void 0&&(Q=S.clone(),k[V]=Q,C.addEventListener("dispose",_)),S=Q}if(S.visible=C.visible,S.wireframe=C.wireframe,A===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=e.properties.get(S);P.light=U}return S}function M(T,C,U,A,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===hi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let V=t.update(T),k=T.material;if(Array.isArray(k)){let Q=V.groups;for(let j=0,ot=Q.length;j<ot;j++){let W=Q[j],Mt=k[W.materialIndex];if(Mt&&Mt.visible){let Et=x(T,Mt,A,S);T.onBeforeShadow(e,T,C,U,V,Et,W),e.renderBufferDirect(U,null,V,Et,T,W),T.onAfterShadow(e,T,C,U,V,Et,W)}}}else if(k.visible){let Q=x(T,k,A,S);T.onBeforeShadow(e,T,C,U,V,Q,null),e.renderBufferDirect(U,null,V,Q,T,null),T.onAfterShadow(e,T,C,U,V,Q,null)}}let P=T.children;for(let V=0,k=P.length;V<k;V++)M(P[V],C,U,A,S)}function _(T){T.target.removeEventListener("dispose",_);for(let U in c){let A=c[U],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var PC={[Ih]:Oh,[Ph]:Fh,[Bh]:Hh,[Oa]:zh,[Oh]:Ih,[Fh]:Ph,[Hh]:Bh,[zh]:Oa};function BC(e,t){function n(){let I=!1,st=new Ve,yt=null,Tt=new Ve(0,0,0,0);return{setMask:function(at){yt!==at&&!I&&(e.colorMask(at,at,at,at),yt=at)},setLocked:function(at){I=at},setClear:function(at,it,Ct,Xt,ye){ye===!0&&(at*=Xt,it*=Xt,Ct*=Xt),st.set(at,it,Ct,Xt),Tt.equals(st)===!1&&(e.clearColor(at,it,Ct,Xt),Tt.copy(st))},reset:function(){I=!1,yt=null,Tt.set(-1,0,0,0)}}}function i(){let I=!1,st=!1,yt=null,Tt=null,at=null;return{setReversed:function(it){if(st!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),st=it;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return st},setTest:function(it){it?lt(e.DEPTH_TEST):St(e.DEPTH_TEST)},setMask:function(it){yt!==it&&!I&&(e.depthMask(it),yt=it)},setFunc:function(it){if(st&&(it=PC[it]),Tt!==it){switch(it){case Ih:e.depthFunc(e.NEVER);break;case Oh:e.depthFunc(e.ALWAYS);break;case Ph:e.depthFunc(e.LESS);break;case Oa:e.depthFunc(e.LEQUAL);break;case Bh:e.depthFunc(e.EQUAL);break;case zh:e.depthFunc(e.GEQUAL);break;case Fh:e.depthFunc(e.GREATER);break;case Hh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Tt=it}},setLocked:function(it){I=it},setClear:function(it){at!==it&&(st&&(it=1-it),e.clearDepth(it),at=it)},reset:function(){I=!1,yt=null,Tt=null,at=null,st=!1}}}function s(){let I=!1,st=null,yt=null,Tt=null,at=null,it=null,Ct=null,Xt=null,ye=null;return{setTest:function(oe){I||(oe?lt(e.STENCIL_TEST):St(e.STENCIL_TEST))},setMask:function(oe){st!==oe&&!I&&(e.stencilMask(oe),st=oe)},setFunc:function(oe,pi,Ae){(yt!==oe||Tt!==pi||at!==Ae)&&(e.stencilFunc(oe,pi,Ae),yt=oe,Tt=pi,at=Ae)},setOp:function(oe,pi,Ae){(it!==oe||Ct!==pi||Xt!==Ae)&&(e.stencilOp(oe,pi,Ae),it=oe,Ct=pi,Xt=Ae)},setLocked:function(oe){I=oe},setClear:function(oe){ye!==oe&&(e.clearStencil(oe),ye=oe)},reset:function(){I=!1,st=null,yt=null,Tt=null,at=null,it=null,Ct=null,Xt=null,ye=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},h=new WeakMap,p=[],v=null,b=!1,m=null,u=null,y=null,x=null,M=null,_=null,T=null,C=new ee(0,0,0),U=0,A=!1,S=null,D=null,P=null,V=null,k=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ot=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),j=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),j=ot>=2);let Mt=null,Et={},vt=e.getParameter(e.SCISSOR_BOX),qt=e.getParameter(e.VIEWPORT),Ft=new Ve().fromArray(vt),jt=new Ve().fromArray(qt);function Yt(I,st,yt,Tt){let at=new Uint8Array(4),it=e.createTexture();e.bindTexture(I,it),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ct=0;Ct<yt;Ct++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(st,0,e.RGBA,1,1,Tt,0,e.RGBA,e.UNSIGNED_BYTE,at):e.texImage2D(st+Ct,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,at);return it}let nt={};nt[e.TEXTURE_2D]=Yt(e.TEXTURE_2D,e.TEXTURE_2D,1),nt[e.TEXTURE_CUBE_MAP]=Yt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[e.TEXTURE_2D_ARRAY]=Yt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),nt[e.TEXTURE_3D]=Yt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(e.DEPTH_TEST),r.setFunc(Oa),Pt(!1),Rt(Qm),lt(e.CULL_FACE),ve(ps);function lt(I){f[I]!==!0&&(e.enable(I),f[I]=!0)}function St(I){f[I]!==!1&&(e.disable(I),f[I]=!1)}function Ht(I,st){return d[I]!==st?(e.bindFramebuffer(I,st),d[I]=st,I===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=st),I===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=st),!0):!1}function Bt(I,st){let yt=p,Tt=!1;if(I){yt=h.get(st),yt===void 0&&(yt=[],h.set(st,yt));let at=I.textures;if(yt.length!==at.length||yt[0]!==e.COLOR_ATTACHMENT0){for(let it=0,Ct=at.length;it<Ct;it++)yt[it]=e.COLOR_ATTACHMENT0+it;yt.length=at.length,Tt=!0}}else yt[0]!==e.BACK&&(yt[0]=e.BACK,Tt=!0);Tt&&e.drawBuffers(yt)}function Zt(I){return v!==I?(e.useProgram(I),v=I,!0):!1}let Ne={[ta]:e.FUNC_ADD,[Jx]:e.FUNC_SUBTRACT,[Qx]:e.FUNC_REVERSE_SUBTRACT};Ne[jx]=e.MIN,Ne[$x]=e.MAX;let N={[t1]:e.ZERO,[e1]:e.ONE,[n1]:e.SRC_COLOR,[hh]:e.SRC_ALPHA,[l1]:e.SRC_ALPHA_SATURATE,[r1]:e.DST_COLOR,[s1]:e.DST_ALPHA,[i1]:e.ONE_MINUS_SRC_COLOR,[fh]:e.ONE_MINUS_SRC_ALPHA,[o1]:e.ONE_MINUS_DST_COLOR,[a1]:e.ONE_MINUS_DST_ALPHA,[c1]:e.CONSTANT_COLOR,[u1]:e.ONE_MINUS_CONSTANT_COLOR,[h1]:e.CONSTANT_ALPHA,[f1]:e.ONE_MINUS_CONSTANT_ALPHA};function ve(I,st,yt,Tt,at,it,Ct,Xt,ye,oe){if(I===ps){b===!0&&(St(e.BLEND),b=!1);return}if(b===!1&&(lt(e.BLEND),b=!0),I!==Kx){if(I!==m||oe!==A){if((u!==ta||M!==ta)&&(e.blendEquation(e.FUNC_ADD),u=ta,M=ta),oe)switch(I){case Ia:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $m:e.blendFunc(e.ONE,e.ONE);break;case tg:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case eg:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ia:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $m:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case tg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eg:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,_=null,T=null,C.set(0,0,0),U=0,m=I,A=oe}return}at=at||st,it=it||yt,Ct=Ct||Tt,(st!==u||at!==M)&&(e.blendEquationSeparate(Ne[st],Ne[at]),u=st,M=at),(yt!==y||Tt!==x||it!==_||Ct!==T)&&(e.blendFuncSeparate(N[yt],N[Tt],N[it],N[Ct]),y=yt,x=Tt,_=it,T=Ct),(Xt.equals(C)===!1||ye!==U)&&(e.blendColor(Xt.r,Xt.g,Xt.b,ye),C.copy(Xt),U=ye),m=I,A=!1}function Gt(I,st){I.side===Nn?St(e.CULL_FACE):lt(e.CULL_FACE);let yt=I.side===wn;st&&(yt=!yt),Pt(yt),I.blending===Ia&&I.transparent===!1?ve(ps):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let Tt=I.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(e.SAMPLE_ALPHA_TO_COVERAGE):St(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(I){S!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),S=I)}function Rt(I){I!==qx?(lt(e.CULL_FACE),I!==D&&(I===Qm?e.cullFace(e.BACK):I===Yx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):St(e.CULL_FACE),D=I}function fe(I){I!==P&&(j&&e.lineWidth(I),P=I)}function Ut(I,st,yt){I?(lt(e.POLYGON_OFFSET_FILL),(V!==st||k!==yt)&&(e.polygonOffset(st,yt),V=st,k=yt)):St(e.POLYGON_OFFSET_FILL)}function kt(I){I?lt(e.SCISSOR_TEST):St(e.SCISSOR_TEST)}function Te(I){I===void 0&&(I=e.TEXTURE0+Q-1),Mt!==I&&(e.activeTexture(I),Mt=I)}function Se(I,st,yt){yt===void 0&&(Mt===null?yt=e.TEXTURE0+Q-1:yt=Mt);let Tt=Et[yt];Tt===void 0&&(Tt={type:void 0,texture:void 0},Et[yt]=Tt),(Tt.type!==I||Tt.texture!==st)&&(Mt!==yt&&(e.activeTexture(yt),Mt=yt),e.bindTexture(I,st||nt[I]),Tt.type=I,Tt.texture=st)}function R(){let I=Et[Mt];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function B(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(I){Ft.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),Ft.copy(I))}function At(I){jt.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),jt.copy(I))}function _t(I,st){let yt=c.get(st);yt===void 0&&(yt=new WeakMap,c.set(st,yt));let Tt=yt.get(I);Tt===void 0&&(Tt=e.getUniformBlockIndex(st,I.name),yt.set(I,Tt))}function ht(I,st){let Tt=c.get(st).get(I);l.get(st)!==Tt&&(e.uniformBlockBinding(st,Tt,I.__bindingPointIndex),l.set(st,Tt))}function Nt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),f={},Mt=null,Et={},d={},h=new WeakMap,p=[],v=null,b=!1,m=null,u=null,y=null,x=null,M=null,_=null,T=null,C=new ee(0,0,0),U=0,A=!1,S=null,D=null,P=null,V=null,k=null,Ft.set(0,0,e.canvas.width,e.canvas.height),jt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:lt,disable:St,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:Zt,setBlending:ve,setMaterial:Gt,setFlipSided:Pt,setCullFace:Rt,setLineWidth:fe,setPolygonOffset:Ut,setScissorTest:kt,activeTexture:Te,bindTexture:Se,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:G,texImage2D:tt,texImage3D:J,updateUBOMapping:_t,uniformBlockBinding:ht,texStorage2D:xt,texStorage3D:B,texSubImage2D:et,texSubImage3D:ct,compressedTexSubImage2D:$,compressedTexSubImage3D:zt,scissor:pt,viewport:At,reset:Nt}}function zC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,f=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,E){return p?new OffscreenCanvas(R,E):ql("canvas")}function b(R,E,G){let et=1,ct=Se(R);if((ct.width>G||ct.height>G)&&(et=G/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(et*ct.width),zt=Math.floor(et*ct.height);d===void 0&&(d=v($,zt));let xt=E?v($,zt):d;return xt.width=$,xt.height=zt,xt.getContext("2d").drawImage(R,0,0,$,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+$+"x"+zt+")."),xt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){e.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(R,E,G,et,ct=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=E;if(E===e.RED&&(G===e.FLOAT&&($=e.R32F),G===e.HALF_FLOAT&&($=e.R16F),G===e.UNSIGNED_BYTE&&($=e.R8)),E===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.R8UI),G===e.UNSIGNED_SHORT&&($=e.R16UI),G===e.UNSIGNED_INT&&($=e.R32UI),G===e.BYTE&&($=e.R8I),G===e.SHORT&&($=e.R16I),G===e.INT&&($=e.R32I)),E===e.RG&&(G===e.FLOAT&&($=e.RG32F),G===e.HALF_FLOAT&&($=e.RG16F),G===e.UNSIGNED_BYTE&&($=e.RG8)),E===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RG8UI),G===e.UNSIGNED_SHORT&&($=e.RG16UI),G===e.UNSIGNED_INT&&($=e.RG32UI),G===e.BYTE&&($=e.RG8I),G===e.SHORT&&($=e.RG16I),G===e.INT&&($=e.RG32I)),E===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGB8UI),G===e.UNSIGNED_SHORT&&($=e.RGB16UI),G===e.UNSIGNED_INT&&($=e.RGB32UI),G===e.BYTE&&($=e.RGB8I),G===e.SHORT&&($=e.RGB16I),G===e.INT&&($=e.RGB32I)),E===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGBA8UI),G===e.UNSIGNED_SHORT&&($=e.RGBA16UI),G===e.UNSIGNED_INT&&($=e.RGBA32UI),G===e.BYTE&&($=e.RGBA8I),G===e.SHORT&&($=e.RGBA16I),G===e.INT&&($=e.RGBA32I)),E===e.RGB&&(G===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),E===e.RGBA){let zt=ct?Xl:he.getTransfer(et);G===e.FLOAT&&($=e.RGBA32F),G===e.HALF_FLOAT&&($=e.RGBA16F),G===e.UNSIGNED_BYTE&&($=zt===Me?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function M(R,E){let G;return R?E===null||E===ra||E===vo?G=e.DEPTH24_STENCIL8:E===zi?G=e.DEPTH32F_STENCIL8:E===mo&&(G=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ra||E===vo?G=e.DEPTH_COMPONENT24:E===zi?G=e.DEPTH_COMPONENT32F:E===mo&&(G=e.DEPTH_COMPONENT16),G}function _(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==ci&&R.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function T(R){let E=R.target;E.removeEventListener("dispose",T),U(E),E.isVideoTexture&&f.delete(E)}function C(R){let E=R.target;E.removeEventListener("dispose",C),S(E)}function U(R){let E=i.get(R);if(E.__webglInit===void 0)return;let G=R.source,et=h.get(G);if(et){let ct=et[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&A(R),Object.keys(et).length===0&&h.delete(G)}i.remove(R)}function A(R){let E=i.get(R);e.deleteTexture(E.__webglTexture);let G=R.source,et=h.get(G);delete et[E.__cacheKey],r.memory.textures--}function S(R){let E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ct=0;ct<E.__webglFramebuffer[et].length;ct++)e.deleteFramebuffer(E.__webglFramebuffer[et][ct]);else e.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)e.deleteFramebuffer(E.__webglFramebuffer[et]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=R.textures;for(let et=0,ct=G.length;et<ct;et++){let $=i.get(G[et]);$.__webglTexture&&(e.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(G[et])}i.remove(R)}let D=0;function P(){D=0}function V(){let R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function k(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Q(R,E){let G=i.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+E)}function j(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){nt(G,R,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+E)}function ot(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){nt(G,R,E);return}n.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+E)}function W(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){lt(G,R,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+E)}let Mt={[dh]:e.REPEAT,[$s]:e.CLAMP_TO_EDGE,[ph]:e.MIRRORED_REPEAT},Et={[ci]:e.NEAREST,[S1]:e.NEAREST_MIPMAP_NEAREST,[cc]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[Xh]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},vt={[A1]:e.NEVER,[L1]:e.ALWAYS,[w1]:e.LESS,[fg]:e.LEQUAL,[C1]:e.EQUAL,[U1]:e.GEQUAL,[R1]:e.GREATER,[D1]:e.NOTEQUAL};function qt(R,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===Xh||E.magFilter===cc||E.magFilter===aa||E.minFilter===Si||E.minFilter===Xh||E.minFilter===cc||E.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,Mt[E.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Mt[E.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Mt[E.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Et[E.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Et[E.minFilter]),E.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ci||E.minFilter!==cc&&E.minFilter!==aa||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ft(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",T));let et=E.source,ct=h.get(et);ct===void 0&&(ct={},h.set(et,ct));let $=k(E);if($!==R.__cacheKey){ct[$]===void 0&&(ct[$]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,G=!0),ct[$].usedTimes++;let zt=ct[R.__cacheKey];zt!==void 0&&(ct[R.__cacheKey].usedTimes--,zt.usedTimes===0&&A(E)),R.__cacheKey=$,R.__webglTexture=ct[$].texture}return G}function jt(R,E,G){return Math.floor(Math.floor(R/G)/E)}function Yt(R,E,G,et){let $=R.updateRanges;if($.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,G,et,E.data);else{$.sort((J,pt)=>J.start-pt.start);let zt=0;for(let J=1;J<$.length;J++){let pt=$[zt],At=$[J],_t=pt.start+pt.count,ht=jt(At.start,E.width,4),Nt=jt(pt.start,E.width,4);At.start<=_t+1&&ht===Nt&&jt(At.start+At.count-1,E.width,4)===ht?pt.count=Math.max(pt.count,At.start+At.count-pt.start):(++zt,$[zt]=At)}$.length=zt+1;let xt=e.getParameter(e.UNPACK_ROW_LENGTH),B=e.getParameter(e.UNPACK_SKIP_PIXELS),tt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let J=0,pt=$.length;J<pt;J++){let At=$[J],_t=Math.floor(At.start/4),ht=Math.ceil(At.count/4),Nt=_t%E.width,I=Math.floor(_t/E.width),st=ht,yt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(e.UNPACK_SKIP_ROWS,I),n.texSubImage2D(e.TEXTURE_2D,0,Nt,I,st,yt,G,et,E.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,xt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,B),e.pixelStorei(e.UNPACK_SKIP_ROWS,tt)}}function nt(R,E,G){let et=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=e.TEXTURE_3D);let ct=Ft(R,E),$=E.source;n.bindTexture(et,R.__webglTexture,e.TEXTURE0+G);let zt=i.get($);if($.version!==zt.__version||ct===!0){n.activeTexture(e.TEXTURE0+G);let xt=he.getPrimaries(he.workingColorSpace),B=E.colorSpace===gs?null:he.getPrimaries(E.colorSpace),tt=E.colorSpace===gs||xt===B?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let J=b(E.image,!1,s.maxTextureSize);J=Te(E,J);let pt=a.convert(E.format,E.colorSpace),At=a.convert(E.type),_t=x(E.internalFormat,pt,At,E.colorSpace,E.isVideoTexture);qt(et,E);let ht,Nt=E.mipmaps,I=E.isVideoTexture!==!0,st=zt.__version===void 0||ct===!0,yt=$.dataReady,Tt=_(E,J);if(E.isDepthTexture)_t=M(E.format===yo,E.type),st&&(I?n.texStorage2D(e.TEXTURE_2D,1,_t,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,_t,J.width,J.height,0,pt,At,null));else if(E.isDataTexture)if(Nt.length>0){I&&st&&n.texStorage2D(e.TEXTURE_2D,Tt,_t,Nt[0].width,Nt[0].height);for(let at=0,it=Nt.length;at<it;at++)ht=Nt[at],I?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,ht.width,ht.height,pt,At,ht.data):n.texImage2D(e.TEXTURE_2D,at,_t,ht.width,ht.height,0,pt,At,ht.data);E.generateMipmaps=!1}else I?(st&&n.texStorage2D(e.TEXTURE_2D,Tt,_t,J.width,J.height),yt&&Yt(E,J,pt,At)):n.texImage2D(e.TEXTURE_2D,0,_t,J.width,J.height,0,pt,At,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){I&&st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,_t,Nt[0].width,Nt[0].height,J.depth);for(let at=0,it=Nt.length;at<it;at++)if(ht=Nt[at],E.format!==fi)if(pt!==null)if(I){if(yt)if(E.layerUpdates.size>0){let Ct=Mg(ht.width,ht.height,E.format,E.type);for(let Xt of E.layerUpdates){let ye=ht.data.subarray(Xt*Ct/ht.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/ht.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,Xt,ht.width,ht.height,1,pt,ye)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,ht.width,ht.height,J.depth,pt,ht.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,at,_t,ht.width,ht.height,J.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?yt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,at,0,0,0,ht.width,ht.height,J.depth,pt,At,ht.data):n.texImage3D(e.TEXTURE_2D_ARRAY,at,_t,ht.width,ht.height,J.depth,0,pt,At,ht.data)}else{I&&st&&n.texStorage2D(e.TEXTURE_2D,Tt,_t,Nt[0].width,Nt[0].height);for(let at=0,it=Nt.length;at<it;at++)ht=Nt[at],E.format!==fi?pt!==null?I?yt&&n.compressedTexSubImage2D(e.TEXTURE_2D,at,0,0,ht.width,ht.height,pt,ht.data):n.compressedTexImage2D(e.TEXTURE_2D,at,_t,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,ht.width,ht.height,pt,At,ht.data):n.texImage2D(e.TEXTURE_2D,at,_t,ht.width,ht.height,0,pt,At,ht.data)}else if(E.isDataArrayTexture)if(I){if(st&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,_t,J.width,J.height,J.depth),yt)if(E.layerUpdates.size>0){let at=Mg(J.width,J.height,E.format,E.type);for(let it of E.layerUpdates){let Ct=J.data.subarray(it*at/J.data.BYTES_PER_ELEMENT,(it+1)*at/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,it,J.width,J.height,1,pt,At,Ct)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,pt,At,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_t,J.width,J.height,J.depth,0,pt,At,J.data);else if(E.isData3DTexture)I?(st&&n.texStorage3D(e.TEXTURE_3D,Tt,_t,J.width,J.height,J.depth),yt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,pt,At,J.data)):n.texImage3D(e.TEXTURE_3D,0,_t,J.width,J.height,J.depth,0,pt,At,J.data);else if(E.isFramebufferTexture){if(st)if(I)n.texStorage2D(e.TEXTURE_2D,Tt,_t,J.width,J.height);else{let at=J.width,it=J.height;for(let Ct=0;Ct<Tt;Ct++)n.texImage2D(e.TEXTURE_2D,Ct,_t,at,it,0,pt,At,null),at>>=1,it>>=1}}else if(Nt.length>0){if(I&&st){let at=Se(Nt[0]);n.texStorage2D(e.TEXTURE_2D,Tt,_t,at.width,at.height)}for(let at=0,it=Nt.length;at<it;at++)ht=Nt[at],I?yt&&n.texSubImage2D(e.TEXTURE_2D,at,0,0,pt,At,ht):n.texImage2D(e.TEXTURE_2D,at,_t,pt,At,ht);E.generateMipmaps=!1}else if(I){if(st){let at=Se(J);n.texStorage2D(e.TEXTURE_2D,Tt,_t,at.width,at.height)}yt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,pt,At,J)}else n.texImage2D(e.TEXTURE_2D,0,_t,pt,At,J);m(E)&&u(et),zt.__version=$.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function lt(R,E,G){if(E.image.length!==6)return;let et=Ft(R,E),ct=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+G);let $=i.get(ct);if(ct.version!==$.__version||et===!0){n.activeTexture(e.TEXTURE0+G);let zt=he.getPrimaries(he.workingColorSpace),xt=E.colorSpace===gs?null:he.getPrimaries(E.colorSpace),B=E.colorSpace===gs||zt===xt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let tt=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let it=0;it<6;it++)!tt&&!J?pt[it]=b(E.image[it],!0,s.maxCubemapSize):pt[it]=J?E.image[it].image:E.image[it],pt[it]=Te(E,pt[it]);let At=pt[0],_t=a.convert(E.format,E.colorSpace),ht=a.convert(E.type),Nt=x(E.internalFormat,_t,ht,E.colorSpace),I=E.isVideoTexture!==!0,st=$.__version===void 0||et===!0,yt=ct.dataReady,Tt=_(E,At);qt(e.TEXTURE_CUBE_MAP,E);let at;if(tt){I&&st&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,Nt,At.width,At.height);for(let it=0;it<6;it++){at=pt[it].mipmaps;for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct];E.format!==fi?_t!==null?I?yt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Xt.width,Xt.height,_t,Xt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Nt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Xt.width,Xt.height,_t,ht,Xt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Nt,Xt.width,Xt.height,0,_t,ht,Xt.data)}}}else{if(at=E.mipmaps,I&&st){at.length>0&&Tt++;let it=Se(pt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,Nt,it.width,it.height)}for(let it=0;it<6;it++)if(J){I?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,pt[it].width,pt[it].height,_t,ht,pt[it].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Nt,pt[it].width,pt[it].height,0,_t,ht,pt[it].data);for(let Ct=0;Ct<at.length;Ct++){let ye=at[Ct].image[it].image;I?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,ye.width,ye.height,_t,ht,ye.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Nt,ye.width,ye.height,0,_t,ht,ye.data)}}else{I?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,_t,ht,pt[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Nt,_t,ht,pt[it]);for(let Ct=0;Ct<at.length;Ct++){let Xt=at[Ct];I?yt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,_t,ht,Xt.image[it]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Nt,_t,ht,Xt.image[it])}}}m(E)&&u(e.TEXTURE_CUBE_MAP),$.__version=ct.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function St(R,E,G,et,ct,$){let zt=a.convert(G.format,G.colorSpace),xt=a.convert(G.type),B=x(G.internalFormat,zt,xt,G.colorSpace),tt=i.get(E),J=i.get(G);if(J.__renderTarget=E,!tt.__hasExternalTextures){let pt=Math.max(1,E.width>>$),At=Math.max(1,E.height>>$);ct===e.TEXTURE_3D||ct===e.TEXTURE_2D_ARRAY?n.texImage3D(ct,$,B,pt,At,E.depth,0,zt,xt,null):n.texImage2D(ct,$,B,pt,At,0,zt,xt,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,et,ct,J.__webglTexture,0,fe(E)):(ct===e.TEXTURE_2D||ct>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,et,ct,J.__webglTexture,$),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(R,E,G){if(e.bindRenderbuffer(e.RENDERBUFFER,R),E.depthBuffer){let et=E.depthTexture,ct=et&&et.isDepthTexture?et.type:null,$=M(E.stencilBuffer,ct),zt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=fe(E);Ut(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xt,$,E.width,E.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,$,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,$,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,zt,e.RENDERBUFFER,R)}else{let et=E.textures;for(let ct=0;ct<et.length;ct++){let $=et[ct],zt=a.convert($.format,$.colorSpace),xt=a.convert($.type),B=x($.internalFormat,zt,xt,$.colorSpace),tt=fe(E);G&&Ut(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,B,E.width,E.height):Ut(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,B,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,B,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=i.get(E.depthTexture);et.__renderTarget=E,(!et.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);let ct=et.__webglTexture,$=fe(E);if(E.depthTexture.format===ro)Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ct,0);else if(E.depthTexture.format===yo)Ut(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Zt(R){let E=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=et}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let et=R.texture.mipmaps;et&&et.length>0?Bt(E.__webglFramebuffer[0],R):Bt(E.__webglFramebuffer,R)}else if(G){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=e.createRenderbuffer(),Ht(E.__webglDepthbuffer[et],R,!1);else{let ct=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[et];e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}else{let et=R.texture.mipmaps;if(et&&et.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),Ht(E.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,$)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(R,E,G){let et=i.get(R);E!==void 0&&St(et.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Zt(R)}function N(R){let E=R.texture,G=i.get(R),et=i.get(E);R.addEventListener("dispose",C);let ct=R.textures,$=R.isWebGLCubeRenderTarget===!0,zt=ct.length>1;if(zt||(et.__webglTexture===void 0&&(et.__webglTexture=e.createTexture()),et.__version=E.version,r.memory.textures++),$){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let B=0;B<E.mipmaps.length;B++)G.__webglFramebuffer[xt][B]=e.createFramebuffer()}else G.__webglFramebuffer[xt]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<E.mipmaps.length;xt++)G.__webglFramebuffer[xt]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(zt)for(let xt=0,B=ct.length;xt<B;xt++){let tt=i.get(ct[xt]);tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&Ut(R)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){let B=ct[xt];G.__webglColorRenderbuffer[xt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let tt=a.convert(B.format,B.colorSpace),J=a.convert(B.type),pt=x(B.internalFormat,tt,J,B.colorSpace,R.isXRRenderTarget===!0),At=fe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,At,pt,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xt,e.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),Ht(G.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),qt(e.TEXTURE_CUBE_MAP,E);for(let xt=0;xt<6;xt++)if(E.mipmaps&&E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)St(G.__webglFramebuffer[xt][B],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,B);else St(G.__webglFramebuffer[xt],R,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(E)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(zt){for(let xt=0,B=ct.length;xt<B;xt++){let tt=ct[xt],J=i.get(tt),pt=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,J.__webglTexture),qt(pt,tt),St(G.__webglFramebuffer,R,tt,e.COLOR_ATTACHMENT0+xt,pt,0),m(tt)&&u(pt)}n.unbindTexture()}else{let xt=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(xt,et.__webglTexture),qt(xt,E),E.mipmaps&&E.mipmaps.length>0)for(let B=0;B<E.mipmaps.length;B++)St(G.__webglFramebuffer[B],R,E,e.COLOR_ATTACHMENT0,xt,B);else St(G.__webglFramebuffer,R,E,e.COLOR_ATTACHMENT0,xt,0);m(E)&&u(xt),n.unbindTexture()}R.depthBuffer&&Zt(R)}function ve(R){let E=R.textures;for(let G=0,et=E.length;G<et;G++){let ct=E[G];if(m(ct)){let $=y(R),zt=i.get(ct).__webglTexture;n.bindTexture($,zt),u($),n.unbindTexture()}}}let Gt=[],Pt=[];function Rt(R){if(R.samples>0){if(Ut(R)===!1){let E=R.textures,G=R.width,et=R.height,ct=e.COLOR_BUFFER_BIT,$=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,zt=i.get(R),xt=E.length>1;if(xt)for(let tt=0;tt<E.length;tt++)n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let B=R.texture.mipmaps;B&&B.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let tt=0;tt<E.length;tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=e.STENCIL_BUFFER_BIT)),xt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let J=i.get(E[tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,G,et,0,0,G,et,ct,e.NEAREST),l===!0&&(Gt.length=0,Pt.length=0,Gt.push(e.COLOR_ATTACHMENT0+tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Gt.push($),Pt.push($),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Pt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),xt)for(let tt=0;tt<E.length;tt++){n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.RENDERBUFFER,zt.__webglColorRenderbuffer[tt]);let J=i.get(E[tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,zt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+tt,e.TEXTURE_2D,J,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function Ut(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function kt(R){let E=r.render.frame;f.get(R)!==E&&(f.set(R,E),R.update())}function Te(R,E){let G=R.colorSpace,et=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Pa&&G!==gs&&(he.getTransfer(G)===Me?(et!==fi||ct!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Se(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=P,this.setTexture2D=Q,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Ut}function FC(e,t){function n(i,s=gs){let a,r=he.getTransfer(s);if(i===Ei)return e.UNSIGNED_BYTE;if(i===qh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ag)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===rg)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ig)return e.BYTE;if(i===sg)return e.SHORT;if(i===mo)return e.UNSIGNED_SHORT;if(i===Wh)return e.INT;if(i===ra)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===go)return e.HALF_FLOAT;if(i===og)return e.ALPHA;if(i===lg)return e.RGB;if(i===fi)return e.RGBA;if(i===ro)return e.DEPTH_COMPONENT;if(i===yo)return e.DEPTH_STENCIL;if(i===cg)return e.RED;if(i===Zh)return e.RED_INTEGER;if(i===ug)return e.RG;if(i===Kh)return e.RG_INTEGER;if(i===Jh)return e.RGBA_INTEGER;if(i===uc||i===hc||i===fc||i===dc)if(r===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===uc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===uc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qh||i===jh||i===$h||i===tf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Qh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ef||i===nf||i===sf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ef||i===nf)return r===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===af||i===rf||i===of||i===lf||i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===yf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===af)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===of)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ff)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===df)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yf)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_f||i===xf||i===Mf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===_f)return r===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===bf||i===Ef||i===Tf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Sf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ef)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var HC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VC=`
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

}`,Ig=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ec(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Kn({vertexShader:HC,fragmentShader:VC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _n(new nc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Og=class extends fs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,p=null,v=null,b=typeof XRWebGLBinding<"u",m=new Ig,u={},y=n.getContextAttributes(),x=null,M=null,_=[],T=[],C=new ue,U=null,A=new vn;A.viewport=new Ve;let S=new vn;S.viewport=new Ve;let D=[A,S],P=new Nh,V=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=_[nt];return lt===void 0&&(lt=new fo,_[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=_[nt];return lt===void 0&&(lt=new fo,_[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=_[nt];return lt===void 0&&(lt=new fo,_[nt]=lt),lt.getHandSpace()};function Q(nt){let lt=T.indexOf(nt.inputSource);if(lt===-1)return;let St=_[lt];St!==void 0&&(St.update(nt.inputSource,nt.frame,c||r),St.dispatchEvent({type:nt.type,data:nt.inputSource}))}function j(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let nt=0;nt<_.length;nt++){let lt=T[nt];lt!==null&&(T[nt]=null,_[nt].disconnect(lt))}V=null,k=null,m.reset();for(let nt in u)delete u[nt];t.setRenderTarget(x),p=null,h=null,d=null,s=null,M=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){a=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await n.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(C),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ht=null,Bt=null;y.depth&&(Bt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=y.stencil?yo:ro,Ht=y.stencil?vo:ra);let Zt={colorFormat:n.RGBA8,depthFormat:Bt,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Bi(h.textureWidth,h.textureHeight,{format:fi,type:Ei,depthTexture:new tc(h.textureWidth,h.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Bi(p.framebufferWidth,p.framebufferHeight,{format:fi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(nt){for(let lt=0;lt<nt.removed.length;lt++){let St=nt.removed[lt],Ht=T.indexOf(St);Ht>=0&&(T[Ht]=null,_[Ht].disconnect(St))}for(let lt=0;lt<nt.added.length;lt++){let St=nt.added[lt],Ht=T.indexOf(St);if(Ht===-1){for(let Zt=0;Zt<_.length;Zt++)if(Zt>=T.length){T.push(St),Ht=Zt;break}else if(T[Zt]===null){T[Zt]=St,Ht=Zt;break}if(Ht===-1)break}let Bt=_[Ht];Bt&&Bt.connect(St)}}let W=new Y,Mt=new Y;function Et(nt,lt,St){W.setFromMatrixPosition(lt.matrixWorld),Mt.setFromMatrixPosition(St.matrixWorld);let Ht=W.distanceTo(Mt),Bt=lt.projectionMatrix.elements,Zt=St.projectionMatrix.elements,Ne=Bt[14]/(Bt[10]-1),N=Bt[14]/(Bt[10]+1),ve=(Bt[9]+1)/Bt[5],Gt=(Bt[9]-1)/Bt[5],Pt=(Bt[8]-1)/Bt[0],Rt=(Zt[8]+1)/Zt[0],fe=Ne*Pt,Ut=Ne*Rt,kt=Ht/(-Pt+Rt),Te=kt*-Pt;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Te),nt.translateZ(kt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Bt[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Se=Ne+kt,R=N+kt,E=fe-Te,G=Ut+(Ht-Te),et=ve*N/R*Se,ct=Gt*N/R*Se;nt.projectionMatrix.makePerspective(E,G,et,ct,Se,R),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function vt(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let lt=nt.near,St=nt.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),P.near=S.near=A.near=lt,P.far=S.far=A.far=St,(V!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),V=P.near,k=P.far),P.layers.mask=nt.layers.mask|6,A.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let Ht=nt.parent,Bt=P.cameras;vt(P,Ht);for(let Zt=0;Zt<Bt.length;Zt++)vt(Bt[Zt],Ht);Bt.length===2?Et(P,A,S):P.projectionMatrix.copy(A.projectionMatrix),qt(nt,P,Ht)};function qt(nt,lt,St){St===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(St.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=oo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(nt){l=nt,h!==null&&(h.fixedFoveation=nt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=nt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(nt){return u[nt]};let Ft=null;function jt(nt,lt){if(f=lt.getViewerPose(c||r),v=lt,f!==null){let St=f.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Ht=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Ht=!0);for(let N=0;N<St.length;N++){let ve=St[N],Gt=null;if(p!==null)Gt=p.getViewport(ve);else{let Rt=d.getViewSubImage(h,ve);Gt=Rt.viewport,N===0&&(t.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(M))}let Pt=D[N];Pt===void 0&&(Pt=new vn,Pt.layers.enable(N),Pt.viewport=new Ve,D[N]=Pt),Pt.matrix.fromArray(ve.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ve.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),N===0&&(P.matrix.copy(Pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ht===!0&&P.cameras.push(Pt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let N=d.getDepthInformation(St[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(Bt&&Bt.includes("camera-access")&&b){t.state.unbindTexture(),d=i.getBinding();for(let N=0;N<St.length;N++){let ve=St[N].camera;if(ve){let Gt=u[ve];Gt||(Gt=new ec,u[ve]=Gt);let Pt=d.getCameraImage(ve);Gt.sourceTexture=Pt}}}}for(let St=0;St<_.length;St++){let Ht=T[St],Bt=_[St];Ht!==null&&Bt!==void 0&&Bt.update(Ht,lt,c||r)}Ft&&Ft(nt,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),v=null}let Yt=new oM;Yt.setAnimationLoop(jt),this.setAnimationLoop=function(nt){Ft=nt},this.dispose=function(){}}},Xa=new bi,GC=new qe;function kC(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,yg(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,x,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),f(m,u)):u.isMeshStandardMaterial?(a(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(a(m,u),v(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),b(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,y,x):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===wn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===wn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),x=y.envMap,M=y.envMapRotation;x&&(m.envMap.value=x,Xa.copy(M),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),m.envMapRotation.value.setFromMatrix4(GC.makeRotationFromEuler(Xa)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=x*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function b(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function XC(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let M=x.program;i.uniformBlockBinding(y,M)}function c(y,x){let M=s[y.id];M===void 0&&(v(y),M=f(y),s[y.id]=M,y.addEventListener("dispose",m));let _=x.program;i.updateUBOMapping(y,_);let T=t.render.frame;a[y.id]!==T&&(h(y),a[y.id]=T)}function f(y){let x=d();y.__bindingPointIndex=x;let M=e.createBuffer(),_=y.__size,T=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,_,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function d(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let x=s[y.id],M=y.uniforms,_=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,C=M.length;T<C;T++){let U=Array.isArray(M[T])?M[T]:[M[T]];for(let A=0,S=U.length;A<S;A++){let D=U[A];if(p(D,T,A,_)===!0){let P=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],k=0;for(let Q=0;Q<V.length;Q++){let j=V[Q],ot=b(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,e.bufferSubData(e.UNIFORM_BUFFER,P+k,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,k),k+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,P,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(y,x,M,_){let T=y.value,C=x+"_"+M;if(_[C]===void 0)return typeof T=="number"||typeof T=="boolean"?_[C]=T:_[C]=T.clone(),!0;{let U=_[C];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return _[C]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function v(y){let x=y.uniforms,M=0,_=16;for(let C=0,U=x.length;C<U;C++){let A=Array.isArray(x[C])?x[C]:[x[C]];for(let S=0,D=A.length;S<D;S++){let P=A[S],V=Array.isArray(P.value)?P.value:[P.value];for(let k=0,Q=V.length;k<Q;k++){let j=V[k],ot=b(j),W=M%_,Mt=W%ot.boundary,Et=W+Mt;M+=Mt,Et!==0&&_-Et<ot.storage&&(M+=_-Et),P.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=ot.storage}}}let T=M%_;return T>0&&(M+=_-T),y.__size=M,y.__cache={},this}function b(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let M=r.indexOf(x.__bindingPointIndex);r.splice(M,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function u(){for(let y in s)e.deleteBuffer(s[y]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var bo=class{constructor(t={}){let{canvas:n=N1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let v=new Uint32Array(4),b=new Int32Array(4),m=null,u=null,y=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,_=!1;this._outputColorSpace=Tn;let T=0,C=0,U=null,A=-1,S=null,D=new Ve,P=new Ve,V=null,k=new ee(0),Q=0,j=n.width,ot=n.height,W=1,Mt=null,Et=null,vt=new Ve(0,0,j,ot),qt=new Ve(0,0,j,ot),Ft=!1,jt=new po,Yt=!1,nt=!1,lt=new qe,St=new Y,Ht=new Ve,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Ne(){return U===null?W:1}let N=i;function ve(w,z){return n.getContext(w,z)}try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",yt,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",at,!1),N===null){let z="webgl2";if(N=ve(z,w),N===null)throw ve(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Pt,Rt,fe,Ut,kt,Te,Se,R,E,G,et,ct,$,zt,xt,B,tt,J,pt,At,_t,ht,Nt;function I(){Gt=new l2(N),Gt.init(),_t=new FC(N,Gt),Pt=new e2(N,Gt,t,_t),Rt=new BC(N,Gt),Pt.reversedDepthBuffer&&h&&Rt.buffers.depth.setReversed(!0),fe=new h2(N),Ut=new EC,kt=new zC(N,Gt,Rt,Ut,Pt,_t,fe),Te=new i2(M),Se=new o2(M),R=new vT(N),ht=new $w(N,R),E=new c2(N,R,fe,ht),G=new d2(N,E,R,fe),J=new f2(N,Pt,kt),xt=new n2(Ut),et=new bC(M,Te,Se,Gt,Pt,ht,xt),ct=new kC(M,Ut),$=new AC,zt=new LC(Gt),tt=new jw(M,Te,Se,Rt,G,p,l),B=new OC(M,G,Pt),Nt=new XC(N,fe,Pt,Rt),pt=new t2(N,Gt,fe),At=new u2(N,Gt,fe),fe.programs=et.programs,M.capabilities=Pt,M.extensions=Gt,M.properties=Ut,M.renderLists=$,M.shadowMap=B,M.state=Rt,M.info=fe}I();let st=new Og(M,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(j,ot,!1))},this.getSize=function(w){return w.set(j,ot)},this.setSize=function(w,z,Z=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,ot=z,n.width=Math.floor(w*W),n.height=Math.floor(z*W),Z===!0&&(n.style.width=w+"px",n.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(j*W,ot*W).floor()},this.setDrawingBufferSize=function(w,z,Z){j=w,ot=z,W=Z,n.width=Math.floor(w*Z),n.height=Math.floor(z*Z),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,z,Z,K){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,z,Z,K),Rt.viewport(D.copy(vt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(qt)},this.setScissor=function(w,z,Z,K){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,z,Z,K),Rt.scissor(P.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(w){Rt.setScissorTest(Ft=w)},this.setOpaqueSort=function(w){Mt=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,Z=!0){let K=0;if(w){let F=!1;if(U!==null){let gt=U.texture.format;F=gt===Jh||gt===Kh||gt===Zh}if(F){let gt=U.texture.type,g=gt===Ei||gt===ra||gt===mo||gt===vo||gt===qh||gt===Yh,L=tt.getClearColor(),O=tt.getClearAlpha(),X=L.r,H=L.g,q=L.b;g?(v[0]=X,v[1]=H,v[2]=q,v[3]=O,N.clearBufferuiv(N.COLOR,0,v)):(b[0]=X,b[1]=H,b[2]=q,b[3]=O,N.clearBufferiv(N.COLOR,0,b))}else K|=N.COLOR_BUFFER_BIT}z&&(K|=N.DEPTH_BUFFER_BIT),Z&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",yt,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",at,!1),tt.dispose(),$.dispose(),zt.dispose(),Ut.dispose(),Te.dispose(),Se.dispose(),G.dispose(),ht.dispose(),Nt.dispose(),et.dispose(),st.dispose(),st.removeEventListener("sessionstart",Ae),st.removeEventListener("sessionend",gc),Hi.stop()};function yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let w=fe.autoReset,z=B.enabled,Z=B.autoUpdate,K=B.needsUpdate,F=B.type;I(),fe.autoReset=w,B.enabled=z,B.autoUpdate=Z,B.needsUpdate=K,B.type=F}function at(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function it(w){let z=w.target;z.removeEventListener("dispose",it),Ct(z)}function Ct(w){Xt(w),Ut.remove(w)}function Xt(w){let z=Ut.get(w).programs;z!==void 0&&(z.forEach(function(Z){et.releaseProgram(Z)}),w.isShaderMaterial&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,Z,K,F,gt){z===null&&(z=Bt);let g=F.isMesh&&F.matrixWorld.determinant()<0,L=Qa(w,z,Z,K,F);Rt.setMaterial(K,g);let O=Z.index,X=1;if(K.wireframe===!0){if(O=E.getWireframeAttribute(Z),O===void 0)return;X=2}let H=Z.drawRange,q=Z.attributes.position,mt=H.start*X,dt=(H.start+H.count)*X;gt!==null&&(mt=Math.max(mt,gt.start*X),dt=Math.min(dt,(gt.start+gt.count)*X)),O!==null?(mt=Math.max(mt,0),dt=Math.min(dt,O.count)):q!=null&&(mt=Math.max(mt,0),dt=Math.min(dt,q.count));let bt=dt-mt;if(bt<0||bt===1/0)return;ht.setup(F,K,L,Z,O);let It,Ot=pt;if(O!==null&&(It=R.get(O),Ot=At,Ot.setIndex(It)),F.isMesh)K.wireframe===!0?(Rt.setLineWidth(K.wireframeLinewidth*Ne()),Ot.setMode(N.LINES)):Ot.setMode(N.TRIANGLES);else if(F.isLine){let ft=K.linewidth;ft===void 0&&(ft=1),Rt.setLineWidth(ft*Ne()),F.isLineSegments?Ot.setMode(N.LINES):F.isLineLoop?Ot.setMode(N.LINE_LOOP):Ot.setMode(N.LINE_STRIP)}else F.isPoints?Ot.setMode(N.POINTS):F.isSprite&&Ot.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ft=F._multiDrawStarts,Lt=F._multiDrawCounts,Dt=F._multiDrawCount,Vt=O?R.get(O).bytesPerElement:1,de=Ut.get(K).currentProgram.getUniforms();for(let te=0;te<Dt;te++)de.setValue(N,"_gl_DrawID",te),Ot.render(ft[te]/Vt,Lt[te])}else if(F.isInstancedMesh)Ot.renderInstances(mt,bt,F.count);else if(Z.isInstancedBufferGeometry){let ft=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Lt=Math.min(Z.instanceCount,ft);Ot.renderInstances(mt,bt,Lt)}else Ot.render(mt,bt)};function ye(w,z,Z){w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,vs(w,z,Z),w.side=hs,w.needsUpdate=!0,vs(w,z,Z),w.side=Nn):vs(w,z,Z)}this.compile=function(w,z,Z=null){Z===null&&(Z=w),u=zt.get(Z),u.init(z),x.push(u),Z.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),w!==Z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let K=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let gt=F.material;if(gt)if(Array.isArray(gt))for(let g=0;g<gt.length;g++){let L=gt[g];ye(L,Z,F),K.add(L)}else ye(gt,Z,F),K.add(gt)}),u=x.pop(),K},this.compileAsync=function(w,z,Z=null){let K=this.compile(w,z,Z);return new Promise(F=>{function gt(){if(K.forEach(function(g){Ut.get(g).currentProgram.isReady()&&K.delete(g)}),K.size===0){F(w);return}setTimeout(gt,10)}Gt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let oe=null;function pi(w){oe&&oe(w)}function Ae(){Hi.stop()}function gc(){Hi.start()}let Hi=new oM;Hi.setAnimationLoop(pi),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){oe=w,st.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},st.addEventListener("sessionstart",Ae),st.addEventListener("sessionend",gc),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(z),z=st.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,z,U),u=zt.get(w,x.length),u.init(z),x.push(u),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),jt.setFromProjectionMatrix(lt,Mi,z.reversedDepth),nt=this.localClippingEnabled,Yt=xt.init(this.clippingPlanes,nt),m=$.get(w,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){let gt=M.xr.getDepthSensingMesh();gt!==null&&ln(gt,z,-1/0,M.sortObjects)}ln(w,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Mt,Et),Zt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Zt&&tt.addToRenderList(m,w),this.info.render.frame++,Yt===!0&&xt.beginShadows();let Z=u.state.shadowsArray;B.render(Z,w,z),Yt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,F=m.transmissive;if(u.setupLights(),z.isArrayCamera){let gt=z.cameras;if(F.length>0)for(let g=0,L=gt.length;g<L;g++){let O=gt[g];Ja(K,F,w,O)}Zt&&tt.render(w);for(let g=0,L=gt.length;g<L;g++){let O=gt[g];Vi(m,w,O,O.viewport)}}else F.length>0&&Ja(K,F,w,z),Zt&&tt.render(w),Vi(m,w,z);U!==null&&C===0&&(kt.updateMultisampleRenderTarget(U),kt.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,z),ht.resetDefaultState(),A=-1,S=null,x.pop(),x.length>0?(u=x[x.length-1],Yt===!0&&xt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ln(w,z,Z,K){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||jt.intersectsSprite(w)){K&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(lt);let g=G.update(w),L=w.material;L.visible&&m.push(w,g,L,Z,Ht.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||jt.intersectsObject(w))){let g=G.update(w),L=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(g.boundingSphere===null&&g.computeBoundingSphere(),Ht.copy(g.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(lt)),Array.isArray(L)){let O=g.groups;for(let X=0,H=O.length;X<H;X++){let q=O[X],mt=L[q.materialIndex];mt&&mt.visible&&m.push(w,g,mt,Z,Ht.z,q)}}else L.visible&&m.push(w,g,L,Z,Ht.z,null)}}let gt=w.children;for(let g=0,L=gt.length;g<L;g++)ln(gt[g],z,Z,K)}function Vi(w,z,Z,K){let F=w.opaque,gt=w.transmissive,g=w.transparent;u.setupLightsView(Z),Yt===!0&&xt.setGlobalState(M.clippingPlanes,Z),K&&Rt.viewport(D.copy(K)),F.length>0&&oa(F,z,Z),gt.length>0&&oa(gt,z,Z),g.length>0&&oa(g,z,Z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ja(w,z,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new Bi(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?go:Ei,minFilter:aa,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let gt=u.state.transmissionRenderTarget[K.id],g=K.viewport||D;gt.setSize(g.z*M.transmissionResolutionScale,g.w*M.transmissionResolutionScale);let L=M.getRenderTarget(),O=M.getActiveCubeFace(),X=M.getActiveMipmapLevel();M.setRenderTarget(gt),M.getClearColor(k),Q=M.getClearAlpha(),Q<1&&M.setClearColor(16777215,.5),M.clear(),Zt&&tt.render(Z);let H=M.toneMapping;M.toneMapping=ms;let q=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),Yt===!0&&xt.setGlobalState(M.clippingPlanes,K),oa(w,Z,K),kt.updateMultisampleRenderTarget(gt),kt.updateRenderTargetMipmap(gt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let dt=0,bt=z.length;dt<bt;dt++){let It=z[dt],Ot=It.object,ft=It.geometry,Lt=It.material,Dt=It.group;if(Lt.side===Nn&&Ot.layers.test(K.layers)){let Vt=Lt.side;Lt.side=wn,Lt.needsUpdate=!0,Ti(Ot,Z,K,ft,Lt,Dt),Lt.side=Vt,Lt.needsUpdate=!0,mt=!0}}mt===!0&&(kt.updateMultisampleRenderTarget(gt),kt.updateRenderTargetMipmap(gt))}M.setRenderTarget(L,O,X),M.setClearColor(k,Q),q!==void 0&&(K.viewport=q),M.toneMapping=H}function oa(w,z,Z){let K=z.isScene===!0?z.overrideMaterial:null;for(let F=0,gt=w.length;F<gt;F++){let g=w[F],L=g.object,O=g.geometry,X=g.group,H=g.material;H.allowOverride===!0&&K!==null&&(H=K),L.layers.test(Z.layers)&&Ti(L,z,Z,O,H,X)}}function Ti(w,z,Z,K,F,gt){w.onBeforeRender(M,z,Z,K,F,gt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(M,z,Z,K,w,gt),F.transparent===!0&&F.side===Nn&&F.forceSinglePass===!1?(F.side=wn,F.needsUpdate=!0,M.renderBufferDirect(Z,z,K,F,w,gt),F.side=hs,F.needsUpdate=!0,M.renderBufferDirect(Z,z,K,F,w,gt),F.side=Nn):M.renderBufferDirect(Z,z,K,F,w,gt),w.onAfterRender(M,z,Z,K,F,gt)}function vs(w,z,Z){z.isScene!==!0&&(z=Bt);let K=Ut.get(w),F=u.state.lights,gt=u.state.shadowsArray,g=F.state.version,L=et.getParameters(w,F.state,gt,z,Z),O=et.getProgramCacheKey(L),X=K.programs;K.environment=w.isMeshStandardMaterial?z.environment:null,K.fog=z.fog,K.envMap=(w.isMeshStandardMaterial?Se:Te).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,X===void 0&&(w.addEventListener("dispose",it),X=new Map,K.programs=X);let H=X.get(O);if(H!==void 0){if(K.currentProgram===H&&K.lightsStateVersion===g)return Ao(w,L),H}else L.uniforms=et.getUniforms(w),w.onBeforeCompile(L,M),H=et.acquireProgram(L,O),X.set(O,H),K.uniforms=L.uniforms;let q=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(q.clippingPlanes=xt.uniform),Ao(w,L),K.needsLights=ja(w),K.lightsStateVersion=g,K.needsLights&&(q.ambientLightColor.value=F.state.ambient,q.lightProbe.value=F.state.probe,q.directionalLights.value=F.state.directional,q.directionalLightShadows.value=F.state.directionalShadow,q.spotLights.value=F.state.spot,q.spotLightShadows.value=F.state.spotShadow,q.rectAreaLights.value=F.state.rectArea,q.ltc_1.value=F.state.rectAreaLTC1,q.ltc_2.value=F.state.rectAreaLTC2,q.pointLights.value=F.state.point,q.pointLightShadows.value=F.state.pointShadow,q.hemisphereLights.value=F.state.hemi,q.directionalShadowMap.value=F.state.directionalShadowMap,q.directionalShadowMatrix.value=F.state.directionalShadowMatrix,q.spotShadowMap.value=F.state.spotShadowMap,q.spotLightMatrix.value=F.state.spotLightMatrix,q.spotLightMap.value=F.state.spotLightMap,q.pointShadowMap.value=F.state.pointShadowMap,q.pointShadowMatrix.value=F.state.pointShadowMatrix),K.currentProgram=H,K.uniformsList=null,H}function To(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=So.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Ao(w,z){let Z=Ut.get(w);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Qa(w,z,Z,K,F){z.isScene!==!0&&(z=Bt),kt.resetTextureUnits();let gt=z.fog,g=K.isMeshStandardMaterial?z.environment:null,L=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Pa,O=(K.isMeshStandardMaterial?Se:Te).get(K.envMap||g),X=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,H=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),q=!!Z.morphAttributes.position,mt=!!Z.morphAttributes.normal,dt=!!Z.morphAttributes.color,bt=ms;K.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=M.toneMapping);let It=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ot=It!==void 0?It.length:0,ft=Ut.get(K),Lt=u.state.lights;if(Yt===!0&&(nt===!0||w!==S)){let pe=w===S&&K.id===A;xt.setState(K,w,pe)}let Dt=!1;K.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Lt.state.version||ft.outputColorSpace!==L||F.isBatchedMesh&&ft.batching===!1||!F.isBatchedMesh&&ft.batching===!0||F.isBatchedMesh&&ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&ft.instancing===!1||!F.isInstancedMesh&&ft.instancing===!0||F.isSkinnedMesh&&ft.skinning===!1||!F.isSkinnedMesh&&ft.skinning===!0||F.isInstancedMesh&&ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&ft.instancingMorph===!1&&F.morphTexture!==null||ft.envMap!==O||K.fog===!0&&ft.fog!==gt||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==xt.numPlanes||ft.numIntersection!==xt.numIntersection)||ft.vertexAlphas!==X||ft.vertexTangents!==H||ft.morphTargets!==q||ft.morphNormals!==mt||ft.morphColors!==dt||ft.toneMapping!==bt||ft.morphTargetsCount!==Ot)&&(Dt=!0):(Dt=!0,ft.__version=K.version);let Vt=ft.currentProgram;Dt===!0&&(Vt=vs(K,z,F));let de=!1,te=!1,ze=!1,se=Vt.getUniforms(),le=ft.uniforms;if(Rt.useProgram(Vt.program)&&(de=!0,te=!0,ze=!0),K.id!==A&&(A=K.id,te=!0),de||S!==w){Rt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),se.setValue(N,"projectionMatrix",w.projectionMatrix),se.setValue(N,"viewMatrix",w.matrixWorldInverse);let Ce=se.map.cameraPosition;Ce!==void 0&&Ce.setValue(N,St.setFromMatrixPosition(w.matrixWorld)),Pt.logarithmicDepthBuffer&&se.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&se.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,te=!0,ze=!0)}if(F.isSkinnedMesh){se.setOptional(N,F,"bindMatrix"),se.setOptional(N,F,"bindMatrixInverse");let pe=F.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),se.setValue(N,"boneTexture",pe.boneTexture,kt))}F.isBatchedMesh&&(se.setOptional(N,F,"batchingTexture"),se.setValue(N,"batchingTexture",F._matricesTexture,kt),se.setOptional(N,F,"batchingIdTexture"),se.setValue(N,"batchingIdTexture",F._indirectTexture,kt),se.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&se.setValue(N,"batchingColorTexture",F._colorsTexture,kt));let we=Z.morphAttributes;if((we.position!==void 0||we.normal!==void 0||we.color!==void 0)&&J.update(F,Z,Vt),(te||ft.receiveShadow!==F.receiveShadow)&&(ft.receiveShadow=F.receiveShadow,se.setValue(N,"receiveShadow",F.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(le.envMap.value=O,le.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&z.environment!==null&&(le.envMapIntensity.value=z.environmentIntensity),te&&(se.setValue(N,"toneMappingExposure",M.toneMappingExposure),ft.needsLights&&vc(le,ze),gt&&K.fog===!0&&ct.refreshFogUniforms(le,gt),ct.refreshMaterialUniforms(le,K,W,ot,u.state.transmissionRenderTarget[w.id]),So.upload(N,To(ft),le,kt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(So.upload(N,To(ft),le,kt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&se.setValue(N,"center",F.center),se.setValue(N,"modelViewMatrix",F.modelViewMatrix),se.setValue(N,"normalMatrix",F.normalMatrix),se.setValue(N,"modelMatrix",F.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let pe=K.uniformsGroups;for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++){let ae=pe[Ce];Nt.update(ae,Vt),Nt.bind(ae,Vt)}}return Vt}function vc(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function ja(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,z,Z){let K=Ut.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=z,Ut.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let Z=Ut.get(w);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0};let wo=N.createFramebuffer();this.setRenderTarget=function(w,z=0,Z=0){U=w,T=z,C=Z;let K=!0,F=null,gt=!1,g=!1;if(w){let O=Ut.get(w);if(O.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(O.__webglFramebuffer===void 0)kt.setupRenderTarget(w);else if(O.__hasExternalTextures)kt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let q=w.depthTexture;if(O.__boundDepthTexture!==q){if(q!==null&&Ut.has(q)&&(w.width!==q.image.width||w.height!==q.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(w)}}let X=w.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(g=!0);let H=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(H[z])?F=H[z][Z]:F=H[z],gt=!0):w.samples>0&&kt.useMultisampledRTT(w)===!1?F=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(H)?F=H[Z]:F=H,D.copy(w.viewport),P.copy(w.scissor),V=w.scissorTest}else D.copy(vt).multiplyScalar(W).floor(),P.copy(qt).multiplyScalar(W).floor(),V=Ft;if(Z!==0&&(F=wo),Rt.bindFramebuffer(N.FRAMEBUFFER,F)&&K&&Rt.drawBuffers(w,F),Rt.viewport(D),Rt.scissor(P),Rt.setScissorTest(V),gt){let O=Ut.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,O.__webglTexture,Z)}else if(g){let O=z;for(let X=0;X<w.textures.length;X++){let H=Ut.get(w.textures[X]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+X,H.__webglTexture,Z,O)}}else if(w!==null&&Z!==0){let O=Ut.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,O.__webglTexture,Z)}A=-1},this.readRenderTargetPixels=function(w,z,Z,K,F,gt,g,L=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&g!==void 0&&(O=O[g]),O){Rt.bindFramebuffer(N.FRAMEBUFFER,O);try{let X=w.textures[L],H=X.format,q=X.type;if(!Pt.textureFormatReadable(H)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-K&&Z>=0&&Z<=w.height-F&&(w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(z,Z,K,F,_t.convert(H),_t.convert(q),gt))}finally{let X=U!==null?Ut.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(w,z,Z,K,F,gt,g,L=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&g!==void 0&&(O=O[g]),O)if(z>=0&&z<=w.width-K&&Z>=0&&Z<=w.height-F){Rt.bindFramebuffer(N.FRAMEBUFFER,O);let X=w.textures[L],H=X.format,q=X.type;if(!Pt.textureFormatReadable(H))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,gt.byteLength,N.STREAM_READ),w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+L),N.readPixels(z,Z,K,F,_t.convert(H),_t.convert(q),0);let dt=U!==null?Ut.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,dt);let bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await I1(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,gt),N.deleteBuffer(mt),N.deleteSync(bt),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,Z=0){let K=Math.pow(2,-Z),F=Math.floor(w.image.width*K),gt=Math.floor(w.image.height*K),g=z!==null?z.x:0,L=z!==null?z.y:0;kt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,g,L,F,gt),Rt.unbindTexture()};let Co=N.createFramebuffer(),Ro=N.createFramebuffer();this.copyTextureToTexture=function(w,z,Z=null,K=null,F=0,gt=null){gt===null&&(F!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=F,F=0):gt=0);let g,L,O,X,H,q,mt,dt,bt,It=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(Z!==null)g=Z.max.x-Z.min.x,L=Z.max.y-Z.min.y,O=Z.isBox3?Z.max.z-Z.min.z:1,X=Z.min.x,H=Z.min.y,q=Z.isBox3?Z.min.z:0;else{let we=Math.pow(2,-F);g=Math.floor(It.width*we),L=Math.floor(It.height*we),w.isDataArrayTexture?O=It.depth:w.isData3DTexture?O=Math.floor(It.depth*we):O=1,X=0,H=0,q=0}K!==null?(mt=K.x,dt=K.y,bt=K.z):(mt=0,dt=0,bt=0);let Ot=_t.convert(z.format),ft=_t.convert(z.type),Lt;z.isData3DTexture?(kt.setTexture3D(z,0),Lt=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(kt.setTexture2DArray(z,0),Lt=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(z,0),Lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let Dt=N.getParameter(N.UNPACK_ROW_LENGTH),Vt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),de=N.getParameter(N.UNPACK_SKIP_PIXELS),te=N.getParameter(N.UNPACK_SKIP_ROWS),ze=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,X),N.pixelStorei(N.UNPACK_SKIP_ROWS,H),N.pixelStorei(N.UNPACK_SKIP_IMAGES,q);let se=w.isDataArrayTexture||w.isData3DTexture,le=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let we=Ut.get(w),pe=Ut.get(z),Ce=Ut.get(we.__renderTarget),Fe=Ut.get(pe.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Ce.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ae=0;ae<O;ae++)se&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,F,q+ae),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ut.get(z).__webglTexture,gt,bt+ae)),N.blitFramebuffer(X,H,g,L,mt,dt,g,L,N.DEPTH_BUFFER_BIT,N.NEAREST);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Ut.has(w)){let we=Ut.get(w),pe=Ut.get(z);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Co),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ro);for(let Ce=0;Ce<O;Ce++)se?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.__webglTexture,F,q+Ce):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,we.__webglTexture,F),le?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.__webglTexture,gt,bt+Ce):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,gt),F!==0?N.blitFramebuffer(X,H,g,L,mt,dt,g,L,N.COLOR_BUFFER_BIT,N.NEAREST):le?N.copyTexSubImage3D(Lt,gt,mt,dt,bt+Ce,X,H,g,L):N.copyTexSubImage2D(Lt,gt,mt,dt,X,H,g,L);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else le?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Lt,gt,mt,dt,bt,g,L,O,Ot,ft,It.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,gt,mt,dt,bt,g,L,O,Ot,It.data):N.texSubImage3D(Lt,gt,mt,dt,bt,g,L,O,Ot,ft,It):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,gt,mt,dt,g,L,Ot,ft,It.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,gt,mt,dt,It.width,It.height,Ot,It.data):N.texSubImage2D(N.TEXTURE_2D,gt,mt,dt,g,L,Ot,ft,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,de),N.pixelStorei(N.UNPACK_SKIP_ROWS,te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze),gt===0&&z.generateMipmaps&&N.generateMipmap(Lt),Rt.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?kt.setTextureCube(w,0):w.isData3DTexture?kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?kt.setTexture2DArray(w,0):kt.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){T=0,C=0,U=null,Rt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),n.unpackColorSpace=he._getUnpackColorSpace()}};var Uf=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],di={...Object.fromEntries(Uf.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},Bg="quiet-sea-settings-v4";function dM(){try{let e=JSON.parse(localStorage.getItem(Bg)||"null");return!e||typeof e!="object"?{...di}:{...Object.fromEntries(Uf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:di.outlineColor}}catch{return{...di}}}var pM=`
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
`,Lf=class{constructor(){this.renderer=new bo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Tn,this.camera=new vn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Ba;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,f=c+1;s.push(o,c,l,l,c,f)}this.geometry=new ui,this.geometry.setAttribute("position",new li(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:di.blockSize},uCohesion:{value:di.cohesion},uDarkAmount:{value:di.darkAmount},uCreamAmount:{value:di.creamAmount},uOutline:{value:di.outline},uOutlineColor:{value:new Y(241/255,213/255,156/255)},uResolution:{value:new ue(1440,900)}},this.material=new Kn({uniforms:this.uniforms,side:Nn,transparent:!0,vertexShader:pM+`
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
        }`,fragmentShader:pM+`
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
        }`}),this.mesh=new _n(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...di},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let f=this.uniforms;f.uTime.value=s.elapsed,f.uWind.value=s.wind,f.uDay.value=s.time,f.uCloud.value=s.cloud,f.uHeight.value=this.settings.height,f.uLength.value=this.settings.length,f.uGlint.value=this.settings.glint,f.uBlockSize.value=this.settings.blockSize,f.uCohesion.value=this.settings.cohesion,f.uDarkAmount.value=this.settings.darkAmount,f.uCreamAmount.value=this.settings.creamAmount,f.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;f.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var Nf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],Ya={...Object.fromEntries(Nf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},zg="quiet-sea-paper-v1";function mM(){try{let e=JSON.parse(localStorage.getItem(zg)||"null");if(!e||typeof e!="object")return{...Ya};let t=Object.fromEntries(Nf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ya[n];return t}catch{return{...Ya}}}var If=class{constructor(){this.settings={...Ya},this.renderer=new bo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hi,this.scene=new Ba,this.camera=new Fa(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new oc(16777215,.65),this.scene.add(this.ambient),this.light=new rc(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new ee,front:new ee,mix:new ee}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new ui,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let h=i*2+d;o.push(h,h+i,h+1,h+1,h+i,h+i+1)}a.setAttribute("position",new yn(r,3).setUsage(dg)),a.setIndex(o);let l=new yn(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new ic({color:16777215,side:Nn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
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
        `)};let f=new _n(a,c);f.renderOrder=s,f.castShadow=s>0,f.receiveShadow=!0,f.frustumCulled=!1,this.scene.add(f),this.sheets.push({mesh:f,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,f=t.canvas.height,d=Math.min(1,1920/c),h=Math.round(c*d),p=Math.round(f*d);if(h!==this.width||p!==this.height){this.width=h,this.height=p,this.renderer.setSize(h,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let M=this.light.shadow.camera;M.left=-n*.8,M.right=n*.8,M.top=800,M.bottom=-800,M.updateProjectionMatrix()}let v=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=v*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let b=gg.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-b*.25,1-b*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,y=i/2+24+u+20*m;this.contactContour=[];let x=(M,_)=>Math.sin(M*(4.2+_*.32)+_*1.87+this.clock*.35)*.65+Math.sin(M*9.1-_*.8-this.clock*.22)*.22+Math.sin(M*2.1+_)*.3;for(let M=0;M<r;M++){let _=this.sheets[M],T=M/(r-1),C=M*(a.thickness+3),U=_.geometry.attributes.position;for(let A=0;A<=o;A++){let S=A/o*2-1,D=S*(n/2+65),P;if(M===0)P=i*.39+(Math.sin(S*3.9+this.clock*.22)*19+Math.sin(S*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(M===1)P=(i*.39+y)*.5+(x(S,M)-x(0,M))*13*a.amplitude,P-=Math.pow(Math.abs(S),1.7)*a.curvature*20;else{let Q=(M-2)/Math.max(1,r-3),j=y+Math.pow(Q,1.08)*(i-y+65)*a.spacing,ot=Math.pow(Math.abs(S),1.7)*a.curvature*(28+Q*110),W=(x(S,M)-x(0,M))*(17+Q*32)*a.amplitude*(1+s.wind*.45);P=j-ot+W,M===2&&this.contactContour.push([D+n/2,P])}let V=_.geometry.attributes.paperPattern,k=D+M*19;V.setXY(A,k,0),V.setXY(l+A,k,i+150-P),V.setXY(l*2+A,k,0),V.setXY(l*3+A,k,0),U.setXYZ(A,D,-P,C),U.setXYZ(l+A,D,-i-150,C),U.setXYZ(l*2+A,D,-P,C),U.setXYZ(l*3+A,D,-P,C-a.thickness)}U.needsUpdate=!0,_.geometry.attributes.paperPattern.needsUpdate=!0,_.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,T),this.colors.mix.multiplyScalar(1-b*.57-s.cloud*.12),_.material.color.copy(this.colors.mix),_.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var Of=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Za={...Object.fromEntries(Of.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},Fg="quiet-sea-mineral-bands-v1";function gM(){try{let e=JSON.parse(localStorage.getItem(Fg)||"null");if(!e||typeof e!="object")return{...Za};let t=Object.fromEntries(Of.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Za[n];return t}catch{return{...Za}}}var In=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},vM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),mc=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),yM=(e,t=1)=>`rgba(${e.join(",")},${t})`,Pf=class{constructor(){this.settings={...Za},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=In(a+43)*t,o=In(a+971)*n,l=.4+In(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*In(a+136))}for(let a=0;a<t*n/1100;a++){let r=In(a+727)*t,o=In(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(In(a*19+l)-.5)*13,o+(In(a*23+l+74)-.5)*10,.7+In(l+a)*2,.6+In(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=vM(a.waterColor),h=vM(a.threadColor),p=[d,mc(d,[88,135,162],.57),mc(d,h,.24),mc(d,h,.57),h].map(m=>mc(m,[17,45,59],f*.63+s.cloud*.055)),v=[0,.075,.225,.445,.74],b=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let u=Math.sin(c*.7+m*1.6)*l*.008,y=o+l*Math.pow(v[m],1/a.height),x=l*b[m]*(.5+a.length*.5),M=(m%2?1:-1)*l*.012*a.transparency,_=y-x*.5+u,T=y+x*.5+u,C=l*(.012+m*.009)*a.height*(1+s.wind*.2),U=S=>{let D=S/n,P=D*(6.5+a.length*1.3);return _+(T-_)*D+M*Math.sin(D*3)+C*(Math.sin(P-c*1.4+m*1.35)+.22*Math.sin(P*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,U(-8));for(let S=0;S<=n+8;S+=6)t.lineTo(S,U(S));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=yM(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let A=Math.round(n*l/2600*a.density/50);for(let S=0;S<A;S++){let D=In(S+m*523)*n,P=o+In(S+m*922+48)*l;t.fillStyle=yM(mc(p[m],[193,206,179],.24),.16);let V=1+In(S+683)*3;t.fillRect(D,P,V,1+In(S+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Bf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],Ka={...Object.fromEntries(Bf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},Hg="quiet-sea-gold-ink-v1";function _M(){try{let e=JSON.parse(localStorage.getItem(Hg)||"null");if(!e||typeof e!="object")return{...Ka};let t=Object.fromEntries(Bf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ka[n];return t}catch{return{...Ka}}}var Je=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},xM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),MM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),zf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...Ka},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=Je(a+23)*t,o=Je(a+492)*n,l=.3+Je(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+Je(a+172)))}for(let a=0;a<t*n/230;a++){let r=Je(a+715)*t,o=Je(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+Je(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+Je(a+192)*5,o+(Je(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,f=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=MM(xM(a.baseColor),[5,22,52],f*.53),h=MM(xM(a.lineColor),[204,170,96],f*.2),p=(T=1)=>`rgba(${h.join(",")},${T})`,v=T=>l+Math.min(31,c*.048)*a.height*(Math.sin(T/Math.max(400,n)*9+o*.14)+.38*Math.sin(T/Math.max(400,n)*19-.7))+Math.sin(T*.075)*.65,b=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(T,C)=>{for(let U of b){let A=(T-U.x)/U.rx,S=(C-U.y)/U.ry,D=A*A+S*S,P=(2.65+.13*Math.sin(o*.2+U.seed))*Math.exp(-D*.65),V=Math.cos(P),k=Math.sin(P);T=U.x+(A*V-S*k)*U.rx,C=U.y+(A*k+S*V)*U.ry}return[T,C]},u=(T,C)=>{if(T.length<2)return;let U=T.map((A,S)=>{let D=T[Math.max(0,S-1)],P=T[Math.min(T.length-1,S+1)],V=P[0]-D[0],k=P[1]-D[1],Q=Math.hypot(V,k)||1;return[-k/Q,V/Q]});t.fillStyle=p(C),t.beginPath();for(let A=0;A<T.length;A++){let[S,D,P]=T[A],[V,k]=U[A];A===0?t.moveTo(S+V*P,D+k*P):t.lineTo(S+V*P,D+k*P)}for(let A=T.length-1;A>=0;A--){let[S,D,P]=T[A],[V,k]=U[A];t.lineTo(S-V*P,D-k*P)}t.closePath(),t.fill()},y=(T,C)=>{let U=(T-n*.5)/Math.max(500,n)*8/a.length,A=Math.min(.145,.105*a.height*(1+s.wind*.2)),S=c*A*(.35+.65*C),D=C*3.2+.3*Math.sin(C*4);return v(T)+C*(i-v(T))+S*(Math.sin(U+o*.28+D)+.32*Math.sin(U*1.65-o*.17-C*2)+.09*Math.sin(U*5.7+C*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,v(0));for(let T=0;T<=n+8;T+=5)t.lineTo(T,v(T));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let x=Math.round(a.density);for(let T=-2;T<x+3;T++){let C=(T+.8*Je(T+75))/x,U=Je(T+153)*6.283,A=(.4+Je(T+941)*.33)*(1-s.cloud*.12),S=(.45+a.width*2.15)*(.6+.4*Math.max(0,C))*(.6+Je(T+623)),D=k=>y(k,C)+Math.sin(k*.1+U)*.65+Math.sin(k*.43+T)*.32,P=[],V=()=>{if(P.length<2){P=[];return}u(P,A*(.5+.5*Je(P[0][0]+T*331))),P=[]};for(let k=-8;k<=n+8;k+=3){let Q=Math.floor((k+8)/Math.max(13,n/49));if(Je(T*137+Q)>.82){V();continue}let j=.05+1.35*Math.pow(.5+.5*Math.sin(k*.023+U),2.1)+.32*Je(Math.floor(k/3)+T*739),[ot,W]=m(k,D(k));P.push([ot,W,Math.max(.08,S*j*.5)])}V()}let M=Math.round(a.spectrum*n*c/10500);for(let T=0;T<M;T++){let C=(.02+.96*Je(T+1923))*n,U=.025+.95*Je(T+836),[A,S]=m(C,y(C,U)),D=(2.2+Je(T+418)*4.2)*(.65+.35*U),P=.78+.15*Math.sin(o*.65+T*3.7);t.fillStyle=p(P),t.beginPath(),t.moveTo(A,S-D*1.5),t.quadraticCurveTo(A+D*.2,S-D*.18,A+D*.75,S),t.quadraticCurveTo(A+D*.17,S+D*.2,A,S+D*1.5),t.quadraticCurveTo(A-D*.2,S+D*.2,A-D*.75,S),t.quadraticCurveTo(A-D*.18,S-D*.2,A,S-D*1.5),t.fill(),T%4===0&&(t.fillStyle=p(.45),t.fillRect(A+D*1.6,S+D,1,1))}let _=[];for(let T=0;T<=n+3;T+=3){if(Je(Math.floor(T/19)+319)>.9){u(_,.8),_=[];continue}let C=.25+1.1*Math.pow(.5+.5*Math.sin(T*.028+.8),1.6);_.push([T,v(T)+.7,(.6+a.width*1.4)*C])}u(_,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var WC=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],qC=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],Vg=WC.map((e,t)=>({title:e,works:qC.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var YC=["cel","paper","mineral","gold","pixel"];function SM(e){let t=document.createElement("canvas");t.className="is-current",t.setAttribute("aria-hidden","true"),e.append(t);let n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas");i.width=48,i.height=12;let s=i.getContext("2d",{willReadFrequently:!0}),a=null,r=-1/0,o=!0,l=new ResizeObserver(()=>{o=!0});l.observe(e);function c(){let f=e.getBoundingClientRect();if(!f.width||!f.height||!a)return;t.width=2,t.height=Math.max(2,Math.round(f.height));let d=v=>"rgb("+v.map(Math.round).join(",")+")",h=a.map(v=>Math.max(4,v*.23)),p=n.createLinearGradient(0,0,0,t.height*.58);p.addColorStop(0,d(a)),p.addColorStop(.28,d(a.map((v,b)=>v*.55+h[b]*.45))),p.addColorStop(.7,d(a.map((v,b)=>v*.12+h[b]*.88))),p.addColorStop(1,d(h)),n.fillStyle=p,n.fillRect(0,0,t.width,t.height),e.dataset.surfaceColor=d(a),e.dataset.deepColor=d(h),o=!1}return{setTheme(f){e.dataset.theme=YC[f]},syncSurface(f,d){if(!f.width||!f.height||!o&&d-r<180)return;r=d,s.drawImage(f,0,f.height*.72,f.width,f.height*.26,0,0,i.width,i.height);let h=s.getImageData(0,0,i.width,i.height).data,p=new Map;for(let m=0;m<h.length;m+=4){let u=(h[m]>>4)*256+(h[m+1]>>4)*16+(h[m+2]>>4),y=p.get(u);y||(y=[0,0,0,0],p.set(u,y)),y[0]+=h[m],y[1]+=h[m+1],y[2]+=h[m+2],y[3]++}let v=[...p.values()].reduce((m,u)=>u[3]>m[3]?u:m),b=v.slice(0,3).map(m=>m/v[3]);a=a?a.map((m,u)=>m+(b[u]-m)*.35):b,c()},dispose(){l.disconnect(),t.remove()}}}function bM(e){let t=e.querySelector(".dive-slider-handle"),n=document.createElement("span");n.className="slider-light-field",n.setAttribute("aria-hidden","true"),e.append(n);let i=new Set,s=-1,a=0,r=0,o=h=>(h+.5)/5*100,l=document.createElement("span");l.className="slider-stops",l.setAttribute("aria-hidden","true");let c=Array.from({length:5},(h,p)=>{let v=document.createElement("i");return v.className="slider-stop",v.style.left=o(p)+"%",v.dataset.stop=String(p),l.append(v),v});e.insertBefore(l,t);function f(){clearTimeout(r);for(let h of i)h.cancel();i.clear(),n.replaceChildren()}function d(h,p,v,b=!1,m){let u=h.animate(p,{fill:"both",...v});i.add(u);let y=()=>{i.delete(u),b&&h.remove()};return u.onfinish=()=>{y(),u.oncancel=null,u.cancel(),m?.()},u.oncancel=y,u}return{select(h,p=!0){if(h===s)return;let v=s,b=++a;if(s=h,f(),c.forEach((_,T)=>{_.classList.toggle("is-current",T===h),_.classList.remove("is-lit")}),t.style.left=o(h)+"%",e.style.setProperty("--stop",String(h)),e.dataset.lightMotion="idle",!p||v<0||matchMedia("(prefers-reduced-motion: reduce)").matches){c[h].classList.add("is-lit");return}e.dataset.lightMotion="attracting";let m=e.clientWidth,u=o(v)/100*m,y=o(h)/100*m,x=t.cloneNode(!1);x.classList.add("slider-old-light"),x.style.left=o(v)+"%",n.append(x),d(x,[{opacity:.85,transform:"translateX(-50%) scaleX(1)"},{opacity:0,transform:"translateX(-50%) scaleX(.25)"}],{duration:380,easing:"ease-in"},!0);let M=document.createElement("i");M.className="slider-attractor",M.style.left=o(h)+"%",n.append(M),d(M,[{opacity:0,transform:"translate(-50%,-50%) scale(.4)"},{opacity:.15,offset:.3,transform:"translate(-50%,-50%) scale(.7)"},{opacity:.55,offset:.8,transform:"translate(-50%,-50%) scale(1.2)"},{opacity:0,transform:"translate(-50%,-50%) scale(.8)"}],{duration:900},!0);for(let _=0;_<14;_++){let T=document.createElement("i");T.className="slider-light-mote",n.append(T);let C=u+Math.sin(_*2.4)*Math.min(32,m*.04),U=Math.sin(_*1.7)*5,A=y-C,S=(D,P,V)=>`translate3d(${C+A*D}px,${P}px,0) scaleX(${V})`;d(T,[{offset:0,opacity:0,transform:S(0,U,.5)},{offset:.16,opacity:.8,transform:S(.025,U*.9,1)},{offset:.52,opacity:1,transform:S(.22,U*.6,2.5)},{offset:.83,opacity:.9,transform:S(.66,U*.2,4)},{offset:1,opacity:0,transform:S(1,0,.25)}],{duration:560+_%4*45,delay:_%5*16,easing:"cubic-bezier(.3,0,.9,.55)"},!0)}r=setTimeout(()=>{b===a&&(c[h].classList.add("is-lit"),e.dataset.lightMotion="igniting")},780),d(t,[{offset:0,opacity:.03,transform:"translateX(-50%) scaleX(.15)"},{offset:.5,opacity:.08,transform:"translateX(-50%) scaleX(.25)"},{offset:.72,opacity:.7,transform:"translateX(-50%) scaleX(.8)"},{offset:1,opacity:1,transform:"translateX(-50%) scaleX(1)"}],{duration:1100,easing:"ease-out"},!1,()=>{b===a&&(e.dataset.lightMotion="idle")})},dispose(){f(),l.remove(),n.remove()}}}function EM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui";let o=Array.from({length:49},(B,tt)=>{let J=-Math.PI/2+tt*Math.PI/48,pt=tt%4===0?274:280;return`<path d="M${(pt*Math.cos(J)).toFixed(2)} ${(300+pt*Math.sin(J)).toFixed(2)}L${(286*Math.cos(J)).toFixed(2)} ${(300+286*Math.sin(J)).toFixed(2)}"/>`}).join(""),l=Array.from({length:12},(B,tt)=>`<path d="${Array.from({length:145},(pt,At)=>{let _t=-Math.PI/2+At*Math.PI/144,ht=90+tt*10+7*Math.sin(_t*20+tt*.8);return`${At?"L":"M"}${(ht*Math.cos(_t)).toFixed(2)} ${(300+ht*Math.sin(_t)).toFixed(2)}`}).join("")}"/>`).join(""),c=[-1,1].map(B=>`<g transform="translate(0 300) scale(1 ${B})"><path d="M293 0C287 28 299 42 282 67C275 80 271 67 280 62C294 57 288 100 265 119C255 127 256 110 267 112M251 143C244 156 255 164 240 177C228 188 223 175 234 170C245 167 224 204 205 212M184 230C171 235 179 250 159 253C145 256 150 240 159 242M130 266C117 272 122 282 103 283C90 283 96 271 105 273M76 287C62 293 54 282 42 293L10 296"/><path d="M279 62l6-9 2 11-8-2M234 170l9-4-3 10-6-6M159 242l7-7 1 10-8-3M105 273l8-5-1 9-7-4"/></g>`).join(""),f=[],d=[11,5,17,7,9,4,14],h=[5,3,6,4,7];for(let B=0,tt=0;B<360;tt++){let J=Math.min(360,B+d[tt%d.length]),pt=B*Math.PI/180,At=J*Math.PI/180;f.push(`<path class="dial-ring-segment" d="M${(298*Math.cos(pt)).toFixed(2)} ${(300+298*Math.sin(pt)).toFixed(2)}A298 298 0 0 1 ${(298*Math.cos(At)).toFixed(2)} ${(300+298*Math.sin(At)).toFixed(2)}"/>`),B=J+h[tt%h.length]}r.innerHTML=`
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
    </section>`,e.append(r);let p=B=>r.querySelector(B),v=p(".work-light"),b=p(".dive-view"),m=SM(a),u=p(".dive-story"),y=p(".dive-display"),x=p(".dive-dial-face"),M=p(".dive-surface"),_=p("#portfolio-sea"),T=bM(_),C=Vg.map(()=>0),U=[...e.children].filter(B=>B!==r),A=new AbortController,S=A.signal,D=p(".dive-dial"),P=p(".dive-dial-toggle"),V=p(".dial-ring-rotor"),k=p(".dial-cloak"),Q=p(".dial-rift"),j=Q.querySelector("path"),ot=0,W=0,Mt=0;function Et(B){Mt=B;let tt=D.clientWidth,pt=(_t=>{let ht=Math.max(0,Math.min(1,_t));return ht*ht*(3-2*ht)})((B-.68)/.32);function At(_t){let ht=_t,Nt=30/tt+(.7-30/tt)*B,I=(Nt+(1.05-Nt)*pt)*_t,st=1.05*_t*Math.pow(B,.85),yt=Math.sin(B*Math.PI)*Math.sin(B*Math.PI*2)*_t*.045,Tt=I*(.14+.412*pt),at=.1+.452*pt;return`M0 ${ht-st}C${Tt} ${ht-st+yt} ${I} ${ht-st*at} ${I} ${ht}C${I} ${ht+st*at} ${Tt} ${ht+st-yt} 0 ${ht+st}Z`}k.style.clipPath=`path('${At(tt)}')`,k.style.opacity=B>0?"1":"0",k.style.transform=`perspective(700px) rotateY(${-9*(1-B)}deg) skewY(${Math.sin(B*Math.PI)*1.2}deg)`,P.style.width=30+(.7*tt-30)*B+"px",j.setAttribute("d",At(300)),Q.style.opacity=String(Math.sin(B*Math.PI)*.55),D.style.setProperty("--cloak-tension",String(Math.sin(B*Math.PI))),D.dataset.revealProgress=B.toFixed(3)}function vt(B){if(clearTimeout(ot),B===D.classList.contains("is-open"))return;D.classList.toggle("is-open",B),D.classList.remove("is-arrived"),P.setAttribute("aria-expanded",String(B)),!B&&x.contains(document.activeElement)&&P.focus({preventScroll:!0}),x.inert=!B,cancelAnimationFrame(W);let tt=Mt,J=B?1:0,pt=performance.now(),At=(matchMedia("(prefers-reduced-motion: reduce)").matches?120:B?1250:700)*Math.abs(J-tt);function _t(ht){let Nt=At?Math.min(1,(ht-pt)/At):1,I=Nt*Nt*(3-2*Nt);Et(tt+(J-tt)*I),Nt<1?W=requestAnimationFrame(_t):B&&D.classList.add("is-arrived")}W=requestAnimationFrame(_t)}Et(0),window.addEventListener("resize",()=>Et(Mt),{signal:S});function qt(){clearTimeout(ot),ot=setTimeout(()=>{if(xt){qt();return}vt(!1)},1e3)}D.addEventListener("pointerenter",B=>{B.pointerType!=="touch"&&vt(!0)},{signal:S}),D.addEventListener("pointerleave",B=>{B.pointerType!=="touch"&&qt()},{signal:S}),P.addEventListener("click",()=>vt(!0),{signal:S}),P.addEventListener("keydown",B=>{(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),vt(!0))},{signal:S}),D.addEventListener("focusin",()=>clearTimeout(ot),{signal:S}),D.addEventListener("focusout",B=>{D.contains(B.relatedTarget)||qt()},{signal:S}),e.addEventListener("pointerdown",B=>{D.contains(B.target)||vt(!1)},{signal:S});let Ft=0,jt=0,Yt=!1,nt=null,lt=0,St=0,Ht=0,Bt=0,Zt=()=>Vg[Ft],Ne=()=>Zt().works[jt];function N(B,tt=!0){jt=B,C[Ft]=B,tt&&n(Ne().time),E()}function ve(B,tt){Ft!==B&&(Ft=B,jt=C[Ft],n(Ne().time),E()),tt&&t(B)}let Gt=-1,Pt=0,Rt=0,fe=.57,Ut=(B,tt)=>(B%tt+tt)%tt,kt=(B,tt)=>Ut(B+tt/2,tt)-tt/2,Te=matchMedia("(prefers-reduced-motion: reduce)");function Se(){let B=x.children.length;V.setAttribute("transform",`rotate(${-Pt*fe*180/Math.PI} 0 300)`);let tt=Math.min(1.46,B*fe/2);[...x.children].forEach((J,pt)=>{let At=kt(pt-Pt,B)*fe,_t=Math.max(0,Math.min(1,(tt-Math.abs(At))/.24));J.style.left=86*Math.cos(At)+"%",J.style.top=50+43*Math.sin(At)+"%",J.style.setProperty("--tick-visibility",String(_t)),J.style.visibility=_t<=.001?"hidden":"visible",J.tabIndex=_t<=.001?-1:0})}function R(){let B=Zt().works,tt=B.length;cancelAnimationFrame(Rt),Gt!==Ft&&(Gt=Ft,Pt=jt,x.replaceChildren(...B.map((Nt,I)=>{let st=document.createElement("button");st.type="button";let yt=document.createElement("span");yt.className="dial-time-ink",[...Nt.label].forEach((at,it)=>{let Ct=document.createElement("span");Ct.className="time-glyph",Ct.textContent=at,Ct.style.setProperty("--glyph",it),yt.append(Ct)});let Tt=document.createElement("span");Tt.className="dial-time-motes",Tt.setAttribute("aria-hidden","true");for(let at=0;at<15;at++){let it=document.createElement("i"),Ct=at*2.4;it.style.setProperty("--tx",(at%5-2)*8+"px"),it.style.setProperty("--dx",Math.cos(Ct)*(25+at%4*8)+"px"),it.style.setProperty("--dy",Math.sin(Ct)*(20+at%3*9)+"px"),it.style.setProperty("--spark",at%5),Tt.append(it)}return st.append(yt,Tt),st.setAttribute("aria-label",Nt.label+" "+Nt.title),st.onclick=()=>N(I),st}))),[...x.children].forEach((Nt,I)=>{Nt.setAttribute("aria-pressed",String(I===jt)),Nt.style.setProperty("--reveal-order",Math.abs(kt(I-jt,tt)))});let J=Pt,pt=kt(jt-J,tt);if(!Yt||Te.matches||Math.abs(pt)<.001){Pt=J+pt,Se();return}let At=performance.now(),_t=380+Math.abs(pt)*210;function ht(Nt){let I=Math.min(1,(Nt-At)/_t),st=I*I*(3-2*I);Pt=J+pt*st,Se(),I<1&&(Rt=requestAnimationFrame(ht))}Rt=requestAnimationFrame(ht)}function E(){let B=Ne();m.setTheme(Ft,B.time);let tt=document.createElement("h1");tt.textContent=B.title;let J=document.createElement("p");J.className="dive-kicker",J.textContent=Zt().title+" \xB7 "+B.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let pt=document.createElement("p");pt.textContent=B.summary;let At=document.createElement("div");if(At.className="dive-cover",B.cover){let _t=document.createElement("img");_t.src=B.cover,_t.alt=B.title,At.append(_t)}else At.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";u.replaceChildren(J,tt,pt),y.replaceChildren(At),y.scrollTop=0;for(let _t of B.sections){let ht=document.createElement("section"),Nt=document.createElement("h2"),I=document.createElement("p");Nt.textContent=_t.title,I.textContent=_t.text,ht.append(Nt,I),u.append(ht)}u.scrollTop=0,R(),_.setAttribute("aria-valuenow",String(Ft+1)),_.setAttribute("aria-valuetext",Zt().title),T.select(Ft,Yt)}function G(B){if(B!==Yt){Yt=B,St=0,Bt=performance.now()+1550,vt(!1),e.classList.toggle("is-dived",B),b.inert=!B;for(let tt of U)tt.inert=B;v.inert=B,B?(u.scrollTop=0,M.focus({preventScroll:!0})):(n(Ne().time),v.hidden=!1,v.focus({preventScroll:!0}))}}function et(){nt&&N(nt.index),G(!0)}v.onclick=et,M.onclick=()=>G(!1);let ct=null;function $(B){let tt=_.getBoundingClientRect(),J=Math.max(0,Math.min(4,Math.floor((B.clientX-tt.left)/tt.width*5)));J!==Ft&&ve(J,!0)}_.addEventListener("pointerdown",B=>{B.button===0&&(ct=B.pointerId,_.setPointerCapture(ct),_.focus({preventScroll:!0}),$(B))},{signal:S}),_.addEventListener("pointermove",B=>{B.pointerId===ct&&$(B)},{signal:S}),_.addEventListener("lostpointercapture",()=>{ct=null},{signal:S}),_.addEventListener("keydown",B=>{let tt={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};B.key in tt&&(B.preventDefault(),ve(Math.max(0,Math.min(4,Ft+tt[B.key])),!0))},{signal:S});function zt(B){let tt=x.getBoundingClientRect();return Math.atan2(B.clientY-tt.top-tt.height/2,Math.max(1,B.clientX-tt.left))}let xt=null;return x.addEventListener("pointerdown",B=>{B.button!==0||B.target.closest("button")||(xt={pointer:B.pointerId,angle:zt(B),work:jt},x.setPointerCapture(B.pointerId))},{signal:S}),x.addEventListener("pointermove",B=>{if(xt?.pointer!==B.pointerId)return;let tt=Math.round((xt.angle-zt(B))/fe),J=Ut(xt.work+tt,Zt().works.length);J!==jt&&N(J)},{signal:S}),x.addEventListener("lostpointercapture",()=>{xt=null,D.matches(":hover")||qt()},{signal:S}),x.addEventListener("wheel",B=>{if(B.preventDefault(),B.stopPropagation(),performance.now()<Bt)return;let tt=Zt().works.length;N((jt+Math.sign(B.deltaY||B.deltaX)+tt)%tt),Bt=performance.now()+220},{passive:!1,signal:S}),x.addEventListener("keydown",B=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(B.key))return;B.preventDefault(),B.stopPropagation();let tt=Zt().works.length,J=["ArrowRight","ArrowDown"].includes(B.key)?1:-1;N((jt+J+tt)%tt),x.querySelector('[aria-pressed="true"]')?.focus()},{signal:S}),e.addEventListener("wheel",B=>{if(e.querySelector("dialog[open]")||B.shiftKey||Math.abs(B.deltaX)>Math.abs(B.deltaY))return;let tt=Math.sign(B.deltaY);if(!tt||performance.now()<Bt)return;if(Yt&&tt<0&&(B.target.closest(".dive-display")?y:u).scrollTop>2){St=0;return}if(Yt&&tt>0||!Yt&&tt<0)return;B.preventDefault();let J=performance.now();(J-Ht>320||Math.sign(St)!==tt)&&(St=0),Ht=J,St+=B.deltaY*(B.deltaMode===1?16:B.deltaMode===2?innerHeight:1),Math.abs(St)>125&&(Yt?G(!1):et())},{passive:!1,signal:S}),e.addEventListener("keydown",B=>{Yt&&(B.key==="Escape"&&(B.preventDefault(),G(!1)),B.key.startsWith("Arrow")&&B.stopPropagation())},{signal:S}),E(),{syncSea(B){ve(B,!1)},update({time:B,sun:tt,moon:J,scale:pt,horizon:At}){m.syncSurface(i,performance.now()),lt=B;let _t=J.y<At&&B>.58?"moon":"sun",ht=_t==="sun"?tt:J;if(nt=Zt().works.map((I,st)=>({entry:I,index:st})).filter(({entry:I})=>I.light===_t).reduce((I,st)=>!I||Math.abs(st.entry.time-lt)<Math.abs(I.entry.time-lt)?st:I,null),v.hidden=Yt||!nt||ht.y>At,!v.hidden){v.style.transform=`translate3d(${ht.x*pt}px,${ht.y*pt}px,0)`;let I=nt.entry.title+" \xB7 \u4E0B\u6F5C";v.getAttribute("aria-label")!==I&&(v.setAttribute("aria-label",I),v.title=I)}},dispose(){clearTimeout(ot),cancelAnimationFrame(Rt),cancelAnimationFrame(W),T.dispose(),m.dispose(),A.abort();for(let B of U)B.inert=!1;s.before(i),s.remove(),r.remove()}}}function TM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=g=>document.querySelector(g),o=Math.PI*2,l=(g,L=0,O=1)=>Math.max(L,Math.min(O,g)),c=(g,L,O)=>g+(L-g)*O,f=(g,L,O)=>{let X=l((O-g)/(L-g));return X*X*(3-2*X)},d=g=>{let L=Math.sin(g*127.1+311.7)*43758.5453;return L-Math.floor(L)},h=g=>g.match(/\w\w/g).map(L=>parseInt(L,16)),p=(g,L,O)=>g.map((X,H)=>c(X,L[H],O)),v=(g,L=1)=>`rgba(${g.map(Math.round).join(",")},${L})`,b=(g,L,O)=>p(h(g),h(L),l(O)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],y=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],x=g=>`<svg viewBox="0 0 24 24" aria-hidden="true">${y[g]}</svg>`,M=matchMedia("(prefers-reduced-motion: reduce)").matches,_={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:M,flash:0},T=1440,C=900,U=1,A=0,S=-1,D=!1,P=[document.createElement("canvas"),document.createElement("canvas")],V=P.map(g=>g.getContext("2d")),k=document.createElement("canvas"),Q=k.getContext("2d"),j=document.createElement("canvas"),ot=j.getContext("2d"),W=1;function Mt(){let g=innerWidth,L=innerHeight;U=Math.min(devicePixelRatio||1,1.65),W=L/C,T=g/W;for(let O of[s,...P,k,j])O.width=Math.round(g*U),O.height=Math.round(L*U);document.documentElement.style.setProperty("--cord-length",g<700?"89px":"105px"),S=-1}let Et=(g,L=!0)=>{g.setTransform(1,0,0,1,0,0),L&&g.clearRect(0,0,g.canvas.width,g.canvas.height),g.setTransform(W*U,0,0,W*U,0,0)},vt=365,qt=g=>{let L=c(-390,C+460,_.time);return(1-f(L-240,L+240,g))*f(.37,.77,_.time)},Ft=(g,L,O,X,H)=>{let q=_.time,mt=p(h(g),h(L),f(0,.27,q));return mt=p(mt,h(O),f(.35,.66,q)),p(mt,h(X),qt(H))},jt=19;function Yt(g){let X=(_.time<=.59?Math.PI*_.time/.59:Math.PI+Math.PI/2*(_.time-.59)/.41000000000000003)+(g?Math.PI:0),H=Math.min(T*.37,240),q=Math.sin(X);return{x:T/2-H*Math.cos(X),y:vt-9-H*q,elevation:q}}function nt(g,L=!1){let O,X,H;if(L)O=h("101f38"),X=h("2b4961"),H=h("6b8190");else{let dt=f(0,.26,_.time),bt=f(.38,.64,_.time);O=p(b("507da6","2673ad",dt),h("344c75"),bt),X=p(b("a2bdcd","77b6dc",dt),h("a995ac"),bt),H=p(b("f0c7a2","d3e9eb",dt),h("f0a479"),bt)}let q=_.cloud*.5;O=p(O,h(L?"111c2a":"435569"),q),X=p(X,h(L?"293846":"82919b"),q),H=p(H,h(L?"4d5a65":"b0b9b8"),q);let mt=g.createLinearGradient(0,0,0,vt+44);if(mt.addColorStop(0,v(O)),mt.addColorStop(.61,v(X)),mt.addColorStop(1,v(H)),g.fillStyle=mt,g.fillRect(0,0,T,C),g.save(),g.beginPath(),g.rect(0,0,T,vt),g.clip(),L){g.fillStyle="#d7e7df";for(let Dt=0;Dt<75;Dt++){let Vt=d(Dt+40)*T,de=30+d(Dt+190)*285;g.globalAlpha=(.25+.5*d(Dt+150))*(1-_.cloud)*(.8+.2*Math.sin(_.elapsed*.4+Dt)),g.beginPath(),g.arc(Vt,de,.5+d(Dt+23)*.8,0,o),g.fill()}g.globalAlpha=1;let{x:dt,y:bt}=Yt(!0),It=jt,Ot=f(-It,4,vt-bt)*(1-_.cloud*.94),ft=g.createRadialGradient(dt,bt,It*.5,dt,bt,118);ft.addColorStop(0,v([227,241,255],Ot*.48)),ft.addColorStop(.16,v([211,232,255],Ot*.33)),ft.addColorStop(.38,v([170,210,249],Ot*.13)),ft.addColorStop(.7,v([154,194,243],Ot*.035)),ft.addColorStop(1,v([154,194,243],0)),g.fillStyle=ft,g.fillRect(dt-118,bt-118,236,236);let Lt=g.createRadialGradient(dt-5,bt-6,2,dt,bt,It);Lt.addColorStop(0,v([255,255,241],Ot)),Lt.addColorStop(.76,v([234,244,246],Ot)),Lt.addColorStop(1,v([191,214,231],Ot)),g.beginPath(),g.arc(dt,bt,It,0,o),g.fillStyle=Lt,g.fill()}else{let{x:dt,y:bt,elevation:It}=Yt(!1),Ot=Math.max(0,It),ft=jt,Lt=f(-ft,4,vt-bt)*(1-_.cloud*.94),Dt=Lt*(.55+.45*Ot),Vt=p(h(_.time<.33?"ffaf6b":"ff8652"),h("fff3d0"),Ot),de=(8.5+(1-Ot)*3)*(17+_.cloud*7),te=g.createRadialGradient(dt,bt,ft*.25,dt,bt,de);te.addColorStop(0,v(Vt,.62*Dt)),te.addColorStop(.1,v(Vt,.4*Dt)),te.addColorStop(.26,v(Vt,.16*Dt)),te.addColorStop(.46,v(Vt,.04*Dt)),te.addColorStop(.56,v(Vt,.065*Dt)),te.addColorStop(.66,v(Vt,.025*Dt)),te.addColorStop(1,v(Vt,0)),g.fillStyle=te,g.fillRect(dt-de,bt-de,de*2,de*2);let ze=g.createRadialGradient(dt-1,bt-1,0,dt,bt,ft+1);ze.addColorStop(0,v(p(Vt,h("fffefa"),.8),Lt)),ze.addColorStop(.75,v(Vt,Lt)),ze.addColorStop(1,v(Vt,0)),g.fillStyle=ze,g.fillRect(dt-ft-2,bt-ft-2,2*ft+4,2*ft+4)}g.restore(),N(g,L)}function lt(g,L,O,X){let H=Math.floor(g),q=Math.floor(L),mt=f(0,1,g-H),dt=f(0,1,L-q),bt=(It,Ot)=>d((It%O+O)%O+Ot*293+X*619);return c(c(bt(H,q),bt(H+1,q),mt),c(bt(H,q+1),bt(H+1,q+1),mt),dt)}let St=512,Ht=152,Bt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((g,L)=>{let O=new Float32Array(St*Ht);for(let H=0;H<Ht;H++)for(let q=0;q<St;q++){let mt=q/St*g.period,dt=H/Ht*g.vertical,bt=mt+(lt(mt,dt,g.period,g.seed+18)-.5)*1.4,It=dt+(lt(mt,dt,g.period,g.seed+39)-.5)*.9,Ot=0;for(let Lt=0;Lt<6;Lt++){let Dt=2**Lt;Ot+=lt(bt*Dt,It*Dt,g.period*Dt,g.seed+Lt)*.5**Lt*.51}let ft=lt(mt,dt*.65,g.period,g.seed+8);O[H*St+q]=Ot*.74+ft*.26}let X=[!1,!0].map(()=>{let H=document.createElement("canvas");H.width=St,H.height=Ht;let q=H.getContext("2d");return{canvas:H,context:q,image:q.createImageData(St,Ht),key:-1}});return{...g,index:L,density:O,layers:X}}),Zt=0,Ne=0;function N(g,L){Zt+=(_.elapsed-Ne)*(5+_.wind*19),Ne=_.elapsed;let O=Math.round(_.cloud*18),X=Math.round((1-Math.sin(l(_.time/.66)*Math.PI))*5),H=O/18,q=X/5,mt=O*6+X;for(let dt of Bt){let bt=dt.layers[Number(L)];if(bt.key!==mt){bt.key=mt;let Dt=L?[119,142,173]:p([248,250,251],[250,205,173],q*.68),Vt=L?[21,34,54]:p([144,171,194],[47,61,81],H),de=1-dt.index/2,te=[.49,.57,.66][dt.index]-H*[.06,.1,.19][dt.index];for(let ze=0;ze<Ht;ze++)for(let se=0;se<St;se++){let le=ze*St+se,we=ze/Ht,pe=dt.density[le],Ce=dt.density[Math.max(0,ze-5)*St+(se+St-5)%St],Fe=dt.density[Math.max(0,ze-15)*St+(se+St-14)%St],ae=Math.max(0,Ce-te)*2.8+Math.max(0,Fe-te)*2.1,On=l(.95-ae-we*.28+(pe-Ce)*1.4-H*.17),Ai=f(0,.16,we)*(1-f(.7,1,we)),la=f(te-.027,te+.1,pe)*Ai*(.71+.29*H);for(let Pn=0;Pn<3;Pn++){let Do=c(Vt[Pn],Dt[Pn],On);bt.image.data[le*4+Pn]=c(Do,[163,182,203][Pn],de*(L?.13:.29))}bt.image.data[le*4+3]=255*la}bt.context.putImageData(bt.image,0,0)}let It=Math.max(850,T)*dt.stretch,Ot=(Zt*dt.speed+It*.31*dt.index)%It,ft=dt.top*vt,Lt=dt.height*vt;g.drawImage(bt.canvas,Ot-It,ft,It+1,Lt),g.drawImage(bt.canvas,Ot,ft,It+1,Lt)}}function ve(g){if(nt(g),_.time>.37){Et(ot),nt(ot,!0),ot.globalCompositeOperation="destination-in";let L=c(-390,C+460,_.time),O=f(.37,.77,_.time),X=ot.createLinearGradient(0,L-240,0,L+240);X.addColorStop(0,`rgba(0,0,0,${O})`),X.addColorStop(1,"rgba(0,0,0,0)"),ot.fillStyle=X,ot.fillRect(0,0,T,C),ot.globalCompositeOperation="source-over",g.drawImage(j,0,0,T,C)}}function Gt(g){let L=Math.pow(g/19,1.72);return{i:g,z:L,y:vt+L*(C-vt+100),amp:(1.1+L*21)*(1+_.wind*1.7),length:85+L*430,phase:g*2.394+d(g+8)*2}}function Pt(g,L){let O=g/L.length*o+L.phase-_.elapsed*(.25+L.z*.24)*(1+_.wind*.6);return L.y+L.amp*(Math.sin(O)*.65+Math.sin(O*1.9+.8)*.21+Math.sin(O*.41+L.i)*.2)}function Rt(g,L,O=0,X=-60,H=T+60){g.beginPath(),g.moveTo(X,Pt(X,L)+O);for(let q=X+7;q<H+7;q+=7)g.lineTo(q,Pt(q,L)+O)}function fe(g,L){Rt(g,L),g.lineTo(T+70,C+60),g.lineTo(-70,C+60),g.closePath()}function Ut(g,L,O=0){let H=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][O];return Ft(kt(p(h(H[0]),h(H[1]),g)),kt(p(h(H[2]),h(H[3]),g)),kt(p(h(H[4]),h(H[5]),g)),kt(p(h(H[6]),h(H[7]),g)),L)}function kt(g){return g.map(L=>Math.round(l(L,0,255)).toString(16).padStart(2,"0")).join("")}function Te(g,L=1){return v(Ft("edf3de","e7f4e9","d8ddd2","8daebe",g),L)}function Se(g,L){let O=g.createLinearGradient(0,vt,0,C);O.addColorStop(0,v(Ut(0,vt,L))),O.addColorStop(1,v(Ut(1,C,L))),g.fillStyle=O,g.fillRect(0,vt-2,T,C-vt+2)}function R(g){if(e){e.draw(g,T,C,_);return}let L=_.elapsed,O=_.wind;g.fillStyle=v(Ft("328acb","298bd1","427fac","233f60",vt)),g.fillRect(0,vt-2,T,C-vt+2);for(let X=1;X<=12;X++){let ft=function(Vt,de,te,ze,se){g.beginPath();for(let le=0;le<=32;le++){let we=le/32,pe=Vt+de*we,Ce=It(pe)+te*Math.pow(Math.sin(we*Math.PI),.7);le?g.lineTo(pe,Ce):g.moveTo(pe,Ce)}for(let le=32;le>=0;le--){let we=le/32,pe=Vt+de*we;g.lineTo(pe,It(pe)+(te+ze)*Math.pow(Math.sin(we*Math.PI),.7))}g.closePath(),g.fillStyle=se,g.fill()},H=Math.pow(X/12,1.85),q=vt+H*(C-vt+75),mt=(1.8+H*35)*(1+O*1.15),dt=125+H*530,bt=X*2.43-L*(.27+H*.23)*(1+O*.4),It=Vt=>q+mt*(Math.sin(Vt/dt*o+bt)*.8+Math.sin(Vt/dt*o*.48+bt*.7)*.28);g.beginPath(),g.moveTo(-80,It(-80));for(let Vt=-72;Vt<T+88;Vt+=8)g.lineTo(Vt,It(Vt));g.lineTo(T+90,C+100),g.lineTo(-90,C+100),g.closePath();let Ot=p(Ft("338ed0","3195d8","497eab","294b6b",q),Ft("1971b5","1b79bd","315e91","193653",q),.24+H*.5);g.fillStyle=v(Ot),g.fill();let Lt=dt*1.35,Dt=L*(3+H*7);for(let Vt=-2;Vt<T/Lt+2;Vt++){let de=Vt*Lt+X%3*Lt*.29+Dt%Lt;ft(de,Lt*.92,5+H*9,6+H*34,v(Ft("185b9b","155da2","294d7d","102a46",q))),X%2===0&&ft(de+Lt*.28,Lt*.65,1,3+H*13,v(Ft("65b1dc","66b8e1","8ba6bc","50758e",q)))}if(X%2===1||X<4){let Vt=T*.64+Math.sin(X*1.73)*(.015+H*.09)*T,de=25+H*190;g.globalAlpha=(1-_.cloud*.65)*(1-qt(q)*.55),ft(Vt-de*.5,de,0,1.4+H*4.5,v(Ft("fff8e1","fffcea","f5dec7","a5bac5",q))),X>7&&ft(Vt-de*.8-45,de*.4,8+H*5,1+H*2,v(Ft("c6e5e9","ccecf2","c6c4d1","7d9caf",q))),g.globalAlpha=1}}}function E(g,L,O,X,H,q){g.save(),g.translate(L,O),g.scale(X/40,X/40),g.beginPath(),g.moveTo(-58,15),g.bezierCurveTo(-30,17,-19,9,-7,-10),g.bezierCurveTo(7,-31,40,-30,40,-8),g.bezierCurveTo(40,9,14,14,13,-1),g.bezierCurveTo(11,-12,28,-16,28,-6),g.bezierCurveTo(23,-11,17,-5,20,0),g.bezierCurveTo(28,7,36,-3,31,-12),g.bezierCurveTo(14,-26,1,-5,-7,6),g.bezierCurveTo(-25,25,-42,23,-58,22),g.closePath(),g.fillStyle=Te(O,q===0?.8:.65),g.fill(),q===0&&(g.strokeStyle=v(Ft("3a7580","29677b","536883","294c65",O),.65),g.lineWidth=.7,g.stroke()),g.restore()}function G(g){if(t){t.draw(g,T,C,_);return}Se(g,1);for(let L=1;L<20;L++){let O=Gt(L);if(g.save(),g.shadowColor=`rgba(35,77,104,${.12+O.z*.1})`,g.shadowBlur=3+O.z*5,g.shadowOffsetY=3+O.z*5,fe(g,O),g.fillStyle=v(Ut(O.z,O.y,1)),g.fill(),g.restore(),Rt(g,O),g.strokeStyle=Te(O.y,.72),g.lineWidth=1+O.z*1.5,g.stroke(),L>9)for(let X=0;X<Math.ceil(T/O.length)+1;X++){let H=X*O.length+(L*79-_.elapsed*(8+O.z*9))%O.length-O.length*.25;g.save(),g.shadowColor="#254d6740",g.shadowBlur=3,g.shadowOffsetY=3,E(g,H,Pt(H,O)+8,10+O.z*30,O.z,1),g.restore()}}}function et(g){if(n){n.draw(g,T,C,_);return}Se(g,2);for(let L=1;L<20;L++){let O=Gt(L);g.strokeStyle=v(Ft("538a99","4c859c","6b7798","7ca4b7",O.y),.57),g.lineWidth=.5+O.z*.55,Rt(g,O),g.stroke();for(let X=1;X<3;X++)Rt(g,O,X*(2+O.z*3)),g.strokeStyle=v(Ft("8ab3b6","7aa4b3","97a6b8","7099ae",O.y),.34),g.lineWidth=.4+O.z*.3,g.stroke();if(L<19){let X=Gt(L+1),H=19+O.z*27;g.strokeStyle=v(Ft("6f9eaa","568b9f","8491a7","7298b3",O.y),.23),g.lineWidth=.55;for(let q=-H;q<T+H;q+=H)g.beginPath(),g.moveTo(q,Pt(q,O)),g.bezierCurveTo(q-8-O.z*10,Pt(q,O)+12,q+H*.75,Pt(q+H*.5,X)-8,q+H*.5,Pt(q+H*.5,X)),g.stroke()}if(L>6)for(let X=0;X<Math.ceil(T/(120+O.z*120));X++){let H=X*(120+O.z*120)+(L*35-_.elapsed*7)%120,q=Pt(H,O);g.strokeStyle=v(Ft("598d9c","437a92","707c9b","a5bbca",q),.5),g.lineWidth=.6;for(let mt=0;mt<3;mt++)g.beginPath(),g.ellipse(H,q-2-mt*.6,6+O.z*20+mt*2,3+O.z*8+mt*1.5,-.35,0,o),g.stroke()}}}function ct(g,L,O,X,H,q){let mt=[];for(let bt=0;bt<=88;bt++){let It=bt/88,Ot=H+It*o*1.65,ft=X*(1-It*.91);mt.push([L+Math.cos(Ot)*ft,O+Math.sin(Ot)*ft*.55])}let dt=bt=>{g.beginPath(),mt.forEach((It,Ot)=>Ot?g.lineTo(It[0],It[1]+bt):g.moveTo(It[0],It[1]+bt))};dt(3+q*4),g.strokeStyle=v(Ft("447e95","2e728e","4e6c89","173d58",O),.45),g.lineWidth=2.6+q*2,g.stroke(),dt(0),g.strokeStyle=v(Ft("d9ebe2","cde8e6","c5cdda","82abbc",O),.94),g.lineWidth=1.6+q*1.4,g.stroke(),dt(-1),g.strokeStyle=Te(O,.7),g.lineWidth=.5+q*.5,g.stroke()}function $(g){if(i){i.draw(g,T,C,_);return}Se(g,3);for(let L=1;L<20;L++){let O=Gt(L);fe(g,O),g.fillStyle=v(Ut(O.z,O.y,3)),g.fill();for(let X=5;X>=0;X--)Rt(g,O,X*(2+O.z*2)),g.strokeStyle=X%2?v(Ft("4e94a9","3e809c","647f9b","24536d",O.y),.35):Te(O.y,.6),g.lineWidth=1+O.z*.8,g.stroke();if(L>5){let X=55+O.z*155;for(let H=-1;H<T/X+1;H++){let q=L*89+H*7,mt=H*X+(L*79-_.elapsed*(8+O.z*9))%X+(d(q)-.5)*X*.3,dt=Pt(mt,O)+12+O.z*10;ct(g,mt,dt,(12+O.z*49)*(.65+d(q+1)*.55),-.8+d(q+2)*.8,O.z),L>11&&d(q+3)>.3&&ct(g,mt+X*.51,dt+13,8+O.z*20,-.9,O.z*.7)}}}}function zt(g){let L=Math.max(4,Math.min(9,Math.round(T/150))),O=Math.ceil(T/L),X=Math.floor(C*.405/L),H=Math.ceil(C/L),q=H-X,mt=Math.floor(_.elapsed*7)/7,dt=qt(C*.7),bt=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(ft=>p(h(ft),h("092744"),dt*.68)),It=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Ot=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((ft,Lt)=>p(h(ft),h(It[Lt]),dt));g.save(),g.imageSmoothingEnabled=!1;for(let ft=X-3;ft<H;ft++){let Lt=(ft-X)/q;for(let Dt=0;Dt<O;Dt++){let Vt=Dt*L,de=ft*L,te=Dt/O,ze=Math.round(1.1*Math.sin(te*11+mt*.2)+.5*Math.sin(te*27));if(ft<X+ze)continue;let se=ft*733+Dt*17,le=d(se),we=Dt*.12+Math.sin(ft*.12-mt*.45)*1.8,pe=Math.sin(ft*.31+Math.sin(we)*1.5-mt*1.1)+Math.sin(Dt*.16-ft*.13+mt*.65)*.45,Ce=Math.max(0,Math.min(4,Math.floor(2+pe*.9+(le-.5)*1.7)));pe>.92&&(Ce=0);let Fe=.5+Math.sin(ft*.31-mt*.7)*(.022+Lt*.025)+Math.sin(ft*.77+mt*.2)*.023,ae=.055+Lt*.16+dt*(.035+Lt*.055),On=Math.exp(-Math.pow((te-Fe)/ae,2)),Ai=(Math.sin(ft*.72+Dt*.46+mt*1.4)+1)*.5,la=On*(.55+.45*Ai)*(1-_.cloud*.8)*(1-dt*.75),Pn=bt[Ce],Do=On*(.6+.4*Ai)*dt*(1-_.cloud*.55);if(le<Math.max(la*.8,Do*.43)){let Hf=Math.max(0,Math.min(4,Math.floor(Lt*3.3+Ai*1.4)));Pn=Ot[Hf]}else dt>.01&&le>1-dt*.035*(1-_.cloud*.6)&&pe<.7&&(Pn=Ot[2+Math.floor(d(se+91)*3)]);let Ff=.85+.045*Math.sin(te*17-mt*.65)+.018*Math.sin(te*39+mt*.4);Lt>.65&&Math.abs(Lt-Ff)<.012+(te<.35?.006:0)&&le>.22&&(Pn=Ot[4]),g.fillStyle=v(Pn),g.fillRect(Vt,de,L,L),le>.31&&le<.8&&(g.fillStyle=v(bt[Math.min(4,Ce+1)],.65),g.fillRect(Vt+Math.max(1,Math.floor(L*.2)),de+1,Math.max(1,L-2),Math.max(1,L-3)))}}g.restore()}function xt(g){if(!(_.cloud>.9))for(let L=0;L<53;L++){let O=d(L+732)*T,X=d(L+957),H=vt+X*(C-vt),q=Math.pow(Math.max(0,Math.sin(_.elapsed*.8+L*3.7)),10);g.strokeStyle=Te(H,q*(1-_.cloud)*.8),g.lineWidth=.8,g.beginPath(),g.moveTo(O-2-X*4,H),g.lineTo(O+2+X*4,H),L%4===0&&(g.moveTo(O,H-2-X*2),g.lineTo(O,H+2+X*2)),g.stroke()}}let B=[R,G,et,$,zt];function tt(g){if(_.transition>=1){B[_.style](g);return}Et(V[0]),B[_.from](V[0]),Et(V[1]),B[_.to](V[1]),Et(Q);let L=f(0,1,_.transition),O=Math.min(T*.34,370),X=c(-O,T+O,L);for(let H=vt-15;H<C;H+=4){let q=Math.sin(H*.012+_.elapsed*.18)*23+Math.sin(H*.027)*7,mt=_.direction>0?X+q:T-X+q,dt=Q.createLinearGradient(mt-O,H,mt+O,H);_.direction>0?(dt.addColorStop(0,"#000"),dt.addColorStop(1,"#0000")):(dt.addColorStop(0,"#0000"),dt.addColorStop(1,"#000")),Q.fillStyle=dt,Q.fillRect(0,H,T,4.5)}V[1].globalCompositeOperation="destination-in",V[1].drawImage(k,0,0,T,C),V[1].globalCompositeOperation="source-over",g.drawImage(P[0],0,0,T,C),g.drawImage(P[1],0,0,T,C)}function J(g){if((_.style===0||_.style===1&&t||_.style===2&&n||_.style===3&&i||_.style===4)&&_.transition===1)return;let L=g.createLinearGradient(0,vt-8,0,vt+45);L.addColorStop(0,v(Ft("efdfc3","e4eee0","dbc2b9","87959b",vt),.63)),L.addColorStop(1,v(Ft("efdfc3","e4eee0","dbc2b9","87959b",vt),0)),g.fillStyle=L,g.fillRect(0,vt-8,T,53)}function pt(g){let L=_.rain;if(L<.005)return;let O=_.elapsed;g.lineCap="round",g.lineWidth=.65,g.strokeStyle=v(Ft("e6eee7","deefed","d6deea","b9cdda",450),L*.48),g.beginPath();let X=Math.ceil(35+L*240);for(let H=0;H<X;H++){let q=.45+d(H+340),mt=((d(H+310)*T-O*(25+_.wind*80)*q)%(T+150)+T+150)%(T+150)-60,dt=(d(H+542)*C+O*(240+_.wind*220)*q)%(C+60)-40;g.moveTo(mt,dt),g.lineTo(mt-3-_.wind*7,dt+7+q*8)}g.stroke();for(let H=0;H<L*32;H++){let q=(O*.8+d(H+978))%1,mt=d(H+231)*T,dt=vt+30+d(H+246)*(C-vt-30);g.strokeStyle=Te(dt,(1-q)*L*.35),g.lineWidth=.65,g.beginPath(),g.ellipse(mt,dt,2+q*9,.6+q*2,0,0,o),g.stroke()}if(_.weather===4&&!M){let H=O%13;if(_.flash=H>10&&H<10.3?Math.sin((H-10)/.3*Math.PI)*.19:0,_.flash>0){g.fillStyle=`rgba(220,233,244,${_.flash})`,g.fillRect(0,0,T,C),g.strokeStyle=`rgba(226,238,247,${_.flash*3})`,g.lineWidth=1.2;let q=T*.76;g.beginPath(),g.moveTo(q,70),g.lineTo(q-13,111),g.lineTo(q+3,108),g.lineTo(q-21,160),g.stroke()}}else _.flash=0}function At(){let g=Math.round(_.time*1e3);if(g===S)return;S=g;let L=_.time,O=L<.12?"\u65E5\u51FA":L<.4?"\u767D\u663C":L<.59?"\u9EC4\u660F":L<.78?"\u5165\u591C":"\u6DF1\u591C",X=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],H=X.findIndex((Dt,Vt)=>Vt<X.length-1&&L<=X[Vt+1][0]),q=Math.max(0,H),mt=X[q],dt=X[q+1],bt=Math.round(c(mt[1],dt[1],l((L-mt[0])/(dt[0]-mt[0])))),It=`${String(Math.floor(bt/60)).padStart(2,"0")}:${String(bt%60).padStart(2,"0")}`;r("#time-name").textContent=O,r("#clock").textContent=It;let Ot=Math.min(innerHeight*.28,230)*L;document.documentElement.style.setProperty("--cord-extra",`${Ot}px`);let ft=r("#cord");ft.setAttribute("aria-valuenow",Math.round(L*100)),ft.setAttribute("aria-valuetext",`${O}\uFF0C${It}`);let Lt=L>.64;Lt!==D&&(document.body.classList.toggle("night",Lt),D=Lt)}let _t=0,ht=!1;function Nt(g){if(ht)return;let L=Math.min(.25,(g-A)/1e3||.016),O=Math.min(.08,L);A=g,!_.paused&&!document.hidden&&(_.elapsed+=O);let X=1-Math.exp(-O*4);_.time=c(_.time,_.targetTime,1-Math.exp(-O*5));let H=u[_.weather];_.cloud=c(_.cloud,H.cloud,X),_.wind=c(_.wind,H.wind,X),_.rain=c(_.rain,H.rain,X);let q=(T<700?89:105)+Math.min(innerHeight*.28,230)*_.time-3;w(q),_.transition<1&&(_.transition=Math.min(1,_.transition+L/(M?.2:1.55)),_.transition===1&&(_.from=_.to)),Et(a,!1),ve(a),tt(a),J(a),pt(a),At(),gt.update({time:_.time,sun:Yt(!1),moon:Yt(!0),scale:W,horizon:vt}),_t=requestAnimationFrame(Nt)}function I(g){r("#announcement").textContent=g}function st(g,L){if(g=(g+m.length)%m.length,g===_.style){yt=null;return}if(_.transition<1){yt={n:g,direction:L};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:g})),document.body.classList.toggle("cel-sea",g===0),document.body.classList.toggle("paper-sea",g===1),document.body.classList.toggle("thread-sea",g===2),document.body.classList.toggle("quill-sea",g===3),_.from=_.style,_.to=g,_.style=g,_.direction=L||((g-_.from+5)%5<=2?1:-1),_.transition=0,document.querySelectorAll("[data-style]").forEach((O,X)=>{O.classList.toggle("selected",X===g),O.setAttribute("aria-pressed",X===g)}),r("#style-description").textContent=m[g].description,r("#chapter-number").textContent=String(g+1).padStart(2,"0"),gt.syncSea(g),I(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[g].name}`)}let yt=null;setInterval(()=>{if(yt&&_.transition===1){let g=yt;yt=null,st(g.n,g.direction)}},100),document.querySelectorAll("[data-style]").forEach(g=>g.addEventListener("click",()=>st(Number(g.dataset.style)))),r(".previous").addEventListener("click",()=>st(_.style-1,-1)),r(".next").addEventListener("click",()=>st(_.style+1,1));let Tt=null;s.addEventListener("pointerdown",g=>{g.button===0&&(Tt={x:g.clientX,y:g.clientY},s.setPointerCapture(g.pointerId),oe())}),s.addEventListener("pointerup",g=>{if(!Tt)return;let L=g.clientX-Tt.x,O=g.clientY-Tt.y;Math.abs(L)>48&&Math.abs(L)>Math.abs(O)*1.3&&st(_.style+(L<0?1:-1),L<0?1:-1),Tt=null}),s.addEventListener("pointercancel",()=>Tt=null);let at=0,it=0;s.addEventListener("wheel",g=>{let L=Math.abs(g.deltaX)>Math.abs(g.deltaY)?g.deltaX:g.shiftKey?g.deltaY:0;L&&(g.preventDefault(),performance.now()-it>180&&(at=0),at+=L,it=performance.now(),Math.abs(at)>55&&(st(_.style+Math.sign(at),Math.sign(at)),at=0))},{passive:!1});let Ct=r("#weather-area"),Xt=r("#weather-options"),ye=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((g,L)=>{let O=document.createElement("button");O.className="weather-choice",O.dataset.name=g.name,O.setAttribute("aria-label",g.name),O.setAttribute("aria-pressed",L===0),O.style.setProperty("--i",L),O.style.setProperty("--x",`${ye[L][0]}px`),O.style.setProperty("--y",`${ye[L][1]}px`),O.innerHTML=x(L),O.addEventListener("click",()=>{pi(L),oe(),r("#weather-toggle").focus({preventScroll:!0})}),Xt.appendChild(O)}),r(".weather-symbol").innerHTML=x(0);function oe(){Ct.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Xt.inert=!0}function pi(g){_.weather=l(g,0,4),r("#weather-name").textContent=u[g].name,r(".weather-symbol").innerHTML=x(g),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[g].name}`),Xt.querySelectorAll("button").forEach((L,O)=>L.setAttribute("aria-pressed",O===g)),I(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[g].name}`)}r("#weather-toggle").addEventListener("click",()=>{let g=!Ct.classList.contains("open");Ct.classList.toggle("open",g),Xt.inert=!g,r("#weather-toggle").setAttribute("aria-expanded",g),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",g=>{Ct.contains(g.target)||oe()});let Ae=null,gc=r("#cord-line"),Hi=r(".curtain-sway"),ln=13,Vi=1/120,Ja=23.5,oa=Math.PI/3,Ti=new Float64Array(ln),vs=new Float64Array(ln),To=new Float64Array(ln),Ao=new Float64Array(ln),Qa=0,vc=performance.now(),ja=0,wo,Co,Ro;function w(g){let L=performance.now();ja+=Math.min(.066,(L-vc)/1e3),vc=L,(wo!==innerWidth||Co!==innerHeight)&&(wo=innerWidth,Co=innerHeight,Ro=Hi.getBoundingClientRect());let O=Math.max(1,Co-Ro.top-27),X=Math.min(g,O),H=X/ln,q=1.8+_.wind*7.4,mt=920/X;for(;ja>=Vi;){ja-=Vi,Qa+=Vi,Ao.set(Ti);let Fe=-.28+.62*Math.sin(Qa*2.15)+.27*Math.sin(Qa*3.73+.8);for(let ae=0;ae<ln;ae++){let On=Ti[ae],Ai=ae===ln-1,la=Ai?1.7:1,Pn=ae===0?On:Ti[ae-1],Do=Ai?On:Ti[ae+1],Ff=26*(Pn+Do-2*On),Hf=Ae?32*(Ae.angle+Ae.dx/X-On)*(ae+1)/ln:0;To[ae]=(Ff+q*(Fe+.2*Math.sin(Qa*3.2-ae*.33))+Hf)/la-mt*On-(Ae?7:2.6)*vs[ae]}for(let ae=0;ae<ln;ae++)vs[ae]+=To[ae]*Vi,Ti[ae]+=vs[ae]*Vi}let dt=ja/Vi,bt=[[0,0]],It=0,Ot=0,ft=0,Lt=0;for(let Fe=0;Fe<ln;Fe++){let ae=oa*Math.tanh(c(Ao[Fe],Ti[Fe],dt)/oa);It+=H*Math.sin(ae)*.32,Ot+=H*Math.cos(ae),ft=Math.min(ft,It),Lt=Math.max(Lt,It),bt.push([It,Ot])}let Dt=Ro.left+Ja,Vt=Math.max(1,Dt-15),de=Math.max(1,wo-Dt-15),ze=(1+Math.max(-ft/Vt,Lt/de)**8)**(-1/8),se=4*Math.tanh((X-Ot)/4),le=(X-se)/Ot;for(let Fe of bt)Fe[0]=Ja+Fe[0]*ze,Fe[1]*=le;let we="M23.5 0";for(let Fe=1;Fe<ln;Fe++){let[ae,On]=bt[Fe],[Ai,la]=bt[Fe+1];we+=` Q${ae.toFixed(2)} ${On.toFixed(2)} ${((ae+Ai)/2).toFixed(2)} ${((On+la)/2).toFixed(2)}`}let[pe,Ce]=bt[ln];gc.setAttribute("d",we+` L${pe.toFixed(2)} ${Ce.toFixed(2)}`),z.style.top=Ce-12+"px",z.style.transform=`translateX(${pe-Ja}px)`}let z=r("#cord");z.addEventListener("pointerdown",g=>{g.button===0&&(Ae={x:g.clientX,y:g.clientY,dx:0,angle:Ti[ln-1],t:_.targetTime,moved:!1},z.setPointerCapture(g.pointerId),r(".time-area").classList.add("used"),g.preventDefault())}),z.addEventListener("pointermove",g=>{if(!Ae)return;Ae.dx=g.clientX-Ae.x;let L=g.clientY-Ae.y;(Math.abs(L)>3||Math.abs(Ae.dx)>3)&&(Ae.moved=!0),_.targetTime=l(Ae.t+L/Math.min(innerHeight*.28,230))}),z.addEventListener("pointerup",()=>{Ae&&(Ae.moved||(_.targetTime=_.targetTime>.92?0:Math.min(1,(Math.floor(_.targetTime*4)+1)/4)),Ae=null)}),z.addEventListener("lostpointercapture",()=>{Ae=null}),z.addEventListener("keydown",g=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(g.key)&&(g.preventDefault(),g.stopPropagation(),r(".time-area").classList.add("used"),_.targetTime=g.key==="Home"?0:g.key==="End"?1:l(_.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[g.key]))});function Z(){_.paused=!_.paused,K()}function K(){let g=r("#motion-toggle");g.setAttribute("aria-label",_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),g.title=_.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",g.innerHTML=_.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",Z),K();let F=r("#guide");r("#guide-open").addEventListener("click",()=>F.showModal()),r(".close-guide").addEventListener("click",()=>F.close()),F.addEventListener("click",g=>{let L=F.getBoundingClientRect();(g.clientX<L.left||g.clientX>L.right||g.clientY<L.top||g.clientY>L.bottom)&&F.close()}),document.addEventListener("keydown",g=>{F.open||(g.key==="Escape"&&oe(),g.target!==z&&(g.target instanceof HTMLInputElement||g.target instanceof HTMLTextAreaElement||g.target.isContentEditable||(g.key==="ArrowRight"&&(g.preventDefault(),st(_.style+1,1)),g.key==="ArrowLeft"&&(g.preventDefault(),st(_.style-1,-1)),g.code==="Space"&&g.target===document.body&&(g.preventDefault(),Z()))))}),addEventListener("resize",Mt),Mt(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({..._,styleName:m[_.style].name,weatherName:u[_.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:T,logicalHeight:C})}})});let gt=EM(r("#voyage"),{setSea:st,setTime:g=>{_.targetTime=g}});return document.body.classList.add("cel-sea"),_t=requestAnimationFrame(Nt),()=>{ht=!0,cancelAnimationFrame(_t),gt.dispose()}}function ZC({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Nf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:f=>{let d=+f.target.value;t(h=>({...h,[i]:d}))}}),ut.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&ut.default.createElement("small",null,l))),ut.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ya})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function KC({settings:e,setSettings:t}){return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),ut.default.createElement("output",null,e.threadColor.toUpperCase()))),ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),ut.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),ut.default.createElement("output",null,e.waterColor.toUpperCase()))),Of.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>ut.default.createElement("div",{className:"tuner-row",key:n},ut.default.createElement("label",null,ut.default.createElement("span",null,i),ut.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(f=>({...f,[n]:c}))}}),ut.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Za})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function JC({settings:e,setSettings:t}){let n=(i,s)=>ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),ut.default.createElement("output",null,e[i].toUpperCase())));return ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Bf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>ut.default.createElement("div",{className:"tuner-row",key:i},ut.default.createElement("label",null,ut.default.createElement("span",null,s),ut.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let f=+c.target.value;t(d=>({...d,[i]:f}))}}),ut.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),ut.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ka})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function QC(){let[e,t]=(0,ut.useState)(null),[n,i]=(0,ut.useState)(!1),[s,a]=(0,ut.useState)(0),[r,o]=(0,ut.useState)(dM),[l,c]=(0,ut.useState)(null),[f,d]=(0,ut.useState)(mM),[h,p]=(0,ut.useState)(!1),[v,b]=(0,ut.useState)(!1),[m,u]=(0,ut.useState)(null),[y,x]=(0,ut.useState)(gM),[M,_]=(0,ut.useState)(!1),[T,C]=(0,ut.useState)(null),[U,A]=(0,ut.useState)(_M),[S,D]=(0,ut.useState)(!1);return(0,ut.useEffect)(()=>{let P;try{P=new Lf,t(P)}catch(W){console.warn("WebGL unavailable; using Canvas fallback.",W),b(!0)}let V;try{V=new If,c(V)}catch(W){console.warn("Paper WebGL unavailable.",W),p(!0)}let k;try{k=new Pf,u(k)}catch(W){console.warn("Thread WebGL unavailable.",W),_(!0)}let Q;try{Q=new zf,C(Q)}catch(W){console.warn("Quilling WebGL unavailable.",W),D(!0)}let j=TM(P,V,k,Q),ot=W=>a(W.detail);return window.addEventListener("sea-style-change",ot),()=>{j(),P?.dispose(),V?.dispose(),k?.dispose(),Q?.dispose(),window.removeEventListener("sea-style-change",ot)}},[]),(0,ut.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(Bg,JSON.stringify(r))}catch{}},[e,r]),(0,ut.useEffect)(()=>{l&&(l.settings=f);try{localStorage.setItem(zg,JSON.stringify(f))}catch{}},[l,f]),(0,ut.useEffect)(()=>{m&&(m.settings=y);try{localStorage.setItem(Fg,JSON.stringify(y))}catch{}},[m,y]),(0,ut.useEffect)(()=>{T&&(T.settings=U);try{localStorage.setItem(Hg,JSON.stringify(U))}catch{}},[T,U]),s<0||s>3?null:ut.default.createElement("div",{className:"ocean-tuner"},ut.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",ut.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&ut.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?S?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(JC,{settings:U,setSettings:A}):s===2?M?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(KC,{settings:y,setSettings:x}):s===1?h?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ZC,{settings:f,setSettings:d}):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),v?ut.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):ut.default.createElement(ut.default.Fragment,null,ut.default.createElement("div",{className:"outline-color-control"},ut.default.createElement("label",null,ut.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),ut.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:P=>{let V=P.currentTarget.value;o(k=>({...k,outlineColor:V}))},onChange:P=>{let V=P.target.value;o(k=>({...k,outlineColor:V}))}}),ut.default.createElement("output",null,r.outlineColor.toUpperCase())),ut.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([P,V])=>ut.default.createElement("button",{key:P,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${V}`,"aria-pressed":r.outlineColor.toLowerCase()===P,title:V,style:{backgroundColor:P},onClick:()=>o(k=>({...k,outlineColor:P}))})))),Uf.map(({key:P,label:V,min:k,max:Q,step:j,hint:ot,unit:W})=>ut.default.createElement("div",{className:"tuner-row",key:P},ut.default.createElement("label",null,ut.default.createElement("span",null,V),ut.default.createElement("input",{type:"range","aria-label":V,min:k,max:Q,step:j,value:r[P],onChange:Mt=>{let Et=+Mt.target.value;o(vt=>({...vt,[P]:Et}))}}),ut.default.createElement("output",null,W?`${r[P].toFixed(1)} ${W}`:`${Math.round(r[P]*100)}%`)),ot&&ut.default.createElement("small",null,ot))),ut.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),ut.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...di})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var Gg=document.createElement("div");Gg.id="react-controls";document.querySelector("#voyage").appendChild(Gg);(0,AM.createRoot)(Gg).render(ut.default.createElement(QC,null));})();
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
