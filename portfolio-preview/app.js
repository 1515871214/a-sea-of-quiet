(()=>{var CM=Object.create;var kg=Object.defineProperty;var RM=Object.getOwnPropertyDescriptor;var DM=Object.getOwnPropertyNames;var UM=Object.getPrototypeOf,LM=Object.prototype.hasOwnProperty;var _s=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var NM=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of DM(t))!LM.call(e,s)&&s!==n&&kg(e,s,{get:()=>t[s],enumerable:!(i=RM(t,s))||i.enumerable});return e};var Xg=(e,t,n)=>(n=e!=null?CM(UM(e)):{},NM(t||!e||!e.__esModule?kg(n,"default",{value:e,enumerable:!0}):n,e));var n0=_s(jt=>{"use strict";var kf=Symbol.for("react.transitional.element"),IM=Symbol.for("react.portal"),OM=Symbol.for("react.fragment"),PM=Symbol.for("react.strict_mode"),BM=Symbol.for("react.profiler"),zM=Symbol.for("react.consumer"),FM=Symbol.for("react.context"),HM=Symbol.for("react.forward_ref"),VM=Symbol.for("react.suspense"),GM=Symbol.for("react.memo"),Jg=Symbol.for("react.lazy"),Wg=Symbol.iterator;function kM(e){return e===null||typeof e!="object"?null:(e=Wg&&e[Wg]||e["@@iterator"],typeof e=="function"?e:null)}var Qg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jg=Object.assign,$g={};function tr(e,t,n){this.props=e,this.context=t,this.refs=$g,this.updater=n||Qg}tr.prototype.isReactComponent={};tr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};tr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function t0(){}t0.prototype=tr.prototype;function Xf(e,t,n){this.props=e,this.context=t,this.refs=$g,this.updater=n||Qg}var Wf=Xf.prototype=new t0;Wf.constructor=Xf;jg(Wf,tr.prototype);Wf.isPureReactComponent=!0;var qg=Array.isArray,Ie={H:null,A:null,T:null,S:null,V:null},e0=Object.prototype.hasOwnProperty;function qf(e,t,n,i,s,a){return n=a.ref,{$$typeof:kf,type:e,key:t,ref:n!==void 0?n:null,props:a}}function XM(e,t){return qf(e.type,t,void 0,void 0,void 0,e.props)}function Yf(e){return typeof e=="object"&&e!==null&&e.$$typeof===kf}function WM(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Yg=/\/+/g;function Gf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?WM(""+e.key):t.toString(36)}function Zg(){}function qM(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Zg,Zg):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function $a(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case kf:case IM:r=!0;break;case Jg:return r=e._init,$a(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Gf(e,0):i,qg(s)?(n="",r!=null&&(n=r.replace(Yg,"$&/")+"/"),$a(s,t,n,"",function(c){return c})):s!=null&&(Yf(s)&&(s=XM(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Yg,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(qg(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Gf(i,l),r+=$a(i,t,n,a,s);else if(l=kM(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Gf(i,l++),r+=$a(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return $a(qM(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function _c(e,t,n){if(e==null)return e;var i=[],s=0;return $a(e,i,"","",function(a){return t.call(n,a,s++)}),i}function YM(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Kg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function ZM(){}jt.Children={map:_c,forEach:function(e,t,n){_c(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _c(e,function(){t++}),t},toArray:function(e){return _c(e,function(t){return t})||[]},only:function(e){if(!Yf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};jt.Component=tr;jt.Fragment=OM;jt.Profiler=BM;jt.PureComponent=Xf;jt.StrictMode=PM;jt.Suspense=VM;jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;jt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};jt.cache=function(e){return function(){return e.apply(null,arguments)}};jt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=jg({},e.props),s=e.key,a=void 0;if(t!=null)for(r in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(s=""+t.key),t)!e0.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}return qf(e.type,s,void 0,void 0,a,i)};jt.createContext=function(e){return e={$$typeof:FM,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:zM,_context:e},e};jt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)e0.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return qf(e,a,void 0,void 0,null,s)};jt.createRef=function(){return{current:null}};jt.forwardRef=function(e){return{$$typeof:HM,render:e}};jt.isValidElement=Yf;jt.lazy=function(e){return{$$typeof:Jg,_payload:{_status:-1,_result:e},_init:YM}};jt.memo=function(e,t){return{$$typeof:GM,type:e,compare:t===void 0?null:t}};jt.startTransition=function(e){var t=Ie.T,n={};Ie.T=n;try{var i=e(),s=Ie.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(ZM,Kg)}catch(a){Kg(a)}finally{Ie.T=t}};jt.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};jt.use=function(e){return Ie.H.use(e)};jt.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};jt.useCallback=function(e,t){return Ie.H.useCallback(e,t)};jt.useContext=function(e){return Ie.H.useContext(e)};jt.useDebugValue=function(){};jt.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};jt.useEffect=function(e,t,n){var i=Ie.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return i.useEffect(e,t)};jt.useId=function(){return Ie.H.useId()};jt.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};jt.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};jt.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};jt.useMemo=function(e,t){return Ie.H.useMemo(e,t)};jt.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};jt.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};jt.useRef=function(e){return Ie.H.useRef(e)};jt.useState=function(e){return Ie.H.useState(e)};jt.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};jt.useTransition=function(){return Ie.H.useTransition()};jt.version="19.1.1"});var yc=_s((eR,i0)=>{"use strict";i0.exports=n0()});var d0=_s(Oe=>{"use strict";function Qf(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<xc(s,t))e[i]=t,e[n]=s,n=i;else break t}}function wi(e){return e.length===0?null:e[0]}function Sc(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>xc(o,n))l<s&&0>xc(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>xc(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function xc(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Oe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(s0=performance,Oe.unstable_now=function(){return s0.now()}):(Zf=Date,a0=Zf.now(),Oe.unstable_now=function(){return Zf.now()-a0});var s0,Zf,a0,Gi=[],ys=[],KM=1,Qn=null,fn=3,jf=!1,Uo=!1,Lo=!1,$f=!1,l0=typeof setTimeout=="function"?setTimeout:null,c0=typeof clearTimeout=="function"?clearTimeout:null,r0=typeof setImmediate<"u"?setImmediate:null;function Mc(e){for(var t=wi(ys);t!==null;){if(t.callback===null)Sc(ys);else if(t.startTime<=e)Sc(ys),t.sortIndex=t.expirationTime,Qf(Gi,t);else break;t=wi(ys)}}function td(e){if(Lo=!1,Mc(e),!Uo)if(wi(Gi)!==null)Uo=!0,nr||(nr=!0,er());else{var t=wi(ys);t!==null&&ed(td,t.startTime-e)}}var nr=!1,No=-1,u0=5,h0=-1;function f0(){return $f?!0:!(Oe.unstable_now()-h0<u0)}function Kf(){if($f=!1,nr){var e=Oe.unstable_now();h0=e;var t=!0;try{t:{Uo=!1,Lo&&(Lo=!1,c0(No),No=-1),jf=!0;var n=fn;try{e:{for(Mc(e),Qn=wi(Gi);Qn!==null&&!(Qn.expirationTime>e&&f0());){var i=Qn.callback;if(typeof i=="function"){Qn.callback=null,fn=Qn.priorityLevel;var s=i(Qn.expirationTime<=e);if(e=Oe.unstable_now(),typeof s=="function"){Qn.callback=s,Mc(e),t=!0;break e}Qn===wi(Gi)&&Sc(Gi),Mc(e)}else Sc(Gi);Qn=wi(Gi)}if(Qn!==null)t=!0;else{var a=wi(ys);a!==null&&ed(td,a.startTime-e),t=!1}}break t}finally{Qn=null,fn=n,jf=!1}t=void 0}}finally{t?er():nr=!1}}}var er;typeof r0=="function"?er=function(){r0(Kf)}:typeof MessageChannel<"u"?(Jf=new MessageChannel,o0=Jf.port2,Jf.port1.onmessage=Kf,er=function(){o0.postMessage(null)}):er=function(){l0(Kf,0)};var Jf,o0;function ed(e,t){No=l0(function(){e(Oe.unstable_now())},t)}Oe.unstable_IdlePriority=5;Oe.unstable_ImmediatePriority=1;Oe.unstable_LowPriority=4;Oe.unstable_NormalPriority=3;Oe.unstable_Profiling=null;Oe.unstable_UserBlockingPriority=2;Oe.unstable_cancelCallback=function(e){e.callback=null};Oe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):u0=0<e?Math.floor(1e3/e):5};Oe.unstable_getCurrentPriorityLevel=function(){return fn};Oe.unstable_next=function(e){switch(fn){case 1:case 2:case 3:var t=3;break;default:t=fn}var n=fn;fn=t;try{return e()}finally{fn=n}};Oe.unstable_requestPaint=function(){$f=!0};Oe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=fn;fn=e;try{return t()}finally{fn=n}};Oe.unstable_scheduleCallback=function(e,t,n){var i=Oe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:KM++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Qf(ys,e),wi(Gi)===null&&e===wi(ys)&&(Lo?(c0(No),No=-1):Lo=!0,ed(td,n-i))):(e.sortIndex=s,Qf(Gi,e),Uo||jf||(Uo=!0,nr||(nr=!0,er()))),e};Oe.unstable_shouldYield=f0;Oe.unstable_wrapCallback=function(e){var t=fn;return function(){var n=fn;fn=t;try{return e.apply(this,arguments)}finally{fn=n}}}});var m0=_s((iR,p0)=>{"use strict";p0.exports=d0()});var v0=_s(Sn=>{"use strict";var JM=yc();function g0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xs(){}var Mn={d:{f:xs,r:function(){throw Error(g0(522))},D:xs,C:xs,L:xs,m:xs,X:xs,S:xs,M:xs},p:0,findDOMNode:null},QM=Symbol.for("react.portal");function jM(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:QM,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Io=JM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function bc(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Sn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Mn;Sn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(g0(299));return jM(e,t,null,n)};Sn.flushSync=function(e){var t=Io.T,n=Mn.p;try{if(Io.T=null,Mn.p=2,e)return e()}finally{Io.T=t,Mn.p=n,Mn.d.f()}};Sn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Mn.d.C(e,t))};Sn.prefetchDNS=function(e){typeof e=="string"&&Mn.d.D(e)};Sn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Mn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Mn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Sn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=bc(t.as,t.crossOrigin);Mn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Mn.d.M(e)};Sn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=bc(n,t.crossOrigin);Mn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Sn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=bc(t.as,t.crossOrigin);Mn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Mn.d.m(e)};Sn.requestFormReset=function(e){Mn.d.r(e)};Sn.unstable_batchedUpdates=function(e,t){return e(t)};Sn.useFormState=function(e,t,n){return Io.H.useFormState(e,t,n)};Sn.useFormStatus=function(){return Io.H.useHostTransitionStatus()};Sn.version="19.1.1"});var x0=_s((aR,y0)=>{"use strict";function _0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_0)}catch(e){console.error(e)}}_0(),y0.exports=v0()});var Sx=_s(Wu=>{"use strict";var $e=m0(),Gv=yc(),$M=x0();function et(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function kv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ml(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Xv(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M0(e){if(Ml(e)!==e)throw Error(et(188))}function tS(e){var t=e.alternate;if(!t){if(t=Ml(e),t===null)throw Error(et(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return M0(s),e;if(a===i)return M0(s),t;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?e:t}function Wv(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Wv(e),t!==null)return t;e=e.sibling}return null}var Le=Object.assign,eS=Symbol.for("react.element"),Ec=Symbol.for("react.transitional.element"),ko=Symbol.for("react.portal"),cr=Symbol.for("react.fragment"),qv=Symbol.for("react.strict_mode"),Nd=Symbol.for("react.profiler"),nS=Symbol.for("react.provider"),Yv=Symbol.for("react.consumer"),Yi=Symbol.for("react.context"),Cp=Symbol.for("react.forward_ref"),Id=Symbol.for("react.suspense"),Od=Symbol.for("react.suspense_list"),Rp=Symbol.for("react.memo"),bs=Symbol.for("react.lazy");Symbol.for("react.scope");var Pd=Symbol.for("react.activity");Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var iS=Symbol.for("react.memo_cache_sentinel");Symbol.for("react.view_transition");var S0=Symbol.iterator;function Oo(e){return e===null||typeof e!="object"?null:(e=S0&&e[S0]||e["@@iterator"],typeof e=="function"?e:null)}var sS=Symbol.for("react.client.reference");function Bd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===sS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case cr:return"Fragment";case Nd:return"Profiler";case qv:return"StrictMode";case Id:return"Suspense";case Od:return"SuspenseList";case Pd:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case ko:return"Portal";case Yi:return(e.displayName||"Context")+".Provider";case Yv:return(e._context.displayName||"Context")+".Consumer";case Cp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Rp:return t=e.displayName||null,t!==null?t:Bd(e.type)||"Memo";case bs:t=e._payload,e=e._init;try{return Bd(e(t))}catch{}}return null}var Xo=Array.isArray,qt=Gv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e=$M.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,da={pending:!1,data:null,method:null,action:null},zd=[],ur=-1;function Ii(e){return{current:e}}function rn(e){0>ur||(e.current=zd[ur],zd[ur]=null,ur--)}function Be(e,t){ur++,zd[ur]=e.current,e.current=t}var Ui=Ii(null),ol=Ii(null),Ns=Ii(null),tu=Ii(null);function eu(e,t){switch(Be(Ns,t),Be(ol,e),Be(Ui,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Cv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Cv(t),e=ux(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}rn(Ui),Be(Ui,e)}function Rr(){rn(Ui),rn(ol),rn(Ns)}function Fd(e){e.memoizedState!==null&&Be(tu,e);var t=Ui.current,n=ux(t,e.type);t!==n&&(Be(ol,e),Be(Ui,n))}function nu(e){ol.current===e&&(rn(Ui),rn(ol)),tu.current===e&&(rn(tu),vl._currentValue=da)}var Hd=Object.prototype.hasOwnProperty,Dp=$e.unstable_scheduleCallback,nd=$e.unstable_cancelCallback,aS=$e.unstable_shouldYield,rS=$e.unstable_requestPaint,Li=$e.unstable_now,oS=$e.unstable_getCurrentPriorityLevel,Zv=$e.unstable_ImmediatePriority,Kv=$e.unstable_UserBlockingPriority,iu=$e.unstable_NormalPriority,lS=$e.unstable_LowPriority,Jv=$e.unstable_IdlePriority,cS=$e.log,uS=$e.unstable_setDisableYieldValue,Sl=null,Vn=null;function Rs(e){if(typeof cS=="function"&&uS(e),Vn&&typeof Vn.setStrictMode=="function")try{Vn.setStrictMode(Sl,e)}catch{}}var Gn=Math.clz32?Math.clz32:dS,hS=Math.log,fS=Math.LN2;function dS(e){return e>>>=0,e===0?32:31-(hS(e)/fS|0)|0}var Tc=256,Ac=4194304;function ua(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Du(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ua(i):(r&=o,r!==0?s=ua(r):n||(n=o&~e,n!==0&&(s=ua(n))))):(o=i&~a,o!==0?s=ua(o):r!==0?s=ua(r):n||(n=i&~e,n!==0&&(s=ua(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function bl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pS(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qv(){var e=Tc;return Tc<<=1,(Tc&4194048)===0&&(Tc=256),e}function jv(){var e=Ac;return Ac<<=1,(Ac&62914560)===0&&(Ac=4194304),e}function id(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function El(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mS(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-Gn(n),d=1<<h;o[h]=0,l[h]=-1;var f=c[h];if(f!==null)for(c[h]=null,h=0;h<f.length;h++){var p=f[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&$v(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function $v(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Gn(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&4194090}function t_(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Gn(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Up(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Lp(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function e_(){var e=_e.p;return e!==0?e:(e=window.event,e===void 0?32:xx(e.type))}function gS(e,t){var n=_e.p;try{return _e.p=e,t()}finally{_e.p=n}}var Xs=Math.random().toString(36).slice(2),dn="__reactFiber$"+Xs,Un="__reactProps$"+Xs,Hr="__reactContainer$"+Xs,Vd="__reactEvents$"+Xs,vS="__reactListeners$"+Xs,_S="__reactHandles$"+Xs,b0="__reactResources$"+Xs,Tl="__reactMarker$"+Xs;function Np(e){delete e[dn],delete e[Un],delete e[Vd],delete e[vS],delete e[_S]}function hr(e){var t=e[dn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Hr]||n[dn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Uv(e);e!==null;){if(n=e[dn])return n;e=Uv(e)}return t}e=n,n=e.parentNode}return null}function Vr(e){if(e=e[dn]||e[Hr]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Wo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(et(33))}function Mr(e){var t=e[b0];return t||(t=e[b0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function sn(e){e[Tl]=!0}var n_=new Set,i_={};function Ea(e,t){Dr(e,t),Dr(e+"Capture",t)}function Dr(e,t){for(i_[e]=t,e=0;e<t.length;e++)n_.add(t[e])}var yS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),E0={},T0={};function xS(e){return Hd.call(T0,e)?!0:Hd.call(E0,e)?!1:yS.test(e)?T0[e]=!0:(E0[e]=!0,!1)}function Vc(e,t,n){if(xS(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function wc(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function ki(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}var sd,A0;function rr(e){if(sd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);sd=t&&t[1]||"",A0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sd+e+A0}var ad=!1;function rd(e,t){if(!e||ad)return"";ad=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var f=p}Reflect.construct(e,[],d)}else{try{d.call()}catch(p){f=p}e.call(d.prototype)}}else{try{throw Error()}catch(p){f=p}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=s);break}}}finally{ad=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?rr(n):""}function MS(e){switch(e.tag){case 26:case 27:case 5:return rr(e.type);case 16:return rr("Lazy");case 13:return rr("Suspense");case 19:return rr("SuspenseList");case 0:case 15:return rd(e.type,!1);case 11:return rd(e.type.render,!1);case 1:return rd(e.type,!0);case 31:return rr("Activity");default:return""}}function w0(e){try{var t="";do t+=MS(e),e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function $n(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function s_(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function SS(e){var t=s_(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){i=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function su(e){e._valueTracker||(e._valueTracker=SS(e))}function a_(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=s_(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function au(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var bS=/[\n"\\]/g;function ni(e){return e.replace(bS,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Gd(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$n(t)):e.value!==""+$n(t)&&(e.value=""+$n(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?kd(e,r,$n(t)):n!=null?kd(e,r,$n(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+$n(o):e.removeAttribute("name")}function r_(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null))return;n=n!=null?""+$n(n):"",t=t!=null?""+$n(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r)}function kd(e,t,n){t==="number"&&au(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Sr(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+$n(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function o_(e,t,n){if(t!=null&&(t=""+$n(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$n(n):""}function l_(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(et(92));if(Xo(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=$n(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i)}function Ur(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ES=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function C0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||ES.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function c_(e,t,n){if(t!=null&&typeof t!="object")throw Error(et(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&C0(e,s,i)}else for(var a in t)t.hasOwnProperty(a)&&C0(e,a,t[a])}function Ip(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),AS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gc(e){return AS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Xd=null;function Op(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fr=null,br=null;function R0(e){var t=Vr(e);if(t&&(e=t.stateNode)){var n=e[Un]||null;t:switch(e=t.stateNode,t.type){case"input":if(Gd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ni(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[Un]||null;if(!s)throw Error(et(90));Gd(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&a_(i)}break t;case"textarea":o_(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Sr(e,!!n.multiple,t,!1)}}}var od=!1;function u_(e,t,n){if(od)return e(t,n);od=!0;try{var i=e(t);return i}finally{if(od=!1,(fr!==null||br!==null)&&(Hu(),fr&&(t=fr,e=br,br=fr=null,R0(t),e)))for(t=0;t<e.length;t++)R0(e[t])}}function ll(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Un]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(et(231,t,typeof n));return n}var ts=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wd=!1;if(ts)try{ir={},Object.defineProperty(ir,"passive",{get:function(){Wd=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{Wd=!1}var ir,Ds=null,Pp=null,kc=null;function h_(){if(kc)return kc;var e,t=Pp,n=t.length,i,s="value"in Ds?Ds.value:Ds.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return kc=s.slice(e,1<i?1-i:void 0)}function Xc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Cc(){return!0}function D0(){return!1}function Ln(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Cc:D0,this.isPropagationStopped=D0,this}return Le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cc)},persist:function(){},isPersistent:Cc}),t}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uu=Ln(Ta),Al=Le({},Ta,{view:0,detail:0}),wS=Ln(Al),ld,cd,Po,Lu=Le({},Al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Po&&(Po&&e.type==="mousemove"?(ld=e.screenX-Po.screenX,cd=e.screenY-Po.screenY):cd=ld=0,Po=e),ld)},movementY:function(e){return"movementY"in e?e.movementY:cd}}),U0=Ln(Lu),CS=Le({},Lu,{dataTransfer:0}),RS=Ln(CS),DS=Le({},Al,{relatedTarget:0}),ud=Ln(DS),US=Le({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=Ln(US),NS=Le({},Ta,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),IS=Ln(NS),OS=Le({},Ta,{data:0}),L0=Ln(OS),PS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},BS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FS(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=zS[e])?!!t[e]:!1}function Bp(){return FS}var HS=Le({},Al,{key:function(e){if(e.key){var t=PS[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?BS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bp,charCode:function(e){return e.type==="keypress"?Xc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),VS=Ln(HS),GS=Le({},Lu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),N0=Ln(GS),kS=Le({},Al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bp}),XS=Ln(kS),WS=Le({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),qS=Ln(WS),YS=Le({},Lu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ZS=Ln(YS),KS=Le({},Ta,{newState:0,oldState:0}),JS=Ln(KS),QS=[9,13,27,32],zp=ts&&"CompositionEvent"in window,Yo=null;ts&&"documentMode"in document&&(Yo=document.documentMode);var jS=ts&&"TextEvent"in window&&!Yo,f_=ts&&(!zp||Yo&&8<Yo&&11>=Yo),I0=" ",O0=!1;function d_(e,t){switch(e){case"keyup":return QS.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function p_(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var dr=!1;function $S(e,t){switch(e){case"compositionend":return p_(t);case"keypress":return t.which!==32?null:(O0=!0,I0);case"textInput":return e=t.data,e===I0&&O0?null:e;default:return null}}function tb(e,t){if(dr)return e==="compositionend"||!zp&&d_(e,t)?(e=h_(),kc=Pp=Ds=null,dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return f_&&t.locale!=="ko"?null:t.data;default:return null}}var eb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function P0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!eb[e.type]:t==="textarea"}function m_(e,t,n,i){fr?br?br.push(i):br=[i]:fr=i,t=bu(t,"onChange"),0<t.length&&(n=new Uu("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Zo=null,cl=null;function nb(e){ox(e,0)}function Nu(e){var t=Wo(e);if(a_(t))return e}function B0(e,t){if(e==="change")return t}var g_=!1;ts&&(ts?(Dc="oninput"in document,Dc||(hd=document.createElement("div"),hd.setAttribute("oninput","return;"),Dc=typeof hd.oninput=="function"),Rc=Dc):Rc=!1,g_=Rc&&(!document.documentMode||9<document.documentMode));var Rc,Dc,hd;function z0(){Zo&&(Zo.detachEvent("onpropertychange",v_),cl=Zo=null)}function v_(e){if(e.propertyName==="value"&&Nu(cl)){var t=[];m_(t,cl,e,Op(e)),u_(nb,t)}}function ib(e,t,n){e==="focusin"?(z0(),Zo=t,cl=n,Zo.attachEvent("onpropertychange",v_)):e==="focusout"&&z0()}function sb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nu(cl)}function ab(e,t){if(e==="click")return Nu(t)}function rb(e,t){if(e==="input"||e==="change")return Nu(t)}function ob(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Wn=typeof Object.is=="function"?Object.is:ob;function ul(e,t){if(Wn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Hd.call(t,s)||!Wn(e[s],t[s]))return!1}return!0}function F0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function H0(e,t){var n=F0(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=F0(n)}}function __(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?__(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function y_(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=au(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=au(e.document)}return t}function Fp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var lb=ts&&"documentMode"in document&&11>=document.documentMode,pr=null,qd=null,Ko=null,Yd=!1;function V0(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yd||pr==null||pr!==au(i)||(i=pr,"selectionStart"in i&&Fp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ko&&ul(Ko,i)||(Ko=i,i=bu(qd,"onSelect"),0<i.length&&(t=new Uu("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=pr)))}function ca(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var mr={animationend:ca("Animation","AnimationEnd"),animationiteration:ca("Animation","AnimationIteration"),animationstart:ca("Animation","AnimationStart"),transitionrun:ca("Transition","TransitionRun"),transitionstart:ca("Transition","TransitionStart"),transitioncancel:ca("Transition","TransitionCancel"),transitionend:ca("Transition","TransitionEnd")},fd={},x_={};ts&&(x_=document.createElement("div").style,"AnimationEvent"in window||(delete mr.animationend.animation,delete mr.animationiteration.animation,delete mr.animationstart.animation),"TransitionEvent"in window||delete mr.transitionend.transition);function Aa(e){if(fd[e])return fd[e];if(!mr[e])return e;var t=mr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in x_)return fd[e]=t[n];return e}var M_=Aa("animationend"),S_=Aa("animationiteration"),b_=Aa("animationstart"),cb=Aa("transitionrun"),ub=Aa("transitionstart"),hb=Aa("transitioncancel"),E_=Aa("transitionend"),T_=new Map,Zd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zd.push("scrollEnd");function vi(e,t){T_.set(e,t),Ea(t,[e])}var G0=new WeakMap;function ii(e,t){if(typeof e=="object"&&e!==null){var n=G0.get(e);return n!==void 0?n:(t={value:e,source:t,stack:w0(t)},G0.set(e,t),t)}return{value:e,source:t,stack:w0(t)}}var jn=[],gr=0,Hp=0;function Iu(){for(var e=gr,t=Hp=gr=0;t<e;){var n=jn[t];jn[t++]=null;var i=jn[t];jn[t++]=null;var s=jn[t];jn[t++]=null;var a=jn[t];if(jn[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&A_(n,s,a)}}function Ou(e,t,n,i){jn[gr++]=e,jn[gr++]=t,jn[gr++]=n,jn[gr++]=i,Hp|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Vp(e,t,n,i){return Ou(e,t,n,i),ru(e)}function Gr(e,t){return Ou(e,null,null,t),ru(e)}function A_(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Gn(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function ru(e){if(50<al)throw al=0,mp=null,Error(et(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var vr={};function fb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(e,t,n,i){return new fb(e,t,n,i)}function Gp(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ji(e,t){var n=e.alternate;return n===null?(n=Hn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function w_(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wc(e,t,n,i,s,a){var r=0;if(i=e,typeof e=="function")Gp(e)&&(r=1);else if(typeof e=="string")r=fE(e,n,Ui.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case Pd:return e=Hn(31,n,t,s),e.elementType=Pd,e.lanes=a,e;case cr:return pa(n.children,s,a,t);case qv:r=8,s|=24;break;case Nd:return e=Hn(12,n,t,s|2),e.elementType=Nd,e.lanes=a,e;case Id:return e=Hn(13,n,t,s),e.elementType=Id,e.lanes=a,e;case Od:return e=Hn(19,n,t,s),e.elementType=Od,e.lanes=a,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case nS:case Yi:r=10;break t;case Yv:r=9;break t;case Cp:r=11;break t;case Rp:r=14;break t;case bs:r=16,i=null;break t}r=29,n=Error(et(130,e===null?"null":typeof e,"")),i=null}return t=Hn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function pa(e,t,n,i){return e=Hn(7,e,i,t),e.lanes=n,e}function dd(e,t,n){return e=Hn(6,e,null,t),e.lanes=n,e}function pd(e,t,n){return t=Hn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var _r=[],yr=0,ou=null,lu=0,ti=[],ei=0,ma=null,Zi=1,Ki="";function ha(e,t){_r[yr++]=lu,_r[yr++]=ou,ou=e,lu=t}function C_(e,t,n){ti[ei++]=Zi,ti[ei++]=Ki,ti[ei++]=ma,ma=e;var i=Zi;e=Ki;var s=32-Gn(i)-1;i&=~(1<<s),n+=1;var a=32-Gn(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,Zi=1<<32-Gn(t)+s|n<<s|i,Ki=a+e}else Zi=1<<a|n<<s|i,Ki=e}function kp(e){e.return!==null&&(ha(e,1),C_(e,1,0))}function Xp(e){for(;e===ou;)ou=_r[--yr],_r[yr]=null,lu=_r[--yr],_r[yr]=null;for(;e===ma;)ma=ti[--ei],ti[ei]=null,Ki=ti[--ei],ti[ei]=null,Zi=ti[--ei],ti[ei]=null}var bn=null,Ge=null,ve=!1,ga=null,Ri=!1,Kd=Error(et(519));function xa(e){var t=Error(et(418,""));throw hl(ii(t,e)),Kd}function k0(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[dn]=e,t[Un]=i,n){case"dialog":ae("cancel",t),ae("close",t);break;case"iframe":case"object":case"embed":ae("load",t);break;case"video":case"audio":for(n=0;n<pl.length;n++)ae(pl[n],t);break;case"source":ae("error",t);break;case"img":case"image":case"link":ae("error",t),ae("load",t);break;case"details":ae("toggle",t);break;case"input":ae("invalid",t),r_(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),su(t);break;case"select":ae("invalid",t);break;case"textarea":ae("invalid",t),l_(t,i.value,i.defaultValue,i.children),su(t)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||cx(t.textContent,n)?(i.popover!=null&&(ae("beforetoggle",t),ae("toggle",t)),i.onScroll!=null&&ae("scroll",t),i.onScrollEnd!=null&&ae("scrollend",t),i.onClick!=null&&(t.onclick=ku),t=!0):t=!1,t||xa(e)}function X0(e){for(bn=e.return;bn;)switch(bn.tag){case 5:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:bn=bn.return}}function Bo(e){if(e!==bn)return!1;if(!ve)return X0(e),ve=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Mp(e.type,e.memoizedProps)),n=!n),n&&Ge&&xa(e),X0(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));t:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(n=e.data,n==="/$"){if(t===0){Ge=gi(e.nextSibling);break t}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++;e=e.nextSibling}Ge=null}}else t===27?(t=Ge,Ws(e.type)?(e=Ep,Ep=null,Ge=e):Ge=t):Ge=bn?gi(e.stateNode.nextSibling):null;return!0}function wl(){Ge=bn=null,ve=!1}function W0(){var e=ga;return e!==null&&(Dn===null?Dn=e:Dn.push.apply(Dn,e),ga=null),e}function hl(e){ga===null?ga=[e]:ga.push(e)}var Jd=Ii(null),wa=null,Ji=null;function Ts(e,t,n){Be(Jd,t._currentValue),t._currentValue=n}function $i(e){e._currentValue=Jd.current,rn(Jd)}function Qd(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function jd(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Qd(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Qd(r,n,e),r=null}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function Cl(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;Wn(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===tu.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(vl):e=[vl])}s=s.return}e!==null&&jd(t,e,n,i),t.flags|=262144}function cu(e){for(e=e.firstContext;e!==null;){if(!Wn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ma(e){wa=e,Ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function pn(e){return R_(wa,e)}function Uc(e,t){return wa===null&&Ma(e),R_(e,t)}function R_(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ji===null){if(e===null)throw Error(et(308));Ji=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ji=Ji.next=t;return n}var db=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},pb=$e.unstable_scheduleCallback,mb=$e.unstable_NormalPriority,Qe={$$typeof:Yi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wp(){return{controller:new db,data:new Map,refCount:0}}function Rl(e){e.refCount--,e.refCount===0&&pb(mb,function(){e.controller.abort()})}var Jo=null,$d=0,Lr=0,Er=null;function gb(e,t){if(Jo===null){var n=Jo=[];$d=0,Lr=pm(),Er={status:"pending",value:void 0,then:function(i){n.push(i)}}}return $d++,t.then(q0,q0),t}function q0(){if(--$d===0&&Jo!==null){Er!==null&&(Er.status="fulfilled");var e=Jo;Jo=null,Lr=0,Er=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function vb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Y0=qt.S;qt.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&gb(e,t),Y0!==null&&Y0(e,t)};var va=Ii(null);function qp(){var e=va.current;return e!==null?e:De.pooledCache}function qc(e,t){t===null?Be(va,va.current):Be(va,t.pool)}function D_(){var e=qp();return e===null?null:{parent:Qe._currentValue,pool:e}}var Dl=Error(et(460)),U_=Error(et(474)),Pu=Error(et(542)),tp={then:function(){}};function Z0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Lc(){}function L_(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Lc,Lc),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,J0(e),e;default:if(typeof t.status=="string")t.then(Lc,Lc);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(et(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,J0(e),e}throw Qo=t,Dl}}var Qo=null;function K0(){if(Qo===null)throw Error(et(459));var e=Qo;return Qo=null,e}function J0(e){if(e===Dl||e===Pu)throw Error(et(483))}var Es=!1;function Yp(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ep(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Is(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Os(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=ru(e),A_(e,null,n),t}return Ou(e,i,t,n),ru(e)}function jo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,t_(e,n)}}function md(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var np=!1;function $o(){if(np){var e=Er;if(e!==null)throw e}}function tl(e,t,n,i){np=!1;var s=e.updateQueue;Es=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(a!==null){var d=s.baseState;r=0,h=c=l=null,o=a;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(fe&f)===f:(i&f)===f){f!==0&&f===Lr&&(np=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var x=e,S=o;f=t;var m=n;switch(S.tag){case 1:if(x=S.payload,typeof x=="function"){d=x.call(m,d,f);break t}d=x;break t;case 3:x.flags=x.flags&-65537|128;case 0:if(x=S.payload,f=typeof x=="function"?x.call(m,d,f):x,f==null)break t;d=Le({},d,f);break t;case 2:Es=!0}}f=o.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=f;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,a===null&&(s.shared.lanes=0),ks|=r,e.lanes=r,e.memoizedState=d}}function N_(e,t){if(typeof e!="function")throw Error(et(191,e));e.call(t)}function I_(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)N_(n[e],t)}var Nr=Ii(null),uu=Ii(0);function Q0(e,t){e=is,Be(uu,e),Be(Nr,t),is=e|t.baseLanes}function ip(){Be(uu,is),Be(Nr,Nr.current)}function Zp(){is=uu.current,rn(Nr),rn(uu)}var Vs=0,ee=null,Te=null,Ye=null,hu=!1,Tr=!1,Sa=!1,fu=0,fl=0,Ar=null,_b=0;function Xe(){throw Error(et(321))}function Kp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wn(e[n],t[n]))return!1;return!0}function Jp(e,t,n,i,s,a){return Vs=a,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,qt.H=e===null||e.memoizedState===null?hy:fy,Sa=!1,a=n(i,s),Sa=!1,Tr&&(a=P_(t,n,i,s)),O_(e),a}function O_(e){qt.H=du;var t=Te!==null&&Te.next!==null;if(Vs=0,Ye=Te=ee=null,hu=!1,fl=0,Ar=null,t)throw Error(et(300));e===null||an||(e=e.dependencies,e!==null&&cu(e)&&(an=!0))}function P_(e,t,n,i){ee=e;var s=0;do{if(Tr&&(Ar=null),fl=0,Tr=!1,25<=s)throw Error(et(301));if(s+=1,Ye=Te=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}qt.H=Tb,a=t(n,i)}while(Tr);return a}function yb(){var e=qt.H,t=e.useState()[0];return t=typeof t.then=="function"?Ul(t):t,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(ee.flags|=1024),t}function Qp(){var e=fu!==0;return fu=0,e}function jp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function $p(e){if(hu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}hu=!1}Vs=0,Ye=Te=ee=null,Tr=!1,fl=fu=0,Ar=null}function Cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?ee.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Ze(){if(Te===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var t=Ye===null?ee.memoizedState:Ye.next;if(t!==null)Ye=t,Te=e;else{if(e===null)throw ee.alternate===null?Error(et(467)):Error(et(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},Ye===null?ee.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function tm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(e){var t=fl;return fl+=1,Ar===null&&(Ar=[]),e=L_(Ar,e,t),t=ee,(Ye===null?t.memoizedState:Ye.next)===null&&(t=t.alternate,qt.H=t===null||t.memoizedState===null?hy:fy),e}function Bu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ul(e);if(e.$$typeof===Yi)return pn(e)}throw Error(et(438,String(e)))}function em(e){var t=null,n=ee.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=ee.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=tm(),ee.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=iS;return t.index++,n}function es(e,t){return typeof t=="function"?t(e):t}function Yc(e){var t=Ze();return nm(t,Te,e)}function nm(e,t,n){var i=e.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(fe&d)===d:(Vs&d)===d){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Lr&&(h=!0);else if((Vs&f)===f){c=c.next,f===Lr&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,ee.lanes|=f,ks|=f;d=c.action,Sa&&n(a,d),a=c.hasEagerState?c.eagerState:n(a,d)}else f={lane:d,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=a):l=l.next=f,ee.lanes|=d,ks|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Wn(a,e.memoizedState)&&(an=!0,h&&(n=Er,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function gd(e){var t=Ze(),n=t.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Wn(a,t.memoizedState)||(an=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function B_(e,t,n){var i=ee,s=Ze(),a=ve;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=t();var r=!Wn((Te||s).memoizedState,n);r&&(s.memoizedState=n,an=!0),s=s.queue;var o=H_.bind(null,i,s,e);if(Ll(2048,8,o,[e]),s.getSnapshot!==t||r||Ye!==null&&Ye.memoizedState.tag&1){if(i.flags|=2048,Ir(9,zu(),F_.bind(null,i,s,n,t),null),De===null)throw Error(et(349));a||(Vs&124)!==0||z_(i,t,n)}return n}function z_(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ee.updateQueue,t===null?(t=tm(),ee.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function F_(e,t,n,i){t.value=n,t.getSnapshot=i,V_(t)&&G_(e)}function H_(e,t,n){return n(function(){V_(t)&&G_(e)})}function V_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wn(e,n)}catch{return!0}}function G_(e){var t=Gr(e,2);t!==null&&Xn(t,e,2)}function sp(e){var t=Cn();if(typeof e=="function"){var n=e;if(e=n(),Sa){Rs(!0);try{n()}finally{Rs(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:e},t}function k_(e,t,n,i){return e.baseState=n,nm(e,Te,typeof i=="function"?i:es)}function xb(e,t,n,i,s){if(Fu(e))throw Error(et(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};qt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,X_(t,a)):(a.next=n.next,t.pending=n.next=a)}}function X_(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=qt.T,r={};qt.T=r;try{var o=n(s,i),l=qt.S;l!==null&&l(r,o),j0(e,t,o)}catch(c){ap(e,t,c)}finally{qt.T=a}}else try{a=n(s,i),j0(e,t,a)}catch(c){ap(e,t,c)}}function j0(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){$0(e,t,i)},function(i){return ap(e,t,i)}):$0(e,t,n)}function $0(e,t,n){t.status="fulfilled",t.value=n,W_(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,X_(e,n)))}function ap(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,W_(t),t=t.next;while(t!==i)}e.action=null}function W_(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function q_(e,t){return t}function tv(e,t){if(ve){var n=De.formState;if(n!==null){t:{var i=ee;if(ve){if(Ge){e:{for(var s=Ge,a=Ri;s.nodeType!==8;){if(!a){s=null;break e}if(s=gi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ge=gi(s.nextSibling),i=s.data==="F!";break t}}xa(i)}i=!1}i&&(t=n[0])}}return n=Cn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:q_,lastRenderedState:t},n.queue=i,n=ly.bind(null,ee,i),i.dispatch=n,i=sp(!1),a=rm.bind(null,ee,!1,i.queue),i=Cn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=xb.bind(null,ee,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function ev(e){var t=Ze();return Y_(t,Te,e)}function Y_(e,t,n){if(t=nm(e,t,q_)[0],e=Yc(es)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Ul(t)}catch(r){throw r===Dl?Pu:r}else i=t;t=Ze();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(ee.flags|=2048,Ir(9,zu(),Mb.bind(null,s,n),null)),[i,a,e]}function Mb(e,t){e.action=t}function nv(e){var t=Ze(),n=Te;if(n!==null)return Y_(t,n,e);Ze(),t=t.memoizedState,n=Ze();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function Ir(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=ee.updateQueue,t===null&&(t=tm(),ee.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function zu(){return{destroy:void 0,resource:void 0}}function Z_(){return Ze().memoizedState}function Zc(e,t,n,i){var s=Cn();i=i===void 0?null:i,ee.flags|=e,s.memoizedState=Ir(1|t,zu(),n,i)}function Ll(e,t,n,i){var s=Ze();i=i===void 0?null:i;var a=s.memoizedState.inst;Te!==null&&i!==null&&Kp(i,Te.memoizedState.deps)?s.memoizedState=Ir(t,a,n,i):(ee.flags|=e,s.memoizedState=Ir(1|t,a,n,i))}function iv(e,t){Zc(8390656,8,e,t)}function K_(e,t){Ll(2048,8,e,t)}function J_(e,t){return Ll(4,2,e,t)}function Q_(e,t){return Ll(4,4,e,t)}function j_(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $_(e,t,n){n=n!=null?n.concat([e]):null,Ll(4,4,j_.bind(null,t,e),n)}function im(){}function ty(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Kp(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function ey(e,t){var n=Ze();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Kp(t,i[1]))return i[0];if(i=e(),Sa){Rs(!0);try{e()}finally{Rs(!1)}}return n.memoizedState=[i,t],i}function sm(e,t,n){return n===void 0||(Vs&1073741824)!==0?e.memoizedState=t:(e.memoizedState=n,e=Wy(),ee.lanes|=e,ks|=e,n)}function ny(e,t,n,i){return Wn(n,t)?n:Nr.current!==null?(e=sm(e,n,i),Wn(e,t)||(an=!0),e):(Vs&42)===0?(an=!0,e.memoizedState=n):(e=Wy(),ee.lanes|=e,ks|=e,t)}function iy(e,t,n,i,s){var a=_e.p;_e.p=a!==0&&8>a?a:8;var r=qt.T,o={};qt.T=o,rm(e,!1,t,n);try{var l=s(),c=qt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=vb(l,i);el(e,t,h,kn(e))}else el(e,t,i,kn(e))}catch(d){el(e,t,{then:function(){},status:"rejected",reason:d},kn())}finally{_e.p=a,qt.T=r}}function Sb(){}function rp(e,t,n,i){if(e.tag!==5)throw Error(et(476));var s=sy(e).queue;iy(e,s,t,da,n===null?Sb:function(){return ay(e),n(i)})}function sy(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:da,baseState:da,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:da},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ay(e){var t=sy(e).next.queue;el(e,t,{},kn())}function am(){return pn(vl)}function ry(){return Ze().memoizedState}function oy(){return Ze().memoizedState}function bb(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kn();e=Is(n);var i=Os(t,e,n);i!==null&&(Xn(i,t,n),jo(i,t,n)),t={cache:Wp()},e.payload=t;return}t=t.return}}function Eb(e,t,n){var i=kn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Fu(e)?cy(t,n):(n=Vp(e,t,n,i),n!==null&&(Xn(n,e,i),uy(n,t,i)))}function ly(e,t,n){var i=kn();el(e,t,n,i)}function el(e,t,n,i){var s={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fu(e))cy(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Wn(o,r))return Ou(e,t,s,0),De===null&&Iu(),!1}catch{}finally{}if(n=Vp(e,t,s,i),n!==null)return Xn(n,e,i),uy(n,t,i),!0}return!1}function rm(e,t,n,i){if(i={lane:2,revertLane:pm(),action:i,hasEagerState:!1,eagerState:null,next:null},Fu(e)){if(t)throw Error(et(479))}else t=Vp(e,n,i,2),t!==null&&Xn(t,e,2)}function Fu(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function cy(e,t){Tr=hu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uy(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,t_(e,n)}}var du={readContext:pn,use:Bu,useCallback:Xe,useContext:Xe,useEffect:Xe,useImperativeHandle:Xe,useLayoutEffect:Xe,useInsertionEffect:Xe,useMemo:Xe,useReducer:Xe,useRef:Xe,useState:Xe,useDebugValue:Xe,useDeferredValue:Xe,useTransition:Xe,useSyncExternalStore:Xe,useId:Xe,useHostTransitionStatus:Xe,useFormState:Xe,useActionState:Xe,useOptimistic:Xe,useMemoCache:Xe,useCacheRefresh:Xe},hy={readContext:pn,use:Bu,useCallback:function(e,t){return Cn().memoizedState=[e,t===void 0?null:t],e},useContext:pn,useEffect:iv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Zc(4194308,4,j_.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Zc(4194308,4,e,t)},useInsertionEffect:function(e,t){Zc(4,2,e,t)},useMemo:function(e,t){var n=Cn();t=t===void 0?null:t;var i=e();if(Sa){Rs(!0);try{e()}finally{Rs(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Cn();if(n!==void 0){var s=n(t);if(Sa){Rs(!0);try{n(t)}finally{Rs(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Eb.bind(null,ee,e),[i.memoizedState,e]},useRef:function(e){var t=Cn();return e={current:e},t.memoizedState=e},useState:function(e){e=sp(e);var t=e.queue,n=ly.bind(null,ee,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:im,useDeferredValue:function(e,t){var n=Cn();return sm(n,e,t)},useTransition:function(){var e=sp(!1);return e=iy.bind(null,ee,e.queue,!0,!1),Cn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=ee,s=Cn();if(ve){if(n===void 0)throw Error(et(407));n=n()}else{if(n=t(),De===null)throw Error(et(349));(fe&124)!==0||z_(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,iv(H_.bind(null,i,a,e),[e]),i.flags|=2048,Ir(9,zu(),F_.bind(null,i,a,n,t),null),n},useId:function(){var e=Cn(),t=De.identifierPrefix;if(ve){var n=Ki,i=Zi;n=(i&~(1<<32-Gn(i)-1)).toString(32)+n,t="\xAB"+t+"R"+n,n=fu++,0<n&&(t+="H"+n.toString(32)),t+="\xBB"}else n=_b++,t="\xAB"+t+"r"+n.toString(32)+"\xBB";return e.memoizedState=t},useHostTransitionStatus:am,useFormState:tv,useActionState:tv,useOptimistic:function(e){var t=Cn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=rm.bind(null,ee,!0,n),n.dispatch=t,[e,t]},useMemoCache:em,useCacheRefresh:function(){return Cn().memoizedState=bb.bind(null,ee)}},fy={readContext:pn,use:Bu,useCallback:ty,useContext:pn,useEffect:K_,useImperativeHandle:$_,useInsertionEffect:J_,useLayoutEffect:Q_,useMemo:ey,useReducer:Yc,useRef:Z_,useState:function(){return Yc(es)},useDebugValue:im,useDeferredValue:function(e,t){var n=Ze();return ny(n,Te.memoizedState,e,t)},useTransition:function(){var e=Yc(es)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Ul(e),t]},useSyncExternalStore:B_,useId:ry,useHostTransitionStatus:am,useFormState:ev,useActionState:ev,useOptimistic:function(e,t){var n=Ze();return k_(n,Te,e,t)},useMemoCache:em,useCacheRefresh:oy},Tb={readContext:pn,use:Bu,useCallback:ty,useContext:pn,useEffect:K_,useImperativeHandle:$_,useInsertionEffect:J_,useLayoutEffect:Q_,useMemo:ey,useReducer:gd,useRef:Z_,useState:function(){return gd(es)},useDebugValue:im,useDeferredValue:function(e,t){var n=Ze();return Te===null?sm(n,e,t):ny(n,Te.memoizedState,e,t)},useTransition:function(){var e=gd(es)[0],t=Ze().memoizedState;return[typeof e=="boolean"?e:Ul(e),t]},useSyncExternalStore:B_,useId:ry,useHostTransitionStatus:am,useFormState:nv,useActionState:nv,useOptimistic:function(e,t){var n=Ze();return Te!==null?k_(n,Te,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:em,useCacheRefresh:oy},wr=null,dl=0;function Nc(e){var t=dl;return dl+=1,wr===null&&(wr=[]),L_(wr,e,t)}function zo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ic(e,t){throw t.$$typeof===eS?Error(et(525)):(e=Object.prototype.toString.call(t),Error(et(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function sv(e){var t=e._init;return t(e._payload)}function dy(e){function t(u,g){if(e){var _=u.deletions;_===null?(u.deletions=[g],u.flags|=16):_.push(g)}}function n(u,g){if(!e)return null;for(;g!==null;)t(u,g),g=g.sibling;return null}function i(u){for(var g=new Map;u!==null;)u.key!==null?g.set(u.key,u):g.set(u.index,u),u=u.sibling;return g}function s(u,g){return u=ji(u,g),u.index=0,u.sibling=null,u}function a(u,g,_){return u.index=_,e?(_=u.alternate,_!==null?(_=_.index,_<g?(u.flags|=67108866,g):_):(u.flags|=67108866,g)):(u.flags|=1048576,g)}function r(u){return e&&u.alternate===null&&(u.flags|=67108866),u}function o(u,g,_,y){return g===null||g.tag!==6?(g=dd(_,u.mode,y),g.return=u,g):(g=s(g,_),g.return=u,g)}function l(u,g,_,y){var M=_.type;return M===cr?h(u,g,_.props.children,y,_.key):g!==null&&(g.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===bs&&sv(M)===g.type)?(g=s(g,_.props),zo(g,_),g.return=u,g):(g=Wc(_.type,_.key,_.props,null,u.mode,y),zo(g,_),g.return=u,g)}function c(u,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=pd(_,u.mode,y),g.return=u,g):(g=s(g,_.children||[]),g.return=u,g)}function h(u,g,_,y,M){return g===null||g.tag!==7?(g=pa(_,u.mode,y,M),g.return=u,g):(g=s(g,_),g.return=u,g)}function d(u,g,_){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=dd(""+g,u.mode,_),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ec:return _=Wc(g.type,g.key,g.props,null,u.mode,_),zo(_,g),_.return=u,_;case ko:return g=pd(g,u.mode,_),g.return=u,g;case bs:var y=g._init;return g=y(g._payload),d(u,g,_)}if(Xo(g)||Oo(g))return g=pa(g,u.mode,_,null),g.return=u,g;if(typeof g.then=="function")return d(u,Nc(g),_);if(g.$$typeof===Yi)return d(u,Uc(u,g),_);Ic(u,g)}return null}function f(u,g,_,y){var M=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return M!==null?null:o(u,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ec:return _.key===M?l(u,g,_,y):null;case ko:return _.key===M?c(u,g,_,y):null;case bs:return M=_._init,_=M(_._payload),f(u,g,_,y)}if(Xo(_)||Oo(_))return M!==null?null:h(u,g,_,y,null);if(typeof _.then=="function")return f(u,g,Nc(_),y);if(_.$$typeof===Yi)return f(u,g,Uc(u,_),y);Ic(u,_)}return null}function p(u,g,_,y,M){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(_)||null,o(g,u,""+y,M);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ec:return u=u.get(y.key===null?_:y.key)||null,l(g,u,y,M);case ko:return u=u.get(y.key===null?_:y.key)||null,c(g,u,y,M);case bs:var T=y._init;return y=T(y._payload),p(u,g,_,y,M)}if(Xo(y)||Oo(y))return u=u.get(_)||null,h(g,u,y,M,null);if(typeof y.then=="function")return p(u,g,_,Nc(y),M);if(y.$$typeof===Yi)return p(u,g,_,Uc(g,y),M);Ic(g,y)}return null}function x(u,g,_,y){for(var M=null,T=null,R=g,U=g=0,A=null;R!==null&&U<_.length;U++){R.index>U?(A=R,R=null):A=R.sibling;var b=f(u,R,_[U],y);if(b===null){R===null&&(R=A);break}e&&R&&b.alternate===null&&t(u,R),g=a(b,g,U),T===null?M=b:T.sibling=b,T=b,R=A}if(U===_.length)return n(u,R),ve&&ha(u,U),M;if(R===null){for(;U<_.length;U++)R=d(u,_[U],y),R!==null&&(g=a(R,g,U),T===null?M=R:T.sibling=R,T=R);return ve&&ha(u,U),M}for(R=i(R);U<_.length;U++)A=p(R,u,U,_[U],y),A!==null&&(e&&A.alternate!==null&&R.delete(A.key===null?U:A.key),g=a(A,g,U),T===null?M=A:T.sibling=A,T=A);return e&&R.forEach(function(L){return t(u,L)}),ve&&ha(u,U),M}function S(u,g,_,y){if(_==null)throw Error(et(151));for(var M=null,T=null,R=g,U=g=0,A=null,b=_.next();R!==null&&!b.done;U++,b=_.next()){R.index>U?(A=R,R=null):A=R.sibling;var L=f(u,R,b.value,y);if(L===null){R===null&&(R=A);break}e&&R&&L.alternate===null&&t(u,R),g=a(L,g,U),T===null?M=L:T.sibling=L,T=L,R=A}if(b.done)return n(u,R),ve&&ha(u,U),M;if(R===null){for(;!b.done;U++,b=_.next())b=d(u,b.value,y),b!==null&&(g=a(b,g,U),T===null?M=b:T.sibling=b,T=b);return ve&&ha(u,U),M}for(R=i(R);!b.done;U++,b=_.next())b=p(R,u,U,b.value,y),b!==null&&(e&&b.alternate!==null&&R.delete(b.key===null?U:b.key),g=a(b,g,U),T===null?M=b:T.sibling=b,T=b);return e&&R.forEach(function(O){return t(u,O)}),ve&&ha(u,U),M}function m(u,g,_,y){if(typeof _=="object"&&_!==null&&_.type===cr&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Ec:t:{for(var M=_.key;g!==null;){if(g.key===M){if(M=_.type,M===cr){if(g.tag===7){n(u,g.sibling),y=s(g,_.props.children),y.return=u,u=y;break t}}else if(g.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===bs&&sv(M)===g.type){n(u,g.sibling),y=s(g,_.props),zo(y,_),y.return=u,u=y;break t}n(u,g);break}else t(u,g);g=g.sibling}_.type===cr?(y=pa(_.props.children,u.mode,y,_.key),y.return=u,u=y):(y=Wc(_.type,_.key,_.props,null,u.mode,y),zo(y,_),y.return=u,u=y)}return r(u);case ko:t:{for(M=_.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(u,g.sibling),y=s(g,_.children||[]),y.return=u,u=y;break t}else{n(u,g);break}else t(u,g);g=g.sibling}y=pd(_,u.mode,y),y.return=u,u=y}return r(u);case bs:return M=_._init,_=M(_._payload),m(u,g,_,y)}if(Xo(_))return x(u,g,_,y);if(Oo(_)){if(M=Oo(_),typeof M!="function")throw Error(et(150));return _=M.call(_),S(u,g,_,y)}if(typeof _.then=="function")return m(u,g,Nc(_),y);if(_.$$typeof===Yi)return m(u,g,Uc(u,_),y);Ic(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,g!==null&&g.tag===6?(n(u,g.sibling),y=s(g,_),y.return=u,u=y):(n(u,g),y=dd(_,u.mode,y),y.return=u,u=y),r(u)):n(u,g)}return function(u,g,_,y){try{dl=0;var M=m(u,g,_,y);return wr=null,M}catch(R){if(R===Dl||R===Pu)throw R;var T=Hn(29,R,null,u.mode);return T.lanes=y,T.return=u,T}finally{}}}var Or=dy(!0),py=dy(!1),ai=Ii(null),Ni=null;function As(e){var t=e.alternate;Be(je,je.current&1),Be(ai,e),Ni===null&&(t===null||Nr.current!==null||t.memoizedState!==null)&&(Ni=e)}function my(e){if(e.tag===22){if(Be(je,je.current),Be(ai,e),Ni===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Ni=e)}}else ws(e)}function ws(){Be(je,je.current),Be(ai,ai.current)}function Qi(e){rn(ai),Ni===e&&(Ni=null),rn(je)}var je=Ii(0);function pu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||bp(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function vd(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Le({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var op={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Is(i);s.payload=t,n!=null&&(s.callback=n),t=Os(e,s,i),t!==null&&(Xn(t,e,i),jo(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=kn(),s=Is(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Os(e,s,i),t!==null&&(Xn(t,e,i),jo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kn(),i=Is(n);i.tag=2,t!=null&&(i.callback=t),t=Os(e,i,n),t!==null&&(Xn(t,e,n),jo(t,e,n))}};function av(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!ul(n,i)||!ul(s,a):!0}function rv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&op.enqueueReplaceState(t,t.state,null)}function ba(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Le({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}var mu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function gy(e){mu(e)}function vy(e){console.error(e)}function _y(e){mu(e)}function gu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function ov(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function lp(e,t,n){return n=Is(n),n.tag=3,n.payload={element:null},n.callback=function(){gu(e,t)},n}function yy(e){return e=Is(e),e.tag=3,e}function xy(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){ov(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){ov(t,n,i),typeof s!="function"&&(Ps===null?Ps=new Set([this]):Ps.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Ab(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Cl(t,n,s,!0),n=ai.current,n!==null){switch(n.tag){case 13:return Ni===null?gp():n.alternate===null&&ke===0&&(ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===tp?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Cd(e,i,s)),!1;case 22:return n.flags|=65536,i===tp?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Cd(e,i,s)),!1}throw Error(et(435,n.tag))}return Cd(e,i,s),gp(),!1}if(ve)return t=ai.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Kd&&(e=Error(et(422),{cause:i}),hl(ii(e,n)))):(i!==Kd&&(t=Error(et(423),{cause:i}),hl(ii(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=ii(i,n),s=lp(e.stateNode,i,s),md(e,s),ke!==4&&(ke=2)),!1;var a=Error(et(520),{cause:i});if(a=ii(a,n),sl===null?sl=[a]:sl.push(a),ke!==4&&(ke=2),t===null)return!0;i=ii(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=lp(n.stateNode,i,e),md(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ps===null||!Ps.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=yy(s),xy(s,e,n,i),md(n,s),!1}n=n.return}while(n!==null);return!1}var My=Error(et(461)),an=!1;function cn(e,t,n,i){t.child=e===null?py(t,null,n,i):Or(t,e.child,n,i)}function lv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Ma(t),i=Jp(e,t,n,r,a,s),o=Qp(),e!==null&&!an?(jp(e,t,s),ns(e,t,s)):(ve&&o&&kp(t),t.flags|=1,cn(e,t,i,s),t.child)}function cv(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!Gp(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Sy(e,t,a,i,s)):(e=Wc(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!om(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:ul,n(r,i)&&e.ref===t.ref)return ns(e,t,s)}return t.flags|=1,e=ji(a,i),e.ref=t.ref,e.return=t,t.child=e}function Sy(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(ul(a,i)&&e.ref===t.ref)if(an=!1,t.pendingProps=i=a,om(e,s))(e.flags&131072)!==0&&(an=!0);else return t.lanes=e.lanes,ns(e,t,s)}return cp(e,t,n,i,s)}function by(e,t,n){var i=t.pendingProps,s=i.children,a=e!==null?e.memoizedState:null;if(i.mode==="hidden"){if((t.flags&128)!==0){if(i=a!==null?a.baseLanes|n:n,e!==null){for(s=t.child=e.child,a=0;s!==null;)a=a|s.lanes|s.childLanes,s=s.sibling;t.childLanes=a&~i}else t.childLanes=0,t.child=null;return uv(e,t,i,n)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&qc(t,a!==null?a.cachePool:null),a!==null?Q0(t,a):ip(),my(t);else return t.lanes=t.childLanes=536870912,uv(e,t,a!==null?a.baseLanes|n:n,n)}else a!==null?(qc(t,a.cachePool),Q0(t,a),ws(t),t.memoizedState=null):(e!==null&&qc(t,null),ip(),ws(t));return cn(e,t,s,n),t.child}function uv(e,t,n,i){var s=qp();return s=s===null?null:{parent:Qe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&qc(t,null),ip(),my(t),e!==null&&Cl(e,t,i,!0),null}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(et(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function cp(e,t,n,i,s){return Ma(t),n=Jp(e,t,n,i,void 0,s),i=Qp(),e!==null&&!an?(jp(e,t,s),ns(e,t,s)):(ve&&i&&kp(t),t.flags|=1,cn(e,t,n,s),t.child)}function hv(e,t,n,i,s,a){return Ma(t),t.updateQueue=null,n=P_(t,i,n,s),O_(e),i=Qp(),e!==null&&!an?(jp(e,t,a),ns(e,t,a)):(ve&&i&&kp(t),t.flags|=1,cn(e,t,n,a),t.child)}function fv(e,t,n,i,s){if(Ma(t),t.stateNode===null){var a=vr,r=n.contextType;typeof r=="object"&&r!==null&&(a=pn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=op,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},Yp(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?pn(r):vr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(vd(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&op.enqueueReplaceState(a,a.state,null),tl(t,i,a,s),$o(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=ba(n,o);a.props=l;var c=a.context,h=n.contextType;r=vr,typeof h=="object"&&h!==null&&(r=pn(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&rv(t,a,i,r),Es=!1;var f=t.memoizedState;a.state=f,tl(t,i,a,s),$o(),c=t.memoizedState,o||f!==c||Es?(typeof d=="function"&&(vd(t,n,d,i),c=t.memoizedState),(l=Es||av(t,n,l,i,f,c,r))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,ep(e,t),r=t.memoizedProps,h=ba(n,r),a.props=h,d=t.pendingProps,f=a.context,c=n.contextType,l=vr,typeof c=="object"&&c!==null&&(l=pn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==d||f!==l)&&rv(t,a,i,l),Es=!1,f=t.memoizedState,a.state=f,tl(t,i,a,s),$o();var p=t.memoizedState;r!==d||f!==p||Es||e!==null&&e.dependencies!==null&&cu(e.dependencies)?(typeof o=="function"&&(vd(t,n,o,i),p=t.memoizedState),(h=Es||av(t,n,h,i,f,p,l)||e!==null&&e.dependencies!==null&&cu(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,p,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,p,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),a.props=i,a.state=p,a.context=l,i=h):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Kc(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=Or(t,e.child,null,s),t.child=Or(t,null,n,s)):cn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=ns(e,t,s),e}function dv(e,t,n,i){return wl(),t.flags|=256,cn(e,t,n,i),t.child}var _d={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yd(e){return{baseLanes:e,cachePool:D_()}}function xd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=si),e}function Ey(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(je.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(ve){if(s?As(t):ws(t),ve){var o=Ge,l;if(l=o){t:{for(l=o,o=Ri;l.nodeType!==8;){if(!o){o=null;break t}if(l=gi(l.nextSibling),l===null){o=null;break t}}o=l}o!==null?(t.memoizedState={dehydrated:o,treeContext:ma!==null?{id:Zi,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},l=Hn(18,null,null,0),l.stateNode=o,l.return=t,t.child=l,bn=t,Ge=null,l=!0):l=!1}l||xa(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return bp(o)?t.lanes=32:t.lanes=536870912,null;Qi(t)}return o=i.children,i=i.fallback,s?(ws(t),s=t.mode,o=vu({mode:"hidden",children:o},s),i=pa(i,s,n,null),o.return=t,i.return=t,o.sibling=i,t.child=o,s=t.child,s.memoizedState=yd(n),s.childLanes=xd(e,r,n),t.memoizedState=_d,i):(As(t),up(t,o))}if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(a)t.flags&256?(As(t),t.flags&=-257,t=Md(e,t,n)):t.memoizedState!==null?(ws(t),t.child=e.child,t.flags|=128,t=null):(ws(t),s=i.fallback,o=t.mode,i=vu({mode:"visible",children:i.children},o),s=pa(s,o,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,Or(t,e.child,null,n),i=t.child,i.memoizedState=yd(n),i.childLanes=xd(e,r,n),t.memoizedState=_d,t=s);else if(As(t),bp(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(et(419)),i.stack="",i.digest=r,hl({value:i,source:null,stack:null}),t=Md(e,t,n)}else if(an||Cl(e,t,n,!1),r=(n&e.childLanes)!==0,an||r){if(r=De,r!==null&&(i=n&-n,i=(i&42)!==0?1:Up(i),i=(i&(r.suspendedLanes|n))!==0?0:i,i!==0&&i!==l.retryLane))throw l.retryLane=i,Gr(e,i),Xn(r,e,i),My;o.data==="$?"||gp(),t=Md(e,t,n)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,Ge=gi(o.nextSibling),bn=t,ve=!0,ga=null,Ri=!1,e!==null&&(ti[ei++]=Zi,ti[ei++]=Ki,ti[ei++]=ma,Zi=e.id,Ki=e.overflow,ma=t),t=up(t,i.children),t.flags|=4096);return t}return s?(ws(t),s=i.fallback,o=t.mode,l=e.child,c=l.sibling,i=ji(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,c!==null?s=ji(c,s):(s=pa(s,o,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,i=s,s=t.child,o=e.child.memoizedState,o===null?o=yd(n):(l=o.cachePool,l!==null?(c=Qe._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=D_(),o={baseLanes:o.baseLanes|n,cachePool:l}),s.memoizedState=o,s.childLanes=xd(e,r,n),t.memoizedState=_d,i):(As(t),n=e.child,e=n.sibling,n=ji(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function up(e,t){return t=vu({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function vu(e,t){return e=Hn(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Md(e,t,n){return Or(t,e.child,null,n),e=up(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pv(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Qd(e.return,t,n)}function Sd(e,t,n,i,s){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s)}function Ty(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;if(cn(e,t,i.children,n),i=je.current,(i&2)!==0)i=i&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pv(e,n,t);else if(e.tag===19)pv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}switch(Be(je,i),s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&pu(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Sd(t,!1,s,n,a);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&pu(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Sd(t,!0,n,null,a);break;case"together":Sd(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ns(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ks|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Cl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(et(153));if(t.child!==null){for(e=t.child,n=ji(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ji(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function om(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&cu(e)))}function wb(e,t,n){switch(t.tag){case 3:eu(t,t.stateNode.containerInfo),Ts(t,Qe,e.memoizedState.cache),wl();break;case 27:case 5:Fd(t);break;case 4:eu(t,t.stateNode.containerInfo);break;case 10:Ts(t,t.type,t.memoizedProps.value);break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(As(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Ey(e,t,n):(As(t),e=ns(e,t,n),e!==null?e.sibling:null);As(t);break;case 19:var s=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Cl(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Ty(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Be(je,je.current),i)break;return null;case 22:case 23:return t.lanes=0,by(e,t,n);case 24:Ts(t,Qe,e.memoizedState.cache)}return ns(e,t,n)}function Ay(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)an=!0;else{if(!om(e,n)&&(t.flags&128)===0)return an=!1,wb(e,t,n);an=(e.flags&131072)!==0}else an=!1,ve&&(t.flags&1048576)!==0&&C_(t,lu,t.index);switch(t.lanes=0,t.tag){case 16:t:{e=t.pendingProps;var i=t.elementType,s=i._init;if(i=s(i._payload),t.type=i,typeof i=="function")Gp(i)?(e=ba(i,e),t.tag=1,t=fv(null,t,i,e,n)):(t.tag=0,t=cp(null,t,i,e,n));else{if(i!=null){if(s=i.$$typeof,s===Cp){t.tag=11,t=lv(null,t,i,e,n);break t}else if(s===Rp){t.tag=14,t=cv(null,t,i,e,n);break t}}throw t=Bd(i)||i,Error(et(306,t,""))}}return t;case 0:return cp(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=ba(i,t.pendingProps),fv(e,t,i,s,n);case 3:t:{if(eu(t,t.stateNode.containerInfo),e===null)throw Error(et(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,ep(e,t),tl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ts(t,Qe,i),i!==a.cache&&jd(t,[Qe],n,!0),$o(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=dv(e,t,i,n);break t}else if(i!==s){s=ii(Error(et(424)),t),hl(s),t=dv(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=gi(e.firstChild),bn=t,ve=!0,ga=null,Ri=!0,n=py(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(wl(),i===s){t=ns(e,t,n);break t}cn(e,t,i,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nv(t.type,null,t.pendingProps,null))?t.memoizedState=n:ve||(n=t.type,e=t.pendingProps,i=Eu(Ns.current).createElement(n),i[dn]=t,i[Un]=e,hn(i,n,e),sn(i),t.stateNode=i):t.memoizedState=Nv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fd(t),e===null&&ve&&(i=t.stateNode=fx(t.type,t.pendingProps,Ns.current),bn=t,Ri=!0,s=Ge,Ws(t.type)?(Ep=s,Ge=gi(i.firstChild)):Ge=s),cn(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ve&&((s=i=Ge)&&(i=$b(i,t.type,t.pendingProps,Ri),i!==null?(t.stateNode=i,bn=t,Ge=gi(i.firstChild),Ri=!1,s=!0):s=!1),s||xa(t)),Fd(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Mp(s,a)?i=null:r!==null&&Mp(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=Jp(e,t,yb,null,null,n),vl._currentValue=s),Kc(e,t),cn(e,t,i,n),t.child;case 6:return e===null&&ve&&((e=n=Ge)&&(n=tE(n,t.pendingProps,Ri),n!==null?(t.stateNode=n,bn=t,Ge=null,e=!0):e=!1),e||xa(t)),null;case 13:return Ey(e,t,n);case 4:return eu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Or(t,null,i,n):cn(e,t,i,n),t.child;case 11:return lv(e,t,t.type,t.pendingProps,n);case 7:return cn(e,t,t.pendingProps,n),t.child;case 8:return cn(e,t,t.pendingProps.children,n),t.child;case 12:return cn(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Ts(t,t.type,i.value),cn(e,t,i.children,n),t.child;case 9:return s=t.type._context,i=t.pendingProps.children,Ma(t),s=pn(s),i=i(s),t.flags|=1,cn(e,t,i,n),t.child;case 14:return cv(e,t,t.type,t.pendingProps,n);case 15:return Sy(e,t,t.type,t.pendingProps,n);case 19:return Ty(e,t,n);case 31:return i=t.pendingProps,n=t.mode,i={mode:i.mode,children:i.children},e===null?(n=vu(i,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=ji(e.child,i),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return by(e,t,n);case 24:return Ma(t),i=pn(Qe),e===null?(s=qp(),s===null&&(s=De,a=Wp(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},Yp(t),Ts(t,Qe,s)):((e.lanes&n)!==0&&(ep(e,t),tl(t,null,null,n),$o()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Ts(t,Qe,i)):(i=a.cache,Ts(t,Qe,i),i!==s.cache&&jd(t,[Qe],n,!0))),cn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(et(156,t.tag))}function Xi(e){e.flags|=4}function mv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!mx(t)){if(t=ai.current,t!==null&&((fe&4194048)===fe?Ni!==null:(fe&62914560)!==fe&&(fe&536870912)===0||t!==Ni))throw Qo=tp,U_;e.flags|=8192}}function Oc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?jv():536870912,e.lanes|=t,Pr|=t)}function Fo(e,t){if(!ve)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function He(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&65011712,i|=s.flags&65011712,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Cb(e,t,n){var i=t.pendingProps;switch(Xp(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return He(t),null;case 1:return He(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),$i(Qe),Rr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Bo(t)?Xi(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,W0())),He(t),null;case 26:return n=t.memoizedState,e===null?(Xi(t),n!==null?(He(t),mv(t,n)):(He(t),t.flags&=-16777217)):n?n!==e.memoizedState?(Xi(t),He(t),mv(t,n)):(He(t),t.flags&=-16777217):(e.memoizedProps!==i&&Xi(t),He(t),t.flags&=-16777217),null;case 27:nu(t),n=Ns.current;var s=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return He(t),null}e=Ui.current,Bo(t)?k0(t,e):(e=fx(s,i,n),t.stateNode=e,Xi(t))}return He(t),null;case 5:if(nu(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return He(t),null}if(e=Ui.current,Bo(t))k0(t,e);else{switch(s=Eu(Ns.current),e){case 1:e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=s.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=s.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof i.is=="string"?s.createElement("select",{is:i.is}):s.createElement("select"),i.multiple?e.multiple=!0:i.size&&(e.size=i.size);break;default:e=typeof i.is=="string"?s.createElement(n,{is:i.is}):s.createElement(n)}}e[dn]=t,e[Un]=i;t:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)e.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break t;for(;s.sibling===null;){if(s.return===null||s.return===t)break t;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=e;t:switch(hn(e,n,i),n){case"button":case"input":case"select":case"textarea":e=!!i.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&Xi(t)}}return He(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Xi(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(et(166));if(e=Ns.current,Bo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=bn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[dn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||cx(e.nodeValue,n)),e||xa(t)}else e=Eu(e).createTextNode(i),e[dn]=t,t.stateNode=e}return He(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Bo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(et(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[dn]=t}else wl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;He(t),s=!1}else s=W0(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(Qi(t),t):(Qi(t),null)}if(Qi(t),(t.flags&128)!==0)return t.lanes=n,t;if(n=i!==null,e=e!==null&&e.memoizedState!==null,n){i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool);var a=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Oc(t,t.updateQueue),He(t),null;case 4:return Rr(),e===null&&mm(t.stateNode.containerInfo),He(t),null;case 10:return $i(t.type),He(t),null;case 19:if(rn(je),s=t.memoizedState,s===null)return He(t),null;if(i=(t.flags&128)!==0,a=s.rendering,a===null)if(i)Fo(s,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=pu(e),a!==null){for(t.flags|=128,Fo(s,!1),e=a.updateQueue,t.updateQueue=e,Oc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)w_(n,e),n=n.sibling;return Be(je,je.current&1|2),t.child}e=e.sibling}s.tail!==null&&Li()>yu&&(t.flags|=128,i=!0,Fo(s,!1),t.lanes=4194304)}else{if(!i)if(e=pu(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Oc(t,e),Fo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!ve)return He(t),null}else 2*Li()-s.renderingStartTime>yu&&n!==536870912&&(t.flags|=128,i=!0,Fo(s,!1),t.lanes=4194304);s.isBackwards?(a.sibling=t.child,t.child=a):(e=s.last,e!==null?e.sibling=a:t.child=a,s.last=a)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=Li(),t.sibling=null,e=je.current,Be(je,i?e&1|2:e&1),t):(He(t),null);case 22:case 23:return Qi(t),Zp(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(He(t),t.subtreeFlags&6&&(t.flags|=8192)):He(t),n=t.updateQueue,n!==null&&Oc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&rn(va),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),$i(Qe),He(t),null;case 25:return null;case 30:return null}throw Error(et(156,t.tag))}function Rb(e,t){switch(Xp(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $i(Qe),Rr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return nu(t),null;case 13:if(Qi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(et(340));wl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return rn(je),null;case 4:return Rr(),null;case 10:return $i(t.type),null;case 22:case 23:return Qi(t),Zp(),e!==null&&rn(va),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $i(Qe),null;case 25:return null;default:return null}}function wy(e,t){switch(Xp(t),t.tag){case 3:$i(Qe),Rr();break;case 26:case 27:case 5:nu(t);break;case 4:Rr();break;case 13:Qi(t);break;case 19:rn(je);break;case 10:$i(t.type);break;case 22:case 23:Qi(t),Zp(),e!==null&&rn(va);break;case 24:$i(Qe)}}function Nl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Re(t,t.return,o)}}function Gs(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(h){Re(s,l,h)}}}i=i.next}while(i!==a)}}catch(h){Re(t,t.return,h)}}function Cy(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{I_(t,n)}catch(i){Re(e,e.return,i)}}}function Ry(e,t,n){n.props=ba(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Re(e,t,i)}}function nl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){Re(e,t,s)}}function Di(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Re(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Re(e,t,s)}else n.current=null}function Dy(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Re(e,e.return,s)}}function bd(e,t,n){try{var i=e.stateNode;Zb(i,e.type,n,t),i[Un]=t}catch(s){Re(e,e.return,s)}}function Uy(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ws(e.type)||e.tag===4}function Ed(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Uy(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ws(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function hp(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ku));else if(i!==4&&(i===27&&Ws(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(hp(e,t,n),e=e.sibling;e!==null;)hp(e,t,n),e=e.sibling}function _u(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Ws(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(_u(e,t,n),e=e.sibling;e!==null;)_u(e,t,n),e=e.sibling}function Ly(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);hn(t,i,n),t[dn]=e,t[Un]=n}catch(a){Re(e,e.return,a)}}var qi=!1,We=!1,Td=!1,gv=typeof WeakSet=="function"?WeakSet:Set,nn=null;function Db(e,t){if(e=e.containerInfo,yp=Cu,e=y_(e),Fp(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else t:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,a=i.focusNode;i=i.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break t}var r=0,o=-1,l=-1,c=0,h=0,d=e,f=null;e:for(;;){for(var p;d!==n||s!==0&&d.nodeType!==3||(o=r+s),d!==a||i!==0&&d.nodeType!==3||(l=r+i),d.nodeType===3&&(r+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===e)break e;if(f===n&&++c===s&&(o=r),f===a&&++h===i&&(l=r),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(xp={focusedElem:e,selectionRange:n},Cu=!1,nn=t;nn!==null;)if(t=nn,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,nn=e;else for(;nn!==null;){switch(t=nn,a=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,n=t,s=a.memoizedProps,a=a.memoizedState,i=n.stateNode;try{var x=ba(n.type,s,n.elementType===n.type);e=i.getSnapshotBeforeUpdate(x,a),i.__reactInternalSnapshotBeforeUpdate=e}catch(S){Re(n,n.return,S)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Sp(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Sp(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(et(163))}if(e=t.sibling,e!==null){e.return=t.return,nn=e;break}nn=t.return}}function Ny(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ms(e,n),i&4&&Nl(5,n);break;case 1:if(Ms(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Re(n,n.return,r)}else{var s=ba(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Re(n,n.return,r)}}i&64&&Cy(n),i&512&&nl(n,n.return);break;case 3:if(Ms(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{I_(e,t)}catch(r){Re(n,n.return,r)}}break;case 27:t===null&&i&4&&Ly(n);case 26:case 5:Ms(e,n),t===null&&i&4&&Dy(n),i&512&&nl(n,n.return);break;case 12:Ms(e,n);break;case 13:Ms(e,n),i&4&&Py(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Fb.bind(null,n),eE(e,n))));break;case 22:if(i=n.memoizedState!==null||qi,!i){t=t!==null&&t.memoizedState!==null||We,s=qi;var a=We;qi=i,(We=t)&&!a?Ss(e,n,(n.subtreeFlags&8772)!==0):Ms(e,n),qi=s,We=a}break;case 30:break;default:Ms(e,n)}}function Iy(e){var t=e.alternate;t!==null&&(e.alternate=null,Iy(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Np(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Pe=null,Rn=!1;function Wi(e,t,n){for(n=n.child;n!==null;)Oy(e,t,n),n=n.sibling}function Oy(e,t,n){if(Vn&&typeof Vn.onCommitFiberUnmount=="function")try{Vn.onCommitFiberUnmount(Sl,n)}catch{}switch(n.tag){case 26:We||Di(n,t),Wi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:We||Di(n,t);var i=Pe,s=Rn;Ws(n.type)&&(Pe=n.stateNode,Rn=!1),Wi(e,t,n),rl(n.stateNode),Pe=i,Rn=s;break;case 5:We||Di(n,t);case 6:if(i=Pe,s=Rn,Pe=null,Wi(e,t,n),Pe=i,Rn=s,Pe!==null)if(Rn)try{(Pe.nodeType===9?Pe.body:Pe.nodeName==="HTML"?Pe.ownerDocument.body:Pe).removeChild(n.stateNode)}catch(a){Re(n,t,a)}else try{Pe.removeChild(n.stateNode)}catch(a){Re(n,t,a)}break;case 18:Pe!==null&&(Rn?(e=Pe,Dv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),xl(e)):Dv(Pe,n.stateNode));break;case 4:i=Pe,s=Rn,Pe=n.stateNode.containerInfo,Rn=!0,Wi(e,t,n),Pe=i,Rn=s;break;case 0:case 11:case 14:case 15:We||Gs(2,n,t),We||Gs(4,n,t),Wi(e,t,n);break;case 1:We||(Di(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Ry(n,t,i)),Wi(e,t,n);break;case 21:Wi(e,t,n);break;case 22:We=(i=We)||n.memoizedState!==null,Wi(e,t,n),We=i;break;default:Wi(e,t,n)}}function Py(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{xl(e)}catch(n){Re(t,t.return,n)}}function Ub(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new gv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new gv),t;default:throw Error(et(435,e.tag))}}function Ad(e,t){var n=Ub(e);t.forEach(function(i){var s=Hb.bind(null,e,i);n.has(i)||(n.add(i),i.then(s,s))})}function Bn(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],a=e,r=t,o=r;t:for(;o!==null;){switch(o.tag){case 27:if(Ws(o.type)){Pe=o.stateNode,Rn=!1;break t}break;case 5:Pe=o.stateNode,Rn=!1;break t;case 3:case 4:Pe=o.stateNode.containerInfo,Rn=!0;break t}o=o.return}if(Pe===null)throw Error(et(160));Oy(a,r,s),Pe=null,Rn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)By(t,e),t=t.sibling}var mi=null;function By(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(t,e),zn(e),i&4&&(Gs(3,e,e.return),Nl(3,e),Gs(5,e,e.return));break;case 1:Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),i&64&&qi&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var s=mi;if(Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),i&4){var a=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){t:{i=e.type,n=e.memoizedProps,s=s.ownerDocument||s;e:switch(i){case"title":a=s.getElementsByTagName("title")[0],(!a||a[Tl]||a[dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=s.createElement(i),s.head.insertBefore(a,s.querySelector("head > title"))),hn(a,i,n),a[dn]=e,sn(a),i=a;break t;case"link":var r=Ov("link","href",s).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(a=r[o],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;case"meta":if(r=Ov("meta","content",s).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(a=r[o],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break e}}a=s.createElement(i),hn(a,i,n),s.head.appendChild(a);break;default:throw Error(et(468,i))}a[dn]=e,sn(a),i=a}e.stateNode=i}else Pv(s,e.type,e.stateNode);else e.stateNode=Iv(s,i,e.memoizedProps);else a!==i?(a===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):a.count--,i===null?Pv(s,e.type,e.stateNode):Iv(s,i,e.memoizedProps)):i===null&&e.stateNode!==null&&bd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),n!==null&&i&4&&bd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Bn(t,e),zn(e),i&512&&(We||n===null||Di(n,n.return)),e.flags&32){s=e.stateNode;try{Ur(s,"")}catch(p){Re(e,e.return,p)}}i&4&&e.stateNode!=null&&(s=e.memoizedProps,bd(e,s,n!==null?n.memoizedProps:s)),i&1024&&(Td=!0);break;case 6:if(Bn(t,e),zn(e),i&4){if(e.stateNode===null)throw Error(et(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(p){Re(e,e.return,p)}}break;case 3:if(jc=null,s=mi,mi=Tu(t.containerInfo),Bn(t,e),mi=s,zn(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{xl(t.containerInfo)}catch(p){Re(e,e.return,p)}Td&&(Td=!1,zy(e));break;case 4:i=mi,mi=Tu(e.stateNode.containerInfo),Bn(t,e),zn(e),mi=i;break;case 12:Bn(t,e),zn(e);break;case 13:Bn(t,e),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(fm=Li()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ad(e,i)));break;case 22:s=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,c=qi,h=We;if(qi=c||s,We=h||l,Bn(t,e),We=h,qi=c,zn(e),i&8192)t:for(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,s&&(n===null||l||qi||We||fa(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(a=l.stateNode,s)r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{o=l.stateNode;var d=l.memoizedProps.style,f=d!=null&&d.hasOwnProperty("display")?d.display:null;o.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(p){Re(l,l.return,p)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=s?"":l.memoizedProps}catch(p){Re(l,l.return,p)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Ad(e,n))));break;case 19:Bn(t,e),zn(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,Ad(e,i)));break;case 30:break;case 21:break;default:Bn(t,e),zn(e)}}function zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Uy(i)){n=i;break}i=i.return}if(n==null)throw Error(et(160));switch(n.tag){case 27:var s=n.stateNode,a=Ed(e);_u(e,a,s);break;case 5:var r=n.stateNode;n.flags&32&&(Ur(r,""),n.flags&=-33);var o=Ed(e);_u(e,o,r);break;case 3:case 4:var l=n.stateNode.containerInfo,c=Ed(e);hp(e,c,l);break;default:throw Error(et(161))}}catch(h){Re(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;zy(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Ms(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ny(e,t.alternate,t),t=t.sibling}function fa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Gs(4,t,t.return),fa(t);break;case 1:Di(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Ry(t,t.return,n),fa(t);break;case 27:rl(t.stateNode);case 26:case 5:Di(t,t.return),fa(t);break;case 22:t.memoizedState===null&&fa(t);break;case 30:fa(t);break;default:fa(t)}e=e.sibling}}function Ss(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags;switch(a.tag){case 0:case 11:case 15:Ss(s,a,n),Nl(4,a);break;case 1:if(Ss(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){Re(i,i.return,c)}if(i=a,s=i.updateQueue,s!==null){var o=i.stateNode;try{var l=s.shared.hiddenCallbacks;if(l!==null)for(s.shared.hiddenCallbacks=null,s=0;s<l.length;s++)N_(l[s],o)}catch(c){Re(i,i.return,c)}}n&&r&64&&Cy(a),nl(a,a.return);break;case 27:Ly(a);case 26:case 5:Ss(s,a,n),n&&i===null&&r&4&&Dy(a),nl(a,a.return);break;case 12:Ss(s,a,n);break;case 13:Ss(s,a,n),n&&r&4&&Py(s,a);break;case 22:a.memoizedState===null&&Ss(s,a,n),nl(a,a.return);break;case 30:break;default:Ss(s,a,n)}t=t.sibling}}function lm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Rl(n))}function cm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Rl(e))}function Ci(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fy(e,t,n,i),t=t.sibling}function Fy(e,t,n,i){var s=t.flags;switch(t.tag){case 0:case 11:case 15:Ci(e,t,n,i),s&2048&&Nl(9,t);break;case 1:Ci(e,t,n,i);break;case 3:Ci(e,t,n,i),s&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Rl(e)));break;case 12:if(s&2048){Ci(e,t,n,i),e=t.stateNode;try{var a=t.memoizedProps,r=a.id,o=a.onPostCommit;typeof o=="function"&&o(r,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Re(t,t.return,l)}}else Ci(e,t,n,i);break;case 13:Ci(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,r=t.alternate,t.memoizedState!==null?a._visibility&2?Ci(e,t,n,i):il(e,t):a._visibility&2?Ci(e,t,n,i):(a._visibility|=2,or(e,t,n,i,(t.subtreeFlags&10256)!==0)),s&2048&&lm(r,t);break;case 24:Ci(e,t,n,i),s&2048&&cm(t.alternate,t);break;default:Ci(e,t,n,i)}}function or(e,t,n,i,s){for(s=s&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:or(a,r,o,l,s),Nl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?or(a,r,o,l,s):il(a,r):(h._visibility|=2,or(a,r,o,l,s)),s&&c&2048&&lm(r.alternate,r);break;case 24:or(a,r,o,l,s),s&&c&2048&&cm(r.alternate,r);break;default:or(a,r,o,l,s)}t=t.sibling}}function il(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:il(n,i),s&2048&&lm(i.alternate,i);break;case 24:il(n,i),s&2048&&cm(i.alternate,i);break;default:il(n,i)}t=t.sibling}}var qo=8192;function sr(e){if(e.subtreeFlags&qo)for(e=e.child;e!==null;)Hy(e),e=e.sibling}function Hy(e){switch(e.tag){case 26:sr(e),e.flags&qo&&e.memoizedState!==null&&pE(mi,e.memoizedState,e.memoizedProps);break;case 5:sr(e);break;case 3:case 4:var t=mi;mi=Tu(e.stateNode.containerInfo),sr(e),mi=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=qo,qo=16777216,sr(e),qo=t):sr(e));break;default:sr(e)}}function Vy(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ho(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,ky(i,e)}Vy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gy(e),e=e.sibling}function Gy(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&Gs(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Jc(e)):Ho(e);break;default:Ho(e)}}function Jc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];nn=i,ky(i,e)}Vy(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Gs(8,t,t.return),Jc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Jc(t));break;default:Jc(t)}e=e.sibling}}function ky(e,t){for(;nn!==null;){var n=nn;switch(n.tag){case 0:case 11:case 15:Gs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Rl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,nn=i;else t:for(n=e;nn!==null;){i=nn;var s=i.sibling,a=i.return;if(Iy(i),i===n){nn=null;break t}if(s!==null){s.return=a,nn=s;break t}nn=a}}}var Lb={getCacheForType:function(e){var t=pn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},Nb=typeof WeakMap=="function"?WeakMap:Map,Se=0,De=null,re=null,fe=0,Me=0,Fn=null,Us=!1,kr=!1,um=!1,is=0,ke=0,ks=0,_a=0,hm=0,si=0,Pr=0,sl=null,Dn=null,fp=!1,fm=0,yu=1/0,xu=null,Ps=null,un=0,Bs=null,Br=null,Cr=0,dp=0,pp=null,Xy=null,al=0,mp=null;function kn(){if((Se&2)!==0&&fe!==0)return fe&-fe;if(qt.T!==null){var e=Lr;return e!==0?e:pm()}return e_()}function Wy(){si===0&&(si=(fe&536870912)===0||ve?Qv():536870912);var e=ai.current;return e!==null&&(e.flags|=32),si}function Xn(e,t,n){(e===De&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(zr(e,0),Ls(e,fe,si,!1)),El(e,n),((Se&2)===0||e!==De)&&(e===De&&((Se&2)===0&&(_a|=n),ke===4&&Ls(e,fe,si,!1)),Oi(e))}function qy(e,t,n){if((Se&6)!==0)throw Error(et(327));var i=!n&&(t&124)===0&&(t&e.expiredLanes)===0||bl(e,t),s=i?Pb(e,t):wd(e,t,!0),a=i;do{if(s===0){kr&&!i&&Ls(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Ib(n)){s=wd(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=sl;var l=o.current.memoizedState.isDehydrated;if(l&&(zr(o,r).flags|=256),r=wd(o,r,!1),r!==2){if(um&&!l){o.errorRecoveryDisabledLanes|=a,_a|=a,s=4;break t}a=Dn,Dn=s,a!==null&&(Dn===null?Dn=a:Dn.push.apply(Dn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){zr(e,0),Ls(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((t&4194048)!==t)break;case 6:Ls(i,t,si,!Us);break t;case 2:Dn=null;break;case 3:case 5:break;default:throw Error(et(329))}if((t&62914560)===t&&(s=fm+300-Li(),10<s)){if(Ls(i,t,si,!Us),Du(i,0,!0)!==0)break t;i.timeoutHandle=hx(vv.bind(null,i,n,Dn,xu,fp,t,si,_a,Pr,Us,a,2,-0,0),s);break t}vv(i,n,Dn,xu,fp,t,si,_a,Pr,Us,a,0,-0,0)}}break}while(!0);Oi(e)}function vv(e,t,n,i,s,a,r,o,l,c,h,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,(d&8192||(d&16785408)===16785408)&&(gl={stylesheets:null,count:0,unsuspend:dE},Hy(t),d=mE(),d!==null)){e.cancelPendingCommit=d(yv.bind(null,e,t,a,n,i,s,r,o,l,h,1,f,p)),Ls(e,a,r,!c);return}yv(e,t,a,n,i,s,r,o,l)}function Ib(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Wn(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ls(e,t,n,i){t&=~hm,t&=~_a,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Gn(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&$v(e,n,t)}function Hu(){return(Se&6)===0?(Il(0,!1),!1):!0}function dm(){if(re!==null){if(Me===0)var e=re.return;else e=re,Ji=wa=null,$p(e),wr=null,dl=0,e=re;for(;e!==null;)wy(e.alternate,e),e=e.return;re=null}}function zr(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Jb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),dm(),De=e,re=n=ji(e.current,null),fe=t,Me=0,Fn=null,Us=!1,kr=bl(e,t),um=!1,Pr=si=hm=_a=ks=ke=0,Dn=sl=null,fp=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var s=31-Gn(i),a=1<<s;t|=e[s],i&=~a}return is=t,Iu(),n}function Yy(e,t){ee=null,qt.H=du,t===Dl||t===Pu?(t=K0(),Me=3):t===U_?(t=K0(),Me=4):Me=t===My?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Fn=t,re===null&&(ke=1,gu(e,ii(t,e.current)))}function Zy(){var e=qt.H;return qt.H=du,e===null?du:e}function Ky(){var e=qt.A;return qt.A=Lb,e}function gp(){ke=4,Us||(fe&4194048)!==fe&&ai.current!==null||(kr=!0),(ks&134217727)===0&&(_a&134217727)===0||De===null||Ls(De,fe,si,!1)}function wd(e,t,n){var i=Se;Se|=2;var s=Zy(),a=Ky();(De!==e||fe!==t)&&(xu=null,zr(e,t)),t=!1;var r=ke;t:do try{if(Me!==0&&re!==null){var o=re,l=Fn;switch(Me){case 8:dm(),r=6;break t;case 3:case 2:case 9:case 6:ai.current===null&&(t=!0);var c=Me;if(Me=0,Fn=null,xr(e,o,l,c),n&&kr){r=0;break t}break;default:c=Me,Me=0,Fn=null,xr(e,o,l,c)}}Ob(),r=ke;break}catch(h){Yy(e,h)}while(!0);return t&&e.shellSuspendCounter++,Ji=wa=null,Se=i,qt.H=s,qt.A=a,re===null&&(De=null,fe=0,Iu()),r}function Ob(){for(;re!==null;)Jy(re)}function Pb(e,t){var n=Se;Se|=2;var i=Zy(),s=Ky();De!==e||fe!==t?(xu=null,yu=Li()+500,zr(e,t)):kr=bl(e,t);t:do try{if(Me!==0&&re!==null){t=re;var a=Fn;e:switch(Me){case 1:Me=0,Fn=null,xr(e,t,a,1);break;case 2:case 9:if(Z0(a)){Me=0,Fn=null,_v(t);break}t=function(){Me!==2&&Me!==9||De!==e||(Me=7),Oi(e)},a.then(t,t);break t;case 3:Me=7;break t;case 4:Me=5;break t;case 7:Z0(a)?(Me=0,Fn=null,_v(t)):(Me=0,Fn=null,xr(e,t,a,7));break;case 5:var r=null;switch(re.tag){case 26:r=re.memoizedState;case 5:case 27:var o=re;if(!r||mx(r)){Me=0,Fn=null;var l=o.sibling;if(l!==null)re=l;else{var c=o.return;c!==null?(re=c,Vu(c)):re=null}break e}}Me=0,Fn=null,xr(e,t,a,5);break;case 6:Me=0,Fn=null,xr(e,t,a,6);break;case 8:dm(),ke=6;break t;default:throw Error(et(462))}}Bb();break}catch(h){Yy(e,h)}while(!0);return Ji=wa=null,qt.H=i,qt.A=s,Se=n,re!==null?0:(De=null,fe=0,Iu(),ke)}function Bb(){for(;re!==null&&!aS();)Jy(re)}function Jy(e){var t=Ay(e.alternate,e,is);e.memoizedProps=e.pendingProps,t===null?Vu(e):re=t}function _v(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=hv(n,t,t.pendingProps,t.type,void 0,fe);break;case 11:t=hv(n,t,t.pendingProps,t.type.render,t.ref,fe);break;case 5:$p(t);default:wy(n,t),t=re=w_(t,is),t=Ay(n,t,is)}e.memoizedProps=e.pendingProps,t===null?Vu(e):re=t}function xr(e,t,n,i){Ji=wa=null,$p(t),wr=null,dl=0;var s=t.return;try{if(Ab(e,s,t,n,fe)){ke=1,gu(e,ii(n,e.current)),re=null;return}}catch(a){if(s!==null)throw re=s,a;ke=1,gu(e,ii(n,e.current)),re=null;return}t.flags&32768?(ve||i===1?e=!0:kr||(fe&536870912)!==0?e=!1:(Us=e=!0,(i===2||i===9||i===3||i===6)&&(i=ai.current,i!==null&&i.tag===13&&(i.flags|=16384))),Qy(t,e)):Vu(t)}function Vu(e){var t=e;do{if((t.flags&32768)!==0){Qy(t,Us);return}e=t.return;var n=Cb(t.alternate,t,is);if(n!==null){re=n;return}if(t=t.sibling,t!==null){re=t;return}re=t=e}while(t!==null);ke===0&&(ke=5)}function Qy(e,t){do{var n=Rb(e.alternate,e);if(n!==null){n.flags&=32767,re=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){re=e;return}re=e=n}while(e!==null);ke=6,re=null}function yv(e,t,n,i,s,a,r,o,l){e.cancelPendingCommit=null;do Gu();while(un!==0);if((Se&6)!==0)throw Error(et(327));if(t!==null){if(t===e.current)throw Error(et(177));if(a=t.lanes|t.childLanes,a|=Hp,mS(e,n,a,r,o,l),e===De&&(re=De=null,fe=0),Br=t,Bs=e,Cr=n,dp=a,pp=s,Xy=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Vb(iu,function(){return nx(!0),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=qt.T,qt.T=null,s=_e.p,_e.p=2,r=Se,Se|=4;try{Db(e,t,n)}finally{Se=r,_e.p=s,qt.T=i}}un=1,jy(),$y(),tx()}}function jy(){if(un===1){un=0;var e=Bs,t=Br,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=qt.T,qt.T=null;var i=_e.p;_e.p=2;var s=Se;Se|=4;try{By(t,e);var a=xp,r=y_(e.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&__(o.ownerDocument.documentElement,o)){if(l!==null&&Fp(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),x=o.textContent.length,S=Math.min(l.start,x),m=l.end===void 0?S:Math.min(l.end,x);!p.extend&&S>m&&(r=m,m=S,S=r);var u=H0(o,S),g=H0(o,m);if(u&&g&&(p.rangeCount!==1||p.anchorNode!==u.node||p.anchorOffset!==u.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var _=d.createRange();_.setStart(u.node,u.offset),p.removeAllRanges(),S>m?(p.addRange(_),p.extend(g.node,g.offset)):(_.setEnd(g.node,g.offset),p.addRange(_))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Cu=!!yp,xp=yp=null}finally{Se=s,_e.p=i,qt.T=n}}e.current=t,un=2}}function $y(){if(un===2){un=0;var e=Bs,t=Br,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=qt.T,qt.T=null;var i=_e.p;_e.p=2;var s=Se;Se|=4;try{Ny(e,t.alternate,t)}finally{Se=s,_e.p=i,qt.T=n}}un=3}}function tx(){if(un===4||un===3){un=0,rS();var e=Bs,t=Br,n=Cr,i=Xy;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?un=5:(un=0,Br=Bs=null,ex(e,e.pendingLanes));var s=e.pendingLanes;if(s===0&&(Ps=null),Lp(n),t=t.stateNode,Vn&&typeof Vn.onCommitFiberRoot=="function")try{Vn.onCommitFiberRoot(Sl,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=qt.T,s=_e.p,_e.p=2,qt.T=null;try{for(var a=e.onRecoverableError,r=0;r<i.length;r++){var o=i[r];a(o.value,{componentStack:o.stack})}}finally{qt.T=t,_e.p=s}}(Cr&3)!==0&&Gu(),Oi(e),s=e.pendingLanes,(n&4194090)!==0&&(s&42)!==0?e===mp?al++:(al=0,mp=e):al=0,Il(0,!1)}}function ex(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Rl(t)))}function Gu(e){return jy(),$y(),tx(),nx(e)}function nx(){if(un!==5)return!1;var e=Bs,t=dp;dp=0;var n=Lp(Cr),i=qt.T,s=_e.p;try{_e.p=32>n?32:n,qt.T=null,n=pp,pp=null;var a=Bs,r=Cr;if(un=0,Br=Bs=null,Cr=0,(Se&6)!==0)throw Error(et(331));var o=Se;if(Se|=4,Gy(a.current),Fy(a,a.current,r,n),Se=o,Il(0,!1),Vn&&typeof Vn.onPostCommitFiberRoot=="function")try{Vn.onPostCommitFiberRoot(Sl,a)}catch{}return!0}finally{_e.p=s,qt.T=i,ex(e,t)}}function xv(e,t,n){t=ii(n,t),t=lp(e.stateNode,t,2),e=Os(e,t,2),e!==null&&(El(e,2),Oi(e))}function Re(e,t,n){if(e.tag===3)xv(e,e,n);else for(;t!==null;){if(t.tag===3){xv(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ps===null||!Ps.has(i))){e=ii(n,e),n=yy(2),i=Os(t,n,2),i!==null&&(xy(n,i,t,e),El(i,2),Oi(i));break}}t=t.return}}function Cd(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Nb;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(um=!0,s.add(n),e=zb.bind(null,e,t,n),t.then(e,e))}function zb(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,De===e&&(fe&n)===n&&(ke===4||ke===3&&(fe&62914560)===fe&&300>Li()-fm?(Se&2)===0&&zr(e,0):hm|=n,Pr===fe&&(Pr=0)),Oi(e)}function ix(e,t){t===0&&(t=jv()),e=Gr(e,t),e!==null&&(El(e,t),Oi(e))}function Fb(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ix(e,n)}function Hb(e,t){var n=0;switch(e.tag){case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(t),ix(e,n)}function Vb(e,t){return Dp(e,t)}var Mu=null,lr=null,vp=!1,Su=!1,Rd=!1,ya=0;function Oi(e){e!==lr&&e.next===null&&(lr===null?Mu=lr=e:lr=lr.next=e),Su=!0,vp||(vp=!0,kb())}function Il(e,t){if(!Rd&&Su){Rd=!0;do for(var n=!1,i=Mu;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Gn(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mv(i,a))}else a=fe,a=Du(i,i===De?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||bl(i,a)||(n=!0,Mv(i,a));i=i.next}while(n);Rd=!1}}function Gb(){sx()}function sx(){Su=vp=!1;var e=0;ya!==0&&(Kb()&&(e=ya),ya=0);for(var t=Li(),n=null,i=Mu;i!==null;){var s=i.next,a=ax(i,t);a===0?(i.next=null,n===null?Mu=s:n.next=s,s===null&&(lr=n)):(n=i,(e!==0||(a&3)!==0)&&(Su=!0)),i=s}Il(e,!1)}function ax(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Gn(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=pS(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=De,n=fe,n=Du(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&nd(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||bl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&nd(i),Lp(n)){case 2:case 8:n=Kv;break;case 32:n=iu;break;case 268435456:n=Jv;break;default:n=iu}return i=rx.bind(null,e),n=Dp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&nd(i),e.callbackPriority=2,e.callbackNode=null,2}function rx(e,t){if(un!==0&&un!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Gu(!0)&&e.callbackNode!==n)return null;var i=fe;return i=Du(e,e===De?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(qy(e,i,t),ax(e,Li()),e.callbackNode!=null&&e.callbackNode===n?rx.bind(null,e):null)}function Mv(e,t){if(Gu())return null;qy(e,t,!0)}function kb(){Qb(function(){(Se&6)!==0?Dp(Zv,Gb):sx()})}function pm(){return ya===0&&(ya=Qv()),ya}function Sv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gc(""+e)}function bv(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Xb(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Sv((s[Un]||null).action),r=i.submitter;r&&(t=(t=r[Un]||null)?Sv(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Uu("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(ya!==0){var l=r?bv(s,r):new FormData(s);rp(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=r?bv(s,r):new FormData(s),rp(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Pc=0;Pc<Zd.length;Pc++)Bc=Zd[Pc],Ev=Bc.toLowerCase(),Tv=Bc[0].toUpperCase()+Bc.slice(1),vi(Ev,"on"+Tv);var Bc,Ev,Tv,Pc;vi(M_,"onAnimationEnd");vi(S_,"onAnimationIteration");vi(b_,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(cb,"onTransitionRun");vi(ub,"onTransitionStart");vi(hb,"onTransitionCancel");vi(E_,"onTransitionEnd");Dr("onMouseEnter",["mouseout","mouseover"]);Dr("onMouseLeave",["mouseout","mouseover"]);Dr("onPointerEnter",["pointerout","pointerover"]);Dr("onPointerLeave",["pointerout","pointerover"]);Ea("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ea("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ea("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ea("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ea("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ea("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wb=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pl));function ox(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){mu(h)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(h){mu(h)}s.currentTarget=null,a=l}}}}function ae(e,t){var n=t[Vd];n===void 0&&(n=t[Vd]=new Set);var i=e+"__bubble";n.has(i)||(lx(t,e,2,!1),n.add(i))}function Dd(e,t,n){var i=0;t&&(i|=4),lx(n,e,i,t)}var zc="_reactListening"+Math.random().toString(36).slice(2);function mm(e){if(!e[zc]){e[zc]=!0,n_.forEach(function(n){n!=="selectionchange"&&(Wb.has(n)||Dd(n,!1,e),Dd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[zc]||(t[zc]=!0,Dd("selectionchange",!1,t))}}function lx(e,t,n,i){switch(xx(t)){case 2:var s=_E;break;case 8:s=yE;break;default:s=ym}n=s.bind(null,t,n,e),s=void 0,!Wd||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Ud(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=hr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}u_(function(){var c=a,h=Op(n),d=[];t:{var f=T_.get(e);if(f!==void 0){var p=Uu,x=e;switch(e){case"keypress":if(Xc(n)===0)break t;case"keydown":case"keyup":p=VS;break;case"focusin":x="focus",p=ud;break;case"focusout":x="blur",p=ud;break;case"beforeblur":case"afterblur":p=ud;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=U0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=RS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=XS;break;case M_:case S_:case b_:p=LS;break;case E_:p=qS;break;case"scroll":case"scrollend":p=wS;break;case"wheel":p=ZS;break;case"copy":case"cut":case"paste":p=IS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=N0;break;case"toggle":case"beforetoggle":p=JS}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),u=S?f!==null?f+"Capture":null:f;S=[];for(var g=c,_;g!==null;){var y=g;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||u===null||(y=ll(g,u),y!=null&&S.push(ml(g,y,_))),m)break;g=g.return}0<S.length&&(f=new p(f,x,null,n,h),d.push({event:f,listeners:S}))}}if((t&7)===0){t:{if(f=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",f&&n!==Xd&&(x=n.relatedTarget||n.fromElement)&&(hr(x)||x[Hr]))break t;if((p||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,p?(x=n.relatedTarget||n.toElement,p=c,x=x?hr(x):null,x!==null&&(m=Ml(x),S=x.tag,x!==m||S!==5&&S!==27&&S!==6)&&(x=null)):(p=null,x=c),p!==x)){if(S=U0,y="onMouseLeave",u="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(S=N0,y="onPointerLeave",u="onPointerEnter",g="pointer"),m=p==null?f:Wo(p),_=x==null?f:Wo(x),f=new S(y,g+"leave",p,n,h),f.target=m,f.relatedTarget=_,y=null,hr(h)===c&&(S=new S(u,g+"enter",x,n,h),S.target=_,S.relatedTarget=m,y=S),m=y,p&&x)e:{for(S=p,u=x,g=0,_=S;_;_=ar(_))g++;for(_=0,y=u;y;y=ar(y))_++;for(;0<g-_;)S=ar(S),g--;for(;0<_-g;)u=ar(u),_--;for(;g--;){if(S===u||u!==null&&S===u.alternate)break e;S=ar(S),u=ar(u)}S=null}else S=null;p!==null&&Av(d,f,p,S,!1),x!==null&&m!==null&&Av(d,m,x,S,!0)}}t:{if(f=c?Wo(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var M=B0;else if(P0(f))if(g_)M=rb;else{M=sb;var T=ib}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Ip(c.elementType)&&(M=B0):M=ab;if(M&&(M=M(e,c))){m_(d,M,n,h);break t}T&&T(e,f,c),e==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&kd(f,"number",f.value)}switch(T=c?Wo(c):window,e){case"focusin":(P0(T)||T.contentEditable==="true")&&(pr=T,qd=c,Ko=null);break;case"focusout":Ko=qd=pr=null;break;case"mousedown":Yd=!0;break;case"contextmenu":case"mouseup":case"dragend":Yd=!1,V0(d,n,h);break;case"selectionchange":if(lb)break;case"keydown":case"keyup":V0(d,n,h)}var R;if(zp)t:{switch(e){case"compositionstart":var U="onCompositionStart";break t;case"compositionend":U="onCompositionEnd";break t;case"compositionupdate":U="onCompositionUpdate";break t}U=void 0}else dr?d_(e,n)&&(U="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(U="onCompositionStart");U&&(f_&&n.locale!=="ko"&&(dr||U!=="onCompositionStart"?U==="onCompositionEnd"&&dr&&(R=h_()):(Ds=h,Pp="value"in Ds?Ds.value:Ds.textContent,dr=!0)),T=bu(c,U),0<T.length&&(U=new L0(U,e,null,n,h),d.push({event:U,listeners:T}),R?U.data=R:(R=p_(n),R!==null&&(U.data=R)))),(R=jS?$S(e,n):tb(e,n))&&(U=bu(c,"onBeforeInput"),0<U.length&&(T=new L0("onBeforeInput","beforeinput",null,n,h),d.push({event:T,listeners:U}),T.data=R)),Xb(d,e,c,n,h)}ox(d,t)})}function ml(e,t,n){return{instance:e,listener:t,currentTarget:n}}function bu(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=ll(e,n),s!=null&&i.unshift(ml(e,s,a)),s=ll(e,t),s!=null&&i.push(ml(e,s,a))),e.tag===3)return i;e=e.return}return[]}function ar(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Av(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=ll(n,a),c!=null&&r.unshift(ml(n,c,l))):s||(c=ll(n,a),c!=null&&r.push(ml(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var qb=/\r\n?/g,Yb=/\u0000|\uFFFD/g;function wv(e){return(typeof e=="string"?e:""+e).replace(qb,`
`).replace(Yb,"")}function cx(e,t){return t=wv(t),wv(e)===t}function ku(){}function Ee(e,t,n,i,s,a){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Ur(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Ur(e,""+i);break;case"className":wc(e,"class",i);break;case"tabIndex":wc(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":wc(e,n,i);break;case"style":c_(e,i,a);break;case"data":if(t!=="object"){wc(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Gc(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Ee(e,t,"name",s.name,s,null),Ee(e,t,"formEncType",s.formEncType,s,null),Ee(e,t,"formMethod",s.formMethod,s,null),Ee(e,t,"formTarget",s.formTarget,s,null)):(Ee(e,t,"encType",s.encType,s,null),Ee(e,t,"method",s.method,s,null),Ee(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Gc(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ku);break;case"onScroll":i!=null&&ae("scroll",e);break;case"onScrollEnd":i!=null&&ae("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Gc(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ae("beforetoggle",e),ae("toggle",e),Vc(e,"popover",i);break;case"xlinkActuate":ki(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ki(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ki(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ki(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ki(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ki(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ki(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ki(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ki(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Vc(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=TS.get(n)||n,Vc(e,n,i))}}function _p(e,t,n,i,s,a){switch(n){case"style":c_(e,i,a);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Ur(e,i):(typeof i=="number"||typeof i=="bigint")&&Ur(e,""+i);break;case"onScroll":i!=null&&ae("scroll",e);break;case"onScrollEnd":i!=null&&ae("scrollend",e);break;case"onClick":i!=null&&(e.onclick=ku);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!i_.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),t=n.slice(2,s?n.length-7:void 0),a=e[Un]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(t,a,s),typeof i=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,s);break t}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Vc(e,n,i)}}}function hn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ae("error",e),ae("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Ee(e,t,a,r,n,null)}}s&&Ee(e,t,"srcSet",n.srcSet,n,null),i&&Ee(e,t,"src",n.src,n,null);return;case"input":ae("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":s=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":a=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(et(137,t));break;default:Ee(e,t,i,h,n,null)}}r_(e,a,o,l,c,r,s,!1),su(e);return;case"select":ae("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Ee(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?Sr(e,!!i,t,!1):n!=null&&Sr(e,!!i,n,!0);return;case"textarea":ae("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:Ee(e,t,r,o,n,null)}l_(e,i,s,a),su(e);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:Ee(e,t,l,i,n,null)}return;case"dialog":ae("beforetoggle",e),ae("toggle",e),ae("cancel",e),ae("close",e);break;case"iframe":case"object":ae("load",e);break;case"video":case"audio":for(i=0;i<pl.length;i++)ae(pl[i],e);break;case"image":ae("error",e),ae("load",e);break;case"details":ae("toggle",e);break;case"embed":case"source":case"link":ae("error",e),ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Ee(e,t,c,i,n,null)}return;default:if(Ip(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&_p(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ee(e,t,o,i,n,null))}function Zb(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||Ee(e,t,p,null,i,d)}}for(var f in i){var p=i[f];if(d=n[f],i.hasOwnProperty(f)&&(p!=null||d!=null))switch(f){case"type":a=p;break;case"name":s=p;break;case"checked":c=p;break;case"defaultChecked":h=p;break;case"value":r=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(et(137,t));break;default:p!==d&&Ee(e,t,f,p,i,d)}}Gd(e,r,o,l,c,h,a,s);return;case"select":p=r=o=f=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(a)||Ee(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":f=a;break;case"defaultValue":o=a;break;case"multiple":r=a;default:a!==l&&Ee(e,t,s,a,i,l)}t=o,n=r,i=p,f!=null?Sr(e,!!n,f,!1):!!i!=!!n&&(t!=null?Sr(e,!!n,t,!0):Sr(e,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":f=s;break;case"defaultValue":p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&Ee(e,t,r,s,i,a)}o_(e,f,p);return;case"option":for(var x in n)if(f=n[x],n.hasOwnProperty(x)&&f!=null&&!i.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:Ee(e,t,x,null,i,f)}for(l in i)if(f=i[l],p=n[l],i.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null))switch(l){case"selected":e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:Ee(e,t,l,f,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)f=n[S],n.hasOwnProperty(S)&&f!=null&&!i.hasOwnProperty(S)&&Ee(e,t,S,null,i,f);for(c in i)if(f=i[c],p=n[c],i.hasOwnProperty(c)&&f!==p&&(f!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,t));break;default:Ee(e,t,c,f,i,p)}return;default:if(Ip(t)){for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!==void 0&&!i.hasOwnProperty(m)&&_p(e,t,m,void 0,i,f);for(h in i)f=i[h],p=n[h],!i.hasOwnProperty(h)||f===p||f===void 0&&p===void 0||_p(e,t,h,f,i,p);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&Ee(e,t,u,null,i,f);for(d in i)f=i[d],p=n[d],!i.hasOwnProperty(d)||f===p||f==null&&p==null||Ee(e,t,d,f,i,p)}var yp=null,xp=null;function Eu(e){return e.nodeType===9?e:e.ownerDocument}function Cv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ux(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Mp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ld=null;function Kb(){var e=window.event;return e&&e.type==="popstate"?e===Ld?!1:(Ld=e,!0):(Ld=null,!1)}var hx=typeof setTimeout=="function"?setTimeout:void 0,Jb=typeof clearTimeout=="function"?clearTimeout:void 0,Rv=typeof Promise=="function"?Promise:void 0,Qb=typeof queueMicrotask=="function"?queueMicrotask:typeof Rv<"u"?function(e){return Rv.resolve(null).then(e).catch(jb)}:hx;function jb(e){setTimeout(function(){throw e})}function Ws(e){return e==="head"}function Dv(e,t){var n=t,i=0,s=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(0<i&&8>i){n=i;var r=e.ownerDocument;if(n&1&&rl(r.documentElement),n&2&&rl(r.body),n&4)for(n=r.head,rl(n),r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Tl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}if(s===0){e.removeChild(a),xl(t);return}s--}else n==="$"||n==="$?"||n==="$!"?s++:i=n.charCodeAt(0)-48;else i=0;n=a}while(n);xl(t)}function Sp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Sp(n),Np(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function $b(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Tl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=gi(e.nextSibling),e===null)break}return null}function tE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=gi(e.nextSibling),e===null))return null;return e}function bp(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function eE(e,t){var n=e.ownerDocument;if(e.data!=="$?"||n.readyState==="complete")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function gi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var Ep=null;function Uv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}function fx(e,t,n){switch(t=Eu(n),e){case"html":if(e=t.documentElement,!e)throw Error(et(452));return e;case"head":if(e=t.head,!e)throw Error(et(453));return e;case"body":if(e=t.body,!e)throw Error(et(454));return e;default:throw Error(et(451))}}function rl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Np(e)}var ri=new Map,Lv=new Set;function Tu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ss=_e.d;_e.d={f:nE,r:iE,D:sE,C:aE,L:rE,m:oE,X:cE,S:lE,M:uE};function nE(){var e=ss.f(),t=Hu();return e||t}function iE(e){var t=Vr(e);t!==null&&t.tag===5&&t.type==="form"?ay(t):ss.r(e)}var Xr=typeof document>"u"?null:document;function dx(e,t,n){var i=Xr;if(i&&typeof t=="string"&&t){var s=ni(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Lv.has(s)||(Lv.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function sE(e){ss.D(e),dx("dns-prefetch",e,null)}function aE(e,t){ss.C(e,t),dx("preconnect",e,t)}function rE(e,t,n){ss.L(e,t,n);var i=Xr;if(i&&e&&t){var s='link[rel="preload"][as="'+ni(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ni(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ni(n.imageSizes)+'"]')):s+='[href="'+ni(e)+'"]';var a=s;switch(t){case"style":a=Fr(e);break;case"script":a=Wr(e)}ri.has(a)||(e=Le({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ri.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Ol(a))||t==="script"&&i.querySelector(Pl(a))||(t=i.createElement("link"),hn(t,"link",e),sn(t),i.head.appendChild(t)))}}function oE(e,t){ss.m(e,t);var n=Xr;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ni(i)+'"][href="'+ni(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Wr(e)}if(!ri.has(a)&&(e=Le({rel:"modulepreload",href:e},t),ri.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Pl(a)))return}i=n.createElement("link"),hn(i,"link",e),sn(i),n.head.appendChild(i)}}}function lE(e,t,n){ss.S(e,t,n);var i=Xr;if(i&&e){var s=Mr(i).hoistableStyles,a=Fr(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Ol(a)))o.loading=5;else{e=Le({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ri.get(a))&&gm(e,n);var l=r=i.createElement("link");sn(l),hn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Qc(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function cE(e,t){ss.X(e,t);var n=Xr;if(n&&e){var i=Mr(n).hoistableScripts,s=Wr(e),a=i.get(s);a||(a=n.querySelector(Pl(s)),a||(e=Le({src:e,async:!0},t),(t=ri.get(s))&&vm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function uE(e,t){ss.M(e,t);var n=Xr;if(n&&e){var i=Mr(n).hoistableScripts,s=Wr(e),a=i.get(s);a||(a=n.querySelector(Pl(s)),a||(e=Le({src:e,async:!0,type:"module"},t),(t=ri.get(s))&&vm(e,t),a=n.createElement("script"),sn(a),hn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Nv(e,t,n,i){var s=(s=Ns.current)?Tu(s):null;if(!s)throw Error(et(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=Fr(n.href),n=Mr(s).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Fr(n.href);var a=Mr(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Ol(e)))&&!a._p&&(r.instance=a,r.state.loading=5),ri.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ri.set(e,n),a||hE(s,e,n,r.state))),t&&i===null)throw Error(et(528,""));return r}if(t&&i!==null)throw Error(et(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Wr(n),n=Mr(s).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,e))}}function Fr(e){return'href="'+ni(e)+'"'}function Ol(e){return'link[rel="stylesheet"]['+e+"]"}function px(e){return Le({},e,{"data-precedence":e.precedence,precedence:null})}function hE(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),hn(t,"link",n),sn(t),e.head.appendChild(t))}function Wr(e){return'[src="'+ni(e)+'"]'}function Pl(e){return"script[async]"+e}function Iv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ni(n.href)+'"]');if(i)return t.instance=i,sn(i),i;var s=Le({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),sn(i),hn(i,"style",s),Qc(i,n.precedence,e),t.instance=i;case"stylesheet":s=Fr(n.href);var a=e.querySelector(Ol(s));if(a)return t.state.loading|=4,t.instance=a,sn(a),a;i=px(n),(s=ri.get(s))&&gm(i,s),a=(e.ownerDocument||e).createElement("link"),sn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",i),t.state.loading|=4,Qc(a,n.precedence,e),t.instance=a;case"script":return a=Wr(n.src),(s=e.querySelector(Pl(a)))?(t.instance=s,sn(s),s):(i=n,(s=ri.get(a))&&(i=Le({},n),vm(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),sn(s),hn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(et(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Qc(i,n.precedence,e));return t.instance}function Qc(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function gm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function vm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var jc=null;function Ov(e,t,n){if(jc===null){var i=new Map,s=jc=new Map;s.set(n,i)}else s=jc,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Tl]||a[dn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Pv(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function fE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function mx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var gl=null;function dE(){}function pE(e,t,n){if(gl===null)throw Error(et(475));var i=gl;if(t.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var s=Fr(n.href),a=e.querySelector(Ol(s));if(a){e=a._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(i.count++,i=Au.bind(i),e.then(i,i)),t.state.loading|=4,t.instance=a,sn(a);return}a=e.ownerDocument||e,n=px(n),(s=ri.get(s))&&gm(n,s),a=a.createElement("link"),sn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(a,"link",n),t.instance=a}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(i.count++,t=Au.bind(i),e.addEventListener("load",t),e.addEventListener("error",t))}}function mE(){if(gl===null)throw Error(et(475));var e=gl;return e.stylesheets&&e.count===0&&Tp(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&Tp(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function Au(){if(this.count--,this.count===0){if(this.stylesheets)Tp(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var wu=null;function Tp(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wu=new Map,t.forEach(gE,e),wu=null,Au.call(e))}function gE(e,t){if(!(t.state.loading&4)){var n=wu.get(e);if(n)var i=n.get(null);else{n=new Map,wu.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=Au.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var vl={$$typeof:Yi,Provider:null,Consumer:null,_currentValue:da,_currentValue2:da,_threadCount:0};function vE(e,t,n,i,s,a,r,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=id(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=id(0),this.hiddenUpdates=id(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function gx(e,t,n,i,s,a,r,o,l,c,h,d){return e=new vE(e,t,n,r,o,l,c,d),t=1,a===!0&&(t|=24),a=Hn(3,null,null,t),e.current=a,a.stateNode=e,t=Wp(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},Yp(a),e}function vx(e){return e?(e=vr,e):vr}function _x(e,t,n,i,s,a){s=vx(s),i.context===null?i.context=s:i.pendingContext=s,i=Is(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Os(e,i,t),n!==null&&(Xn(n,e,t),jo(n,e,t))}function Bv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function _m(e,t){Bv(e,t),(e=e.alternate)&&Bv(e,t)}function yx(e){if(e.tag===13){var t=Gr(e,67108864);t!==null&&Xn(t,e,67108864),_m(e,67108864)}}var Cu=!0;function _E(e,t,n,i){var s=qt.T;qt.T=null;var a=_e.p;try{_e.p=2,ym(e,t,n,i)}finally{_e.p=a,qt.T=s}}function yE(e,t,n,i){var s=qt.T;qt.T=null;var a=_e.p;try{_e.p=8,ym(e,t,n,i)}finally{_e.p=a,qt.T=s}}function ym(e,t,n,i){if(Cu){var s=Ap(i);if(s===null)Ud(e,t,i,Ru,n),zv(e,i);else if(ME(s,e,t,n,i))i.stopPropagation();else if(zv(e,i),t&4&&-1<xE.indexOf(e)){for(;s!==null;){var a=Vr(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ua(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Gn(r);o.entanglements[1]|=l,r&=~l}Oi(a),(Se&6)===0&&(yu=Li()+500,Il(0,!1))}}break;case 13:o=Gr(a,2),o!==null&&Xn(o,a,2),Hu(),_m(a,2)}if(a=Ap(i),a===null&&Ud(e,t,i,Ru,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Ud(e,t,i,null,n)}}function Ap(e){return e=Op(e),xm(e)}var Ru=null;function xm(e){if(Ru=null,e=hr(e),e!==null){var t=Ml(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Xv(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ru=e,null}function xx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(oS()){case Zv:return 2;case Kv:return 8;case iu:case lS:return 32;case Jv:return 268435456;default:return 32}default:return 32}}var wp=!1,zs=null,Fs=null,Hs=null,_l=new Map,yl=new Map,Cs=[],xE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zv(e,t){switch(e){case"focusin":case"focusout":zs=null;break;case"dragenter":case"dragleave":Fs=null;break;case"mouseover":case"mouseout":Hs=null;break;case"pointerover":case"pointerout":_l.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":yl.delete(t.pointerId)}}function Vo(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Vr(t),t!==null&&yx(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function ME(e,t,n,i,s){switch(t){case"focusin":return zs=Vo(zs,e,t,n,i,s),!0;case"dragenter":return Fs=Vo(Fs,e,t,n,i,s),!0;case"mouseover":return Hs=Vo(Hs,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return _l.set(a,Vo(_l.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,yl.set(a,Vo(yl.get(a)||null,e,t,n,i,s)),!0}return!1}function Mx(e){var t=hr(e.target);if(t!==null){var n=Ml(t);if(n!==null){if(t=n.tag,t===13){if(t=Xv(n),t!==null){e.blockedOn=t,gS(e.priority,function(){if(n.tag===13){var i=kn();i=Up(i);var s=Gr(n,i);s!==null&&Xn(s,n,i),_m(n,i)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $c(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ap(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Xd=i,n.target.dispatchEvent(i),Xd=null}else return t=Vr(n),t!==null&&yx(t),e.blockedOn=n,!1;t.shift()}return!0}function Fv(e,t,n){$c(e)&&n.delete(t)}function SE(){wp=!1,zs!==null&&$c(zs)&&(zs=null),Fs!==null&&$c(Fs)&&(Fs=null),Hs!==null&&$c(Hs)&&(Hs=null),_l.forEach(Fv),yl.forEach(Fv)}function Fc(e,t){e.blockedOn===t&&(e.blockedOn=null,wp||(wp=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,SE)))}var Hc=null;function Hv(e){Hc!==e&&(Hc=e,$e.unstable_scheduleCallback($e.unstable_NormalPriority,function(){Hc===e&&(Hc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(xm(i||n)===null)continue;break}var a=Vr(n);a!==null&&(e.splice(t,3),t-=3,rp(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function xl(e){function t(l){return Fc(l,e)}zs!==null&&Fc(zs,e),Fs!==null&&Fc(Fs,e),Hs!==null&&Fc(Hs,e),_l.forEach(t),yl.forEach(t);for(var n=0;n<Cs.length;n++){var i=Cs[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Cs.length&&(n=Cs[0],n.blockedOn===null);)Mx(n),n.blockedOn===null&&Cs.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[Un]||null;if(typeof a=="function")r||Hv(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[Un]||null)o=r.formAction;else if(xm(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Hv(n)}}}function Mm(e){this._internalRoot=e}Xu.prototype.render=Mm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(et(409));var n=t.current,i=kn();_x(n,i,e,t,null,null)};Xu.prototype.unmount=Mm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_x(e.current,2,null,e,null,null),Hu(),t[Hr]=null}};function Xu(e){this._internalRoot=e}Xu.prototype.unstable_scheduleHydration=function(e){if(e){var t=e_();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Cs.length&&t!==0&&t<Cs[n].priority;n++);Cs.splice(n,0,e),n===0&&Mx(e)}};var Vv=Gv.version;if(Vv!=="19.1.1")throw Error(et(527,Vv,"19.1.1"));_e.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(et(188)):(e=Object.keys(e).join(","),Error(et(268,e)));return e=tS(t),e=e!==null?Wv(e):null,e=e===null?null:e.stateNode,e};var bE={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:qt,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Go=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Go.isDisabled&&Go.supportsFiber))try{Sl=Go.inject(bE),Vn=Go}catch{}var Go;Wu.createRoot=function(e,t){if(!kv(e))throw Error(et(299));var n=!1,i="",s=gy,a=vy,r=_y,o=null;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=gx(e,1,!1,null,null,n,i,s,a,r,o,null),e[Hr]=t.current,mm(e),new Mm(t)};Wu.hydrateRoot=function(e,t,n){if(!kv(e))throw Error(et(299));var i=!1,s="",a=gy,r=vy,o=_y,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),t=gx(e,1,!0,t,n??null,i,s,a,r,o,l,c),t.context=vx(null),n=t.current,i=kn(),i=Up(i),s=Is(i),s.callback=null,Os(n,s,i),n=i,t.current.lanes=n,El(t,n),Oi(t),e[Hr]=t.current,mm(e),new Xu(t)};Wu.version="19.1.1"});var Tx=_s((oR,Ex)=>{"use strict";function bx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bx)}catch(e){console.error(e)}}bx(),Ex.exports=Sx()});var st=Xg(yc()),wM=Xg(Tx());var qx=0,jm=1,Yx=2;var $m=1,Zx=2,hi=3,hs=0,wn=1,Nn=2,ps=0,Ia=1,tg=2,eg=3,ng=4,Kx=5,ta=100,Jx=101,Qx=102,jx=103,$x=104,t1=200,e1=201,n1=202,i1=203,hh=204,fh=205,s1=206,a1=207,r1=208,o1=209,l1=210,c1=211,u1=212,h1=213,f1=214,Ih=0,Oh=1,Ph=2,Oa=3,Bh=4,zh=5,Fh=6,Hh=7,Vh=0,d1=1,p1=2,ms=0,m1=1,g1=2,v1=3,_1=4,y1=5,x1=6,M1=7;var ig=300,Ha=301,Va=302,Gh=303,kh=304,lc=306,dh=1e3,$s=1001,ph=1002,ci=1003,S1=1004;var cc=1005;var Si=1006,Xh=1007;var aa=1008;var Ei=1009,sg=1010,ag=1011,mo=1012,Wh=1013,ra=1014,zi=1015,go=1016,qh=1017,Yh=1018,vo=1020,rg=35902,og=35899,lg=1021,cg=1022,fi=1023,ro=1026,_o=1027,ug=1028,Zh=1029,hg=1030,Kh=1031;var Jh=1033,uc=33776,hc=33777,fc=33778,dc=33779,Qh=35840,jh=35841,$h=35842,tf=35843,ef=36196,nf=37492,sf=37496,af=37808,rf=37809,of=37810,lf=37811,cf=37812,uf=37813,hf=37814,ff=37815,df=37816,pf=37817,mf=37818,gf=37819,vf=37820,_f=37821,yf=36492,xf=36494,Mf=36495,Sf=36283,bf=36284,Ef=36285,Tf=36286;var kl=2300,mh=2301,uh=2302,Xm=2400,Wm=2401,qm=2402;var b1=3200,E1=3201;var fg=0,T1=1,gs="",Tn="srgb",Pa="srgb-linear",Xl="linear",be="srgb";var La=7680;var Ym=519,A1=512,w1=513,C1=514,dg=515,R1=516,D1=517,U1=518,L1=519,Zm=35044,pg=35048;var mg="300 es",Mi=2e3,Wl=2001;var fs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ax=1234567,Vl=Math.PI/180,oo=180/Math.PI;function yo(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function ce(e,t,n){return Math.max(t,Math.min(n,e))}function gg(e,t){return(e%t+t)%t}function EE(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function TE(e,t,n){return e!==t?(n-e)/(t-e):0}function Gl(e,t,n){return(1-n)*e+n*t}function AE(e,t,n,i){return Gl(e,t,1-Math.exp(-n*i))}function wE(e,t=1){return t-Math.abs(gg(e,t*2)-t)}function CE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function RE(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function DE(e,t){return e+Math.floor(Math.random()*(t-e+1))}function UE(e,t){return e+Math.random()*(t-e)}function LE(e){return e*(.5-Math.random())}function NE(e){e!==void 0&&(Ax=e);let t=Ax+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function IE(e){return e*Vl}function OE(e){return e*oo}function PE(e){return(e&e-1)===0&&e!==0}function BE(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function zE(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function FE(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),h=r((t+i)/2),d=a((t-i)/2),f=r((t-i)/2),p=a((i-t)/2),x=r((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*f,o*c);break;case"YZY":e.set(l*f,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*f,o*h,o*c);break;case"XZX":e.set(o*h,l*x,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*x,o*c);break;case"ZYZ":e.set(l*x,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function so(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function En(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var vg={DEG2RAD:Vl,RAD2DEG:oo,generateUUID:yo,clamp:ce,euclideanModulo:gg,mapLinear:EE,inverseLerp:TE,lerp:Gl,damp:AE,pingpong:wE,smoothstep:CE,smootherstep:RE,randInt:DE,randFloat:UE,randFloatSpread:LE,seededRandom:NE,degToRad:IE,radToDeg:OE,isPowerOfTwo:PE,ceilPowerOfTwo:BE,floorPowerOfTwo:zE,setQuaternionFromProperEuler:FE,normalize:En,denormalize:so},de=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ds=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=a[r+0],p=a[r+1],x=a[r+2],S=a[r+3];if(o===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d;return}if(o===1){t[n+0]=f,t[n+1]=p,t[n+2]=x,t[n+3]=S;return}if(d!==S||l!==f||c!==p||h!==x){let m=1-o,u=l*f+c*p+h*x+d*S,g=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let M=Math.sqrt(_),T=Math.atan2(M,u*g);m=Math.sin(m*T)/M,o=Math.sin(o*T)/M}let y=o*g;if(l=l*m+f*y,c=c*m+p*y,h=h*m+x*y,d=d*m+S*y,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=a[r],f=a[r+1],p=a[r+2],x=a[r+3];return t[n]=o*x+h*d+l*p-c*f,t[n+1]=l*x+h*f+c*d-o*p,t[n+2]=c*x+h*p+o*f-l*d,t[n+3]=h*x-o*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(a/2),f=l(i/2),p=l(s/2),x=l(a/2);switch(r){case"XYZ":this._x=f*h*d+c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d-f*p*x;break;case"YXZ":this._x=f*h*d+c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d+f*p*x;break;case"ZXY":this._x=f*h*d-c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d-f*p*x;break;case"ZYX":this._x=f*h*d-c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d+f*p*x;break;case"YZX":this._x=f*h*d+c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d-f*p*x;break;case"XZY":this._x=f*h*d-c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*r+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*a+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-n)*h)/c,f=Math.sin(n*h)/c;return this._w=r*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(wx.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(wx.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),h=2*(o*n-a*s),d=2*(a*i-r*n);return this.x=n+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=s+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sm.copy(this).projectOnVector(t),this.sub(Sm)}reflect(t){return this.sub(Sm.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sm=new q,wx=new ds,Jt=class e{constructor(t,n,i,s,a,r,o,l,c){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=n,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],p=i[5],x=i[8],S=s[0],m=s[3],u=s[6],g=s[1],_=s[4],y=s[7],M=s[2],T=s[5],R=s[8];return a[0]=r*S+o*g+l*M,a[3]=r*m+o*_+l*T,a[6]=r*u+o*y+l*R,a[1]=c*S+h*g+d*M,a[4]=c*m+h*_+d*T,a[7]=c*u+h*y+d*R,a[2]=f*S+p*g+x*M,a[5]=f*m+p*_+x*T,a[8]=f*u+p*y+x*R,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,f=o*l-h*a,p=c*a-r*l,x=n*d+i*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=d*S,t[1]=(s*c-h*i)*S,t[2]=(o*i-s*r)*S,t[3]=f*S,t[4]=(h*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=p*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(bm.makeScale(t,n)),this}rotate(t){return this.premultiply(bm.makeRotation(-t)),this}translate(t,n){return this.premultiply(bm.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bm=new Jt;function _g(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ql(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function N1(){let e=ql("canvas");return e.style.display="block",e}var Cx={};function lo(e){e in Cx||(Cx[e]=!0,console.warn(e))}function I1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var Rx=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dx=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function HE(){let e={enabled:!0,workingColorSpace:Pa,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===be&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Xl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,a)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Pa]:{primaries:t,whitePoint:i,transfer:Xl,toXYZ:Rx,fromXYZ:Dx,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Rx,fromXYZ:Dx,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),e}var pe=HE();function us(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ao(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var qr,gh=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qr===void 0&&(qr=ql("canvas")),qr.width=t.width,qr.height=t.height;let s=qr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ql("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=us(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(us(n[i]/255)*255):n[i]=us(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},VE=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:VE++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Em(s[r].image)):a.push(Em(s[r]))}else a=Em(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Em(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?gh.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var GE=0,Tm=new q,Zn=class e extends fs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=$s,s=$s,a=Si,r=aa,o=fi,l=Ei,c=e.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GE++}),this.uuid=yo(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tm).x}get height(){return this.source.getSize(Tm).y}get depth(){return this.source.getSize(Tm).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ig)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case $s:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case $s:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=ig;Zn.DEFAULT_ANISOTROPY=1;var Ve=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],x=l[9],S=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-S)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+S)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(p+1)/2,M=(u+1)/2,T=(h+f)/4,R=(d+S)/4,U=(x+m)/4;return _>y&&_>M?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=T/i,a=R/i):y>M?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=T/s,a=U/s):M<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(M),i=R/a,s=U/a),this.set(i,s,a,n),this}let g=Math.sqrt((m-x)*(m-x)+(d-S)*(d-S)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(d-S)/g,this.z=(f-h)/g,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this.w=ce(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this.w=ce(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends fs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n);let s={width:t,height:n,depth:i.depth},a=new Zn(s);this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new co(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends vh{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Yl=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _h=class extends Zn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ci,this.minFilter=ci,this.wrapR=$s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(_i.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=_i.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,_i):_i.fromBufferAttribute(a,r),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qu.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qu.copy(i.boundingBox)),qu.applyMatrix4(t.matrixWorld),this.union(qu)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bl),Yu.subVectors(this.max,Bl),Yr.subVectors(t.a,Bl),Zr.subVectors(t.b,Bl),Kr.subVectors(t.c,Bl),qs.subVectors(Zr,Yr),Ys.subVectors(Kr,Zr),Ca.subVectors(Yr,Kr);let n=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Ca.z,Ca.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Ca.z,0,-Ca.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Ca.y,Ca.x,0];return!Am(n,Yr,Zr,Kr,Yu)||(n=[1,0,0,0,1,0,0,0,1],!Am(n,Yr,Zr,Kr,Yu))?!1:(Zu.crossVectors(qs,Ys),n=[Zu.x,Zu.y,Zu.z],Am(n,Yr,Zr,Kr,Yu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new q,new q,new q,new q,new q,new q,new q,new q],_i=new q,qu=new ea,Yr=new q,Zr=new q,Kr=new q,qs=new q,Ys=new q,Ca=new q,Bl=new q,Yu=new q,Zu=new q,Ra=new q;function Am(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ra.fromArray(e,a);let o=s.x*Math.abs(Ra.x)+s.y*Math.abs(Ra.y)+s.z*Math.abs(Ra.z),l=t.dot(Ra),c=n.dot(Ra),h=i.dot(Ra);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kE=new ea,zl=new q,wm=new q,uo=class{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):kE.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zl.subVectors(t,this.center);let n=zl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(zl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wm.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zl.copy(t.center).add(wm)),this.expandByPoint(zl.copy(t.center).sub(wm))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rs=new q,Cm=new q,Ku=new q,Zs=new q,Rm=new q,Ju=new q,Dm=new q,yh=class{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=rs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,n),rs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Cm.copy(t).add(n).multiplyScalar(.5),Ku.copy(n).sub(t).normalize(),Zs.copy(this.origin).sub(Cm);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Ku),o=Zs.dot(this.direction),l=-Zs.dot(Ku),c=Zs.lengthSq(),h=Math.abs(1-r*r),d,f,p,x;if(h>0)if(d=r*l-o,f=r*o-l,x=a*h,d>=0)if(f>=-x)if(f<=x){let S=1/h;d*=S,f*=S,p=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-a,-l),a),p=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),p=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cm).addScaledVector(Ku,f),p}intersectSphere(t,n){rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(a=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(a=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,n,i,s,a){Rm.subVectors(n,t),Ju.subVectors(i,t),Dm.crossVectors(Rm,Ju);let r=this.direction.dot(Dm),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Zs.subVectors(this.origin,t);let l=o*this.direction.dot(Ju.crossVectors(Zs,Ju));if(l<0)return null;let c=o*this.direction.dot(Rm.cross(Zs));if(c<0||l+c>r)return null;let h=-o*Zs.dot(Dm);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class e{constructor(t,n,i,s,a,r,o,l,c,h,d,f,p,x,S,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,h,d,f,p,x,S,m)}set(t,n,i,s,a,r,o,l,c,h,d,f,p,x,S,m){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=x,u[11]=S,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),a=1/Jr.setFromMatrixColumn(t,1).length(),r=1/Jr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=r*h,p=r*d,x=o*h,S=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+x*c,n[5]=f-S*c,n[9]=-o*l,n[2]=S-f*c,n[6]=x+p*c,n[10]=r*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,x=c*h,S=c*d;n[0]=f+S*o,n[4]=x*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-x,n[6]=S+f*o,n[10]=r*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,x=c*h,S=c*d;n[0]=f-S*o,n[4]=-r*d,n[8]=x+p*o,n[1]=p+x*o,n[5]=r*h,n[9]=S-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let f=r*h,p=r*d,x=o*h,S=o*d;n[0]=l*h,n[4]=x*c-p,n[8]=f*c+S,n[1]=l*d,n[5]=S*c+f,n[9]=p*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let f=r*l,p=r*c,x=o*l,S=o*c;n[0]=l*h,n[4]=S-f*d,n[8]=x*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*d+x,n[10]=f-S*d}else if(t.order==="XZY"){let f=r*l,p=r*c,x=o*l,S=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=f*d+S,n[5]=r*h,n[9]=p*d-x,n[2]=x*d-p,n[6]=o*h,n[10]=S*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(XE,t,WE)}lookAt(t,n,i){let s=this.elements;return qn.subVectors(t,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ks.crossVectors(i,qn),Ks.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ks.crossVectors(i,qn)),Ks.normalize(),Qu.crossVectors(qn,Ks),s[0]=Ks.x,s[4]=Qu.x,s[8]=qn.x,s[1]=Ks.y,s[5]=Qu.y,s[9]=qn.y,s[2]=Ks.z,s[6]=Qu.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],p=i[13],x=i[2],S=i[6],m=i[10],u=i[14],g=i[3],_=i[7],y=i[11],M=i[15],T=s[0],R=s[4],U=s[8],A=s[12],b=s[1],L=s[5],O=s[9],H=s[13],V=s[2],K=s[6],J=s[10],nt=s[14],X=s[3],mt=s[7],yt=s[11],dt=s[15];return a[0]=r*T+o*b+l*V+c*X,a[4]=r*R+o*L+l*K+c*mt,a[8]=r*U+o*O+l*J+c*yt,a[12]=r*A+o*H+l*nt+c*dt,a[1]=h*T+d*b+f*V+p*X,a[5]=h*R+d*L+f*K+p*mt,a[9]=h*U+d*O+f*J+p*yt,a[13]=h*A+d*H+f*nt+p*dt,a[2]=x*T+S*b+m*V+u*X,a[6]=x*R+S*L+m*K+u*mt,a[10]=x*U+S*O+m*J+u*yt,a[14]=x*A+S*H+m*nt+u*dt,a[3]=g*T+_*b+y*V+M*X,a[7]=g*R+_*L+y*K+M*mt,a[11]=g*U+_*O+y*J+M*yt,a[15]=g*A+_*H+y*nt+M*dt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],x=t[3],S=t[7],m=t[11],u=t[15];return x*(+a*l*d-s*c*d-a*o*f+i*c*f+s*o*p-i*l*p)+S*(+n*l*p-n*c*f+a*r*f-s*r*p+s*c*h-a*l*h)+m*(+n*c*d-n*o*p-a*r*d+i*r*p+a*o*h-i*c*h)+u*(-s*o*h-n*l*d+n*o*f+s*r*d-i*r*f+i*l*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],x=t[12],S=t[13],m=t[14],u=t[15],g=d*m*c-S*f*c+S*l*p-o*m*p-d*l*u+o*f*u,_=x*f*c-h*m*c-x*l*p+r*m*p+h*l*u-r*f*u,y=h*S*c-x*d*c+x*o*p-r*S*p-h*o*u+r*d*u,M=x*d*l-h*S*l-x*o*f+r*S*f+h*o*m-r*d*m,T=n*g+i*_+s*y+a*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=g*R,t[1]=(S*f*a-d*m*a-S*s*p+i*m*p+d*s*u-i*f*u)*R,t[2]=(o*m*a-S*l*a+S*s*c-i*m*c-o*s*u+i*l*u)*R,t[3]=(d*l*a-o*f*a-d*s*c+i*f*c+o*s*p-i*l*p)*R,t[4]=_*R,t[5]=(h*m*a-x*f*a+x*s*p-n*m*p-h*s*u+n*f*u)*R,t[6]=(x*l*a-r*m*a-x*s*c+n*m*c+r*s*u-n*l*u)*R,t[7]=(r*f*a-h*l*a+h*s*c-n*f*c-r*s*p+n*l*p)*R,t[8]=y*R,t[9]=(x*d*a-h*S*a-x*i*p+n*S*p+h*i*u-n*d*u)*R,t[10]=(r*S*a-x*o*a+x*i*c-n*S*c-r*i*u+n*o*u)*R,t[11]=(h*o*a-r*d*a-h*i*c+n*d*c+r*i*p-n*o*p)*R,t[12]=M*R,t[13]=(h*S*s-x*d*s+x*i*f-n*S*f-h*i*m+n*d*m)*R,t[14]=(x*o*s-r*S*s-x*i*l+n*S*l+r*i*m-n*o*m)*R,t[15]=(r*d*s-h*o*s+h*i*l-n*d*l-r*i*f+n*o*f)*R,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,h=r+r,d=o+o,f=a*c,p=a*h,x=a*d,S=r*h,m=r*d,u=o*d,g=l*c,_=l*h,y=l*d,M=i.x,T=i.y,R=i.z;return s[0]=(1-(S+u))*M,s[1]=(p+y)*M,s[2]=(x-_)*M,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(f+u))*T,s[6]=(m+g)*T,s[7]=0,s[8]=(x+_)*R,s[9]=(m-g)*R,s[10]=(1-(f+S))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,a=Jr.set(s[0],s[1],s[2]).length(),r=Jr.set(s[4],s[5],s[6]).length(),o=Jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],yi.copy(this);let c=1/a,h=1/r,d=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=d,yi.elements[9]*=d,yi.elements[10]*=d,n.setFromRotationMatrix(yi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,n,i,s,a,r,o=Mi,l=!1){let c=this.elements,h=2*a/(n-t),d=2*a/(i-s),f=(n+t)/(n-t),p=(i+s)/(i-s),x,S;if(l)x=a/(r-a),S=r*a/(r-a);else if(o===Mi)x=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Wl)x=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Mi,l=!1){let c=this.elements,h=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),p=-(i+s)/(i-s),x,S;if(l)x=1/(r-a),S=r/(r-a);else if(o===Mi)x=-2/(r-a),S=-(r+a)/(r-a);else if(o===Wl)x=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Jr=new q,yi=new qe,XE=new q(0,0,0),WE=new q(1,1,1),Ks=new q,Qu=new q,qn=new q,Ux=new qe,Lx=new ds,bi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Ux.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ux,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Lx.setFromEuler(this),this.setFromQuaternion(Lx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Zl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qE=0,Nx=new q,Qr=new ds,os=new qe,ju=new q,Fl=new q,YE=new q,ZE=new ds,Ix=new q(1,0,0),Ox=new q(0,1,0),Px=new q(0,0,1),Bx={type:"added"},KE={type:"removed"},jr={type:"childadded",child:null},Um={type:"childremoved",child:null},An=class e extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qE++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new bi,i=new ds,s=new q(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Jt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Qr.setFromAxisAngle(t,n),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,n){return Qr.setFromAxisAngle(t,n),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(Ix,t)}rotateY(t){return this.rotateOnAxis(Ox,t)}rotateZ(t){return this.rotateOnAxis(Px,t)}translateOnAxis(t,n){return Nx.copy(t).applyQuaternion(this.quaternion),this.position.add(Nx.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ix,t)}translateY(t){return this.translateOnAxis(Ox,t)}translateZ(t){return this.translateOnAxis(Px,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?ju.copy(t):ju.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Fl,ju,this.up):os.lookAt(ju,Fl,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(os),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bx),jr.child=t,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(KE),Um.child=t,this.dispatchEvent(Um),Um.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bx),jr.child=t,this.dispatchEvent(jr),jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,t,YE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,ZE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function r(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new q(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new q,ls=new q,Lm=new q,cs=new q,$r=new q,to=new q,zx=new q,Nm=new q,Im=new q,Om=new q,Pm=new Ve,Bm=new Ve,zm=new Ve,js=class e{constructor(t=new q,n=new q,i=new q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),xi.subVectors(t,n),s.cross(xi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){xi.subVectors(s,n),ls.subVectors(i,n),Lm.subVectors(t,n);let r=xi.dot(xi),o=xi.dot(ls),l=xi.dot(Lm),c=ls.dot(ls),h=ls.dot(Lm),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,p=(c*l-o*h)*f,x=(r*h-o*l)*f;return a.set(1-p-x,x,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,cs.x),l.addScaledVector(r,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Pm.setScalar(0),Bm.setScalar(0),zm.setScalar(0),Pm.fromBufferAttribute(t,n),Bm.fromBufferAttribute(t,i),zm.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Pm,a.x),r.addScaledVector(Bm,a.y),r.addScaledVector(zm,a.z),r}static isFrontFacing(t,n,i,s){return xi.subVectors(i,n),ls.subVectors(t,n),xi.cross(ls).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),xi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;$r.subVectors(s,i),to.subVectors(a,i),Nm.subVectors(t,i);let l=$r.dot(Nm),c=to.dot(Nm);if(l<=0&&c<=0)return n.copy(i);Im.subVectors(t,s);let h=$r.dot(Im),d=to.dot(Im);if(h>=0&&d<=h)return n.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector($r,r);Om.subVectors(t,a);let p=$r.dot(Om),x=to.dot(Om);if(x>=0&&p<=x)return n.copy(a);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(to,o);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return zx.subVectors(a,s),o=(d-h)/(d-h+(p-x)),n.copy(s).addScaledVector(zx,o);let u=1/(m+S+f);return r=S*u,o=f*u,n.copy(i).addScaledVector($r,r).addScaledVector(to,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},$u={h:0,s:0,l:0};function Fm(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var se=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=pe.workingColorSpace){return this.r=t,this.g=n,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=pe.workingColorSpace){if(t=gg(t,1),n=ce(n,0,1),i=ce(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Fm(r,a,t+1/3),this.g=Fm(r,a,t),this.b=Fm(r,a,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,n=Tn){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Tn){let i=O1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return pe.workingToColorSpace(gn.copy(this),t),Math.round(ce(gn.r*255,0,255))*65536+Math.round(ce(gn.g*255,0,255))*256+Math.round(ce(gn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=pe.workingColorSpace){pe.workingToColorSpace(gn.copy(this),n);let i=gn.r,s=gn.g,a=gn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,h=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=pe.workingColorSpace){return pe.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Tn){pe.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,s=gn.b;return t!==Tn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Js),this.setHSL(Js.h+t,Js.s+n,Js.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Js),t.getHSL($u);let i=Gl(Js.h,$u.h,n),s=Gl(Js.s,$u.s,n),a=Gl(Js.l,$u.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new se;se.NAMES=O1;var JE=0,na=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=Ia,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=fh,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ia&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hh&&(i.blendSrc=this.blendSrc),this.blendDst!==fh&&(i.blendDst=this.blendDst),this.blendEquation!==ta&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ym&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==La&&(i.stencilFail=this.stencilFail),this.stencilZFail!==La&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==La&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Kl=class extends na{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new q,th=new de,QE=0,_n=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:QE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Zm,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)th.fromBufferAttribute(this,n),th.applyMatrix3(t),this.setXY(n,th.x,th.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix3(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyMatrix4(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.applyNormalMatrix(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ke.fromBufferAttribute(this,n),Ke.transformDirection(t),this.setXYZ(n,Ke.x,Ke.y,Ke.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=so(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=En(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=so(n,this.array)),n}setX(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=so(n,this.array)),n}setY(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=so(n,this.array)),n}setZ(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=so(n,this.array)),n}setW(t,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=En(n,this.array),i=En(i,this.array),s=En(s,this.array),a=En(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zm&&(t.usage=this.usage),t}};var Jl=class extends _n{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ql=class extends _n{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var li=class extends _n{constructor(t,n,i){super(new Float32Array(t),n,i)}},jE=0,oi=new qe,Hm=new An,eo=new q,Yn=new ea,Hl=new ea,on=new q,ui=class e extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_g(t)?Ql:Jl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Jt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,n,i){return oi.makeTranslation(t,n,i),this.applyMatrix4(oi),this}scale(t,n,i){return oi.makeScale(t,n,i),this.applyMatrix4(oi),this}lookAt(t){return Hm.lookAt(t),Hm.updateMatrix(),this.applyMatrix4(Hm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new li(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Yn.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Hl.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Yn.min,Hl.min),Yn.expandByPoint(on),on.addVectors(Yn.max,Hl.max),Yn.expandByPoint(on)):(Yn.expandByPoint(Hl.min),Yn.expandByPoint(Hl.max))}Yn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)on.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(on));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(eo.fromBufferAttribute(t,c),on.add(eo)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new q,l[U]=new q;let c=new q,h=new q,d=new q,f=new de,p=new de,x=new de,S=new q,m=new q;function u(U,A,b){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,b),f.fromBufferAttribute(a,U),p.fromBufferAttribute(a,A),x.fromBufferAttribute(a,b),h.sub(c),d.sub(c),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(S.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),o[U].add(S),o[A].add(S),o[b].add(S),l[U].add(m),l[A].add(m),l[b].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let U=0,A=g.length;U<A;++U){let b=g[U],L=b.start,O=b.count;for(let H=L,V=L+O;H<V;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new q,y=new q,M=new q,T=new q;function R(U){M.fromBufferAttribute(s,U),T.copy(M);let A=o[U];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),y.crossVectors(T,A);let L=y.dot(l[U])<0?-1:1;r.setXYZW(U,_.x,_.y,_.z,L)}for(let U=0,A=g.length;U<A;++U){let b=g[U],L=b.start,O=b.count;for(let H=L,V=L+O;H<V;H+=3)R(t.getX(H+0)),R(t.getX(H+1)),R(t.getX(H+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new q,a=new q,r=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),S=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)s.fromBufferAttribute(n,f+0),a.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*h;for(let u=0;u<h;u++)f[x++]=c[p++]}return new _n(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fx=new qe,Da=new yh,eh=new uo,Hx=new q,nh=new q,ih=new q,sh=new q,Vm=new q,ah=new q,Vx=new q,rh=new q,yn=class extends An{constructor(t=new ui,n=new Kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){ah.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],d=a[l];h!==0&&(Vm.fromBufferAttribute(d,t),r?ah.addScaledVector(Vm,h):ah.addScaledVector(Vm.sub(n),h))}n.add(ah)}return n}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eh.copy(i.boundingSphere),eh.applyMatrix4(a),Da.copy(t.ray).recast(t.near),!(eh.containsPoint(Da.origin)===!1&&(Da.intersectSphere(eh,Hx)===null||Da.origin.distanceToSquared(Hx)>(t.far-t.near)**2))&&(Fx.copy(a).invert(),Da.copy(t.ray).applyMatrix4(Fx),!(i.boundingBox!==null&&Da.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Da)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,f=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,S=f.length;x<S;x++){let m=f[x],u=r[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,M=_;y<M;y+=3){let T=o.getX(y),R=o.getX(y+1),U=o.getX(y+2);s=oh(this,u,t,i,c,h,d,T,R,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let m=x,u=S;m<u;m+=3){let g=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=oh(this,r,t,i,c,h,d,g,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,S=f.length;x<S;x++){let m=f[x],u=r[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,M=_;y<M;y+=3){let T=y,R=y+1,U=y+2;s=oh(this,u,t,i,c,h,d,T,R,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let m=x,u=S;m<u;m+=3){let g=m,_=m+1,y=m+2;s=oh(this,r,t,i,c,h,d,g,_,y),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function $E(e,t,n,i,s,a,r,o){let l;if(t.side===wn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===hs,o),l===null)return null;rh.copy(o),rh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rh);return c<n.near||c>n.far?null:{distance:c,point:rh.clone(),object:e}}function oh(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,nh),e.getVertexPosition(l,ih),e.getVertexPosition(c,sh);let h=$E(e,t,n,i,nh,ih,sh,Vx);if(h){let d=new q;js.getBarycoord(Vx,nh,ih,sh,d),s&&(h.uv=js.getInterpolatedAttribute(s,o,l,c,d,new de)),a&&(h.uv1=js.getInterpolatedAttribute(a,o,l,c,d,new de)),r&&(h.normal=js.getInterpolatedAttribute(r,o,l,c,d,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};js.getNormal(nh,ih,sh,f.normal),h.face=f,h.barycoord=d}return h}var ho=class e extends ui{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=0,p=0;x("z","y","x",-1,-1,i,n,t,r,a,0),x("z","y","x",1,-1,i,n,-t,r,a,1),x("x","z","y",1,1,t,i,n,s,r,2),x("x","z","y",1,-1,t,i,-n,s,r,3),x("x","y","z",1,-1,t,n,i,s,a,4),x("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new li(c,3)),this.setAttribute("normal",new li(h,3)),this.setAttribute("uv",new li(d,2));function x(S,m,u,g,_,y,M,T,R,U,A){let b=y/R,L=M/U,O=y/2,H=M/2,V=T/2,K=R+1,J=U+1,nt=0,X=0,mt=new q;for(let yt=0;yt<J;yt++){let dt=yt*L-H;for(let Zt=0;Zt<K;Zt++){let Gt=Zt*b-O;mt[S]=Gt*g,mt[m]=dt*_,mt[u]=V,c.push(mt.x,mt.y,mt.z),mt[S]=0,mt[m]=0,mt[u]=T>0?1:-1,h.push(mt.x,mt.y,mt.z),d.push(Zt/R),d.push(1-yt/U),nt+=1}}for(let yt=0;yt<U;yt++)for(let dt=0;dt<R;dt++){let Zt=f+dt+K*yt,Gt=f+dt+K*(yt+1),ye=f+(dt+1)+K*(yt+1),te=f+(dt+1)+K*yt;l.push(Zt,Gt,te),l.push(Gt,ye,te),X+=6}o.addGroup(p,X,A),p+=X,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ga(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function xn(e){let t={};for(let n=0;n<e.length;n++){let i=Ga(e[n]);for(let s in i)t[s]=i[s]}return t}function tT(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var P1={clone:Ga,merge:xn},eT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends na{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eT,this.fragmentShader=nT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ga(t.uniforms),this.uniformsGroups=tT(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},jl=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new q,Gx=new de,kx=new de,vn=class extends jl{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,n){return this.getViewBounds(t,Gx,kx),n.subVectors(kx,Gx)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},no=-90,io=1,xh=class extends An{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(no,io,t,n);s.layers=this.layers,this.add(s);let a=new vn(no,io,t,n);a.layers=this.layers,this.add(a);let r=new vn(no,io,t,n);r.layers=this.layers,this.add(r);let o=new vn(no,io,t,n);o.layers=this.layers,this.add(o);let l=new vn(no,io,t,n);l.layers=this.layers,this.add(l);let c=new vn(no,io,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,a),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,o),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(d,f,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},$l=class extends Zn{constructor(t=[],n=Ha,i,s,a,r,o,l,c,h){super(t,n,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mh=class extends Bi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $l(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ho(5,5,5),a=new Kn({name:"CubemapFromEquirect",uniforms:Ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:ps});a.uniforms.tEquirect.value=n;let r=new yn(s,a),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Si),new xh(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},Na=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},iT={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),u=this._getHandJoint(c,S);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iT)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Na;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}};var Ba=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Gm=new q,sT=new q,aT=new Jt,Pi=class{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Gm.subVectors(i,n).cross(sT.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Gm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:n.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||aT.getNormalMatrix(t),s=this.coplanarPoint(Gm).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ua=new uo,rT=new de(.5,.5),lh=new q,po=class{constructor(t=new Pi,n=new Pi,i=new Pi,s=new Pi,a=new Pi,r=new Pi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Mi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],f=a[6],p=a[7],x=a[8],S=a[9],m=a[10],u=a[11],g=a[12],_=a[13],y=a[14],M=a[15];if(s[0].setComponents(c-r,p-h,u-x,M-g).normalize(),s[1].setComponents(c+r,p+h,u+x,M+g).normalize(),s[2].setComponents(c+o,p+d,u+S,M+_).normalize(),s[3].setComponents(c-o,p-d,u-S,M-_).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,u-m,M-y).normalize();else if(s[4].setComponents(c-l,p-f,u-m,M-y).normalize(),n===Mi)s[5].setComponents(c+l,p+f,u+m,M+y).normalize();else if(n===Wl)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ua.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ua)}intersectsSprite(t){Ua.center.set(0,0,0);let n=rT.distanceTo(t.center);return Ua.radius=.7071067811865476+n,Ua.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ua)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(lh.x=s.normal.x>0?t.max.x:t.min.x,lh.y=s.normal.y>0?t.max.y:t.min.y,lh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lh)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tc=class extends Zn{constructor(t,n,i=ra,s,a,r,o=ci,l=ci,c,h=ro,d=1){if(h!==ro&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ec=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var nc=class e extends ui{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=n/l,p=[],x=[],S=[],m=[];for(let u=0;u<h;u++){let g=u*f-r;for(let _=0;_<c;_++){let y=_*d-a;x.push(y,-g,0),S.push(0,0,1),m.push(_/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<o;g++){let _=g+c*u,y=g+c*(u+1),M=g+1+c*(u+1),T=g+1+c*u;p.push(_,y,T),p.push(y,M,T)}this.setIndex(p),this.setAttribute("position",new li(x,3)),this.setAttribute("normal",new li(S,3)),this.setAttribute("uv",new li(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var ic=class extends na{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fg,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sh=class extends na{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends na{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ch(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function oT(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var za=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eh=class extends za{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xm,endingEnd:Xm}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Wm:a=t,o=2*n-i;break;case qm:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wm:r=t,l=2*i-n;break;case qm:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(i-n)/(s-n),S=x*x,m=S*x,u=-f*m+2*f*S-f*x,g=(1+f)*m+(-1.5-2*f)*S+(-.5+f)*x+1,_=(-1-p)*m+(1.5+p)*S+.5*x,y=p*m-p*S;for(let M=0;M!==o;++M)a[M]=u*r[h+M]+g*r[c+M]+_*r[l+M]+y*r[d+M];return a}},Th=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*h;return a}},Ah=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ch(n,this.TimeBufferType),this.values=ch(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ch(t.times,Array),values:ch(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case kl:n=this.InterpolantFactoryMethodDiscrete;break;case mh:n=this.InterpolantFactoryMethodLinear;break;case uh:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kl;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&oT(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===uh,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,p=d+i;for(let x=0;x!==i;++x){let S=n[d+x];if(S!==n[f+x]||S!==n[p+x]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let d=o*i,f=r*i;for(let p=0;p!==i;++p)n[f+p]=n[d+p]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=mh;var ia=class extends Jn{constructor(t,n,i){super(t,n,i)}};ia.prototype.ValueTypeName="bool";ia.prototype.ValueBufferType=Array;ia.prototype.DefaultInterpolation=kl;ia.prototype.InterpolantFactoryMethodLinear=void 0;ia.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};wh.prototype.ValueTypeName="color";var Ch=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Ch.prototype.ValueTypeName="number";var Rh=class extends za{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let h=c+o;c!==h;c+=4)ds.slerpFlat(a,0,r,c-o,r,c,l);return a}},sc=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}};sc.prototype.ValueTypeName="quaternion";sc.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends Jn{constructor(t,n,i){super(t,n,i)}};sa.prototype.ValueTypeName="string";sa.prototype.ValueBufferType=Array;sa.prototype.DefaultInterpolation=kl;sa.prototype.InterpolantFactoryMethodLinear=void 0;sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Dh=class extends Jn{constructor(t,n,i,s){super(t,n,i,s)}};Dh.prototype.ValueTypeName="vector";var Uh=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,a===!1&&s.onStart!==void 0&&s.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},B1=new Uh,Lh=class{constructor(t){this.manager=t!==void 0?t:B1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=class extends An{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}};var km=new qe,Xx=new q,Wx=new q,Km=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Xx.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xx),Wx.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Wx),n.updateMatrixWorld(),km.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(km,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(km)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fa=class extends jl{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Jm=class extends Km{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends ac{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Jm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},oc=class extends ac{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Nh=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xg="\\[\\]\\.:\\/",lT=new RegExp("["+xg+"]","g"),Mg="[^"+xg+"]",cT="[^"+xg.replace("\\.","")+"]",uT=/((?:WC+[\/:])*)/.source.replace("WC",Mg),hT=/(WCOD+)?/.source.replace("WCOD",cT),fT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mg),dT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mg),pT=new RegExp("^"+uT+hT+fT+dT+"$"),mT=["material","materials","bones","map"],Qm=class{constructor(t,n,i){let s=i||Ne.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ne=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lT,"")}static parseTrackName(t){let n=pT.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);mT.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Qm;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lR=new Float32Array(1);function Sg(e,t,n,i){let s=gT(i);switch(n){case lg:return e*t;case ug:return e*t/s.components*s.byteLength;case Zh:return e*t/s.components*s.byteLength;case hg:return e*t*2/s.components*s.byteLength;case Kh:return e*t*2/s.components*s.byteLength;case cg:return e*t*3/s.components*s.byteLength;case fi:return e*t*4/s.components*s.byteLength;case Jh:return e*t*4/s.components*s.byteLength;case uc:case hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fc:case dc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case jh:case tf:return Math.max(e,16)*Math.max(t,8)/4;case Qh:case $h:return Math.max(e,8)*Math.max(t,8)/2;case ef:case nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case of:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case cf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case uf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ff:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case df:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case mf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _f:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yf:case xf:case Mf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sf:case bf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ef:case Tf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function gT(e){switch(e){case Ei:case sg:return{byteLength:1,components:1};case mo:case ag:case go:return{byteLength:2,components:1};case qh:case Yh:return{byteLength:2,components:4};case ra:case Wh:case zi:return{byteLength:4,components:1};case rg:case og:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function oM(){let e=null,t=!1,n=null,i=null;function s(a,r){n(a,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function _T(e){let t=new WeakMap;function n(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],S=d[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let S=d[p];e.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var yT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xT=`#ifdef USE_ALPHAHASH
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
#endif`,MT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ST=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ET=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,TT=`#ifdef USE_AOMAP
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
#endif`,AT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wT=`#ifdef USE_BATCHING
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
#endif`,CT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,LT=`#ifdef USE_IRIDESCENCE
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
#endif`,NT=`#ifdef USE_BUMPMAP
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
#endif`,IT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,FT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,HT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,VT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,GT=`#define PI 3.141592653589793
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
} // validated`,kT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,XT=`vec3 transformedNormal = objectNormal;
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
#endif`,WT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KT="gl_FragColor = linearToOutputTexel( gl_FragColor );",JT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$T=`#ifdef USE_ENVMAP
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
#endif`,tA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eA=`#ifdef USE_ENVMAP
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
#endif`,nA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rA=`#ifdef USE_GRADIENTMAP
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
}`,oA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uA=`uniform bool receiveShadow;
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
#endif`,hA=`#ifdef USE_ENVMAP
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
#endif`,fA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gA=`PhysicalMaterial material;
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
#endif`,vA=`struct PhysicalMaterial {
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
}`,_A=`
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
#endif`,xA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,CA=`#if defined( USE_POINTS_UV )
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
#endif`,RA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,UA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,LA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IA=`#ifdef USE_MORPHTARGETS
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
#endif`,OA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,BA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VA=`#ifdef USE_NORMALMAP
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
#endif`,GA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ZA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$A=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ew=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iw=`float getShadowMask() {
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
}`,sw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aw=`#ifdef USE_SKINNING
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
#endif`,rw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ow=`#ifdef USE_SKINNING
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
#endif`,lw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fw=`#ifdef USE_TRANSMISSION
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
#endif`,dw=`#ifdef USE_TRANSMISSION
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_w=`varying vec2 vUv;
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ew=`#include <common>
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
}`,Tw=`#if DEPTH_PACKING == 3200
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
}`,Aw=`#define DISTANCE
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
}`,ww=`#define DISTANCE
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dw=`uniform float scale;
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
}`,Uw=`uniform vec3 diffuse;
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
}`,Lw=`#include <common>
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
}`,Nw=`uniform vec3 diffuse;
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
}`,Iw=`#define LAMBERT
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
}`,Ow=`#define LAMBERT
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
}`,Pw=`#define MATCAP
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
}`,Bw=`#define MATCAP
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
}`,zw=`#define NORMAL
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
}`,Fw=`#define NORMAL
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
}`,Hw=`#define PHONG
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
}`,Vw=`#define PHONG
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
}`,Gw=`#define STANDARD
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
}`,kw=`#define STANDARD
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
}`,Xw=`#define TOON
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
}`,Ww=`#define TOON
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
}`,qw=`uniform float size;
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
}`,Yw=`uniform vec3 diffuse;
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
}`,Zw=`#include <common>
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
}`,Kw=`uniform vec3 color;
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
}`,Jw=`uniform float rotation;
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
}`,Qw=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:yT,alphahash_pars_fragment:xT,alphamap_fragment:MT,alphamap_pars_fragment:ST,alphatest_fragment:bT,alphatest_pars_fragment:ET,aomap_fragment:TT,aomap_pars_fragment:AT,batching_pars_vertex:wT,batching_vertex:CT,begin_vertex:RT,beginnormal_vertex:DT,bsdfs:UT,iridescence_fragment:LT,bumpmap_pars_fragment:NT,clipping_planes_fragment:IT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:PT,clipping_planes_vertex:BT,color_fragment:zT,color_pars_fragment:FT,color_pars_vertex:HT,color_vertex:VT,common:GT,cube_uv_reflection_fragment:kT,defaultnormal_vertex:XT,displacementmap_pars_vertex:WT,displacementmap_vertex:qT,emissivemap_fragment:YT,emissivemap_pars_fragment:ZT,colorspace_fragment:KT,colorspace_pars_fragment:JT,envmap_fragment:QT,envmap_common_pars_fragment:jT,envmap_pars_fragment:$T,envmap_pars_vertex:tA,envmap_physical_pars_fragment:hA,envmap_vertex:eA,fog_vertex:nA,fog_pars_vertex:iA,fog_fragment:sA,fog_pars_fragment:aA,gradientmap_pars_fragment:rA,lightmap_pars_fragment:oA,lights_lambert_fragment:lA,lights_lambert_pars_fragment:cA,lights_pars_begin:uA,lights_toon_fragment:fA,lights_toon_pars_fragment:dA,lights_phong_fragment:pA,lights_phong_pars_fragment:mA,lights_physical_fragment:gA,lights_physical_pars_fragment:vA,lights_fragment_begin:_A,lights_fragment_maps:yA,lights_fragment_end:xA,logdepthbuf_fragment:MA,logdepthbuf_pars_fragment:SA,logdepthbuf_pars_vertex:bA,logdepthbuf_vertex:EA,map_fragment:TA,map_pars_fragment:AA,map_particle_fragment:wA,map_particle_pars_fragment:CA,metalnessmap_fragment:RA,metalnessmap_pars_fragment:DA,morphinstance_vertex:UA,morphcolor_vertex:LA,morphnormal_vertex:NA,morphtarget_pars_vertex:IA,morphtarget_vertex:OA,normal_fragment_begin:PA,normal_fragment_maps:BA,normal_pars_fragment:zA,normal_pars_vertex:FA,normal_vertex:HA,normalmap_pars_fragment:VA,clearcoat_normal_fragment_begin:GA,clearcoat_normal_fragment_maps:kA,clearcoat_pars_fragment:XA,iridescence_pars_fragment:WA,opaque_fragment:qA,packing:YA,premultiplied_alpha_fragment:ZA,project_vertex:KA,dithering_fragment:JA,dithering_pars_fragment:QA,roughnessmap_fragment:jA,roughnessmap_pars_fragment:$A,shadowmap_pars_fragment:tw,shadowmap_pars_vertex:ew,shadowmap_vertex:nw,shadowmask_pars_fragment:iw,skinbase_vertex:sw,skinning_pars_vertex:aw,skinning_vertex:rw,skinnormal_vertex:ow,specularmap_fragment:lw,specularmap_pars_fragment:cw,tonemapping_fragment:uw,tonemapping_pars_fragment:hw,transmission_fragment:fw,transmission_pars_fragment:dw,uv_pars_fragment:pw,uv_pars_vertex:mw,uv_vertex:gw,worldpos_vertex:vw,background_vert:_w,background_frag:yw,backgroundCube_vert:xw,backgroundCube_frag:Mw,cube_vert:Sw,cube_frag:bw,depth_vert:Ew,depth_frag:Tw,distanceRGBA_vert:Aw,distanceRGBA_frag:ww,equirect_vert:Cw,equirect_frag:Rw,linedashed_vert:Dw,linedashed_frag:Uw,meshbasic_vert:Lw,meshbasic_frag:Nw,meshlambert_vert:Iw,meshlambert_frag:Ow,meshmatcap_vert:Pw,meshmatcap_frag:Bw,meshnormal_vert:zw,meshnormal_frag:Fw,meshphong_vert:Hw,meshphong_frag:Vw,meshphysical_vert:Gw,meshphysical_frag:kw,meshtoon_vert:Xw,meshtoon_frag:Ww,points_vert:qw,points_frag:Yw,shadow_vert:Zw,shadow_frag:Kw,sprite_vert:Jw,sprite_frag:Qw},Et={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Fi={basic:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new se(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:xn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:xn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:xn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new se(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:xn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:xn([Et.points,Et.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:xn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:xn([Et.common,Et.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:xn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:xn([Et.sprite,Et.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:xn([Et.common,Et.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:xn([Et.lights,Et.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Fi.physical={uniforms:xn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Af={r:0,b:0,g:0},ka=new bi,jw=new qe;function $w(e,t,n,i,s,a,r){let o=new se(0),l=a===!0?0:1,c,h,d=null,f=0,p=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:t).get(y)),y}function S(_){let y=!1,M=x(_);M===null?u(o,l):M&&M.isColor&&(u(M,1),y=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(_,y){let M=x(y);M&&(M.isCubeTexture||M.mapping===lc)?(h===void 0&&(h=new yn(new ho(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Ga(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ka.copy(y.backgroundRotation),ka.x*=-1,ka.y*=-1,ka.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ka.y*=-1,ka.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jw.makeRotationFromEuler(ka)),h.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,(d!==M||f!==M.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,p=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new yn(new nc(2,2),new Kn({name:"BackgroundMaterial",uniforms:Ga(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==be,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB(Af,yg(e)),i.buffers.color.setClear(Af.r,Af.g,Af.b,y,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(o,l)},render:S,addToRenderList:m,dispose:g}}function t2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(b,L,O,H,V){let K=!1,J=d(H,O,L);a!==J&&(a=J,c(a.object)),K=p(b,H,O,V),K&&x(b,H,O,V),V!==null&&t.update(V,e.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,y(b,L,O,H),V!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return e.createVertexArray()}function c(b){return e.bindVertexArray(b)}function h(b){return e.deleteVertexArray(b)}function d(b,L,O){let H=O.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let K=V[L.id];K===void 0&&(K={},V[L.id]=K);let J=K[H];return J===void 0&&(J=f(l()),K[H]=J),J}function f(b){let L=[],O=[],H=[];for(let V=0;V<n;V++)L[V]=0,O[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function p(b,L,O,H){let V=a.attributes,K=L.attributes,J=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let yt=V[X],dt=K[X];if(dt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),yt===void 0||yt.attribute!==dt||dt&&yt.data!==dt.data)return!0;J++}return a.attributesNum!==J||a.index!==H}function x(b,L,O,H){let V={},K=L.attributes,J=0,nt=O.getAttributes();for(let X in nt)if(nt[X].location>=0){let yt=K[X];yt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));let dt={};dt.attribute=yt,yt&&yt.data&&(dt.data=yt.data),V[X]=dt,J++}a.attributes=V,a.attributesNum=J,a.index=H}function S(){let b=a.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function m(b){u(b,0)}function u(b,L){let O=a.newAttributes,H=a.enabledAttributes,V=a.attributeDivisors;O[b]=1,H[b]===0&&(e.enableVertexAttribArray(b),H[b]=1),V[b]!==L&&(e.vertexAttribDivisor(b,L),V[b]=L)}function g(){let b=a.newAttributes,L=a.enabledAttributes;for(let O=0,H=L.length;O<H;O++)L[O]!==b[O]&&(e.disableVertexAttribArray(O),L[O]=0)}function _(b,L,O,H,V,K,J){J===!0?e.vertexAttribIPointer(b,L,O,V,K):e.vertexAttribPointer(b,L,O,H,V,K)}function y(b,L,O,H){S();let V=H.attributes,K=O.getAttributes(),J=L.defaultAttributeValues;for(let nt in K){let X=K[nt];if(X.location>=0){let mt=V[nt];if(mt===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor)),mt!==void 0){let yt=mt.normalized,dt=mt.itemSize,Zt=t.get(mt);if(Zt===void 0)continue;let Gt=Zt.buffer,ye=Zt.type,te=Zt.bytesPerElement,$=ye===e.INT||ye===e.UNSIGNED_INT||mt.gpuType===Wh;if(mt.isInterleavedBufferAttribute){let it=mt.data,xt=it.stride,zt=mt.offset;if(it.isInstancedInterleavedBuffer){for(let Pt=0;Pt<X.locationSize;Pt++)u(X.location+Pt,it.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt);e.bindBuffer(e.ARRAY_BUFFER,Gt);for(let Pt=0;Pt<X.locationSize;Pt++)_(X.location+Pt,dt/X.locationSize,ye,yt,xt*te,(zt+dt/X.locationSize*Pt)*te,$)}else{if(mt.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)u(X.location+it,mt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let it=0;it<X.locationSize;it++)m(X.location+it);e.bindBuffer(e.ARRAY_BUFFER,Gt);for(let it=0;it<X.locationSize;it++)_(X.location+it,dt/X.locationSize,ye,yt,dt*te,dt/X.locationSize*it*te,$)}}else if(J!==void 0){let yt=J[nt];if(yt!==void 0)switch(yt.length){case 2:e.vertexAttrib2fv(X.location,yt);break;case 3:e.vertexAttrib3fv(X.location,yt);break;case 4:e.vertexAttrib4fv(X.location,yt);break;default:e.vertexAttrib1fv(X.location,yt)}}}}g()}function M(){U();for(let b in i){let L=i[b];for(let O in L){let H=L[O];for(let V in H)h(H[V].object),delete H[V];delete L[O]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let L=i[b.id];for(let O in L){let H=L[O];for(let V in H)h(H[V].object),delete H[V];delete L[O]}delete i[b.id]}function R(b){for(let L in i){let O=i[L];if(O[b.id]===void 0)continue;let H=O[b.id];for(let V in H)h(H[V].object),delete H[V];delete O[b.id]}}function U(){A(),r=!0,a!==s&&(a=s,c(a.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:m,disableUnusedAttributes:g}}function e2(e,t,n){let i;function s(c){i=c}function a(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function r(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),n.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x];n.update(p,i,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)r(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let x=0;for(let S=0;S<d;S++)x+=h[S]*f[S];n.update(x,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function n2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==fi&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ei&&i.convert(R)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==zi&&!U)}function l(R){if(R==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:T}}function i2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Pi,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||s;return s=f,i=d.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){n=h(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,u=e.get(d);if(!s||x===null||x.length===0||a&&!m)a?h(null):c();else{let g=a?0:i,_=g*4,y=u.clippingState||null;l.value=y,y=h(x,f,_,p);for(let M=0;M!==_;++M)y[M]=n[M];u.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,x){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,x!==!0||m===null){let u=p+S*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,y=p;_!==S;++_,y+=4)r.copy(d[_]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function s2(e){let t=new WeakMap;function n(r,o){return o===Gh?r.mapping=Ha:o===kh&&(r.mapping=Va),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===Gh||o===kh)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let c=new Mh(l.height);return c.fromEquirectangularTexture(e,r),t.set(r,c),r.addEventListener("dispose",s),n(c.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Mo=4,z1=[.125,.215,.35,.446,.526,.582],qa=20,bg=new Fa,F1=new se,Eg=null,Tg=0,Ag=0,wg=!1,Wa=(1+Math.sqrt(5))/2,xo=1/Wa,H1=[new q(-Wa,xo,0),new q(Wa,xo,0),new q(-xo,0,Wa),new q(xo,0,Wa),new q(0,Wa,-xo),new q(0,Wa,xo),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],a2=new q,Rf=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=a2}=a;Eg=this._renderer.getRenderTarget(),Tg=this._renderer.getActiveCubeFace(),Ag=this._renderer.getActiveMipmapLevel(),wg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eg,Tg,Ag),this._renderer.xr.enabled=wg,t.scissorTest=!1,wf(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ha||t.mapping===Va?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eg=this._renderer.getRenderTarget(),Tg=this._renderer.getActiveCubeFace(),Ag=this._renderer.getActiveMipmapLevel(),wg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:go,format:fi,colorSpace:Pa,depthBuffer:!1},s=V1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=V1(t,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r2(a)),this._blurMaterial=o2(a,t,n)}return s}_compileMaterial(t){let n=new yn(this._lodPlanes[0],t);this._renderer.compile(n,bg)}_sceneToCubeUV(t,n,i,s,a){let l=new vn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(F1),d.toneMapping=ms,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let S=new Kl({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new yn(new ho,S),u=!1,g=t.background;g?g.isColor&&(S.color.copy(g),t.background=null,u=!0):(S.color.copy(F1),u=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[_],a.y,a.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[_],a.z)):(l.up.set(0,c[_],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[_]));let M=this._cubeSize;wf(s,y*M,_>2?M:0,M,M),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=g}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Ha||t.mapping===Va;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=k1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G1());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new yn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;let l=this._cubeSize;wf(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,bg)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=H1[(s-a-1)%H1.length];this._blur(t,a-1,a,r,o)}n.autoClear=i}_blur(t,n,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,n,i,s,a,r,o){let l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new yn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*qa-1),S=a/x,m=isFinite(a)?1+Math.floor(h*S):qa;m>qa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qa}`);let u=[],g=0;for(let R=0;R<qa;++R){let U=R/S,A=Math.exp(-U*U/2);u.push(A),R===0?g+=A:R<m&&(g+=2*A)}for(let R=0;R<u.length;R++)u[R]=u[R]/g;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;let y=this._sizeLods[s],M=3*y*(s>_-Mo?s-_+Mo:0),T=4*(this._cubeSize-y);wf(n,M,T,3*y,2*y),l.setRenderTarget(n),l.render(d,bg)}};function r2(e){let t=[],n=[],i=[],s=e,a=e-Mo+1+z1.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);n.push(o);let l=1/o;r>e-Mo?l=z1[r-e+Mo-1]:r===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,x=6,S=3,m=2,u=1,g=new Float32Array(S*x*p),_=new Float32Array(m*x*p),y=new Float32Array(u*x*p);for(let T=0;T<p;T++){let R=T%3*2/3-1,U=T>2?0:-1,A=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];g.set(A,S*x*T),_.set(f,m*x*T);let b=[T,T,T,T,T,T];y.set(b,u*x*T)}let M=new ui;M.setAttribute("position",new _n(g,S)),M.setAttribute("uv",new _n(_,m)),M.setAttribute("faceIndex",new _n(y,u)),t.push(M),s>Mo&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function V1(e,t,n){let i=new Bi(e,t,n);return i.texture.mapping=lc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wf(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function o2(e,t,n){let i=new Float32Array(qa),s=new q(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:qa,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bg(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function G1(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bg(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function k1(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Bg(){return`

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
	`}function l2(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Gh||l===kh,h=l===Ha||l===Va;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Rf(e)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(n===null&&(n=new Rf(e)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function c2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u2(e,t,n,i){let s={},a=new WeakMap;function r(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",r),delete s[f.id];let p=a.get(f);p&&(t.remove(p),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,n.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],e.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,x=d.attributes.position,S=0;if(p!==null){let g=p.array;S=p.version;for(let _=0,y=g.length;_<y;_+=3){let M=g[_+0],T=g[_+1],R=g[_+2];f.push(M,T,T,R,R,M)}}else if(x!==void 0){let g=x.array;S=x.version;for(let _=0,y=g.length/3-1;_<y;_+=3){let M=_+0,T=_+1,R=_+2;f.push(M,T,T,R,R,M)}}else return;let m=new(_g(f)?Ql:Jl)(f,1);m.version=S;let u=a.get(d);u&&t.remove(u),a.set(d,m)}function h(d){let f=a.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function h2(e,t,n){let i;function s(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,p){e.drawElements(i,p,a,f*r),n.update(p,i,1)}function c(f,p,x){x!==0&&(e.drawElementsInstanced(i,p,a,f*r,x),n.update(p,i,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,f,0,x);let m=0;for(let u=0;u<x;u++)m+=p[u];n.update(m,i,1)}function d(f,p,x,S){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],S[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,f,0,S,0,x);let u=0;for(let g=0;g<x;g++)u+=p[g]*S[g];n.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function f2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function d2(e,t,n){let i=new WeakMap,s=new Ve;function a(r,o,l){let c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let A=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;p===!0&&(_=1),x===!0&&(_=2),S===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*M*4*d),R=new Yl(T,y,M,d);R.type=zi,R.needsUpdate=!0;let U=_*4;for(let b=0;b<d;b++){let L=m[b],O=u[b],H=g[b],V=y*M*4*b;for(let K=0;K<L.count;K++){let J=K*U;p===!0&&(s.fromBufferAttribute(L,K),T[V+J+0]=s.x,T[V+J+1]=s.y,T[V+J+2]=s.z,T[V+J+3]=0),x===!0&&(s.fromBufferAttribute(O,K),T[V+J+4]=s.x,T[V+J+5]=s.y,T[V+J+6]=s.z,T[V+J+7]=0),S===!0&&(s.fromBufferAttribute(H,K),T[V+J+8]=s.x,T[V+J+9]=s.y,T[V+J+10]=s.z,T[V+J+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new de(y,M)},i.set(o,f),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function p2(e,t,n,i){let s=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:r}}var lM=new Zn,X1=new tc(1,1),cM=new Yl,uM=new _h,hM=new $l,W1=[],q1=[],Y1=new Float32Array(16),Z1=new Float32Array(9),K1=new Float32Array(4);function Eo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=W1[s];if(a===void 0&&(a=new Float32Array(s),W1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function tn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function en(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Df(e,t){let n=q1[t];n===void 0&&(n=new Int32Array(t),q1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function m2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2fv(this.addr,t),en(n,t)}}function v2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(tn(n,t))return;e.uniform3fv(this.addr,t),en(n,t)}}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4fv(this.addr,t),en(n,t)}}function y2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;K1.set(i),e.uniformMatrix2fv(this.addr,!1,K1),en(n,i)}}function x2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;Z1.set(i),e.uniformMatrix3fv(this.addr,!1,Z1),en(n,i)}}function M2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(tn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),en(n,t)}else{if(tn(n,i))return;Y1.set(i),e.uniformMatrix4fv(this.addr,!1,Y1),en(n,i)}}function S2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2iv(this.addr,t),en(n,t)}}function E2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tn(n,t))return;e.uniform3iv(this.addr,t),en(n,t)}}function T2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4iv(this.addr,t),en(n,t)}}function A2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function w2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(tn(n,t))return;e.uniform2uiv(this.addr,t),en(n,t)}}function C2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(tn(n,t))return;e.uniform3uiv(this.addr,t),en(n,t)}}function R2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(tn(n,t))return;e.uniform4uiv(this.addr,t),en(n,t)}}function D2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?(X1.compareFunction=dg,a=X1):a=lM,n.setTexture2D(t||a,s)}function U2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||uM,s)}function L2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||hM,s)}function N2(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||cM,s)}function I2(e){switch(e){case 5126:return m2;case 35664:return g2;case 35665:return v2;case 35666:return _2;case 35674:return y2;case 35675:return x2;case 35676:return M2;case 5124:case 35670:return S2;case 35667:case 35671:return b2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return w2;case 36295:return C2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return L2;case 36289:case 36303:case 36311:case 36292:return N2}}function O2(e,t){e.uniform1fv(this.addr,t)}function P2(e,t){let n=Eo(t,this.size,2);e.uniform2fv(this.addr,n)}function B2(e,t){let n=Eo(t,this.size,3);e.uniform3fv(this.addr,n)}function z2(e,t){let n=Eo(t,this.size,4);e.uniform4fv(this.addr,n)}function F2(e,t){let n=Eo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function H2(e,t){let n=Eo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function V2(e,t){let n=Eo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function G2(e,t){e.uniform1iv(this.addr,t)}function k2(e,t){e.uniform2iv(this.addr,t)}function X2(e,t){e.uniform3iv(this.addr,t)}function W2(e,t){e.uniform4iv(this.addr,t)}function q2(e,t){e.uniform1uiv(this.addr,t)}function Y2(e,t){e.uniform2uiv(this.addr,t)}function Z2(e,t){e.uniform3uiv(this.addr,t)}function K2(e,t){e.uniform4uiv(this.addr,t)}function J2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||lM,a[r])}function Q2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||uM,a[r])}function j2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||hM,a[r])}function $2(e,t,n){let i=this.cache,s=t.length,a=Df(n,s);tn(i,a)||(e.uniform1iv(this.addr,a),en(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||cM,a[r])}function tC(e){switch(e){case 5126:return O2;case 35664:return P2;case 35665:return B2;case 35666:return z2;case 35674:return F2;case 35675:return H2;case 35676:return V2;case 5124:case 35670:return G2;case 35667:case 35671:return k2;case 35668:case 35672:return X2;case 35669:case 35673:return W2;case 5125:return q2;case 36294:return Y2;case 36295:return Z2;case 36296:return K2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return $2}}var Rg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=I2(n.type)}},Dg=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tC(n.type)}},Ug=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Cg=/(\w+)(\])?(\[|\.)?/g;function J1(e,t){e.seq.push(t),e.map[t.id]=t}function eC(e,t,n){let i=e.name,s=i.length;for(Cg.lastIndex=0;;){let a=Cg.exec(i),r=Cg.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){J1(n,c===void 0?new Rg(o,e,t):new Dg(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new Ug(o),J1(n,d)),n=d}}}var So=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=t.getActiveUniform(n,s),r=t.getUniformLocation(n,a.name);eC(a,r,this)}}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function Q1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var nC=37297,iC=0;function sC(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var j1=new Jt;function aC(e){pe._getMatrix(j1,pe.workingColorSpace,e);let t=`mat3( ${j1.elements.map(n=>n.toFixed(4))} )`;switch(pe.getTransfer(e)){case Xl:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+sC(e.getShaderSource(t),o)}else return a}function rC(e,t){let n=aC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function oC(e,t){let n;switch(t){case m1:n="Linear";break;case g1:n="Reinhard";break;case v1:n="Cineon";break;case _1:n="ACESFilmic";break;case x1:n="AgX";break;case M1:n="Neutral";break;case y1:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Cf=new q;function lC(){pe.getLuminanceCoefficients(Cf);let e=Cf.x.toFixed(4),t=Cf.y.toFixed(4),n=Cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pc).join(`
`)}function uC(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function hC(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function pc(e){return e!==""}function tM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lg(e){return e.replace(fC,pC)}var dC=new Map;function pC(e,t){let n=$t[t];if(n===void 0){let i=dC.get(t);if(i!==void 0)n=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Lg(n)}var mC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nM(e){return e.replace(mC,gC)}function gC(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function iM(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function vC(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===$m?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Zx?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function _C(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ha:case Va:t="ENVMAP_TYPE_CUBE";break;case lc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yC(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Va:t="ENVMAP_MODE_REFRACTION";break}return t}function xC(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case d1:t="ENVMAP_BLENDING_MIX";break;case p1:t="ENVMAP_BLENDING_ADD";break}return t}function MC(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function SC(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=vC(n),c=_C(n),h=yC(n),d=xC(n),f=MC(n),p=cC(n),x=uC(a),S=s.createProgram(),m,u,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(pc).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(pc).join(`
`),u.length>0&&(u+=`
`)):(m=[iM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pc).join(`
`),u=[iM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ms?"#define TONE_MAPPING":"",n.toneMapping!==ms?$t.tonemapping_pars_fragment:"",n.toneMapping!==ms?oC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,rC("linearToOutputTexel",n.outputColorSpace),lC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pc).join(`
`)),r=Lg(r),r=tM(r,n),r=eM(r,n),o=Lg(o),o=tM(o,n),o=eM(o,n),r=nM(r),o=nM(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",n.glslVersion===mg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=g+m+r,y=g+u+o,M=Q1(s,s.VERTEX_SHADER,_),T=Q1(s,s.FRAGMENT_SHADER,y);s.attachShader(S,M),s.attachShader(S,T),n.index0AttributeName!==void 0?s.bindAttribLocation(S,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function R(L){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(S)||"",H=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(T)||"",K=O.trim(),J=H.trim(),nt=V.trim(),X=!0,mt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,S,M,T);else{let yt=$1(s,M,"vertex"),dt=$1(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+yt+`
`+dt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(J===""||nt==="")&&(mt=!1);mt&&(L.diagnostics={runnable:X,programLog:K,vertexShader:{log:J,prefix:m},fragmentShader:{log:nt,prefix:u}})}s.deleteShader(M),s.deleteShader(T),U=new So(s,S),A=hC(s,S)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(S,nC)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iC++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=T,this}var bC=0,Ng=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ig(t),n.set(t,i)),i}},Ig=class{constructor(t){this.id=bC++,this.code=t,this.usedTimes=0}};function EC(e,t,n,i,s,a,r){let o=new Zl,l=new Ng,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,b,L,O,H){let V=O.fog,K=H.geometry,J=A.isMeshStandardMaterial?O.environment:null,nt=(A.isMeshStandardMaterial?n:t).get(A.envMap||J),X=nt&&nt.mapping===lc?nt.image.height:null,mt=x[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let yt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,dt=yt!==void 0?yt.length:0,Zt=0;K.morphAttributes.position!==void 0&&(Zt=1),K.morphAttributes.normal!==void 0&&(Zt=2),K.morphAttributes.color!==void 0&&(Zt=3);let Gt,ye,te,$;if(mt){let ue=Fi[mt];Gt=ue.vertexShader,ye=ue.fragmentShader}else Gt=A.vertexShader,ye=A.fragmentShader,l.update(A),te=l.getVertexShaderID(A),$=l.getFragmentShaderID(A);let it=e.getRenderTarget(),xt=e.state.buffers.depth.getReversed(),zt=H.isInstancedMesh===!0,Pt=H.isBatchedMesh===!0,Qt=!!A.map,Ue=!!A.matcap,C=!!nt,Mt=!!A.aoMap,bt=!!A.lightMap,wt=!!A.bumpMap,_t=!!A.normalMap,Kt=!!A.displacementMap,Tt=!!A.emissiveMap,Ht=!!A.metalnessMap,Xt=!!A.roughnessMap,ne=A.anisotropy>0,D=A.clearcoat>0,E=A.dispersion>0,k=A.iridescence>0,j=A.sheen>0,ot=A.transmission>0,Q=ne&&!!A.anisotropyMap,Ft=D&&!!A.clearcoatMap,gt=D&&!!A.clearcoatNormalMap,It=D&&!!A.clearcoatRoughnessMap,Bt=k&&!!A.iridescenceMap,ft=k&&!!A.iridescenceThicknessMap,At=j&&!!A.sheenColorMap,kt=j&&!!A.sheenRoughnessMap,Ot=!!A.specularMap,St=!!A.specularColorMap,Yt=!!A.specularIntensityMap,P=ot&&!!A.transmissionMap,lt=ot&&!!A.thicknessMap,pt=!!A.gradientMap,Ct=!!A.alphaMap,ct=A.alphaTest>0,tt=!!A.alphaHash,Ut=!!A.extensions,Wt=ms;A.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Wt=e.toneMapping);let xe={shaderID:mt,shaderType:A.type,shaderName:A.name,vertexShader:Gt,fragmentShader:ye,defines:A.defines,customVertexShaderID:te,customFragmentShaderID:$,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&H._colorsTexture!==null,instancing:zt,instancingColor:zt&&H.instanceColor!==null,instancingMorph:zt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Pa,alphaToCoverage:!!A.alphaToCoverage,map:Qt,matcap:Ue,envMap:C,envMapMode:C&&nt.mapping,envMapCubeUVHeight:X,aoMap:Mt,lightMap:bt,bumpMap:wt,normalMap:_t,displacementMap:f&&Kt,emissiveMap:Tt,normalMapObjectSpace:_t&&A.normalMapType===T1,normalMapTangentSpace:_t&&A.normalMapType===fg,metalnessMap:Ht,roughnessMap:Xt,anisotropy:ne,anisotropyMap:Q,clearcoat:D,clearcoatMap:Ft,clearcoatNormalMap:gt,clearcoatRoughnessMap:It,dispersion:E,iridescence:k,iridescenceMap:Bt,iridescenceThicknessMap:ft,sheen:j,sheenColorMap:At,sheenRoughnessMap:kt,specularMap:Ot,specularColorMap:St,specularIntensityMap:Yt,transmission:ot,transmissionMap:P,thicknessMap:lt,gradientMap:pt,opaque:A.transparent===!1&&A.blending===Ia&&A.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ct,alphaHash:tt,combine:A.combine,mapUv:Qt&&S(A.map.channel),aoMapUv:Mt&&S(A.aoMap.channel),lightMapUv:bt&&S(A.lightMap.channel),bumpMapUv:wt&&S(A.bumpMap.channel),normalMapUv:_t&&S(A.normalMap.channel),displacementMapUv:Kt&&S(A.displacementMap.channel),emissiveMapUv:Tt&&S(A.emissiveMap.channel),metalnessMapUv:Ht&&S(A.metalnessMap.channel),roughnessMapUv:Xt&&S(A.roughnessMap.channel),anisotropyMapUv:Q&&S(A.anisotropyMap.channel),clearcoatMapUv:Ft&&S(A.clearcoatMap.channel),clearcoatNormalMapUv:gt&&S(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&S(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&S(A.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&S(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&S(A.sheenColorMap.channel),sheenRoughnessMapUv:kt&&S(A.sheenRoughnessMap.channel),specularMapUv:Ot&&S(A.specularMap.channel),specularColorMapUv:St&&S(A.specularColorMap.channel),specularIntensityMapUv:Yt&&S(A.specularIntensityMap.channel),transmissionMapUv:P&&S(A.transmissionMap.channel),thicknessMapUv:lt&&S(A.thicknessMap.channel),alphaMapUv:Ct&&S(A.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(_t||ne),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(Qt||Ct),fog:!!V,useFog:A.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Qt&&A.map.isVideoTexture===!0&&pe.getTransfer(A.map.colorSpace)===be,decodeVideoTextureEmissive:Tt&&A.emissiveMap.isVideoTexture===!0&&pe.getTransfer(A.emissiveMap.colorSpace)===be,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Nn,flipSided:A.side===wn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ut&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&A.extensions.multiDraw===!0||Pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function u(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)b.push(L),b.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(g(b,A),_(b,A),b.push(e.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function g(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function _(A,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),A.push(o.mask)}function y(A){let b=x[A.type],L;if(b){let O=Fi[b];L=P1.clone(O.uniforms)}else L=A.uniforms;return L}function M(A,b){let L;for(let O=0,H=h.length;O<H;O++){let V=h[O];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new SC(e,b,A,a),h.push(L)),L}function T(A){if(--A.usedTimes===0){let b=h.indexOf(A);h[b]=h[h.length-1],h.pop(),A.destroy()}}function R(A){l.remove(A)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:U}}function TC(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function AC(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function sM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function aM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d,f,p,x,S,m){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:x,renderOrder:d.renderOrder,z:S,group:m},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=S,u.group=m),t++,u}function o(d,f,p,x,S,m){let u=r(d,f,p,x,S,m);p.transmission>0?i.push(u):p.transparent===!0?s.push(u):n.push(u)}function l(d,f,p,x,S,m){let u=r(d,f,p,x,S,m);p.transmission>0?i.unshift(u):p.transparent===!0?s.unshift(u):n.unshift(u)}function c(d,f){n.length>1&&n.sort(d||AC),i.length>1&&i.sort(f||sM),s.length>1&&s.sort(f||sM)}function h(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:h,sort:c}}function wC(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new aM,e.set(i,[r])):s>=a.length?(r=new aM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function CC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new q,color:new se};break;case"SpotLight":n={position:new q,direction:new q,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new se,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new se,groundColor:new se};break;case"RectAreaLight":n={color:new se,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=n,n}}}function RC(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var DC=0;function UC(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function LC(e){let t=new CC,n=RC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,a=new qe,r=new qe;function o(c){let h=0,d=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,x=0,S=0,m=0,u=0,g=0,_=0,y=0,M=0,T=0,R=0;c.sort(UC);for(let A=0,b=c.length;A<b;A++){let L=c[A],O=L.color,H=L.intensity,V=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*H,d+=O.g*H,f+=O.b*H;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],H);R++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=L.shadow.matrix,g++}i.directional[p]=J,p++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(O).multiplyScalar(H),J.distance=V,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[S]=J;let nt=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,nt.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[S]=nt.matrix,L.castShadow){let X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,i.spotShadow[S]=X,i.spotShadowMap[S]=K,y++}S++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(O).multiplyScalar(H),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=J,m++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let nt=L.shadow,X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=K,i.pointShadowMatrix[x]=L.shadow.matrix,_++}i.point[x]=J,x++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(H),J.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[u]=J,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==p||U.pointLength!==x||U.spotLength!==S||U.rectAreaLength!==m||U.hemiLength!==u||U.numDirectionalShadows!==g||U.numPointShadows!==_||U.numSpotShadows!==y||U.numSpotMaps!==M||U.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=S,i.rectArea.length=m,i.point.length=x,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,U.directionalLength=p,U.pointLength=x,U.spotLength=S,U.rectAreaLength=m,U.hemiLength=u,U.numDirectionalShadows=g,U.numPointShadows=_,U.numSpotShadows=y,U.numSpotMaps=M,U.numLightProbes=R,i.version=DC++)}function l(c,h){let d=0,f=0,p=0,x=0,S=0,m=h.matrixWorldInverse;for(let u=0,g=c.length;u<g;u++){let _=c[u];if(_.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=i.hemi[S];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),S++}}}return{setup:o,setupView:l,state:i}}function rM(e){let t=new LC(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function a(h){n.push(h)}function r(h){i.push(h)}function o(){t.setup(n)}function l(h){t.setupView(n,h)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function NC(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new rM(e),t.set(s,[o])):a>=r.length?(o=new rM(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var IC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OC=`uniform sampler2D shadow_pass;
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
}`;function PC(e,t,n){let i=new po,s=new de,a=new de,r=new Ve,o=new Sh({depthPacking:E1}),l=new bh,c={},h=n.maxTextureSize,d={[hs]:wn,[wn]:hs,[Nn]:Nn},f=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:IC,fragmentShader:OC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new ui;x.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new yn(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$m;let u=this.type;this.render=function(T,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let A=e.getRenderTarget(),b=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),O=e.state;O.setBlending(ps),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=u!==hi&&this.type===hi,V=u===hi&&this.type!==hi;for(let K=0,J=T.length;K<J;K++){let nt=T[K],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let mt=X.getFrameExtents();if(s.multiply(mt),a.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/mt.x),s.x=a.x*mt.x,X.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/mt.y),s.y=a.y*mt.y,X.mapSize.y=a.y)),X.map===null||H===!0||V===!0){let dt=this.type!==hi?{minFilter:ci,magFilter:ci}:{};X.map!==null&&X.map.dispose(),X.map=new Bi(s.x,s.y,dt),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let yt=X.getViewportCount();for(let dt=0;dt<yt;dt++){let Zt=X.getViewport(dt);r.set(a.x*Zt.x,a.y*Zt.y,a.x*Zt.z,a.y*Zt.w),O.viewport(r),X.updateMatrices(nt,dt),i=X.getFrustum(),y(R,U,X.camera,nt,this.type)}X.isPointLightShadow!==!0&&this.type===hi&&g(X,U),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(A,b,L)};function g(T,R){let U=t.update(S);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(R,null,U,f,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(R,null,U,p,S,null)}function _(T,R,U,A){let b=null,L=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=U.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let O=b.uuid,H=R.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let K=V[H];K===void 0&&(K=b.clone(),V[H]=K,R.addEventListener("dispose",M)),b=K}if(b.visible=R.visible,b.wireframe=R.wireframe,A===hi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=e.properties.get(b);O.light=U}return b}function y(T,R,U,A,b){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===hi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let H=t.update(T),V=T.material;if(Array.isArray(V)){let K=H.groups;for(let J=0,nt=K.length;J<nt;J++){let X=K[J],mt=V[X.materialIndex];if(mt&&mt.visible){let yt=_(T,mt,A,b);T.onBeforeShadow(e,T,R,U,H,yt,X),e.renderBufferDirect(U,null,H,yt,T,X),T.onAfterShadow(e,T,R,U,H,yt,X)}}}else if(V.visible){let K=_(T,V,A,b);T.onBeforeShadow(e,T,R,U,H,K,null),e.renderBufferDirect(U,null,H,K,T,null),T.onAfterShadow(e,T,R,U,H,K,null)}}let O=T.children;for(let H=0,V=O.length;H<V;H++)y(O[H],R,U,A,b)}function M(T){T.target.removeEventListener("dispose",M);for(let U in c){let A=c[U],b=T.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}var BC={[Ih]:Oh,[Ph]:Fh,[Bh]:Hh,[Oa]:zh,[Oh]:Ih,[Fh]:Ph,[Hh]:Bh,[zh]:Oa};function zC(e,t){function n(){let P=!1,lt=new Ve,pt=null,Ct=new Ve(0,0,0,0);return{setMask:function(ct){pt!==ct&&!P&&(e.colorMask(ct,ct,ct,ct),pt=ct)},setLocked:function(ct){P=ct},setClear:function(ct,tt,Ut,Wt,xe){xe===!0&&(ct*=Wt,tt*=Wt,Ut*=Wt),lt.set(ct,tt,Ut,Wt),Ct.equals(lt)===!1&&(e.clearColor(ct,tt,Ut,Wt),Ct.copy(lt))},reset:function(){P=!1,pt=null,Ct.set(-1,0,0,0)}}}function i(){let P=!1,lt=!1,pt=null,Ct=null,ct=null;return{setReversed:function(tt){if(lt!==tt){let Ut=t.get("EXT_clip_control");tt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),lt=tt;let Wt=ct;ct=null,this.setClear(Wt)}},getReversed:function(){return lt},setTest:function(tt){tt?it(e.DEPTH_TEST):xt(e.DEPTH_TEST)},setMask:function(tt){pt!==tt&&!P&&(e.depthMask(tt),pt=tt)},setFunc:function(tt){if(lt&&(tt=BC[tt]),Ct!==tt){switch(tt){case Ih:e.depthFunc(e.NEVER);break;case Oh:e.depthFunc(e.ALWAYS);break;case Ph:e.depthFunc(e.LESS);break;case Oa:e.depthFunc(e.LEQUAL);break;case Bh:e.depthFunc(e.EQUAL);break;case zh:e.depthFunc(e.GEQUAL);break;case Fh:e.depthFunc(e.GREATER);break;case Hh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ct=tt}},setLocked:function(tt){P=tt},setClear:function(tt){ct!==tt&&(lt&&(tt=1-tt),e.clearDepth(tt),ct=tt)},reset:function(){P=!1,pt=null,Ct=null,ct=null,lt=!1}}}function s(){let P=!1,lt=null,pt=null,Ct=null,ct=null,tt=null,Ut=null,Wt=null,xe=null;return{setTest:function(ue){P||(ue?it(e.STENCIL_TEST):xt(e.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!P&&(e.stencilMask(ue),lt=ue)},setFunc:function(ue,pi,Ae){(pt!==ue||Ct!==pi||ct!==Ae)&&(e.stencilFunc(ue,pi,Ae),pt=ue,Ct=pi,ct=Ae)},setOp:function(ue,pi,Ae){(tt!==ue||Ut!==pi||Wt!==Ae)&&(e.stencilOp(ue,pi,Ae),tt=ue,Ut=pi,Wt=Ae)},setLocked:function(ue){P=ue},setClear:function(ue){xe!==ue&&(e.clearStencil(ue),xe=ue)},reset:function(){P=!1,lt=null,pt=null,Ct=null,ct=null,tt=null,Ut=null,Wt=null,xe=null}}}let a=new n,r=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],x=null,S=!1,m=null,u=null,g=null,_=null,y=null,M=null,T=null,R=new se(0,0,0),U=0,A=!1,b=null,L=null,O=null,H=null,V=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,nt=0,X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),J=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),J=nt>=2);let mt=null,yt={},dt=e.getParameter(e.SCISSOR_BOX),Zt=e.getParameter(e.VIEWPORT),Gt=new Ve().fromArray(dt),ye=new Ve().fromArray(Zt);function te(P,lt,pt,Ct){let ct=new Uint8Array(4),tt=e.createTexture();e.bindTexture(P,tt),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ut=0;Ut<pt;Ut++)P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY?e.texImage3D(lt,0,e.RGBA,1,1,Ct,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(lt+Ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return tt}let $={};$[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(e.DEPTH_TEST),r.setFunc(Oa),wt(!1),_t(jm),it(e.CULL_FACE),Mt(ps);function it(P){h[P]!==!0&&(e.enable(P),h[P]=!0)}function xt(P){h[P]!==!1&&(e.disable(P),h[P]=!1)}function zt(P,lt){return d[P]!==lt?(e.bindFramebuffer(P,lt),d[P]=lt,P===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=lt),P===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=lt),!0):!1}function Pt(P,lt){let pt=p,Ct=!1;if(P){pt=f.get(lt),pt===void 0&&(pt=[],f.set(lt,pt));let ct=P.textures;if(pt.length!==ct.length||pt[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,Ut=ct.length;tt<Ut;tt++)pt[tt]=e.COLOR_ATTACHMENT0+tt;pt.length=ct.length,Ct=!0}}else pt[0]!==e.BACK&&(pt[0]=e.BACK,Ct=!0);Ct&&e.drawBuffers(pt)}function Qt(P){return x!==P?(e.useProgram(P),x=P,!0):!1}let Ue={[ta]:e.FUNC_ADD,[Jx]:e.FUNC_SUBTRACT,[Qx]:e.FUNC_REVERSE_SUBTRACT};Ue[jx]=e.MIN,Ue[$x]=e.MAX;let C={[t1]:e.ZERO,[e1]:e.ONE,[n1]:e.SRC_COLOR,[hh]:e.SRC_ALPHA,[l1]:e.SRC_ALPHA_SATURATE,[r1]:e.DST_COLOR,[s1]:e.DST_ALPHA,[i1]:e.ONE_MINUS_SRC_COLOR,[fh]:e.ONE_MINUS_SRC_ALPHA,[o1]:e.ONE_MINUS_DST_COLOR,[a1]:e.ONE_MINUS_DST_ALPHA,[c1]:e.CONSTANT_COLOR,[u1]:e.ONE_MINUS_CONSTANT_COLOR,[h1]:e.CONSTANT_ALPHA,[f1]:e.ONE_MINUS_CONSTANT_ALPHA};function Mt(P,lt,pt,Ct,ct,tt,Ut,Wt,xe,ue){if(P===ps){S===!0&&(xt(e.BLEND),S=!1);return}if(S===!1&&(it(e.BLEND),S=!0),P!==Kx){if(P!==m||ue!==A){if((u!==ta||y!==ta)&&(e.blendEquation(e.FUNC_ADD),u=ta,y=ta),ue)switch(P){case Ia:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case tg:e.blendFunc(e.ONE,e.ONE);break;case eg:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ng:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ia:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case tg:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case eg:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ng:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}g=null,_=null,M=null,T=null,R.set(0,0,0),U=0,m=P,A=ue}return}ct=ct||lt,tt=tt||pt,Ut=Ut||Ct,(lt!==u||ct!==y)&&(e.blendEquationSeparate(Ue[lt],Ue[ct]),u=lt,y=ct),(pt!==g||Ct!==_||tt!==M||Ut!==T)&&(e.blendFuncSeparate(C[pt],C[Ct],C[tt],C[Ut]),g=pt,_=Ct,M=tt,T=Ut),(Wt.equals(R)===!1||xe!==U)&&(e.blendColor(Wt.r,Wt.g,Wt.b,xe),R.copy(Wt),U=xe),m=P,A=!1}function bt(P,lt){P.side===Nn?xt(e.CULL_FACE):it(e.CULL_FACE);let pt=P.side===wn;lt&&(pt=!pt),wt(pt),P.blending===Ia&&P.transparent===!1?Mt(ps):Mt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let Ct=P.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Tt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?it(e.SAMPLE_ALPHA_TO_COVERAGE):xt(e.SAMPLE_ALPHA_TO_COVERAGE)}function wt(P){b!==P&&(P?e.frontFace(e.CW):e.frontFace(e.CCW),b=P)}function _t(P){P!==qx?(it(e.CULL_FACE),P!==L&&(P===jm?e.cullFace(e.BACK):P===Yx?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):xt(e.CULL_FACE),L=P}function Kt(P){P!==O&&(J&&e.lineWidth(P),O=P)}function Tt(P,lt,pt){P?(it(e.POLYGON_OFFSET_FILL),(H!==lt||V!==pt)&&(e.polygonOffset(lt,pt),H=lt,V=pt)):xt(e.POLYGON_OFFSET_FILL)}function Ht(P){P?it(e.SCISSOR_TEST):xt(e.SCISSOR_TEST)}function Xt(P){P===void 0&&(P=e.TEXTURE0+K-1),mt!==P&&(e.activeTexture(P),mt=P)}function ne(P,lt,pt){pt===void 0&&(mt===null?pt=e.TEXTURE0+K-1:pt=mt);let Ct=yt[pt];Ct===void 0&&(Ct={type:void 0,texture:void 0},yt[pt]=Ct),(Ct.type!==P||Ct.texture!==lt)&&(mt!==pt&&(e.activeTexture(pt),mt=pt),e.bindTexture(P,lt||$[P]),Ct.type=P,Ct.texture=lt)}function D(){let P=yt[mt];P!==void 0&&P.type!==void 0&&(e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function E(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ft(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Bt(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(P){Gt.equals(P)===!1&&(e.scissor(P.x,P.y,P.z,P.w),Gt.copy(P))}function kt(P){ye.equals(P)===!1&&(e.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function Ot(P,lt){let pt=c.get(lt);pt===void 0&&(pt=new WeakMap,c.set(lt,pt));let Ct=pt.get(P);Ct===void 0&&(Ct=e.getUniformBlockIndex(lt,P.name),pt.set(P,Ct))}function St(P,lt){let Ct=c.get(lt).get(P);l.get(lt)!==Ct&&(e.uniformBlockBinding(lt,Ct,P.__bindingPointIndex),l.set(lt,Ct))}function Yt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},mt=null,yt={},d={},f=new WeakMap,p=[],x=null,S=!1,m=null,u=null,g=null,_=null,y=null,M=null,T=null,R=new se(0,0,0),U=0,A=!1,b=null,L=null,O=null,H=null,V=null,Gt.set(0,0,e.canvas.width,e.canvas.height),ye.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:it,disable:xt,bindFramebuffer:zt,drawBuffers:Pt,useProgram:Qt,setBlending:Mt,setMaterial:bt,setFlipSided:wt,setCullFace:_t,setLineWidth:Kt,setPolygonOffset:Tt,setScissorTest:Ht,activeTexture:Xt,bindTexture:ne,unbindTexture:D,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:Bt,texImage3D:ft,updateUBOMapping:Ot,uniformBlockBinding:St,texStorage2D:gt,texStorage3D:It,texSubImage2D:j,texSubImage3D:ot,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ft,scissor:At,viewport:kt,reset:Yt}}function FC(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return p?new OffscreenCanvas(D,E):ql("canvas")}function S(D,E,k){let j=1,ot=ne(D);if((ot.width>k||ot.height>k)&&(j=k/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(j*ot.width),Ft=Math.floor(j*ot.height);d===void 0&&(d=x(Q,Ft));let gt=E?x(Q,Ft):d;return gt.width=Q,gt.height=Ft,gt.getContext("2d").drawImage(D,0,0,Q,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Ft+")."),gt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function m(D){return D.generateMipmaps}function u(D){e.generateMipmap(D)}function g(D){return D.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?e.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(D,E,k,j,ot=!1){if(D!==null){if(e[D]!==void 0)return e[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=E;if(E===e.RED&&(k===e.FLOAT&&(Q=e.R32F),k===e.HALF_FLOAT&&(Q=e.R16F),k===e.UNSIGNED_BYTE&&(Q=e.R8)),E===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.R8UI),k===e.UNSIGNED_SHORT&&(Q=e.R16UI),k===e.UNSIGNED_INT&&(Q=e.R32UI),k===e.BYTE&&(Q=e.R8I),k===e.SHORT&&(Q=e.R16I),k===e.INT&&(Q=e.R32I)),E===e.RG&&(k===e.FLOAT&&(Q=e.RG32F),k===e.HALF_FLOAT&&(Q=e.RG16F),k===e.UNSIGNED_BYTE&&(Q=e.RG8)),E===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RG8UI),k===e.UNSIGNED_SHORT&&(Q=e.RG16UI),k===e.UNSIGNED_INT&&(Q=e.RG32UI),k===e.BYTE&&(Q=e.RG8I),k===e.SHORT&&(Q=e.RG16I),k===e.INT&&(Q=e.RG32I)),E===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),k===e.UNSIGNED_INT&&(Q=e.RGB32UI),k===e.BYTE&&(Q=e.RGB8I),k===e.SHORT&&(Q=e.RGB16I),k===e.INT&&(Q=e.RGB32I)),E===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),k===e.UNSIGNED_INT&&(Q=e.RGBA32UI),k===e.BYTE&&(Q=e.RGBA8I),k===e.SHORT&&(Q=e.RGBA16I),k===e.INT&&(Q=e.RGBA32I)),E===e.RGB&&(k===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),E===e.RGBA){let Ft=ot?Xl:pe.getTransfer(j);k===e.FLOAT&&(Q=e.RGBA32F),k===e.HALF_FLOAT&&(Q=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Q=Ft===be?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(D,E){let k;return D?E===null||E===ra||E===vo?k=e.DEPTH24_STENCIL8:E===zi?k=e.DEPTH32F_STENCIL8:E===mo&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ra||E===vo?k=e.DEPTH_COMPONENT24:E===zi?k=e.DEPTH_COMPONENT32F:E===mo&&(k=e.DEPTH_COMPONENT16),k}function M(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ci&&D.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function T(D){let E=D.target;E.removeEventListener("dispose",T),U(E),E.isVideoTexture&&h.delete(E)}function R(D){let E=D.target;E.removeEventListener("dispose",R),b(E)}function U(D){let E=i.get(D);if(E.__webglInit===void 0)return;let k=D.source,j=f.get(k);if(j){let ot=j[E.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&A(D),Object.keys(j).length===0&&f.delete(k)}i.remove(D)}function A(D){let E=i.get(D);e.deleteTexture(E.__webglTexture);let k=D.source,j=f.get(k);delete j[E.__cacheKey],r.memory.textures--}function b(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ot=0;ot<E.__webglFramebuffer[j].length;ot++)e.deleteFramebuffer(E.__webglFramebuffer[j][ot]);else e.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)e.deleteFramebuffer(E.__webglFramebuffer[j]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let k=D.textures;for(let j=0,ot=k.length;j<ot;j++){let Q=i.get(k[j]);Q.__webglTexture&&(e.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(k[j])}i.remove(D)}let L=0;function O(){L=0}function H(){let D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function V(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function K(D,E){let k=i.get(D);if(D.isVideoTexture&&Ht(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&k.__version!==D.version){let j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,D,E);return}}else D.isExternalTexture&&(k.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+E)}function J(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){$(k,D,E);return}n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+E)}function nt(D,E){let k=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&k.__version!==D.version){$(k,D,E);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+E)}function X(D,E){let k=i.get(D);if(D.version>0&&k.__version!==D.version){it(k,D,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+E)}let mt={[dh]:e.REPEAT,[$s]:e.CLAMP_TO_EDGE,[ph]:e.MIRRORED_REPEAT},yt={[ci]:e.NEAREST,[S1]:e.NEAREST_MIPMAP_NEAREST,[cc]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[Xh]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},dt={[A1]:e.NEVER,[L1]:e.ALWAYS,[w1]:e.LESS,[dg]:e.LEQUAL,[C1]:e.EQUAL,[U1]:e.GEQUAL,[R1]:e.GREATER,[D1]:e.NOTEQUAL};function Zt(D,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===Xh||E.magFilter===cc||E.magFilter===aa||E.minFilter===Si||E.minFilter===Xh||E.minFilter===cc||E.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(D,e.TEXTURE_WRAP_S,mt[E.wrapS]),e.texParameteri(D,e.TEXTURE_WRAP_T,mt[E.wrapT]),(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)&&e.texParameteri(D,e.TEXTURE_WRAP_R,mt[E.wrapR]),e.texParameteri(D,e.TEXTURE_MAG_FILTER,yt[E.magFilter]),e.texParameteri(D,e.TEXTURE_MIN_FILTER,yt[E.minFilter]),E.compareFunction&&(e.texParameteri(D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(D,e.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ci||E.minFilter!==cc&&E.minFilter!==aa||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(D,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Gt(D,E){let k=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",T));let j=E.source,ot=f.get(j);ot===void 0&&(ot={},f.set(j,ot));let Q=V(E);if(Q!==D.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,k=!0),ot[Q].usedTimes++;let Ft=ot[D.__cacheKey];Ft!==void 0&&(ot[D.__cacheKey].usedTimes--,Ft.usedTimes===0&&A(E)),D.__cacheKey=Q,D.__webglTexture=ot[Q].texture}return k}function ye(D,E,k){return Math.floor(Math.floor(D/k)/E)}function te(D,E,k,j){let Q=D.updateRanges;if(Q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,k,j,E.data);else{Q.sort((ft,At)=>ft.start-At.start);let Ft=0;for(let ft=1;ft<Q.length;ft++){let At=Q[Ft],kt=Q[ft],Ot=At.start+At.count,St=ye(kt.start,E.width,4),Yt=ye(At.start,E.width,4);kt.start<=Ot+1&&St===Yt&&ye(kt.start+kt.count-1,E.width,4)===St?At.count=Math.max(At.count,kt.start+kt.count-At.start):(++Ft,Q[Ft]=kt)}Q.length=Ft+1;let gt=e.getParameter(e.UNPACK_ROW_LENGTH),It=e.getParameter(e.UNPACK_SKIP_PIXELS),Bt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let ft=0,At=Q.length;ft<At;ft++){let kt=Q[ft],Ot=Math.floor(kt.start/4),St=Math.ceil(kt.count/4),Yt=Ot%E.width,P=Math.floor(Ot/E.width),lt=St,pt=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Yt),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,Yt,P,lt,pt,k,j,E.data)}D.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,gt),e.pixelStorei(e.UNPACK_SKIP_PIXELS,It),e.pixelStorei(e.UNPACK_SKIP_ROWS,Bt)}}function $(D,E,k){let j=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=e.TEXTURE_3D);let ot=Gt(D,E),Q=E.source;n.bindTexture(j,D.__webglTexture,e.TEXTURE0+k);let Ft=i.get(Q);if(Q.version!==Ft.__version||ot===!0){n.activeTexture(e.TEXTURE0+k);let gt=pe.getPrimaries(pe.workingColorSpace),It=E.colorSpace===gs?null:pe.getPrimaries(E.colorSpace),Bt=E.colorSpace===gs||gt===It?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ft=S(E.image,!1,s.maxTextureSize);ft=Xt(E,ft);let At=a.convert(E.format,E.colorSpace),kt=a.convert(E.type),Ot=_(E.internalFormat,At,kt,E.colorSpace,E.isVideoTexture);Zt(j,E);let St,Yt=E.mipmaps,P=E.isVideoTexture!==!0,lt=Ft.__version===void 0||ot===!0,pt=Q.dataReady,Ct=M(E,ft);if(E.isDepthTexture)Ot=y(E.format===_o,E.type),lt&&(P?n.texStorage2D(e.TEXTURE_2D,1,Ot,ft.width,ft.height):n.texImage2D(e.TEXTURE_2D,0,Ot,ft.width,ft.height,0,At,kt,null));else if(E.isDataTexture)if(Yt.length>0){P&&lt&&n.texStorage2D(e.TEXTURE_2D,Ct,Ot,Yt[0].width,Yt[0].height);for(let ct=0,tt=Yt.length;ct<tt;ct++)St=Yt[ct],P?pt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,At,kt,St.data):n.texImage2D(e.TEXTURE_2D,ct,Ot,St.width,St.height,0,At,kt,St.data);E.generateMipmaps=!1}else P?(lt&&n.texStorage2D(e.TEXTURE_2D,Ct,Ot,ft.width,ft.height),pt&&te(E,ft,At,kt)):n.texImage2D(e.TEXTURE_2D,0,Ot,ft.width,ft.height,0,At,kt,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){P&&lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ct,Ot,Yt[0].width,Yt[0].height,ft.depth);for(let ct=0,tt=Yt.length;ct<tt;ct++)if(St=Yt[ct],E.format!==fi)if(At!==null)if(P){if(pt)if(E.layerUpdates.size>0){let Ut=Sg(St.width,St.height,E.format,E.type);for(let Wt of E.layerUpdates){let xe=St.data.subarray(Wt*Ut/St.data.BYTES_PER_ELEMENT,(Wt+1)*Ut/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,Wt,St.width,St.height,1,At,xe)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,ft.depth,At,St.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ct,Ot,St.width,St.height,ft.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?pt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,St.width,St.height,ft.depth,At,kt,St.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ct,Ot,St.width,St.height,ft.depth,0,At,kt,St.data)}else{P&&lt&&n.texStorage2D(e.TEXTURE_2D,Ct,Ot,Yt[0].width,Yt[0].height);for(let ct=0,tt=Yt.length;ct<tt;ct++)St=Yt[ct],E.format!==fi?At!==null?P?pt&&n.compressedTexSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,At,St.data):n.compressedTexImage2D(e.TEXTURE_2D,ct,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?pt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,St.width,St.height,At,kt,St.data):n.texImage2D(e.TEXTURE_2D,ct,Ot,St.width,St.height,0,At,kt,St.data)}else if(E.isDataArrayTexture)if(P){if(lt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ct,Ot,ft.width,ft.height,ft.depth),pt)if(E.layerUpdates.size>0){let ct=Sg(ft.width,ft.height,E.format,E.type);for(let tt of E.layerUpdates){let Ut=ft.data.subarray(tt*ct/ft.data.BYTES_PER_ELEMENT,(tt+1)*ct/ft.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,tt,ft.width,ft.height,1,At,kt,Ut)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,At,kt,ft.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ot,ft.width,ft.height,ft.depth,0,At,kt,ft.data);else if(E.isData3DTexture)P?(lt&&n.texStorage3D(e.TEXTURE_3D,Ct,Ot,ft.width,ft.height,ft.depth),pt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,At,kt,ft.data)):n.texImage3D(e.TEXTURE_3D,0,Ot,ft.width,ft.height,ft.depth,0,At,kt,ft.data);else if(E.isFramebufferTexture){if(lt)if(P)n.texStorage2D(e.TEXTURE_2D,Ct,Ot,ft.width,ft.height);else{let ct=ft.width,tt=ft.height;for(let Ut=0;Ut<Ct;Ut++)n.texImage2D(e.TEXTURE_2D,Ut,Ot,ct,tt,0,At,kt,null),ct>>=1,tt>>=1}}else if(Yt.length>0){if(P&&lt){let ct=ne(Yt[0]);n.texStorage2D(e.TEXTURE_2D,Ct,Ot,ct.width,ct.height)}for(let ct=0,tt=Yt.length;ct<tt;ct++)St=Yt[ct],P?pt&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,At,kt,St):n.texImage2D(e.TEXTURE_2D,ct,Ot,At,kt,St);E.generateMipmaps=!1}else if(P){if(lt){let ct=ne(ft);n.texStorage2D(e.TEXTURE_2D,Ct,Ot,ct.width,ct.height)}pt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,At,kt,ft)}else n.texImage2D(e.TEXTURE_2D,0,Ot,At,kt,ft);m(E)&&u(j),Ft.__version=Q.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function it(D,E,k){if(E.image.length!==6)return;let j=Gt(D,E),ot=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,D.__webglTexture,e.TEXTURE0+k);let Q=i.get(ot);if(ot.version!==Q.__version||j===!0){n.activeTexture(e.TEXTURE0+k);let Ft=pe.getPrimaries(pe.workingColorSpace),gt=E.colorSpace===gs?null:pe.getPrimaries(E.colorSpace),It=E.colorSpace===gs||Ft===gt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,At=[];for(let tt=0;tt<6;tt++)!Bt&&!ft?At[tt]=S(E.image[tt],!0,s.maxCubemapSize):At[tt]=ft?E.image[tt].image:E.image[tt],At[tt]=Xt(E,At[tt]);let kt=At[0],Ot=a.convert(E.format,E.colorSpace),St=a.convert(E.type),Yt=_(E.internalFormat,Ot,St,E.colorSpace),P=E.isVideoTexture!==!0,lt=Q.__version===void 0||j===!0,pt=ot.dataReady,Ct=M(E,kt);Zt(e.TEXTURE_CUBE_MAP,E);let ct;if(Bt){P&&lt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,Yt,kt.width,kt.height);for(let tt=0;tt<6;tt++){ct=At[tt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){let Wt=ct[Ut];E.format!==fi?Ot!==null?P?pt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Wt.width,Wt.height,Ot,Wt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Yt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,0,0,Wt.width,Wt.height,Ot,St,Wt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut,Yt,Wt.width,Wt.height,0,Ot,St,Wt.data)}}}else{if(ct=E.mipmaps,P&&lt){ct.length>0&&Ct++;let tt=ne(At[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ft){P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,At[tt].width,At[tt].height,Ot,St,At[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,At[tt].width,At[tt].height,0,Ot,St,At[tt].data);for(let Ut=0;Ut<ct.length;Ut++){let xe=ct[Ut].image[tt].image;P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,xe.width,xe.height,Ot,St,xe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Yt,xe.width,xe.height,0,Ot,St,xe.data)}}else{P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ot,St,At[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Ot,St,At[tt]);for(let Ut=0;Ut<ct.length;Ut++){let Wt=ct[Ut];P?pt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,0,0,Ot,St,Wt.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut+1,Yt,Ot,St,Wt.image[tt])}}}m(E)&&u(e.TEXTURE_CUBE_MAP),Q.__version=ot.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function xt(D,E,k,j,ot,Q){let Ft=a.convert(k.format,k.colorSpace),gt=a.convert(k.type),It=_(k.internalFormat,Ft,gt,k.colorSpace),Bt=i.get(E),ft=i.get(k);if(ft.__renderTarget=E,!Bt.__hasExternalTextures){let At=Math.max(1,E.width>>Q),kt=Math.max(1,E.height>>Q);ot===e.TEXTURE_3D||ot===e.TEXTURE_2D_ARRAY?n.texImage3D(ot,Q,It,At,kt,E.depth,0,Ft,gt,null):n.texImage2D(ot,Q,It,At,kt,0,Ft,gt,null)}n.bindFramebuffer(e.FRAMEBUFFER,D),Tt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,ot,ft.__webglTexture,0,Kt(E)):(ot===e.TEXTURE_2D||ot>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,ot,ft.__webglTexture,Q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function zt(D,E,k){if(e.bindRenderbuffer(e.RENDERBUFFER,D),E.depthBuffer){let j=E.depthTexture,ot=j&&j.isDepthTexture?j.type:null,Q=y(E.stencilBuffer,ot),Ft=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,gt=Kt(E);Tt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,gt,Q,E.width,E.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,gt,Q,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,Q,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ft,e.RENDERBUFFER,D)}else{let j=E.textures;for(let ot=0;ot<j.length;ot++){let Q=j[ot],Ft=a.convert(Q.format,Q.colorSpace),gt=a.convert(Q.type),It=_(Q.internalFormat,Ft,gt,Q.colorSpace),Bt=Kt(E);k&&Tt(E)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Bt,It,E.width,E.height):Tt(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Bt,It,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,It,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),K(E.depthTexture,0);let ot=j.__webglTexture,Q=Kt(E);if(E.depthTexture.format===ro)Tt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ot,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ot,0);else if(E.depthTexture.format===_o)Tt(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ot,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Qt(D){let E=i.get(D),k=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let j=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let ot=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),E.__depthDisposeCallback=ot}E.__boundDepthTexture=j}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let j=D.texture.mipmaps;j&&j.length>0?Pt(E.__webglFramebuffer[0],D):Pt(E.__webglFramebuffer,D)}else if(k){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=e.createRenderbuffer(),zt(E.__webglDepthbuffer[j],D,!1);else{let ot=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,Q)}}else{let j=D.texture.mipmaps;if(j&&j.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),zt(E.__webglDepthbuffer,D,!1);else{let ot=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ot,e.RENDERBUFFER,Q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ue(D,E,k){let j=i.get(D);E!==void 0&&xt(j.__webglFramebuffer,D,D.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Qt(D)}function C(D){let E=D.texture,k=i.get(D),j=i.get(E);D.addEventListener("dispose",R);let ot=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ft=ot.length>1;if(Ft||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=E.version,r.memory.textures++),Q){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let It=0;It<E.mipmaps.length;It++)k.__webglFramebuffer[gt][It]=e.createFramebuffer()}else k.__webglFramebuffer[gt]=e.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)k.__webglFramebuffer[gt]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(Ft)for(let gt=0,It=ot.length;gt<It;gt++){let Bt=i.get(ot[gt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=e.createTexture(),r.memory.textures++)}if(D.samples>0&&Tt(D)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<ot.length;gt++){let It=ot[gt];k.__webglColorRenderbuffer[gt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);let Bt=a.convert(It.format,It.colorSpace),ft=a.convert(It.type),At=_(It.internalFormat,Bt,ft,It.colorSpace,D.isXRRenderTarget===!0),kt=Kt(D);e.renderbufferStorageMultisample(e.RENDERBUFFER,kt,At,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+gt,e.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}e.bindRenderbuffer(e.RENDERBUFFER,null),D.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),zt(k.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Q){n.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),Zt(e.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)xt(k.__webglFramebuffer[gt][It],D,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It);else xt(k.__webglFramebuffer[gt],D,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(E)&&u(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ft){for(let gt=0,It=ot.length;gt<It;gt++){let Bt=ot[gt],ft=i.get(Bt),At=e.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(At=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(At,ft.__webglTexture),Zt(At,Bt),xt(k.__webglFramebuffer,D,Bt,e.COLOR_ATTACHMENT0+gt,At,0),m(Bt)&&u(At)}n.unbindTexture()}else{let gt=e.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(gt,j.__webglTexture),Zt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let It=0;It<E.mipmaps.length;It++)xt(k.__webglFramebuffer[It],D,E,e.COLOR_ATTACHMENT0,gt,It);else xt(k.__webglFramebuffer,D,E,e.COLOR_ATTACHMENT0,gt,0);m(E)&&u(gt),n.unbindTexture()}D.depthBuffer&&Qt(D)}function Mt(D){let E=D.textures;for(let k=0,j=E.length;k<j;k++){let ot=E[k];if(m(ot)){let Q=g(D),Ft=i.get(ot).__webglTexture;n.bindTexture(Q,Ft),u(Q),n.unbindTexture()}}}let bt=[],wt=[];function _t(D){if(D.samples>0){if(Tt(D)===!1){let E=D.textures,k=D.width,j=D.height,ot=e.COLOR_BUFFER_BIT,Q=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ft=i.get(D),gt=E.length>1;if(gt)for(let Bt=0;Bt<E.length;Bt++)n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer);let It=D.texture.mipmaps;It&&It.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Bt=0;Bt<E.length;Bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=e.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=e.STENCIL_BUFFER_BIT)),gt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let ft=i.get(E[Bt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ft,0)}e.blitFramebuffer(0,0,k,j,0,0,k,j,ot,e.NEAREST),l===!0&&(bt.length=0,wt.length=0,bt.push(e.COLOR_ATTACHMENT0+Bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(bt.push(Q),wt.push(Q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,wt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),gt)for(let Bt=0;Bt<E.length;Bt++){n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.RENDERBUFFER,Ft.__webglColorRenderbuffer[Bt]);let ft=i.get(E[Bt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Bt,e.TEXTURE_2D,ft,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Kt(D){return Math.min(s.maxSamples,D.samples)}function Tt(D){let E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ht(D){let E=r.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Xt(D,E){let k=D.colorSpace,j=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||k!==Pa&&k!==gs&&(pe.getTransfer(k)===be?(j!==fi||ot!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=Ue,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Tt}function HC(e,t){function n(i,s=gs){let a,r=pe.getTransfer(s);if(i===Ei)return e.UNSIGNED_BYTE;if(i===qh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===rg)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===og)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===sg)return e.BYTE;if(i===ag)return e.SHORT;if(i===mo)return e.UNSIGNED_SHORT;if(i===Wh)return e.INT;if(i===ra)return e.UNSIGNED_INT;if(i===zi)return e.FLOAT;if(i===go)return e.HALF_FLOAT;if(i===lg)return e.ALPHA;if(i===cg)return e.RGB;if(i===fi)return e.RGBA;if(i===ro)return e.DEPTH_COMPONENT;if(i===_o)return e.DEPTH_STENCIL;if(i===ug)return e.RED;if(i===Zh)return e.RED_INTEGER;if(i===hg)return e.RG;if(i===Kh)return e.RG_INTEGER;if(i===Jh)return e.RGBA_INTEGER;if(i===uc||i===hc||i===fc||i===dc)if(r===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===uc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===uc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qh||i===jh||i===$h||i===tf)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Qh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ef||i===nf||i===sf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ef||i===nf)return r===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===af||i===rf||i===of||i===lf||i===cf||i===uf||i===hf||i===ff||i===df||i===pf||i===mf||i===gf||i===vf||i===_f)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===af)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===of)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ff)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===df)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vf)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_f)return r===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yf||i===xf||i===Mf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===yf)return r===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===bf||i===Ef||i===Tf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Sf)return a.COMPRESSED_RED_RGTC1_EXT;if(i===bf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ef)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var VC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GC=`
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

}`,Og=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ec(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Kn({vertexShader:VC,fragmentShader:GC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yn(new nc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pg=class extends fs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,x=null,S=typeof XRWebGLBinding<"u",m=new Og,u={},g=n.getContextAttributes(),_=null,y=null,M=[],T=[],R=new de,U=null,A=new vn;A.viewport=new Ve;let b=new vn;b.viewport=new Ve;let L=[A,b],O=new Nh,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=M[$];return it===void 0&&(it=new fo,M[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=M[$];return it===void 0&&(it=new fo,M[$]=it),it.getGripSpace()},this.getHand=function($){let it=M[$];return it===void 0&&(it=new fo,M[$]=it),it.getHandSpace()};function K($){let it=T.indexOf($.inputSource);if(it===-1)return;let xt=M[it];xt!==void 0&&(xt.update($.inputSource,$.frame,c||r),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<M.length;$++){let it=T[$];it!==null&&(T[$]=null,M[$].disconnect(it))}H=null,V=null,m.reset();for(let $ in u)delete u[$];t.setRenderTarget(_),p=null,f=null,d=null,s=null,y=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",nt),g.xrCompatible!==!0&&await n.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(R),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,zt=null,Pt=null;g.depth&&(Pt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=g.stencil?_o:ro,zt=g.stencil?vo:ra);let Qt={colorFormat:n.RGBA8,depthFormat:Pt,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Bi(f.textureWidth,f.textureHeight,{format:fi,type:Ei,depthTexture:new tc(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,n,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Bi(p.framebufferWidth,p.framebufferHeight,{format:fi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),te.setContext(s),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let it=0;it<$.removed.length;it++){let xt=$.removed[it],zt=T.indexOf(xt);zt>=0&&(T[zt]=null,M[zt].disconnect(xt))}for(let it=0;it<$.added.length;it++){let xt=$.added[it],zt=T.indexOf(xt);if(zt===-1){for(let Qt=0;Qt<M.length;Qt++)if(Qt>=T.length){T.push(xt),zt=Qt;break}else if(T[Qt]===null){T[Qt]=xt,zt=Qt;break}if(zt===-1)break}let Pt=M[zt];Pt&&Pt.connect(xt)}}let X=new q,mt=new q;function yt($,it,xt){X.setFromMatrixPosition(it.matrixWorld),mt.setFromMatrixPosition(xt.matrixWorld);let zt=X.distanceTo(mt),Pt=it.projectionMatrix.elements,Qt=xt.projectionMatrix.elements,Ue=Pt[14]/(Pt[10]-1),C=Pt[14]/(Pt[10]+1),Mt=(Pt[9]+1)/Pt[5],bt=(Pt[9]-1)/Pt[5],wt=(Pt[8]-1)/Pt[0],_t=(Qt[8]+1)/Qt[0],Kt=Ue*wt,Tt=Ue*_t,Ht=zt/(-wt+_t),Xt=Ht*-wt;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Xt),$.translateZ(Ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Pt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let ne=Ue+Ht,D=C+Ht,E=Kt-Xt,k=Tt+(zt-Xt),j=Mt*C/D*ne,ot=bt*C/D*ne;$.projectionMatrix.makePerspective(E,k,j,ot,ne,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function dt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),O.near=b.near=A.near=it,O.far=b.far=A.far=xt,(H!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,V=O.far),O.layers.mask=$.layers.mask|6,A.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let zt=$.parent,Pt=O.cameras;dt(O,zt);for(let Qt=0;Qt<Pt.length;Qt++)dt(Pt[Qt],zt);Pt.length===2?yt(O,A,b):O.projectionMatrix.copy(A.projectionMatrix),Zt($,O,zt)};function Zt($,it,xt){xt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=oo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function($){return u[$]};let Gt=null;function ye($,it){if(h=it.getViewerPose(c||r),x=it,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let zt=!1;xt.length!==O.cameras.length&&(O.cameras.length=0,zt=!0);for(let C=0;C<xt.length;C++){let Mt=xt[C],bt=null;if(p!==null)bt=p.getViewport(Mt);else{let _t=d.getViewSubImage(f,Mt);bt=_t.viewport,C===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let wt=L[C];wt===void 0&&(wt=new vn,wt.layers.enable(C),wt.viewport=new Ve,L[C]=wt),wt.matrix.fromArray(Mt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Mt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(bt.x,bt.y,bt.width,bt.height),C===0&&(O.matrix.copy(wt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),zt===!0&&O.cameras.push(wt)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let C=d.getDepthInformation(xt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Pt&&Pt.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let C=0;C<xt.length;C++){let Mt=xt[C].camera;if(Mt){let bt=u[Mt];bt||(bt=new ec,u[Mt]=bt);let wt=d.getCameraImage(Mt);bt.sourceTexture=wt}}}}for(let xt=0;xt<M.length;xt++){let zt=T[xt],Pt=M[xt];zt!==null&&Pt!==void 0&&Pt.update(zt,it,c||r)}Gt&&Gt($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),x=null}let te=new oM;te.setAnimationLoop(ye),this.setAnimationLoop=function($){Gt=$},this.dispose=function(){}}},Xa=new bi,kC=new qe;function XC(e,t){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,yg(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,g,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),d(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u)):u.isMeshStandardMaterial?(a(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(a(m,u),x(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),S(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,g,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===wn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===wn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let g=t.get(u),_=g.envMap,y=g.envMapRotation;_&&(m.envMap.value=_,Xa.copy(y),Xa.x*=-1,Xa.y*=-1,Xa.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xa.y*=-1,Xa.z*=-1),m.envMapRotation.value.setFromMatrix4(kC.makeRotationFromEuler(Xa)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,g,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*g,m.scale.value=_*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,g){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===wn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function S(m,u){let g=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function WC(e,t,n,i){let s={},a={},r=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){let y=_.program;i.uniformBlockBinding(g,y)}function c(g,_){let y=s[g.id];y===void 0&&(x(g),y=h(g),s[g.id]=y,g.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(g,M);let T=t.render.frame;a[g.id]!==T&&(f(g),a[g.id]=T)}function h(g){let _=d();g.__bindingPointIndex=_;let y=e.createBuffer(),M=g.__size,T=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,M,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,y),y}function d(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let _=s[g.id],y=g.uniforms,M=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let T=0,R=y.length;T<R;T++){let U=Array.isArray(y[T])?y[T]:[y[T]];for(let A=0,b=U.length;A<b;A++){let L=U[A];if(p(L,T,A,M)===!0){let O=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],V=0;for(let K=0;K<H.length;K++){let J=H[K],nt=S(J);typeof J=="number"||typeof J=="boolean"?(L.__data[0]=J,e.bufferSubData(e.UNIFORM_BUFFER,O+V,L.__data)):J.isMatrix3?(L.__data[0]=J.elements[0],L.__data[1]=J.elements[1],L.__data[2]=J.elements[2],L.__data[3]=0,L.__data[4]=J.elements[3],L.__data[5]=J.elements[4],L.__data[6]=J.elements[5],L.__data[7]=0,L.__data[8]=J.elements[6],L.__data[9]=J.elements[7],L.__data[10]=J.elements[8],L.__data[11]=0):(J.toArray(L.__data,V),V+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(g,_,y,M){let T=g.value,R=_+"_"+y;if(M[R]===void 0)return typeof T=="number"||typeof T=="boolean"?M[R]=T:M[R]=T.clone(),!0;{let U=M[R];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return M[R]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function x(g){let _=g.uniforms,y=0,M=16;for(let R=0,U=_.length;R<U;R++){let A=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,L=A.length;b<L;b++){let O=A[b],H=Array.isArray(O.value)?O.value:[O.value];for(let V=0,K=H.length;V<K;V++){let J=H[V],nt=S(J),X=y%M,mt=X%nt.boundary,yt=X+mt;y+=mt,yt!==0&&M-yt<nt.storage&&(y+=M-yt),O.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=nt.storage}}}let T=y%M;return T>0&&(y+=M-T),g.__size=y,g.__cache={},this}function S(g){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function m(g){let _=g.target;_.removeEventListener("dispose",m);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function u(){for(let g in s)e.deleteBuffer(s[g]);r=[],s={},a={}}return{bind:l,update:c,dispose:u}}var bo=class{constructor(t={}){let{canvas:n=N1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),S=new Int32Array(4),m=null,u=null,g=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Tn;let T=0,R=0,U=null,A=-1,b=null,L=new Ve,O=new Ve,H=null,V=new se(0),K=0,J=n.width,nt=n.height,X=1,mt=null,yt=null,dt=new Ve(0,0,J,nt),Zt=new Ve(0,0,J,nt),Gt=!1,ye=new po,te=!1,$=!1,it=new qe,xt=new q,zt=new Ve,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function Ue(){return U===null?X:1}let C=i;function Mt(w,B){return n.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",pt,!1),n.addEventListener("webglcontextrestored",Ct,!1),n.addEventListener("webglcontextcreationerror",ct,!1),C===null){let B="webgl2";if(C=Mt(B,w),C===null)throw Mt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let bt,wt,_t,Kt,Tt,Ht,Xt,ne,D,E,k,j,ot,Q,Ft,gt,It,Bt,ft,At,kt,Ot,St,Yt;function P(){bt=new c2(C),bt.init(),Ot=new HC(C,bt),wt=new n2(C,bt,t,Ot),_t=new zC(C,bt),wt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),Kt=new f2(C),Tt=new TC,Ht=new FC(C,bt,_t,Tt,wt,Ot,Kt),Xt=new s2(y),ne=new l2(y),D=new _T(C),St=new t2(C,D),E=new u2(C,D,Kt,St),k=new p2(C,E,D,Kt),ft=new d2(C,wt,Ht),gt=new i2(Tt),j=new EC(y,Xt,ne,bt,wt,St,gt),ot=new XC(y,Tt),Q=new wC,Ft=new NC(bt),Bt=new $w(y,Xt,ne,_t,k,p,l),It=new PC(y,k,wt),Yt=new WC(C,Kt,wt,_t),At=new e2(C,bt,Kt),kt=new h2(C,bt,Kt),Kt.programs=j.programs,y.capabilities=wt,y.extensions=bt,y.properties=Tt,y.renderLists=Q,y.shadowMap=It,y.state=_t,y.info=Kt}P();let lt=new Pg(y,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(J,nt,!1))},this.getSize=function(w){return w.set(J,nt)},this.setSize=function(w,B,Y=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=w,nt=B,n.width=Math.floor(w*X),n.height=Math.floor(B*X),Y===!0&&(n.style.width=w+"px",n.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(J*X,nt*X).floor()},this.setDrawingBufferSize=function(w,B,Y){J=w,nt=B,X=Y,n.width=Math.floor(w*Y),n.height=Math.floor(B*Y),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(dt)},this.setViewport=function(w,B,Y,Z){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,B,Y,Z),_t.viewport(L.copy(dt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Zt)},this.setScissor=function(w,B,Y,Z){w.isVector4?Zt.set(w.x,w.y,w.z,w.w):Zt.set(w,B,Y,Z),_t.scissor(O.copy(Zt).multiplyScalar(X).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){_t.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,Y=!0){let Z=0;if(w){let z=!1;if(U!==null){let ht=U.texture.format;z=ht===Jh||ht===Kh||ht===Zh}if(z){let ht=U.texture.type,v=ht===Ei||ht===ra||ht===mo||ht===vo||ht===qh||ht===Yh,N=Bt.getClearColor(),I=Bt.getClearAlpha(),G=N.r,F=N.g,W=N.b;v?(x[0]=G,x[1]=F,x[2]=W,x[3]=I,C.clearBufferuiv(C.COLOR,0,x)):(S[0]=G,S[1]=F,S[2]=W,S[3]=I,C.clearBufferiv(C.COLOR,0,S))}else Z|=C.COLOR_BUFFER_BIT}B&&(Z|=C.DEPTH_BUFFER_BIT),Y&&(Z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pt,!1),n.removeEventListener("webglcontextrestored",Ct,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),Bt.dispose(),Q.dispose(),Ft.dispose(),Tt.dispose(),Xt.dispose(),ne.dispose(),k.dispose(),St.dispose(),Yt.dispose(),j.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Ae),lt.removeEventListener("sessionend",gc),Hi.stop()};function pt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=Kt.autoReset,B=It.enabled,Y=It.autoUpdate,Z=It.needsUpdate,z=It.type;P(),Kt.autoReset=w,It.enabled=B,It.autoUpdate=Y,It.needsUpdate=Z,It.type=z}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){let B=w.target;B.removeEventListener("dispose",tt),Ut(B)}function Ut(w){Wt(w),Tt.remove(w)}function Wt(w){let B=Tt.get(w).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,Y,Z,z,ht){B===null&&(B=Pt);let v=z.isMesh&&z.matrixWorld.determinant()<0,N=Qa(w,B,Y,Z,z);_t.setMaterial(Z,v);let I=Y.index,G=1;if(Z.wireframe===!0){if(I=E.getWireframeAttribute(Y),I===void 0)return;G=2}let F=Y.drawRange,W=Y.attributes.position,ut=F.start*G,rt=(F.start+F.count)*G;ht!==null&&(ut=Math.max(ut,ht.start*G),rt=Math.min(rt,(ht.start+ht.count)*G)),I!==null?(ut=Math.max(ut,0),rt=Math.min(rt,I.count)):W!=null&&(ut=Math.max(ut,0),rt=Math.min(rt,W.count));let vt=rt-ut;if(vt<0||vt===1/0)return;St.setup(z,Z,N,Y,I);let Lt,Nt=At;if(I!==null&&(Lt=D.get(I),Nt=kt,Nt.setIndex(Lt)),z.isMesh)Z.wireframe===!0?(_t.setLineWidth(Z.wireframeLinewidth*Ue()),Nt.setMode(C.LINES)):Nt.setMode(C.TRIANGLES);else if(z.isLine){let at=Z.linewidth;at===void 0&&(at=1),_t.setLineWidth(at*Ue()),z.isLineSegments?Nt.setMode(C.LINES):z.isLineLoop?Nt.setMode(C.LINE_LOOP):Nt.setMode(C.LINE_STRIP)}else z.isPoints?Nt.setMode(C.POINTS):z.isSprite&&Nt.setMode(C.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let at=z._multiDrawStarts,Dt=z._multiDrawCounts,Rt=z._multiDrawCount,Vt=I?D.get(I).bytesPerElement:1,me=Tt.get(Z).currentProgram.getUniforms();for(let ie=0;ie<Rt;ie++)me.setValue(C,"_gl_DrawID",ie),Nt.render(at[ie]/Vt,Dt[ie])}else if(z.isInstancedMesh)Nt.renderInstances(ut,vt,z.count);else if(Y.isInstancedBufferGeometry){let at=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,at);Nt.renderInstances(ut,vt,Dt)}else Nt.render(ut,vt)};function xe(w,B,Y){w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=wn,w.needsUpdate=!0,vs(w,B,Y),w.side=hs,w.needsUpdate=!0,vs(w,B,Y),w.side=Nn):vs(w,B,Y)}this.compile=function(w,B,Y=null){Y===null&&(Y=w),u=Ft.get(Y),u.init(B),_.push(u),Y.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),w!==Y&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(u.pushLight(z),z.castShadow&&u.pushShadow(z))}),u.setupLights();let Z=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let v=0;v<ht.length;v++){let N=ht[v];xe(N,Y,z),Z.add(N)}else xe(ht,Y,z),Z.add(ht)}),u=_.pop(),Z},this.compileAsync=function(w,B,Y=null){let Z=this.compile(w,B,Y);return new Promise(z=>{function ht(){if(Z.forEach(function(v){Tt.get(v).currentProgram.isReady()&&Z.delete(v)}),Z.size===0){z(w);return}setTimeout(ht,10)}bt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ue=null;function pi(w){ue&&ue(w)}function Ae(){Hi.stop()}function gc(){Hi.start()}let Hi=new oM;Hi.setAnimationLoop(pi),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(w){ue=w,lt.setAnimationLoop(w),w===null?Hi.stop():Hi.start()},lt.addEventListener("sessionstart",Ae),lt.addEventListener("sessionend",gc),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(B),B=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,U),u=Ft.get(w,_.length),u.init(B),_.push(u),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ye.setFromProjectionMatrix(it,Mi,B.reversedDepth),$=this.localClippingEnabled,te=gt.init(this.clippingPlanes,$),m=Q.get(w,g.length),m.init(),g.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ht=y.xr.getDepthSensingMesh();ht!==null&&ln(ht,B,-1/0,y.sortObjects)}ln(w,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(mt,yt),Qt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Qt&&Bt.addToRenderList(m,w),this.info.render.frame++,te===!0&&gt.beginShadows();let Y=u.state.shadowsArray;It.render(Y,w,B),te===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,z=m.transmissive;if(u.setupLights(),B.isArrayCamera){let ht=B.cameras;if(z.length>0)for(let v=0,N=ht.length;v<N;v++){let I=ht[v];Ja(Z,z,w,I)}Qt&&Bt.render(w);for(let v=0,N=ht.length;v<N;v++){let I=ht[v];Vi(m,w,I,I.viewport)}}else z.length>0&&Ja(Z,z,w,B),Qt&&Bt.render(w),Vi(m,w,B);U!==null&&R===0&&(Ht.updateMultisampleRenderTarget(U),Ht.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,B),St.resetDefaultState(),A=-1,b=null,_.pop(),_.length>0?(u=_[_.length-1],te===!0&&gt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function ln(w,B,Y,Z){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ye.intersectsSprite(w)){Z&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);let v=k.update(w),N=w.material;N.visible&&m.push(w,v,N,Y,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ye.intersectsObject(w))){let v=k.update(w),N=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(v.boundingSphere===null&&v.computeBoundingSphere(),zt.copy(v.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(it)),Array.isArray(N)){let I=v.groups;for(let G=0,F=I.length;G<F;G++){let W=I[G],ut=N[W.materialIndex];ut&&ut.visible&&m.push(w,v,ut,Y,zt.z,W)}}else N.visible&&m.push(w,v,N,Y,zt.z,null)}}let ht=w.children;for(let v=0,N=ht.length;v<N;v++)ln(ht[v],B,Y,Z)}function Vi(w,B,Y,Z){let z=w.opaque,ht=w.transmissive,v=w.transparent;u.setupLightsView(Y),te===!0&&gt.setGlobalState(y.clippingPlanes,Y),Z&&_t.viewport(L.copy(Z)),z.length>0&&oa(z,B,Y),ht.length>0&&oa(ht,B,Y),v.length>0&&oa(v,B,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ja(w,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Z.id]===void 0&&(u.state.transmissionRenderTarget[Z.id]=new Bi(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?go:Ei,minFilter:aa,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let ht=u.state.transmissionRenderTarget[Z.id],v=Z.viewport||L;ht.setSize(v.z*y.transmissionResolutionScale,v.w*y.transmissionResolutionScale);let N=y.getRenderTarget(),I=y.getActiveCubeFace(),G=y.getActiveMipmapLevel();y.setRenderTarget(ht),y.getClearColor(V),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Qt&&Bt.render(Y);let F=y.toneMapping;y.toneMapping=ms;let W=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),u.setupLightsView(Z),te===!0&&gt.setGlobalState(y.clippingPlanes,Z),oa(w,Y,Z),Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht),bt.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let rt=0,vt=B.length;rt<vt;rt++){let Lt=B[rt],Nt=Lt.object,at=Lt.geometry,Dt=Lt.material,Rt=Lt.group;if(Dt.side===Nn&&Nt.layers.test(Z.layers)){let Vt=Dt.side;Dt.side=wn,Dt.needsUpdate=!0,Ti(Nt,Y,Z,at,Dt,Rt),Dt.side=Vt,Dt.needsUpdate=!0,ut=!0}}ut===!0&&(Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht))}y.setRenderTarget(N,I,G),y.setClearColor(V,K),W!==void 0&&(Z.viewport=W),y.toneMapping=F}function oa(w,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ht=w.length;z<ht;z++){let v=w[z],N=v.object,I=v.geometry,G=v.group,F=v.material;F.allowOverride===!0&&Z!==null&&(F=Z),N.layers.test(Y.layers)&&Ti(N,B,Y,I,F,G)}}function Ti(w,B,Y,Z,z,ht){w.onBeforeRender(y,B,Y,Z,z,ht),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(y,B,Y,Z,w,ht),z.transparent===!0&&z.side===Nn&&z.forceSinglePass===!1?(z.side=wn,z.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,z,w,ht),z.side=hs,z.needsUpdate=!0,y.renderBufferDirect(Y,B,Z,z,w,ht),z.side=Nn):y.renderBufferDirect(Y,B,Z,z,w,ht),w.onAfterRender(y,B,Y,Z,z,ht)}function vs(w,B,Y){B.isScene!==!0&&(B=Pt);let Z=Tt.get(w),z=u.state.lights,ht=u.state.shadowsArray,v=z.state.version,N=j.getParameters(w,z.state,ht,B,Y),I=j.getProgramCacheKey(N),G=Z.programs;Z.environment=w.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(w.isMeshStandardMaterial?ne:Xt).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,G===void 0&&(w.addEventListener("dispose",tt),G=new Map,Z.programs=G);let F=G.get(I);if(F!==void 0){if(Z.currentProgram===F&&Z.lightsStateVersion===v)return Ao(w,N),F}else N.uniforms=j.getUniforms(w),w.onBeforeCompile(N,y),F=j.acquireProgram(N,I),G.set(I,F),Z.uniforms=N.uniforms;let W=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(W.clippingPlanes=gt.uniform),Ao(w,N),Z.needsLights=ja(w),Z.lightsStateVersion=v,Z.needsLights&&(W.ambientLightColor.value=z.state.ambient,W.lightProbe.value=z.state.probe,W.directionalLights.value=z.state.directional,W.directionalLightShadows.value=z.state.directionalShadow,W.spotLights.value=z.state.spot,W.spotLightShadows.value=z.state.spotShadow,W.rectAreaLights.value=z.state.rectArea,W.ltc_1.value=z.state.rectAreaLTC1,W.ltc_2.value=z.state.rectAreaLTC2,W.pointLights.value=z.state.point,W.pointLightShadows.value=z.state.pointShadow,W.hemisphereLights.value=z.state.hemi,W.directionalShadowMap.value=z.state.directionalShadowMap,W.directionalShadowMatrix.value=z.state.directionalShadowMatrix,W.spotShadowMap.value=z.state.spotShadowMap,W.spotLightMatrix.value=z.state.spotLightMatrix,W.spotLightMap.value=z.state.spotLightMap,W.pointShadowMap.value=z.state.pointShadowMap,W.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=F,Z.uniformsList=null,F}function To(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=So.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ao(w,B){let Y=Tt.get(w);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Qa(w,B,Y,Z,z){B.isScene!==!0&&(B=Pt),Ht.resetTextureUnits();let ht=B.fog,v=Z.isMeshStandardMaterial?B.environment:null,N=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Pa,I=(Z.isMeshStandardMaterial?ne:Xt).get(Z.envMap||v),G=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,F=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),W=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,rt=!!Y.morphAttributes.color,vt=ms;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(vt=y.toneMapping);let Lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Nt=Lt!==void 0?Lt.length:0,at=Tt.get(Z),Dt=u.state.lights;if(te===!0&&($===!0||w!==b)){let ge=w===b&&Z.id===A;gt.setState(Z,w,ge)}let Rt=!1;Z.version===at.__version?(at.needsLights&&at.lightsStateVersion!==Dt.state.version||at.outputColorSpace!==N||z.isBatchedMesh&&at.batching===!1||!z.isBatchedMesh&&at.batching===!0||z.isBatchedMesh&&at.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&at.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&at.instancing===!1||!z.isInstancedMesh&&at.instancing===!0||z.isSkinnedMesh&&at.skinning===!1||!z.isSkinnedMesh&&at.skinning===!0||z.isInstancedMesh&&at.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&at.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&at.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&at.instancingMorph===!1&&z.morphTexture!==null||at.envMap!==I||Z.fog===!0&&at.fog!==ht||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==gt.numPlanes||at.numIntersection!==gt.numIntersection)||at.vertexAlphas!==G||at.vertexTangents!==F||at.morphTargets!==W||at.morphNormals!==ut||at.morphColors!==rt||at.toneMapping!==vt||at.morphTargetsCount!==Nt)&&(Rt=!0):(Rt=!0,at.__version=Z.version);let Vt=at.currentProgram;Rt===!0&&(Vt=vs(Z,B,z));let me=!1,ie=!1,ze=!1,oe=Vt.getUniforms(),he=at.uniforms;if(_t.useProgram(Vt.program)&&(me=!0,ie=!0,ze=!0),Z.id!==A&&(A=Z.id,ie=!0),me||b!==w){_t.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),oe.setValue(C,"projectionMatrix",w.projectionMatrix),oe.setValue(C,"viewMatrix",w.matrixWorldInverse);let Ce=oe.map.cameraPosition;Ce!==void 0&&Ce.setValue(C,xt.setFromMatrixPosition(w.matrixWorld)),wt.logarithmicDepthBuffer&&oe.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&oe.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,ie=!0,ze=!0)}if(z.isSkinnedMesh){oe.setOptional(C,z,"bindMatrix"),oe.setOptional(C,z,"bindMatrixInverse");let ge=z.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),oe.setValue(C,"boneTexture",ge.boneTexture,Ht))}z.isBatchedMesh&&(oe.setOptional(C,z,"batchingTexture"),oe.setValue(C,"batchingTexture",z._matricesTexture,Ht),oe.setOptional(C,z,"batchingIdTexture"),oe.setValue(C,"batchingIdTexture",z._indirectTexture,Ht),oe.setOptional(C,z,"batchingColorTexture"),z._colorsTexture!==null&&oe.setValue(C,"batchingColorTexture",z._colorsTexture,Ht));let we=Y.morphAttributes;if((we.position!==void 0||we.normal!==void 0||we.color!==void 0)&&ft.update(z,Y,Vt),(ie||at.receiveShadow!==z.receiveShadow)&&(at.receiveShadow=z.receiveShadow,oe.setValue(C,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(he.envMap.value=I,he.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(he.envMapIntensity.value=B.environmentIntensity),ie&&(oe.setValue(C,"toneMappingExposure",y.toneMappingExposure),at.needsLights&&vc(he,ze),ht&&Z.fog===!0&&ot.refreshFogUniforms(he,ht),ot.refreshMaterialUniforms(he,Z,X,nt,u.state.transmissionRenderTarget[w.id]),So.upload(C,To(at),he,Ht)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(So.upload(C,To(at),he,Ht),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&oe.setValue(C,"center",z.center),oe.setValue(C,"modelViewMatrix",z.modelViewMatrix),oe.setValue(C,"normalMatrix",z.normalMatrix),oe.setValue(C,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let ge=Z.uniformsGroups;for(let Ce=0,Fe=ge.length;Ce<Fe;Ce++){let le=ge[Ce];Yt.update(le,Vt),Yt.bind(le,Vt)}}return Vt}function vc(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function ja(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,B,Y){let Z=Tt.get(w);Z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Tt.get(w.texture).__webglTexture=B,Tt.get(w.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let Y=Tt.get(w);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let wo=C.createFramebuffer();this.setRenderTarget=function(w,B=0,Y=0){U=w,T=B,R=Y;let Z=!0,z=null,ht=!1,v=!1;if(w){let I=Tt.get(w);if(I.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(C.FRAMEBUFFER,null),Z=!1;else if(I.__webglFramebuffer===void 0)Ht.setupRenderTarget(w);else if(I.__hasExternalTextures)Ht.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let W=w.depthTexture;if(I.__boundDepthTexture!==W){if(W!==null&&Tt.has(W)&&(w.width!==W.image.width||w.height!==W.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(w)}}let G=w.texture;(G.isData3DTexture||G.isDataArrayTexture||G.isCompressedArrayTexture)&&(v=!0);let F=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(F[B])?z=F[B][Y]:z=F[B],ht=!0):w.samples>0&&Ht.useMultisampledRTT(w)===!1?z=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(F)?z=F[Y]:z=F,L.copy(w.viewport),O.copy(w.scissor),H=w.scissorTest}else L.copy(dt).multiplyScalar(X).floor(),O.copy(Zt).multiplyScalar(X).floor(),H=Gt;if(Y!==0&&(z=wo),_t.bindFramebuffer(C.FRAMEBUFFER,z)&&Z&&_t.drawBuffers(w,z),_t.viewport(L),_t.scissor(O),_t.setScissorTest(H),ht){let I=Tt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,I.__webglTexture,Y)}else if(v){let I=B;for(let G=0;G<w.textures.length;G++){let F=Tt.get(w.textures[G]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+G,F.__webglTexture,Y,I)}}else if(w!==null&&Y!==0){let I=Tt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,I.__webglTexture,Y)}A=-1},this.readRenderTargetPixels=function(w,B,Y,Z,z,ht,v,N=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let I=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&v!==void 0&&(I=I[v]),I){_t.bindFramebuffer(C.FRAMEBUFFER,I);try{let G=w.textures[N],F=G.format,W=G.type;if(!wt.textureFormatReadable(F)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(W)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Z&&Y>=0&&Y<=w.height-z&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+N),C.readPixels(B,Y,Z,z,Ot.convert(F),Ot.convert(W),ht))}finally{let G=U!==null?Tt.get(U).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,G)}}},this.readRenderTargetPixelsAsync=async function(w,B,Y,Z,z,ht,v,N=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let I=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&v!==void 0&&(I=I[v]),I)if(B>=0&&B<=w.width-Z&&Y>=0&&Y<=w.height-z){_t.bindFramebuffer(C.FRAMEBUFFER,I);let G=w.textures[N],F=G.format,W=G.type;if(!wt.textureFormatReadable(F))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(W))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.bufferData(C.PIXEL_PACK_BUFFER,ht.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+N),C.readPixels(B,Y,Z,z,Ot.convert(F),Ot.convert(W),0);let rt=U!==null?Tt.get(U).__webglFramebuffer:null;_t.bindFramebuffer(C.FRAMEBUFFER,rt);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await I1(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ut),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ht),C.deleteBuffer(ut),C.deleteSync(vt),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,Y=0){let Z=Math.pow(2,-Y),z=Math.floor(w.image.width*Z),ht=Math.floor(w.image.height*Z),v=B!==null?B.x:0,N=B!==null?B.y:0;Ht.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,v,N,z,ht),_t.unbindTexture()};let Co=C.createFramebuffer(),Ro=C.createFramebuffer();this.copyTextureToTexture=function(w,B,Y=null,Z=null,z=0,ht=null){ht===null&&(z!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=z,z=0):ht=0);let v,N,I,G,F,W,ut,rt,vt,Lt=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(Y!==null)v=Y.max.x-Y.min.x,N=Y.max.y-Y.min.y,I=Y.isBox3?Y.max.z-Y.min.z:1,G=Y.min.x,F=Y.min.y,W=Y.isBox3?Y.min.z:0;else{let we=Math.pow(2,-z);v=Math.floor(Lt.width*we),N=Math.floor(Lt.height*we),w.isDataArrayTexture?I=Lt.depth:w.isData3DTexture?I=Math.floor(Lt.depth*we):I=1,G=0,F=0,W=0}Z!==null?(ut=Z.x,rt=Z.y,vt=Z.z):(ut=0,rt=0,vt=0);let Nt=Ot.convert(B.format),at=Ot.convert(B.type),Dt;B.isData3DTexture?(Ht.setTexture3D(B,0),Dt=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ht.setTexture2DArray(B,0),Dt=C.TEXTURE_2D_ARRAY):(Ht.setTexture2D(B,0),Dt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let Rt=C.getParameter(C.UNPACK_ROW_LENGTH),Vt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),me=C.getParameter(C.UNPACK_SKIP_PIXELS),ie=C.getParameter(C.UNPACK_SKIP_ROWS),ze=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Lt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,G),C.pixelStorei(C.UNPACK_SKIP_ROWS,F),C.pixelStorei(C.UNPACK_SKIP_IMAGES,W);let oe=w.isDataArrayTexture||w.isData3DTexture,he=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let we=Tt.get(w),ge=Tt.get(B),Ce=Tt.get(we.__renderTarget),Fe=Tt.get(ge.__renderTarget);_t.bindFramebuffer(C.READ_FRAMEBUFFER,Ce.__webglFramebuffer),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let le=0;le<I;le++)oe&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,z,W+le),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tt.get(B).__webglTexture,ht,vt+le)),C.blitFramebuffer(G,F,v,N,ut,rt,v,N,C.DEPTH_BUFFER_BIT,C.NEAREST);_t.bindFramebuffer(C.READ_FRAMEBUFFER,null),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Tt.has(w)){let we=Tt.get(w),ge=Tt.get(B);_t.bindFramebuffer(C.READ_FRAMEBUFFER,Co),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ro);for(let Ce=0;Ce<I;Ce++)oe?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,z,W+Ce):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,z),he?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.__webglTexture,ht,vt+Ce):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,ht),z!==0?C.blitFramebuffer(G,F,v,N,ut,rt,v,N,C.COLOR_BUFFER_BIT,C.NEAREST):he?C.copyTexSubImage3D(Dt,ht,ut,rt,vt+Ce,G,F,v,N):C.copyTexSubImage2D(Dt,ht,ut,rt,G,F,v,N);_t.bindFramebuffer(C.READ_FRAMEBUFFER,null),_t.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else he?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Dt,ht,ut,rt,vt,v,N,I,Nt,at,Lt.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Dt,ht,ut,rt,vt,v,N,I,Nt,Lt.data):C.texSubImage3D(Dt,ht,ut,rt,vt,v,N,I,Nt,at,Lt):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ht,ut,rt,v,N,Nt,at,Lt.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ht,ut,rt,Lt.width,Lt.height,Nt,Lt.data):C.texSubImage2D(C.TEXTURE_2D,ht,ut,rt,v,N,Nt,at,Lt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,me),C.pixelStorei(C.UNPACK_SKIP_ROWS,ie),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze),ht===0&&B.generateMipmaps&&C.generateMipmap(Dt),_t.unbindTexture()},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&Ht.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ht.setTextureCube(w,0):w.isData3DTexture?Ht.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ht.setTexture2DArray(w,0):Ht.setTexture2D(w,0),_t.unbindTexture()},this.resetState=function(){T=0,R=0,U=null,_t.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),n.unpackColorSpace=pe._getUnpackColorSpace()}};var Uf=[{key:"blockSize",label:"\u8272\u5757\u5927\u5C0F",min:.55,max:3,step:.05,value:1.4,hint:"\u5411\u53F3\uFF0C\u8272\u5757\u66F4\u5927\u3001\u66F4\u758F"},{key:"cohesion",label:"\u805A\u5408\u7A0B\u5EA6",min:0,max:1,step:.05,value:.85,hint:"\u5411\u53F3\uFF0C\u8FB9\u89D2\u66F4\u6574\u9F50\u3001\u788E\u5757\u66F4\u5C11"},{key:"darkAmount",label:"\u80CC\u5149\u9762\u79EF",min:0,max:1,step:.05,value:.45,hint:"\u5411\u53F3\uFF0C\u7070\u7D2B\u8272\u80CC\u5149\u9762\u66F4\u591A"},{key:"creamAmount",label:"\u5976\u767D\u5360\u6BD4",min:0,max:1,step:.05,value:.5,hint:"\u5411\u53F3\uFF0C\u5976\u767D\u53CD\u5149\u66F4\u591A"},{key:"outline",label:"\u63CF\u8FB9\u7C97\u7EC6",min:0,max:6,step:.2,value:3.2,hint:"\u5411\u53F3\uFF0C\u6D6A\u810A\u4E0E\u4EAE\u5757\u8FB9\u7F18\u66F4\u7C97",unit:"px"},{key:"height",label:"\u6D6A\u9AD8",min:.35,max:1.8,step:.05,value:1.2},{key:"length",label:"\u6D6A\u957F",min:.65,max:2.2,step:.05,value:1},{key:"glint",label:"\u53CD\u5149",min:0,max:1,step:.05,value:.4}],di={...Object.fromEntries(Uf.map(e=>[e.key,e.value])),outlineColor:"#f1d59c"},zg="quiet-sea-settings-v4";function dM(){try{let e=JSON.parse(localStorage.getItem(zg)||"null");return!e||typeof e!="object"?{...di}:{...Object.fromEntries(Uf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value])),outlineColor:typeof e.outlineColor=="string"&&/^#[0-9a-f]{6}$/i.test(e.outlineColor)?e.outlineColor:di.outlineColor}}catch{return{...di}}}var pM=`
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
`,Lf=class{constructor(){this.renderer=new bo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Tn,this.camera=new vn(48,1,.3,2200),this.camera.position.set(0,4.7,18),this.camera.lookAt(0,-3.7,-82),this.scene=new Ba;let t=320,n=360,i=[],s=[];for(let a=0;a<=n;a++){let r=a/n,o=24-Math.pow(r,2.5)*1500;for(let l=0;l<=t;l++)i.push((l/t-.5)*(220+Math.abs(o)*3),0,o)}for(let a=0;a<n;a++)for(let r=0;r<t;r++){let o=a*(t+1)+r,l=o+1,c=o+t+1,h=c+1;s.push(o,c,l,l,c,h)}this.geometry=new ui,this.geometry.setAttribute("position",new li(i,3)),this.geometry.setIndex(s),this.uniforms={uTime:{value:0},uWind:{value:.12},uHeight:{value:1},uLength:{value:1.25},uGlint:{value:.65},uDay:{value:0},uCloud:{value:0},uBlockSize:{value:di.blockSize},uCohesion:{value:di.cohesion},uDarkAmount:{value:di.darkAmount},uCreamAmount:{value:di.creamAmount},uOutline:{value:di.outline},uOutlineColor:{value:new q(241/255,213/255,156/255)},uResolution:{value:new de(1440,900)}},this.material=new Kn({uniforms:this.uniforms,side:Nn,transparent:!0,vertexShader:pM+`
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
        }`}),this.mesh=new yn(this.geometry,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.width=0,this.height=0,this.settings={...di},this.renderer.compile(this.scene,this.camera)}draw(t,n,i,s){let a=Math.round(t.canvas.width),r=Math.round(t.canvas.height),o=Math.min(1,2240/a),l=Math.round(a*o),c=Math.round(r*o);(this.width!==l||this.height!==c)&&(this.width=l,this.height=c,this.renderer.setSize(l,c,!1),this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.uniforms.uResolution.value.set(l,c));let h=this.uniforms;h.uTime.value=s.elapsed,h.uWind.value=s.wind,h.uDay.value=s.time,h.uCloud.value=s.cloud,h.uHeight.value=this.settings.height,h.uLength.value=this.settings.length,h.uGlint.value=this.settings.glint,h.uBlockSize.value=this.settings.blockSize,h.uCohesion.value=this.settings.cohesion,h.uDarkAmount.value=this.settings.darkAmount,h.uCreamAmount.value=this.settings.creamAmount,h.uOutline.value=this.settings.outline;let d=this.settings.outlineColor;h.uOutlineColor.value.set(parseInt(d.slice(1,3),16)/255,parseInt(d.slice(3,5),16)/255,parseInt(d.slice(5,7),16)/255),this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}dispose(){this.geometry.dispose(),this.material.dispose(),this.renderer.dispose()}};var Nf=[{key:"transparency",label:"\u900F\u660E\u5EA6",min:0,max:.95,step:.01,value:.64,hint:"\u8C03\u6574\u5355\u5F20\u7EB8\u7684\u900F\u8272\u7A0B\u5EA6\uFF0C\u53EF\u900F\u51FA\u540E\u5C42\u6D6A\u7F18\u4E0E\u6C34\u7EB9"},{key:"layers",label:"\u7EB8\u7247\u5C42\u6570",min:4,max:12,step:1,value:7,unit:"\u5C42"},{key:"amplitude",label:"\u8FB9\u7F18\u8D77\u4F0F",min:0,max:2,step:.05,value:.9,hint:"\u8C03\u6574\u7EB8\u7247\u5207\u8FB9\u7684\u6CE2\u6D6A\u5E45\u5EA6"},{key:"curvature",label:"\u5F2F\u66F2\u7A0B\u5EA6",min:0,max:1,step:.05,value:.65,hint:"\u5411\u53F3\uFF0C\u4E24\u4FA7\u7EB8\u7247\u5411\u4E2D\u592E\u73AF\u62B1"},{key:"spacing",label:"\u5C42\u95F4\u758F\u5BC6",min:.6,max:1.4,step:.05,value:1,hint:"\u8C03\u6574\u7EB8\u7247\u5728\u6D77\u9762\u4E2D\u7684\u5206\u5E03"},{key:"thickness",label:"\u7EB8\u7247\u539A\u5EA6",min:0,max:16,step:1,value:6,unit:"px"},{key:"shadow",label:"\u9634\u5F71\u6DF1\u6D45",min:0,max:1,step:.05,value:.7},{key:"softness",label:"\u9634\u5F71\u67D4\u548C",min:1,max:12,step:.5,value:5,unit:""},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.6}],Ya={...Object.fromEntries(Nf.map(e=>[e.key,e.value])),deepColor:"#365777",frontColor:"#d0d9df"},Fg="quiet-sea-paper-v1";function mM(){try{let e=JSON.parse(localStorage.getItem(Fg)||"null");if(!e||typeof e!="object")return{...Ya};let t=Object.fromEntries(Nf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.min(n.max,Math.max(n.min,e[n.key])):n.value]));t.layers=Math.round(t.layers);for(let n of["deepColor","frontColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ya[n];return t}catch{return{...Ya}}}var If=class{constructor(){this.settings={...Ya},this.renderer=new bo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hi,this.scene=new Ba,this.camera=new Fa(-720,720,0,-900,1,3e3),this.camera.position.set(0,0,1200),this.camera.lookAt(0,0,0),this.ambient=new oc(16777215,.65),this.scene.add(this.ambient),this.light=new rc(16775403,.75),this.light.position.set(-300,-1e3,700),this.light.target.position.set(0,-450,0),this.light.castShadow=!0,this.light.shadow.mapSize.set(2048,2048),this.light.shadow.bias=-8e-5,this.light.shadow.normalBias=.15,this.light.shadow.blurSamples=8,this.light.shadow.camera.near=1,this.light.shadow.camera.far=2200,this.scene.add(this.light,this.light.target),this.sheets=[],this.count=-1,this.width=0,this.height=0,this.clock=0,this.lastElapsed=null,this.colors={deep:new se,front:new se,mix:new se}}makeSheets(t){for(let s of this.sheets)this.scene.remove(s.mesh),s.geometry.dispose(),s.material.dispose();this.sheets=[],this.count=t;let n=192,i=n+1;for(let s=0;s<t;s++){let a=new ui,r=new Float32Array(i*4*3),o=[];for(let d=0;d<n;d++){o.push(d,d+1,i+d,d+1,i+d+1,i+d);let f=i*2+d;o.push(f,f+i,f+1,f+1,f+i,f+i+1)}a.setAttribute("position",new _n(r,3).setUsage(pg)),a.setIndex(o);let l=new _n(new Float32Array(i*4*2),2);a.setAttribute("paperPattern",l);let c=new ic({color:16777215,side:Nn,transparent:!0,depthWrite:!1,forceSinglePass:!0});c.onBeforeCompile=d=>{d.vertexShader=`attribute vec2 paperPattern; varying vec2 paperCoord;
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
        `)};let h=new yn(a,c);h.renderOrder=s,h.castShadow=s>0,h.receiveShadow=!0,h.frustumCulled=!1,this.scene.add(h),this.sheets.push({mesh:h,geometry:a,material:c})}}draw(t,n,i,s){let a=this.settings,r=Math.round(a.layers),o=192,l=o+1;r!==this.count&&this.makeSheets(r);let c=t.canvas.width,h=t.canvas.height,d=Math.min(1,1920/c),f=Math.round(c*d),p=Math.round(h*d);if(f!==this.width||p!==this.height){this.width=f,this.height=p,this.renderer.setSize(f,p,!1),this.camera.left=-n/2,this.camera.right=n/2,this.camera.bottom=-i,this.camera.updateProjectionMatrix();let y=this.light.shadow.camera;y.left=-n*.8,y.right=n*.8,y.top=800,y.bottom=-800,y.updateProjectionMatrix()}let x=this.lastElapsed===null?0:Math.max(0,Math.min(.15,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=x*a.speed,this.light.shadow.radius=a.softness,this.light.intensity=.5+a.shadow*2.1,this.ambient.intensity=2.3-a.shadow;let S=vg.smoothstep(s.time,.55,.98);this.light.color.setRGB(1-S*.25,1-S*.18,1),this.colors.deep.set(a.deepColor),this.colors.front.set(a.frontColor);let m=Math.min(1,n/650)*.83,u=Math.sin(s.elapsed*.9)*(.9+s.wind*2.3)+Math.sin(s.elapsed*1.65)*s.wind,g=i/2+24+u+20*m;this.contactContour=[];let _=(y,M)=>Math.sin(y*(4.2+M*.32)+M*1.87+this.clock*.35)*.65+Math.sin(y*9.1-M*.8-this.clock*.22)*.22+Math.sin(y*2.1+M)*.3;for(let y=0;y<r;y++){let M=this.sheets[y],T=y/(r-1),R=y*(a.thickness+3),U=M.geometry.attributes.position;for(let A=0;A<=o;A++){let b=A/o*2-1,L=b*(n/2+65),O;if(y===0)O=i*.39+(Math.sin(b*3.9+this.clock*.22)*19+Math.sin(b*8.4-.1*this.clock)*7)*(.7+a.amplitude*.5);else if(y===1)O=(i*.39+g)*.5+(_(b,y)-_(0,y))*13*a.amplitude,O-=Math.pow(Math.abs(b),1.7)*a.curvature*20;else{let K=(y-2)/Math.max(1,r-3),J=g+Math.pow(K,1.08)*(i-g+65)*a.spacing,nt=Math.pow(Math.abs(b),1.7)*a.curvature*(28+K*110),X=(_(b,y)-_(0,y))*(17+K*32)*a.amplitude*(1+s.wind*.45);O=J-nt+X,y===2&&this.contactContour.push([L+n/2,O])}let H=M.geometry.attributes.paperPattern,V=L+y*19;H.setXY(A,V,0),H.setXY(l+A,V,i+150-O),H.setXY(l*2+A,V,0),H.setXY(l*3+A,V,0),U.setXYZ(A,L,-O,R),U.setXYZ(l+A,L,-i-150,R),U.setXYZ(l*2+A,L,-O,R),U.setXYZ(l*3+A,L,-O,R-a.thickness)}U.needsUpdate=!0,M.geometry.attributes.paperPattern.needsUpdate=!0,M.geometry.computeVertexNormals(),this.colors.mix.copy(this.colors.deep).lerp(this.colors.front,T),this.colors.mix.multiplyScalar(1-S*.57-s.cloud*.12),M.material.color.copy(this.colors.mix),M.material.opacity=1-a.transparency}this.renderer.render(this.scene,this.camera),t.drawImage(this.renderer.domElement,0,0,n,i)}drawForeground(t,n,i){if(!this.contactContour?.length)return;t.save();let s=Math.min(1,n/650)*.83;t.beginPath(),t.rect(n/2-46*s,this.contactY-8,92*s,16),t.clip(),t.beginPath(),this.contactContour.forEach(([a,r],o)=>o?t.lineTo(a,r):t.moveTo(a,r)),t.lineTo(n+100,i+200),t.lineTo(-100,i+200),t.closePath(),t.clip(),t.drawImage(this.renderer.domElement,0,0,n,i),t.restore()}get contactY(){return this.contactContour?.[96]?.[1]??null}dispose(){for(let t of this.sheets)t.geometry.dispose(),t.material.dispose();this.light.shadow.dispose(),this.renderer.dispose()}};var Of=[{key:"height",label:"\u8272\u5E26\u8D77\u4F0F",min:.6,max:1.5,step:.05,value:1},{key:"length",label:"\u8272\u5E26\u659C\u5EA6",min:0,max:1.5,step:.05,value:1},{key:"detail",label:"\u77FF\u7269\u9897\u7C92",min:0,max:1.5,step:.05,value:1.05},{key:"density",label:"\u989C\u6599\u6591\u9A73",min:0,max:100,step:1,value:55,unit:""},{key:"transparency",label:"\u8FB9\u7F18\u9519\u4F4D",min:0,max:.8,step:.05,value:.3},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:.2}],Za={...Object.fromEntries(Of.map(e=>[e.key,e.value])),threadColor:"#6daeb0",waterColor:"#245b7c"},Hg="quiet-sea-mineral-bands-v1";function gM(){try{let e=JSON.parse(localStorage.getItem(Hg)||"null");if(!e||typeof e!="object")return{...Za};let t=Object.fromEntries(Of.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["threadColor","waterColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Za[n];return t}catch{return{...Za}}}var In=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},vM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),mc=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),_M=(e,t=1)=>`rgba(${e.join(",")},${t})`,Pf=class{constructor(){this.settings={...Za},this.mode="mineral-five-flat-bands",this.rendererName="canvas-illustration",this.clock=0,this.lastElapsed=null,this.count=5,this.particleCount=0}grain(t,n){if(this.paper?.width===Math.ceil(t)&&this.paper?.height===Math.ceil(n))return this.paper;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/16;a++){let r=In(a+43)*t,o=In(a+971)*n,l=.4+In(a+16)*1.6;s.fillStyle=a%3===0?"rgba(17,46,65,.34)":"rgba(217,222,194,.28)",s.fillRect(r,o,l,.45+l*In(a+136))}for(let a=0;a<t*n/1100;a++){let r=In(a+727)*t,o=In(a+148)*n;for(let l=0;l<9;l++)s.fillStyle=l%2?"rgba(21,62,77,.12)":"rgba(208,215,185,.15)",s.fillRect(r+(In(a*19+l)-.5)*13,o+(In(a*23+l+74)-.5)*10,.7+In(l+a)*2,.6+In(l+a+7)*1.8)}return this.paper=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed*4;let o=i*.405,l=i-o,c=this.clock,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=vM(a.waterColor),f=vM(a.threadColor),p=[d,mc(d,[88,135,162],.57),mc(d,f,.24),mc(d,f,.57),f].map(m=>mc(m,[17,45,59],h*.63+s.cloud*.055)),x=[0,.075,.225,.445,.74],S=[0,.018,-.035,-.075,-.12];t.save();for(let m=0;m<5;m++){let u=Math.sin(c*.7+m*1.6)*l*.008,g=o+l*Math.pow(x[m],1/a.height),_=l*S[m]*(.5+a.length*.5),y=(m%2?1:-1)*l*.012*a.transparency,M=g-_*.5+u,T=g+_*.5+u,R=l*(.012+m*.009)*a.height*(1+s.wind*.2),U=b=>{let L=b/n,O=L*(6.5+a.length*1.3);return M+(T-M)*L+y*Math.sin(L*3)+R*(Math.sin(O-c*1.4+m*1.35)+.22*Math.sin(O*2.1+c*.8-m*.6))};t.beginPath(),t.moveTo(-8,U(-8));for(let b=0;b<=n+8;b+=6)t.lineTo(b,U(b));t.lineTo(n+8,i+8),t.lineTo(-8,i+8),t.closePath(),t.fillStyle=_M(p[m]),t.fill(),t.save(),t.clip(),t.globalCompositeOperation="soft-light",t.globalAlpha=Math.min(1,a.detail*.65),t.drawImage(this.grain(n,l+30),Math.sin(m*2.4)*3,o-20+m*2,n,l+30),t.restore(),t.save(),t.clip();let A=Math.round(n*l/2600*a.density/50);for(let b=0;b<A;b++){let L=In(b+m*523)*n,O=o+In(b+m*922+48)*l;t.fillStyle=_M(mc(p[m],[193,206,179],.24),.16);let H=1+In(b+683)*3;t.fillRect(L,O,H,1+In(b+19)*5)}t.restore()}t.restore()}dispose(){this.paper=null}};var Bf=[{key:"density",label:"\u6CE2\u7EB9\u5BC6\u5EA6",min:18,max:80,step:1,value:48,unit:""},{key:"width",label:"\u91D1\u7EBF\u7C97\u7EC6",min:.04,max:1,step:.01,value:.55},{key:"spectrum",label:"\u661F\u8292\u6570\u91CF",min:0,max:1,step:.05,value:.7},{key:"saturation",label:"\u7EB8\u9762\u9897\u7C92",min:0,max:1,step:.05,value:.9},{key:"height",label:"\u6CE2\u7EB9\u8D77\u4F0F",min:.35,max:2,step:.05,value:1.1},{key:"length",label:"\u6CE2\u7EB9\u5C3A\u5EA6",min:.6,max:1.8,step:.05,value:.9},{key:"speed",label:"\u6D41\u52A8\u901F\u5EA6",min:0,max:1.5,step:.05,value:1}],Ka={...Object.fromEntries(Bf.map(e=>[e.key,e.value])),lineColor:"#c4a364",baseColor:"#154579"},Vg="quiet-sea-gold-ink-v1";function yM(){try{let e=JSON.parse(localStorage.getItem(Vg)||"null");if(!e||typeof e!="object")return{...Ka};let t=Object.fromEntries(Bf.map(n=>[n.key,typeof e[n.key]=="number"&&Number.isFinite(e[n.key])?Math.max(n.min,Math.min(n.max,e[n.key])):n.value]));for(let n of["lineColor","baseColor"])t[n]=typeof e[n]=="string"&&/^#[0-9a-f]{6}$/i.test(e[n])?e[n]:Ka[n];return t}catch{return{...Ka}}}var Je=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},xM=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),MM=(e,t,n)=>e.map((i,s)=>Math.round(i+(t[s]-i)*n)),zf=class{constructor(){this.mode="gold-ink-illustration",this.settings={...Ka},this.clock=0,this.lastElapsed=null,this.rendererName="canvas-illustration"}paper(t,n){if(this.paperLayer?.width===Math.ceil(t)&&this.paperLayer?.height===Math.ceil(n))return this.paperLayer;let i=document.createElement("canvas");i.width=Math.ceil(t),i.height=Math.ceil(n);let s=i.getContext("2d");for(let a=0;a<t*n/13;a++){let r=Je(a+23)*t,o=Je(a+492)*n,l=.3+Je(a+89)*1.35;s.fillStyle=a%2===0?"rgba(244,232,200,.27)":"rgba(0,5,23,.32)",s.fillRect(r,o,l,l*(.5+Je(a+172)))}for(let a=0;a<t*n/230;a++){let r=Je(a+715)*t,o=Je(a+399)*n;s.strokeStyle=a%3===0?"rgba(230,221,191,.2)":"rgba(0,8,34,.19)",s.lineWidth=.35+Je(a+17)*.55,s.beginPath(),s.moveTo(r,o),s.lineTo(r+1+Je(a+192)*5,o+(Je(a+76)-.5)*2),s.stroke()}return this.paperLayer=i,i}draw(t,n,i,s){let a=this.settings,r=this.lastElapsed===null?0:Math.max(0,Math.min(.1,s.elapsed-this.lastElapsed));this.lastElapsed=s.elapsed,this.clock+=r*a.speed;let o=this.clock,l=i*.405,c=i-l,h=Math.max(0,Math.min(1,(s.time-.55)/.43)),d=MM(xM(a.baseColor),[5,22,52],h*.53),f=MM(xM(a.lineColor),[204,170,96],h*.2),p=(T=1)=>`rgba(${f.join(",")},${T})`,x=T=>l+Math.min(31,c*.048)*a.height*(Math.sin(T/Math.max(400,n)*9+o*.14)+.38*Math.sin(T/Math.max(400,n)*19-.7))+Math.sin(T*.075)*.65,S=[{x:n*.29,y:l+c*.79,rx:Math.min(145,n*.15),ry:c*.071,seed:21},{x:n*.8,y:l+c*.4,rx:Math.min(75,n*.09),ry:c*.037,seed:83}],m=(T,R)=>{for(let U of S){let A=(T-U.x)/U.rx,b=(R-U.y)/U.ry,L=A*A+b*b,O=(2.65+.13*Math.sin(o*.2+U.seed))*Math.exp(-L*.65),H=Math.cos(O),V=Math.sin(O);T=U.x+(A*H-b*V)*U.rx,R=U.y+(A*V+b*H)*U.ry}return[T,R]},u=(T,R)=>{if(T.length<2)return;let U=T.map((A,b)=>{let L=T[Math.max(0,b-1)],O=T[Math.min(T.length-1,b+1)],H=O[0]-L[0],V=O[1]-L[1],K=Math.hypot(H,V)||1;return[-V/K,H/K]});t.fillStyle=p(R),t.beginPath();for(let A=0;A<T.length;A++){let[b,L,O]=T[A],[H,V]=U[A];A===0?t.moveTo(b+H*O,L+V*O):t.lineTo(b+H*O,L+V*O)}for(let A=T.length-1;A>=0;A--){let[b,L,O]=T[A],[H,V]=U[A];t.lineTo(b-H*O,L-V*O)}t.closePath(),t.fill()},g=(T,R)=>{let U=(T-n*.5)/Math.max(500,n)*8/a.length,A=Math.min(.145,.105*a.height*(1+s.wind*.2)),b=c*A*(.35+.65*R),L=R*3.2+.3*Math.sin(R*4);return x(T)+R*(i-x(T))+b*(Math.sin(U+o*.28+L)+.32*Math.sin(U*1.65-o*.17-R*2)+.09*Math.sin(U*5.7+R*8+o*.19))};t.save(),t.beginPath(),t.moveTo(0,x(0));for(let T=0;T<=n+8;T+=5)t.lineTo(T,x(T));t.lineTo(n,i),t.lineTo(0,i),t.closePath(),t.clip(),t.fillStyle=`rgb(${d.join(",")})`,t.fillRect(0,l-90,n,c+90);let _=Math.round(a.density);for(let T=-2;T<_+3;T++){let R=(T+.8*Je(T+75))/_,U=Je(T+153)*6.283,A=(.4+Je(T+941)*.33)*(1-s.cloud*.12),b=(.45+a.width*2.15)*(.6+.4*Math.max(0,R))*(.6+Je(T+623)),L=V=>g(V,R)+Math.sin(V*.1+U)*.65+Math.sin(V*.43+T)*.32,O=[],H=()=>{if(O.length<2){O=[];return}u(O,A*(.5+.5*Je(O[0][0]+T*331))),O=[]};for(let V=-8;V<=n+8;V+=3){let K=Math.floor((V+8)/Math.max(13,n/49));if(Je(T*137+K)>.82){H();continue}let J=.05+1.35*Math.pow(.5+.5*Math.sin(V*.023+U),2.1)+.32*Je(Math.floor(V/3)+T*739),[nt,X]=m(V,L(V));O.push([nt,X,Math.max(.08,b*J*.5)])}H()}let y=Math.round(a.spectrum*n*c/10500);for(let T=0;T<y;T++){let R=(.02+.96*Je(T+1923))*n,U=.025+.95*Je(T+836),[A,b]=m(R,g(R,U)),L=(2.2+Je(T+418)*4.2)*(.65+.35*U),O=.78+.15*Math.sin(o*.65+T*3.7);t.fillStyle=p(O),t.beginPath(),t.moveTo(A,b-L*1.5),t.quadraticCurveTo(A+L*.2,b-L*.18,A+L*.75,b),t.quadraticCurveTo(A+L*.17,b+L*.2,A,b+L*1.5),t.quadraticCurveTo(A-L*.2,b+L*.2,A-L*.75,b),t.quadraticCurveTo(A-L*.18,b-L*.2,A,b-L*1.5),t.fill(),T%4===0&&(t.fillStyle=p(.45),t.fillRect(A+L*1.6,b+L,1,1))}let M=[];for(let T=0;T<=n+3;T+=3){if(Je(Math.floor(T/19)+319)>.9){u(M,.8),M=[];continue}let R=.25+1.1*Math.pow(.5+.5*Math.sin(T*.028+.8),1.6);M.push([T,x(T)+.7,(.6+a.width*1.4)*R])}u(M,.8),t.save(),t.globalAlpha=a.saturation,t.globalCompositeOperation="soft-light",t.drawImage(this.paper(n,c+90),0,l-90,n,c+90),t.restore(),t.restore()}dispose(){this.paperLayer=null}};var qC=["\u8D5B\u7490\u7490","\u526A\u7EB8","\u5CA9\u5F69","\u91D1\u7EBF","\u50CF\u7D20"],YC=[{time:.1,label:"07:10",light:"sun"},{time:.32,label:"14:17",light:"sun"},{time:.51,label:"18:27",light:"sun"},{time:.81,label:"21:46",light:"moon"},{time:1,label:"23:30",light:"moon"}],Ff=qC.map((e,t)=>({title:e,works:YC.map((n,i)=>({...n,id:`sea-${t+1}-${i+1}`,title:`\u793A\u4F8B\u4F5C\u54C1 ${String(i+1).padStart(2,"0")}`,summary:"\u8FD9\u91CC\u5C06\u5C55\u793A\u8FD9\u4EF6\u4F5C\u54C1\u7684\u5C01\u9762\u3001\u7B80\u4ECB\u4E0E\u6848\u4F8B\u8FC7\u7A0B\u3002",sections:[{title:"\u9879\u76EE\u80CC\u666F",text:"\u4ECB\u7ECD\u9879\u76EE\u7684\u8D77\u70B9\u3001\u76EE\u6807\u4E0E\u53D7\u4F17\u3002"},{title:"\u8BBE\u8BA1\u8FC7\u7A0B",text:"\u653E\u5165\u8349\u56FE\u3001\u8FED\u4EE3\u5BF9\u6BD4\u548C\u5173\u952E\u8BBE\u8BA1\u51B3\u5B9A\u3002"},{title:"\u6700\u7EC8\u5448\u73B0",text:"\u5C55\u793A\u6210\u54C1\u3001\u4F60\u7684\u8D1F\u8D23\u8303\u56F4\u4E0E\u9879\u76EE\u6210\u679C\u3002"}]}))}));var bM=[{id:"cel",top:"#246f91",bottom:"#092d50",ink:"#90d9d8",accent:"#d5ebcc"},{id:"paper",top:"#438f9e",bottom:"#153e57",ink:"#a3d5cb",accent:"#d4e5cf"},{id:"mineral",top:"#427e87",bottom:"#173b4c",ink:"#8cb8a9",accent:"#c0cab0"},{id:"gold",top:"#173e65",bottom:"#091b36",ink:"#c5aa71",accent:"#e4c990"},{id:"pixel",top:"#236980",bottom:"#102d4c",ink:"#75c6c7",accent:"#e5d4a0"}];function ZC(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function SM(e,t,n){let i=e.parentElement.getBoundingClientRect();if(!i.width||!i.height)return;let s=Math.min(devicePixelRatio||1,1.5);e.width=Math.ceil(i.width*s),e.height=Math.ceil(i.height*s);let a=e.getContext("2d"),r=1440,o=1e3;a.scale(e.width/r,e.height/o);let l=bM[t],c=ZC(1937+t*83),h=(S,m=1)=>{a.fillStyle=S,a.globalAlpha=m},d=(S,m,u=1)=>{h(m,u),a.beginPath(),S.forEach(([g,_],y)=>y?a.lineTo(g,_):a.moveTo(g,_)),a.closePath(),a.fill()},f=(S,m,u,g,_=0)=>{h(u,g),a.beginPath(),a.moveTo(-20,o+20);for(let y=-20;y<=r+20;y+=8)a.lineTo(y,S+Math.sin(y*.004+_)*m+Math.sin(y*.009+_)*m*.2);a.lineTo(r+20,o+20),a.closePath(),a.fill()};if(t===0){h(l.bottom),a.fillRect(0,0,r,o),f(-80,40,l.top,1,1),f(230,60,"#1b587b",1,2),f(530,90,"#17496a",1,4),f(810,65,"#103a59",1,1);for(let S=0;S<6;S++){let m=-260+S*330;d([[m,-20],[m+70,-20],[m+410,o],[m+190,o]],l.ink,.045)}for(let S=0;S<25;S++){let m=c()*r,u=c()*o;m>330&&m<1270&&u>150&&u<750||d([[m,u],[m+35,u-5],[m+80,u+2],[m+48,u+7],[m+15,u+5]],l.accent,.15)}}else if(t===1){h(l.top),a.fillRect(0,0,r,o),["#3c8394","#357589","#2e687e","#275b72","#204e65","#193f56"].forEach((m,u)=>{let g=110+u*155;a.save(),a.shadowColor="#092b4266",a.shadowBlur=20,a.shadowOffsetY=-9,f(g,58+u*9,m,1,u*.9),a.restore(),a.beginPath();for(let _=-20;_<=r+20;_+=8){let y=g+Math.sin(_*.004+u*.9)*(58+u*9)+Math.sin(_*.009+u*.9)*(58+u*9)*.2;_===-20?a.moveTo(_,y):a.lineTo(_,y)}a.strokeStyle="#b5dcd0",a.globalAlpha=.2,a.lineWidth=1.5,a.stroke()});for(let m of[-1,1])for(let u=0;u<4;u++){a.save(),a.translate(m===1?r:0,o),a.scale(m===1?-1:1,1);let g=20+u*38,_=400+u*95;h(u%2?"#427d83":"#326975",.65),a.beginPath(),a.moveTo(g+40,0),a.bezierCurveTo(g+85,-180,g-25,-_*.65,g+55,-_),a.bezierCurveTo(g-70,-_*.68,g+30,-150,g,0),a.fill(),a.restore()}}else if(t===2){h(l.top),a.fillRect(0,0,r,o),["#3b727b","#34626d","#295561","#244954","#1c3c4b"].forEach((S,m)=>f(120+m*195,35+m*7,S,1,m*1.6));for(let S=0;S<23e3;S++){let m=c()*r,u=c()*o,g=.4+c()*1.5;h(S%3?"#c2d0bb":"#061f36",.025+c()*.08),a.fillRect(m,u,g,g)}for(let S=0;S<70;S++){let m=c()*r,u=c()*o;h("#adc7b5",.025),a.beginPath(),a.ellipse(m,u,8+c()*30,2+c()*9,c()*3,0,Math.PI*2),a.fill()}}else if(t===3){let S=a.createLinearGradient(0,0,0,o);S.addColorStop(0,l.top),S.addColorStop(1,l.bottom),h(S),a.fillRect(0,0,r,o);for(let m=0;m<49;m++){let u=-90+m*27;a.beginPath();for(let g=-10;g<=r+10;g+=6){let _=u+Math.sin(g*.004+m*.065)*60+Math.sin(g*.008+m*.08)*17;g===-10?a.moveTo(g,_):a.lineTo(g,_)}a.strokeStyle=l.ink,a.globalAlpha=.07+m%4*.018,a.lineWidth=m%5===0?1.2:.65,a.setLineDash([80+m*3,9,27,5]),a.lineDashOffset=m*19,a.stroke()}a.setLineDash([]);for(let m=0;m<16e3;m++)h(m%2?"#dfcfa4":"#071a31",.045),a.fillRect(c()*r,c()*o,1,1);for(let m=0;m<23;m++){let u=c()*r,g=c()*o;if(u>300&&u<1300&&g>120&&g<760)continue;let _=2+c()*3;d([[u,g-_*2],[u+_*.3,g-_*.3],[u+_,g],[u+_*.3,g+_*.3],[u,g+_*2],[u-_*.3,g+_*.3],[u-_,g],[u-_*.3,g-_*.3]],l.accent,.35)}}else{h(l.top),a.fillRect(0,0,r,o);let S=8;["#205a73","#1d4d67","#183f5b","#14344f","#102b46"].forEach((u,g)=>{h(u);for(let _=0;_<r;_+=S){let y=Math.round((130+g*185+Math.sin(_*.004+g)*40)/S)*S;a.fillRect(_,y,S,o-y)}});for(let u=0;u<7;u++){h(l.ink,.045);for(let g=0;g<o;g+=S){let _=Math.round((u*270-240+g*.3)/S)*S;a.fillRect(_,g,S*(5+Math.floor(g/200)),S)}}for(let u=0;u<160;u++){let g=Math.floor(c()*r/S)*S,_=Math.floor(c()*o/S)*S;g>300&&g<1300&&_>150&&_<760||(h(u%6?l.ink:l.accent,.08+c()*.2),a.fillRect(g,_,S*(1+Math.floor(c()*4)),S))}}let p=a.createLinearGradient(0,0,0,o);p.addColorStop(0,"#061b3000"),p.addColorStop(.48,"#061b3018"),p.addColorStop(1,"#061b3045"),h(p),a.fillRect(0,0,r,o);let x=Math.max(0,Math.min(1,(n-.52)/.25));h("#061329",x*.4),a.fillRect(0,0,r,o),a.globalAlpha=1}function EM(e){let t=[0,1].map(()=>{let o=document.createElement("canvas");return o.setAttribute("aria-hidden","true"),e.append(o),o}),n=0,i=-1,s=.1,a=0,r=new ResizeObserver(()=>{cancelAnimationFrame(a),a=requestAnimationFrame(()=>{i>=0&&SM(t[n],i,s)})});return r.observe(e),{setTheme(o,l){if(o===i&&Math.abs(l-s)<.025)return;i=o,s=l;let c=1-n;SM(t[c],i,s),t[c].classList.add("is-current"),t[n].classList.remove("is-current"),n=c,e.dataset.theme=bM[i].id},dispose(){r.disconnect(),cancelAnimationFrame(a),t.forEach(o=>o.remove())}}}function TM(e,{setSea:t,setTime:n}){let i=e.querySelector("#world"),s=document.createElement("div");s.className="sea-depth";let a=document.createElement("div");a.className="dive-underwater",a.setAttribute("aria-hidden","true"),e.insertBefore(s,i),s.append(i,a);let r=document.createElement("div");r.className="portfolio-ui",r.innerHTML=`
    <button class="work-light" type="button" aria-label="\u4E0B\u6F5C\u67E5\u770B\u4F5C\u54C1" hidden></button>
    <section class="dive-view" aria-label="\u4F5C\u54C1\u8BE6\u60C5" inert>
      <button type="button" class="dive-surface" aria-label="\u4E0A\u6D6E">\u2191 <span>\u4E0A\u6D6E</span></button>
      <article class="dive-story" tabindex="0"></article>
      <figure class="dive-display" aria-label="\u4F5C\u54C1\u5C55\u793A" tabindex="0"></figure>
      <nav class="dive-dial" aria-label="\u672C\u677F\u5757\u4F5C\u54C1"><div class="dive-dial-face"></div></nav>
      <div class="dive-slider" id="portfolio-sea" role="slider" tabindex="0" aria-valuemin="1" aria-valuemax="5" aria-valuenow="1" aria-label="\u5207\u6362\u4F5C\u54C1\u677F\u5757"><span class="dive-slider-handle" aria-hidden="true"></span><div class="dive-slider-labels" aria-hidden="true"></div></div>
    </section>`,e.append(r);let o=C=>r.querySelector(C),l=o(".work-light"),c=o(".dive-view"),h=EM(a),d=o(".dive-story"),f=o(".dive-display"),p=o(".dive-dial-face"),x=o(".dive-surface"),S=o("#portfolio-sea"),m=Ff.map(()=>0),u=[...e.children].filter(C=>C!==r),g=new AbortController,_=g.signal,y=0,M=0,T=!1,R=null,U=0,A=0,b=0,L=0,O=()=>Ff[y],H=()=>O().works[M];function V(C,Mt=!0){M=C,m[y]=C,Mt&&n(H().time),te()}function K(C,Mt){y!==C&&(y=C,M=m[y],n(H().time),te()),Mt&&t(C)}let J=-1,nt=0,X=0,mt=.57,yt=(C,Mt)=>(C%Mt+Mt)%Mt,dt=(C,Mt)=>yt(C+Mt/2,Mt)-Mt/2,Zt=matchMedia("(prefers-reduced-motion: reduce)");function Gt(){let C=p.children.length,Mt=Math.min(1.46,C*mt/2);[...p.children].forEach((bt,wt)=>{let _t=dt(wt-nt,C)*mt,Kt=Math.max(0,Math.min(1,(Mt-Math.abs(_t))/.24));bt.style.left=86*Math.cos(_t)+"%",bt.style.top=50+43*Math.sin(_t)+"%",bt.style.setProperty("--tick-visibility",String(Kt)),bt.style.visibility=Kt<=.001?"hidden":"visible",bt.tabIndex=Kt<=.001?-1:0})}function ye(){let C=O().works,Mt=C.length;cancelAnimationFrame(X),J!==y&&(J=y,nt=M,p.replaceChildren(...C.map((Ht,Xt)=>{let ne=document.createElement("button");return ne.type="button",ne.textContent=Ht.label,ne.setAttribute("aria-label",Ht.label+" "+Ht.title),ne.onclick=()=>V(Xt),ne}))),[...p.children].forEach((Ht,Xt)=>Ht.setAttribute("aria-pressed",String(Xt===M)));let bt=nt,wt=dt(M-bt,Mt);if(!T||Zt.matches||Math.abs(wt)<.001){nt=bt+wt,Gt();return}let _t=performance.now(),Kt=380+Math.abs(wt)*210;function Tt(Ht){let Xt=Math.min(1,(Ht-_t)/Kt),ne=Xt*Xt*(3-2*Xt);nt=bt+wt*ne,Gt(),Xt<1&&(X=requestAnimationFrame(Tt))}X=requestAnimationFrame(Tt)}function te(){let C=H();h.setTheme(y,C.time);let Mt=document.createElement("h1");Mt.textContent=C.title;let bt=document.createElement("p");bt.className="dive-kicker",bt.textContent=O().title+" \xB7 "+C.label+" \xB7 \u793A\u4F8B\u5185\u5BB9";let wt=document.createElement("p");wt.textContent=C.summary;let _t=document.createElement("div");if(_t.className="dive-cover",C.cover){let Kt=document.createElement("img");Kt.src=C.cover,Kt.alt=C.title,_t.append(Kt)}else _t.textContent="\u4F5C\u54C1\u5C01\u9762\u5360\u4F4D";d.replaceChildren(bt,Mt,wt),f.replaceChildren(_t),f.scrollTop=0;for(let Kt of C.sections){let Tt=document.createElement("section"),Ht=document.createElement("h2"),Xt=document.createElement("p");Ht.textContent=Kt.title,Xt.textContent=Kt.text,Tt.append(Ht,Xt),d.append(Tt)}d.scrollTop=0,ye(),S.setAttribute("aria-valuenow",String(y+1)),S.setAttribute("aria-valuetext",O().title),S.style.setProperty("--stop",String(y))}function $(C){if(C!==T){T=C,A=0,L=performance.now()+1550,e.classList.toggle("is-dived",C),c.inert=!C;for(let Mt of u)Mt.inert=C;l.inert=C,C?(d.scrollTop=0,x.focus({preventScroll:!0})):(n(H().time),l.hidden=!1,l.focus({preventScroll:!0}))}}function it(){R&&V(R.index),$(!0)}l.onclick=it,x.onclick=()=>$(!1),o(".dive-slider-labels").replaceChildren(...Ff.map(C=>{let Mt=document.createElement("span");return Mt.textContent=C.title,Mt}));let zt=null;function Pt(C){let Mt=S.getBoundingClientRect(),bt=Math.max(0,Math.min(4,Math.floor((C.clientX-Mt.left)/Mt.width*5)));bt!==y&&K(bt,!0)}S.addEventListener("pointerdown",C=>{C.button===0&&(zt=C.pointerId,S.setPointerCapture(zt),S.focus({preventScroll:!0}),Pt(C))},{signal:_}),S.addEventListener("pointermove",C=>{C.pointerId===zt&&Pt(C)},{signal:_}),S.addEventListener("lostpointercapture",()=>{zt=null},{signal:_}),S.addEventListener("keydown",C=>{let Mt={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,Home:-4,End:4};C.key in Mt&&(C.preventDefault(),K(Math.max(0,Math.min(4,y+Mt[C.key])),!0))},{signal:_});function Qt(C){let Mt=p.getBoundingClientRect();return Math.atan2(C.clientY-Mt.top-Mt.height/2,Math.max(1,C.clientX-Mt.left))}let Ue=null;return p.addEventListener("pointerdown",C=>{C.button!==0||C.target.closest("button")||(Ue={pointer:C.pointerId,angle:Qt(C),work:M},p.setPointerCapture(C.pointerId))},{signal:_}),p.addEventListener("pointermove",C=>{if(Ue?.pointer!==C.pointerId)return;let Mt=Math.round((Ue.angle-Qt(C))/mt),bt=yt(Ue.work+Mt,O().works.length);bt!==M&&V(bt)},{signal:_}),p.addEventListener("lostpointercapture",()=>{Ue=null},{signal:_}),p.addEventListener("wheel",C=>{if(C.preventDefault(),C.stopPropagation(),performance.now()<L)return;let Mt=O().works.length;V((M+Math.sign(C.deltaY||C.deltaX)+Mt)%Mt),L=performance.now()+220},{passive:!1,signal:_}),p.addEventListener("keydown",C=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(C.key))return;C.preventDefault(),C.stopPropagation();let Mt=O().works.length,bt=["ArrowRight","ArrowDown"].includes(C.key)?1:-1;V((M+bt+Mt)%Mt),p.querySelector('[aria-pressed="true"]')?.focus()},{signal:_}),e.addEventListener("wheel",C=>{if(e.querySelector("dialog[open]")||C.shiftKey||Math.abs(C.deltaX)>Math.abs(C.deltaY))return;let Mt=Math.sign(C.deltaY);if(!Mt||performance.now()<L)return;if(T&&Mt<0&&(C.target.closest(".dive-display")?f:d).scrollTop>2){A=0;return}if(T&&Mt>0||!T&&Mt<0)return;C.preventDefault();let bt=performance.now();(bt-b>320||Math.sign(A)!==Mt)&&(A=0),b=bt,A+=C.deltaY*(C.deltaMode===1?16:C.deltaMode===2?innerHeight:1),Math.abs(A)>125&&(T?$(!1):it())},{passive:!1,signal:_}),e.addEventListener("keydown",C=>{T&&(C.key==="Escape"&&(C.preventDefault(),$(!1)),C.key.startsWith("Arrow")&&C.stopPropagation())},{signal:_}),te(),{syncSea(C){K(C,!1)},update({time:C,sun:Mt,moon:bt,scale:wt,horizon:_t}){U=C;let Kt=bt.y<_t&&C>.58?"moon":"sun",Tt=Kt==="sun"?Mt:bt;if(R=O().works.map((Xt,ne)=>({entry:Xt,index:ne})).filter(({entry:Xt})=>Xt.light===Kt).reduce((Xt,ne)=>!Xt||Math.abs(ne.entry.time-U)<Math.abs(Xt.entry.time-U)?ne:Xt,null),l.hidden=T||!R||Tt.y>_t,!l.hidden){l.style.transform=`translate3d(${Tt.x*wt}px,${Tt.y*wt}px,0)`;let Xt=R.entry.title+" \xB7 \u4E0B\u6F5C";l.getAttribute("aria-label")!==Xt&&(l.setAttribute("aria-label",Xt),l.title=Xt)}},dispose(){cancelAnimationFrame(X),h.dispose(),g.abort();for(let C of u)C.inert=!1;s.before(i),s.remove(),r.remove()}}}function AM(e,t,n,i){"use strict";let s=document.querySelector("#world"),a=s.getContext("2d",{alpha:!1}),r=v=>document.querySelector(v),o=Math.PI*2,l=(v,N=0,I=1)=>Math.max(N,Math.min(I,v)),c=(v,N,I)=>v+(N-v)*I,h=(v,N,I)=>{let G=l((I-v)/(N-v));return G*G*(3-2*G)},d=v=>{let N=Math.sin(v*127.1+311.7)*43758.5453;return N-Math.floor(N)},f=v=>v.match(/\w\w/g).map(N=>parseInt(N,16)),p=(v,N,I)=>v.map((G,F)=>c(G,N[F],I)),x=(v,N=1)=>`rgba(${v.map(Math.round).join(",")},${N})`,S=(v,N,I)=>p(f(v),f(N),l(I)),m=[{name:"\u8D5B\u7490\u7490",description:"\u5149\u843D\u5728\u6D6A\u5C16\uFF0C\u6D77\u6709\u4E86\u547C\u5438\u3002"},{name:"\u526A\u7EB8",description:"\u628A\u4E00\u7247\u6D77\uFF0C\u6298\u8FDB\u6E29\u67D4\u7684\u7EB8\u91CC\u3002"},{name:"\u5CA9\u5F69",description:"\u4E94\u91CD\u77F3\u9752\uFF0C\u5C42\u5C42\u63A8\u8FDC\u4E00\u7247\u6D77\u3002"},{name:"\u91D1\u7EBF",description:"\u91D1\u8272\u7EC6\u6D6A\uFF0C\u628A\u661F\u5149\u5199\u8FDB\u6DF1\u84DD\u3002"},{name:"\u50CF\u7D20",description:"\u628A\u65E5\u5149\u62C6\u6210\u65B9\u5757\uFF0C\u968F\u6CE2\u4E00\u683C\u683C\u95EA\u70C1\u3002"}],u=[{name:"\u6674\u5929",cloud:0,wind:.12,rain:0},{name:"\u9634\u5929",cloud:.7,wind:.32,rain:0},{name:"\u5C0F\u96E8",cloud:.65,wind:.38,rain:.24},{name:"\u4E2D\u96E8",cloud:.86,wind:.65,rain:.63},{name:"\u96F7\u9635\u96E8",cloud:1,wind:1,rain:1}],g=['<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m0-15.6-2 2M6.2 17.8l-2 2"/>','<path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 9a4.5 4.5 0 0 0-1 9Z"/>','<path d="M6 15h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 7a4 4 0 0 0-2 8Zm2 4-1 2m9-2-1 2"/>','<path d="M6 14h12a3.5 3.5 0 0 0 .5-7A5.5 5.5 0 0 0 8 6a4 4 0 0 0-2 8Zm1 3-2 4m8-4-2 4m8-4-2 4"/>','<path d="M6 14H5a3.5 3.5 0 0 1 0-7 5.5 5.5 0 0 1 10.5-1A4 4 0 0 1 20 13m-9-1-4 6h5l-3 5m9-7-2 4"/>'],_=v=>`<svg viewBox="0 0 24 24" aria-hidden="true">${g[v]}</svg>`,y=matchMedia("(prefers-reduced-motion: reduce)").matches,M={style:0,from:0,to:0,transition:1,direction:1,time:0,targetTime:0,weather:0,cloud:0,wind:.12,rain:0,elapsed:0,paused:y,flash:0},T=1440,R=900,U=1,A=0,b=-1,L=!1,O=[document.createElement("canvas"),document.createElement("canvas")],H=O.map(v=>v.getContext("2d")),V=document.createElement("canvas"),K=V.getContext("2d"),J=document.createElement("canvas"),nt=J.getContext("2d"),X=1;function mt(){let v=innerWidth,N=innerHeight;U=Math.min(devicePixelRatio||1,1.65),X=N/R,T=v/X;for(let I of[s,...O,V,J])I.width=Math.round(v*U),I.height=Math.round(N*U);document.documentElement.style.setProperty("--cord-length",v<700?"89px":"105px"),b=-1}let yt=(v,N=!0)=>{v.setTransform(1,0,0,1,0,0),N&&v.clearRect(0,0,v.canvas.width,v.canvas.height),v.setTransform(X*U,0,0,X*U,0,0)},dt=365,Zt=v=>{let N=c(-390,R+460,M.time);return(1-h(N-240,N+240,v))*h(.37,.77,M.time)},Gt=(v,N,I,G,F)=>{let W=M.time,ut=p(f(v),f(N),h(0,.27,W));return ut=p(ut,f(I),h(.35,.66,W)),p(ut,f(G),Zt(F))},ye=19;function te(v){let G=(M.time<=.59?Math.PI*M.time/.59:Math.PI+Math.PI/2*(M.time-.59)/.41000000000000003)+(v?Math.PI:0),F=Math.min(T*.37,240),W=Math.sin(G);return{x:T/2-F*Math.cos(G),y:dt-9-F*W,elevation:W}}function $(v,N=!1){let I,G,F;if(N)I=f("101f38"),G=f("2b4961"),F=f("6b8190");else{let rt=h(0,.26,M.time),vt=h(.38,.64,M.time);I=p(S("507da6","2673ad",rt),f("344c75"),vt),G=p(S("a2bdcd","77b6dc",rt),f("a995ac"),vt),F=p(S("f0c7a2","d3e9eb",rt),f("f0a479"),vt)}let W=M.cloud*.5;I=p(I,f(N?"111c2a":"435569"),W),G=p(G,f(N?"293846":"82919b"),W),F=p(F,f(N?"4d5a65":"b0b9b8"),W);let ut=v.createLinearGradient(0,0,0,dt+44);if(ut.addColorStop(0,x(I)),ut.addColorStop(.61,x(G)),ut.addColorStop(1,x(F)),v.fillStyle=ut,v.fillRect(0,0,T,R),v.save(),v.beginPath(),v.rect(0,0,T,dt),v.clip(),N){v.fillStyle="#d7e7df";for(let Rt=0;Rt<75;Rt++){let Vt=d(Rt+40)*T,me=30+d(Rt+190)*285;v.globalAlpha=(.25+.5*d(Rt+150))*(1-M.cloud)*(.8+.2*Math.sin(M.elapsed*.4+Rt)),v.beginPath(),v.arc(Vt,me,.5+d(Rt+23)*.8,0,o),v.fill()}v.globalAlpha=1;let{x:rt,y:vt}=te(!0),Lt=ye,Nt=h(-Lt,4,dt-vt)*(1-M.cloud*.94),at=v.createRadialGradient(rt,vt,Lt*.5,rt,vt,118);at.addColorStop(0,x([227,241,255],Nt*.48)),at.addColorStop(.16,x([211,232,255],Nt*.33)),at.addColorStop(.38,x([170,210,249],Nt*.13)),at.addColorStop(.7,x([154,194,243],Nt*.035)),at.addColorStop(1,x([154,194,243],0)),v.fillStyle=at,v.fillRect(rt-118,vt-118,236,236);let Dt=v.createRadialGradient(rt-5,vt-6,2,rt,vt,Lt);Dt.addColorStop(0,x([255,255,241],Nt)),Dt.addColorStop(.76,x([234,244,246],Nt)),Dt.addColorStop(1,x([191,214,231],Nt)),v.beginPath(),v.arc(rt,vt,Lt,0,o),v.fillStyle=Dt,v.fill()}else{let{x:rt,y:vt,elevation:Lt}=te(!1),Nt=Math.max(0,Lt),at=ye,Dt=h(-at,4,dt-vt)*(1-M.cloud*.94),Rt=Dt*(.55+.45*Nt),Vt=p(f(M.time<.33?"ffaf6b":"ff8652"),f("fff3d0"),Nt),me=(8.5+(1-Nt)*3)*(17+M.cloud*7),ie=v.createRadialGradient(rt,vt,at*.25,rt,vt,me);ie.addColorStop(0,x(Vt,.62*Rt)),ie.addColorStop(.1,x(Vt,.4*Rt)),ie.addColorStop(.26,x(Vt,.16*Rt)),ie.addColorStop(.46,x(Vt,.04*Rt)),ie.addColorStop(.56,x(Vt,.065*Rt)),ie.addColorStop(.66,x(Vt,.025*Rt)),ie.addColorStop(1,x(Vt,0)),v.fillStyle=ie,v.fillRect(rt-me,vt-me,me*2,me*2);let ze=v.createRadialGradient(rt-1,vt-1,0,rt,vt,at+1);ze.addColorStop(0,x(p(Vt,f("fffefa"),.8),Dt)),ze.addColorStop(.75,x(Vt,Dt)),ze.addColorStop(1,x(Vt,0)),v.fillStyle=ze,v.fillRect(rt-at-2,vt-at-2,2*at+4,2*at+4)}v.restore(),C(v,N)}function it(v,N,I,G){let F=Math.floor(v),W=Math.floor(N),ut=h(0,1,v-F),rt=h(0,1,N-W),vt=(Lt,Nt)=>d((Lt%I+I)%I+Nt*293+G*619);return c(c(vt(F,W),vt(F+1,W),ut),c(vt(F,W+1),vt(F+1,W+1),ut),rt)}let xt=512,zt=152,Pt=[{period:15,vertical:3.1,top:.54,height:.48,speed:.29,stretch:1.12,seed:39},{period:8,vertical:3.7,top:.23,height:.64,speed:.62,stretch:1.3,seed:71},{period:4,vertical:2.8,top:-.18,height:.96,speed:1,stretch:1.62,seed:125}].map((v,N)=>{let I=new Float32Array(xt*zt);for(let F=0;F<zt;F++)for(let W=0;W<xt;W++){let ut=W/xt*v.period,rt=F/zt*v.vertical,vt=ut+(it(ut,rt,v.period,v.seed+18)-.5)*1.4,Lt=rt+(it(ut,rt,v.period,v.seed+39)-.5)*.9,Nt=0;for(let Dt=0;Dt<6;Dt++){let Rt=2**Dt;Nt+=it(vt*Rt,Lt*Rt,v.period*Rt,v.seed+Dt)*.5**Dt*.51}let at=it(ut,rt*.65,v.period,v.seed+8);I[F*xt+W]=Nt*.74+at*.26}let G=[!1,!0].map(()=>{let F=document.createElement("canvas");F.width=xt,F.height=zt;let W=F.getContext("2d");return{canvas:F,context:W,image:W.createImageData(xt,zt),key:-1}});return{...v,index:N,density:I,layers:G}}),Qt=0,Ue=0;function C(v,N){Qt+=(M.elapsed-Ue)*(5+M.wind*19),Ue=M.elapsed;let I=Math.round(M.cloud*18),G=Math.round((1-Math.sin(l(M.time/.66)*Math.PI))*5),F=I/18,W=G/5,ut=I*6+G;for(let rt of Pt){let vt=rt.layers[Number(N)];if(vt.key!==ut){vt.key=ut;let Rt=N?[119,142,173]:p([248,250,251],[250,205,173],W*.68),Vt=N?[21,34,54]:p([144,171,194],[47,61,81],F),me=1-rt.index/2,ie=[.49,.57,.66][rt.index]-F*[.06,.1,.19][rt.index];for(let ze=0;ze<zt;ze++)for(let oe=0;oe<xt;oe++){let he=ze*xt+oe,we=ze/zt,ge=rt.density[he],Ce=rt.density[Math.max(0,ze-5)*xt+(oe+xt-5)%xt],Fe=rt.density[Math.max(0,ze-15)*xt+(oe+xt-14)%xt],le=Math.max(0,Ce-ie)*2.8+Math.max(0,Fe-ie)*2.1,On=l(.95-le-we*.28+(ge-Ce)*1.4-F*.17),Ai=h(0,.16,we)*(1-h(.7,1,we)),la=h(ie-.027,ie+.1,ge)*Ai*(.71+.29*F);for(let Pn=0;Pn<3;Pn++){let Do=c(Vt[Pn],Rt[Pn],On);vt.image.data[he*4+Pn]=c(Do,[163,182,203][Pn],me*(N?.13:.29))}vt.image.data[he*4+3]=255*la}vt.context.putImageData(vt.image,0,0)}let Lt=Math.max(850,T)*rt.stretch,Nt=(Qt*rt.speed+Lt*.31*rt.index)%Lt,at=rt.top*dt,Dt=rt.height*dt;v.drawImage(vt.canvas,Nt-Lt,at,Lt+1,Dt),v.drawImage(vt.canvas,Nt,at,Lt+1,Dt)}}function Mt(v){if($(v),M.time>.37){yt(nt),$(nt,!0),nt.globalCompositeOperation="destination-in";let N=c(-390,R+460,M.time),I=h(.37,.77,M.time),G=nt.createLinearGradient(0,N-240,0,N+240);G.addColorStop(0,`rgba(0,0,0,${I})`),G.addColorStop(1,"rgba(0,0,0,0)"),nt.fillStyle=G,nt.fillRect(0,0,T,R),nt.globalCompositeOperation="source-over",v.drawImage(J,0,0,T,R)}}function bt(v){let N=Math.pow(v/19,1.72);return{i:v,z:N,y:dt+N*(R-dt+100),amp:(1.1+N*21)*(1+M.wind*1.7),length:85+N*430,phase:v*2.394+d(v+8)*2}}function wt(v,N){let I=v/N.length*o+N.phase-M.elapsed*(.25+N.z*.24)*(1+M.wind*.6);return N.y+N.amp*(Math.sin(I)*.65+Math.sin(I*1.9+.8)*.21+Math.sin(I*.41+N.i)*.2)}function _t(v,N,I=0,G=-60,F=T+60){v.beginPath(),v.moveTo(G,wt(G,N)+I);for(let W=G+7;W<F+7;W+=7)v.lineTo(W,wt(W,N)+I)}function Kt(v,N){_t(v,N),v.lineTo(T+70,R+60),v.lineTo(-70,R+60),v.closePath()}function Tt(v,N,I=0){let F=[["c4e1d7","6cabb6","88bcc3","337c93","a5b9c0","668a9f","4b6e85","163950"],["d0e4df","89b7c4","c5e3e7","80afc2","a8bdcb","728fa7","536f85","234157"],["e1eee7","c1d9d8","e0eee9","c3dedf","c7ced8","a1b4c2","344d63","1b344c"],["c7e0df","7cb4c1","b6dae0","64a5b9","aebcc9","7498af","4c7188","1d4058"],["c8e1d9","79b2b9","b9dfdf","589da9","aabbc9","728ca6","4e728a","234155"]][I];return Gt(Ht(p(f(F[0]),f(F[1]),v)),Ht(p(f(F[2]),f(F[3]),v)),Ht(p(f(F[4]),f(F[5]),v)),Ht(p(f(F[6]),f(F[7]),v)),N)}function Ht(v){return v.map(N=>Math.round(l(N,0,255)).toString(16).padStart(2,"0")).join("")}function Xt(v,N=1){return x(Gt("edf3de","e7f4e9","d8ddd2","8daebe",v),N)}function ne(v,N){let I=v.createLinearGradient(0,dt,0,R);I.addColorStop(0,x(Tt(0,dt,N))),I.addColorStop(1,x(Tt(1,R,N))),v.fillStyle=I,v.fillRect(0,dt-2,T,R-dt+2)}function D(v){if(e){e.draw(v,T,R,M);return}let N=M.elapsed,I=M.wind;v.fillStyle=x(Gt("328acb","298bd1","427fac","233f60",dt)),v.fillRect(0,dt-2,T,R-dt+2);for(let G=1;G<=12;G++){let at=function(Vt,me,ie,ze,oe){v.beginPath();for(let he=0;he<=32;he++){let we=he/32,ge=Vt+me*we,Ce=Lt(ge)+ie*Math.pow(Math.sin(we*Math.PI),.7);he?v.lineTo(ge,Ce):v.moveTo(ge,Ce)}for(let he=32;he>=0;he--){let we=he/32,ge=Vt+me*we;v.lineTo(ge,Lt(ge)+(ie+ze)*Math.pow(Math.sin(we*Math.PI),.7))}v.closePath(),v.fillStyle=oe,v.fill()},F=Math.pow(G/12,1.85),W=dt+F*(R-dt+75),ut=(1.8+F*35)*(1+I*1.15),rt=125+F*530,vt=G*2.43-N*(.27+F*.23)*(1+I*.4),Lt=Vt=>W+ut*(Math.sin(Vt/rt*o+vt)*.8+Math.sin(Vt/rt*o*.48+vt*.7)*.28);v.beginPath(),v.moveTo(-80,Lt(-80));for(let Vt=-72;Vt<T+88;Vt+=8)v.lineTo(Vt,Lt(Vt));v.lineTo(T+90,R+100),v.lineTo(-90,R+100),v.closePath();let Nt=p(Gt("338ed0","3195d8","497eab","294b6b",W),Gt("1971b5","1b79bd","315e91","193653",W),.24+F*.5);v.fillStyle=x(Nt),v.fill();let Dt=rt*1.35,Rt=N*(3+F*7);for(let Vt=-2;Vt<T/Dt+2;Vt++){let me=Vt*Dt+G%3*Dt*.29+Rt%Dt;at(me,Dt*.92,5+F*9,6+F*34,x(Gt("185b9b","155da2","294d7d","102a46",W))),G%2===0&&at(me+Dt*.28,Dt*.65,1,3+F*13,x(Gt("65b1dc","66b8e1","8ba6bc","50758e",W)))}if(G%2===1||G<4){let Vt=T*.64+Math.sin(G*1.73)*(.015+F*.09)*T,me=25+F*190;v.globalAlpha=(1-M.cloud*.65)*(1-Zt(W)*.55),at(Vt-me*.5,me,0,1.4+F*4.5,x(Gt("fff8e1","fffcea","f5dec7","a5bac5",W))),G>7&&at(Vt-me*.8-45,me*.4,8+F*5,1+F*2,x(Gt("c6e5e9","ccecf2","c6c4d1","7d9caf",W))),v.globalAlpha=1}}}function E(v,N,I,G,F,W){v.save(),v.translate(N,I),v.scale(G/40,G/40),v.beginPath(),v.moveTo(-58,15),v.bezierCurveTo(-30,17,-19,9,-7,-10),v.bezierCurveTo(7,-31,40,-30,40,-8),v.bezierCurveTo(40,9,14,14,13,-1),v.bezierCurveTo(11,-12,28,-16,28,-6),v.bezierCurveTo(23,-11,17,-5,20,0),v.bezierCurveTo(28,7,36,-3,31,-12),v.bezierCurveTo(14,-26,1,-5,-7,6),v.bezierCurveTo(-25,25,-42,23,-58,22),v.closePath(),v.fillStyle=Xt(I,W===0?.8:.65),v.fill(),W===0&&(v.strokeStyle=x(Gt("3a7580","29677b","536883","294c65",I),.65),v.lineWidth=.7,v.stroke()),v.restore()}function k(v){if(t){t.draw(v,T,R,M);return}ne(v,1);for(let N=1;N<20;N++){let I=bt(N);if(v.save(),v.shadowColor=`rgba(35,77,104,${.12+I.z*.1})`,v.shadowBlur=3+I.z*5,v.shadowOffsetY=3+I.z*5,Kt(v,I),v.fillStyle=x(Tt(I.z,I.y,1)),v.fill(),v.restore(),_t(v,I),v.strokeStyle=Xt(I.y,.72),v.lineWidth=1+I.z*1.5,v.stroke(),N>9)for(let G=0;G<Math.ceil(T/I.length)+1;G++){let F=G*I.length+(N*79-M.elapsed*(8+I.z*9))%I.length-I.length*.25;v.save(),v.shadowColor="#254d6740",v.shadowBlur=3,v.shadowOffsetY=3,E(v,F,wt(F,I)+8,10+I.z*30,I.z,1),v.restore()}}}function j(v){if(n){n.draw(v,T,R,M);return}ne(v,2);for(let N=1;N<20;N++){let I=bt(N);v.strokeStyle=x(Gt("538a99","4c859c","6b7798","7ca4b7",I.y),.57),v.lineWidth=.5+I.z*.55,_t(v,I),v.stroke();for(let G=1;G<3;G++)_t(v,I,G*(2+I.z*3)),v.strokeStyle=x(Gt("8ab3b6","7aa4b3","97a6b8","7099ae",I.y),.34),v.lineWidth=.4+I.z*.3,v.stroke();if(N<19){let G=bt(N+1),F=19+I.z*27;v.strokeStyle=x(Gt("6f9eaa","568b9f","8491a7","7298b3",I.y),.23),v.lineWidth=.55;for(let W=-F;W<T+F;W+=F)v.beginPath(),v.moveTo(W,wt(W,I)),v.bezierCurveTo(W-8-I.z*10,wt(W,I)+12,W+F*.75,wt(W+F*.5,G)-8,W+F*.5,wt(W+F*.5,G)),v.stroke()}if(N>6)for(let G=0;G<Math.ceil(T/(120+I.z*120));G++){let F=G*(120+I.z*120)+(N*35-M.elapsed*7)%120,W=wt(F,I);v.strokeStyle=x(Gt("598d9c","437a92","707c9b","a5bbca",W),.5),v.lineWidth=.6;for(let ut=0;ut<3;ut++)v.beginPath(),v.ellipse(F,W-2-ut*.6,6+I.z*20+ut*2,3+I.z*8+ut*1.5,-.35,0,o),v.stroke()}}}function ot(v,N,I,G,F,W){let ut=[];for(let vt=0;vt<=88;vt++){let Lt=vt/88,Nt=F+Lt*o*1.65,at=G*(1-Lt*.91);ut.push([N+Math.cos(Nt)*at,I+Math.sin(Nt)*at*.55])}let rt=vt=>{v.beginPath(),ut.forEach((Lt,Nt)=>Nt?v.lineTo(Lt[0],Lt[1]+vt):v.moveTo(Lt[0],Lt[1]+vt))};rt(3+W*4),v.strokeStyle=x(Gt("447e95","2e728e","4e6c89","173d58",I),.45),v.lineWidth=2.6+W*2,v.stroke(),rt(0),v.strokeStyle=x(Gt("d9ebe2","cde8e6","c5cdda","82abbc",I),.94),v.lineWidth=1.6+W*1.4,v.stroke(),rt(-1),v.strokeStyle=Xt(I,.7),v.lineWidth=.5+W*.5,v.stroke()}function Q(v){if(i){i.draw(v,T,R,M);return}ne(v,3);for(let N=1;N<20;N++){let I=bt(N);Kt(v,I),v.fillStyle=x(Tt(I.z,I.y,3)),v.fill();for(let G=5;G>=0;G--)_t(v,I,G*(2+I.z*2)),v.strokeStyle=G%2?x(Gt("4e94a9","3e809c","647f9b","24536d",I.y),.35):Xt(I.y,.6),v.lineWidth=1+I.z*.8,v.stroke();if(N>5){let G=55+I.z*155;for(let F=-1;F<T/G+1;F++){let W=N*89+F*7,ut=F*G+(N*79-M.elapsed*(8+I.z*9))%G+(d(W)-.5)*G*.3,rt=wt(ut,I)+12+I.z*10;ot(v,ut,rt,(12+I.z*49)*(.65+d(W+1)*.55),-.8+d(W+2)*.8,I.z),N>11&&d(W+3)>.3&&ot(v,ut+G*.51,rt+13,8+I.z*20,-.9,I.z*.7)}}}}function Ft(v){let N=Math.max(4,Math.min(9,Math.round(T/150))),I=Math.ceil(T/N),G=Math.floor(R*.405/N),F=Math.ceil(R/N),W=F-G,ut=Math.floor(M.elapsed*7)/7,rt=Zt(R*.7),vt=["0d4f93","106caa","168db7","25a6c1","4ebbbd"].map(at=>p(f(at),f("092744"),rt*.68)),Lt=["55a9ca","78cbd8","a1e1e2","c5eee8","e6f9ee"],Nt=["ff986c","ffb466","ffd153","ffe578","fff2a5"].map((at,Dt)=>p(f(at),f(Lt[Dt]),rt));v.save(),v.imageSmoothingEnabled=!1;for(let at=G-3;at<F;at++){let Dt=(at-G)/W;for(let Rt=0;Rt<I;Rt++){let Vt=Rt*N,me=at*N,ie=Rt/I,ze=Math.round(1.1*Math.sin(ie*11+ut*.2)+.5*Math.sin(ie*27));if(at<G+ze)continue;let oe=at*733+Rt*17,he=d(oe),we=Rt*.12+Math.sin(at*.12-ut*.45)*1.8,ge=Math.sin(at*.31+Math.sin(we)*1.5-ut*1.1)+Math.sin(Rt*.16-at*.13+ut*.65)*.45,Ce=Math.max(0,Math.min(4,Math.floor(2+ge*.9+(he-.5)*1.7)));ge>.92&&(Ce=0);let Fe=.5+Math.sin(at*.31-ut*.7)*(.022+Dt*.025)+Math.sin(at*.77+ut*.2)*.023,le=.055+Dt*.16+rt*(.035+Dt*.055),On=Math.exp(-Math.pow((ie-Fe)/le,2)),Ai=(Math.sin(at*.72+Rt*.46+ut*1.4)+1)*.5,la=On*(.55+.45*Ai)*(1-M.cloud*.8)*(1-rt*.75),Pn=vt[Ce],Do=On*(.6+.4*Ai)*rt*(1-M.cloud*.55);if(he<Math.max(la*.8,Do*.43)){let Vf=Math.max(0,Math.min(4,Math.floor(Dt*3.3+Ai*1.4)));Pn=Nt[Vf]}else rt>.01&&he>1-rt*.035*(1-M.cloud*.6)&&ge<.7&&(Pn=Nt[2+Math.floor(d(oe+91)*3)]);let Hf=.85+.045*Math.sin(ie*17-ut*.65)+.018*Math.sin(ie*39+ut*.4);Dt>.65&&Math.abs(Dt-Hf)<.012+(ie<.35?.006:0)&&he>.22&&(Pn=Nt[4]),v.fillStyle=x(Pn),v.fillRect(Vt,me,N,N),he>.31&&he<.8&&(v.fillStyle=x(vt[Math.min(4,Ce+1)],.65),v.fillRect(Vt+Math.max(1,Math.floor(N*.2)),me+1,Math.max(1,N-2),Math.max(1,N-3)))}}v.restore()}function gt(v){if(!(M.cloud>.9))for(let N=0;N<53;N++){let I=d(N+732)*T,G=d(N+957),F=dt+G*(R-dt),W=Math.pow(Math.max(0,Math.sin(M.elapsed*.8+N*3.7)),10);v.strokeStyle=Xt(F,W*(1-M.cloud)*.8),v.lineWidth=.8,v.beginPath(),v.moveTo(I-2-G*4,F),v.lineTo(I+2+G*4,F),N%4===0&&(v.moveTo(I,F-2-G*2),v.lineTo(I,F+2+G*2)),v.stroke()}}let It=[D,k,j,Q,Ft];function Bt(v){if(M.transition>=1){It[M.style](v);return}yt(H[0]),It[M.from](H[0]),yt(H[1]),It[M.to](H[1]),yt(K);let N=h(0,1,M.transition),I=Math.min(T*.34,370),G=c(-I,T+I,N);for(let F=dt-15;F<R;F+=4){let W=Math.sin(F*.012+M.elapsed*.18)*23+Math.sin(F*.027)*7,ut=M.direction>0?G+W:T-G+W,rt=K.createLinearGradient(ut-I,F,ut+I,F);M.direction>0?(rt.addColorStop(0,"#000"),rt.addColorStop(1,"#0000")):(rt.addColorStop(0,"#0000"),rt.addColorStop(1,"#000")),K.fillStyle=rt,K.fillRect(0,F,T,4.5)}H[1].globalCompositeOperation="destination-in",H[1].drawImage(V,0,0,T,R),H[1].globalCompositeOperation="source-over",v.drawImage(O[0],0,0,T,R),v.drawImage(O[1],0,0,T,R)}function ft(v){if((M.style===0||M.style===1&&t||M.style===2&&n||M.style===3&&i||M.style===4)&&M.transition===1)return;let N=v.createLinearGradient(0,dt-8,0,dt+45);N.addColorStop(0,x(Gt("efdfc3","e4eee0","dbc2b9","87959b",dt),.63)),N.addColorStop(1,x(Gt("efdfc3","e4eee0","dbc2b9","87959b",dt),0)),v.fillStyle=N,v.fillRect(0,dt-8,T,53)}function At(v){let N=M.rain;if(N<.005)return;let I=M.elapsed;v.lineCap="round",v.lineWidth=.65,v.strokeStyle=x(Gt("e6eee7","deefed","d6deea","b9cdda",450),N*.48),v.beginPath();let G=Math.ceil(35+N*240);for(let F=0;F<G;F++){let W=.45+d(F+340),ut=((d(F+310)*T-I*(25+M.wind*80)*W)%(T+150)+T+150)%(T+150)-60,rt=(d(F+542)*R+I*(240+M.wind*220)*W)%(R+60)-40;v.moveTo(ut,rt),v.lineTo(ut-3-M.wind*7,rt+7+W*8)}v.stroke();for(let F=0;F<N*32;F++){let W=(I*.8+d(F+978))%1,ut=d(F+231)*T,rt=dt+30+d(F+246)*(R-dt-30);v.strokeStyle=Xt(rt,(1-W)*N*.35),v.lineWidth=.65,v.beginPath(),v.ellipse(ut,rt,2+W*9,.6+W*2,0,0,o),v.stroke()}if(M.weather===4&&!y){let F=I%13;if(M.flash=F>10&&F<10.3?Math.sin((F-10)/.3*Math.PI)*.19:0,M.flash>0){v.fillStyle=`rgba(220,233,244,${M.flash})`,v.fillRect(0,0,T,R),v.strokeStyle=`rgba(226,238,247,${M.flash*3})`,v.lineWidth=1.2;let W=T*.76;v.beginPath(),v.moveTo(W,70),v.lineTo(W-13,111),v.lineTo(W+3,108),v.lineTo(W-21,160),v.stroke()}}else M.flash=0}function kt(){let v=Math.round(M.time*1e3);if(v===b)return;b=v;let N=M.time,I=N<.12?"\u65E5\u51FA":N<.4?"\u767D\u663C":N<.59?"\u9EC4\u660F":N<.78?"\u5165\u591C":"\u6DF1\u591C",G=[[0,330],[.12,450],[.4,1020],[.59,1170],[.78,1290],[1,1410]],F=G.findIndex((Rt,Vt)=>Vt<G.length-1&&N<=G[Vt+1][0]),W=Math.max(0,F),ut=G[W],rt=G[W+1],vt=Math.round(c(ut[1],rt[1],l((N-ut[0])/(rt[0]-ut[0])))),Lt=`${String(Math.floor(vt/60)).padStart(2,"0")}:${String(vt%60).padStart(2,"0")}`;r("#time-name").textContent=I,r("#clock").textContent=Lt;let Nt=Math.min(innerHeight*.28,230)*N;document.documentElement.style.setProperty("--cord-extra",`${Nt}px`);let at=r("#cord");at.setAttribute("aria-valuenow",Math.round(N*100)),at.setAttribute("aria-valuetext",`${I}\uFF0C${Lt}`);let Dt=N>.64;Dt!==L&&(document.body.classList.toggle("night",Dt),L=Dt)}let Ot=0,St=!1;function Yt(v){if(St)return;let N=Math.min(.25,(v-A)/1e3||.016),I=Math.min(.08,N);A=v,!M.paused&&!document.hidden&&(M.elapsed+=I);let G=1-Math.exp(-I*4);M.time=c(M.time,M.targetTime,1-Math.exp(-I*5));let F=u[M.weather];M.cloud=c(M.cloud,F.cloud,G),M.wind=c(M.wind,F.wind,G),M.rain=c(M.rain,F.rain,G);let W=(T<700?89:105)+Math.min(innerHeight*.28,230)*M.time-3;w(W),M.transition<1&&(M.transition=Math.min(1,M.transition+N/(y?.2:1.55)),M.transition===1&&(M.from=M.to)),yt(a,!1),Mt(a),Bt(a),ft(a),At(a),kt(),ht.update({time:M.time,sun:te(!1),moon:te(!0),scale:X,horizon:dt}),Ot=requestAnimationFrame(Yt)}function P(v){r("#announcement").textContent=v}function lt(v,N){if(v=(v+m.length)%m.length,v===M.style){pt=null;return}if(M.transition<1){pt={n:v,direction:N};return}window.dispatchEvent(new CustomEvent("sea-style-change",{detail:v})),document.body.classList.toggle("cel-sea",v===0),document.body.classList.toggle("paper-sea",v===1),document.body.classList.toggle("thread-sea",v===2),document.body.classList.toggle("quill-sea",v===3),M.from=M.style,M.to=v,M.style=v,M.direction=N||((v-M.from+5)%5<=2?1:-1),M.transition=0,document.querySelectorAll("[data-style]").forEach((I,G)=>{I.classList.toggle("selected",G===v),I.setAttribute("aria-pressed",G===v)}),r("#style-description").textContent=m[v].description,r("#chapter-number").textContent=String(v+1).padStart(2,"0"),ht.syncSea(v),P(`\u6D77\u9762\u5DF2\u5207\u6362\u4E3A${m[v].name}`)}let pt=null;setInterval(()=>{if(pt&&M.transition===1){let v=pt;pt=null,lt(v.n,v.direction)}},100),document.querySelectorAll("[data-style]").forEach(v=>v.addEventListener("click",()=>lt(Number(v.dataset.style)))),r(".previous").addEventListener("click",()=>lt(M.style-1,-1)),r(".next").addEventListener("click",()=>lt(M.style+1,1));let Ct=null;s.addEventListener("pointerdown",v=>{v.button===0&&(Ct={x:v.clientX,y:v.clientY},s.setPointerCapture(v.pointerId),ue())}),s.addEventListener("pointerup",v=>{if(!Ct)return;let N=v.clientX-Ct.x,I=v.clientY-Ct.y;Math.abs(N)>48&&Math.abs(N)>Math.abs(I)*1.3&&lt(M.style+(N<0?1:-1),N<0?1:-1),Ct=null}),s.addEventListener("pointercancel",()=>Ct=null);let ct=0,tt=0;s.addEventListener("wheel",v=>{let N=Math.abs(v.deltaX)>Math.abs(v.deltaY)?v.deltaX:v.shiftKey?v.deltaY:0;N&&(v.preventDefault(),performance.now()-tt>180&&(ct=0),ct+=N,tt=performance.now(),Math.abs(ct)>55&&(lt(M.style+Math.sign(ct),Math.sign(ct)),ct=0))},{passive:!1});let Ut=r("#weather-area"),Wt=r("#weather-options"),xe=innerWidth<700?[[67,-9],[114,23],[113,84],[61,122],[-3,105]]:[[80,-13],[132,28],[129,94],[67,133],[-3,110]];u.forEach((v,N)=>{let I=document.createElement("button");I.className="weather-choice",I.dataset.name=v.name,I.setAttribute("aria-label",v.name),I.setAttribute("aria-pressed",N===0),I.style.setProperty("--i",N),I.style.setProperty("--x",`${xe[N][0]}px`),I.style.setProperty("--y",`${xe[N][1]}px`),I.innerHTML=_(N),I.addEventListener("click",()=>{pi(N),ue(),r("#weather-toggle").focus({preventScroll:!0})}),Wt.appendChild(I)}),r(".weather-symbol").innerHTML=_(0);function ue(){Ut.classList.remove("open"),r("#weather-toggle").setAttribute("aria-expanded","false"),Wt.inert=!0}function pi(v){M.weather=l(v,0,4),r("#weather-name").textContent=u[v].name,r(".weather-symbol").innerHTML=_(v),r("#weather-toggle").setAttribute("aria-label",`\u9009\u62E9\u5929\u6C14\uFF0C\u5F53\u524D${u[v].name}`),Wt.querySelectorAll("button").forEach((N,I)=>N.setAttribute("aria-pressed",I===v)),P(`\u5929\u6C14\u5DF2\u5207\u6362\u4E3A${u[v].name}`)}r("#weather-toggle").addEventListener("click",()=>{let v=!Ut.classList.contains("open");Ut.classList.toggle("open",v),Wt.inert=!v,r("#weather-toggle").setAttribute("aria-expanded",v),r("#weather-toggle").classList.remove("bump"),r("#weather-toggle").offsetWidth,r("#weather-toggle").classList.add("bump")}),document.addEventListener("pointerdown",v=>{Ut.contains(v.target)||ue()});let Ae=null,gc=r("#cord-line"),Hi=r(".curtain-sway"),ln=13,Vi=1/120,Ja=23.5,oa=Math.PI/3,Ti=new Float64Array(ln),vs=new Float64Array(ln),To=new Float64Array(ln),Ao=new Float64Array(ln),Qa=0,vc=performance.now(),ja=0,wo,Co,Ro;function w(v){let N=performance.now();ja+=Math.min(.066,(N-vc)/1e3),vc=N,(wo!==innerWidth||Co!==innerHeight)&&(wo=innerWidth,Co=innerHeight,Ro=Hi.getBoundingClientRect());let I=Math.max(1,Co-Ro.top-27),G=Math.min(v,I),F=G/ln,W=1.8+M.wind*7.4,ut=920/G;for(;ja>=Vi;){ja-=Vi,Qa+=Vi,Ao.set(Ti);let Fe=-.28+.62*Math.sin(Qa*2.15)+.27*Math.sin(Qa*3.73+.8);for(let le=0;le<ln;le++){let On=Ti[le],Ai=le===ln-1,la=Ai?1.7:1,Pn=le===0?On:Ti[le-1],Do=Ai?On:Ti[le+1],Hf=26*(Pn+Do-2*On),Vf=Ae?32*(Ae.angle+Ae.dx/G-On)*(le+1)/ln:0;To[le]=(Hf+W*(Fe+.2*Math.sin(Qa*3.2-le*.33))+Vf)/la-ut*On-(Ae?7:2.6)*vs[le]}for(let le=0;le<ln;le++)vs[le]+=To[le]*Vi,Ti[le]+=vs[le]*Vi}let rt=ja/Vi,vt=[[0,0]],Lt=0,Nt=0,at=0,Dt=0;for(let Fe=0;Fe<ln;Fe++){let le=oa*Math.tanh(c(Ao[Fe],Ti[Fe],rt)/oa);Lt+=F*Math.sin(le)*.32,Nt+=F*Math.cos(le),at=Math.min(at,Lt),Dt=Math.max(Dt,Lt),vt.push([Lt,Nt])}let Rt=Ro.left+Ja,Vt=Math.max(1,Rt-15),me=Math.max(1,wo-Rt-15),ze=(1+Math.max(-at/Vt,Dt/me)**8)**(-1/8),oe=4*Math.tanh((G-Nt)/4),he=(G-oe)/Nt;for(let Fe of vt)Fe[0]=Ja+Fe[0]*ze,Fe[1]*=he;let we="M23.5 0";for(let Fe=1;Fe<ln;Fe++){let[le,On]=vt[Fe],[Ai,la]=vt[Fe+1];we+=` Q${le.toFixed(2)} ${On.toFixed(2)} ${((le+Ai)/2).toFixed(2)} ${((On+la)/2).toFixed(2)}`}let[ge,Ce]=vt[ln];gc.setAttribute("d",we+` L${ge.toFixed(2)} ${Ce.toFixed(2)}`),B.style.top=Ce-12+"px",B.style.transform=`translateX(${ge-Ja}px)`}let B=r("#cord");B.addEventListener("pointerdown",v=>{v.button===0&&(Ae={x:v.clientX,y:v.clientY,dx:0,angle:Ti[ln-1],t:M.targetTime,moved:!1},B.setPointerCapture(v.pointerId),r(".time-area").classList.add("used"),v.preventDefault())}),B.addEventListener("pointermove",v=>{if(!Ae)return;Ae.dx=v.clientX-Ae.x;let N=v.clientY-Ae.y;(Math.abs(N)>3||Math.abs(Ae.dx)>3)&&(Ae.moved=!0),M.targetTime=l(Ae.t+N/Math.min(innerHeight*.28,230))}),B.addEventListener("pointerup",()=>{Ae&&(Ae.moved||(M.targetTime=M.targetTime>.92?0:Math.min(1,(Math.floor(M.targetTime*4)+1)/4)),Ae=null)}),B.addEventListener("lostpointercapture",()=>{Ae=null}),B.addEventListener("keydown",v=>{["ArrowDown","ArrowUp","Home","End","PageDown","PageUp"].includes(v.key)&&(v.preventDefault(),v.stopPropagation(),r(".time-area").classList.add("used"),M.targetTime=v.key==="Home"?0:v.key==="End"?1:l(M.targetTime+{ArrowDown:.025,ArrowUp:-.025,PageDown:.25,PageUp:-.25}[v.key]))});function Y(){M.paused=!M.paused,Z()}function Z(){let v=r("#motion-toggle");v.setAttribute("aria-label",M.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B"),v.title=M.paused?"\u64AD\u653E\u52A8\u753B":"\u6682\u505C\u52A8\u753B",v.innerHTML=M.paused?'<svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}r("#motion-toggle").addEventListener("click",Y),Z();let z=r("#guide");r("#guide-open").addEventListener("click",()=>z.showModal()),r(".close-guide").addEventListener("click",()=>z.close()),z.addEventListener("click",v=>{let N=z.getBoundingClientRect();(v.clientX<N.left||v.clientX>N.right||v.clientY<N.top||v.clientY>N.bottom)&&z.close()}),document.addEventListener("keydown",v=>{z.open||(v.key==="Escape"&&ue(),v.target!==B&&(v.target instanceof HTMLInputElement||v.target instanceof HTMLTextAreaElement||v.target.isContentEditable||(v.key==="ArrowRight"&&(v.preventDefault(),lt(M.style+1,1)),v.key==="ArrowLeft"&&(v.preventDefault(),lt(M.style-1,-1)),v.code==="Space"&&v.target===document.body&&(v.preventDefault(),Y()))))}),addEventListener("resize",mt),mt(),Object.defineProperty(window,"quietSea",{value:Object.freeze({get state(){return Object.freeze({...M,styleName:m[M.style].name,weatherName:u[M.weather].name,renderer:e?"three-webgl":"canvas-fallback",oceanSettings:e?{...e.settings}:null,paperRenderer:t?"three-webgl":"canvas-fallback",paperSettings:t?{...t.settings}:null,paperLayerCount:t?t.count:0,paperContactY:t?t.contactY:null,threadRenderer:n?n.rendererName:"canvas-fallback",threadSettings:n?{...n.settings}:null,threadLayerCount:n?n.count:0,threadParticleCount:n?n.particleCount:0,threadMode:n?n.mode:null,threadVertexCount:n?.geometry?.attributes?.position?.count||0,quillRenderer:i?i.rendererName:"canvas-fallback",quillMode:i?i.mode:null,quillSettings:i?{...i.settings}:null,logicalWidth:T,logicalHeight:R})}})});let ht=TM(r("#voyage"),{setSea:lt,setTime:v=>{M.targetTime=v}});return document.body.classList.add("cel-sea"),Ot=requestAnimationFrame(Yt),()=>{St=!0,cancelAnimationFrame(Ot),ht.dispose()}}function KC({settings:e,setSettings:t}){let n=(i,s)=>st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),st.default.createElement("output",null,e[i].toUpperCase())));return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u5C42\u5C42\u7EB8\u7247\uFF0C\u53E0\u51FA\u4E00\u7247\u6D77\u3002"),n("deepColor","\u6DF1\u5C42\u7EB8\u8272"),n("frontColor","\u6D45\u5C42\u7EB8\u8272"),Nf.map(({key:i,label:s,min:a,max:r,step:o,hint:l,unit:c})=>st.default.createElement("div",{className:"tuner-row",key:i},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:h=>{let d=+h.target.value;t(f=>({...f,[i]:d}))}}),st.default.createElement("output",null,c!==void 0?`${e[i]} ${c}`:`${Math.round(e[i]*100)}%`)),l&&st.default.createElement("small",null,l))),st.default.createElement("p",{className:"tuner-saved"},"\u526A\u7EB8\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ya})},"\u6062\u590D\u521D\u59CB\u526A\u7EB8"))}function JC({settings:e,setSettings:t}){return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u4E94\u9053\u5E73\u6D82\u8272\u5E26\uFF0C\u4EE5\u53E0\u538B\u548C\u5BBD\u7A84\u63A8\u5F00\u8FDC\u8FD1\u3002"),st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u6D45\u5C42\u5CA9\u5F69"),st.default.createElement("input",{type:"color","aria-label":"\u6D45\u5C42\u5CA9\u5F69",value:e.threadColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,threadColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,threadColor:i}))}}),st.default.createElement("output",null,e.threadColor.toUpperCase()))),st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u6DF1\u5C42\u5CA9\u5F69"),st.default.createElement("input",{type:"color","aria-label":"\u6DF1\u5C42\u5CA9\u5F69",value:e.waterColor,onInput:n=>{let i=n.currentTarget.value;t(s=>({...s,waterColor:i}))},onChange:n=>{let i=n.target.value;t(s=>({...s,waterColor:i}))}}),st.default.createElement("output",null,e.waterColor.toUpperCase()))),Of.map(({key:n,label:i,min:s,max:a,step:r,unit:o})=>st.default.createElement("div",{className:"tuner-row",key:n},st.default.createElement("label",null,st.default.createElement("span",null,i),st.default.createElement("input",{type:"range","aria-label":i,min:s,max:a,step:r,value:e[n],onChange:l=>{let c=+l.target.value;t(h=>({...h,[n]:c}))}}),st.default.createElement("output",null,o!==void 0?`${e[n]} ${o}`:`${Math.round(e[n]*100)}%`)))),st.default.createElement("p",{className:"tuner-saved"},"\u5CA9\u5F69\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Za})},"\u6062\u590D\u521D\u59CB\u5CA9\u5F69\u6D77"))}function QC({settings:e,setSettings:t}){let n=(i,s)=>st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"color","aria-label":s,value:e[i],onInput:a=>{let r=a.currentTarget.value;t(o=>({...o,[i]:r}))},onChange:a=>{let r=a.target.value;t(o=>({...o,[i]:r}))}}),st.default.createElement("output",null,e[i].toUpperCase())));return st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u6DF1\u84DD\u6D77\u9762\u4E0A\uFF0C\u91D1\u7EBF\u4E0E\u661F\u8292\u7F13\u7F13\u6F02\u6D41\u3002"),n("lineColor","\u91D1\u7EBF\u989C\u8272"),n("baseColor","\u6D77\u9762\u5E95\u8272"),Bf.map(({key:i,label:s,min:a,max:r,step:o,unit:l})=>st.default.createElement("div",{className:"tuner-row",key:i},st.default.createElement("label",null,st.default.createElement("span",null,s),st.default.createElement("input",{type:"range","aria-label":s,min:a,max:r,step:o,value:e[i],onChange:c=>{let h=+c.target.value;t(d=>({...d,[i]:h}))}}),st.default.createElement("output",null,l!==void 0?`${e[i]} ${l}`:`${Math.round(e[i]*100)}%`)))),st.default.createElement("p",{className:"tuner-saved"},"\u91D1\u7EBF\u6D77\u53C2\u6570\u5355\u72EC\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>t({...Ka})},"\u6062\u590D\u521D\u59CB\u91D1\u7EBF"))}function jC(){let[e,t]=(0,st.useState)(null),[n,i]=(0,st.useState)(!1),[s,a]=(0,st.useState)(0),[r,o]=(0,st.useState)(dM),[l,c]=(0,st.useState)(null),[h,d]=(0,st.useState)(mM),[f,p]=(0,st.useState)(!1),[x,S]=(0,st.useState)(!1),[m,u]=(0,st.useState)(null),[g,_]=(0,st.useState)(gM),[y,M]=(0,st.useState)(!1),[T,R]=(0,st.useState)(null),[U,A]=(0,st.useState)(yM),[b,L]=(0,st.useState)(!1);return(0,st.useEffect)(()=>{let O;try{O=new Lf,t(O)}catch(X){console.warn("WebGL unavailable; using Canvas fallback.",X),S(!0)}let H;try{H=new If,c(H)}catch(X){console.warn("Paper WebGL unavailable.",X),p(!0)}let V;try{V=new Pf,u(V)}catch(X){console.warn("Thread WebGL unavailable.",X),M(!0)}let K;try{K=new zf,R(K)}catch(X){console.warn("Quilling WebGL unavailable.",X),L(!0)}let J=AM(O,H,V,K),nt=X=>a(X.detail);return window.addEventListener("sea-style-change",nt),()=>{J(),O?.dispose(),H?.dispose(),V?.dispose(),K?.dispose(),window.removeEventListener("sea-style-change",nt)}},[]),(0,st.useEffect)(()=>{e&&(e.settings=r);try{localStorage.setItem(zg,JSON.stringify(r))}catch{}},[e,r]),(0,st.useEffect)(()=>{l&&(l.settings=h);try{localStorage.setItem(Fg,JSON.stringify(h))}catch{}},[l,h]),(0,st.useEffect)(()=>{m&&(m.settings=g);try{localStorage.setItem(Hg,JSON.stringify(g))}catch{}},[m,g]),(0,st.useEffect)(()=>{T&&(T.settings=U);try{localStorage.setItem(Vg,JSON.stringify(U))}catch{}},[T,U]),s<0||s>3?null:st.default.createElement("div",{className:"ocean-tuner"},st.default.createElement("button",{className:"tuner-toggle",onClick:()=>i(!n),"aria-expanded":n,"aria-controls":"ocean-settings"},s===3?"\u91D1\u7EBF\u8C03\u6821":s===1?"\u526A\u7EB8\u8C03\u6821":s===2?"\u5CA9\u5F69\u8C03\u6821":"\u6D77\u9762\u8C03\u6821"," ",st.default.createElement("span",null,n?"\u2212":"\uFF0B")),n&&st.default.createElement("div",{className:"tuner-panel",id:"ocean-settings"},s===3?b?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(QC,{settings:U,setSettings:A}):s===2?y?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(JC,{settings:g,setSettings:_}):s===1?f?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(KC,{settings:h,setSettings:d}):st.default.createElement(st.default.Fragment,null,st.default.createElement("p",null,"\u8BA9\u6D77\uFF0C\u6162\u6162\u6210\u4E3A\u4F60\u559C\u6B22\u7684\u6837\u5B50\u3002"),x?st.default.createElement("p",null,"\u8BBE\u5907\u6682\u4E0D\u652F\u6301 WebGL\uFF0C\u5DF2\u4F7F\u7528\u517C\u5BB9\u753B\u9762\u3002"):st.default.createElement(st.default.Fragment,null,st.default.createElement("div",{className:"outline-color-control"},st.default.createElement("label",null,st.default.createElement("span",null,"\u63CF\u8FB9\u989C\u8272"),st.default.createElement("input",{type:"color","aria-label":"\u63CF\u8FB9\u989C\u8272",value:r.outlineColor,onInput:O=>{let H=O.currentTarget.value;o(V=>({...V,outlineColor:H}))},onChange:O=>{let H=O.target.value;o(V=>({...V,outlineColor:H}))}}),st.default.createElement("output",null,r.outlineColor.toUpperCase())),st.default.createElement("div",{className:"outline-swatches"},[["#f1d59c","\u5976\u9EC4"],["#183b67","\u85CF\u84DD"],["#fff8e7","\u7C73\u767D"],["#ee9476","\u73CA\u745A"]].map(([O,H])=>st.default.createElement("button",{key:O,type:"button","aria-label":`\u63CF\u8FB9\u989C\u8272\uFF1A${H}`,"aria-pressed":r.outlineColor.toLowerCase()===O,title:H,style:{backgroundColor:O},onClick:()=>o(V=>({...V,outlineColor:O}))})))),Uf.map(({key:O,label:H,min:V,max:K,step:J,hint:nt,unit:X})=>st.default.createElement("div",{className:"tuner-row",key:O},st.default.createElement("label",null,st.default.createElement("span",null,H),st.default.createElement("input",{type:"range","aria-label":H,min:V,max:K,step:J,value:r[O],onChange:mt=>{let yt=+mt.target.value;o(dt=>({...dt,[O]:yt}))}}),st.default.createElement("output",null,X?`${r[O].toFixed(1)} ${X}`:`${Math.round(r[O]*100)}%`)),nt&&st.default.createElement("small",null,nt))),st.default.createElement("p",{className:"tuner-saved"},"\u8C03\u6574\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002"),st.default.createElement("button",{className:"tuner-reset",onClick:()=>o({...di})},"\u6062\u590D\u521D\u59CB\u6D77\u9762")))))}var Gg=document.createElement("div");Gg.id="react-controls";document.querySelector("#voyage").appendChild(Gg);(0,wM.createRoot)(Gg).render(st.default.createElement(jC,null));})();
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
