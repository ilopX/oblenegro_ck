(function(){const X=document.createElement("link").relList;if(X&&X.supports&&X.supports("modulepreload"))return;for(const N of document.querySelectorAll('link[rel="modulepreload"]'))o(N);new MutationObserver(N=>{for(const H of N)if(H.type==="childList")for(const j of H.addedNodes)j.tagName==="LINK"&&j.rel==="modulepreload"&&o(j)}).observe(document,{childList:!0,subtree:!0});function R(N){const H={};return N.integrity&&(H.integrity=N.integrity),N.referrerPolicy&&(H.referrerPolicy=N.referrerPolicy),N.crossOrigin==="use-credentials"?H.credentials="include":N.crossOrigin==="anonymous"?H.credentials="omit":H.credentials="same-origin",H}function o(N){if(N.ep)return;N.ep=!0;const H=R(N);fetch(N.href,H)}})();function O2(T){return T&&T.__esModule&&Object.prototype.hasOwnProperty.call(T,"default")?T.default:T}var nc={exports:{}},zu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h2;function F5(){if(h2)return zu;h2=1;var T=Symbol.for("react.transitional.element"),X=Symbol.for("react.fragment");function R(o,N,H){var j=null;if(H!==void 0&&(j=""+H),N.key!==void 0&&(j=""+N.key),"key"in N){H={};for(var tI in N)tI!=="key"&&(H[tI]=N[tI])}else H=N;return N=H.ref,{$$typeof:T,type:o,key:j,ref:N!==void 0?N:null,props:H}}return zu.Fragment=X,zu.jsx=R,zu.jsxs=R,zu}var r2;function P5(){return r2||(r2=1,nc.exports=F5()),nc.exports}var _=P5(),cc={exports:{}},G={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g2;function I6(){if(g2)return G;g2=1;var T=Symbol.for("react.transitional.element"),X=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),H=Symbol.for("react.consumer"),j=Symbol.for("react.context"),tI=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),Y=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),K=Symbol.iterator;function bI(s){return s===null||typeof s!="object"?null:(s=K&&s[K]||s["@@iterator"],typeof s=="function"?s:null)}var xI={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},DI=Object.assign,zl={};function BI(s,E,p){this.props=s,this.context=E,this.refs=zl,this.updater=p||xI}BI.prototype.isReactComponent={},BI.prototype.setState=function(s,E){if(typeof s!="object"&&typeof s!="function"&&s!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,s,E,"setState")},BI.prototype.forceUpdate=function(s){this.updater.enqueueForceUpdate(this,s,"forceUpdate")};function hI(){}hI.prototype=BI.prototype;function P(s,E,p){this.props=s,this.context=E,this.refs=zl,this.updater=p||xI}var VI=P.prototype=new hI;VI.constructor=P,DI(VI,BI.prototype),VI.isPureReactComponent=!0;var KI=Array.isArray;function rI(){}var L={H:null,A:null,T:null,S:null},XI=Object.prototype.hasOwnProperty;function QI(s,E,p){var U=p.ref;return{$$typeof:T,type:s,key:E,ref:U!==void 0?U:null,props:p}}function Zt(s,E){return QI(s.type,E,s.props)}function _l(s){return typeof s=="object"&&s!==null&&s.$$typeof===T}function JI(s){var E={"=":"=0",":":"=2"};return"$"+s.replace(/[=:]/g,function(p){return E[p]})}var Et=/\/+/g;function Ul(s,E){return typeof s=="object"&&s!==null&&s.key!=null?JI(""+s.key):E.toString(36)}function El(s){switch(s.status){case"fulfilled":return s.value;case"rejected":throw s.reason;default:switch(typeof s.status=="string"?s.then(rI,rI):(s.status="pending",s.then(function(E){s.status==="pending"&&(s.status="fulfilled",s.value=E)},function(E){s.status==="pending"&&(s.status="rejected",s.reason=E)})),s.status){case"fulfilled":return s.value;case"rejected":throw s.reason}}throw s}function g(s,E,p,U,Q){var J=typeof s;(J==="undefined"||J==="boolean")&&(s=null);var uI=!1;if(s===null)uI=!0;else switch(J){case"bigint":case"string":case"number":uI=!0;break;case"object":switch(s.$$typeof){case T:case X:uI=!0;break;case Y:return uI=s._init,g(uI(s._payload),E,p,U,Q)}}if(uI)return Q=Q(s),uI=U===""?"."+Ul(s,0):U,KI(Q)?(p="",uI!=null&&(p=uI.replace(Et,"$&/")+"/"),g(Q,E,p,"",function(Ma){return Ma})):Q!=null&&(_l(Q)&&(Q=Zt(Q,p+(Q.key==null||s&&s.key===Q.key?"":(""+Q.key).replace(Et,"$&/")+"/")+uI)),E.push(Q)),1;uI=0;var ZI=U===""?".":U+":";if(KI(s))for(var zI=0;zI<s.length;zI++)U=s[zI],J=ZI+Ul(U,zI),uI+=g(U,E,p,J,Q);else if(zI=bI(s),typeof zI=="function")for(s=zI.call(s),zI=0;!(U=s.next()).done;)U=U.value,J=ZI+Ul(U,zI++),uI+=g(U,E,p,J,Q);else if(J==="object"){if(typeof s.then=="function")return g(El(s),E,p,U,Q);throw E=String(s),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.")}return uI}function A(s,E,p){if(s==null)return s;var U=[],Q=0;return g(s,U,"","",function(J){return E.call(p,J,Q++)}),U}function B(s){if(s._status===-1){var E=s._result;E=E(),E.then(function(p){(s._status===0||s._status===-1)&&(s._status=1,s._result=p)},function(p){(s._status===0||s._status===-1)&&(s._status=2,s._result=p)}),s._status===-1&&(s._status=0,s._result=E)}if(s._status===1)return s._result.default;throw s._result}var cI=typeof reportError=="function"?reportError:function(s){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var E=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof s=="object"&&s!==null&&typeof s.message=="string"?String(s.message):String(s),error:s});if(!window.dispatchEvent(E))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",s);return}console.error(s)},dI={map:A,forEach:function(s,E,p){A(s,function(){E.apply(this,arguments)},p)},count:function(s){var E=0;return A(s,function(){E++}),E},toArray:function(s){return A(s,function(E){return E})||[]},only:function(s){if(!_l(s))throw Error("React.Children.only expected to receive a single React element child.");return s}};return G.Activity=D,G.Children=dI,G.Component=BI,G.Fragment=R,G.Profiler=N,G.PureComponent=P,G.StrictMode=o,G.Suspense=O,G.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,G.__COMPILER_RUNTIME={__proto__:null,c:function(s){return L.H.useMemoCache(s)}},G.cache=function(s){return function(){return s.apply(null,arguments)}},G.cacheSignal=function(){return null},G.cloneElement=function(s,E,p){if(s==null)throw Error("The argument must be a React element, but you passed "+s+".");var U=DI({},s.props),Q=s.key;if(E!=null)for(J in E.key!==void 0&&(Q=""+E.key),E)!XI.call(E,J)||J==="key"||J==="__self"||J==="__source"||J==="ref"&&E.ref===void 0||(U[J]=E[J]);var J=arguments.length-2;if(J===1)U.children=p;else if(1<J){for(var uI=Array(J),ZI=0;ZI<J;ZI++)uI[ZI]=arguments[ZI+2];U.children=uI}return QI(s.type,Q,U)},G.createContext=function(s){return s={$$typeof:j,_currentValue:s,_currentValue2:s,_threadCount:0,Provider:null,Consumer:null},s.Provider=s,s.Consumer={$$typeof:H,_context:s},s},G.createElement=function(s,E,p){var U,Q={},J=null;if(E!=null)for(U in E.key!==void 0&&(J=""+E.key),E)XI.call(E,U)&&U!=="key"&&U!=="__self"&&U!=="__source"&&(Q[U]=E[U]);var uI=arguments.length-2;if(uI===1)Q.children=p;else if(1<uI){for(var ZI=Array(uI),zI=0;zI<uI;zI++)ZI[zI]=arguments[zI+2];Q.children=ZI}if(s&&s.defaultProps)for(U in uI=s.defaultProps,uI)Q[U]===void 0&&(Q[U]=uI[U]);return QI(s,J,Q)},G.createRef=function(){return{current:null}},G.forwardRef=function(s){return{$$typeof:tI,render:s}},G.isValidElement=_l,G.lazy=function(s){return{$$typeof:Y,_payload:{_status:-1,_result:s},_init:B}},G.memo=function(s,E){return{$$typeof:b,type:s,compare:E===void 0?null:E}},G.startTransition=function(s){var E=L.T,p={};L.T=p;try{var U=s(),Q=L.S;Q!==null&&Q(p,U),typeof U=="object"&&U!==null&&typeof U.then=="function"&&U.then(rI,cI)}catch(J){cI(J)}finally{E!==null&&p.types!==null&&(E.types=p.types),L.T=E}},G.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},G.use=function(s){return L.H.use(s)},G.useActionState=function(s,E,p){return L.H.useActionState(s,E,p)},G.useCallback=function(s,E){return L.H.useCallback(s,E)},G.useContext=function(s){return L.H.useContext(s)},G.useDebugValue=function(){},G.useDeferredValue=function(s,E){return L.H.useDeferredValue(s,E)},G.useEffect=function(s,E){return L.H.useEffect(s,E)},G.useEffectEvent=function(s){return L.H.useEffectEvent(s)},G.useId=function(){return L.H.useId()},G.useImperativeHandle=function(s,E,p){return L.H.useImperativeHandle(s,E,p)},G.useInsertionEffect=function(s,E){return L.H.useInsertionEffect(s,E)},G.useLayoutEffect=function(s,E){return L.H.useLayoutEffect(s,E)},G.useMemo=function(s,E){return L.H.useMemo(s,E)},G.useOptimistic=function(s,E){return L.H.useOptimistic(s,E)},G.useReducer=function(s,E,p){return L.H.useReducer(s,E,p)},G.useRef=function(s){return L.H.useRef(s)},G.useState=function(s){return L.H.useState(s)},G.useSyncExternalStore=function(s,E,p){return L.H.useSyncExternalStore(s,E,p)},G.useTransition=function(){return L.H.useTransition()},G.version="19.2.4",G}var S2;function mc(){return S2||(S2=1,cc.exports=I6()),cc.exports}var GI=mc();const l6=O2(GI);var fc={exports:{}},Eu={},ic={exports:{}},sc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b2;function t6(){return b2||(b2=1,(function(T){function X(g,A){var B=g.length;g.push(A);I:for(;0<B;){var cI=B-1>>>1,dI=g[cI];if(0<N(dI,A))g[cI]=A,g[B]=dI,B=cI;else break I}}function R(g){return g.length===0?null:g[0]}function o(g){if(g.length===0)return null;var A=g[0],B=g.pop();if(B!==A){g[0]=B;I:for(var cI=0,dI=g.length,s=dI>>>1;cI<s;){var E=2*(cI+1)-1,p=g[E],U=E+1,Q=g[U];if(0>N(p,B))U<dI&&0>N(Q,p)?(g[cI]=Q,g[U]=B,cI=U):(g[cI]=p,g[E]=B,cI=E);else if(U<dI&&0>N(Q,B))g[cI]=Q,g[U]=B,cI=U;else break I}}return A}function N(g,A){var B=g.sortIndex-A.sortIndex;return B!==0?B:g.id-A.id}if(T.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var H=performance;T.unstable_now=function(){return H.now()}}else{var j=Date,tI=j.now();T.unstable_now=function(){return j.now()-tI}}var O=[],b=[],Y=1,D=null,K=3,bI=!1,xI=!1,DI=!1,zl=!1,BI=typeof setTimeout=="function"?setTimeout:null,hI=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function VI(g){for(var A=R(b);A!==null;){if(A.callback===null)o(b);else if(A.startTime<=g)o(b),A.sortIndex=A.expirationTime,X(O,A);else break;A=R(b)}}function KI(g){if(DI=!1,VI(g),!xI)if(R(O)!==null)xI=!0,rI||(rI=!0,JI());else{var A=R(b);A!==null&&El(KI,A.startTime-g)}}var rI=!1,L=-1,XI=5,QI=-1;function Zt(){return zl?!0:!(T.unstable_now()-QI<XI)}function _l(){if(zl=!1,rI){var g=T.unstable_now();QI=g;var A=!0;try{I:{xI=!1,DI&&(DI=!1,hI(L),L=-1),bI=!0;var B=K;try{l:{for(VI(g),D=R(O);D!==null&&!(D.expirationTime>g&&Zt());){var cI=D.callback;if(typeof cI=="function"){D.callback=null,K=D.priorityLevel;var dI=cI(D.expirationTime<=g);if(g=T.unstable_now(),typeof dI=="function"){D.callback=dI,VI(g),A=!0;break l}D===R(O)&&o(O),VI(g)}else o(O);D=R(O)}if(D!==null)A=!0;else{var s=R(b);s!==null&&El(KI,s.startTime-g),A=!1}}break I}finally{D=null,K=B,bI=!1}A=void 0}}finally{A?JI():rI=!1}}}var JI;if(typeof P=="function")JI=function(){P(_l)};else if(typeof MessageChannel<"u"){var Et=new MessageChannel,Ul=Et.port2;Et.port1.onmessage=_l,JI=function(){Ul.postMessage(null)}}else JI=function(){BI(_l,0)};function El(g,A){L=BI(function(){g(T.unstable_now())},A)}T.unstable_IdlePriority=5,T.unstable_ImmediatePriority=1,T.unstable_LowPriority=4,T.unstable_NormalPriority=3,T.unstable_Profiling=null,T.unstable_UserBlockingPriority=2,T.unstable_cancelCallback=function(g){g.callback=null},T.unstable_forceFrameRate=function(g){0>g||125<g?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):XI=0<g?Math.floor(1e3/g):5},T.unstable_getCurrentPriorityLevel=function(){return K},T.unstable_next=function(g){switch(K){case 1:case 2:case 3:var A=3;break;default:A=K}var B=K;K=A;try{return g()}finally{K=B}},T.unstable_requestPaint=function(){zl=!0},T.unstable_runWithPriority=function(g,A){switch(g){case 1:case 2:case 3:case 4:case 5:break;default:g=3}var B=K;K=g;try{return A()}finally{K=B}},T.unstable_scheduleCallback=function(g,A,B){var cI=T.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?cI+B:cI):B=cI,g){case 1:var dI=-1;break;case 2:dI=250;break;case 5:dI=1073741823;break;case 4:dI=1e4;break;default:dI=5e3}return dI=B+dI,g={id:Y++,callback:A,priorityLevel:g,startTime:B,expirationTime:dI,sortIndex:-1},B>cI?(g.sortIndex=B,X(b,g),R(O)===null&&g===R(b)&&(DI?(hI(L),L=-1):DI=!0,El(KI,B-cI))):(g.sortIndex=dI,X(O,g),xI||bI||(xI=!0,rI||(rI=!0,JI()))),g},T.unstable_shouldYield=Zt,T.unstable_wrapCallback=function(g){var A=K;return function(){var B=K;K=A;try{return g.apply(this,arguments)}finally{K=B}}}})(sc)),sc}var z2;function a6(){return z2||(z2=1,ic.exports=t6()),ic.exports}var dc={exports:{}},YI={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E2;function u6(){if(E2)return YI;E2=1;var T=mc();function X(O){var b="https://react.dev/errors/"+O;if(1<arguments.length){b+="?args[]="+encodeURIComponent(arguments[1]);for(var Y=2;Y<arguments.length;Y++)b+="&args[]="+encodeURIComponent(arguments[Y])}return"Minified React error #"+O+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function R(){}var o={d:{f:R,r:function(){throw Error(X(522))},D:R,C:R,L:R,m:R,X:R,S:R,M:R},p:0,findDOMNode:null},N=Symbol.for("react.portal");function H(O,b,Y){var D=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:D==null?null:""+D,children:O,containerInfo:b,implementation:Y}}var j=T.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function tI(O,b){if(O==="font")return"";if(typeof b=="string")return b==="use-credentials"?b:""}return YI.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,YI.createPortal=function(O,b){var Y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!b||b.nodeType!==1&&b.nodeType!==9&&b.nodeType!==11)throw Error(X(299));return H(O,b,null,Y)},YI.flushSync=function(O){var b=j.T,Y=o.p;try{if(j.T=null,o.p=2,O)return O()}finally{j.T=b,o.p=Y,o.d.f()}},YI.preconnect=function(O,b){typeof O=="string"&&(b?(b=b.crossOrigin,b=typeof b=="string"?b==="use-credentials"?b:"":void 0):b=null,o.d.C(O,b))},YI.prefetchDNS=function(O){typeof O=="string"&&o.d.D(O)},YI.preinit=function(O,b){if(typeof O=="string"&&b&&typeof b.as=="string"){var Y=b.as,D=tI(Y,b.crossOrigin),K=typeof b.integrity=="string"?b.integrity:void 0,bI=typeof b.fetchPriority=="string"?b.fetchPriority:void 0;Y==="style"?o.d.S(O,typeof b.precedence=="string"?b.precedence:void 0,{crossOrigin:D,integrity:K,fetchPriority:bI}):Y==="script"&&o.d.X(O,{crossOrigin:D,integrity:K,fetchPriority:bI,nonce:typeof b.nonce=="string"?b.nonce:void 0})}},YI.preinitModule=function(O,b){if(typeof O=="string")if(typeof b=="object"&&b!==null){if(b.as==null||b.as==="script"){var Y=tI(b.as,b.crossOrigin);o.d.M(O,{crossOrigin:Y,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0})}}else b==null&&o.d.M(O)},YI.preload=function(O,b){if(typeof O=="string"&&typeof b=="object"&&b!==null&&typeof b.as=="string"){var Y=b.as,D=tI(Y,b.crossOrigin);o.d.L(O,Y,{crossOrigin:D,integrity:typeof b.integrity=="string"?b.integrity:void 0,nonce:typeof b.nonce=="string"?b.nonce:void 0,type:typeof b.type=="string"?b.type:void 0,fetchPriority:typeof b.fetchPriority=="string"?b.fetchPriority:void 0,referrerPolicy:typeof b.referrerPolicy=="string"?b.referrerPolicy:void 0,imageSrcSet:typeof b.imageSrcSet=="string"?b.imageSrcSet:void 0,imageSizes:typeof b.imageSizes=="string"?b.imageSizes:void 0,media:typeof b.media=="string"?b.media:void 0})}},YI.preloadModule=function(O,b){if(typeof O=="string")if(b){var Y=tI(b.as,b.crossOrigin);o.d.m(O,{as:typeof b.as=="string"&&b.as!=="script"?b.as:void 0,crossOrigin:Y,integrity:typeof b.integrity=="string"?b.integrity:void 0})}else o.d.m(O)},YI.requestFormReset=function(O){o.d.r(O)},YI.unstable_batchedUpdates=function(O,b){return O(b)},YI.useFormState=function(O,b,Y){return j.H.useFormState(O,b,Y)},YI.useFormStatus=function(){return j.H.useHostTransitionStatus()},YI.version="19.2.4",YI}var T2;function e6(){if(T2)return dc.exports;T2=1;function T(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T)}catch(X){console.error(X)}}return T(),dc.exports=u6(),dc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A2;function n6(){if(A2)return Eu;A2=1;var T=a6(),X=mc(),R=e6();function o(I){var l="https://react.dev/errors/"+I;if(1<arguments.length){l+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)l+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+I+"; visit "+l+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function N(I){return!(!I||I.nodeType!==1&&I.nodeType!==9&&I.nodeType!==11)}function H(I){var l=I,t=I;if(I.alternate)for(;l.return;)l=l.return;else{I=l;do l=I,(l.flags&4098)!==0&&(t=l.return),I=l.return;while(I)}return l.tag===3?t:null}function j(I){if(I.tag===13){var l=I.memoizedState;if(l===null&&(I=I.alternate,I!==null&&(l=I.memoizedState)),l!==null)return l.dehydrated}return null}function tI(I){if(I.tag===31){var l=I.memoizedState;if(l===null&&(I=I.alternate,I!==null&&(l=I.memoizedState)),l!==null)return l.dehydrated}return null}function O(I){if(H(I)!==I)throw Error(o(188))}function b(I){var l=I.alternate;if(!l){if(l=H(I),l===null)throw Error(o(188));return l!==I?null:I}for(var t=I,a=l;;){var u=t.return;if(u===null)break;var e=u.alternate;if(e===null){if(a=u.return,a!==null){t=a;continue}break}if(u.child===e.child){for(e=u.child;e;){if(e===t)return O(u),I;if(e===a)return O(u),l;e=e.sibling}throw Error(o(188))}if(t.return!==a.return)t=u,a=e;else{for(var n=!1,c=u.child;c;){if(c===t){n=!0,t=u,a=e;break}if(c===a){n=!0,a=u,t=e;break}c=c.sibling}if(!n){for(c=e.child;c;){if(c===t){n=!0,t=e,a=u;break}if(c===a){n=!0,a=e,t=u;break}c=c.sibling}if(!n)throw Error(o(189))}}if(t.alternate!==a)throw Error(o(190))}if(t.tag!==3)throw Error(o(188));return t.stateNode.current===t?I:l}function Y(I){var l=I.tag;if(l===5||l===26||l===27||l===6)return I;for(I=I.child;I!==null;){if(l=Y(I),l!==null)return l;I=I.sibling}return null}var D=Object.assign,K=Symbol.for("react.element"),bI=Symbol.for("react.transitional.element"),xI=Symbol.for("react.portal"),DI=Symbol.for("react.fragment"),zl=Symbol.for("react.strict_mode"),BI=Symbol.for("react.profiler"),hI=Symbol.for("react.consumer"),P=Symbol.for("react.context"),VI=Symbol.for("react.forward_ref"),KI=Symbol.for("react.suspense"),rI=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),XI=Symbol.for("react.lazy"),QI=Symbol.for("react.activity"),Zt=Symbol.for("react.memo_cache_sentinel"),_l=Symbol.iterator;function JI(I){return I===null||typeof I!="object"?null:(I=_l&&I[_l]||I["@@iterator"],typeof I=="function"?I:null)}var Et=Symbol.for("react.client.reference");function Ul(I){if(I==null)return null;if(typeof I=="function")return I.$$typeof===Et?null:I.displayName||I.name||null;if(typeof I=="string")return I;switch(I){case DI:return"Fragment";case BI:return"Profiler";case zl:return"StrictMode";case KI:return"Suspense";case rI:return"SuspenseList";case QI:return"Activity"}if(typeof I=="object")switch(I.$$typeof){case xI:return"Portal";case P:return I.displayName||"Context";case hI:return(I._context.displayName||"Context")+".Consumer";case VI:var l=I.render;return I=I.displayName,I||(I=l.displayName||l.name||"",I=I!==""?"ForwardRef("+I+")":"ForwardRef"),I;case L:return l=I.displayName||null,l!==null?l:Ul(I.type)||"Memo";case XI:l=I._payload,I=I._init;try{return Ul(I(l))}catch{}}return null}var El=Array.isArray,g=X.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,A=R.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B={pending:!1,data:null,method:null,action:null},cI=[],dI=-1;function s(I){return{current:I}}function E(I){0>dI||(I.current=cI[dI],cI[dI]=null,dI--)}function p(I,l){dI++,cI[dI]=I.current,I.current=l}var U=s(null),Q=s(null),J=s(null),uI=s(null);function ZI(I,l){switch(p(J,l),p(Q,I),p(U,null),l.nodeType){case 9:case 11:I=(I=l.documentElement)&&(I=I.namespaceURI)?Y3(I):0;break;default:if(I=l.tagName,l=l.namespaceURI)l=Y3(l),I=G3(l,I);else switch(I){case"svg":I=1;break;case"math":I=2;break;default:I=0}}E(U),p(U,I)}function zI(){E(U),E(Q),E(J)}function Ma(I){I.memoizedState!==null&&p(uI,I);var l=U.current,t=G3(l,I.type);l!==t&&(p(Q,I),p(U,t))}function Tu(I){Q.current===I&&(E(U),E(Q)),uI.current===I&&(E(uI),ru._currentValue=B)}var Xe,vc;function Tt(I){if(Xe===void 0)try{throw Error()}catch(t){var l=t.stack.trim().match(/\n( *(at )?)/);Xe=l&&l[1]||"",vc=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xe+I+vc}var Qe=!1;function Ze(I,l){if(!I||Qe)return"";Qe=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(l){var z=function(){throw Error()};if(Object.defineProperty(z.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(z,[])}catch(h){var y=h}Reflect.construct(I,[],z)}else{try{z.call()}catch(h){y=h}I.call(z.prototype)}}else{try{throw Error()}catch(h){y=h}(z=I())&&typeof z.catch=="function"&&z.catch(function(){})}}catch(h){if(h&&y&&typeof h.stack=="string")return[h.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var e=a.DetermineComponentFrameRoot(),n=e[0],c=e[1];if(n&&c){var f=n.split(`
`),v=c.split(`
`);for(u=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;u<v.length&&!v[u].includes("DetermineComponentFrameRoot");)u++;if(a===f.length||u===v.length)for(a=f.length-1,u=v.length-1;1<=a&&0<=u&&f[a]!==v[u];)u--;for(;1<=a&&0<=u;a--,u--)if(f[a]!==v[u]){if(a!==1||u!==1)do if(a--,u--,0>u||f[a]!==v[u]){var r=`
`+f[a].replace(" at new "," at ");return I.displayName&&r.includes("<anonymous>")&&(r=r.replace("<anonymous>",I.displayName)),r}while(1<=a&&0<=u);break}}}finally{Qe=!1,Error.prepareStackTrace=t}return(t=I?I.displayName||I.name:"")?Tt(t):""}function D2(I,l){switch(I.tag){case 26:case 27:case 5:return Tt(I.type);case 16:return Tt("Lazy");case 13:return I.child!==l&&l!==null?Tt("Suspense Fallback"):Tt("Suspense");case 19:return Tt("SuspenseList");case 0:case 15:return Ze(I.type,!1);case 11:return Ze(I.type.render,!1);case 1:return Ze(I.type,!0);case 31:return Tt("Activity");default:return""}}function yc(I){try{var l="",t=null;do l+=D2(I,t),t=I,I=I.return;while(I);return l}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Le=Object.prototype.hasOwnProperty,Ve=T.unstable_scheduleCallback,Ke=T.unstable_cancelCallback,N2=T.unstable_shouldYield,U2=T.unstable_requestPaint,ll=T.unstable_now,x2=T.unstable_getCurrentPriorityLevel,hc=T.unstable_ImmediatePriority,rc=T.unstable_UserBlockingPriority,Au=T.unstable_NormalPriority,H2=T.unstable_LowPriority,gc=T.unstable_IdlePriority,R2=T.log,j2=T.unstable_setDisableYieldValue,Da=null,tl=null;function kl(I){if(typeof R2=="function"&&j2(I),tl&&typeof tl.setStrictMode=="function")try{tl.setStrictMode(Da,I)}catch{}}var al=Math.clz32?Math.clz32:B2,q2=Math.log,C2=Math.LN2;function B2(I){return I>>>=0,I===0?32:31-(q2(I)/C2|0)|0}var pu=256,_u=262144,Ou=4194304;function At(I){var l=I&42;if(l!==0)return l;switch(I&-I){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return I&261888;case 262144:case 524288:case 1048576:case 2097152:return I&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return I&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return I}}function Mu(I,l,t){var a=I.pendingLanes;if(a===0)return 0;var u=0,e=I.suspendedLanes,n=I.pingedLanes;I=I.warmLanes;var c=a&134217727;return c!==0?(a=c&~e,a!==0?u=At(a):(n&=c,n!==0?u=At(n):t||(t=c&~I,t!==0&&(u=At(t))))):(c=a&~e,c!==0?u=At(c):n!==0?u=At(n):t||(t=a&~I,t!==0&&(u=At(t)))),u===0?0:l!==0&&l!==u&&(l&e)===0&&(e=u&-u,t=l&-l,e>=t||e===32&&(t&4194048)!==0)?l:u}function Na(I,l){return(I.pendingLanes&~(I.suspendedLanes&~I.pingedLanes)&l)===0}function Y2(I,l){switch(I){case 1:case 2:case 4:case 8:case 64:return l+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sc(){var I=Ou;return Ou<<=1,(Ou&62914560)===0&&(Ou=4194304),I}function Je(I){for(var l=[],t=0;31>t;t++)l.push(I);return l}function Ua(I,l){I.pendingLanes|=l,l!==268435456&&(I.suspendedLanes=0,I.pingedLanes=0,I.warmLanes=0)}function G2(I,l,t,a,u,e){var n=I.pendingLanes;I.pendingLanes=t,I.suspendedLanes=0,I.pingedLanes=0,I.warmLanes=0,I.expiredLanes&=t,I.entangledLanes&=t,I.errorRecoveryDisabledLanes&=t,I.shellSuspendCounter=0;var c=I.entanglements,f=I.expirationTimes,v=I.hiddenUpdates;for(t=n&~t;0<t;){var r=31-al(t),z=1<<r;c[r]=0,f[r]=-1;var y=v[r];if(y!==null)for(v[r]=null,r=0;r<y.length;r++){var h=y[r];h!==null&&(h.lane&=-536870913)}t&=~z}a!==0&&bc(I,a,0),e!==0&&u===0&&I.tag!==0&&(I.suspendedLanes|=e&~(n&~l))}function bc(I,l,t){I.pendingLanes|=l,I.suspendedLanes&=~l;var a=31-al(l);I.entangledLanes|=l,I.entanglements[a]=I.entanglements[a]|1073741824|t&261930}function zc(I,l){var t=I.entangledLanes|=l;for(I=I.entanglements;t;){var a=31-al(t),u=1<<a;u&l|I[a]&l&&(I[a]|=l),t&=~u}}function Ec(I,l){var t=l&-l;return t=(t&42)!==0?1:we(t),(t&(I.suspendedLanes|l))!==0?0:t}function we(I){switch(I){case 2:I=1;break;case 8:I=4;break;case 32:I=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:I=128;break;case 268435456:I=134217728;break;default:I=0}return I}function We(I){return I&=-I,2<I?8<I?(I&134217727)!==0?32:268435456:8:2}function Tc(){var I=A.p;return I!==0?I:(I=window.event,I===void 0?32:i2(I.type))}function Ac(I,l){var t=A.p;try{return A.p=I,l()}finally{A.p=t}}var $l=Math.random().toString(36).slice(2),HI="__reactFiber$"+$l,wI="__reactProps$"+$l,Lt="__reactContainer$"+$l,ke="__reactEvents$"+$l,X2="__reactListeners$"+$l,Q2="__reactHandles$"+$l,pc="__reactResources$"+$l,xa="__reactMarker$"+$l;function $e(I){delete I[HI],delete I[wI],delete I[ke],delete I[X2],delete I[Q2]}function Vt(I){var l=I[HI];if(l)return l;for(var t=I.parentNode;t;){if(l=t[Lt]||t[HI]){if(t=l.alternate,l.child!==null||t!==null&&t.child!==null)for(I=J3(I);I!==null;){if(t=I[HI])return t;I=J3(I)}return l}I=t,t=I.parentNode}return null}function Kt(I){if(I=I[HI]||I[Lt]){var l=I.tag;if(l===5||l===6||l===13||l===31||l===26||l===27||l===3)return I}return null}function Ha(I){var l=I.tag;if(l===5||l===26||l===27||l===6)return I.stateNode;throw Error(o(33))}function Jt(I){var l=I[pc];return l||(l=I[pc]={hoistableStyles:new Map,hoistableScripts:new Map}),l}function NI(I){I[xa]=!0}var _c=new Set,Oc={};function pt(I,l){wt(I,l),wt(I+"Capture",l)}function wt(I,l){for(Oc[I]=l,I=0;I<l.length;I++)_c.add(l[I])}var Z2=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mc={},Dc={};function L2(I){return Le.call(Dc,I)?!0:Le.call(Mc,I)?!1:Z2.test(I)?Dc[I]=!0:(Mc[I]=!0,!1)}function Du(I,l,t){if(L2(l))if(t===null)I.removeAttribute(l);else{switch(typeof t){case"undefined":case"function":case"symbol":I.removeAttribute(l);return;case"boolean":var a=l.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){I.removeAttribute(l);return}}I.setAttribute(l,""+t)}}function Nu(I,l,t){if(t===null)I.removeAttribute(l);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":I.removeAttribute(l);return}I.setAttribute(l,""+t)}}function xl(I,l,t,a){if(a===null)I.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":I.removeAttribute(t);return}I.setAttributeNS(l,t,""+a)}}function dl(I){switch(typeof I){case"bigint":case"boolean":case"number":case"string":case"undefined":return I;case"object":return I;default:return""}}function Nc(I){var l=I.type;return(I=I.nodeName)&&I.toLowerCase()==="input"&&(l==="checkbox"||l==="radio")}function V2(I,l,t){var a=Object.getOwnPropertyDescriptor(I.constructor.prototype,l);if(!I.hasOwnProperty(l)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,e=a.set;return Object.defineProperty(I,l,{configurable:!0,get:function(){return u.call(this)},set:function(n){t=""+n,e.call(this,n)}}),Object.defineProperty(I,l,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(n){t=""+n},stopTracking:function(){I._valueTracker=null,delete I[l]}}}}function Fe(I){if(!I._valueTracker){var l=Nc(I)?"checked":"value";I._valueTracker=V2(I,l,""+I[l])}}function Uc(I){if(!I)return!1;var l=I._valueTracker;if(!l)return!0;var t=l.getValue(),a="";return I&&(a=Nc(I)?I.checked?"true":"false":I.value),I=a,I!==t?(l.setValue(I),!0):!1}function Uu(I){if(I=I||(typeof document<"u"?document:void 0),typeof I>"u")return null;try{return I.activeElement||I.body}catch{return I.body}}var K2=/[\n"\\]/g;function ol(I){return I.replace(K2,function(l){return"\\"+l.charCodeAt(0).toString(16)+" "})}function Pe(I,l,t,a,u,e,n,c){I.name="",n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?I.type=n:I.removeAttribute("type"),l!=null?n==="number"?(l===0&&I.value===""||I.value!=l)&&(I.value=""+dl(l)):I.value!==""+dl(l)&&(I.value=""+dl(l)):n!=="submit"&&n!=="reset"||I.removeAttribute("value"),l!=null?I1(I,n,dl(l)):t!=null?I1(I,n,dl(t)):a!=null&&I.removeAttribute("value"),u==null&&e!=null&&(I.defaultChecked=!!e),u!=null&&(I.checked=u&&typeof u!="function"&&typeof u!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?I.name=""+dl(c):I.removeAttribute("name")}function xc(I,l,t,a,u,e,n,c){if(e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"&&(I.type=e),l!=null||t!=null){if(!(e!=="submit"&&e!=="reset"||l!=null)){Fe(I);return}t=t!=null?""+dl(t):"",l=l!=null?""+dl(l):t,c||l===I.value||(I.value=l),I.defaultValue=l}a=a??u,a=typeof a!="function"&&typeof a!="symbol"&&!!a,I.checked=c?I.checked:!!a,I.defaultChecked=!!a,n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(I.name=n),Fe(I)}function I1(I,l,t){l==="number"&&Uu(I.ownerDocument)===I||I.defaultValue===""+t||(I.defaultValue=""+t)}function Wt(I,l,t,a){if(I=I.options,l){l={};for(var u=0;u<t.length;u++)l["$"+t[u]]=!0;for(t=0;t<I.length;t++)u=l.hasOwnProperty("$"+I[t].value),I[t].selected!==u&&(I[t].selected=u),u&&a&&(I[t].defaultSelected=!0)}else{for(t=""+dl(t),l=null,u=0;u<I.length;u++){if(I[u].value===t){I[u].selected=!0,a&&(I[u].defaultSelected=!0);return}l!==null||I[u].disabled||(l=I[u])}l!==null&&(l.selected=!0)}}function Hc(I,l,t){if(l!=null&&(l=""+dl(l),l!==I.value&&(I.value=l),t==null)){I.defaultValue!==l&&(I.defaultValue=l);return}I.defaultValue=t!=null?""+dl(t):""}function Rc(I,l,t,a){if(l==null){if(a!=null){if(t!=null)throw Error(o(92));if(El(a)){if(1<a.length)throw Error(o(93));a=a[0]}t=a}t==null&&(t=""),l=t}t=dl(l),I.defaultValue=t,a=I.textContent,a===t&&a!==""&&a!==null&&(I.value=a),Fe(I)}function kt(I,l){if(l){var t=I.firstChild;if(t&&t===I.lastChild&&t.nodeType===3){t.nodeValue=l;return}}I.textContent=l}var J2=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function jc(I,l,t){var a=l.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?I.setProperty(l,""):l==="float"?I.cssFloat="":I[l]="":a?I.setProperty(l,t):typeof t!="number"||t===0||J2.has(l)?l==="float"?I.cssFloat=t:I[l]=(""+t).trim():I[l]=t+"px"}function qc(I,l,t){if(l!=null&&typeof l!="object")throw Error(o(62));if(I=I.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||l!=null&&l.hasOwnProperty(a)||(a.indexOf("--")===0?I.setProperty(a,""):a==="float"?I.cssFloat="":I[a]="");for(var u in l)a=l[u],l.hasOwnProperty(u)&&t[u]!==a&&jc(I,u,a)}else for(var e in l)l.hasOwnProperty(e)&&jc(I,e,l[e])}function l1(I){if(I.indexOf("-")===-1)return!1;switch(I){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var w2=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),W2=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xu(I){return W2.test(""+I)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":I}function Hl(){}var t1=null;function a1(I){return I=I.target||I.srcElement||window,I.correspondingUseElement&&(I=I.correspondingUseElement),I.nodeType===3?I.parentNode:I}var $t=null,Ft=null;function Cc(I){var l=Kt(I);if(l&&(I=l.stateNode)){var t=I[wI]||null;I:switch(I=l.stateNode,l.type){case"input":if(Pe(I,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),l=t.name,t.type==="radio"&&l!=null){for(t=I;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+ol(""+l)+'"][type="radio"]'),l=0;l<t.length;l++){var a=t[l];if(a!==I&&a.form===I.form){var u=a[wI]||null;if(!u)throw Error(o(90));Pe(a,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(l=0;l<t.length;l++)a=t[l],a.form===I.form&&Uc(a)}break I;case"textarea":Hc(I,t.value,t.defaultValue);break I;case"select":l=t.value,l!=null&&Wt(I,!!t.multiple,l,!1)}}}var u1=!1;function Bc(I,l,t){if(u1)return I(l,t);u1=!0;try{var a=I(l);return a}finally{if(u1=!1,($t!==null||Ft!==null)&&(Se(),$t&&(l=$t,I=Ft,Ft=$t=null,Cc(l),I)))for(l=0;l<I.length;l++)Cc(I[l])}}function Ra(I,l){var t=I.stateNode;if(t===null)return null;var a=t[wI]||null;if(a===null)return null;t=a[l];I:switch(l){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(I=I.type,a=!(I==="button"||I==="input"||I==="select"||I==="textarea")),I=!a;break I;default:I=!1}if(I)return null;if(t&&typeof t!="function")throw Error(o(231,l,typeof t));return t}var Rl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),e1=!1;if(Rl)try{var ja={};Object.defineProperty(ja,"passive",{get:function(){e1=!0}}),window.addEventListener("test",ja,ja),window.removeEventListener("test",ja,ja)}catch{e1=!1}var Fl=null,n1=null,Hu=null;function Yc(){if(Hu)return Hu;var I,l=n1,t=l.length,a,u="value"in Fl?Fl.value:Fl.textContent,e=u.length;for(I=0;I<t&&l[I]===u[I];I++);var n=t-I;for(a=1;a<=n&&l[t-a]===u[e-a];a++);return Hu=u.slice(I,1<a?1-a:void 0)}function Ru(I){var l=I.keyCode;return"charCode"in I?(I=I.charCode,I===0&&l===13&&(I=13)):I=l,I===10&&(I=13),32<=I||I===13?I:0}function ju(){return!0}function Gc(){return!1}function WI(I){function l(t,a,u,e,n){this._reactName=t,this._targetInst=u,this.type=a,this.nativeEvent=e,this.target=n,this.currentTarget=null;for(var c in I)I.hasOwnProperty(c)&&(t=I[c],this[c]=t?t(e):e[c]);return this.isDefaultPrevented=(e.defaultPrevented!=null?e.defaultPrevented:e.returnValue===!1)?ju:Gc,this.isPropagationStopped=Gc,this}return D(l.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ju)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ju)},persist:function(){},isPersistent:ju}),l}var _t={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(I){return I.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qu=WI(_t),qa=D({},_t,{view:0,detail:0}),k2=WI(qa),c1,f1,Ca,Cu=D({},qa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:s1,button:0,buttons:0,relatedTarget:function(I){return I.relatedTarget===void 0?I.fromElement===I.srcElement?I.toElement:I.fromElement:I.relatedTarget},movementX:function(I){return"movementX"in I?I.movementX:(I!==Ca&&(Ca&&I.type==="mousemove"?(c1=I.screenX-Ca.screenX,f1=I.screenY-Ca.screenY):f1=c1=0,Ca=I),c1)},movementY:function(I){return"movementY"in I?I.movementY:f1}}),Xc=WI(Cu),$2=D({},Cu,{dataTransfer:0}),F2=WI($2),P2=D({},qa,{relatedTarget:0}),i1=WI(P2),I4=D({},_t,{animationName:0,elapsedTime:0,pseudoElement:0}),l4=WI(I4),t4=D({},_t,{clipboardData:function(I){return"clipboardData"in I?I.clipboardData:window.clipboardData}}),a4=WI(t4),u4=D({},_t,{data:0}),Qc=WI(u4),e4={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},n4={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},c4={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function f4(I){var l=this.nativeEvent;return l.getModifierState?l.getModifierState(I):(I=c4[I])?!!l[I]:!1}function s1(){return f4}var i4=D({},qa,{key:function(I){if(I.key){var l=e4[I.key]||I.key;if(l!=="Unidentified")return l}return I.type==="keypress"?(I=Ru(I),I===13?"Enter":String.fromCharCode(I)):I.type==="keydown"||I.type==="keyup"?n4[I.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:s1,charCode:function(I){return I.type==="keypress"?Ru(I):0},keyCode:function(I){return I.type==="keydown"||I.type==="keyup"?I.keyCode:0},which:function(I){return I.type==="keypress"?Ru(I):I.type==="keydown"||I.type==="keyup"?I.keyCode:0}}),s4=WI(i4),d4=D({},Cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zc=WI(d4),o4=D({},qa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:s1}),m4=WI(o4),v4=D({},_t,{propertyName:0,elapsedTime:0,pseudoElement:0}),y4=WI(v4),h4=D({},Cu,{deltaX:function(I){return"deltaX"in I?I.deltaX:"wheelDeltaX"in I?-I.wheelDeltaX:0},deltaY:function(I){return"deltaY"in I?I.deltaY:"wheelDeltaY"in I?-I.wheelDeltaY:"wheelDelta"in I?-I.wheelDelta:0},deltaZ:0,deltaMode:0}),r4=WI(h4),g4=D({},_t,{newState:0,oldState:0}),S4=WI(g4),b4=[9,13,27,32],d1=Rl&&"CompositionEvent"in window,Ba=null;Rl&&"documentMode"in document&&(Ba=document.documentMode);var z4=Rl&&"TextEvent"in window&&!Ba,Lc=Rl&&(!d1||Ba&&8<Ba&&11>=Ba),Vc=" ",Kc=!1;function Jc(I,l){switch(I){case"keyup":return b4.indexOf(l.keyCode)!==-1;case"keydown":return l.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wc(I){return I=I.detail,typeof I=="object"&&"data"in I?I.data:null}var Pt=!1;function E4(I,l){switch(I){case"compositionend":return wc(l);case"keypress":return l.which!==32?null:(Kc=!0,Vc);case"textInput":return I=l.data,I===Vc&&Kc?null:I;default:return null}}function T4(I,l){if(Pt)return I==="compositionend"||!d1&&Jc(I,l)?(I=Yc(),Hu=n1=Fl=null,Pt=!1,I):null;switch(I){case"paste":return null;case"keypress":if(!(l.ctrlKey||l.altKey||l.metaKey)||l.ctrlKey&&l.altKey){if(l.char&&1<l.char.length)return l.char;if(l.which)return String.fromCharCode(l.which)}return null;case"compositionend":return Lc&&l.locale!=="ko"?null:l.data;default:return null}}var A4={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wc(I){var l=I&&I.nodeName&&I.nodeName.toLowerCase();return l==="input"?!!A4[I.type]:l==="textarea"}function kc(I,l,t,a){$t?Ft?Ft.push(a):Ft=[a]:$t=a,l=_e(l,"onChange"),0<l.length&&(t=new qu("onChange","change",null,t,a),I.push({event:t,listeners:l}))}var Ya=null,Ga=null;function p4(I){H3(I,0)}function Bu(I){var l=Ha(I);if(Uc(l))return I}function $c(I,l){if(I==="change")return l}var Fc=!1;if(Rl){var o1;if(Rl){var m1="oninput"in document;if(!m1){var Pc=document.createElement("div");Pc.setAttribute("oninput","return;"),m1=typeof Pc.oninput=="function"}o1=m1}else o1=!1;Fc=o1&&(!document.documentMode||9<document.documentMode)}function If(){Ya&&(Ya.detachEvent("onpropertychange",lf),Ga=Ya=null)}function lf(I){if(I.propertyName==="value"&&Bu(Ga)){var l=[];kc(l,Ga,I,a1(I)),Bc(p4,l)}}function _4(I,l,t){I==="focusin"?(If(),Ya=l,Ga=t,Ya.attachEvent("onpropertychange",lf)):I==="focusout"&&If()}function O4(I){if(I==="selectionchange"||I==="keyup"||I==="keydown")return Bu(Ga)}function M4(I,l){if(I==="click")return Bu(l)}function D4(I,l){if(I==="input"||I==="change")return Bu(l)}function N4(I,l){return I===l&&(I!==0||1/I===1/l)||I!==I&&l!==l}var ul=typeof Object.is=="function"?Object.is:N4;function Xa(I,l){if(ul(I,l))return!0;if(typeof I!="object"||I===null||typeof l!="object"||l===null)return!1;var t=Object.keys(I),a=Object.keys(l);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var u=t[a];if(!Le.call(l,u)||!ul(I[u],l[u]))return!1}return!0}function tf(I){for(;I&&I.firstChild;)I=I.firstChild;return I}function af(I,l){var t=tf(I);I=0;for(var a;t;){if(t.nodeType===3){if(a=I+t.textContent.length,I<=l&&a>=l)return{node:t,offset:l-I};I=a}I:{for(;t;){if(t.nextSibling){t=t.nextSibling;break I}t=t.parentNode}t=void 0}t=tf(t)}}function uf(I,l){return I&&l?I===l?!0:I&&I.nodeType===3?!1:l&&l.nodeType===3?uf(I,l.parentNode):"contains"in I?I.contains(l):I.compareDocumentPosition?!!(I.compareDocumentPosition(l)&16):!1:!1}function ef(I){I=I!=null&&I.ownerDocument!=null&&I.ownerDocument.defaultView!=null?I.ownerDocument.defaultView:window;for(var l=Uu(I.document);l instanceof I.HTMLIFrameElement;){try{var t=typeof l.contentWindow.location.href=="string"}catch{t=!1}if(t)I=l.contentWindow;else break;l=Uu(I.document)}return l}function v1(I){var l=I&&I.nodeName&&I.nodeName.toLowerCase();return l&&(l==="input"&&(I.type==="text"||I.type==="search"||I.type==="tel"||I.type==="url"||I.type==="password")||l==="textarea"||I.contentEditable==="true")}var U4=Rl&&"documentMode"in document&&11>=document.documentMode,Ia=null,y1=null,Qa=null,h1=!1;function nf(I,l,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;h1||Ia==null||Ia!==Uu(a)||(a=Ia,"selectionStart"in a&&v1(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Qa&&Xa(Qa,a)||(Qa=a,a=_e(y1,"onSelect"),0<a.length&&(l=new qu("onSelect","select",null,l,t),I.push({event:l,listeners:a}),l.target=Ia)))}function Ot(I,l){var t={};return t[I.toLowerCase()]=l.toLowerCase(),t["Webkit"+I]="webkit"+l,t["Moz"+I]="moz"+l,t}var la={animationend:Ot("Animation","AnimationEnd"),animationiteration:Ot("Animation","AnimationIteration"),animationstart:Ot("Animation","AnimationStart"),transitionrun:Ot("Transition","TransitionRun"),transitionstart:Ot("Transition","TransitionStart"),transitioncancel:Ot("Transition","TransitionCancel"),transitionend:Ot("Transition","TransitionEnd")},r1={},cf={};Rl&&(cf=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function Mt(I){if(r1[I])return r1[I];if(!la[I])return I;var l=la[I],t;for(t in l)if(l.hasOwnProperty(t)&&t in cf)return r1[I]=l[t];return I}var ff=Mt("animationend"),sf=Mt("animationiteration"),df=Mt("animationstart"),x4=Mt("transitionrun"),H4=Mt("transitionstart"),R4=Mt("transitioncancel"),of=Mt("transitionend"),mf=new Map,g1="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");g1.push("scrollEnd");function Tl(I,l){mf.set(I,l),pt(l,[I])}var Yu=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var l=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(l))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)},ml=[],ta=0,S1=0;function Gu(){for(var I=ta,l=S1=ta=0;l<I;){var t=ml[l];ml[l++]=null;var a=ml[l];ml[l++]=null;var u=ml[l];ml[l++]=null;var e=ml[l];if(ml[l++]=null,a!==null&&u!==null){var n=a.pending;n===null?u.next=u:(u.next=n.next,n.next=u),a.pending=u}e!==0&&vf(t,u,e)}}function Xu(I,l,t,a){ml[ta++]=I,ml[ta++]=l,ml[ta++]=t,ml[ta++]=a,S1|=a,I.lanes|=a,I=I.alternate,I!==null&&(I.lanes|=a)}function b1(I,l,t,a){return Xu(I,l,t,a),Qu(I)}function Dt(I,l){return Xu(I,null,null,l),Qu(I)}function vf(I,l,t){I.lanes|=t;var a=I.alternate;a!==null&&(a.lanes|=t);for(var u=!1,e=I.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),e.tag===22&&(I=e.stateNode,I===null||I._visibility&1||(u=!0)),I=e,e=e.return;return I.tag===3?(e=I.stateNode,u&&l!==null&&(u=31-al(t),I=e.hiddenUpdates,a=I[u],a===null?I[u]=[l]:a.push(l),l.lane=t|536870912),e):null}function Qu(I){if(50<su)throw su=0,Nn=null,Error(o(185));for(var l=I.return;l!==null;)I=l,l=I.return;return I.tag===3?I.stateNode:null}var aa={};function j4(I,l,t,a){this.tag=I,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function el(I,l,t,a){return new j4(I,l,t,a)}function z1(I){return I=I.prototype,!(!I||!I.isReactComponent)}function jl(I,l){var t=I.alternate;return t===null?(t=el(I.tag,l,I.key,I.mode),t.elementType=I.elementType,t.type=I.type,t.stateNode=I.stateNode,t.alternate=I,I.alternate=t):(t.pendingProps=l,t.type=I.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=I.flags&65011712,t.childLanes=I.childLanes,t.lanes=I.lanes,t.child=I.child,t.memoizedProps=I.memoizedProps,t.memoizedState=I.memoizedState,t.updateQueue=I.updateQueue,l=I.dependencies,t.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},t.sibling=I.sibling,t.index=I.index,t.ref=I.ref,t.refCleanup=I.refCleanup,t}function yf(I,l){I.flags&=65011714;var t=I.alternate;return t===null?(I.childLanes=0,I.lanes=l,I.child=null,I.subtreeFlags=0,I.memoizedProps=null,I.memoizedState=null,I.updateQueue=null,I.dependencies=null,I.stateNode=null):(I.childLanes=t.childLanes,I.lanes=t.lanes,I.child=t.child,I.subtreeFlags=0,I.deletions=null,I.memoizedProps=t.memoizedProps,I.memoizedState=t.memoizedState,I.updateQueue=t.updateQueue,I.type=t.type,l=t.dependencies,I.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext}),I}function Zu(I,l,t,a,u,e){var n=0;if(a=I,typeof I=="function")z1(I)&&(n=1);else if(typeof I=="string")n=G5(I,t,U.current)?26:I==="html"||I==="head"||I==="body"?27:5;else I:switch(I){case QI:return I=el(31,t,l,u),I.elementType=QI,I.lanes=e,I;case DI:return Nt(t.children,u,e,l);case zl:n=8,u|=24;break;case BI:return I=el(12,t,l,u|2),I.elementType=BI,I.lanes=e,I;case KI:return I=el(13,t,l,u),I.elementType=KI,I.lanes=e,I;case rI:return I=el(19,t,l,u),I.elementType=rI,I.lanes=e,I;default:if(typeof I=="object"&&I!==null)switch(I.$$typeof){case P:n=10;break I;case hI:n=9;break I;case VI:n=11;break I;case L:n=14;break I;case XI:n=16,a=null;break I}n=29,t=Error(o(130,I===null?"null":typeof I,"")),a=null}return l=el(n,t,l,u),l.elementType=I,l.type=a,l.lanes=e,l}function Nt(I,l,t,a){return I=el(7,I,a,l),I.lanes=t,I}function E1(I,l,t){return I=el(6,I,null,l),I.lanes=t,I}function hf(I){var l=el(18,null,null,0);return l.stateNode=I,l}function T1(I,l,t){return l=el(4,I.children!==null?I.children:[],I.key,l),l.lanes=t,l.stateNode={containerInfo:I.containerInfo,pendingChildren:null,implementation:I.implementation},l}var rf=new WeakMap;function vl(I,l){if(typeof I=="object"&&I!==null){var t=rf.get(I);return t!==void 0?t:(l={value:I,source:l,stack:yc(l)},rf.set(I,l),l)}return{value:I,source:l,stack:yc(l)}}var ua=[],ea=0,Lu=null,Za=0,yl=[],hl=0,Pl=null,Ol=1,Ml="";function ql(I,l){ua[ea++]=Za,ua[ea++]=Lu,Lu=I,Za=l}function gf(I,l,t){yl[hl++]=Ol,yl[hl++]=Ml,yl[hl++]=Pl,Pl=I;var a=Ol;I=Ml;var u=32-al(a)-1;a&=~(1<<u),t+=1;var e=32-al(l)+u;if(30<e){var n=u-u%5;e=(a&(1<<n)-1).toString(32),a>>=n,u-=n,Ol=1<<32-al(l)+u|t<<u|a,Ml=e+I}else Ol=1<<e|t<<u|a,Ml=I}function A1(I){I.return!==null&&(ql(I,1),gf(I,1,0))}function p1(I){for(;I===Lu;)Lu=ua[--ea],ua[ea]=null,Za=ua[--ea],ua[ea]=null;for(;I===Pl;)Pl=yl[--hl],yl[hl]=null,Ml=yl[--hl],yl[hl]=null,Ol=yl[--hl],yl[hl]=null}function Sf(I,l){yl[hl++]=Ol,yl[hl++]=Ml,yl[hl++]=Pl,Ol=l.id,Ml=l.overflow,Pl=I}var RI=null,mI=null,F=!1,It=null,rl=!1,_1=Error(o(519));function lt(I){var l=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw La(vl(l,I)),_1}function bf(I){var l=I.stateNode,t=I.type,a=I.memoizedProps;switch(l[HI]=I,l[wI]=a,t){case"dialog":W("cancel",l),W("close",l);break;case"iframe":case"object":case"embed":W("load",l);break;case"video":case"audio":for(t=0;t<ou.length;t++)W(ou[t],l);break;case"source":W("error",l);break;case"img":case"image":case"link":W("error",l),W("load",l);break;case"details":W("toggle",l);break;case"input":W("invalid",l),xc(l,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":W("invalid",l);break;case"textarea":W("invalid",l),Rc(l,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||l.textContent===""+t||a.suppressHydrationWarning===!0||C3(l.textContent,t)?(a.popover!=null&&(W("beforetoggle",l),W("toggle",l)),a.onScroll!=null&&W("scroll",l),a.onScrollEnd!=null&&W("scrollend",l),a.onClick!=null&&(l.onclick=Hl),l=!0):l=!1,l||lt(I,!0)}function zf(I){for(RI=I.return;RI;)switch(RI.tag){case 5:case 31:case 13:rl=!1;return;case 27:case 3:rl=!0;return;default:RI=RI.return}}function na(I){if(I!==RI)return!1;if(!F)return zf(I),F=!0,!1;var l=I.tag,t;if((t=l!==3&&l!==27)&&((t=l===5)&&(t=I.type,t=!(t!=="form"&&t!=="button")||Vn(I.type,I.memoizedProps)),t=!t),t&&mI&&lt(I),zf(I),l===13){if(I=I.memoizedState,I=I!==null?I.dehydrated:null,!I)throw Error(o(317));mI=K3(I)}else if(l===31){if(I=I.memoizedState,I=I!==null?I.dehydrated:null,!I)throw Error(o(317));mI=K3(I)}else l===27?(l=mI,yt(I.type)?(I=kn,kn=null,mI=I):mI=l):mI=RI?Sl(I.stateNode.nextSibling):null;return!0}function Ut(){mI=RI=null,F=!1}function O1(){var I=It;return I!==null&&(PI===null?PI=I:PI.push.apply(PI,I),It=null),I}function La(I){It===null?It=[I]:It.push(I)}var M1=s(null),xt=null,Cl=null;function tt(I,l,t){p(M1,l._currentValue),l._currentValue=t}function Bl(I){I._currentValue=M1.current,E(M1)}function D1(I,l,t){for(;I!==null;){var a=I.alternate;if((I.childLanes&l)!==l?(I.childLanes|=l,a!==null&&(a.childLanes|=l)):a!==null&&(a.childLanes&l)!==l&&(a.childLanes|=l),I===t)break;I=I.return}}function N1(I,l,t,a){var u=I.child;for(u!==null&&(u.return=I);u!==null;){var e=u.dependencies;if(e!==null){var n=u.child;e=e.firstContext;I:for(;e!==null;){var c=e;e=u;for(var f=0;f<l.length;f++)if(c.context===l[f]){e.lanes|=t,c=e.alternate,c!==null&&(c.lanes|=t),D1(e.return,t,I),a||(n=null);break I}e=c.next}}else if(u.tag===18){if(n=u.return,n===null)throw Error(o(341));n.lanes|=t,e=n.alternate,e!==null&&(e.lanes|=t),D1(n,t,I),n=null}else n=u.child;if(n!==null)n.return=u;else for(n=u;n!==null;){if(n===I){n=null;break}if(u=n.sibling,u!==null){u.return=n.return,n=u;break}n=n.return}u=n}}function ca(I,l,t,a){I=null;for(var u=l,e=!1;u!==null;){if(!e){if((u.flags&524288)!==0)e=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var n=u.alternate;if(n===null)throw Error(o(387));if(n=n.memoizedProps,n!==null){var c=u.type;ul(u.pendingProps.value,n.value)||(I!==null?I.push(c):I=[c])}}else if(u===uI.current){if(n=u.alternate,n===null)throw Error(o(387));n.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(I!==null?I.push(ru):I=[ru])}u=u.return}I!==null&&N1(l,I,t,a),l.flags|=262144}function Vu(I){for(I=I.firstContext;I!==null;){if(!ul(I.context._currentValue,I.memoizedValue))return!0;I=I.next}return!1}function Ht(I){xt=I,Cl=null,I=I.dependencies,I!==null&&(I.firstContext=null)}function jI(I){return Ef(xt,I)}function Ku(I,l){return xt===null&&Ht(I),Ef(I,l)}function Ef(I,l){var t=l._currentValue;if(l={context:l,memoizedValue:t,next:null},Cl===null){if(I===null)throw Error(o(308));Cl=l,I.dependencies={lanes:0,firstContext:l},I.flags|=524288}else Cl=Cl.next=l;return t}var q4=typeof AbortController<"u"?AbortController:function(){var I=[],l=this.signal={aborted:!1,addEventListener:function(t,a){I.push(a)}};this.abort=function(){l.aborted=!0,I.forEach(function(t){return t()})}},C4=T.unstable_scheduleCallback,B4=T.unstable_NormalPriority,AI={$$typeof:P,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function U1(){return{controller:new q4,data:new Map,refCount:0}}function Va(I){I.refCount--,I.refCount===0&&C4(B4,function(){I.controller.abort()})}var Ka=null,x1=0,fa=0,ia=null;function Y4(I,l){if(Ka===null){var t=Ka=[];x1=0,fa=qn(),ia={status:"pending",value:void 0,then:function(a){t.push(a)}}}return x1++,l.then(Tf,Tf),l}function Tf(){if(--x1===0&&Ka!==null){ia!==null&&(ia.status="fulfilled");var I=Ka;Ka=null,fa=0,ia=null;for(var l=0;l<I.length;l++)(0,I[l])()}}function G4(I,l){var t=[],a={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return I.then(function(){a.status="fulfilled",a.value=l;for(var u=0;u<t.length;u++)(0,t[u])(l)},function(u){for(a.status="rejected",a.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),a}var Af=g.S;g.S=function(I,l){c3=ll(),typeof l=="object"&&l!==null&&typeof l.then=="function"&&Y4(I,l),Af!==null&&Af(I,l)};var Rt=s(null);function H1(){var I=Rt.current;return I!==null?I:oI.pooledCache}function Ju(I,l){l===null?p(Rt,Rt.current):p(Rt,l.pool)}function pf(){var I=H1();return I===null?null:{parent:AI._currentValue,pool:I}}var sa=Error(o(460)),R1=Error(o(474)),wu=Error(o(542)),Wu={then:function(){}};function _f(I){return I=I.status,I==="fulfilled"||I==="rejected"}function Of(I,l,t){switch(t=I[t],t===void 0?I.push(l):t!==l&&(l.then(Hl,Hl),l=t),l.status){case"fulfilled":return l.value;case"rejected":throw I=l.reason,Df(I),I;default:if(typeof l.status=="string")l.then(Hl,Hl);else{if(I=oI,I!==null&&100<I.shellSuspendCounter)throw Error(o(482));I=l,I.status="pending",I.then(function(a){if(l.status==="pending"){var u=l;u.status="fulfilled",u.value=a}},function(a){if(l.status==="pending"){var u=l;u.status="rejected",u.reason=a}})}switch(l.status){case"fulfilled":return l.value;case"rejected":throw I=l.reason,Df(I),I}throw qt=l,sa}}function jt(I){try{var l=I._init;return l(I._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(qt=t,sa):t}}var qt=null;function Mf(){if(qt===null)throw Error(o(459));var I=qt;return qt=null,I}function Df(I){if(I===sa||I===wu)throw Error(o(483))}var da=null,Ja=0;function ku(I){var l=Ja;return Ja+=1,da===null&&(da=[]),Of(da,I,l)}function wa(I,l){l=l.props.ref,I.ref=l!==void 0?l:null}function $u(I,l){throw l.$$typeof===K?Error(o(525)):(I=Object.prototype.toString.call(l),Error(o(31,I==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":I)))}function Nf(I){function l(d,i){if(I){var m=d.deletions;m===null?(d.deletions=[i],d.flags|=16):m.push(i)}}function t(d,i){if(!I)return null;for(;i!==null;)l(d,i),i=i.sibling;return null}function a(d){for(var i=new Map;d!==null;)d.key!==null?i.set(d.key,d):i.set(d.index,d),d=d.sibling;return i}function u(d,i){return d=jl(d,i),d.index=0,d.sibling=null,d}function e(d,i,m){return d.index=m,I?(m=d.alternate,m!==null?(m=m.index,m<i?(d.flags|=67108866,i):m):(d.flags|=67108866,i)):(d.flags|=1048576,i)}function n(d){return I&&d.alternate===null&&(d.flags|=67108866),d}function c(d,i,m,S){return i===null||i.tag!==6?(i=E1(m,d.mode,S),i.return=d,i):(i=u(i,m),i.return=d,i)}function f(d,i,m,S){var q=m.type;return q===DI?r(d,i,m.props.children,S,m.key):i!==null&&(i.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===XI&&jt(q)===i.type)?(i=u(i,m.props),wa(i,m),i.return=d,i):(i=Zu(m.type,m.key,m.props,null,d.mode,S),wa(i,m),i.return=d,i)}function v(d,i,m,S){return i===null||i.tag!==4||i.stateNode.containerInfo!==m.containerInfo||i.stateNode.implementation!==m.implementation?(i=T1(m,d.mode,S),i.return=d,i):(i=u(i,m.children||[]),i.return=d,i)}function r(d,i,m,S,q){return i===null||i.tag!==7?(i=Nt(m,d.mode,S,q),i.return=d,i):(i=u(i,m),i.return=d,i)}function z(d,i,m){if(typeof i=="string"&&i!==""||typeof i=="number"||typeof i=="bigint")return i=E1(""+i,d.mode,m),i.return=d,i;if(typeof i=="object"&&i!==null){switch(i.$$typeof){case bI:return m=Zu(i.type,i.key,i.props,null,d.mode,m),wa(m,i),m.return=d,m;case xI:return i=T1(i,d.mode,m),i.return=d,i;case XI:return i=jt(i),z(d,i,m)}if(El(i)||JI(i))return i=Nt(i,d.mode,m,null),i.return=d,i;if(typeof i.then=="function")return z(d,ku(i),m);if(i.$$typeof===P)return z(d,Ku(d,i),m);$u(d,i)}return null}function y(d,i,m,S){var q=i!==null?i.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return q!==null?null:c(d,i,""+m,S);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case bI:return m.key===q?f(d,i,m,S):null;case xI:return m.key===q?v(d,i,m,S):null;case XI:return m=jt(m),y(d,i,m,S)}if(El(m)||JI(m))return q!==null?null:r(d,i,m,S,null);if(typeof m.then=="function")return y(d,i,ku(m),S);if(m.$$typeof===P)return y(d,i,Ku(d,m),S);$u(d,m)}return null}function h(d,i,m,S,q){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return d=d.get(m)||null,c(i,d,""+S,q);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case bI:return d=d.get(S.key===null?m:S.key)||null,f(i,d,S,q);case xI:return d=d.get(S.key===null?m:S.key)||null,v(i,d,S,q);case XI:return S=jt(S),h(d,i,m,S,q)}if(El(S)||JI(S))return d=d.get(m)||null,r(i,d,S,q,null);if(typeof S.then=="function")return h(d,i,m,ku(S),q);if(S.$$typeof===P)return h(d,i,m,Ku(i,S),q);$u(i,S)}return null}function M(d,i,m,S){for(var q=null,II=null,x=i,V=i=0,$=null;x!==null&&V<m.length;V++){x.index>V?($=x,x=null):$=x.sibling;var lI=y(d,x,m[V],S);if(lI===null){x===null&&(x=$);break}I&&x&&lI.alternate===null&&l(d,x),i=e(lI,i,V),II===null?q=lI:II.sibling=lI,II=lI,x=$}if(V===m.length)return t(d,x),F&&ql(d,V),q;if(x===null){for(;V<m.length;V++)x=z(d,m[V],S),x!==null&&(i=e(x,i,V),II===null?q=x:II.sibling=x,II=x);return F&&ql(d,V),q}for(x=a(x);V<m.length;V++)$=h(x,d,V,m[V],S),$!==null&&(I&&$.alternate!==null&&x.delete($.key===null?V:$.key),i=e($,i,V),II===null?q=$:II.sibling=$,II=$);return I&&x.forEach(function(bt){return l(d,bt)}),F&&ql(d,V),q}function C(d,i,m,S){if(m==null)throw Error(o(151));for(var q=null,II=null,x=i,V=i=0,$=null,lI=m.next();x!==null&&!lI.done;V++,lI=m.next()){x.index>V?($=x,x=null):$=x.sibling;var bt=y(d,x,lI.value,S);if(bt===null){x===null&&(x=$);break}I&&x&&bt.alternate===null&&l(d,x),i=e(bt,i,V),II===null?q=bt:II.sibling=bt,II=bt,x=$}if(lI.done)return t(d,x),F&&ql(d,V),q;if(x===null){for(;!lI.done;V++,lI=m.next())lI=z(d,lI.value,S),lI!==null&&(i=e(lI,i,V),II===null?q=lI:II.sibling=lI,II=lI);return F&&ql(d,V),q}for(x=a(x);!lI.done;V++,lI=m.next())lI=h(x,d,V,lI.value,S),lI!==null&&(I&&lI.alternate!==null&&x.delete(lI.key===null?V:lI.key),i=e(lI,i,V),II===null?q=lI:II.sibling=lI,II=lI);return I&&x.forEach(function($5){return l(d,$5)}),F&&ql(d,V),q}function sI(d,i,m,S){if(typeof m=="object"&&m!==null&&m.type===DI&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case bI:I:{for(var q=m.key;i!==null;){if(i.key===q){if(q=m.type,q===DI){if(i.tag===7){t(d,i.sibling),S=u(i,m.props.children),S.return=d,d=S;break I}}else if(i.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===XI&&jt(q)===i.type){t(d,i.sibling),S=u(i,m.props),wa(S,m),S.return=d,d=S;break I}t(d,i);break}else l(d,i);i=i.sibling}m.type===DI?(S=Nt(m.props.children,d.mode,S,m.key),S.return=d,d=S):(S=Zu(m.type,m.key,m.props,null,d.mode,S),wa(S,m),S.return=d,d=S)}return n(d);case xI:I:{for(q=m.key;i!==null;){if(i.key===q)if(i.tag===4&&i.stateNode.containerInfo===m.containerInfo&&i.stateNode.implementation===m.implementation){t(d,i.sibling),S=u(i,m.children||[]),S.return=d,d=S;break I}else{t(d,i);break}else l(d,i);i=i.sibling}S=T1(m,d.mode,S),S.return=d,d=S}return n(d);case XI:return m=jt(m),sI(d,i,m,S)}if(El(m))return M(d,i,m,S);if(JI(m)){if(q=JI(m),typeof q!="function")throw Error(o(150));return m=q.call(m),C(d,i,m,S)}if(typeof m.then=="function")return sI(d,i,ku(m),S);if(m.$$typeof===P)return sI(d,i,Ku(d,m),S);$u(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,i!==null&&i.tag===6?(t(d,i.sibling),S=u(i,m),S.return=d,d=S):(t(d,i),S=E1(m,d.mode,S),S.return=d,d=S),n(d)):t(d,i)}return function(d,i,m,S){try{Ja=0;var q=sI(d,i,m,S);return da=null,q}catch(x){if(x===sa||x===wu)throw x;var II=el(29,x,null,d.mode);return II.lanes=S,II.return=d,II}finally{}}}var Ct=Nf(!0),Uf=Nf(!1),at=!1;function j1(I){I.updateQueue={baseState:I.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function q1(I,l){I=I.updateQueue,l.updateQueue===I&&(l.updateQueue={baseState:I.baseState,firstBaseUpdate:I.firstBaseUpdate,lastBaseUpdate:I.lastBaseUpdate,shared:I.shared,callbacks:null})}function ut(I){return{lane:I,tag:0,payload:null,callback:null,next:null}}function et(I,l,t){var a=I.updateQueue;if(a===null)return null;if(a=a.shared,(aI&2)!==0){var u=a.pending;return u===null?l.next=l:(l.next=u.next,u.next=l),a.pending=l,l=Qu(I),vf(I,null,t),l}return Xu(I,a,l,t),Qu(I)}function Wa(I,l,t){if(l=l.updateQueue,l!==null&&(l=l.shared,(t&4194048)!==0)){var a=l.lanes;a&=I.pendingLanes,t|=a,l.lanes=t,zc(I,t)}}function C1(I,l){var t=I.updateQueue,a=I.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var u=null,e=null;if(t=t.firstBaseUpdate,t!==null){do{var n={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};e===null?u=e=n:e=e.next=n,t=t.next}while(t!==null);e===null?u=e=l:e=e.next=l}else u=e=l;t={baseState:a.baseState,firstBaseUpdate:u,lastBaseUpdate:e,shared:a.shared,callbacks:a.callbacks},I.updateQueue=t;return}I=t.lastBaseUpdate,I===null?t.firstBaseUpdate=l:I.next=l,t.lastBaseUpdate=l}var B1=!1;function ka(){if(B1){var I=ia;if(I!==null)throw I}}function $a(I,l,t,a){B1=!1;var u=I.updateQueue;at=!1;var e=u.firstBaseUpdate,n=u.lastBaseUpdate,c=u.shared.pending;if(c!==null){u.shared.pending=null;var f=c,v=f.next;f.next=null,n===null?e=v:n.next=v,n=f;var r=I.alternate;r!==null&&(r=r.updateQueue,c=r.lastBaseUpdate,c!==n&&(c===null?r.firstBaseUpdate=v:c.next=v,r.lastBaseUpdate=f))}if(e!==null){var z=u.baseState;n=0,r=v=f=null,c=e;do{var y=c.lane&-536870913,h=y!==c.lane;if(h?(k&y)===y:(a&y)===y){y!==0&&y===fa&&(B1=!0),r!==null&&(r=r.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});I:{var M=I,C=c;y=l;var sI=t;switch(C.tag){case 1:if(M=C.payload,typeof M=="function"){z=M.call(sI,z,y);break I}z=M;break I;case 3:M.flags=M.flags&-65537|128;case 0:if(M=C.payload,y=typeof M=="function"?M.call(sI,z,y):M,y==null)break I;z=D({},z,y);break I;case 2:at=!0}}y=c.callback,y!==null&&(I.flags|=64,h&&(I.flags|=8192),h=u.callbacks,h===null?u.callbacks=[y]:h.push(y))}else h={lane:y,tag:c.tag,payload:c.payload,callback:c.callback,next:null},r===null?(v=r=h,f=z):r=r.next=h,n|=y;if(c=c.next,c===null){if(c=u.shared.pending,c===null)break;h=c,c=h.next,h.next=null,u.lastBaseUpdate=h,u.shared.pending=null}}while(!0);r===null&&(f=z),u.baseState=f,u.firstBaseUpdate=v,u.lastBaseUpdate=r,e===null&&(u.shared.lanes=0),st|=n,I.lanes=n,I.memoizedState=z}}function xf(I,l){if(typeof I!="function")throw Error(o(191,I));I.call(l)}function Hf(I,l){var t=I.callbacks;if(t!==null)for(I.callbacks=null,I=0;I<t.length;I++)xf(t[I],l)}var oa=s(null),Fu=s(0);function Rf(I,l){I=Jl,p(Fu,I),p(oa,l),Jl=I|l.baseLanes}function Y1(){p(Fu,Jl),p(oa,oa.current)}function G1(){Jl=Fu.current,E(oa),E(Fu)}var nl=s(null),gl=null;function nt(I){var l=I.alternate;p(EI,EI.current&1),p(nl,I),gl===null&&(l===null||oa.current!==null||l.memoizedState!==null)&&(gl=I)}function X1(I){p(EI,EI.current),p(nl,I),gl===null&&(gl=I)}function jf(I){I.tag===22?(p(EI,EI.current),p(nl,I),gl===null&&(gl=I)):ct()}function ct(){p(EI,EI.current),p(nl,nl.current)}function cl(I){E(nl),gl===I&&(gl=null),E(EI)}var EI=s(0);function Pu(I){for(var l=I;l!==null;){if(l.tag===13){var t=l.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||wn(t)||Wn(t)))return l}else if(l.tag===19&&(l.memoizedProps.revealOrder==="forwards"||l.memoizedProps.revealOrder==="backwards"||l.memoizedProps.revealOrder==="unstable_legacy-backwards"||l.memoizedProps.revealOrder==="together")){if((l.flags&128)!==0)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===I)break;for(;l.sibling===null;){if(l.return===null||l.return===I)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var Yl=0,Z=null,fI=null,pI=null,Ie=!1,ma=!1,Bt=!1,le=0,Fa=0,va=null,X4=0;function gI(){throw Error(o(321))}function Q1(I,l){if(l===null)return!1;for(var t=0;t<l.length&&t<I.length;t++)if(!ul(I[t],l[t]))return!1;return!0}function Z1(I,l,t,a,u,e){return Yl=e,Z=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,g.H=I===null||I.memoizedState===null?gi:un,Bt=!1,e=t(a,u),Bt=!1,ma&&(e=Cf(l,t,a,u)),qf(I),e}function qf(I){g.H=lu;var l=fI!==null&&fI.next!==null;if(Yl=0,pI=fI=Z=null,Ie=!1,Fa=0,va=null,l)throw Error(o(300));I===null||_I||(I=I.dependencies,I!==null&&Vu(I)&&(_I=!0))}function Cf(I,l,t,a){Z=I;var u=0;do{if(ma&&(va=null),Fa=0,ma=!1,25<=u)throw Error(o(301));if(u+=1,pI=fI=null,I.updateQueue!=null){var e=I.updateQueue;e.lastEffect=null,e.events=null,e.stores=null,e.memoCache!=null&&(e.memoCache.index=0)}g.H=Si,e=l(t,a)}while(ma);return e}function Q4(){var I=g.H,l=I.useState()[0];return l=typeof l.then=="function"?Pa(l):l,I=I.useState()[0],(fI!==null?fI.memoizedState:null)!==I&&(Z.flags|=1024),l}function L1(){var I=le!==0;return le=0,I}function V1(I,l,t){l.updateQueue=I.updateQueue,l.flags&=-2053,I.lanes&=~t}function K1(I){if(Ie){for(I=I.memoizedState;I!==null;){var l=I.queue;l!==null&&(l.pending=null),I=I.next}Ie=!1}Yl=0,pI=fI=Z=null,ma=!1,Fa=le=0,va=null}function LI(){var I={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pI===null?Z.memoizedState=pI=I:pI=pI.next=I,pI}function TI(){if(fI===null){var I=Z.alternate;I=I!==null?I.memoizedState:null}else I=fI.next;var l=pI===null?Z.memoizedState:pI.next;if(l!==null)pI=l,fI=I;else{if(I===null)throw Z.alternate===null?Error(o(467)):Error(o(310));fI=I,I={memoizedState:fI.memoizedState,baseState:fI.baseState,baseQueue:fI.baseQueue,queue:fI.queue,next:null},pI===null?Z.memoizedState=pI=I:pI=pI.next=I}return pI}function te(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pa(I){var l=Fa;return Fa+=1,va===null&&(va=[]),I=Of(va,I,l),l=Z,(pI===null?l.memoizedState:pI.next)===null&&(l=l.alternate,g.H=l===null||l.memoizedState===null?gi:un),I}function ae(I){if(I!==null&&typeof I=="object"){if(typeof I.then=="function")return Pa(I);if(I.$$typeof===P)return jI(I)}throw Error(o(438,String(I)))}function J1(I){var l=null,t=Z.updateQueue;if(t!==null&&(l=t.memoCache),l==null){var a=Z.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(l={data:a.data.map(function(u){return u.slice()}),index:0})))}if(l==null&&(l={data:[],index:0}),t===null&&(t=te(),Z.updateQueue=t),t.memoCache=l,t=l.data[l.index],t===void 0)for(t=l.data[l.index]=Array(I),a=0;a<I;a++)t[a]=Zt;return l.index++,t}function Gl(I,l){return typeof l=="function"?l(I):l}function ue(I){var l=TI();return w1(l,fI,I)}function w1(I,l,t){var a=I.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=t;var u=I.baseQueue,e=a.pending;if(e!==null){if(u!==null){var n=u.next;u.next=e.next,e.next=n}l.baseQueue=u=e,a.pending=null}if(e=I.baseState,u===null)I.memoizedState=e;else{l=u.next;var c=n=null,f=null,v=l,r=!1;do{var z=v.lane&-536870913;if(z!==v.lane?(k&z)===z:(Yl&z)===z){var y=v.revertLane;if(y===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),z===fa&&(r=!0);else if((Yl&y)===y){v=v.next,y===fa&&(r=!0);continue}else z={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},f===null?(c=f=z,n=e):f=f.next=z,Z.lanes|=y,st|=y;z=v.action,Bt&&t(e,z),e=v.hasEagerState?v.eagerState:t(e,z)}else y={lane:z,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},f===null?(c=f=y,n=e):f=f.next=y,Z.lanes|=z,st|=z;v=v.next}while(v!==null&&v!==l);if(f===null?n=e:f.next=c,!ul(e,I.memoizedState)&&(_I=!0,r&&(t=ia,t!==null)))throw t;I.memoizedState=e,I.baseState=n,I.baseQueue=f,a.lastRenderedState=e}return u===null&&(a.lanes=0),[I.memoizedState,a.dispatch]}function W1(I){var l=TI(),t=l.queue;if(t===null)throw Error(o(311));t.lastRenderedReducer=I;var a=t.dispatch,u=t.pending,e=l.memoizedState;if(u!==null){t.pending=null;var n=u=u.next;do e=I(e,n.action),n=n.next;while(n!==u);ul(e,l.memoizedState)||(_I=!0),l.memoizedState=e,l.baseQueue===null&&(l.baseState=e),t.lastRenderedState=e}return[e,a]}function Bf(I,l,t){var a=Z,u=TI(),e=F;if(e){if(t===void 0)throw Error(o(407));t=t()}else t=l();var n=!ul((fI||u).memoizedState,t);if(n&&(u.memoizedState=t,_I=!0),u=u.queue,F1(Xf.bind(null,a,u,I),[I]),u.getSnapshot!==l||n||pI!==null&&pI.memoizedState.tag&1){if(a.flags|=2048,ya(9,{destroy:void 0},Gf.bind(null,a,u,t,l),null),oI===null)throw Error(o(349));e||(Yl&127)!==0||Yf(a,l,t)}return t}function Yf(I,l,t){I.flags|=16384,I={getSnapshot:l,value:t},l=Z.updateQueue,l===null?(l=te(),Z.updateQueue=l,l.stores=[I]):(t=l.stores,t===null?l.stores=[I]:t.push(I))}function Gf(I,l,t,a){l.value=t,l.getSnapshot=a,Qf(l)&&Zf(I)}function Xf(I,l,t){return t(function(){Qf(l)&&Zf(I)})}function Qf(I){var l=I.getSnapshot;I=I.value;try{var t=l();return!ul(I,t)}catch{return!0}}function Zf(I){var l=Dt(I,2);l!==null&&Il(l,I,2)}function k1(I){var l=LI();if(typeof I=="function"){var t=I;if(I=t(),Bt){kl(!0);try{t()}finally{kl(!1)}}}return l.memoizedState=l.baseState=I,l.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gl,lastRenderedState:I},l}function Lf(I,l,t,a){return I.baseState=t,w1(I,fI,typeof a=="function"?a:Gl)}function Z4(I,l,t,a,u){if(ce(I))throw Error(o(485));if(I=l.action,I!==null){var e={payload:u,action:I,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(n){e.listeners.push(n)}};g.T!==null?t(!0):e.isTransition=!1,a(e),t=l.pending,t===null?(e.next=l.pending=e,Vf(l,e)):(e.next=t.next,l.pending=t.next=e)}}function Vf(I,l){var t=l.action,a=l.payload,u=I.state;if(l.isTransition){var e=g.T,n={};g.T=n;try{var c=t(u,a),f=g.S;f!==null&&f(n,c),Kf(I,l,c)}catch(v){$1(I,l,v)}finally{e!==null&&n.types!==null&&(e.types=n.types),g.T=e}}else try{e=t(u,a),Kf(I,l,e)}catch(v){$1(I,l,v)}}function Kf(I,l,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Jf(I,l,a)},function(a){return $1(I,l,a)}):Jf(I,l,t)}function Jf(I,l,t){l.status="fulfilled",l.value=t,wf(l),I.state=t,l=I.pending,l!==null&&(t=l.next,t===l?I.pending=null:(t=t.next,l.next=t,Vf(I,t)))}function $1(I,l,t){var a=I.pending;if(I.pending=null,a!==null){a=a.next;do l.status="rejected",l.reason=t,wf(l),l=l.next;while(l!==a)}I.action=null}function wf(I){I=I.listeners;for(var l=0;l<I.length;l++)(0,I[l])()}function Wf(I,l){return l}function kf(I,l){if(F){var t=oI.formState;if(t!==null){I:{var a=Z;if(F){if(mI){l:{for(var u=mI,e=rl;u.nodeType!==8;){if(!e){u=null;break l}if(u=Sl(u.nextSibling),u===null){u=null;break l}}e=u.data,u=e==="F!"||e==="F"?u:null}if(u){mI=Sl(u.nextSibling),a=u.data==="F!";break I}}lt(a)}a=!1}a&&(l=t[0])}}return t=LI(),t.memoizedState=t.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wf,lastRenderedState:l},t.queue=a,t=yi.bind(null,Z,a),a.dispatch=t,a=k1(!1),e=an.bind(null,Z,!1,a.queue),a=LI(),u={state:l,dispatch:null,action:I,pending:null},a.queue=u,t=Z4.bind(null,Z,u,e,t),u.dispatch=t,a.memoizedState=I,[l,t,!1]}function $f(I){var l=TI();return Ff(l,fI,I)}function Ff(I,l,t){if(l=w1(I,l,Wf)[0],I=ue(Gl)[0],typeof l=="object"&&l!==null&&typeof l.then=="function")try{var a=Pa(l)}catch(n){throw n===sa?wu:n}else a=l;l=TI();var u=l.queue,e=u.dispatch;return t!==l.memoizedState&&(Z.flags|=2048,ya(9,{destroy:void 0},L4.bind(null,u,t),null)),[a,e,I]}function L4(I,l){I.action=l}function Pf(I){var l=TI(),t=fI;if(t!==null)return Ff(l,t,I);TI(),l=l.memoizedState,t=TI();var a=t.queue.dispatch;return t.memoizedState=I,[l,a,!1]}function ya(I,l,t,a){return I={tag:I,create:t,deps:a,inst:l,next:null},l=Z.updateQueue,l===null&&(l=te(),Z.updateQueue=l),t=l.lastEffect,t===null?l.lastEffect=I.next=I:(a=t.next,t.next=I,I.next=a,l.lastEffect=I),I}function Ii(){return TI().memoizedState}function ee(I,l,t,a){var u=LI();Z.flags|=I,u.memoizedState=ya(1|l,{destroy:void 0},t,a===void 0?null:a)}function ne(I,l,t,a){var u=TI();a=a===void 0?null:a;var e=u.memoizedState.inst;fI!==null&&a!==null&&Q1(a,fI.memoizedState.deps)?u.memoizedState=ya(l,e,t,a):(Z.flags|=I,u.memoizedState=ya(1|l,e,t,a))}function li(I,l){ee(8390656,8,I,l)}function F1(I,l){ne(2048,8,I,l)}function V4(I){Z.flags|=4;var l=Z.updateQueue;if(l===null)l=te(),Z.updateQueue=l,l.events=[I];else{var t=l.events;t===null?l.events=[I]:t.push(I)}}function ti(I){var l=TI().memoizedState;return V4({ref:l,nextImpl:I}),function(){if((aI&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}function ai(I,l){return ne(4,2,I,l)}function ui(I,l){return ne(4,4,I,l)}function ei(I,l){if(typeof l=="function"){I=I();var t=l(I);return function(){typeof t=="function"?t():l(null)}}if(l!=null)return I=I(),l.current=I,function(){l.current=null}}function ni(I,l,t){t=t!=null?t.concat([I]):null,ne(4,4,ei.bind(null,l,I),t)}function P1(){}function ci(I,l){var t=TI();l=l===void 0?null:l;var a=t.memoizedState;return l!==null&&Q1(l,a[1])?a[0]:(t.memoizedState=[I,l],I)}function fi(I,l){var t=TI();l=l===void 0?null:l;var a=t.memoizedState;if(l!==null&&Q1(l,a[1]))return a[0];if(a=I(),Bt){kl(!0);try{I()}finally{kl(!1)}}return t.memoizedState=[a,l],a}function In(I,l,t){return t===void 0||(Yl&1073741824)!==0&&(k&261930)===0?I.memoizedState=l:(I.memoizedState=t,I=i3(),Z.lanes|=I,st|=I,t)}function ii(I,l,t,a){return ul(t,l)?t:oa.current!==null?(I=In(I,t,a),ul(I,l)||(_I=!0),I):(Yl&42)===0||(Yl&1073741824)!==0&&(k&261930)===0?(_I=!0,I.memoizedState=t):(I=i3(),Z.lanes|=I,st|=I,l)}function si(I,l,t,a,u){var e=A.p;A.p=e!==0&&8>e?e:8;var n=g.T,c={};g.T=c,an(I,!1,l,t);try{var f=u(),v=g.S;if(v!==null&&v(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var r=G4(f,a);Iu(I,l,r,sl(I))}else Iu(I,l,a,sl(I))}catch(z){Iu(I,l,{then:function(){},status:"rejected",reason:z},sl())}finally{A.p=e,n!==null&&c.types!==null&&(n.types=c.types),g.T=n}}function K4(){}function ln(I,l,t,a){if(I.tag!==5)throw Error(o(476));var u=di(I).queue;si(I,u,l,B,t===null?K4:function(){return oi(I),t(a)})}function di(I){var l=I.memoizedState;if(l!==null)return l;l={memoizedState:B,baseState:B,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gl,lastRenderedState:B},next:null};var t={};return l.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gl,lastRenderedState:t},next:null},I.memoizedState=l,I=I.alternate,I!==null&&(I.memoizedState=l),l}function oi(I){var l=di(I);l.next===null&&(l=I.alternate.memoizedState),Iu(I,l.next.queue,{},sl())}function tn(){return jI(ru)}function mi(){return TI().memoizedState}function vi(){return TI().memoizedState}function J4(I){for(var l=I.return;l!==null;){switch(l.tag){case 24:case 3:var t=sl();I=ut(t);var a=et(l,I,t);a!==null&&(Il(a,l,t),Wa(a,l,t)),l={cache:U1()},I.payload=l;return}l=l.return}}function w4(I,l,t){var a=sl();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ce(I)?hi(l,t):(t=b1(I,l,t,a),t!==null&&(Il(t,I,a),ri(t,l,a)))}function yi(I,l,t){var a=sl();Iu(I,l,t,a)}function Iu(I,l,t,a){var u={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ce(I))hi(l,u);else{var e=I.alternate;if(I.lanes===0&&(e===null||e.lanes===0)&&(e=l.lastRenderedReducer,e!==null))try{var n=l.lastRenderedState,c=e(n,t);if(u.hasEagerState=!0,u.eagerState=c,ul(c,n))return Xu(I,l,u,0),oI===null&&Gu(),!1}catch{}finally{}if(t=b1(I,l,u,a),t!==null)return Il(t,I,a),ri(t,l,a),!0}return!1}function an(I,l,t,a){if(a={lane:2,revertLane:qn(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ce(I)){if(l)throw Error(o(479))}else l=b1(I,t,a,2),l!==null&&Il(l,I,2)}function ce(I){var l=I.alternate;return I===Z||l!==null&&l===Z}function hi(I,l){ma=Ie=!0;var t=I.pending;t===null?l.next=l:(l.next=t.next,t.next=l),I.pending=l}function ri(I,l,t){if((t&4194048)!==0){var a=l.lanes;a&=I.pendingLanes,t|=a,l.lanes=t,zc(I,t)}}var lu={readContext:jI,use:ae,useCallback:gI,useContext:gI,useEffect:gI,useImperativeHandle:gI,useLayoutEffect:gI,useInsertionEffect:gI,useMemo:gI,useReducer:gI,useRef:gI,useState:gI,useDebugValue:gI,useDeferredValue:gI,useTransition:gI,useSyncExternalStore:gI,useId:gI,useHostTransitionStatus:gI,useFormState:gI,useActionState:gI,useOptimistic:gI,useMemoCache:gI,useCacheRefresh:gI};lu.useEffectEvent=gI;var gi={readContext:jI,use:ae,useCallback:function(I,l){return LI().memoizedState=[I,l===void 0?null:l],I},useContext:jI,useEffect:li,useImperativeHandle:function(I,l,t){t=t!=null?t.concat([I]):null,ee(4194308,4,ei.bind(null,l,I),t)},useLayoutEffect:function(I,l){return ee(4194308,4,I,l)},useInsertionEffect:function(I,l){ee(4,2,I,l)},useMemo:function(I,l){var t=LI();l=l===void 0?null:l;var a=I();if(Bt){kl(!0);try{I()}finally{kl(!1)}}return t.memoizedState=[a,l],a},useReducer:function(I,l,t){var a=LI();if(t!==void 0){var u=t(l);if(Bt){kl(!0);try{t(l)}finally{kl(!1)}}}else u=l;return a.memoizedState=a.baseState=u,I={pending:null,lanes:0,dispatch:null,lastRenderedReducer:I,lastRenderedState:u},a.queue=I,I=I.dispatch=w4.bind(null,Z,I),[a.memoizedState,I]},useRef:function(I){var l=LI();return I={current:I},l.memoizedState=I},useState:function(I){I=k1(I);var l=I.queue,t=yi.bind(null,Z,l);return l.dispatch=t,[I.memoizedState,t]},useDebugValue:P1,useDeferredValue:function(I,l){var t=LI();return In(t,I,l)},useTransition:function(){var I=k1(!1);return I=si.bind(null,Z,I.queue,!0,!1),LI().memoizedState=I,[!1,I]},useSyncExternalStore:function(I,l,t){var a=Z,u=LI();if(F){if(t===void 0)throw Error(o(407));t=t()}else{if(t=l(),oI===null)throw Error(o(349));(k&127)!==0||Yf(a,l,t)}u.memoizedState=t;var e={value:t,getSnapshot:l};return u.queue=e,li(Xf.bind(null,a,e,I),[I]),a.flags|=2048,ya(9,{destroy:void 0},Gf.bind(null,a,e,t,l),null),t},useId:function(){var I=LI(),l=oI.identifierPrefix;if(F){var t=Ml,a=Ol;t=(a&~(1<<32-al(a)-1)).toString(32)+t,l="_"+l+"R_"+t,t=le++,0<t&&(l+="H"+t.toString(32)),l+="_"}else t=X4++,l="_"+l+"r_"+t.toString(32)+"_";return I.memoizedState=l},useHostTransitionStatus:tn,useFormState:kf,useActionState:kf,useOptimistic:function(I){var l=LI();l.memoizedState=l.baseState=I;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return l.queue=t,l=an.bind(null,Z,!0,t),t.dispatch=l,[I,l]},useMemoCache:J1,useCacheRefresh:function(){return LI().memoizedState=J4.bind(null,Z)},useEffectEvent:function(I){var l=LI(),t={impl:I};return l.memoizedState=t,function(){if((aI&2)!==0)throw Error(o(440));return t.impl.apply(void 0,arguments)}}},un={readContext:jI,use:ae,useCallback:ci,useContext:jI,useEffect:F1,useImperativeHandle:ni,useInsertionEffect:ai,useLayoutEffect:ui,useMemo:fi,useReducer:ue,useRef:Ii,useState:function(){return ue(Gl)},useDebugValue:P1,useDeferredValue:function(I,l){var t=TI();return ii(t,fI.memoizedState,I,l)},useTransition:function(){var I=ue(Gl)[0],l=TI().memoizedState;return[typeof I=="boolean"?I:Pa(I),l]},useSyncExternalStore:Bf,useId:mi,useHostTransitionStatus:tn,useFormState:$f,useActionState:$f,useOptimistic:function(I,l){var t=TI();return Lf(t,fI,I,l)},useMemoCache:J1,useCacheRefresh:vi};un.useEffectEvent=ti;var Si={readContext:jI,use:ae,useCallback:ci,useContext:jI,useEffect:F1,useImperativeHandle:ni,useInsertionEffect:ai,useLayoutEffect:ui,useMemo:fi,useReducer:W1,useRef:Ii,useState:function(){return W1(Gl)},useDebugValue:P1,useDeferredValue:function(I,l){var t=TI();return fI===null?In(t,I,l):ii(t,fI.memoizedState,I,l)},useTransition:function(){var I=W1(Gl)[0],l=TI().memoizedState;return[typeof I=="boolean"?I:Pa(I),l]},useSyncExternalStore:Bf,useId:mi,useHostTransitionStatus:tn,useFormState:Pf,useActionState:Pf,useOptimistic:function(I,l){var t=TI();return fI!==null?Lf(t,fI,I,l):(t.baseState=I,[I,t.queue.dispatch])},useMemoCache:J1,useCacheRefresh:vi};Si.useEffectEvent=ti;function en(I,l,t,a){l=I.memoizedState,t=t(a,l),t=t==null?l:D({},l,t),I.memoizedState=t,I.lanes===0&&(I.updateQueue.baseState=t)}var nn={enqueueSetState:function(I,l,t){I=I._reactInternals;var a=sl(),u=ut(a);u.payload=l,t!=null&&(u.callback=t),l=et(I,u,a),l!==null&&(Il(l,I,a),Wa(l,I,a))},enqueueReplaceState:function(I,l,t){I=I._reactInternals;var a=sl(),u=ut(a);u.tag=1,u.payload=l,t!=null&&(u.callback=t),l=et(I,u,a),l!==null&&(Il(l,I,a),Wa(l,I,a))},enqueueForceUpdate:function(I,l){I=I._reactInternals;var t=sl(),a=ut(t);a.tag=2,l!=null&&(a.callback=l),l=et(I,a,t),l!==null&&(Il(l,I,t),Wa(l,I,t))}};function bi(I,l,t,a,u,e,n){return I=I.stateNode,typeof I.shouldComponentUpdate=="function"?I.shouldComponentUpdate(a,e,n):l.prototype&&l.prototype.isPureReactComponent?!Xa(t,a)||!Xa(u,e):!0}function zi(I,l,t,a){I=l.state,typeof l.componentWillReceiveProps=="function"&&l.componentWillReceiveProps(t,a),typeof l.UNSAFE_componentWillReceiveProps=="function"&&l.UNSAFE_componentWillReceiveProps(t,a),l.state!==I&&nn.enqueueReplaceState(l,l.state,null)}function Yt(I,l){var t=l;if("ref"in l){t={};for(var a in l)a!=="ref"&&(t[a]=l[a])}if(I=I.defaultProps){t===l&&(t=D({},t));for(var u in I)t[u]===void 0&&(t[u]=I[u])}return t}function Ei(I){Yu(I)}function Ti(I){console.error(I)}function Ai(I){Yu(I)}function fe(I,l){try{var t=I.onUncaughtError;t(l.value,{componentStack:l.stack})}catch(a){setTimeout(function(){throw a})}}function pi(I,l,t){try{var a=I.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:l.tag===1?l.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function cn(I,l,t){return t=ut(t),t.tag=3,t.payload={element:null},t.callback=function(){fe(I,l)},t}function _i(I){return I=ut(I),I.tag=3,I}function Oi(I,l,t,a){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var e=a.value;I.payload=function(){return u(e)},I.callback=function(){pi(l,t,a)}}var n=t.stateNode;n!==null&&typeof n.componentDidCatch=="function"&&(I.callback=function(){pi(l,t,a),typeof u!="function"&&(dt===null?dt=new Set([this]):dt.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function W4(I,l,t,a,u){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(l=t.alternate,l!==null&&ca(l,t,u,!0),t=nl.current,t!==null){switch(t.tag){case 31:case 13:return gl===null?be():t.alternate===null&&SI===0&&(SI=3),t.flags&=-257,t.flags|=65536,t.lanes=u,a===Wu?t.flags|=16384:(l=t.updateQueue,l===null?t.updateQueue=new Set([a]):l.add(a),Hn(I,a,u)),!1;case 22:return t.flags|=65536,a===Wu?t.flags|=16384:(l=t.updateQueue,l===null?(l={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=l):(t=l.retryQueue,t===null?l.retryQueue=new Set([a]):t.add(a)),Hn(I,a,u)),!1}throw Error(o(435,t.tag))}return Hn(I,a,u),be(),!1}if(F)return l=nl.current,l!==null?((l.flags&65536)===0&&(l.flags|=256),l.flags|=65536,l.lanes=u,a!==_1&&(I=Error(o(422),{cause:a}),La(vl(I,t)))):(a!==_1&&(l=Error(o(423),{cause:a}),La(vl(l,t))),I=I.current.alternate,I.flags|=65536,u&=-u,I.lanes|=u,a=vl(a,t),u=cn(I.stateNode,a,u),C1(I,u),SI!==4&&(SI=2)),!1;var e=Error(o(520),{cause:a});if(e=vl(e,t),iu===null?iu=[e]:iu.push(e),SI!==4&&(SI=2),l===null)return!0;a=vl(a,t),t=l;do{switch(t.tag){case 3:return t.flags|=65536,I=u&-u,t.lanes|=I,I=cn(t.stateNode,a,I),C1(t,I),!1;case 1:if(l=t.type,e=t.stateNode,(t.flags&128)===0&&(typeof l.getDerivedStateFromError=="function"||e!==null&&typeof e.componentDidCatch=="function"&&(dt===null||!dt.has(e))))return t.flags|=65536,u&=-u,t.lanes|=u,u=_i(u),Oi(u,I,t,a),C1(t,u),!1}t=t.return}while(t!==null);return!1}var fn=Error(o(461)),_I=!1;function qI(I,l,t,a){l.child=I===null?Uf(l,null,t,a):Ct(l,I.child,t,a)}function Mi(I,l,t,a,u){t=t.render;var e=l.ref;if("ref"in a){var n={};for(var c in a)c!=="ref"&&(n[c]=a[c])}else n=a;return Ht(l),a=Z1(I,l,t,n,e,u),c=L1(),I!==null&&!_I?(V1(I,l,u),Xl(I,l,u)):(F&&c&&A1(l),l.flags|=1,qI(I,l,a,u),l.child)}function Di(I,l,t,a,u){if(I===null){var e=t.type;return typeof e=="function"&&!z1(e)&&e.defaultProps===void 0&&t.compare===null?(l.tag=15,l.type=e,Ni(I,l,e,a,u)):(I=Zu(t.type,null,a,l,l.mode,u),I.ref=l.ref,I.return=l,l.child=I)}if(e=I.child,!rn(I,u)){var n=e.memoizedProps;if(t=t.compare,t=t!==null?t:Xa,t(n,a)&&I.ref===l.ref)return Xl(I,l,u)}return l.flags|=1,I=jl(e,a),I.ref=l.ref,I.return=l,l.child=I}function Ni(I,l,t,a,u){if(I!==null){var e=I.memoizedProps;if(Xa(e,a)&&I.ref===l.ref)if(_I=!1,l.pendingProps=a=e,rn(I,u))(I.flags&131072)!==0&&(_I=!0);else return l.lanes=I.lanes,Xl(I,l,u)}return sn(I,l,t,a,u)}function Ui(I,l,t,a){var u=a.children,e=I!==null?I.memoizedState:null;if(I===null&&l.stateNode===null&&(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((l.flags&128)!==0){if(e=e!==null?e.baseLanes|t:t,I!==null){for(a=l.child=I.child,u=0;a!==null;)u=u|a.lanes|a.childLanes,a=a.sibling;a=u&~e}else a=0,l.child=null;return xi(I,l,e,t,a)}if((t&536870912)!==0)l.memoizedState={baseLanes:0,cachePool:null},I!==null&&Ju(l,e!==null?e.cachePool:null),e!==null?Rf(l,e):Y1(),jf(l);else return a=l.lanes=536870912,xi(I,l,e!==null?e.baseLanes|t:t,t,a)}else e!==null?(Ju(l,e.cachePool),Rf(l,e),ct(),l.memoizedState=null):(I!==null&&Ju(l,null),Y1(),ct());return qI(I,l,u,t),l.child}function tu(I,l){return I!==null&&I.tag===22||l.stateNode!==null||(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.sibling}function xi(I,l,t,a,u){var e=H1();return e=e===null?null:{parent:AI._currentValue,pool:e},l.memoizedState={baseLanes:t,cachePool:e},I!==null&&Ju(l,null),Y1(),jf(l),I!==null&&ca(I,l,a,!0),l.childLanes=u,null}function ie(I,l){return l=de({mode:l.mode,children:l.children},I.mode),l.ref=I.ref,I.child=l,l.return=I,l}function Hi(I,l,t){return Ct(l,I.child,null,t),I=ie(l,l.pendingProps),I.flags|=2,cl(l),l.memoizedState=null,I}function k4(I,l,t){var a=l.pendingProps,u=(l.flags&128)!==0;if(l.flags&=-129,I===null){if(F){if(a.mode==="hidden")return I=ie(l,a),l.lanes=536870912,tu(null,I);if(X1(l),(I=mI)?(I=V3(I,rl),I=I!==null&&I.data==="&"?I:null,I!==null&&(l.memoizedState={dehydrated:I,treeContext:Pl!==null?{id:Ol,overflow:Ml}:null,retryLane:536870912,hydrationErrors:null},t=hf(I),t.return=l,l.child=t,RI=l,mI=null)):I=null,I===null)throw lt(l);return l.lanes=536870912,null}return ie(l,a)}var e=I.memoizedState;if(e!==null){var n=e.dehydrated;if(X1(l),u)if(l.flags&256)l.flags&=-257,l=Hi(I,l,t);else if(l.memoizedState!==null)l.child=I.child,l.flags|=128,l=null;else throw Error(o(558));else if(_I||ca(I,l,t,!1),u=(t&I.childLanes)!==0,_I||u){if(a=oI,a!==null&&(n=Ec(a,t),n!==0&&n!==e.retryLane))throw e.retryLane=n,Dt(I,n),Il(a,I,n),fn;be(),l=Hi(I,l,t)}else I=e.treeContext,mI=Sl(n.nextSibling),RI=l,F=!0,It=null,rl=!1,I!==null&&Sf(l,I),l=ie(l,a),l.flags|=4096;return l}return I=jl(I.child,{mode:a.mode,children:a.children}),I.ref=l.ref,l.child=I,I.return=l,I}function se(I,l){var t=l.ref;if(t===null)I!==null&&I.ref!==null&&(l.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(o(284));(I===null||I.ref!==t)&&(l.flags|=4194816)}}function sn(I,l,t,a,u){return Ht(l),t=Z1(I,l,t,a,void 0,u),a=L1(),I!==null&&!_I?(V1(I,l,u),Xl(I,l,u)):(F&&a&&A1(l),l.flags|=1,qI(I,l,t,u),l.child)}function Ri(I,l,t,a,u,e){return Ht(l),l.updateQueue=null,t=Cf(l,a,t,u),qf(I),a=L1(),I!==null&&!_I?(V1(I,l,e),Xl(I,l,e)):(F&&a&&A1(l),l.flags|=1,qI(I,l,t,e),l.child)}function ji(I,l,t,a,u){if(Ht(l),l.stateNode===null){var e=aa,n=t.contextType;typeof n=="object"&&n!==null&&(e=jI(n)),e=new t(a,e),l.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=nn,l.stateNode=e,e._reactInternals=l,e=l.stateNode,e.props=a,e.state=l.memoizedState,e.refs={},j1(l),n=t.contextType,e.context=typeof n=="object"&&n!==null?jI(n):aa,e.state=l.memoizedState,n=t.getDerivedStateFromProps,typeof n=="function"&&(en(l,t,n,a),e.state=l.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof e.getSnapshotBeforeUpdate=="function"||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(n=e.state,typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount(),n!==e.state&&nn.enqueueReplaceState(e,e.state,null),$a(l,a,e,u),ka(),e.state=l.memoizedState),typeof e.componentDidMount=="function"&&(l.flags|=4194308),a=!0}else if(I===null){e=l.stateNode;var c=l.memoizedProps,f=Yt(t,c);e.props=f;var v=e.context,r=t.contextType;n=aa,typeof r=="object"&&r!==null&&(n=jI(r));var z=t.getDerivedStateFromProps;r=typeof z=="function"||typeof e.getSnapshotBeforeUpdate=="function",c=l.pendingProps!==c,r||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(c||v!==n)&&zi(l,e,a,n),at=!1;var y=l.memoizedState;e.state=y,$a(l,a,e,u),ka(),v=l.memoizedState,c||y!==v||at?(typeof z=="function"&&(en(l,t,z,a),v=l.memoizedState),(f=at||bi(l,t,f,a,y,v,n))?(r||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount()),typeof e.componentDidMount=="function"&&(l.flags|=4194308)):(typeof e.componentDidMount=="function"&&(l.flags|=4194308),l.memoizedProps=a,l.memoizedState=v),e.props=a,e.state=v,e.context=n,a=f):(typeof e.componentDidMount=="function"&&(l.flags|=4194308),a=!1)}else{e=l.stateNode,q1(I,l),n=l.memoizedProps,r=Yt(t,n),e.props=r,z=l.pendingProps,y=e.context,v=t.contextType,f=aa,typeof v=="object"&&v!==null&&(f=jI(v)),c=t.getDerivedStateFromProps,(v=typeof c=="function"||typeof e.getSnapshotBeforeUpdate=="function")||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(n!==z||y!==f)&&zi(l,e,a,f),at=!1,y=l.memoizedState,e.state=y,$a(l,a,e,u),ka();var h=l.memoizedState;n!==z||y!==h||at||I!==null&&I.dependencies!==null&&Vu(I.dependencies)?(typeof c=="function"&&(en(l,t,c,a),h=l.memoizedState),(r=at||bi(l,t,r,a,y,h,f)||I!==null&&I.dependencies!==null&&Vu(I.dependencies))?(v||typeof e.UNSAFE_componentWillUpdate!="function"&&typeof e.componentWillUpdate!="function"||(typeof e.componentWillUpdate=="function"&&e.componentWillUpdate(a,h,f),typeof e.UNSAFE_componentWillUpdate=="function"&&e.UNSAFE_componentWillUpdate(a,h,f)),typeof e.componentDidUpdate=="function"&&(l.flags|=4),typeof e.getSnapshotBeforeUpdate=="function"&&(l.flags|=1024)):(typeof e.componentDidUpdate!="function"||n===I.memoizedProps&&y===I.memoizedState||(l.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||n===I.memoizedProps&&y===I.memoizedState||(l.flags|=1024),l.memoizedProps=a,l.memoizedState=h),e.props=a,e.state=h,e.context=f,a=r):(typeof e.componentDidUpdate!="function"||n===I.memoizedProps&&y===I.memoizedState||(l.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||n===I.memoizedProps&&y===I.memoizedState||(l.flags|=1024),a=!1)}return e=a,se(I,l),a=(l.flags&128)!==0,e||a?(e=l.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:e.render(),l.flags|=1,I!==null&&a?(l.child=Ct(l,I.child,null,u),l.child=Ct(l,null,t,u)):qI(I,l,t,u),l.memoizedState=e.state,I=l.child):I=Xl(I,l,u),I}function qi(I,l,t,a){return Ut(),l.flags|=256,qI(I,l,t,a),l.child}var dn={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function on(I){return{baseLanes:I,cachePool:pf()}}function mn(I,l,t){return I=I!==null?I.childLanes&~t:0,l&&(I|=il),I}function Ci(I,l,t){var a=l.pendingProps,u=!1,e=(l.flags&128)!==0,n;if((n=e)||(n=I!==null&&I.memoizedState===null?!1:(EI.current&2)!==0),n&&(u=!0,l.flags&=-129),n=(l.flags&32)!==0,l.flags&=-33,I===null){if(F){if(u?nt(l):ct(),(I=mI)?(I=V3(I,rl),I=I!==null&&I.data!=="&"?I:null,I!==null&&(l.memoizedState={dehydrated:I,treeContext:Pl!==null?{id:Ol,overflow:Ml}:null,retryLane:536870912,hydrationErrors:null},t=hf(I),t.return=l,l.child=t,RI=l,mI=null)):I=null,I===null)throw lt(l);return Wn(I)?l.lanes=32:l.lanes=536870912,null}var c=a.children;return a=a.fallback,u?(ct(),u=l.mode,c=de({mode:"hidden",children:c},u),a=Nt(a,u,t,null),c.return=l,a.return=l,c.sibling=a,l.child=c,a=l.child,a.memoizedState=on(t),a.childLanes=mn(I,n,t),l.memoizedState=dn,tu(null,a)):(nt(l),vn(l,c))}var f=I.memoizedState;if(f!==null&&(c=f.dehydrated,c!==null)){if(e)l.flags&256?(nt(l),l.flags&=-257,l=yn(I,l,t)):l.memoizedState!==null?(ct(),l.child=I.child,l.flags|=128,l=null):(ct(),c=a.fallback,u=l.mode,a=de({mode:"visible",children:a.children},u),c=Nt(c,u,t,null),c.flags|=2,a.return=l,c.return=l,a.sibling=c,l.child=a,Ct(l,I.child,null,t),a=l.child,a.memoizedState=on(t),a.childLanes=mn(I,n,t),l.memoizedState=dn,l=tu(null,a));else if(nt(l),Wn(c)){if(n=c.nextSibling&&c.nextSibling.dataset,n)var v=n.dgst;n=v,a=Error(o(419)),a.stack="",a.digest=n,La({value:a,source:null,stack:null}),l=yn(I,l,t)}else if(_I||ca(I,l,t,!1),n=(t&I.childLanes)!==0,_I||n){if(n=oI,n!==null&&(a=Ec(n,t),a!==0&&a!==f.retryLane))throw f.retryLane=a,Dt(I,a),Il(n,I,a),fn;wn(c)||be(),l=yn(I,l,t)}else wn(c)?(l.flags|=192,l.child=I.child,l=null):(I=f.treeContext,mI=Sl(c.nextSibling),RI=l,F=!0,It=null,rl=!1,I!==null&&Sf(l,I),l=vn(l,a.children),l.flags|=4096);return l}return u?(ct(),c=a.fallback,u=l.mode,f=I.child,v=f.sibling,a=jl(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&65011712,v!==null?c=jl(v,c):(c=Nt(c,u,t,null),c.flags|=2),c.return=l,a.return=l,a.sibling=c,l.child=a,tu(null,a),a=l.child,c=I.child.memoizedState,c===null?c=on(t):(u=c.cachePool,u!==null?(f=AI._currentValue,u=u.parent!==f?{parent:f,pool:f}:u):u=pf(),c={baseLanes:c.baseLanes|t,cachePool:u}),a.memoizedState=c,a.childLanes=mn(I,n,t),l.memoizedState=dn,tu(I.child,a)):(nt(l),t=I.child,I=t.sibling,t=jl(t,{mode:"visible",children:a.children}),t.return=l,t.sibling=null,I!==null&&(n=l.deletions,n===null?(l.deletions=[I],l.flags|=16):n.push(I)),l.child=t,l.memoizedState=null,t)}function vn(I,l){return l=de({mode:"visible",children:l},I.mode),l.return=I,I.child=l}function de(I,l){return I=el(22,I,null,l),I.lanes=0,I}function yn(I,l,t){return Ct(l,I.child,null,t),I=vn(l,l.pendingProps.children),I.flags|=2,l.memoizedState=null,I}function Bi(I,l,t){I.lanes|=l;var a=I.alternate;a!==null&&(a.lanes|=l),D1(I.return,l,t)}function hn(I,l,t,a,u,e){var n=I.memoizedState;n===null?I.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:u,treeForkCount:e}:(n.isBackwards=l,n.rendering=null,n.renderingStartTime=0,n.last=a,n.tail=t,n.tailMode=u,n.treeForkCount=e)}function Yi(I,l,t){var a=l.pendingProps,u=a.revealOrder,e=a.tail;a=a.children;var n=EI.current,c=(n&2)!==0;if(c?(n=n&1|2,l.flags|=128):n&=1,p(EI,n),qI(I,l,a,t),a=F?Za:0,!c&&I!==null&&(I.flags&128)!==0)I:for(I=l.child;I!==null;){if(I.tag===13)I.memoizedState!==null&&Bi(I,t,l);else if(I.tag===19)Bi(I,t,l);else if(I.child!==null){I.child.return=I,I=I.child;continue}if(I===l)break I;for(;I.sibling===null;){if(I.return===null||I.return===l)break I;I=I.return}I.sibling.return=I.return,I=I.sibling}switch(u){case"forwards":for(t=l.child,u=null;t!==null;)I=t.alternate,I!==null&&Pu(I)===null&&(u=t),t=t.sibling;t=u,t===null?(u=l.child,l.child=null):(u=t.sibling,t.sibling=null),hn(l,!1,u,t,e,a);break;case"backwards":case"unstable_legacy-backwards":for(t=null,u=l.child,l.child=null;u!==null;){if(I=u.alternate,I!==null&&Pu(I)===null){l.child=u;break}I=u.sibling,u.sibling=t,t=u,u=I}hn(l,!0,t,null,e,a);break;case"together":hn(l,!1,null,null,void 0,a);break;default:l.memoizedState=null}return l.child}function Xl(I,l,t){if(I!==null&&(l.dependencies=I.dependencies),st|=l.lanes,(t&l.childLanes)===0)if(I!==null){if(ca(I,l,t,!1),(t&l.childLanes)===0)return null}else return null;if(I!==null&&l.child!==I.child)throw Error(o(153));if(l.child!==null){for(I=l.child,t=jl(I,I.pendingProps),l.child=t,t.return=l;I.sibling!==null;)I=I.sibling,t=t.sibling=jl(I,I.pendingProps),t.return=l;t.sibling=null}return l.child}function rn(I,l){return(I.lanes&l)!==0?!0:(I=I.dependencies,!!(I!==null&&Vu(I)))}function $4(I,l,t){switch(l.tag){case 3:ZI(l,l.stateNode.containerInfo),tt(l,AI,I.memoizedState.cache),Ut();break;case 27:case 5:Ma(l);break;case 4:ZI(l,l.stateNode.containerInfo);break;case 10:tt(l,l.type,l.memoizedProps.value);break;case 31:if(l.memoizedState!==null)return l.flags|=128,X1(l),null;break;case 13:var a=l.memoizedState;if(a!==null)return a.dehydrated!==null?(nt(l),l.flags|=128,null):(t&l.child.childLanes)!==0?Ci(I,l,t):(nt(l),I=Xl(I,l,t),I!==null?I.sibling:null);nt(l);break;case 19:var u=(I.flags&128)!==0;if(a=(t&l.childLanes)!==0,a||(ca(I,l,t,!1),a=(t&l.childLanes)!==0),u){if(a)return Yi(I,l,t);l.flags|=128}if(u=l.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),p(EI,EI.current),a)break;return null;case 22:return l.lanes=0,Ui(I,l,t,l.pendingProps);case 24:tt(l,AI,I.memoizedState.cache)}return Xl(I,l,t)}function Gi(I,l,t){if(I!==null)if(I.memoizedProps!==l.pendingProps)_I=!0;else{if(!rn(I,t)&&(l.flags&128)===0)return _I=!1,$4(I,l,t);_I=(I.flags&131072)!==0}else _I=!1,F&&(l.flags&1048576)!==0&&gf(l,Za,l.index);switch(l.lanes=0,l.tag){case 16:I:{var a=l.pendingProps;if(I=jt(l.elementType),l.type=I,typeof I=="function")z1(I)?(a=Yt(I,a),l.tag=1,l=ji(null,l,I,a,t)):(l.tag=0,l=sn(null,l,I,a,t));else{if(I!=null){var u=I.$$typeof;if(u===VI){l.tag=11,l=Mi(null,l,I,a,t);break I}else if(u===L){l.tag=14,l=Di(null,l,I,a,t);break I}}throw l=Ul(I)||I,Error(o(306,l,""))}}return l;case 0:return sn(I,l,l.type,l.pendingProps,t);case 1:return a=l.type,u=Yt(a,l.pendingProps),ji(I,l,a,u,t);case 3:I:{if(ZI(l,l.stateNode.containerInfo),I===null)throw Error(o(387));a=l.pendingProps;var e=l.memoizedState;u=e.element,q1(I,l),$a(l,a,null,t);var n=l.memoizedState;if(a=n.cache,tt(l,AI,a),a!==e.cache&&N1(l,[AI],t,!0),ka(),a=n.element,e.isDehydrated)if(e={element:a,isDehydrated:!1,cache:n.cache},l.updateQueue.baseState=e,l.memoizedState=e,l.flags&256){l=qi(I,l,a,t);break I}else if(a!==u){u=vl(Error(o(424)),l),La(u),l=qi(I,l,a,t);break I}else{switch(I=l.stateNode.containerInfo,I.nodeType){case 9:I=I.body;break;default:I=I.nodeName==="HTML"?I.ownerDocument.body:I}for(mI=Sl(I.firstChild),RI=l,F=!0,It=null,rl=!0,t=Uf(l,null,a,t),l.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(Ut(),a===u){l=Xl(I,l,t);break I}qI(I,l,a,t)}l=l.child}return l;case 26:return se(I,l),I===null?(t=$3(l.type,null,l.pendingProps,null))?l.memoizedState=t:F||(t=l.type,I=l.pendingProps,a=Oe(J.current).createElement(t),a[HI]=l,a[wI]=I,CI(a,t,I),NI(a),l.stateNode=a):l.memoizedState=$3(l.type,I.memoizedProps,l.pendingProps,I.memoizedState),null;case 27:return Ma(l),I===null&&F&&(a=l.stateNode=w3(l.type,l.pendingProps,J.current),RI=l,rl=!0,u=mI,yt(l.type)?(kn=u,mI=Sl(a.firstChild)):mI=u),qI(I,l,l.pendingProps.children,t),se(I,l),I===null&&(l.flags|=4194304),l.child;case 5:return I===null&&F&&((u=a=mI)&&(a=O5(a,l.type,l.pendingProps,rl),a!==null?(l.stateNode=a,RI=l,mI=Sl(a.firstChild),rl=!1,u=!0):u=!1),u||lt(l)),Ma(l),u=l.type,e=l.pendingProps,n=I!==null?I.memoizedProps:null,a=e.children,Vn(u,e)?a=null:n!==null&&Vn(u,n)&&(l.flags|=32),l.memoizedState!==null&&(u=Z1(I,l,Q4,null,null,t),ru._currentValue=u),se(I,l),qI(I,l,a,t),l.child;case 6:return I===null&&F&&((I=t=mI)&&(t=M5(t,l.pendingProps,rl),t!==null?(l.stateNode=t,RI=l,mI=null,I=!0):I=!1),I||lt(l)),null;case 13:return Ci(I,l,t);case 4:return ZI(l,l.stateNode.containerInfo),a=l.pendingProps,I===null?l.child=Ct(l,null,a,t):qI(I,l,a,t),l.child;case 11:return Mi(I,l,l.type,l.pendingProps,t);case 7:return qI(I,l,l.pendingProps,t),l.child;case 8:return qI(I,l,l.pendingProps.children,t),l.child;case 12:return qI(I,l,l.pendingProps.children,t),l.child;case 10:return a=l.pendingProps,tt(l,l.type,a.value),qI(I,l,a.children,t),l.child;case 9:return u=l.type._context,a=l.pendingProps.children,Ht(l),u=jI(u),a=a(u),l.flags|=1,qI(I,l,a,t),l.child;case 14:return Di(I,l,l.type,l.pendingProps,t);case 15:return Ni(I,l,l.type,l.pendingProps,t);case 19:return Yi(I,l,t);case 31:return k4(I,l,t);case 22:return Ui(I,l,t,l.pendingProps);case 24:return Ht(l),a=jI(AI),I===null?(u=H1(),u===null&&(u=oI,e=U1(),u.pooledCache=e,e.refCount++,e!==null&&(u.pooledCacheLanes|=t),u=e),l.memoizedState={parent:a,cache:u},j1(l),tt(l,AI,u)):((I.lanes&t)!==0&&(q1(I,l),$a(l,null,null,t),ka()),u=I.memoizedState,e=l.memoizedState,u.parent!==a?(u={parent:a,cache:a},l.memoizedState=u,l.lanes===0&&(l.memoizedState=l.updateQueue.baseState=u),tt(l,AI,a)):(a=e.cache,tt(l,AI,a),a!==u.cache&&N1(l,[AI],t,!0))),qI(I,l,l.pendingProps.children,t),l.child;case 29:throw l.pendingProps}throw Error(o(156,l.tag))}function Ql(I){I.flags|=4}function gn(I,l,t,a,u){if((l=(I.mode&32)!==0)&&(l=!1),l){if(I.flags|=16777216,(u&335544128)===u)if(I.stateNode.complete)I.flags|=8192;else if(m3())I.flags|=8192;else throw qt=Wu,R1}else I.flags&=-16777217}function Xi(I,l){if(l.type!=="stylesheet"||(l.state.loading&4)!==0)I.flags&=-16777217;else if(I.flags|=16777216,!t2(l))if(m3())I.flags|=8192;else throw qt=Wu,R1}function oe(I,l){l!==null&&(I.flags|=4),I.flags&16384&&(l=I.tag!==22?Sc():536870912,I.lanes|=l,Sa|=l)}function au(I,l){if(!F)switch(I.tailMode){case"hidden":l=I.tail;for(var t=null;l!==null;)l.alternate!==null&&(t=l),l=l.sibling;t===null?I.tail=null:t.sibling=null;break;case"collapsed":t=I.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?l||I.tail===null?I.tail=null:I.tail.sibling=null:a.sibling=null}}function vI(I){var l=I.alternate!==null&&I.alternate.child===I.child,t=0,a=0;if(l)for(var u=I.child;u!==null;)t|=u.lanes|u.childLanes,a|=u.subtreeFlags&65011712,a|=u.flags&65011712,u.return=I,u=u.sibling;else for(u=I.child;u!==null;)t|=u.lanes|u.childLanes,a|=u.subtreeFlags,a|=u.flags,u.return=I,u=u.sibling;return I.subtreeFlags|=a,I.childLanes=t,l}function F4(I,l,t){var a=l.pendingProps;switch(p1(l),l.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vI(l),null;case 1:return vI(l),null;case 3:return t=l.stateNode,a=null,I!==null&&(a=I.memoizedState.cache),l.memoizedState.cache!==a&&(l.flags|=2048),Bl(AI),zI(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(I===null||I.child===null)&&(na(l)?Ql(l):I===null||I.memoizedState.isDehydrated&&(l.flags&256)===0||(l.flags|=1024,O1())),vI(l),null;case 26:var u=l.type,e=l.memoizedState;return I===null?(Ql(l),e!==null?(vI(l),Xi(l,e)):(vI(l),gn(l,u,null,a,t))):e?e!==I.memoizedState?(Ql(l),vI(l),Xi(l,e)):(vI(l),l.flags&=-16777217):(I=I.memoizedProps,I!==a&&Ql(l),vI(l),gn(l,u,I,a,t)),null;case 27:if(Tu(l),t=J.current,u=l.type,I!==null&&l.stateNode!=null)I.memoizedProps!==a&&Ql(l);else{if(!a){if(l.stateNode===null)throw Error(o(166));return vI(l),null}I=U.current,na(l)?bf(l):(I=w3(u,a,t),l.stateNode=I,Ql(l))}return vI(l),null;case 5:if(Tu(l),u=l.type,I!==null&&l.stateNode!=null)I.memoizedProps!==a&&Ql(l);else{if(!a){if(l.stateNode===null)throw Error(o(166));return vI(l),null}if(e=U.current,na(l))bf(l);else{var n=Oe(J.current);switch(e){case 1:e=n.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:e=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":e=n.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":e=n.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":e=n.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?n.createElement("select",{is:a.is}):n.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?n.createElement(u,{is:a.is}):n.createElement(u)}}e[HI]=l,e[wI]=a;I:for(n=l.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.tag!==27&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===l)break I;for(;n.sibling===null;){if(n.return===null||n.return===l)break I;n=n.return}n.sibling.return=n.return,n=n.sibling}l.stateNode=e;I:switch(CI(e,u,a),u){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break I;case"img":a=!0;break I;default:a=!1}a&&Ql(l)}}return vI(l),gn(l,l.type,I===null?null:I.memoizedProps,l.pendingProps,t),null;case 6:if(I&&l.stateNode!=null)I.memoizedProps!==a&&Ql(l);else{if(typeof a!="string"&&l.stateNode===null)throw Error(o(166));if(I=J.current,na(l)){if(I=l.stateNode,t=l.memoizedProps,a=null,u=RI,u!==null)switch(u.tag){case 27:case 5:a=u.memoizedProps}I[HI]=l,I=!!(I.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||C3(I.nodeValue,t)),I||lt(l,!0)}else I=Oe(I).createTextNode(a),I[HI]=l,l.stateNode=I}return vI(l),null;case 31:if(t=l.memoizedState,I===null||I.memoizedState!==null){if(a=na(l),t!==null){if(I===null){if(!a)throw Error(o(318));if(I=l.memoizedState,I=I!==null?I.dehydrated:null,!I)throw Error(o(557));I[HI]=l}else Ut(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;vI(l),I=!1}else t=O1(),I!==null&&I.memoizedState!==null&&(I.memoizedState.hydrationErrors=t),I=!0;if(!I)return l.flags&256?(cl(l),l):(cl(l),null);if((l.flags&128)!==0)throw Error(o(558))}return vI(l),null;case 13:if(a=l.memoizedState,I===null||I.memoizedState!==null&&I.memoizedState.dehydrated!==null){if(u=na(l),a!==null&&a.dehydrated!==null){if(I===null){if(!u)throw Error(o(318));if(u=l.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(o(317));u[HI]=l}else Ut(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;vI(l),u=!1}else u=O1(),I!==null&&I.memoizedState!==null&&(I.memoizedState.hydrationErrors=u),u=!0;if(!u)return l.flags&256?(cl(l),l):(cl(l),null)}return cl(l),(l.flags&128)!==0?(l.lanes=t,l):(t=a!==null,I=I!==null&&I.memoizedState!==null,t&&(a=l.child,u=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(u=a.alternate.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==u&&(a.flags|=2048)),t!==I&&t&&(l.child.flags|=8192),oe(l,l.updateQueue),vI(l),null);case 4:return zI(),I===null&&Gn(l.stateNode.containerInfo),vI(l),null;case 10:return Bl(l.type),vI(l),null;case 19:if(E(EI),a=l.memoizedState,a===null)return vI(l),null;if(u=(l.flags&128)!==0,e=a.rendering,e===null)if(u)au(a,!1);else{if(SI!==0||I!==null&&(I.flags&128)!==0)for(I=l.child;I!==null;){if(e=Pu(I),e!==null){for(l.flags|=128,au(a,!1),I=e.updateQueue,l.updateQueue=I,oe(l,I),l.subtreeFlags=0,I=t,t=l.child;t!==null;)yf(t,I),t=t.sibling;return p(EI,EI.current&1|2),F&&ql(l,a.treeForkCount),l.child}I=I.sibling}a.tail!==null&&ll()>re&&(l.flags|=128,u=!0,au(a,!1),l.lanes=4194304)}else{if(!u)if(I=Pu(e),I!==null){if(l.flags|=128,u=!0,I=I.updateQueue,l.updateQueue=I,oe(l,I),au(a,!0),a.tail===null&&a.tailMode==="hidden"&&!e.alternate&&!F)return vI(l),null}else 2*ll()-a.renderingStartTime>re&&t!==536870912&&(l.flags|=128,u=!0,au(a,!1),l.lanes=4194304);a.isBackwards?(e.sibling=l.child,l.child=e):(I=a.last,I!==null?I.sibling=e:l.child=e,a.last=e)}return a.tail!==null?(I=a.tail,a.rendering=I,a.tail=I.sibling,a.renderingStartTime=ll(),I.sibling=null,t=EI.current,p(EI,u?t&1|2:t&1),F&&ql(l,a.treeForkCount),I):(vI(l),null);case 22:case 23:return cl(l),G1(),a=l.memoizedState!==null,I!==null?I.memoizedState!==null!==a&&(l.flags|=8192):a&&(l.flags|=8192),a?(t&536870912)!==0&&(l.flags&128)===0&&(vI(l),l.subtreeFlags&6&&(l.flags|=8192)):vI(l),t=l.updateQueue,t!==null&&oe(l,t.retryQueue),t=null,I!==null&&I.memoizedState!==null&&I.memoizedState.cachePool!==null&&(t=I.memoizedState.cachePool.pool),a=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),a!==t&&(l.flags|=2048),I!==null&&E(Rt),null;case 24:return t=null,I!==null&&(t=I.memoizedState.cache),l.memoizedState.cache!==t&&(l.flags|=2048),Bl(AI),vI(l),null;case 25:return null;case 30:return null}throw Error(o(156,l.tag))}function P4(I,l){switch(p1(l),l.tag){case 1:return I=l.flags,I&65536?(l.flags=I&-65537|128,l):null;case 3:return Bl(AI),zI(),I=l.flags,(I&65536)!==0&&(I&128)===0?(l.flags=I&-65537|128,l):null;case 26:case 27:case 5:return Tu(l),null;case 31:if(l.memoizedState!==null){if(cl(l),l.alternate===null)throw Error(o(340));Ut()}return I=l.flags,I&65536?(l.flags=I&-65537|128,l):null;case 13:if(cl(l),I=l.memoizedState,I!==null&&I.dehydrated!==null){if(l.alternate===null)throw Error(o(340));Ut()}return I=l.flags,I&65536?(l.flags=I&-65537|128,l):null;case 19:return E(EI),null;case 4:return zI(),null;case 10:return Bl(l.type),null;case 22:case 23:return cl(l),G1(),I!==null&&E(Rt),I=l.flags,I&65536?(l.flags=I&-65537|128,l):null;case 24:return Bl(AI),null;case 25:return null;default:return null}}function Qi(I,l){switch(p1(l),l.tag){case 3:Bl(AI),zI();break;case 26:case 27:case 5:Tu(l);break;case 4:zI();break;case 31:l.memoizedState!==null&&cl(l);break;case 13:cl(l);break;case 19:E(EI);break;case 10:Bl(l.type);break;case 22:case 23:cl(l),G1(),I!==null&&E(Rt);break;case 24:Bl(AI)}}function uu(I,l){try{var t=l.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var u=a.next;t=u;do{if((t.tag&I)===I){a=void 0;var e=t.create,n=t.inst;a=e(),n.destroy=a}t=t.next}while(t!==u)}}catch(c){nI(l,l.return,c)}}function ft(I,l,t){try{var a=l.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var e=u.next;a=e;do{if((a.tag&I)===I){var n=a.inst,c=n.destroy;if(c!==void 0){n.destroy=void 0,u=l;var f=t,v=c;try{v()}catch(r){nI(u,f,r)}}}a=a.next}while(a!==e)}}catch(r){nI(l,l.return,r)}}function Zi(I){var l=I.updateQueue;if(l!==null){var t=I.stateNode;try{Hf(l,t)}catch(a){nI(I,I.return,a)}}}function Li(I,l,t){t.props=Yt(I.type,I.memoizedProps),t.state=I.memoizedState;try{t.componentWillUnmount()}catch(a){nI(I,l,a)}}function eu(I,l){try{var t=I.ref;if(t!==null){switch(I.tag){case 26:case 27:case 5:var a=I.stateNode;break;case 30:a=I.stateNode;break;default:a=I.stateNode}typeof t=="function"?I.refCleanup=t(a):t.current=a}}catch(u){nI(I,l,u)}}function Dl(I,l){var t=I.ref,a=I.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(u){nI(I,l,u)}finally{I.refCleanup=null,I=I.alternate,I!=null&&(I.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){nI(I,l,u)}else t.current=null}function Vi(I){var l=I.type,t=I.memoizedProps,a=I.stateNode;try{I:switch(l){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break I;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(u){nI(I,I.return,u)}}function Sn(I,l,t){try{var a=I.stateNode;z5(a,I.type,t,l),a[wI]=l}catch(u){nI(I,I.return,u)}}function Ki(I){return I.tag===5||I.tag===3||I.tag===26||I.tag===27&&yt(I.type)||I.tag===4}function bn(I){I:for(;;){for(;I.sibling===null;){if(I.return===null||Ki(I.return))return null;I=I.return}for(I.sibling.return=I.return,I=I.sibling;I.tag!==5&&I.tag!==6&&I.tag!==18;){if(I.tag===27&&yt(I.type)||I.flags&2||I.child===null||I.tag===4)continue I;I.child.return=I,I=I.child}if(!(I.flags&2))return I.stateNode}}function zn(I,l,t){var a=I.tag;if(a===5||a===6)I=I.stateNode,l?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(I,l):(l=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,l.appendChild(I),t=t._reactRootContainer,t!=null||l.onclick!==null||(l.onclick=Hl));else if(a!==4&&(a===27&&yt(I.type)&&(t=I.stateNode,l=null),I=I.child,I!==null))for(zn(I,l,t),I=I.sibling;I!==null;)zn(I,l,t),I=I.sibling}function me(I,l,t){var a=I.tag;if(a===5||a===6)I=I.stateNode,l?t.insertBefore(I,l):t.appendChild(I);else if(a!==4&&(a===27&&yt(I.type)&&(t=I.stateNode),I=I.child,I!==null))for(me(I,l,t),I=I.sibling;I!==null;)me(I,l,t),I=I.sibling}function Ji(I){var l=I.stateNode,t=I.memoizedProps;try{for(var a=I.type,u=l.attributes;u.length;)l.removeAttributeNode(u[0]);CI(l,a,t),l[HI]=I,l[wI]=t}catch(e){nI(I,I.return,e)}}var Zl=!1,OI=!1,En=!1,wi=typeof WeakSet=="function"?WeakSet:Set,UI=null;function I5(I,l){if(I=I.containerInfo,Zn=Re,I=ef(I),v1(I)){if("selectionStart"in I)var t={start:I.selectionStart,end:I.selectionEnd};else I:{t=(t=I.ownerDocument)&&t.defaultView||window;var a=t.getSelection&&t.getSelection();if(a&&a.rangeCount!==0){t=a.anchorNode;var u=a.anchorOffset,e=a.focusNode;a=a.focusOffset;try{t.nodeType,e.nodeType}catch{t=null;break I}var n=0,c=-1,f=-1,v=0,r=0,z=I,y=null;l:for(;;){for(var h;z!==t||u!==0&&z.nodeType!==3||(c=n+u),z!==e||a!==0&&z.nodeType!==3||(f=n+a),z.nodeType===3&&(n+=z.nodeValue.length),(h=z.firstChild)!==null;)y=z,z=h;for(;;){if(z===I)break l;if(y===t&&++v===u&&(c=n),y===e&&++r===a&&(f=n),(h=z.nextSibling)!==null)break;z=y,y=z.parentNode}z=h}t=c===-1||f===-1?null:{start:c,end:f}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ln={focusedElem:I,selectionRange:t},Re=!1,UI=l;UI!==null;)if(l=UI,I=l.child,(l.subtreeFlags&1028)!==0&&I!==null)I.return=l,UI=I;else for(;UI!==null;){switch(l=UI,e=l.alternate,I=l.flags,l.tag){case 0:if((I&4)!==0&&(I=l.updateQueue,I=I!==null?I.events:null,I!==null))for(t=0;t<I.length;t++)u=I[t],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((I&1024)!==0&&e!==null){I=void 0,t=l,u=e.memoizedProps,e=e.memoizedState,a=t.stateNode;try{var M=Yt(t.type,u);I=a.getSnapshotBeforeUpdate(M,e),a.__reactInternalSnapshotBeforeUpdate=I}catch(C){nI(t,t.return,C)}}break;case 3:if((I&1024)!==0){if(I=l.stateNode.containerInfo,t=I.nodeType,t===9)Jn(I);else if(t===1)switch(I.nodeName){case"HEAD":case"HTML":case"BODY":Jn(I);break;default:I.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((I&1024)!==0)throw Error(o(163))}if(I=l.sibling,I!==null){I.return=l.return,UI=I;break}UI=l.return}}function Wi(I,l,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vl(I,t),a&4&&uu(5,t);break;case 1:if(Vl(I,t),a&4)if(I=t.stateNode,l===null)try{I.componentDidMount()}catch(n){nI(t,t.return,n)}else{var u=Yt(t.type,l.memoizedProps);l=l.memoizedState;try{I.componentDidUpdate(u,l,I.__reactInternalSnapshotBeforeUpdate)}catch(n){nI(t,t.return,n)}}a&64&&Zi(t),a&512&&eu(t,t.return);break;case 3:if(Vl(I,t),a&64&&(I=t.updateQueue,I!==null)){if(l=null,t.child!==null)switch(t.child.tag){case 27:case 5:l=t.child.stateNode;break;case 1:l=t.child.stateNode}try{Hf(I,l)}catch(n){nI(t,t.return,n)}}break;case 27:l===null&&a&4&&Ji(t);case 26:case 5:Vl(I,t),l===null&&a&4&&Vi(t),a&512&&eu(t,t.return);break;case 12:Vl(I,t);break;case 31:Vl(I,t),a&4&&Fi(I,t);break;case 13:Vl(I,t),a&4&&Pi(I,t),a&64&&(I=t.memoizedState,I!==null&&(I=I.dehydrated,I!==null&&(t=i5.bind(null,t),D5(I,t))));break;case 22:if(a=t.memoizedState!==null||Zl,!a){l=l!==null&&l.memoizedState!==null||OI,u=Zl;var e=OI;Zl=a,(OI=l)&&!e?Kl(I,t,(t.subtreeFlags&8772)!==0):Vl(I,t),Zl=u,OI=e}break;case 30:break;default:Vl(I,t)}}function ki(I){var l=I.alternate;l!==null&&(I.alternate=null,ki(l)),I.child=null,I.deletions=null,I.sibling=null,I.tag===5&&(l=I.stateNode,l!==null&&$e(l)),I.stateNode=null,I.return=null,I.dependencies=null,I.memoizedProps=null,I.memoizedState=null,I.pendingProps=null,I.stateNode=null,I.updateQueue=null}var yI=null,kI=!1;function Ll(I,l,t){for(t=t.child;t!==null;)$i(I,l,t),t=t.sibling}function $i(I,l,t){if(tl&&typeof tl.onCommitFiberUnmount=="function")try{tl.onCommitFiberUnmount(Da,t)}catch{}switch(t.tag){case 26:OI||Dl(t,l),Ll(I,l,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:OI||Dl(t,l);var a=yI,u=kI;yt(t.type)&&(yI=t.stateNode,kI=!1),Ll(I,l,t),vu(t.stateNode),yI=a,kI=u;break;case 5:OI||Dl(t,l);case 6:if(a=yI,u=kI,yI=null,Ll(I,l,t),yI=a,kI=u,yI!==null)if(kI)try{(yI.nodeType===9?yI.body:yI.nodeName==="HTML"?yI.ownerDocument.body:yI).removeChild(t.stateNode)}catch(e){nI(t,l,e)}else try{yI.removeChild(t.stateNode)}catch(e){nI(t,l,e)}break;case 18:yI!==null&&(kI?(I=yI,Z3(I.nodeType===9?I.body:I.nodeName==="HTML"?I.ownerDocument.body:I,t.stateNode),Oa(I)):Z3(yI,t.stateNode));break;case 4:a=yI,u=kI,yI=t.stateNode.containerInfo,kI=!0,Ll(I,l,t),yI=a,kI=u;break;case 0:case 11:case 14:case 15:ft(2,t,l),OI||ft(4,t,l),Ll(I,l,t);break;case 1:OI||(Dl(t,l),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Li(t,l,a)),Ll(I,l,t);break;case 21:Ll(I,l,t);break;case 22:OI=(a=OI)||t.memoizedState!==null,Ll(I,l,t),OI=a;break;default:Ll(I,l,t)}}function Fi(I,l){if(l.memoizedState===null&&(I=l.alternate,I!==null&&(I=I.memoizedState,I!==null))){I=I.dehydrated;try{Oa(I)}catch(t){nI(l,l.return,t)}}}function Pi(I,l){if(l.memoizedState===null&&(I=l.alternate,I!==null&&(I=I.memoizedState,I!==null&&(I=I.dehydrated,I!==null))))try{Oa(I)}catch(t){nI(l,l.return,t)}}function l5(I){switch(I.tag){case 31:case 13:case 19:var l=I.stateNode;return l===null&&(l=I.stateNode=new wi),l;case 22:return I=I.stateNode,l=I._retryCache,l===null&&(l=I._retryCache=new wi),l;default:throw Error(o(435,I.tag))}}function ve(I,l){var t=l5(I);l.forEach(function(a){if(!t.has(a)){t.add(a);var u=s5.bind(null,I,a);a.then(u,u)}})}function $I(I,l){var t=l.deletions;if(t!==null)for(var a=0;a<t.length;a++){var u=t[a],e=I,n=l,c=n;I:for(;c!==null;){switch(c.tag){case 27:if(yt(c.type)){yI=c.stateNode,kI=!1;break I}break;case 5:yI=c.stateNode,kI=!1;break I;case 3:case 4:yI=c.stateNode.containerInfo,kI=!0;break I}c=c.return}if(yI===null)throw Error(o(160));$i(e,n,u),yI=null,kI=!1,e=u.alternate,e!==null&&(e.return=null),u.return=null}if(l.subtreeFlags&13886)for(l=l.child;l!==null;)I3(l,I),l=l.sibling}var Al=null;function I3(I,l){var t=I.alternate,a=I.flags;switch(I.tag){case 0:case 11:case 14:case 15:$I(l,I),FI(I),a&4&&(ft(3,I,I.return),uu(3,I),ft(5,I,I.return));break;case 1:$I(l,I),FI(I),a&512&&(OI||t===null||Dl(t,t.return)),a&64&&Zl&&(I=I.updateQueue,I!==null&&(a=I.callbacks,a!==null&&(t=I.shared.hiddenCallbacks,I.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:var u=Al;if($I(l,I),FI(I),a&512&&(OI||t===null||Dl(t,t.return)),a&4){var e=t!==null?t.memoizedState:null;if(a=I.memoizedState,t===null)if(a===null)if(I.stateNode===null){I:{a=I.type,t=I.memoizedProps,u=u.ownerDocument||u;l:switch(a){case"title":e=u.getElementsByTagName("title")[0],(!e||e[xa]||e[HI]||e.namespaceURI==="http://www.w3.org/2000/svg"||e.hasAttribute("itemprop"))&&(e=u.createElement(a),u.head.insertBefore(e,u.querySelector("head > title"))),CI(e,a,t),e[HI]=I,NI(e),a=e;break I;case"link":var n=I2("link","href",u).get(a+(t.href||""));if(n){for(var c=0;c<n.length;c++)if(e=n[c],e.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&e.getAttribute("rel")===(t.rel==null?null:t.rel)&&e.getAttribute("title")===(t.title==null?null:t.title)&&e.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){n.splice(c,1);break l}}e=u.createElement(a),CI(e,a,t),u.head.appendChild(e);break;case"meta":if(n=I2("meta","content",u).get(a+(t.content||""))){for(c=0;c<n.length;c++)if(e=n[c],e.getAttribute("content")===(t.content==null?null:""+t.content)&&e.getAttribute("name")===(t.name==null?null:t.name)&&e.getAttribute("property")===(t.property==null?null:t.property)&&e.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&e.getAttribute("charset")===(t.charSet==null?null:t.charSet)){n.splice(c,1);break l}}e=u.createElement(a),CI(e,a,t),u.head.appendChild(e);break;default:throw Error(o(468,a))}e[HI]=I,NI(e),a=e}I.stateNode=a}else l2(u,I.type,I.stateNode);else I.stateNode=P3(u,a,I.memoizedProps);else e!==a?(e===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):e.count--,a===null?l2(u,I.type,I.stateNode):P3(u,a,I.memoizedProps)):a===null&&I.stateNode!==null&&Sn(I,I.memoizedProps,t.memoizedProps)}break;case 27:$I(l,I),FI(I),a&512&&(OI||t===null||Dl(t,t.return)),t!==null&&a&4&&Sn(I,I.memoizedProps,t.memoizedProps);break;case 5:if($I(l,I),FI(I),a&512&&(OI||t===null||Dl(t,t.return)),I.flags&32){u=I.stateNode;try{kt(u,"")}catch(M){nI(I,I.return,M)}}a&4&&I.stateNode!=null&&(u=I.memoizedProps,Sn(I,u,t!==null?t.memoizedProps:u)),a&1024&&(En=!0);break;case 6:if($I(l,I),FI(I),a&4){if(I.stateNode===null)throw Error(o(162));a=I.memoizedProps,t=I.stateNode;try{t.nodeValue=a}catch(M){nI(I,I.return,M)}}break;case 3:if(Ne=null,u=Al,Al=Me(l.containerInfo),$I(l,I),Al=u,FI(I),a&4&&t!==null&&t.memoizedState.isDehydrated)try{Oa(l.containerInfo)}catch(M){nI(I,I.return,M)}En&&(En=!1,l3(I));break;case 4:a=Al,Al=Me(I.stateNode.containerInfo),$I(l,I),FI(I),Al=a;break;case 12:$I(l,I),FI(I);break;case 31:$I(l,I),FI(I),a&4&&(a=I.updateQueue,a!==null&&(I.updateQueue=null,ve(I,a)));break;case 13:$I(l,I),FI(I),I.child.flags&8192&&I.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(he=ll()),a&4&&(a=I.updateQueue,a!==null&&(I.updateQueue=null,ve(I,a)));break;case 22:u=I.memoizedState!==null;var f=t!==null&&t.memoizedState!==null,v=Zl,r=OI;if(Zl=v||u,OI=r||f,$I(l,I),OI=r,Zl=v,FI(I),a&8192)I:for(l=I.stateNode,l._visibility=u?l._visibility&-2:l._visibility|1,u&&(t===null||f||Zl||OI||Gt(I)),t=null,l=I;;){if(l.tag===5||l.tag===26){if(t===null){f=t=l;try{if(e=f.stateNode,u)n=e.style,typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none";else{c=f.stateNode;var z=f.memoizedProps.style,y=z!=null&&z.hasOwnProperty("display")?z.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(M){nI(f,f.return,M)}}}else if(l.tag===6){if(t===null){f=l;try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(M){nI(f,f.return,M)}}}else if(l.tag===18){if(t===null){f=l;try{var h=f.stateNode;u?L3(h,!0):L3(f.stateNode,!1)}catch(M){nI(f,f.return,M)}}}else if((l.tag!==22&&l.tag!==23||l.memoizedState===null||l===I)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===I)break I;for(;l.sibling===null;){if(l.return===null||l.return===I)break I;t===l&&(t=null),l=l.return}t===l&&(t=null),l.sibling.return=l.return,l=l.sibling}a&4&&(a=I.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,ve(I,t))));break;case 19:$I(l,I),FI(I),a&4&&(a=I.updateQueue,a!==null&&(I.updateQueue=null,ve(I,a)));break;case 30:break;case 21:break;default:$I(l,I),FI(I)}}function FI(I){var l=I.flags;if(l&2){try{for(var t,a=I.return;a!==null;){if(Ki(a)){t=a;break}a=a.return}if(t==null)throw Error(o(160));switch(t.tag){case 27:var u=t.stateNode,e=bn(I);me(I,e,u);break;case 5:var n=t.stateNode;t.flags&32&&(kt(n,""),t.flags&=-33);var c=bn(I);me(I,c,n);break;case 3:case 4:var f=t.stateNode.containerInfo,v=bn(I);zn(I,v,f);break;default:throw Error(o(161))}}catch(r){nI(I,I.return,r)}I.flags&=-3}l&4096&&(I.flags&=-4097)}function l3(I){if(I.subtreeFlags&1024)for(I=I.child;I!==null;){var l=I;l3(l),l.tag===5&&l.flags&1024&&l.stateNode.reset(),I=I.sibling}}function Vl(I,l){if(l.subtreeFlags&8772)for(l=l.child;l!==null;)Wi(I,l.alternate,l),l=l.sibling}function Gt(I){for(I=I.child;I!==null;){var l=I;switch(l.tag){case 0:case 11:case 14:case 15:ft(4,l,l.return),Gt(l);break;case 1:Dl(l,l.return);var t=l.stateNode;typeof t.componentWillUnmount=="function"&&Li(l,l.return,t),Gt(l);break;case 27:vu(l.stateNode);case 26:case 5:Dl(l,l.return),Gt(l);break;case 22:l.memoizedState===null&&Gt(l);break;case 30:Gt(l);break;default:Gt(l)}I=I.sibling}}function Kl(I,l,t){for(t=t&&(l.subtreeFlags&8772)!==0,l=l.child;l!==null;){var a=l.alternate,u=I,e=l,n=e.flags;switch(e.tag){case 0:case 11:case 15:Kl(u,e,t),uu(4,e);break;case 1:if(Kl(u,e,t),a=e,u=a.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(v){nI(a,a.return,v)}if(a=e,u=a.updateQueue,u!==null){var c=a.stateNode;try{var f=u.shared.hiddenCallbacks;if(f!==null)for(u.shared.hiddenCallbacks=null,u=0;u<f.length;u++)xf(f[u],c)}catch(v){nI(a,a.return,v)}}t&&n&64&&Zi(e),eu(e,e.return);break;case 27:Ji(e);case 26:case 5:Kl(u,e,t),t&&a===null&&n&4&&Vi(e),eu(e,e.return);break;case 12:Kl(u,e,t);break;case 31:Kl(u,e,t),t&&n&4&&Fi(u,e);break;case 13:Kl(u,e,t),t&&n&4&&Pi(u,e);break;case 22:e.memoizedState===null&&Kl(u,e,t),eu(e,e.return);break;case 30:break;default:Kl(u,e,t)}l=l.sibling}}function Tn(I,l){var t=null;I!==null&&I.memoizedState!==null&&I.memoizedState.cachePool!==null&&(t=I.memoizedState.cachePool.pool),I=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(I=l.memoizedState.cachePool.pool),I!==t&&(I!=null&&I.refCount++,t!=null&&Va(t))}function An(I,l){I=null,l.alternate!==null&&(I=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==I&&(l.refCount++,I!=null&&Va(I))}function pl(I,l,t,a){if(l.subtreeFlags&10256)for(l=l.child;l!==null;)t3(I,l,t,a),l=l.sibling}function t3(I,l,t,a){var u=l.flags;switch(l.tag){case 0:case 11:case 15:pl(I,l,t,a),u&2048&&uu(9,l);break;case 1:pl(I,l,t,a);break;case 3:pl(I,l,t,a),u&2048&&(I=null,l.alternate!==null&&(I=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==I&&(l.refCount++,I!=null&&Va(I)));break;case 12:if(u&2048){pl(I,l,t,a),I=l.stateNode;try{var e=l.memoizedProps,n=e.id,c=e.onPostCommit;typeof c=="function"&&c(n,l.alternate===null?"mount":"update",I.passiveEffectDuration,-0)}catch(f){nI(l,l.return,f)}}else pl(I,l,t,a);break;case 31:pl(I,l,t,a);break;case 13:pl(I,l,t,a);break;case 23:break;case 22:e=l.stateNode,n=l.alternate,l.memoizedState!==null?e._visibility&2?pl(I,l,t,a):nu(I,l):e._visibility&2?pl(I,l,t,a):(e._visibility|=2,ha(I,l,t,a,(l.subtreeFlags&10256)!==0||!1)),u&2048&&Tn(n,l);break;case 24:pl(I,l,t,a),u&2048&&An(l.alternate,l);break;default:pl(I,l,t,a)}}function ha(I,l,t,a,u){for(u=u&&((l.subtreeFlags&10256)!==0||!1),l=l.child;l!==null;){var e=I,n=l,c=t,f=a,v=n.flags;switch(n.tag){case 0:case 11:case 15:ha(e,n,c,f,u),uu(8,n);break;case 23:break;case 22:var r=n.stateNode;n.memoizedState!==null?r._visibility&2?ha(e,n,c,f,u):nu(e,n):(r._visibility|=2,ha(e,n,c,f,u)),u&&v&2048&&Tn(n.alternate,n);break;case 24:ha(e,n,c,f,u),u&&v&2048&&An(n.alternate,n);break;default:ha(e,n,c,f,u)}l=l.sibling}}function nu(I,l){if(l.subtreeFlags&10256)for(l=l.child;l!==null;){var t=I,a=l,u=a.flags;switch(a.tag){case 22:nu(t,a),u&2048&&Tn(a.alternate,a);break;case 24:nu(t,a),u&2048&&An(a.alternate,a);break;default:nu(t,a)}l=l.sibling}}var cu=8192;function ra(I,l,t){if(I.subtreeFlags&cu)for(I=I.child;I!==null;)a3(I,l,t),I=I.sibling}function a3(I,l,t){switch(I.tag){case 26:ra(I,l,t),I.flags&cu&&I.memoizedState!==null&&X5(t,Al,I.memoizedState,I.memoizedProps);break;case 5:ra(I,l,t);break;case 3:case 4:var a=Al;Al=Me(I.stateNode.containerInfo),ra(I,l,t),Al=a;break;case 22:I.memoizedState===null&&(a=I.alternate,a!==null&&a.memoizedState!==null?(a=cu,cu=16777216,ra(I,l,t),cu=a):ra(I,l,t));break;default:ra(I,l,t)}}function u3(I){var l=I.alternate;if(l!==null&&(I=l.child,I!==null)){l.child=null;do l=I.sibling,I.sibling=null,I=l;while(I!==null)}}function fu(I){var l=I.deletions;if((I.flags&16)!==0){if(l!==null)for(var t=0;t<l.length;t++){var a=l[t];UI=a,n3(a,I)}u3(I)}if(I.subtreeFlags&10256)for(I=I.child;I!==null;)e3(I),I=I.sibling}function e3(I){switch(I.tag){case 0:case 11:case 15:fu(I),I.flags&2048&&ft(9,I,I.return);break;case 3:fu(I);break;case 12:fu(I);break;case 22:var l=I.stateNode;I.memoizedState!==null&&l._visibility&2&&(I.return===null||I.return.tag!==13)?(l._visibility&=-3,ye(I)):fu(I);break;default:fu(I)}}function ye(I){var l=I.deletions;if((I.flags&16)!==0){if(l!==null)for(var t=0;t<l.length;t++){var a=l[t];UI=a,n3(a,I)}u3(I)}for(I=I.child;I!==null;){switch(l=I,l.tag){case 0:case 11:case 15:ft(8,l,l.return),ye(l);break;case 22:t=l.stateNode,t._visibility&2&&(t._visibility&=-3,ye(l));break;default:ye(l)}I=I.sibling}}function n3(I,l){for(;UI!==null;){var t=UI;switch(t.tag){case 0:case 11:case 15:ft(8,t,l);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Va(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,UI=a;else I:for(t=I;UI!==null;){a=UI;var u=a.sibling,e=a.return;if(ki(a),a===t){UI=null;break I}if(u!==null){u.return=e,UI=u;break I}UI=e}}}var t5={getCacheForType:function(I){var l=jI(AI),t=l.data.get(I);return t===void 0&&(t=I(),l.data.set(I,t)),t},cacheSignal:function(){return jI(AI).controller.signal}},a5=typeof WeakMap=="function"?WeakMap:Map,aI=0,oI=null,w=null,k=0,eI=0,fl=null,it=!1,ga=!1,pn=!1,Jl=0,SI=0,st=0,Xt=0,_n=0,il=0,Sa=0,iu=null,PI=null,On=!1,he=0,c3=0,re=1/0,ge=null,dt=null,MI=0,ot=null,ba=null,wl=0,Mn=0,Dn=null,f3=null,su=0,Nn=null;function sl(){return(aI&2)!==0&&k!==0?k&-k:g.T!==null?qn():Tc()}function i3(){if(il===0)if((k&536870912)===0||F){var I=_u;_u<<=1,(_u&3932160)===0&&(_u=262144),il=I}else il=536870912;return I=nl.current,I!==null&&(I.flags|=32),il}function Il(I,l,t){(I===oI&&(eI===2||eI===9)||I.cancelPendingCommit!==null)&&(za(I,0),mt(I,k,il,!1)),Ua(I,t),((aI&2)===0||I!==oI)&&(I===oI&&((aI&2)===0&&(Xt|=t),SI===4&&mt(I,k,il,!1)),Nl(I))}function s3(I,l,t){if((aI&6)!==0)throw Error(o(327));var a=!t&&(l&127)===0&&(l&I.expiredLanes)===0||Na(I,l),u=a?n5(I,l):xn(I,l,!0),e=a;do{if(u===0){ga&&!a&&mt(I,l,0,!1);break}else{if(t=I.current.alternate,e&&!u5(t)){u=xn(I,l,!1),e=!1;continue}if(u===2){if(e=l,I.errorRecoveryDisabledLanes&e)var n=0;else n=I.pendingLanes&-536870913,n=n!==0?n:n&536870912?536870912:0;if(n!==0){l=n;I:{var c=I;u=iu;var f=c.current.memoizedState.isDehydrated;if(f&&(za(c,n).flags|=256),n=xn(c,n,!1),n!==2){if(pn&&!f){c.errorRecoveryDisabledLanes|=e,Xt|=e,u=4;break I}e=PI,PI=u,e!==null&&(PI===null?PI=e:PI.push.apply(PI,e))}u=n}if(e=!1,u!==2)continue}}if(u===1){za(I,0),mt(I,l,0,!0);break}I:{switch(a=I,e=u,e){case 0:case 1:throw Error(o(345));case 4:if((l&4194048)!==l)break;case 6:mt(a,l,il,!it);break I;case 2:PI=null;break;case 3:case 5:break;default:throw Error(o(329))}if((l&62914560)===l&&(u=he+300-ll(),10<u)){if(mt(a,l,il,!it),Mu(a,0,!0)!==0)break I;wl=l,a.timeoutHandle=X3(d3.bind(null,a,t,PI,ge,On,l,il,Xt,Sa,it,e,"Throttled",-0,0),u);break I}d3(a,t,PI,ge,On,l,il,Xt,Sa,it,e,null,-0,0)}}break}while(!0);Nl(I)}function d3(I,l,t,a,u,e,n,c,f,v,r,z,y,h){if(I.timeoutHandle=-1,z=l.subtreeFlags,z&8192||(z&16785408)===16785408){z={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hl},a3(l,e,z);var M=(e&62914560)===e?he-ll():(e&4194048)===e?c3-ll():0;if(M=Q5(z,M),M!==null){wl=e,I.cancelPendingCommit=M(S3.bind(null,I,l,e,t,a,u,n,c,f,r,z,null,y,h)),mt(I,e,n,!v);return}}S3(I,l,e,t,a,u,n,c,f)}function u5(I){for(var l=I;;){var t=l.tag;if((t===0||t===11||t===15)&&l.flags&16384&&(t=l.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var u=t[a],e=u.getSnapshot;u=u.value;try{if(!ul(e(),u))return!1}catch{return!1}}if(t=l.child,l.subtreeFlags&16384&&t!==null)t.return=l,l=t;else{if(l===I)break;for(;l.sibling===null;){if(l.return===null||l.return===I)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function mt(I,l,t,a){l&=~_n,l&=~Xt,I.suspendedLanes|=l,I.pingedLanes&=~l,a&&(I.warmLanes|=l),a=I.expirationTimes;for(var u=l;0<u;){var e=31-al(u),n=1<<e;a[e]=-1,u&=~n}t!==0&&bc(I,t,l)}function Se(){return(aI&6)===0?(du(0),!1):!0}function Un(){if(w!==null){if(eI===0)var I=w.return;else I=w,Cl=xt=null,K1(I),da=null,Ja=0,I=w;for(;I!==null;)Qi(I.alternate,I),I=I.return;w=null}}function za(I,l){var t=I.timeoutHandle;t!==-1&&(I.timeoutHandle=-1,A5(t)),t=I.cancelPendingCommit,t!==null&&(I.cancelPendingCommit=null,t()),wl=0,Un(),oI=I,w=t=jl(I.current,null),k=l,eI=0,fl=null,it=!1,ga=Na(I,l),pn=!1,Sa=il=_n=Xt=st=SI=0,PI=iu=null,On=!1,(l&8)!==0&&(l|=l&32);var a=I.entangledLanes;if(a!==0)for(I=I.entanglements,a&=l;0<a;){var u=31-al(a),e=1<<u;l|=I[u],a&=~e}return Jl=l,Gu(),t}function o3(I,l){Z=null,g.H=lu,l===sa||l===wu?(l=Mf(),eI=3):l===R1?(l=Mf(),eI=4):eI=l===fn?8:l!==null&&typeof l=="object"&&typeof l.then=="function"?6:1,fl=l,w===null&&(SI=1,fe(I,vl(l,I.current)))}function m3(){var I=nl.current;return I===null?!0:(k&4194048)===k?gl===null:(k&62914560)===k||(k&536870912)!==0?I===gl:!1}function v3(){var I=g.H;return g.H=lu,I===null?lu:I}function y3(){var I=g.A;return g.A=t5,I}function be(){SI=4,it||(k&4194048)!==k&&nl.current!==null||(ga=!0),(st&134217727)===0&&(Xt&134217727)===0||oI===null||mt(oI,k,il,!1)}function xn(I,l,t){var a=aI;aI|=2;var u=v3(),e=y3();(oI!==I||k!==l)&&(ge=null,za(I,l)),l=!1;var n=SI;I:do try{if(eI!==0&&w!==null){var c=w,f=fl;switch(eI){case 8:Un(),n=6;break I;case 3:case 2:case 9:case 6:nl.current===null&&(l=!0);var v=eI;if(eI=0,fl=null,Ea(I,c,f,v),t&&ga){n=0;break I}break;default:v=eI,eI=0,fl=null,Ea(I,c,f,v)}}e5(),n=SI;break}catch(r){o3(I,r)}while(!0);return l&&I.shellSuspendCounter++,Cl=xt=null,aI=a,g.H=u,g.A=e,w===null&&(oI=null,k=0,Gu()),n}function e5(){for(;w!==null;)h3(w)}function n5(I,l){var t=aI;aI|=2;var a=v3(),u=y3();oI!==I||k!==l?(ge=null,re=ll()+500,za(I,l)):ga=Na(I,l);I:do try{if(eI!==0&&w!==null){l=w;var e=fl;l:switch(eI){case 1:eI=0,fl=null,Ea(I,l,e,1);break;case 2:case 9:if(_f(e)){eI=0,fl=null,r3(l);break}l=function(){eI!==2&&eI!==9||oI!==I||(eI=7),Nl(I)},e.then(l,l);break I;case 3:eI=7;break I;case 4:eI=5;break I;case 7:_f(e)?(eI=0,fl=null,r3(l)):(eI=0,fl=null,Ea(I,l,e,7));break;case 5:var n=null;switch(w.tag){case 26:n=w.memoizedState;case 5:case 27:var c=w;if(n?t2(n):c.stateNode.complete){eI=0,fl=null;var f=c.sibling;if(f!==null)w=f;else{var v=c.return;v!==null?(w=v,ze(v)):w=null}break l}}eI=0,fl=null,Ea(I,l,e,5);break;case 6:eI=0,fl=null,Ea(I,l,e,6);break;case 8:Un(),SI=6;break I;default:throw Error(o(462))}}c5();break}catch(r){o3(I,r)}while(!0);return Cl=xt=null,g.H=a,g.A=u,aI=t,w!==null?0:(oI=null,k=0,Gu(),SI)}function c5(){for(;w!==null&&!N2();)h3(w)}function h3(I){var l=Gi(I.alternate,I,Jl);I.memoizedProps=I.pendingProps,l===null?ze(I):w=l}function r3(I){var l=I,t=l.alternate;switch(l.tag){case 15:case 0:l=Ri(t,l,l.pendingProps,l.type,void 0,k);break;case 11:l=Ri(t,l,l.pendingProps,l.type.render,l.ref,k);break;case 5:K1(l);default:Qi(t,l),l=w=yf(l,Jl),l=Gi(t,l,Jl)}I.memoizedProps=I.pendingProps,l===null?ze(I):w=l}function Ea(I,l,t,a){Cl=xt=null,K1(l),da=null,Ja=0;var u=l.return;try{if(W4(I,u,l,t,k)){SI=1,fe(I,vl(t,I.current)),w=null;return}}catch(e){if(u!==null)throw w=u,e;SI=1,fe(I,vl(t,I.current)),w=null;return}l.flags&32768?(F||a===1?I=!0:ga||(k&536870912)!==0?I=!1:(it=I=!0,(a===2||a===9||a===3||a===6)&&(a=nl.current,a!==null&&a.tag===13&&(a.flags|=16384))),g3(l,I)):ze(l)}function ze(I){var l=I;do{if((l.flags&32768)!==0){g3(l,it);return}I=l.return;var t=F4(l.alternate,l,Jl);if(t!==null){w=t;return}if(l=l.sibling,l!==null){w=l;return}w=l=I}while(l!==null);SI===0&&(SI=5)}function g3(I,l){do{var t=P4(I.alternate,I);if(t!==null){t.flags&=32767,w=t;return}if(t=I.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!l&&(I=I.sibling,I!==null)){w=I;return}w=I=t}while(I!==null);SI=6,w=null}function S3(I,l,t,a,u,e,n,c,f){I.cancelPendingCommit=null;do Ee();while(MI!==0);if((aI&6)!==0)throw Error(o(327));if(l!==null){if(l===I.current)throw Error(o(177));if(e=l.lanes|l.childLanes,e|=S1,G2(I,t,e,n,c,f),I===oI&&(w=oI=null,k=0),ba=l,ot=I,wl=t,Mn=e,Dn=u,f3=a,(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?(I.callbackNode=null,I.callbackPriority=0,d5(Au,function(){return A3(),null})):(I.callbackNode=null,I.callbackPriority=0),a=(l.flags&13878)!==0,(l.subtreeFlags&13878)!==0||a){a=g.T,g.T=null,u=A.p,A.p=2,n=aI,aI|=4;try{I5(I,l,t)}finally{aI=n,A.p=u,g.T=a}}MI=1,b3(),z3(),E3()}}function b3(){if(MI===1){MI=0;var I=ot,l=ba,t=(l.flags&13878)!==0;if((l.subtreeFlags&13878)!==0||t){t=g.T,g.T=null;var a=A.p;A.p=2;var u=aI;aI|=4;try{I3(l,I);var e=Ln,n=ef(I.containerInfo),c=e.focusedElem,f=e.selectionRange;if(n!==c&&c&&c.ownerDocument&&uf(c.ownerDocument.documentElement,c)){if(f!==null&&v1(c)){var v=f.start,r=f.end;if(r===void 0&&(r=v),"selectionStart"in c)c.selectionStart=v,c.selectionEnd=Math.min(r,c.value.length);else{var z=c.ownerDocument||document,y=z&&z.defaultView||window;if(y.getSelection){var h=y.getSelection(),M=c.textContent.length,C=Math.min(f.start,M),sI=f.end===void 0?C:Math.min(f.end,M);!h.extend&&C>sI&&(n=sI,sI=C,C=n);var d=af(c,C),i=af(c,sI);if(d&&i&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==i.node||h.focusOffset!==i.offset)){var m=z.createRange();m.setStart(d.node,d.offset),h.removeAllRanges(),C>sI?(h.addRange(m),h.extend(i.node,i.offset)):(m.setEnd(i.node,i.offset),h.addRange(m))}}}}for(z=[],h=c;h=h.parentNode;)h.nodeType===1&&z.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<z.length;c++){var S=z[c];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}Re=!!Zn,Ln=Zn=null}finally{aI=u,A.p=a,g.T=t}}I.current=l,MI=2}}function z3(){if(MI===2){MI=0;var I=ot,l=ba,t=(l.flags&8772)!==0;if((l.subtreeFlags&8772)!==0||t){t=g.T,g.T=null;var a=A.p;A.p=2;var u=aI;aI|=4;try{Wi(I,l.alternate,l)}finally{aI=u,A.p=a,g.T=t}}MI=3}}function E3(){if(MI===4||MI===3){MI=0,U2();var I=ot,l=ba,t=wl,a=f3;(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?MI=5:(MI=0,ba=ot=null,T3(I,I.pendingLanes));var u=I.pendingLanes;if(u===0&&(dt=null),We(t),l=l.stateNode,tl&&typeof tl.onCommitFiberRoot=="function")try{tl.onCommitFiberRoot(Da,l,void 0,(l.current.flags&128)===128)}catch{}if(a!==null){l=g.T,u=A.p,A.p=2,g.T=null;try{for(var e=I.onRecoverableError,n=0;n<a.length;n++){var c=a[n];e(c.value,{componentStack:c.stack})}}finally{g.T=l,A.p=u}}(wl&3)!==0&&Ee(),Nl(I),u=I.pendingLanes,(t&261930)!==0&&(u&42)!==0?I===Nn?su++:(su=0,Nn=I):su=0,du(0)}}function T3(I,l){(I.pooledCacheLanes&=l)===0&&(l=I.pooledCache,l!=null&&(I.pooledCache=null,Va(l)))}function Ee(){return b3(),z3(),E3(),A3()}function A3(){if(MI!==5)return!1;var I=ot,l=Mn;Mn=0;var t=We(wl),a=g.T,u=A.p;try{A.p=32>t?32:t,g.T=null,t=Dn,Dn=null;var e=ot,n=wl;if(MI=0,ba=ot=null,wl=0,(aI&6)!==0)throw Error(o(331));var c=aI;if(aI|=4,e3(e.current),t3(e,e.current,n,t),aI=c,du(0,!1),tl&&typeof tl.onPostCommitFiberRoot=="function")try{tl.onPostCommitFiberRoot(Da,e)}catch{}return!0}finally{A.p=u,g.T=a,T3(I,l)}}function p3(I,l,t){l=vl(t,l),l=cn(I.stateNode,l,2),I=et(I,l,2),I!==null&&(Ua(I,2),Nl(I))}function nI(I,l,t){if(I.tag===3)p3(I,I,t);else for(;l!==null;){if(l.tag===3){p3(l,I,t);break}else if(l.tag===1){var a=l.stateNode;if(typeof l.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(dt===null||!dt.has(a))){I=vl(t,I),t=_i(2),a=et(l,t,2),a!==null&&(Oi(t,a,l,I),Ua(a,2),Nl(a));break}}l=l.return}}function Hn(I,l,t){var a=I.pingCache;if(a===null){a=I.pingCache=new a5;var u=new Set;a.set(l,u)}else u=a.get(l),u===void 0&&(u=new Set,a.set(l,u));u.has(t)||(pn=!0,u.add(t),I=f5.bind(null,I,l,t),l.then(I,I))}function f5(I,l,t){var a=I.pingCache;a!==null&&a.delete(l),I.pingedLanes|=I.suspendedLanes&t,I.warmLanes&=~t,oI===I&&(k&t)===t&&(SI===4||SI===3&&(k&62914560)===k&&300>ll()-he?(aI&2)===0&&za(I,0):_n|=t,Sa===k&&(Sa=0)),Nl(I)}function _3(I,l){l===0&&(l=Sc()),I=Dt(I,l),I!==null&&(Ua(I,l),Nl(I))}function i5(I){var l=I.memoizedState,t=0;l!==null&&(t=l.retryLane),_3(I,t)}function s5(I,l){var t=0;switch(I.tag){case 31:case 13:var a=I.stateNode,u=I.memoizedState;u!==null&&(t=u.retryLane);break;case 19:a=I.stateNode;break;case 22:a=I.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(l),_3(I,t)}function d5(I,l){return Ve(I,l)}var Te=null,Ta=null,Rn=!1,Ae=!1,jn=!1,vt=0;function Nl(I){I!==Ta&&I.next===null&&(Ta===null?Te=Ta=I:Ta=Ta.next=I),Ae=!0,Rn||(Rn=!0,m5())}function du(I,l){if(!jn&&Ae){jn=!0;do for(var t=!1,a=Te;a!==null;){if(I!==0){var u=a.pendingLanes;if(u===0)var e=0;else{var n=a.suspendedLanes,c=a.pingedLanes;e=(1<<31-al(42|I)+1)-1,e&=u&~(n&~c),e=e&201326741?e&201326741|1:e?e|2:0}e!==0&&(t=!0,N3(a,e))}else e=k,e=Mu(a,a===oI?e:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(e&3)===0||Na(a,e)||(t=!0,N3(a,e));a=a.next}while(t);jn=!1}}function o5(){O3()}function O3(){Ae=Rn=!1;var I=0;vt!==0&&T5()&&(I=vt);for(var l=ll(),t=null,a=Te;a!==null;){var u=a.next,e=M3(a,l);e===0?(a.next=null,t===null?Te=u:t.next=u,u===null&&(Ta=t)):(t=a,(I!==0||(e&3)!==0)&&(Ae=!0)),a=u}MI!==0&&MI!==5||du(I),vt!==0&&(vt=0)}function M3(I,l){for(var t=I.suspendedLanes,a=I.pingedLanes,u=I.expirationTimes,e=I.pendingLanes&-62914561;0<e;){var n=31-al(e),c=1<<n,f=u[n];f===-1?((c&t)===0||(c&a)!==0)&&(u[n]=Y2(c,l)):f<=l&&(I.expiredLanes|=c),e&=~c}if(l=oI,t=k,t=Mu(I,I===l?t:0,I.cancelPendingCommit!==null||I.timeoutHandle!==-1),a=I.callbackNode,t===0||I===l&&(eI===2||eI===9)||I.cancelPendingCommit!==null)return a!==null&&a!==null&&Ke(a),I.callbackNode=null,I.callbackPriority=0;if((t&3)===0||Na(I,t)){if(l=t&-t,l===I.callbackPriority)return l;switch(a!==null&&Ke(a),We(t)){case 2:case 8:t=rc;break;case 32:t=Au;break;case 268435456:t=gc;break;default:t=Au}return a=D3.bind(null,I),t=Ve(t,a),I.callbackPriority=l,I.callbackNode=t,l}return a!==null&&a!==null&&Ke(a),I.callbackPriority=2,I.callbackNode=null,2}function D3(I,l){if(MI!==0&&MI!==5)return I.callbackNode=null,I.callbackPriority=0,null;var t=I.callbackNode;if(Ee()&&I.callbackNode!==t)return null;var a=k;return a=Mu(I,I===oI?a:0,I.cancelPendingCommit!==null||I.timeoutHandle!==-1),a===0?null:(s3(I,a,l),M3(I,ll()),I.callbackNode!=null&&I.callbackNode===t?D3.bind(null,I):null)}function N3(I,l){if(Ee())return null;s3(I,l,!0)}function m5(){p5(function(){(aI&6)!==0?Ve(hc,o5):O3()})}function qn(){if(vt===0){var I=fa;I===0&&(I=pu,pu<<=1,(pu&261888)===0&&(pu=256)),vt=I}return vt}function U3(I){return I==null||typeof I=="symbol"||typeof I=="boolean"?null:typeof I=="function"?I:xu(""+I)}function x3(I,l){var t=l.ownerDocument.createElement("input");return t.name=l.name,t.value=l.value,I.id&&t.setAttribute("form",I.id),l.parentNode.insertBefore(t,l),I=new FormData(I),t.parentNode.removeChild(t),I}function v5(I,l,t,a,u){if(l==="submit"&&t&&t.stateNode===u){var e=U3((u[wI]||null).action),n=a.submitter;n&&(l=(l=n[wI]||null)?U3(l.formAction):n.getAttribute("formAction"),l!==null&&(e=l,n=null));var c=new qu("action","action",null,a,u);I.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(vt!==0){var f=n?x3(u,n):new FormData(u);ln(t,{pending:!0,data:f,method:u.method,action:e},null,f)}}else typeof e=="function"&&(c.preventDefault(),f=n?x3(u,n):new FormData(u),ln(t,{pending:!0,data:f,method:u.method,action:e},e,f))},currentTarget:u}]})}}for(var Cn=0;Cn<g1.length;Cn++){var Bn=g1[Cn],y5=Bn.toLowerCase(),h5=Bn[0].toUpperCase()+Bn.slice(1);Tl(y5,"on"+h5)}Tl(ff,"onAnimationEnd"),Tl(sf,"onAnimationIteration"),Tl(df,"onAnimationStart"),Tl("dblclick","onDoubleClick"),Tl("focusin","onFocus"),Tl("focusout","onBlur"),Tl(x4,"onTransitionRun"),Tl(H4,"onTransitionStart"),Tl(R4,"onTransitionCancel"),Tl(of,"onTransitionEnd"),wt("onMouseEnter",["mouseout","mouseover"]),wt("onMouseLeave",["mouseout","mouseover"]),wt("onPointerEnter",["pointerout","pointerover"]),wt("onPointerLeave",["pointerout","pointerover"]),pt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),pt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),pt("onBeforeInput",["compositionend","keypress","textInput","paste"]),pt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),pt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),pt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ou="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),r5=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ou));function H3(I,l){l=(l&4)!==0;for(var t=0;t<I.length;t++){var a=I[t],u=a.event;a=a.listeners;I:{var e=void 0;if(l)for(var n=a.length-1;0<=n;n--){var c=a[n],f=c.instance,v=c.currentTarget;if(c=c.listener,f!==e&&u.isPropagationStopped())break I;e=c,u.currentTarget=v;try{e(u)}catch(r){Yu(r)}u.currentTarget=null,e=f}else for(n=0;n<a.length;n++){if(c=a[n],f=c.instance,v=c.currentTarget,c=c.listener,f!==e&&u.isPropagationStopped())break I;e=c,u.currentTarget=v;try{e(u)}catch(r){Yu(r)}u.currentTarget=null,e=f}}}}function W(I,l){var t=l[ke];t===void 0&&(t=l[ke]=new Set);var a=I+"__bubble";t.has(a)||(R3(l,I,2,!1),t.add(a))}function Yn(I,l,t){var a=0;l&&(a|=4),R3(t,I,a,l)}var pe="_reactListening"+Math.random().toString(36).slice(2);function Gn(I){if(!I[pe]){I[pe]=!0,_c.forEach(function(t){t!=="selectionchange"&&(r5.has(t)||Yn(t,!1,I),Yn(t,!0,I))});var l=I.nodeType===9?I:I.ownerDocument;l===null||l[pe]||(l[pe]=!0,Yn("selectionchange",!1,l))}}function R3(I,l,t,a){switch(i2(l)){case 2:var u=V5;break;case 8:u=K5;break;default:u=lc}t=u.bind(null,l,t,I),u=void 0,!e1||l!=="touchstart"&&l!=="touchmove"&&l!=="wheel"||(u=!0),a?u!==void 0?I.addEventListener(l,t,{capture:!0,passive:u}):I.addEventListener(l,t,!0):u!==void 0?I.addEventListener(l,t,{passive:u}):I.addEventListener(l,t,!1)}function Xn(I,l,t,a,u){var e=a;if((l&1)===0&&(l&2)===0&&a!==null)I:for(;;){if(a===null)return;var n=a.tag;if(n===3||n===4){var c=a.stateNode.containerInfo;if(c===u)break;if(n===4)for(n=a.return;n!==null;){var f=n.tag;if((f===3||f===4)&&n.stateNode.containerInfo===u)return;n=n.return}for(;c!==null;){if(n=Vt(c),n===null)return;if(f=n.tag,f===5||f===6||f===26||f===27){a=e=n;continue I}c=c.parentNode}}a=a.return}Bc(function(){var v=e,r=a1(t),z=[];I:{var y=mf.get(I);if(y!==void 0){var h=qu,M=I;switch(I){case"keypress":if(Ru(t)===0)break I;case"keydown":case"keyup":h=s4;break;case"focusin":M="focus",h=i1;break;case"focusout":M="blur",h=i1;break;case"beforeblur":case"afterblur":h=i1;break;case"click":if(t.button===2)break I;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Xc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=F2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=m4;break;case ff:case sf:case df:h=l4;break;case of:h=y4;break;case"scroll":case"scrollend":h=k2;break;case"wheel":h=r4;break;case"copy":case"cut":case"paste":h=a4;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Zc;break;case"toggle":case"beforetoggle":h=S4}var C=(l&4)!==0,sI=!C&&(I==="scroll"||I==="scrollend"),d=C?y!==null?y+"Capture":null:y;C=[];for(var i=v,m;i!==null;){var S=i;if(m=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||m===null||d===null||(S=Ra(i,d),S!=null&&C.push(mu(i,S,m))),sI)break;i=i.return}0<C.length&&(y=new h(y,M,null,t,r),z.push({event:y,listeners:C}))}}if((l&7)===0){I:{if(y=I==="mouseover"||I==="pointerover",h=I==="mouseout"||I==="pointerout",y&&t!==t1&&(M=t.relatedTarget||t.fromElement)&&(Vt(M)||M[Lt]))break I;if((h||y)&&(y=r.window===r?r:(y=r.ownerDocument)?y.defaultView||y.parentWindow:window,h?(M=t.relatedTarget||t.toElement,h=v,M=M?Vt(M):null,M!==null&&(sI=H(M),C=M.tag,M!==sI||C!==5&&C!==27&&C!==6)&&(M=null)):(h=null,M=v),h!==M)){if(C=Xc,S="onMouseLeave",d="onMouseEnter",i="mouse",(I==="pointerout"||I==="pointerover")&&(C=Zc,S="onPointerLeave",d="onPointerEnter",i="pointer"),sI=h==null?y:Ha(h),m=M==null?y:Ha(M),y=new C(S,i+"leave",h,t,r),y.target=sI,y.relatedTarget=m,S=null,Vt(r)===v&&(C=new C(d,i+"enter",M,t,r),C.target=m,C.relatedTarget=sI,S=C),sI=S,h&&M)l:{for(C=g5,d=h,i=M,m=0,S=d;S;S=C(S))m++;S=0;for(var q=i;q;q=C(q))S++;for(;0<m-S;)d=C(d),m--;for(;0<S-m;)i=C(i),S--;for(;m--;){if(d===i||i!==null&&d===i.alternate){C=d;break l}d=C(d),i=C(i)}C=null}else C=null;h!==null&&j3(z,y,h,C,!1),M!==null&&sI!==null&&j3(z,sI,M,C,!0)}}I:{if(y=v?Ha(v):window,h=y.nodeName&&y.nodeName.toLowerCase(),h==="select"||h==="input"&&y.type==="file")var II=$c;else if(Wc(y))if(Fc)II=D4;else{II=O4;var x=_4}else h=y.nodeName,!h||h.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?v&&l1(v.elementType)&&(II=$c):II=M4;if(II&&(II=II(I,v))){kc(z,II,t,r);break I}x&&x(I,y,v),I==="focusout"&&v&&y.type==="number"&&v.memoizedProps.value!=null&&I1(y,"number",y.value)}switch(x=v?Ha(v):window,I){case"focusin":(Wc(x)||x.contentEditable==="true")&&(Ia=x,y1=v,Qa=null);break;case"focusout":Qa=y1=Ia=null;break;case"mousedown":h1=!0;break;case"contextmenu":case"mouseup":case"dragend":h1=!1,nf(z,t,r);break;case"selectionchange":if(U4)break;case"keydown":case"keyup":nf(z,t,r)}var V;if(d1)I:{switch(I){case"compositionstart":var $="onCompositionStart";break I;case"compositionend":$="onCompositionEnd";break I;case"compositionupdate":$="onCompositionUpdate";break I}$=void 0}else Pt?Jc(I,t)&&($="onCompositionEnd"):I==="keydown"&&t.keyCode===229&&($="onCompositionStart");$&&(Lc&&t.locale!=="ko"&&(Pt||$!=="onCompositionStart"?$==="onCompositionEnd"&&Pt&&(V=Yc()):(Fl=r,n1="value"in Fl?Fl.value:Fl.textContent,Pt=!0)),x=_e(v,$),0<x.length&&($=new Qc($,I,null,t,r),z.push({event:$,listeners:x}),V?$.data=V:(V=wc(t),V!==null&&($.data=V)))),(V=z4?E4(I,t):T4(I,t))&&($=_e(v,"onBeforeInput"),0<$.length&&(x=new Qc("onBeforeInput","beforeinput",null,t,r),z.push({event:x,listeners:$}),x.data=V)),v5(z,I,v,t,r)}H3(z,l)})}function mu(I,l,t){return{instance:I,listener:l,currentTarget:t}}function _e(I,l){for(var t=l+"Capture",a=[];I!==null;){var u=I,e=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||e===null||(u=Ra(I,t),u!=null&&a.unshift(mu(I,u,e)),u=Ra(I,l),u!=null&&a.push(mu(I,u,e))),I.tag===3)return a;I=I.return}return[]}function g5(I){if(I===null)return null;do I=I.return;while(I&&I.tag!==5&&I.tag!==27);return I||null}function j3(I,l,t,a,u){for(var e=l._reactName,n=[];t!==null&&t!==a;){var c=t,f=c.alternate,v=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||v===null||(f=v,u?(v=Ra(t,e),v!=null&&n.unshift(mu(t,v,f))):u||(v=Ra(t,e),v!=null&&n.push(mu(t,v,f)))),t=t.return}n.length!==0&&I.push({event:l,listeners:n})}var S5=/\r\n?/g,b5=/\u0000|\uFFFD/g;function q3(I){return(typeof I=="string"?I:""+I).replace(S5,`
`).replace(b5,"")}function C3(I,l){return l=q3(l),q3(I)===l}function iI(I,l,t,a,u,e){switch(t){case"children":typeof a=="string"?l==="body"||l==="textarea"&&a===""||kt(I,a):(typeof a=="number"||typeof a=="bigint")&&l!=="body"&&kt(I,""+a);break;case"className":Nu(I,"class",a);break;case"tabIndex":Nu(I,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Nu(I,t,a);break;case"style":qc(I,a,e);break;case"data":if(l!=="object"){Nu(I,"data",a);break}case"src":case"href":if(a===""&&(l!=="a"||t!=="href")){I.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){I.removeAttribute(t);break}a=xu(""+a),I.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){I.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof e=="function"&&(t==="formAction"?(l!=="input"&&iI(I,l,"name",u.name,u,null),iI(I,l,"formEncType",u.formEncType,u,null),iI(I,l,"formMethod",u.formMethod,u,null),iI(I,l,"formTarget",u.formTarget,u,null)):(iI(I,l,"encType",u.encType,u,null),iI(I,l,"method",u.method,u,null),iI(I,l,"target",u.target,u,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){I.removeAttribute(t);break}a=xu(""+a),I.setAttribute(t,a);break;case"onClick":a!=null&&(I.onclick=Hl);break;case"onScroll":a!=null&&W("scroll",I);break;case"onScrollEnd":a!=null&&W("scrollend",I);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(t=a.__html,t!=null){if(u.children!=null)throw Error(o(60));I.innerHTML=t}}break;case"multiple":I.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":I.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){I.removeAttribute("xlink:href");break}t=xu(""+a),I.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?I.setAttribute(t,""+a):I.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?I.setAttribute(t,""):I.removeAttribute(t);break;case"capture":case"download":a===!0?I.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?I.setAttribute(t,a):I.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?I.setAttribute(t,a):I.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?I.removeAttribute(t):I.setAttribute(t,a);break;case"popover":W("beforetoggle",I),W("toggle",I),Du(I,"popover",a);break;case"xlinkActuate":xl(I,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":xl(I,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":xl(I,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":xl(I,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":xl(I,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":xl(I,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":xl(I,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":xl(I,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":xl(I,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Du(I,"is",a);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=w2.get(t)||t,Du(I,t,a))}}function Qn(I,l,t,a,u,e){switch(t){case"style":qc(I,a,e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(t=a.__html,t!=null){if(u.children!=null)throw Error(o(60));I.innerHTML=t}}break;case"children":typeof a=="string"?kt(I,a):(typeof a=="number"||typeof a=="bigint")&&kt(I,""+a);break;case"onScroll":a!=null&&W("scroll",I);break;case"onScrollEnd":a!=null&&W("scrollend",I);break;case"onClick":a!=null&&(I.onclick=Hl);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Oc.hasOwnProperty(t))I:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),l=t.slice(2,u?t.length-7:void 0),e=I[wI]||null,e=e!=null?e[t]:null,typeof e=="function"&&I.removeEventListener(l,e,u),typeof a=="function")){typeof e!="function"&&e!==null&&(t in I?I[t]=null:I.hasAttribute(t)&&I.removeAttribute(t)),I.addEventListener(l,a,u);break I}t in I?I[t]=a:a===!0?I.setAttribute(t,""):Du(I,t,a)}}}function CI(I,l,t){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":W("error",I),W("load",I);var a=!1,u=!1,e;for(e in t)if(t.hasOwnProperty(e)){var n=t[e];if(n!=null)switch(e){case"src":a=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,l));default:iI(I,l,e,n,t,null)}}u&&iI(I,l,"srcSet",t.srcSet,t,null),a&&iI(I,l,"src",t.src,t,null);return;case"input":W("invalid",I);var c=e=n=u=null,f=null,v=null;for(a in t)if(t.hasOwnProperty(a)){var r=t[a];if(r!=null)switch(a){case"name":u=r;break;case"type":n=r;break;case"checked":f=r;break;case"defaultChecked":v=r;break;case"value":e=r;break;case"defaultValue":c=r;break;case"children":case"dangerouslySetInnerHTML":if(r!=null)throw Error(o(137,l));break;default:iI(I,l,a,r,t,null)}}xc(I,e,c,f,v,n,u,!1);return;case"select":W("invalid",I),a=n=e=null;for(u in t)if(t.hasOwnProperty(u)&&(c=t[u],c!=null))switch(u){case"value":e=c;break;case"defaultValue":n=c;break;case"multiple":a=c;default:iI(I,l,u,c,t,null)}l=e,t=n,I.multiple=!!a,l!=null?Wt(I,!!a,l,!1):t!=null&&Wt(I,!!a,t,!0);return;case"textarea":W("invalid",I),e=u=a=null;for(n in t)if(t.hasOwnProperty(n)&&(c=t[n],c!=null))switch(n){case"value":a=c;break;case"defaultValue":u=c;break;case"children":e=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(o(91));break;default:iI(I,l,n,c,t,null)}Rc(I,a,u,e);return;case"option":for(f in t)if(t.hasOwnProperty(f)&&(a=t[f],a!=null))switch(f){case"selected":I.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:iI(I,l,f,a,t,null)}return;case"dialog":W("beforetoggle",I),W("toggle",I),W("cancel",I),W("close",I);break;case"iframe":case"object":W("load",I);break;case"video":case"audio":for(a=0;a<ou.length;a++)W(ou[a],I);break;case"image":W("error",I),W("load",I);break;case"details":W("toggle",I);break;case"embed":case"source":case"link":W("error",I),W("load",I);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in t)if(t.hasOwnProperty(v)&&(a=t[v],a!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,l));default:iI(I,l,v,a,t,null)}return;default:if(l1(l)){for(r in t)t.hasOwnProperty(r)&&(a=t[r],a!==void 0&&Qn(I,l,r,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&iI(I,l,c,a,t,null))}function z5(I,l,t,a){switch(l){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,e=null,n=null,c=null,f=null,v=null,r=null;for(h in t){var z=t[h];if(t.hasOwnProperty(h)&&z!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":f=z;default:a.hasOwnProperty(h)||iI(I,l,h,null,a,z)}}for(var y in a){var h=a[y];if(z=t[y],a.hasOwnProperty(y)&&(h!=null||z!=null))switch(y){case"type":e=h;break;case"name":u=h;break;case"checked":v=h;break;case"defaultChecked":r=h;break;case"value":n=h;break;case"defaultValue":c=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(o(137,l));break;default:h!==z&&iI(I,l,y,h,a,z)}}Pe(I,n,c,f,v,r,e,u);return;case"select":h=n=c=y=null;for(e in t)if(f=t[e],t.hasOwnProperty(e)&&f!=null)switch(e){case"value":break;case"multiple":h=f;default:a.hasOwnProperty(e)||iI(I,l,e,null,a,f)}for(u in a)if(e=a[u],f=t[u],a.hasOwnProperty(u)&&(e!=null||f!=null))switch(u){case"value":y=e;break;case"defaultValue":c=e;break;case"multiple":n=e;default:e!==f&&iI(I,l,u,e,a,f)}l=c,t=n,a=h,y!=null?Wt(I,!!t,y,!1):!!a!=!!t&&(l!=null?Wt(I,!!t,l,!0):Wt(I,!!t,t?[]:"",!1));return;case"textarea":h=y=null;for(c in t)if(u=t[c],t.hasOwnProperty(c)&&u!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:iI(I,l,c,null,a,u)}for(n in a)if(u=a[n],e=t[n],a.hasOwnProperty(n)&&(u!=null||e!=null))switch(n){case"value":y=u;break;case"defaultValue":h=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(o(91));break;default:u!==e&&iI(I,l,n,u,a,e)}Hc(I,y,h);return;case"option":for(var M in t)if(y=t[M],t.hasOwnProperty(M)&&y!=null&&!a.hasOwnProperty(M))switch(M){case"selected":I.selected=!1;break;default:iI(I,l,M,null,a,y)}for(f in a)if(y=a[f],h=t[f],a.hasOwnProperty(f)&&y!==h&&(y!=null||h!=null))switch(f){case"selected":I.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:iI(I,l,f,y,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var C in t)y=t[C],t.hasOwnProperty(C)&&y!=null&&!a.hasOwnProperty(C)&&iI(I,l,C,null,a,y);for(v in a)if(y=a[v],h=t[v],a.hasOwnProperty(v)&&y!==h&&(y!=null||h!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(o(137,l));break;default:iI(I,l,v,y,a,h)}return;default:if(l1(l)){for(var sI in t)y=t[sI],t.hasOwnProperty(sI)&&y!==void 0&&!a.hasOwnProperty(sI)&&Qn(I,l,sI,void 0,a,y);for(r in a)y=a[r],h=t[r],!a.hasOwnProperty(r)||y===h||y===void 0&&h===void 0||Qn(I,l,r,y,a,h);return}}for(var d in t)y=t[d],t.hasOwnProperty(d)&&y!=null&&!a.hasOwnProperty(d)&&iI(I,l,d,null,a,y);for(z in a)y=a[z],h=t[z],!a.hasOwnProperty(z)||y===h||y==null&&h==null||iI(I,l,z,y,a,h)}function B3(I){switch(I){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function E5(){if(typeof performance.getEntriesByType=="function"){for(var I=0,l=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var u=t[a],e=u.transferSize,n=u.initiatorType,c=u.duration;if(e&&c&&B3(n)){for(n=0,c=u.responseEnd,a+=1;a<t.length;a++){var f=t[a],v=f.startTime;if(v>c)break;var r=f.transferSize,z=f.initiatorType;r&&B3(z)&&(f=f.responseEnd,n+=r*(f<c?1:(c-v)/(f-v)))}if(--a,l+=8*(e+n)/(u.duration/1e3),I++,10<I)break}}if(0<I)return l/I/1e6}return navigator.connection&&(I=navigator.connection.downlink,typeof I=="number")?I:5}var Zn=null,Ln=null;function Oe(I){return I.nodeType===9?I:I.ownerDocument}function Y3(I){switch(I){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function G3(I,l){if(I===0)switch(l){case"svg":return 1;case"math":return 2;default:return 0}return I===1&&l==="foreignObject"?0:I}function Vn(I,l){return I==="textarea"||I==="noscript"||typeof l.children=="string"||typeof l.children=="number"||typeof l.children=="bigint"||typeof l.dangerouslySetInnerHTML=="object"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var Kn=null;function T5(){var I=window.event;return I&&I.type==="popstate"?I===Kn?!1:(Kn=I,!0):(Kn=null,!1)}var X3=typeof setTimeout=="function"?setTimeout:void 0,A5=typeof clearTimeout=="function"?clearTimeout:void 0,Q3=typeof Promise=="function"?Promise:void 0,p5=typeof queueMicrotask=="function"?queueMicrotask:typeof Q3<"u"?function(I){return Q3.resolve(null).then(I).catch(_5)}:X3;function _5(I){setTimeout(function(){throw I})}function yt(I){return I==="head"}function Z3(I,l){var t=l,a=0;do{var u=t.nextSibling;if(I.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(a===0){I.removeChild(u),Oa(l);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")vu(I.ownerDocument.documentElement);else if(t==="head"){t=I.ownerDocument.head,vu(t);for(var e=t.firstChild;e;){var n=e.nextSibling,c=e.nodeName;e[xa]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&e.rel.toLowerCase()==="stylesheet"||t.removeChild(e),e=n}}else t==="body"&&vu(I.ownerDocument.body);t=u}while(t);Oa(l)}function L3(I,l){var t=I;I=0;do{var a=t.nextSibling;if(t.nodeType===1?l?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(l?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(I===0)break;I--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||I++;t=a}while(t)}function Jn(I){var l=I.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var t=l;switch(l=l.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Jn(t),$e(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}I.removeChild(t)}}function O5(I,l,t,a){for(;I.nodeType===1;){var u=t;if(I.nodeName.toLowerCase()!==l.toLowerCase()){if(!a&&(I.nodeName!=="INPUT"||I.type!=="hidden"))break}else if(a){if(!I[xa])switch(l){case"meta":if(!I.hasAttribute("itemprop"))break;return I;case"link":if(e=I.getAttribute("rel"),e==="stylesheet"&&I.hasAttribute("data-precedence"))break;if(e!==u.rel||I.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||I.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||I.getAttribute("title")!==(u.title==null?null:u.title))break;return I;case"style":if(I.hasAttribute("data-precedence"))break;return I;case"script":if(e=I.getAttribute("src"),(e!==(u.src==null?null:u.src)||I.getAttribute("type")!==(u.type==null?null:u.type)||I.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&e&&I.hasAttribute("async")&&!I.hasAttribute("itemprop"))break;return I;default:return I}}else if(l==="input"&&I.type==="hidden"){var e=u.name==null?null:""+u.name;if(u.type==="hidden"&&I.getAttribute("name")===e)return I}else return I;if(I=Sl(I.nextSibling),I===null)break}return null}function M5(I,l,t){if(l==="")return null;for(;I.nodeType!==3;)if((I.nodeType!==1||I.nodeName!=="INPUT"||I.type!=="hidden")&&!t||(I=Sl(I.nextSibling),I===null))return null;return I}function V3(I,l){for(;I.nodeType!==8;)if((I.nodeType!==1||I.nodeName!=="INPUT"||I.type!=="hidden")&&!l||(I=Sl(I.nextSibling),I===null))return null;return I}function wn(I){return I.data==="$?"||I.data==="$~"}function Wn(I){return I.data==="$!"||I.data==="$?"&&I.ownerDocument.readyState!=="loading"}function D5(I,l){var t=I.ownerDocument;if(I.data==="$~")I._reactRetry=l;else if(I.data!=="$?"||t.readyState!=="loading")l();else{var a=function(){l(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),I._reactRetry=a}}function Sl(I){for(;I!=null;I=I.nextSibling){var l=I.nodeType;if(l===1||l===3)break;if(l===8){if(l=I.data,l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"||l==="F!"||l==="F")break;if(l==="/$"||l==="/&")return null}}return I}var kn=null;function K3(I){I=I.nextSibling;for(var l=0;I;){if(I.nodeType===8){var t=I.data;if(t==="/$"||t==="/&"){if(l===0)return Sl(I.nextSibling);l--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||l++}I=I.nextSibling}return null}function J3(I){I=I.previousSibling;for(var l=0;I;){if(I.nodeType===8){var t=I.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(l===0)return I;l--}else t!=="/$"&&t!=="/&"||l++}I=I.previousSibling}return null}function w3(I,l,t){switch(l=Oe(t),I){case"html":if(I=l.documentElement,!I)throw Error(o(452));return I;case"head":if(I=l.head,!I)throw Error(o(453));return I;case"body":if(I=l.body,!I)throw Error(o(454));return I;default:throw Error(o(451))}}function vu(I){for(var l=I.attributes;l.length;)I.removeAttributeNode(l[0]);$e(I)}var bl=new Map,W3=new Set;function Me(I){return typeof I.getRootNode=="function"?I.getRootNode():I.nodeType===9?I:I.ownerDocument}var Wl=A.d;A.d={f:N5,r:U5,D:x5,C:H5,L:R5,m:j5,X:C5,S:q5,M:B5};function N5(){var I=Wl.f(),l=Se();return I||l}function U5(I){var l=Kt(I);l!==null&&l.tag===5&&l.type==="form"?oi(l):Wl.r(I)}var Aa=typeof document>"u"?null:document;function k3(I,l,t){var a=Aa;if(a&&typeof l=="string"&&l){var u=ol(l);u='link[rel="'+I+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),W3.has(u)||(W3.add(u),I={rel:I,crossOrigin:t,href:l},a.querySelector(u)===null&&(l=a.createElement("link"),CI(l,"link",I),NI(l),a.head.appendChild(l)))}}function x5(I){Wl.D(I),k3("dns-prefetch",I,null)}function H5(I,l){Wl.C(I,l),k3("preconnect",I,l)}function R5(I,l,t){Wl.L(I,l,t);var a=Aa;if(a&&I&&l){var u='link[rel="preload"][as="'+ol(l)+'"]';l==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+ol(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+ol(t.imageSizes)+'"]')):u+='[href="'+ol(I)+'"]';var e=u;switch(l){case"style":e=pa(I);break;case"script":e=_a(I)}bl.has(e)||(I=D({rel:"preload",href:l==="image"&&t&&t.imageSrcSet?void 0:I,as:l},t),bl.set(e,I),a.querySelector(u)!==null||l==="style"&&a.querySelector(yu(e))||l==="script"&&a.querySelector(hu(e))||(l=a.createElement("link"),CI(l,"link",I),NI(l),a.head.appendChild(l)))}}function j5(I,l){Wl.m(I,l);var t=Aa;if(t&&I){var a=l&&typeof l.as=="string"?l.as:"script",u='link[rel="modulepreload"][as="'+ol(a)+'"][href="'+ol(I)+'"]',e=u;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":e=_a(I)}if(!bl.has(e)&&(I=D({rel:"modulepreload",href:I},l),bl.set(e,I),t.querySelector(u)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(hu(e)))return}a=t.createElement("link"),CI(a,"link",I),NI(a),t.head.appendChild(a)}}}function q5(I,l,t){Wl.S(I,l,t);var a=Aa;if(a&&I){var u=Jt(a).hoistableStyles,e=pa(I);l=l||"default";var n=u.get(e);if(!n){var c={loading:0,preload:null};if(n=a.querySelector(yu(e)))c.loading=5;else{I=D({rel:"stylesheet",href:I,"data-precedence":l},t),(t=bl.get(e))&&$n(I,t);var f=n=a.createElement("link");NI(f),CI(f,"link",I),f._p=new Promise(function(v,r){f.onload=v,f.onerror=r}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,De(n,l,a)}n={type:"stylesheet",instance:n,count:1,state:c},u.set(e,n)}}}function C5(I,l){Wl.X(I,l);var t=Aa;if(t&&I){var a=Jt(t).hoistableScripts,u=_a(I),e=a.get(u);e||(e=t.querySelector(hu(u)),e||(I=D({src:I,async:!0},l),(l=bl.get(u))&&Fn(I,l),e=t.createElement("script"),NI(e),CI(e,"link",I),t.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(u,e))}}function B5(I,l){Wl.M(I,l);var t=Aa;if(t&&I){var a=Jt(t).hoistableScripts,u=_a(I),e=a.get(u);e||(e=t.querySelector(hu(u)),e||(I=D({src:I,async:!0,type:"module"},l),(l=bl.get(u))&&Fn(I,l),e=t.createElement("script"),NI(e),CI(e,"link",I),t.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(u,e))}}function $3(I,l,t,a){var u=(u=J.current)?Me(u):null;if(!u)throw Error(o(446));switch(I){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(l=pa(t.href),t=Jt(u).hoistableStyles,a=t.get(l),a||(a={type:"style",instance:null,count:0,state:null},t.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){I=pa(t.href);var e=Jt(u).hoistableStyles,n=e.get(I);if(n||(u=u.ownerDocument||u,n={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},e.set(I,n),(e=u.querySelector(yu(I)))&&!e._p&&(n.instance=e,n.state.loading=5),bl.has(I)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},bl.set(I,t),e||Y5(u,I,t,n.state))),l&&a===null)throw Error(o(528,""));return n}if(l&&a!==null)throw Error(o(529,""));return null;case"script":return l=t.async,t=t.src,typeof t=="string"&&l&&typeof l!="function"&&typeof l!="symbol"?(l=_a(t),t=Jt(u).hoistableScripts,a=t.get(l),a||(a={type:"script",instance:null,count:0,state:null},t.set(l,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,I))}}function pa(I){return'href="'+ol(I)+'"'}function yu(I){return'link[rel="stylesheet"]['+I+"]"}function F3(I){return D({},I,{"data-precedence":I.precedence,precedence:null})}function Y5(I,l,t,a){I.querySelector('link[rel="preload"][as="style"]['+l+"]")?a.loading=1:(l=I.createElement("link"),a.preload=l,l.addEventListener("load",function(){return a.loading|=1}),l.addEventListener("error",function(){return a.loading|=2}),CI(l,"link",t),NI(l),I.head.appendChild(l))}function _a(I){return'[src="'+ol(I)+'"]'}function hu(I){return"script[async]"+I}function P3(I,l,t){if(l.count++,l.instance===null)switch(l.type){case"style":var a=I.querySelector('style[data-href~="'+ol(t.href)+'"]');if(a)return l.instance=a,NI(a),a;var u=D({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(I.ownerDocument||I).createElement("style"),NI(a),CI(a,"style",u),De(a,t.precedence,I),l.instance=a;case"stylesheet":u=pa(t.href);var e=I.querySelector(yu(u));if(e)return l.state.loading|=4,l.instance=e,NI(e),e;a=F3(t),(u=bl.get(u))&&$n(a,u),e=(I.ownerDocument||I).createElement("link"),NI(e);var n=e;return n._p=new Promise(function(c,f){n.onload=c,n.onerror=f}),CI(e,"link",a),l.state.loading|=4,De(e,t.precedence,I),l.instance=e;case"script":return e=_a(t.src),(u=I.querySelector(hu(e)))?(l.instance=u,NI(u),u):(a=t,(u=bl.get(e))&&(a=D({},t),Fn(a,u)),I=I.ownerDocument||I,u=I.createElement("script"),NI(u),CI(u,"link",a),I.head.appendChild(u),l.instance=u);case"void":return null;default:throw Error(o(443,l.type))}else l.type==="stylesheet"&&(l.state.loading&4)===0&&(a=l.instance,l.state.loading|=4,De(a,t.precedence,I));return l.instance}function De(I,l,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=a.length?a[a.length-1]:null,e=u,n=0;n<a.length;n++){var c=a[n];if(c.dataset.precedence===l)e=c;else if(e!==u)break}e?e.parentNode.insertBefore(I,e.nextSibling):(l=t.nodeType===9?t.head:t,l.insertBefore(I,l.firstChild))}function $n(I,l){I.crossOrigin==null&&(I.crossOrigin=l.crossOrigin),I.referrerPolicy==null&&(I.referrerPolicy=l.referrerPolicy),I.title==null&&(I.title=l.title)}function Fn(I,l){I.crossOrigin==null&&(I.crossOrigin=l.crossOrigin),I.referrerPolicy==null&&(I.referrerPolicy=l.referrerPolicy),I.integrity==null&&(I.integrity=l.integrity)}var Ne=null;function I2(I,l,t){if(Ne===null){var a=new Map,u=Ne=new Map;u.set(t,a)}else u=Ne,a=u.get(t),a||(a=new Map,u.set(t,a));if(a.has(I))return a;for(a.set(I,null),t=t.getElementsByTagName(I),u=0;u<t.length;u++){var e=t[u];if(!(e[xa]||e[HI]||I==="link"&&e.getAttribute("rel")==="stylesheet")&&e.namespaceURI!=="http://www.w3.org/2000/svg"){var n=e.getAttribute(l)||"";n=I+n;var c=a.get(n);c?c.push(e):a.set(n,[e])}}return a}function l2(I,l,t){I=I.ownerDocument||I,I.head.insertBefore(t,l==="title"?I.querySelector("head > title"):null)}function G5(I,l,t){if(t===1||l.itemProp!=null)return!1;switch(I){case"meta":case"title":return!0;case"style":if(typeof l.precedence!="string"||typeof l.href!="string"||l.href==="")break;return!0;case"link":if(typeof l.rel!="string"||typeof l.href!="string"||l.href===""||l.onLoad||l.onError)break;switch(l.rel){case"stylesheet":return I=l.disabled,typeof l.precedence=="string"&&I==null;default:return!0}case"script":if(l.async&&typeof l.async!="function"&&typeof l.async!="symbol"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src=="string")return!0}return!1}function t2(I){return!(I.type==="stylesheet"&&(I.state.loading&3)===0)}function X5(I,l,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=pa(a.href),e=l.querySelector(yu(u));if(e){l=e._p,l!==null&&typeof l=="object"&&typeof l.then=="function"&&(I.count++,I=Ue.bind(I),l.then(I,I)),t.state.loading|=4,t.instance=e,NI(e);return}e=l.ownerDocument||l,a=F3(a),(u=bl.get(u))&&$n(a,u),e=e.createElement("link"),NI(e);var n=e;n._p=new Promise(function(c,f){n.onload=c,n.onerror=f}),CI(e,"link",a),t.instance=e}I.stylesheets===null&&(I.stylesheets=new Map),I.stylesheets.set(t,l),(l=t.state.preload)&&(t.state.loading&3)===0&&(I.count++,t=Ue.bind(I),l.addEventListener("load",t),l.addEventListener("error",t))}}var Pn=0;function Q5(I,l){return I.stylesheets&&I.count===0&&He(I,I.stylesheets),0<I.count||0<I.imgCount?function(t){var a=setTimeout(function(){if(I.stylesheets&&He(I,I.stylesheets),I.unsuspend){var e=I.unsuspend;I.unsuspend=null,e()}},6e4+l);0<I.imgBytes&&Pn===0&&(Pn=62500*E5());var u=setTimeout(function(){if(I.waitingForImages=!1,I.count===0&&(I.stylesheets&&He(I,I.stylesheets),I.unsuspend)){var e=I.unsuspend;I.unsuspend=null,e()}},(I.imgBytes>Pn?50:800)+l);return I.unsuspend=t,function(){I.unsuspend=null,clearTimeout(a),clearTimeout(u)}}:null}function Ue(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)He(this,this.stylesheets);else if(this.unsuspend){var I=this.unsuspend;this.unsuspend=null,I()}}}var xe=null;function He(I,l){I.stylesheets=null,I.unsuspend!==null&&(I.count++,xe=new Map,l.forEach(Z5,I),xe=null,Ue.call(I))}function Z5(I,l){if(!(l.state.loading&4)){var t=xe.get(I);if(t)var a=t.get(null);else{t=new Map,xe.set(I,t);for(var u=I.querySelectorAll("link[data-precedence],style[data-precedence]"),e=0;e<u.length;e++){var n=u[e];(n.nodeName==="LINK"||n.getAttribute("media")!=="not all")&&(t.set(n.dataset.precedence,n),a=n)}a&&t.set(null,a)}u=l.instance,n=u.getAttribute("data-precedence"),e=t.get(n)||a,e===a&&t.set(null,u),t.set(n,u),this.count++,a=Ue.bind(this),u.addEventListener("load",a),u.addEventListener("error",a),e?e.parentNode.insertBefore(u,e.nextSibling):(I=I.nodeType===9?I.head:I,I.insertBefore(u,I.firstChild)),l.state.loading|=4}}var ru={$$typeof:P,Provider:null,Consumer:null,_currentValue:B,_currentValue2:B,_threadCount:0};function L5(I,l,t,a,u,e,n,c,f){this.tag=1,this.containerInfo=I,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Je(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Je(0),this.hiddenUpdates=Je(null),this.identifierPrefix=a,this.onUncaughtError=u,this.onCaughtError=e,this.onRecoverableError=n,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function a2(I,l,t,a,u,e,n,c,f,v,r,z){return I=new L5(I,l,t,n,f,v,r,z,c),l=1,e===!0&&(l|=24),e=el(3,null,null,l),I.current=e,e.stateNode=I,l=U1(),l.refCount++,I.pooledCache=l,l.refCount++,e.memoizedState={element:a,isDehydrated:t,cache:l},j1(e),I}function u2(I){return I?(I=aa,I):aa}function e2(I,l,t,a,u,e){u=u2(u),a.context===null?a.context=u:a.pendingContext=u,a=ut(l),a.payload={element:t},e=e===void 0?null:e,e!==null&&(a.callback=e),t=et(I,a,l),t!==null&&(Il(t,I,l),Wa(t,I,l))}function n2(I,l){if(I=I.memoizedState,I!==null&&I.dehydrated!==null){var t=I.retryLane;I.retryLane=t!==0&&t<l?t:l}}function Ic(I,l){n2(I,l),(I=I.alternate)&&n2(I,l)}function c2(I){if(I.tag===13||I.tag===31){var l=Dt(I,67108864);l!==null&&Il(l,I,67108864),Ic(I,67108864)}}function f2(I){if(I.tag===13||I.tag===31){var l=sl();l=we(l);var t=Dt(I,l);t!==null&&Il(t,I,l),Ic(I,l)}}var Re=!0;function V5(I,l,t,a){var u=g.T;g.T=null;var e=A.p;try{A.p=2,lc(I,l,t,a)}finally{A.p=e,g.T=u}}function K5(I,l,t,a){var u=g.T;g.T=null;var e=A.p;try{A.p=8,lc(I,l,t,a)}finally{A.p=e,g.T=u}}function lc(I,l,t,a){if(Re){var u=tc(a);if(u===null)Xn(I,l,a,je,t),s2(I,a);else if(w5(u,I,l,t,a))a.stopPropagation();else if(s2(I,a),l&4&&-1<J5.indexOf(I)){for(;u!==null;){var e=Kt(u);if(e!==null)switch(e.tag){case 3:if(e=e.stateNode,e.current.memoizedState.isDehydrated){var n=At(e.pendingLanes);if(n!==0){var c=e;for(c.pendingLanes|=2,c.entangledLanes|=2;n;){var f=1<<31-al(n);c.entanglements[1]|=f,n&=~f}Nl(e),(aI&6)===0&&(re=ll()+500,du(0))}}break;case 31:case 13:c=Dt(e,2),c!==null&&Il(c,e,2),Se(),Ic(e,2)}if(e=tc(a),e===null&&Xn(I,l,a,je,t),e===u)break;u=e}u!==null&&a.stopPropagation()}else Xn(I,l,a,null,t)}}function tc(I){return I=a1(I),ac(I)}var je=null;function ac(I){if(je=null,I=Vt(I),I!==null){var l=H(I);if(l===null)I=null;else{var t=l.tag;if(t===13){if(I=j(l),I!==null)return I;I=null}else if(t===31){if(I=tI(l),I!==null)return I;I=null}else if(t===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;I=null}else l!==I&&(I=null)}}return je=I,null}function i2(I){switch(I){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(x2()){case hc:return 2;case rc:return 8;case Au:case H2:return 32;case gc:return 268435456;default:return 32}default:return 32}}var uc=!1,ht=null,rt=null,gt=null,gu=new Map,Su=new Map,St=[],J5="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function s2(I,l){switch(I){case"focusin":case"focusout":ht=null;break;case"dragenter":case"dragleave":rt=null;break;case"mouseover":case"mouseout":gt=null;break;case"pointerover":case"pointerout":gu.delete(l.pointerId);break;case"gotpointercapture":case"lostpointercapture":Su.delete(l.pointerId)}}function bu(I,l,t,a,u,e){return I===null||I.nativeEvent!==e?(I={blockedOn:l,domEventName:t,eventSystemFlags:a,nativeEvent:e,targetContainers:[u]},l!==null&&(l=Kt(l),l!==null&&c2(l)),I):(I.eventSystemFlags|=a,l=I.targetContainers,u!==null&&l.indexOf(u)===-1&&l.push(u),I)}function w5(I,l,t,a,u){switch(l){case"focusin":return ht=bu(ht,I,l,t,a,u),!0;case"dragenter":return rt=bu(rt,I,l,t,a,u),!0;case"mouseover":return gt=bu(gt,I,l,t,a,u),!0;case"pointerover":var e=u.pointerId;return gu.set(e,bu(gu.get(e)||null,I,l,t,a,u)),!0;case"gotpointercapture":return e=u.pointerId,Su.set(e,bu(Su.get(e)||null,I,l,t,a,u)),!0}return!1}function d2(I){var l=Vt(I.target);if(l!==null){var t=H(l);if(t!==null){if(l=t.tag,l===13){if(l=j(t),l!==null){I.blockedOn=l,Ac(I.priority,function(){f2(t)});return}}else if(l===31){if(l=tI(t),l!==null){I.blockedOn=l,Ac(I.priority,function(){f2(t)});return}}else if(l===3&&t.stateNode.current.memoizedState.isDehydrated){I.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}I.blockedOn=null}function qe(I){if(I.blockedOn!==null)return!1;for(var l=I.targetContainers;0<l.length;){var t=tc(I.nativeEvent);if(t===null){t=I.nativeEvent;var a=new t.constructor(t.type,t);t1=a,t.target.dispatchEvent(a),t1=null}else return l=Kt(t),l!==null&&c2(l),I.blockedOn=t,!1;l.shift()}return!0}function o2(I,l,t){qe(I)&&t.delete(l)}function W5(){uc=!1,ht!==null&&qe(ht)&&(ht=null),rt!==null&&qe(rt)&&(rt=null),gt!==null&&qe(gt)&&(gt=null),gu.forEach(o2),Su.forEach(o2)}function Ce(I,l){I.blockedOn===l&&(I.blockedOn=null,uc||(uc=!0,T.unstable_scheduleCallback(T.unstable_NormalPriority,W5)))}var Be=null;function m2(I){Be!==I&&(Be=I,T.unstable_scheduleCallback(T.unstable_NormalPriority,function(){Be===I&&(Be=null);for(var l=0;l<I.length;l+=3){var t=I[l],a=I[l+1],u=I[l+2];if(typeof a!="function"){if(ac(a||t)===null)continue;break}var e=Kt(t);e!==null&&(I.splice(l,3),l-=3,ln(e,{pending:!0,data:u,method:t.method,action:a},a,u))}}))}function Oa(I){function l(f){return Ce(f,I)}ht!==null&&Ce(ht,I),rt!==null&&Ce(rt,I),gt!==null&&Ce(gt,I),gu.forEach(l),Su.forEach(l);for(var t=0;t<St.length;t++){var a=St[t];a.blockedOn===I&&(a.blockedOn=null)}for(;0<St.length&&(t=St[0],t.blockedOn===null);)d2(t),t.blockedOn===null&&St.shift();if(t=(I.ownerDocument||I).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var u=t[a],e=t[a+1],n=u[wI]||null;if(typeof e=="function")n||m2(t);else if(n){var c=null;if(e&&e.hasAttribute("formAction")){if(u=e,n=e[wI]||null)c=n.formAction;else if(ac(u)!==null)continue}else c=n.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),m2(t)}}}function v2(){function I(e){e.canIntercept&&e.info==="react-transition"&&e.intercept({handler:function(){return new Promise(function(n){return u=n})},focusReset:"manual",scroll:"manual"})}function l(){u!==null&&(u(),u=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,u=null;return navigation.addEventListener("navigate",I),navigation.addEventListener("navigatesuccess",l),navigation.addEventListener("navigateerror",l),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",I),navigation.removeEventListener("navigatesuccess",l),navigation.removeEventListener("navigateerror",l),u!==null&&(u(),u=null)}}}function ec(I){this._internalRoot=I}Ye.prototype.render=ec.prototype.render=function(I){var l=this._internalRoot;if(l===null)throw Error(o(409));var t=l.current,a=sl();e2(t,a,I,l,null,null)},Ye.prototype.unmount=ec.prototype.unmount=function(){var I=this._internalRoot;if(I!==null){this._internalRoot=null;var l=I.containerInfo;e2(I.current,2,null,I,null,null),Se(),l[Lt]=null}};function Ye(I){this._internalRoot=I}Ye.prototype.unstable_scheduleHydration=function(I){if(I){var l=Tc();I={blockedOn:null,target:I,priority:l};for(var t=0;t<St.length&&l!==0&&l<St[t].priority;t++);St.splice(t,0,I),t===0&&d2(I)}};var y2=X.version;if(y2!=="19.2.4")throw Error(o(527,y2,"19.2.4"));A.findDOMNode=function(I){var l=I._reactInternals;if(l===void 0)throw typeof I.render=="function"?Error(o(188)):(I=Object.keys(I).join(","),Error(o(268,I)));return I=b(l),I=I!==null?Y(I):null,I=I===null?null:I.stateNode,I};var k5={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:g,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ge=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ge.isDisabled&&Ge.supportsFiber)try{Da=Ge.inject(k5),tl=Ge}catch{}}return Eu.createRoot=function(I,l){if(!N(I))throw Error(o(299));var t=!1,a="",u=Ei,e=Ti,n=Ai;return l!=null&&(l.unstable_strictMode===!0&&(t=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onUncaughtError!==void 0&&(u=l.onUncaughtError),l.onCaughtError!==void 0&&(e=l.onCaughtError),l.onRecoverableError!==void 0&&(n=l.onRecoverableError)),l=a2(I,1,!1,null,null,t,a,null,u,e,n,v2),I[Lt]=l.current,Gn(I),new ec(l)},Eu.hydrateRoot=function(I,l,t){if(!N(I))throw Error(o(299));var a=!1,u="",e=Ei,n=Ti,c=Ai,f=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(e=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(f=t.formState)),l=a2(I,1,!0,l,t??null,a,u,f,e,n,c,v2),l.context=u2(null),t=l.current,a=sl(),a=we(a),u=ut(a),u.callback=null,et(t,u,a),t=a,l.current.lanes=t,Ua(l,t),Nl(l),I[Lt]=l.current,Gn(I),new Ye(l)},Eu.version="19.2.4",Eu}var p2;function c6(){if(p2)return fc.exports;p2=1;function T(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T)}catch(X){console.error(X)}}return T(),fc.exports=n6(),fc.exports}var f6=c6();const i6=O2(f6);var Qt=(T=>(T.IDLE="IDLE",T.LOADING="LOADING",T.READY="READY",T.ERROR="ERROR",T))(Qt||{});const s6="OutageDB",zt="records",d6=1,o6=()=>new Promise((T,X)=>{const R=indexedDB.open(s6,d6);R.onupgradeneeded=o=>{const N=o.target.result;if(!N.objectStoreNames.contains(zt)){const H=N.createObjectStore(zt,{keyPath:"id",autoIncrement:!0});H.createIndex("city","city",{unique:!1}),H.createIndex("branch","branch",{unique:!1}),H.createIndex("street","street",{unique:!1}),H.createIndex("city_street",["city","street"],{unique:!1})}},R.onsuccess=()=>T(R.result),R.onerror=()=>X(R.error)}),m6=async(T,X)=>new Promise((R,o)=>{const N=T.transaction(zt,"readwrite"),H=N.objectStore(zt);X.forEach(j=>{H.add(j)}),N.oncomplete=()=>R(),N.onerror=()=>o(N.error)}),v6=async(T,X,R,o)=>new Promise((N,H)=>{const b=T.transaction(zt,"readonly").objectStore(zt).index("city").getAll(IDBKeyRange.only(X));b.onsuccess=()=>{let Y=b.result;Y=Y.filter(D=>D.street.toLowerCase().trim()===R.toLowerCase().trim()),N(Y)},b.onerror=()=>H(b.error)}),oc=async(T,X,R)=>new Promise((o,N)=>{const tI=T.transaction(zt,"readonly").objectStore(zt).getAll();tI.onsuccess=()=>{let O=tI.result;R&&Object.entries(R).forEach(([Y,D])=>{D&&(O=O.filter(K=>K[Y]===D))});const b=Array.from(new Set(O.map(Y=>String(Y[X]).trim()))).sort();o(b)},tI.onerror=()=>N(tI.error)}),y6=T=>{const X=T.split(/\r?\n/).filter(o=>o.trim().length>0),R=[];for(const o of X){const N=/(".*?"|[^,]+)(?=\s*,|\s*$)/g,H=o.match(N);if(H&&H.length>=6){const j=tI=>tI.replace(/^"|"$/g,"").trim();R.push({queue:j(H[0]),subqueue:j(H[1]),branch:j(H[2]),city:j(H[3]),street:j(H[4]),house_numbers:j(H[5]||"")})}}return R},h6=(T,X)=>{if(!X||X.trim()==="")return!0;const R=T.toLowerCase().trim(),o=X.split(",").map(N=>N.trim().toLowerCase());for(const N of o){if(N.includes("-")){const[tI,O]=N.split("-"),b=parseFloat(tI),Y=parseFloat(O),D=parseFloat(R);if(!isNaN(b)&&!isNaN(Y)&&!isNaN(D)&&D>=b&&D<=Y)return!0}if(N===R)return!0;const H=N.replace(/[^a-z0-9]/g,""),j=R.replace(/[^a-z0-9]/g,"");if(H===j&&j.length>0)return!0}return!1},_2=({label:T,value:X,onChange:R,options:o,placeholder:N,required:H=!1,disabled:j=!1})=>{const[tI,O]=GI.useState(!1),[b,Y]=GI.useState([]),D=GI.useRef(null);return GI.useEffect(()=>{if(X.trim()){const K=o.filter(bI=>bI.toLowerCase().includes(X.toLowerCase()));Y(K.slice(0,20))}else Y(o.slice(0,20))},[X,o]),GI.useEffect(()=>{const K=bI=>{D.current&&!D.current.contains(bI.target)&&O(!1)};return document.addEventListener("mousedown",K),()=>document.removeEventListener("mousedown",K)},[]),_.jsxs("div",{className:"relative",ref:D,children:[_.jsxs("label",{className:"block text-[11px] font-black text-indigo-900/30 mb-2 uppercase tracking-widest ml-1",children:[T," ",H&&_.jsx("span",{className:"text-pink-500 ml-0.5",children:"•"})]}),_.jsxs("div",{className:"relative",children:[_.jsx("input",{type:"text",value:X,onChange:K=>{R(K.target.value),O(!0)},onFocus:()=>O(!0),onClick:()=>O(!0),disabled:j,placeholder:N,className:"input-modern placeholder:text-slate-300 placeholder:font-medium disabled:bg-slate-50 disabled:border-slate-100 disabled:text-slate-400"}),X&&!j&&_.jsx("button",{type:"button",onClick:()=>{R(""),O(!0)},className:"absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-pink-500 transition-colors p-1",children:_.jsx("svg",{className:"w-5 h-5",fill:"currentColor",viewBox:"0 0 20 20",children:_.jsx("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",clipRule:"evenodd"})})})]}),tI&&b.length>0&&_.jsx("div",{className:"absolute z-50 w-full mt-3 bg-white/95 backdrop-blur-xl border border-white rounded-[24px] shadow-2xl max-h-72 overflow-hidden py-3 ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200",children:_.jsx("ul",{className:"max-h-64 overflow-y-auto custom-scroll px-3",children:b.map((K,bI)=>_.jsx("li",{onClick:()=>{R(K),O(!1)},className:"px-5 py-3.5 hover:bg-indigo-600 hover:text-white cursor-pointer text-sm font-bold text-slate-700 rounded-2xl transition-all mb-1 last:mb-0",children:K},bI))})})]})},r6=`6,I,Городищенська філія,м.Городище,Миру,
6,I,Городищенська філія,м.Городище,Лісова,
6,I,Городищенська філія,м.Городище,П.Чубинського,
6,I,Городищенська філія,м.Городище,Д. Кушніра,
6,I,Городищенська філія,м.Городище,1Травня,
6,I,Городищенська філія,м.Городище,Джулаївка,
6,I,Городищенська філія,м.Городище,Таранівка,
6,I,Городищенська філія,м.Городище,Гейківка,
6,I,Городищенська філія,м.Городище,Набережна,
6,I,Городищенська філія,м.Городище,Л. Українки,
6,I,Городищенська філія,м.Городище,П. Полуботка,
6,I,Городищенська філія,м.Городище,Чайковського,
6,I,Городищенська філія,м.Городище,Филонівка,
6,I,Городищенська філія,м.Городище,Ю. Тютюнника,
6,I,Городищенська філія,м.Городище,Мамая,
6,I,Городищенська філія,м.Городище,М. Максимовича,
6,I,Городищенська філія,м.Городище,Нечуй-Левицького,
6,I,Городищенська філія,м.Городище,М. Артеменка,
6,I,Городищенська філія,м.Городище,Корольова,
6,I,Городищенська філія,м.Городище,Козацький,
6,I,Городищенська філія,м.Городище,Франка,
6,I,Городищенська філія,м.Городище,Корольова,
6,I,Городищенська філія,м.Городище,Джулаївка,
6,I,Городищенська філія,м.Городище,Лісовий,
6,I,Городищенська філія,м.Городище,Героїв Азова,
6,I,Городищенська філія,м.Городище,Грицаєвий,
6,I,Городищенська філія,м.Городище,Покровська,
6,I,Городищенська філія,м.Городище,В.Чорновола,
6,I,Городищенська філія,м.Городище,Миру,
6,I,Городищенська філія,м.Городище,Дорошенка,
6,I,Городищенська філія,м.Городище,І.Ле,
6,I,Городищенська філія,м.Городище,Г.Артемовського,
6,I,Городищенська філія,м.Городище,Гайдамацька,
6,I,Городищенська філія,м.Городище,Карпацька,
6,I,Городищенська філія,м.Городище,Стефаніївська,
6,I,Городищенська філія,м.Городище,Симиренчина Гребля,
6,I,Городищенська філія,м.Городище,Бугаївка,
6,I,Городищенська філія,м.Городище,П. Дорошенка,
6,I,Городищенська філія,м.Городище,Б. Ступки,
6,I,Городищенська філія,м.Городище,Гоголя,
6,I,Городищенська філія,м.Городище,Далекосхідна,
6,I,Городищенська філія,м.Городище,Орловецька,
6,I,Городищенська філія,м.Городище,Покасева,
6,I,Городищенська філія,м.Городище,Загреблянська,
6,I,Городищенська філія,м.Городище,Короленка,
6,I,Городищенська філія,м.Городище,Чуйшанська,
6,I,Городищенська філія,м.Городище,Княгині Ольги,
6,I,Городищенська філія,м.Городище,Бугаївка,
6,I,Городищенська філія,м.Городище,І. Виговського,
6,I,Городищенська філія,м.Городище,Г.Артемовського,
6,I,Городищенська філія,м.Городище,Симиренчина Гребля,
6,I,Городищенська філія,м.Городище,Київський,
6,I,Городищенська філія,м.Городище,Покасевий,
6,I,Городищенська філія,м.Городище,Південний,
6,I,Городищенська філія,м.Городище,Гайдамацький,
6,I,Городищенська філія,м.Городище,Д.Усенка,
6,I,Городищенська філія,м.Городище,Лисенка,
6,I,Городищенська філія,м.Городище,Гоголя,
6,I,Городищенська філія,м.Городище,Гулаківський,
6,I,Городищенська філія,м.Городище,Трипільська,
6,I,Городищенська філія,м.Городище,Г.Артемовського,
6,I,Городищенська філія,м.Городище,Заводська,
6,I,Городищенська філія,м.Городище,Г.Чорнобиля,
6,I,Городищенська філія,м.Городище,П.Дорошенка,
6,I,Городищенська філія,м.Городище,Г.Коваля,
6,I,Городищенська філія,м.Городище,Покровська,
6,I,Городищенська філія,м.Городище,В.Чорновола,
6,I,Городищенська філія,м.Городище,П. Орлика,
6,I,Городищенська філія,м.Городище,Костомарова,
6,I,Городищенська філія,м.Городище,Волонтерська,
6,I,Городищенська філія,м.Городище,В. Стуса,
6,I,Городищенська філія,м.Городище,І. Сірка,
6,I,Городищенська філія,м.Городище,Б. Ступки,
6,I,Городищенська філія,м.Городище,Гоголя,
6,I,Городищенська філія,м.Городище,М. Старицького,
6,I,Городищенська філія,м.Городище,8го Березня,
6,I,Городищенська філія,м.Городище,Фізкультурна,
6,I,Городищенська філія,м.Городище,Короленка,
6,I,Городищенська філія,м.Городище,І. Момота,
6,I,Городищенська філія,м.Городище,І. Ле,
6,I,Городищенська філія,м.Городище,Індустріальна,
6,I,Городищенська філія,м.Городище,Рафінадна,
6,I,Городищенська філія,м.Городище,Театральна,
6,I,Городищенська філія,м.Городище,Костомарова,
6,I,Городищенська філія,м.Городище,Індустріальний,
6,I,Городищенська філія,м.Городище,Робочий,
6,I,Городищенська філія,м.Городище,Мендєлєєва,
6,I,Городищенська філія,м.Городище,Телечківка,
6,I,Городищенська філія,м.Городище,Покровська,
6,I,Городищенська філія,м.Городище,Нахімова,
6,I,Городищенська філія,м.Городище,Слов'янська,
6,I,Городищенська філія,м.Городище,Миру,
6,I,Городищенська філія,м.Городище,Затишна,
6,I,Городищенська філія,м.Городище,Жуківська,
6,I,Городищенська філія,м.Городище,Героїв Чорнобиля,
6,I,Городищенська філія,м.Городище,Івана Богуна,
6,I,Городищенська філія,м.Городище,1Травня,
6,I,Городищенська філія,м.Городище,Олександра Лана,
6,I,Драбівська філія,с.Жорнокльови,
6,I,Драбівська філія,с.Нехайки,
6,I,Драбівська філія,с.Беспальче,
6,I,Драбівська філія,с.Безбородьки,
6,I,Драбівська філія,с.Рацюківщина,
6,I,Драбівська філія,с.Левченки,
6,I,Драбівська філія,с.Тополі,
6,I,Драбівська філія,с-ще Драбів,Васильченка,61-84
6,I,ВСП Звенигородські ЕМ,с. Стецівка,
6,I,ВСП Звенигородські ЕМ,с. Чичиркозівка,
6,I,ВСП Звенигородські ЕМ,с. Багачівка,
6,I,ВСП Звенигородські ЕМ,с. Михайлівка,
6,I,ВСП Звенигородські ЕМ,с. Павлівка,повністю
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Шевченка,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Поповича,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Центральна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Набережна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Нова Ланова,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Гоголя,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Дружби,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Зарічна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Гагаріна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Садова,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Сонячна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Першого травня,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Рибальська,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Дениса Бабченка,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Лесі Українки,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Безіменна,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Польова,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Садовий,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Кар'єрний,
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Кримського,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,5-та Кар'єрна,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Космонавтів,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,2-а Кар'єрна,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Нова,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Пролетарська,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Осіння,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Покровська,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Тінистий,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Молодіжна,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Спеціалістів,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,О. Довженка,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Сікорського,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Б. Хмельницького,
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Дружня,частково
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Дружби,62-132
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Щедріна,2-22
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Пилипа Орлика,
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Нова,
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Щедріна,
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Благовісна,104-146
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Дружби,64-130
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Василя Домницького,1-23
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Павла Скоропадського,1-27
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Б.Хмельницького,1-4
6,I,ВСП Звенигородські ЕМ,м.Звенигородка,Кравченка,1-25
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Ювілейна,"19, 25, 27, 29, 31"
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Будівельників,"1/а, 2, 3, 4, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 20, 21, 22, 23, 24, 25"
6,I,ВСП Звенигородські ЕМ,м. Багачеве,М. Залізняка,"1, 1/а, 2, 3, 4, 6, 7, 11, 13, 15, 17, 19, 23, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35, 41"
6,I,ВСП Звенигородські ЕМ,м. Багачеве,Захисників України,"43, 46, 50, 52, 56, 62, 64, 66, 68"
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Агатангела Кримського,всі номери
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Лермонтова,2-22
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Гайдамацька,всі номери
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Чумацька,13
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Кам'яниста,всі номери
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Квітки Цісик,всі номери
6,I,ВСП Звенигородські ЕМ,с. Скаліватка,Зарічна,всі номери
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Нова,17
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Ланова,всі номери
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Гоголя,"1, 22"
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Джерельна,"60/а, 122, 136"
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Центральна,129
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Миру,"42, 82"
6,I,ВСП Звенигородські ЕМ,с. Юрківка,Софії Терещенко,"16, 23, 24, 33"
6,I,Золотоніська філія,м.Золотоноша,Черкаська,
6,I,Золотоніська філія,м.Золотоноша,Захисників України,
6,I,Золотоніська філія,м.Золотоноша,Василя Стуса,
6,I,Золотоніська філія,м.Золотоноша,Княгині Ольги,
6,I,Золотоніська філія,м.Золотоноша,Островського,
6,I,Золотоніська філія,м.Золотоноша,Степана Бандери,
6,I,Золотоніська філія,м.Золотоноша,Баха,
6,I,Золотоніська філія,м.Золотоноша,Троїцька,
6,I,Золотоніська філія,м.Золотоноша,Шкільна,
6,I,Золотоніська філія,м.Золотоноша,23 Вересня,
6,I,Золотоніська філія,м.Золотоноша,Гімназійний,
6,I,Золотоніська філія,м.Золотоноша,Іллі Насадюка,
6,I,Золотоніська філія,м.Золотоноша,Неверовського,
6,I,Золотоніська філія,м.Золотоноша,Героїв Маріуполя,
6,I,Золотоніська філія,м.Золотоноша,Нафтобазівськ.,
6,I,Золотоніська філія,м.Золотоноша,Нафтобазівська,
6,I,Золотоніська філія,м.Золотоноша,Монастирська,
6,I,Золотоніська філія,м.Золотоноша,Євгена Чикаленка,
6,I,Золотоніська філія,м.Золотоноша,Семенівська,
6,I,Золотоніська філія,м.Золотоноша,Барабашівська,
6,I,Золотоніська філія,м.Золотоноша,Ярослава Мудрого,
6,I,Золотоніська філія,м.Золотоноша,бульвар Баха,
6,I,Золотоніська філія,м.Золотоноша,1-й Троїцький,
6,I,Золотоніська філія,м.Золотоноша,2-й Троїцький,
6,I,Золотоніська філія,м.Золотоноша,Паркова,
6,I,Золотоніська філія,м.Золотоноша,Монастирський,
6,I,Золотоніська філія,м.Золотоноша,Шота Руставелі,
6,I,Золотоніська філія,м.Золотоноша,Козацька,
6,I,Золотоніська філія,м.Золотоноша,1-й Шота Руставелі,
6,I,Золотоніська філія,м.Золотоноша,Красногірська,
6,I,Золотоніська філія,м.Золотоноша,Катерини Полатайло,
6,I,Золотоніська філія,м.Золотоноша,Польовий проїзд,
6,I,Золотоніська філія,м.Золотоноша,Родини Лівицьких,
6,I,Золотоніська філія,м.Золотоноша,Симоненка,
6,I,Золотоніська філія,м.Золотоноша,Катерини Полатайло,
6,I,Золотоніська філія,м.Золотоноша,Тиха,
6,I,Золотоніська філія,м.Золотоноша,Леся Курбаса,
6,I,Золотоніська філія,м.Золотоноша,Санаторна,
6,I,Золотоніська філія,м.Золотоноша,Шевченка,
6,I,Золотоніська філія,м.Золотоноша,Котляревського,
6,I,Золотоніська філія,м.Золотоноша,Грушевського,
6,I,Золотоніська філія,м.Золотоноша,Незалежності,
6,I,Золотоніська філія,м.Золотоноша,Богдана Хмельницького,
6,I,Золотоніська філія,м.Золотоноша,Леонтовича,
6,I,Золотоніська філія,м.Золотоноша,Сливи,
6,I,Золотоніська філія,м.Золотоноша,Запорізька,
6,I,Золотоніська філія,м.Золотоноша,Євгена Чикаленка,
6,I,Золотоніська філія,м.Золотоноша,Канівська,
6,I,Золотоніська філія,м.Золотоноша,Куниці,
6,I,Золотоніська філія,м.Золотоноша,Пашкевича,
6,I,Золотоніська філія,м.Золотоноша,Вільхівська,
6,I,Золотоніська філія,м.Золотоноша,Захисників України,
6,I,Золотоніська філія,м.Золотоноша,Терещенка,
6,I,Золотоніська філія,м.Золотоноша,Затишна,
6,I,Золотоніська філія,м.Золотоноша,Саксаганського,
6,I,Золотоніська філія,м.Золотоноша,Відродження,
6,I,Золотоніська філія,м.Золотоноша,Костюковського,
6,I,Золотоніська філія,м.Золотоноша,Ніколаєва,
6,I,Золотоніська філія,м.Золотоноша,Назара Крупки,
6,I,Золотоніська філія,м.Золотоноша,Іподромна,
6,I,Золотоніська філія,м.Золотоноша,Валерія Лобановського,
6,I,Золотоніська філія,м.Золотоноша,Заводська,
6,I,Золотоніська філія,м.Золотоноша,Володимира Великого,
6,I,Золотоніська філія,м.Золотоноша,Івана Богуна,
6,I,Золотоніська філія,м.Золотоноша,Героїв Маріуполя,
6,I,Золотоніська філія,м.Золотоноша,Вахтанга Кікабідзе,
6,I,Золотоніська філія,м.Золотоноша,Шелухіна,
6,I,Золотоніська філія,м.Золотоноша,Миколи Лисенка,
6,I,Золотоніська філія,м.Золотоноша,Катерина Білокур,
6,I,Золотоніська філія,м.Золотоноша,Зінаїди Тулуб,
6,I,Золотоніська філія,м.Золотоноша,Харченка,
6,I,Золотоніська філія,м.Золотоноша,Переяславська,
6,I,Золотоніська філія,м.Золотоноша,Болеславського,
6,I,Золотоніська філія,Нова Дмитрівка,Шевченка,
6,I,Золотоніська філія,Нова Дмитрівка,Захисників України,
6,I,Золотоніська філія,Нова Дмитрівка,Дружби,
6,I,Золотоніська філія,Нова Дмитрівка,Нова,
6,I,Золотоніська філія,Нова Дмитрівка,Вишнева,
6,I,Золотоніська філія,Нова Дмитрівка,Світанкова,
6,I,Золотоніська філія,Нова Дмитрівка,ім. Григорія Мізіна,
6,I,Золотоніська філія,Нова Дмитрівка,Миру,
6,I,Золотоніська філія,Нова Дмитрівка,Зелена,
6,I,Золотоніська філія,Нова Дмитрівка,Мар'янівська,
6,I,Золотоніська філія,Нова Дмитрівка,Польова,
6,I,Золотоніська філія,Нова Дмитрівка,Держплемстанція,
6,I,Золотоніська філія,Нова Дмитрівка,Затишна,
6,I,Золотоніська філія,Нова Дмитрівка,Аграрна,
6,I,Золотоніська філія,Нова Дмитрівка,Виноградна,
6,I,Золотоніська філія,Нова Дмитрівка,ім. Богдана Говоркова,
6,I,Золотоніська філія,Нова Дмитрівка,Лисенка,
6,I,Золотоніська філія,Нова Дмитрівка,Урожайна,
6,I,Золотоніська філія,Нова Дмитрівка,Героїв Маріуполя,
6,I,Золотоніська філія,с.Дмитрівка,
6,I,Золотоніська філія,с.Домантове,Шкільна,
6,I,Золотоніська філія,с.Домантове,Перемоги,
6,I,Золотоніська філія,с.Домантове,Героїв Майдану,
6,I,Золотоніська філія,с.Домантове,Шевченка,
6,I,Золотоніська філія,с.Домантове,Молодіжна,
6,I,Золотоніська філія,с.Домантове,Чорновола,
6,I,Золотоніська філія,с.Домантове,С-Носа,
6,I,Золотоніська філія,с.Домантове,Криворучка,
6,I,Золотоніська філія,с.Домантове,Грушевського,
6,I,Золотоніська філія,с. Вільхи,
6,I,Золотоніська філія,м.Золотоноша,Жашківська,
6,I,Золотоніська філія,м.Золотоноша,Черкаська,
6,I,Золотоніська філія,с.Мелесівка,
6,I,Золотоніська філія,с. Холодне,
6,I,Кам'янська філія,с. Жаботине,
6,I,Кам'янська філія,с.Лубенці,
6,I,Кам'янська філія,с.Куликівка,
6,I,Кам'янська філія,с.Флярківка,
6,I,Кам'янська філія,с.Михайлівка,
6,I,Кам'янська філія,с.Завадівка,
6,I,Кам'янська філія,х.Лісове,
6,I,Кам'янська філія,х.Грекове,
6,I,Кам'янська філія,х.Касьянів,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Садова,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Незалежності,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Світла,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Березнева,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Лесі Українки,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Богдана Хмельницького,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Шевченка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Круглик,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Марка Вовчка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Заводська,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Польова,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Прорізна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Тихий,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Гайовий,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Радківський,
6,I,Корсунь-Шевченківська філія,с. Шендерівка,
6,I,Корсунь-Шевченківська філія,с. Комарівка,
6,I,Корсунь-Шевченківська філія,с. Хильки,
6,I,Корсунь-Шевченківська філія,с. Нова Буда,
6,I,Корсунь-Шевченківська філія,с. Заріччя,
6,I,Корсунь-Шевченківська філія,с. Миколаївка,
6,I,Корсунь-Шевченківська філія,с. Сидорівка,
6,I,Корсунь-Шевченківська філія,с. Склименці,
6,I,Корсунь-Шевченківська філія,с. Скрипченці,
6,I,Корсунь-Шевченківська філія,с. Гута Стеблівська,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Нечуя-Левицького,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Подольська,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Фабрична,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Лісова,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Гагаріна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Сонячна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Дружна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Василя Авраменка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Озерна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,І.Франка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Дружби,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Росьова,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Нечуя-Левицького,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Зоряна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Міцерука,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Шевченка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Незалежності,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Лесі Українки,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Б. Хмельницького,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Шевченка,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Нечуя-Левицького,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Чіковані,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Козацька,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Шевська,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Вишнева,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Дружна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Молодіжна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Заборовиця,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Зоробра,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Миру,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Затишна,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Вишнева,
6,I,Корсунь-Шевченківська філія,селище Стеблів,Набережна,
6,I,Смілянські ЕМ,м. Сміла,40 років Перемоги,"8, 14, 16, 20, 22, 14Г, 20г"
6,I,Смілянські ЕМ,м. Сміла,Кармелюка,"74, 76, 78, 80, 82, 86"
6,I,Смілянські ЕМ,м. Сміла,40 років Перемоги,"4,6,8,10"
6,I,Смілянські ЕМ,м. Сміла,Героїв Холодноярців,83-95
6,I,Смілянські ЕМ,м. Сміла,П. Сагайдачного,2-44
6,I,Смілянські ЕМ,м. Сміла,Квіткова,2-10
6,I,Смілянські ЕМ,м. Сміла,Лисенка,21-58
6,I,Смілянські ЕМ,м. Сміла,Н. Яремчук,2-54
6,I,Смілянські ЕМ,м. Сміла,Н.Яремчук,3-6
6,I,Смілянські ЕМ,м. Сміла,Героїв Холодноярців,35/а
6,I,Смілянські ЕМ,м. Сміла,Данила Виговського,1-25
6,I,Смілянські ЕМ,м. Сміла,Загреблянська,1-24
6,I,Смілянські ЕМ,м. Сміла,Василя Стефаника,1-19
6,I,Смілянські ЕМ,м. Сміла,Костянтина Махачека,3-14
6,I,Смілянські ЕМ,м. Сміла,Зелена,2-6
6,I,Смілянські ЕМ,м. Сміла,Кам'янська,15-65
6,I,Смілянські ЕМ,м. Сміла,Малишка,4-15
6,I,Смілянські ЕМ,м. Сміла,Зерова,4-28
6,I,Смілянські ЕМ,м. Сміла,Старицького,1-22
6,I,Смілянські ЕМ,м. Сміла,Яхненка,16-53
6,I,Смілянські ЕМ,м. Сміла,Молокова,1-80
6,I,Смілянські ЕМ,м. Сміла,Польова,2-24
6,I,Смілянські ЕМ,м. Сміла,Профспілкова,1-5
6,I,Смілянські ЕМ,м. Сміла,Чумацька,1-39/а
6,I,Смілянські ЕМ,м. Сміла,Садова,1-19
6,I,Смілянські ЕМ,м. Сміла,Семена Морочковського,3-102
6,I,Смілянські ЕМ,м. Сміла,Соборна,90/гар
6,I,Смілянські ЕМ,м. Сміла,Крушельницької,24-43
6,I,Смілянські ЕМ,м. Сміла,Сунківська,15-74
6,I,Смілянські ЕМ,м. Сміла,Тясминська,1-43
6,I,Смілянські ЕМ,м. Сміла,Любчика,2-15
6,I,Смілянські ЕМ,м. Сміла,Східний,1-24
6,I,Смілянські ЕМ,м. Сміла,Гостинний,3-30
6,I,Смілянські ЕМ,м. Сміла,Виговського,2-11
6,I,Смілянські ЕМ,м. Сміла,Загреблянська,3-28
6,I,Смілянські ЕМ,м. Сміла,Василя Стефаника,1-21
6,I,Смілянські ЕМ,м. Сміла,Залевківський,"32, 35"
6,I,Смілянські ЕМ,м. Сміла,Чумацький,3-55
6,I,Смілянські ЕМ,м. Сміла,Садовий,2-12/а
6,I,Смілянські ЕМ,м. Сміла,Морочковського,1-23
6,I,Смілянські ЕМ,м. Сміла,Сонячний,3-41
6,I,Смілянські ЕМ,м. Сміла,Сунківський,3-38
6,I,Смілянські ЕМ,м. Сміла,Тясминський,2-22
6,I,Смілянські ЕМ,м. Сміла,М. Зерова,2
6,I,Смілянські ЕМ,м. Сміла,Кам'янська,"6, 8, 14"
6,I,Смілянські ЕМ,м. Сміла,М. Зерова,2
6,I,Смілянські ЕМ,м. Сміла,Сунківська,14
6,I,Смілянські ЕМ,м. Сміла,Є.Єршової,10-43
6,I,Смілянські ЕМ,м. Сміла,Героїв Холодноярців,33-85
6,I,Смілянські ЕМ,м. Сміла,Кам'янська,50
6,I,Смілянські ЕМ,м. Сміла,М. Яхненка,"1-23, 23/а"
6,I,Смілянські ЕМ,м. Сміла,О. Цибка,2/а-41
6,I,Смілянські ЕМ,м. Сміла,Саксаганського,1-40
6,I,Смілянські ЕМ,м. Сміла,С.Крушельницької,1/а-22
6,I,Смілянські ЕМ,м. Сміла,Ткаченка,1-37
6,I,Смілянські ЕМ,м. Сміла,капітана Береста,3-42
6,I,Смілянські ЕМ,м. Сміла,Є. Єршової,1-34
6,I,Смілянські ЕМ,м. Сміла,Героїв Холодноярців,1-34
6,I,Смілянські ЕМ,м. Сміла,Кам'янська,1-25/а
6,I,Смілянські ЕМ,м. Сміла,М. Зерова,10-16
6,I,Смілянські ЕМ,м. Сміла,Сунківська,1-38
6,I,Смілянські ЕМ,м. Сміла,Залевківський,1-33
6,I,Смілянські ЕМ,м. Сміла,Кам'янський,"2, 3"
6,I,Смілянські ЕМ,м. Сміла,Кирпичний,1/а-10
6,I,Смілянські ЕМ,м. Сміла,М. Зерова,1-13
6,I,Смілянські ЕМ,м. Сміла,Соборна,116
6,I,Смілянські ЕМ,м. Сміла,Севастопольська,56
6,I,Смілянські ЕМ,м. Сміла,Незалежності,"45, 47, 49, 51"
6,I,Смілянські ЕМ,м. Сміла,Соборна,"112, 118"
6,I,Смілянські ЕМ,м. Сміла,Незалежності,55
6,I,Смілянські ЕМ,м. Сміла,Ротондівська,"54, 56"
6,I,Смілянська філія,с.Сунки,
6,I,Смілянська філія,с.Плескачівка,
6,I,Смілянська філія,х-р. Шевченко,
6,I,Смілянська філія,с.Залевки,
6,I,Смілянська філія,с.М.Бузуків,
6,I,Смілянська філія,с.Костянтинівка,Лісова,
6,I,Смілянська філія,с.Костянтинівка,Озерна,
6,I,Смілянська філія,с. Балаклея,Фермерська,
6,I,Смілянська філія,с. Балаклея,Польова,2-22
6,I,Смілянська філія,с. Балаклея,Черняховського,
6,I,Смілянська філія,с. Балаклея,Юності,
6,I,Смілянська філія,с. Балаклея,Макаренка,
6,I,Смілянська філія,с. Балаклея,Симиренка,1-55
6,I,Смілянська філія,с. Балаклея,Будівельний,
6,I,Смілянська філія,с.Миколаївка,Миру,44-80
6,I,Смілянська філія,с.Миколаївка,Шевченко,
6,I,Смілянська філія,с.Миколаївка,Маяковського,
6,I,Смілянська філія,с.Миколаївка,Гагаріна,
6,I,Смілянська філія,с.Миколаївка,Набережна,
6,I,Смілянська філія,с.Миколаївка,Польова,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Героїв Майдану,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Чмиренка,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Європейська,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Миру,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Мошляка,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Чорновола,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,А.Бідана,
6,I,ВСП Черкаські ЕМ,с.Білозір'я,Соснова,
6,I,ВСП Черкаські ЕМ,с.Степанки,Л.Українки,
6,I,ВСП Черкаські ЕМ,с.Степанки,Гонти,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Святославська,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Героїв України,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Михайлівська,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Ватутіна,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Пшеничного,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Холодноярська,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Софіївська,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Холодноярський,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Піонерська,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Шевченка,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Залізнична,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Берегова,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Тищенко,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Козацька,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Ювілейна,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Садова,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Франка,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Бобринського,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Вишнева,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Забрід,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Калатур,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Джулаївка,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Пушкіна,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Героїв України,
6,I,ВСП Черкаські ЕМ,с.Хацьки,Садова,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Польова,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Вишнева,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Різдвяна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Ярослава Мудрого,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Перемоги,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Тракторна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Чекаленка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Сидоренко,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Піщана,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Крайня,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Космонавтів,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Алєксєєва,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Перемоги,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Тімошенка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Шишаєва,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Шишаєва,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Квітнева,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Тимошенка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Польова,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Шевченка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Залізнична,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Гайова,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Лісова,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,М.Залізняка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Б.Хмельницького,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,О.Столяра,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Червоненка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Грушевського,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Алексеєва,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Сидоренка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Партизанська,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Ярослава Мудрого,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Вишнева,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Симоненка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Березнева,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Ігнаткіна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Франка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Миру,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Крайня,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Чекаленка,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Космонавтів,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Перемоги,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Піщана,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Тракторна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Різдвяна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Панаса Мирного,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Яблунева,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Свободи,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Симиренко,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Садова,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Небесної сотні,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Мальовнича,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Генерал-майор Момота,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Чигирина,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Шкільна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Незалежності,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Гуляєва,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Молодіжна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Дейнеки,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Сонячна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Урожайна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Клюєва,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,В.Босенка,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Перемоги,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Гончара,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Зоряна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Гетьмана Мазепи,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Хутірська,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Маєвський,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Богуна,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Козацька,
6,I,ВСП Черкаські ЕМ,с. Р.Поляна,Різдв'яна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Молодіжна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Мічурана,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Різдвяна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Благовісна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Богуна,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Козацька,
6,I,ВСП Черкаські ЕМ,с. Дубіївка,Симиренка,
6,I,ВСП Черкаські ЕМ,с.Леськи,Василини,
6,I,ВСП Черкаські ЕМ,с.Леськи,Фіронова,
6,I,ВСП Черкаські ЕМ,с.Леськи,Садова,
6,I,ВСП Черкаські ЕМ,с.Леськи,Молодіжна,
6,I,ВСП Черкаські ЕМ,с.Леськи,Гуріненка,
6,I,ВСП Черкаські ЕМ,с.Леськи,Пушкіна,
6,I,ВСП Черкаські ЕМ,с.Леськи,Київська,
6,I,ВСП Черкаські ЕМ,с.Леськи,Квіткова,
6,I,ВСП Черкаські ЕМ,с.Леськи,Шевченка,
6,I,ВСП Черкаські ЕМ,с.Леськи,Виноградна,
6,I,ВСП Черкаські ЕМ,с.Леськи,Миру,
6,I,ВСП Черкаські ЕМ,с.Леськи,Центральна,
6,I,ВСП Черкаські ЕМ,с.Леськи,Медова,
6,I,ВСП Черкаські ЕМ,с.Леськи,Різдвяний,
6,I,ВСП Черкаські ЕМ,с.Леськи,Придніпровська,
6,I,ВСП Черкаські ЕМ,с.Леськи,Дніпровська,
6,I,ВСП Черкаські ЕМ,с.Леськи,Б.Хмельницького,
6,I,ВСП Черкаські ЕМ,с.Леськи,Гоголя,
6,I,ВСП Черкаські ЕМ,с.Леськи,Надгірна,
6,I,ВСП Черкаські ЕМ,с.Леськи,Вишневий,
6,I,ВСП Черкаські ЕМ,с.Леськи,Нижня,
6,I,ВСП Черкаські ЕМ,с.Леськи,Клименка,
6,I,ВСП Черкаські ЕМ,с.Леськи,Василини,
6,I,ВСП Черкаські ЕМ,с.Слобода,Кузнеця,
6,I,ВСП Черкаські ЕМ,с.Слобода,Катерини Білокур,
6,I,ВСП Черкаські ЕМ,с.Слобода,Садова,
6,I,ВСП Черкаські ЕМ,с.Слобода,Іллі Іделя,
6,I,ВСП Черкаські ЕМ,с.Слобода,Богуна,
6,I,ВСП Черкаські ЕМ,с.Слобода,Небесної Сотні,
6,I,ВСП Черкаські ЕМ,с.Слобода,Івана Піддубного,
6,I,ВСП Черкаські ЕМ,с.Слобода,Перемоги,
6,I,ВСП Черкаські ЕМ,с.Слобода,Ювілейна,
6,I,ВСП Черкаські ЕМ,с.Слобода,Чигиринський шлях,
6,I,ВСП Черкаські ЕМ,с.Слобода,Франка,
6,I,ВСП Черкаські ЕМ,с.Слобода,Данила Нарбута,
6,I,ВСП Черкаські ЕМ,с.Слобода,Молодіжний,
6,I,ВСП Черкаські ЕМ,с.Слобода,Івана Ведули,
6,I,ВСП Черкаські ЕМ,с.Слобода,Леськівська,
6,I,ВСП Черкаські ЕМ,с.Слобода,Гайова,
6,I,ВСП Черкаські ЕМ,с.Слобода,Гайдамацька,
6,I,ВСП Черкаські ЕМ,с.Слобода,Соборна,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Святотроїцька,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Л.Українки,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Бр.Селянко,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Козацька,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Вишнева,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Братів Манько,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Сагайдачного,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Гагаріна,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Батюшинських,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Європейська,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Незалежності,
6,I,ВСП Черкаські ЕМ,Хутір Стахуреве,
6,I,ВСП Черкаські ЕМ,с.Вергуни,Турчиних,
6,I,ВСП Черкаські ЕМ,с.Хутори,Вишнева,
6,I,ВСП Черкаські ЕМ,с.Хутори,Садова,
6,I,ВСП Черкаські ЕМ,Хутір Закревки,Лісна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Шевченка,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Молодіжна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Л.Українки,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Сонячна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Вільна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Святкова,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Лугова,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Центральна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Вільшанська,
6,I,ВСП Черкаські ЕМ,с.Байбузи,1-го Травня,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Ювілейна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Новоселівська,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Рябоконя,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Благовісна,
6,I,ВСП Черкаські ЕМ,с.Байбузи,Пархоменко,
6,I,Чорнобаївська філія,с.Першотравневе,
6,I,Чорнобаївська філія,с.Мирне,
6,I,Чорнобаївська філія,с. Х. Коврай,
6,I,Чорнобаївська філія,с.Червонохиженці,
6,I,Чорнобаївська філія,с.Хутори,
6,I,Чорнобаївська філія,с.В.Канівці,
6,I,Чорнобаївська філія,с.Новоукраїнка,
6,I,Чорнобаївська філія,с.Ревбінці,
6,I,Чорнобаївська філія,с.Лихоліти,
6,I,Чорнобаївська філія,с.Іркліїв,
6,I,Чорнобаївська філія,с. Скородистик,
6,I,Чорнобаївська філія,с. Вороненці,
6,I,Чорнобаївська філія,с. Ст. Коврай,
6,I,Чорнобаївська філія,с. Придніпровське,
6,I,Чорнобаївська філія,с. Н. Українка,
6,I,Чорнобаївська філія,с. Загородище,
6,I,Чорнобаївська філія,с. в Канівці,Козацька,
6,I,Чорнобаївська філія,с. в Канівці,капітана Калініна,40-65
6,I,Чорнобаївська філія,с. в Канівці,Рябошлика,
6,I,Чорнобаївська філія,с. в Канівці,Б. Хмельницького,
6,I,Чорнобаївська філія,с. в Канівці,Кримова,
6,I,Шполянська філія,м.Шпола,Соняшна,
6,I,Шполянська філія,м.Шпола,Кавказька,
6,I,Шполянська філія,м.Шпола,Молодіжна,
6,I,Шполянська філія,м.Шпола,Національної Гвардії,
6,I,Шполянська філія,м.Шпола,Садова,
6,I,Шполянська філія,м.Шпола,Нескорених,
6,I,Шполянська філія,м.Шпола,Лозоватська,
6,I,Шполянська філія,м.Шпола,Дружби,
6,I,Шполянська філія,м.Шпола,Степана Кожумяки,
6,I,Шполянська філія,м. Шпола,Соборна,"56, 54а"
6,I,Шполянська філія,м.Шпола,Соборна,
6,I,Шполянська філія,м.Шпола,О.Кондратюка,
6,I,Шполянська філія,м.Шпола,Таранця,
6,I,Шполянська філія,м.Шпола,Волонтерська,
6,I,Шполянська філія,м.Шпола,Гоголя,
6,I,Шполянська філія,м.Шпола,Крупської,
6,I,Шполянська філія,м.Шпола,Затишна,
6,I,Шполянська філія,м.Шпола,Лозоватська,
6,I,Шполянська філія,м.Шпола,П.Орлика,
6,I,Шполянська філія,м.Шпола,Св'ятослава Хороброго,
6,I,Шполянська філія,м.Шпола,Вернадського,
6,I,Шполянська філія,м.Шпола,Вишнева,
6,I,Шполянська філія,м.Шпола,Коцюбинського,
6,I,Шполянська філія,м.Шпола,Щедріна,
6,I,Шполянська філія,м.Шпола,Героїв Крут,
6,I,Шполянська філія,м.Шпола,Національна,
6,I,Шполянська філія,м.Шпола,Мар'янівська,
6,I,Шполянська філія,м.Шпола,Благодатна,
6,I,Шполянська філія,м.Шпола,Каштанова,
6,I,Калинопільська філія,с. Бродецьке,
6,I,Калинопільська філія,с. Гуляйполе,
6,I,Калинопільська філія,с. Пальчик,
6,I,Калинопільська філія,с. Ямпіль,
6,I,Калинопільська філія,с.Вербівець,Центральна,
6,I,Калинопільська філія,с-ще Калинопіль,Козацька,
6,I,Калинопільська філія,с-ще Калинопіль,Озірна,
6,I,Калинопільська філія,с. Шостаково,
6,I,Калинопільська філія,с. Мокра Калигірка,Б. Хмельницького,
6,I,Калинопільська філія,с. Мокра Калигірка,Степова,
6,I,Калинопільська філія,с. Мокра Калигірка,Л. Українки,
6,I,Калинопільська філія,с. Мокра Калигірка,Дружби,
6,I,Калинопільська філія,с. Мокра Калигірка,Заводський,
6,I,Калинопільська філія,с. Мокра Калигірка,Вишнева,
6,I,Калинопільська філія,с. Гончариха,
6,I,Калинопільська філія,с. Петраківка,
6,I,Калинопільська філія,с. Стійкове,
6,I,Калинопільська філія,с. Вербівець,Кукулівська,частково
6,I,Калинопільська філія,с.Ярошівка,Подільська,
6,I,Калинопільська філія,с.Ярошівка,Набережна,
6,I,Калинопільська філія,с.Ярошівка,Шевченка,
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,8/1
6,I,Черкаська міська філія,м.Черкаси,Корольова,"1, 2, 3, 4, 5, 7"
6,I,Черкаська міська філія,м.Черкаси,Руськополянський,4
6,I,Черкаська міська філія,м.Черкаси,Руставі,2/1
6,I,Черкаська міська філія,м.Черкаси,Руставі,4
6,I,Черкаська міська філія,м.Черкаси,Віталія Вергая,14/1
6,I,Черкаська міська філія,м.Черкаси,Перемоги,5/1
6,I,Черкаська міська філія,м.Черкаси,Перемоги,13/5
6,I,Черкаська міська філія,м.Черкаси,Перемоги,"15, 15/1, 17, 19, 21, 23"
6,I,Черкаська міська філія,м.Черкаси,Героїв Майдану,"1, 3, 3/2"
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"12/2, 12, 12/1в, 14, 16, 18, 20, 22, 23, 24/1, 24, 30"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,"23, 24"
6,I,Черкаська міська філія,м.Черкаси,прикордонника Лазаренка,"7, 7/1, 9/1, 11, 22, 24, 26"
6,I,Черкаська міська філія,м.Черкаси,Прикордоника Лазаренка,"1, 4, 4/1, 6, 7, 8, 8/2"
6,I,Черкаська міська філія,м.Черкаси,Руставі,"7, 9, 9/1, 11, 13"
6,I,Черкаська міська філія,м.Черкаси,Тараскова,"1, 3, 4, 5, 7"
6,I,Черкаська міська філія,м.Черкаси,уроч.Благодатне,"1-16, 26-31"
6,I,Черкаська міська філія,м.Черкаси,Руськополянський,12
6,I,Черкаська міська філія,м.Черкаси,Руставі,"9, 9/1, 13, 15"
6,I,Черкаська міська філія,м.Черкаси,Тараскова,"1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 16, 18, 22/1"
6,I,Черкаська міська філія,м.Черкаси,Героїв Майдану,"2, 3, 6, 8"
6,I,Черкаська міська філія,м.Черкаси,прикордонника Лазаренка,"4, 4/1, 6, 7, 8, 8/1, 8/2, 10, 10/2, 12"
6,I,Черкаська міська філія,м.Черкаси,уроч.Південне,"1.1-1.8, 2.1-2.9"
6,I,Черкаська міська філія,м.Черкаси,уроч.Тараскова,"1.1-1.9, 2.1-2.11"
6,I,Черкаська міська філія,м.Черкаси,уроч. "Панченко",1-9
6,I,Черкаська міська філія,м.Черкаси,уроч."Альпійське",1-19
6,I,Черкаська міська філія,м.Черкаси,Ярослава Чалого,1
6,I,Черкаська міська філія,м.Черкаси,Якубовського,1
6,I,Черкаська міська філія,м.Черкаси,прикордонника Лазаренка,"1, 5, 7"
6,I,Черкаська міська філія,м.Черкаси,Руставі,4
6,I,Черкаська міська філія,м.Черкаси,Байди Вишневецького,97
6,I,Черкаська міська філія,м.Черкаси,Корольова,23
6,I,Черкаська міська філія,м.Черкаси,Одеська,"8, 11/3"
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"1/1, 3, 3А"
6,I,Черкаська міська філія,м.Черкаси,Перемоги,"8, 20, 22, 22/1, 25/2, 25/4,6, 25/8, 25/1, 25, 26, 28, 30, 32, 34, 36а, 36, 38, 40/1, 40, 42, 44, 46, 48, 56/2, 56/3, 58, 60, 62, 70"
6,I,Черкаська міська філія,м.Черкаси,Батицького,18
6,I,Черкаська міська філія,м.Черкаси,Віталія Вергая,18
6,I,Черкаська міська філія,м.Черкаси,Героїв Майдану,"5, 7, 9, 9/1, 10, 11/1, 11, 12, 13, 14"
6,I,Черкаська міська філія,м.Черкаси,Гетьмана Сагайдачного,12
6,I,Черкаська міська філія,м.Черкаси,Олени Теліги,"1, 2, 3, 4, 4/1, 5, 6, 7/1, 7, 8, 9, 11, 13, 15"
6,I,Черкаська міська філія,м.Черкаси,Руставі,"15, 19, 21, 25, 27"
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"17, 17/2, 17/1, 19, 19/1, 21, 23/3, 24, 28/1, 28, 28/40, 30, 32, 34, 36, 38, 39, 39/5, 39/7, 40, 41, 55, 57, 59, 61, 63, 65, 67/1, 67, 69, 71"
6,I,Черкаська міська філія,м.Черкаси,Онопрієнка,10
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"122, 124, 127"
6,I,Черкаська міська філія,м.Черкаси,Автомобілістів,"4, 6"
6,I,Черкаська міська філія,м.Черкаси,Лук'янова,16/1
6,I,Черкаська міська філія,м.Черкаси,Луценка,"3, 7, 12"
6,I,Черкаська міська філія,м.Черкаси,Праведниці Шулежко,"31/2, 33"
6,I,Черкаська міська філія,м.Черкаси,Одеська,11/3
6,I,Черкаська міська філія,м.Черкаси,Майора зайцева,1-21
6,I,Черкаська міська філія,м.Черкаси,Перемоги,16/1
6,I,Черкаська міська філія,м.Черкаси,Євгенія Кухарця,1
6,I,Черкаська міська філія,м.Черкаси,В.Ложешнікова,"1/1, 1, 3, 5, 7, 7/1, 9, 17, 21, 23, 50, 52, 52/1, 54/2, 54, 56, 58, 60, 62, 66А, 66, 68"
6,I,Черкаська міська філія,м.Черкаси,Вернигори,"2, 3А, 3, 4/1, 4./1, 4, 5, 7, 9, 9 кв.3, 10, 12/99, 12/2, 12, 20, 20/1, 22, 23, 25, 27, 29, 31, 37"
6,I,Черкаська міська філія,м.Черкаси,Десантників,"1, 4, 10, 11"
6,I,Черкаська міська філія,м.Черкаси,Кобзарська,2
6,I,Черкаська міська філія,м.Черкаси,Козацька,2
6,I,Черкаська міська філія,м.Черкаси,Лук'янова,"6, 12а"
6,I,Черкаська міська філія,м.Черкаси,Луценка,"1/2, 3, 4, 6, 8, 12"
6,I,Черкаська міська філія,м.Черкаси,Оборонна,14
6,I,Черкаська міська філія,м.Черкаси,Олени Теліги,16
6,I,Черкаська міська філія,м.Черкаси,Привокзальна,6
6,I,Черкаська міська філія,м.Черкаси,Смілянськ.шоссе,11км 119
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"2, 97, 97/2, 99, 99/12, 99/1, 101, 103, 105, 106, 107/109, 107, 108, 109, 110, 111, 112, 113/1, 113/2, 113, 114, 115, 115/1, 116, 117, 118, 119, 120/1, 120, 121, 122/2, 122/3, 123/2, 123/1, 123, 123/3"
6,I,Черкаська міська філія,м.Черкаси,Хоменка,"3, 3/1, 4, 5, 6, 7, 8, 9, 15, 17, 18, 18/2, 18/1, 19А, 19, 20, 22, 24/1, 24, 24а, 30, 32, 34/4"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,"37, 119"
6,I,Черкаська міська філія,м.Черкаси,Капітана Лифаря,3-21
6,I,Черкаська міська філія,м.Черкаси,Майора Зайцева,"1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21"
6,I,Черкаська міська філія,м.Черкаси,О.Баранникова,"1-24"
6,I,Черкаська міська філія,м.Черкаси,Десантників,"10, 11"
6,I,Черкаська міська філія,м.Черкаси,Вернигори,"11, 15, 17, 18, 19, 21"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,301
6,I,Черкаська міська філія,м.Черкаси,Лук'янова,"3, 5/1, 7"
6,I,Черкаська міська філія,м.Черкаси,Оборонна,"5, 7, 8, 12, 14, 27"
6,I,Черкаська міська філія,м.Черкаси,Смілянськ.шоссе,11км 84
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"78/4, 82, 84, 88/2, 98, 98 кв.17, 100/1А, 100/1, 106/1, 106/2, 106"
6,I,Черкаська міська філія,м.Черкаси,Танкистів,1-20
6,I,Черкаська міська філія,м.Черкаси,Хоменка,"12, 14/1, 14/2, 14, 16/1, 16, 18, 26"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,84
6,I,Черкаська міська філія,м.Черкаси,Д.Гуні,"1-6, 11, 13, 13/2"
6,I,Черкаська міська філія,м.Черкаси,П.Бута,1-6
6,I,Черкаська міська філія,м.Черкаси,П.Бута,15
6,I,Черкаська міська філія,м.Черкаси,Полковника Бурляя,"1-6, 9, 12"
6,I,Черкаська міська філія,м.Черкаси,Я.Остряниці,"1, 2, 7, 8, 9"
6,I,Черкаська міська філія,м.Черкаси,30 років Перемоги,"2, 4, 6, 7/6, 7/1"
6,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,"0, 41, 60, 62, 62/1, 64, 78, 95, 97, 141, 145/1, 145"
6,I,Черкаська міська філія,м.Черкаси,Благовісна,"97/1, 148, 152, 154, 156"
6,I,Черкаська міська філія,м.Черкаси,Дашковича,"62, 64/2, 64, 66"
6,I,Черкаська міська філія,м.Черкаси,М.Грушевського,"73, 91, 93, 93/1, 95, 216, 218, 220, 222/4, 222, 224, 226, 228/4, 228, 230, 230/2, 232"
6,I,Черкаська міська філія,м.Черкаси,Надпільна,"214, 216, 218, 220/1, 220а, 220, 222, 222/3, 224, 224/1, 226/1, 226, 228, 241, 245, 247/1, 247, 249, 251, 253, 255, 257, 263, 265"
6,I,Черкаська міська філія,м.Черкаси,Оборонна,"8/1, 13/2, 13/1, 14, 14/1, 16, 16/1, 18, 18/1, 47, 49"
6,I,Черкаська міська філія,м.Черкаси,Одеська,"1, 3/1, 4, 5, 6, 8а, 8/2, 8, 8/1, 10/1, 10, 12/1, 12, 14А, 14, 20, 26А, 26 б, 26, 28, 30, 32/1, 33, 34"
6,I,Черкаська міська філія,м.Черкаси,Святотроїцька,"73/3, 73, 102/6, 102, 102/1"
6,I,Черкаська міська філія,м.Черкаси,Українки Л.,"4, 6, 6/2, 8/2"
6,I,Черкаська міська філія,м.Черкаси,Юрія Іллєнка,27
6,I,Черкаська міська філія,м.Черкаси,1-Одеський,"3, 5, 7"
6,I,Черкаська міська філія,м.Черкаси,2-Одеський,"3, 3А, 5, 7, 9, 11, 13/1, 13, 15, 17"
6,I,Черкаська міська філія,м.Черкаси,СГК "Дружба",30
6,I,Черкаська міська філія,м.Черкаси,Перемоги,"25/11, 25/8, 25/4,6,3,5, 25/5, 25/6, 25/10, 25, 25/2, 25/9, 40/1, 44, 48, 50, 52, 54, 56/1, 56/2, 56/3, 56/4, 56, 60, 62, 70"
6,I,Черкаська міська філія,м.Черкаси,Віталія Вергая,"1, 3, 4, 5, 7/1, 14, 30, 32, 34, 36"
6,I,Черкаська міська філія,м.Черкаси,Генерала Путейка,"52, 54, 56"
6,I,Черкаська міська філія,м.Черкаси,Героїв Майдану,"1, 2, 3, 3/1, 3/2, 5, 6, 7, 8, 9/1, 9, 10, 11, 11/1, 12, 13, 14, 18"
6,I,Черкаська міська філія,м.Черкаси,Григорія Сковороди,"8, 10, 12, 14"
6,I,Черкаська міська філія,м.Черкаси,Руставі,"7, 13, 15, 17, 19, 21, 25, 27, 51, 52, 57, 58, 60, 67"
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"8, 12/1, 12, 14, 14/1, 16, 18, 20, 21, 23, 23/1, 23/4, 24/1, 24/3, 24, 27, 28, 30, 31, 32, 33, 34, 36, 37, 38, 39, 39/1, 45, 51, 52/2, 65, 67"
6,I,Черкаська міська філія,м.Черкаси,Тараскова,"2, 4, 6, 9, 10, 11, 12, 13, 14, 15, 16, 18, 22"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,"15, 32, 62"
6,I,Черкаська міська філія,м.Черкаси,прикордонника Лазаренка,"1, 7, 7/1, 8, 8/1, 9/1, 9, 9/3, 10, 10/2, 11, 12, 13, 14, 22, 24, 26, 26/2, 30, 32, 34, 36"
6,I,Черкаська міська філія,м.Черкаси,уроч."Вишневе",1-72
6,I,Черкаська міська філія,м.Черкаси,Перемоги,"5/1, 6, 7/2, 8, 8/2, 10, 10/1, 12, 16, 16/1, 22/1, 22, 24, 26, 28, 30, 32, 34, 36, 36/1, 36/3, 38, 40, 42, 48, 62"
6,I,Черкаська міська філія,м.Черкаси,Батицького,18
6,I,Черкаська міська філія,м.Черкаси,Олени Теліги,"1, 3, 4, 5, 6/1, 7, 7/1, 8, 9, 11, 13, 15"
6,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"38, 61, 63, 67"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,"5, 12"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"126, 130, 131, 133"
6,I,Черкаська міська філія,м.Черкаси,Перемоги,"1/3, 4, 4/1, 6, 6/3, 6/7, 7/1, 7/6, 8/5, 8/6, 8/7"
6,I,Черкаська міська філія,м.Черкаси,проспект Перемоги,"13/7, 20"
6,I,Черкаська міська філія,м.Черкаси,Івана Кожедуба,59/1
6,I,Черкаська міська філія,м.Черкаси,Віталія Вергая,14/1
6,I,Черкаська міська філія,м.Черкаси,Одеська,8
6,I,Черкаська міська філія,м.Черкаси,Дахнівка,34
6,I,Черкаська міська філія,м.Черкаси,Дахнівська,"24, 27, 28, 29, 34, 38, 40А, 42, 49а, 49, 50, 50Б"
6,I,Черкаська міська філія,м.Черкаси,2 Укр.фронту,"1, 2, 2/1, 3, 4, 4/1, 5, 7, 8/1, 8, 9/1, 9, 10/2, 10, 11, 11/1, 12, 13, 15, 16, 17А, 18, 19, 21, 22, 24, 26, 27, 28, 29, 31, 32-34, 33, 35, 36/2, 36, 37, 38, 39, 40, 41/1, 41, 43, 44, 44/1, 45, 46/1, 46, 47, 48, 49, 50, 50/1, 50/2, 51, 52, 53, 55, 57, 59, 61, 63, 65, 67, 67/1, 69, 69/1, 71, 72, 73, 75, 76, 77/1, 77, 79, 81, 83, 85-87, 87, 89, 91, 93, 95, 97, 99, 101, 105, 105/1, 107, 109, 111, 115, 117, 119, 153"
6,I,Черкаська міська філія,м.Черкаси,І.Бойка,"3, 3/1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 14/1, 16, 17, 18, 19/1, 19, 20, 21, 22, 23, 25, 27, 29, 31, 33, 35, 37/1, 37, 39, 41, 43, 45, 47, 49, 51, 53, 55а, 55, 57/1, 57"
6,I,Черкаська міська філія,м.Черкаси,Авіаторів Касяненків,"1/1, 1, 2, 3, 4, 5, 5/2, 7"
6,I,Черкаська міська філія,м.Черкаси,Василицька,13
6,I,Черкаська міська філія,м.Черкаси,С. Волкова,25
6,I,Черкаська міська філія,м.Черкаси,Глібова,"1, 1/2, 3/1, 3, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18, 19"
6,I,Черкаська міська філія,м.Черкаси,Горіхова,1-54
6,I,Черкаська міська філія,м.Черкаси,Землеупорядна,"17, 19, 40"
6,I,Черкаська міська філія,м.Черкаси,Зоряна,4
6,I,Черкаська міська філія,м.Черкаси,Калинова,5-12
6,I,Черкаська міська філія,м.Черкаси,Канівська,"1, 3, 5, 7/1, 7"
6,I,Черкаська міська філія,м.Черкаси,Вікентія Хвойки,"2/1, 3, 5, 5А, 8"
6,I,Черкаська міська філія,м.Черкаси,Кириченка,"1, 3, 3/2, 4, 5, 7"
6,I,Черкаська міська філія,м.Черкаси,Юрія Тютюнника,1-37
6,I,Черкаська міська філія,м.Черкаси,Лісова,1
6,I,Черкаська міська філія,м.Черкаси,Мальовнича,1-22
6,I,Черкаська міська філія,м.Черкаси,Набережна,1-152
6,I,Черкаська міська філія,м.Черкаси,Поліська,1-19
6,I,Черкаська міська філія,м.Черкаси,Піддубного І.,2-16
6,I,Черкаська міська філія,м.Черкаси,Рибалко,1-42
6,I,Черкаська міська філія,м.Черкаси,Свидівоцька,2-20
6,I,Черкаська міська філія,м.Черкаси,Сержанта Волкова,1-161
6,I,Черкаська міська філія,м.Черкаси,Сонячна,"5, 7, 9, 11, 16/2, 16/1, 20"
6,I,Черкаська міська філія,м.Черкаси,Ярмаркова,2-17
6,I,Черкаська міська філія,м.Черкаси,Бабанського,2
6,I,Черкаська міська філія,м.Черкаси,Гайдамацький,3-17
6,I,Черкаська міська філія,м.Черкаси,Спортивний,4-20
6,I,Черкаська міська філія,м.Черкаси,Тихий,"2/1, 6, 8, 10"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"261/1, 261/2, 261/3, 302"
6,I,Черкаська міська філія,м.Черкаси,Благовісна,"142, 144, 148, 166, 173, 181, 189, 193, 195, 213, 215"
6,I,Черкаська міська філія,м.Черкаси,Святотроїцька,"55, 69, 71, 73, 94"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"219, 234"
6,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,"49, 61"
6,I,Черкаська міська філія,м.Черкаси,б-р. Шевченка,"218, 220, 222, 224"
6,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,47
6,I,Черкаська міська філія,м.Черкаси,Дашковича,"30, 34"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"251, 253, 255"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"269, 271, 273, 273/1, 273/3, 275"
6,I,Черкаська міська філія,м.Черкаси,Симоненка,"3, 7"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"36, 38, 40"
6,I,Черкаська міська філія,м.Черкаси,бул.Шевченка,"224, 234, 242, 242/1, 244, 244/1"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"262, 266, 281, 283"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"31, 33, 41"
6,I,Черкаська міська філія,м.Черкаси,б-р. Шевченка,"264, 266, 268, 270, 272, 286"
6,I,Черкаська міська філія,м.Черкаси,Небесної Сотні,"41, 45, 55"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"268, 301, 305"
6,I,Черкаська міська філія,м.Черкаси,Митницька,"18, 20"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,185
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"276, 278, 288, 290"
6,I,Черкаська міська філія,м.Черкаси,Максима Залізняка,1
6,I,Черкаська міська філія,м.Черкаси,Митницька,"52, 54, 56, 58, 60, 61, 62, 64, 66"
6,I,Черкаська міська філія,м.Черкаси,Небесної Сотні,"61, 63, 69, 71, 77, 79, 81, 83, 85, 87, 89, 91, 145"
6,I,Черкаська міська філія,м.Черкаси,Свято-Макаріївська,"42, 46, 48, 50, 52, 54, 56, 58, 62, 64, 68, 72, 123, 125, 127, 133, 135, 143, 145, 147, 149, 153, 157"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"67, 69, 71, 73"
6,I,Черкаська міська філія,м.Черкаси,Архітектурний,"3-6, 8, 10, 12, 14-18, 20, 22, 24"
6,I,Черкаська міська філія,м.Черкаси,Петра Болбочана (Ушакова),1-17
6,I,Черкаська міська філія,м.Черкаси,Поліграфічний,12-38
6,I,Черкаська міська філія,м.Черкаси,Федора Матушевського,1-12
6,I,Черкаська міська філія,м.Черкаси,Гетьмана Сагайдачного,12
6,I,Черкаська міська філія,м.Черкаси,Надпільна,212
6,I,Черкаська міська філія,м.Черкаси,Привокзальна,1
6,I,Черкаська міська філія,м.Черкаси,Дашковича,"24, 25, 26, 27, 29, 29/1"
6,I,Черкаська міська філія,м.Черкаси,Лазарєва,"2, 4, 6, 6/1"
6,I,Черкаська міська філія,м.Черкаси,Хрещатик,"190, 200"
6,I,Черкаська міська філія,м.Черкаси,Шевченка,"187, 195, 195/1, 197, 205, 263"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"250, 258, 270, 274, 274/1, 278, 288, 290, 290/1"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"39, 42, 42/3, 44, 44/1, 44/2, 46, 52, 53, 58, 60, 62, 64, 66"
6,I,Черкаська міська філія,м.Черкаси,Благовісна,"255, 277, 279, 281"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"246, 250, 258"
6,I,Черкаська міська філія,м.Черкаси,Євгенія Кухарця,"13, 32, 34, 36, 38, 40, 42"
6,I,Черкаська міська філія,м.Черкаси,Максима Залізняка,"2, 3, 10, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 32, 34"
6,I,Черкаська міська філія,м.Черкаси,Надпільна,"226, 228, 285"
6,I,Черкаська міська філія,м.Черкаси,Садова,"23, 25, 44, 46"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"76, 78"
6,I,Черкаська міська філія,м.Черкаси,Дашковича,"39, 41, 62, 66, 76, 78"
6,I,Черкаська міська філія,м.Черкаси,Благовісна,"172, 173, 174, 176, 180, 225, 237"
6,I,Черкаська міська філія,м.Черкаси,Гетьмана Сагайдачного,"2, 3, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31"
6,I,Черкаська міська філія,м.Черкаси,Гоголя,"246, 250, 258"
6,I,Черкаська міська філія,м.Черкаси,Євгенія Кухарця,"13, 32, 34, 36, 38, 40, 42"
6,I,Черкаська міська філія,м.Черкаси,Максима Залізняка,"2, 3, 10, 12, 13, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30, 32, 34"
6,I,Черкаська міська філія,м.Черкаси,Надпільна,"226, 228, 285"
6,I,Черкаська міська філія,м.Черкаси,Садова,"23, 25, 44, 46"
6,I,Черкаська міська філія,м.Черкаси,Смілянська,"76, 78"
6,I,Черкаська міська філія,м.Черкаси,Дашковича,"39, 41, 62, 66, 76, 78"
1,I,Городищенська філія,с.В'язівок,Покровська,
1,I,Городищенська філія,с.В'язівок,Затишна,
1,I,Городищенська філія,с.В'язівок,Шевченка,
1,I,Городищенська філія,с.В'язівок,Заводянська,
1,I,Городищенська філія,с.В'язівок,Незалежна,
1,I,Городищенська філія,с.В'язівок,Козацька,
1,I,Городищенська філія,с.В'язівок,Садова,
1,I,Городищенська філія,с.В'язівок,Симиренка,
1,I,Городищенська філія,с.В'язівок,Корсунська,
1,I,Городищенська філія,с.В'язівок,Шкільна,
1,I,Городищенська філія,с.В'язівок,Перемоги,
1,I,Городищенська філія,с.В'язівок,Привітна,
1,I,Городищенська філія,с.В'язівок,Гоголя,
1,I,Городищенська філія,с.В'язівок,Центральна,
1,I,Городищенська філія,с.В'язівок,Миру,
1,I,Городищенська філія,с.В'язівок,Вишнева,
1,I,Городищенська філія,с.В'язівок,1Травня,
1,I,Городищенська філія,с.В'язівок,Польова,
1,I,Городищенська філія,с.В'язівок,Франка,
1,I,Городищенська філія,с.В'язівок,Вільна,
1,I,Городищенська філія,с.В'язівок,В.Кучера,
1,I,Городищенська філія,с.Хлистунівка,
1,I,Городищенська філія,с.Ксаверово,
1,I,Городищенська філія,с.Б.Орловецька,
1,I,Городищенська філія,с.Калинівка,
1,I,Городищенська філія,смт. Цвіткове,
1,I,Городищенська філія,с.Орловець,
1,I,Городищенська філія,м.Городище,Холодноярська,
1,I,Городищенська філія,с.Воронівка,
1,I,Городищенська філія,с. В'язівок,Шкільна,
1,I,Городищенська філія,с. В'язівок,Володимира Кучера,
1,I,Городищенська філія,с. В'язівок,Вишнева,
1,I,Городищенська філія,с. В'язівок,Чапаєва,
1,I,Городищенська філія,с. В'язівок,Ярова,
1,I,Городищенська філія,с. В'язівок,Соборна,
1,I,Городищенська філія,с. В'язівок,Героїв Чорнобиля,
1,I,Городищенська філія,с. В'язівок,Підгірна,
1,I,Городищенська філія,с. В'язівок,Вербна,
1,I,Городищенська філія,с. В'язівок,Липова,
1,I,Городищенська філія,с. В'язівок,Озеона,
1,I,Городищенська філія,с. В'язівок,Мічуріна,
1,I,Городищенська філія,с. В'язівок,Набережна,
1,I,Драбівська філія,с. Золотоношка,Горького,частково
1,I,Драбівська філія,с. Золотоношка,Івана Лисенка,частково
1,I,Драбівська філія,с. Золотоношка,Коцюбинського,частково
1,I,Драбівська філія,с. Криштопівка,Першотравнева,частково
1,I,Драбівська філія,с.Андріївка,
1,I,Драбівська філія,с.Вишневе,
1,I,Драбівська філія,с.Гречанівка,
1,I,Драбівська філія,с.Мировичі,
1,I,Драбівська філія,с.Ковалівка,
1,I,Драбівська філія,с.Коломиці,Набережна,частково
1,I,Драбівська філія,с.Коломиці,Соборна,частково
1,I,Драбівська філія,с.Коломиці,Чайковського,частково
1,I,Драбівська філія,с.Коломиці,Шевченка,частково
1,I,Драбівська філія,с.Коломиці,Чумацька,частково
1,I,Драбівська філія,с.Кононівка,
1,I,Драбівська філія,с.Мойсівка,
1,I,Драбівська філія,с.Погреби,Гагаріна,частково
1,I,Драбівська філія,с.Погреби,Набережна,частково
1,I,Драбівська філія,с.Погреби,Садова,частково
1,I,Драбівська філія,с.Погреби,Чорновола,частково
1,I,Драбівська філія,с.Погреби,Шевченка,частково
1,I,Драбівська філія,с.Погреби,Садовий,частково
1,I,Драбівська філія,с.Семенівка,
1,I,Драбівська філія,с.Шрамківка,
1,I,Драбівська філія,с.Яворівка,
1,I,Драбівська філія,х.Гай,
1,I,Драбівська філія,х.Чумгак,
1,I,Драбівська філія,с.Привтінє,
1,I,Драбівська філія,с.Бирлівка,
1,I,Драбівська філія,с.Демки,
1,I,Драбівська філія,с.Золотоношка,Горького,частково
1,I,Драбівська філія,с.Золотоношка,Короленка,частково
1,I,Драбівська філія,с.Золотоношка,Шевченка,частково
1,I,Драбівська філія,с. Осавульське,
1,I,Драбівська філія,с. Первомайщина,
1,I,Драбівська філія,с. Нехайки,Шевченка,частково
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Ювілейна,"1, 2, 2a, 4, 4a, 4б, 6, 6a, 6в, 7, 9, 11, 13, 17, 21"
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Миру,"1, 2, 3, 4, 6"
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Незалежності,"3, 5, 7, 9, 30, 32, 34"
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Євгена Іванченка,"1, 1a, 3"
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Будівельників,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Леонтовича,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Короленка,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Одеська,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Січова,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Березова,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Михайла Грушевського,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Радісна,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Володимира Сосюри,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Літня,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Залізнична,"97, 101"
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Козацька,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Шкільна,
1,I,ВСП Звенигородські ЕМ,м.Багачеве,Паркова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Дружби,"16, 18, 22, 26"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Дружня,6
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Євгена Іванченка,"1, 14/1"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Миру,"5, 7, 7/a, 9, 9/a, 9/б, 10, 12, 14, 18, 22, 24, 26/a"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Франка,"7, 8, 9, 11, 12, 13, 14, 15"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Богдана Мороза,16
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Вокзальна,"23, 24, 25, 26, 27"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Героїв-Чорнобильців,1-88
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Захисників України,"10-41"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Зоряна,"1, 2, 3/a, 4, 6, 9, 11, 13, 15, 17, 20, 30"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,С. Гризла,"1, 2, 3, 4"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Сонячна,"26, 28"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Ювілейна,"1, 1a, 1д, 7, 9, 11, 12, 12в, 13, 13a, 17, 17a, 21"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Залізнична,"97, 101"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Скоропадського,4
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Незалежності,"19, 21, 22, 25, 25/1"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Волонтерська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Вячеслава Чорновола,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Юрківська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Трипільська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Леся Курбаса,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Небесної Сотні,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Уманська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Холодноярська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Устима Кармелюка,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Лосєвої,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Польова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Степова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Кривошеї,"1, 3, 5, 7"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Звенигородська,парні
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Новобазарна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Безіменна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Воїнів інтернаціоналістів,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Транспортна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Богдана Морозова,інші
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Остапа Вишні,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Романа Шухевича,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Народна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Варшавська,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Миколи Гамалія,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Дніпропетровський,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Жуковського,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Звенигородський,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Садова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Радісна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Шполка,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Березова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Шкільна,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Гоголя,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Василя Стуса,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Василя Симоненка,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Лисенка,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Матросова,
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Євгена Іванченка,"4, 6, 7, 8, 9, 10, 11, 12, 15, 17, 18, 19, 20, 22, 26, 26а"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Франка,"17, 19"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Вокзальна,73-85
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Захисників України,"47, 48, 54"
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Залізнична,непарні крім 97,101
1,I,ВСП Звенигородські ЕМ,м. Багачеве,Дружби,"1, 3, 5, 11, 13, 15, 15а, 17, 19, 21, 23, 25, 27"
1,I,Золотоніські ЕМ,с.Гельмязів,Садова,
1,I,Золотоніські ЕМ,с.Гельмязів,Соборна,
1,I,Золотоніські ЕМ,с.Гельмязів,Горелова,
1,I,Золотоніські ЕМ,с.Гельмязів,Котляревського,
1,I,Золотоніські ЕМ,с.Гельмязів,Скляренка,
1,I,Золотоніські ЕМ,с.Гельмязів,Горєлова,
1,I,Золотоніські ЕМ,с.Гельмязів,Старокиївська,
1,I,Золотоніські ЕМ,с.Гельмязів,Корольова,
1,I,Золотоніські ЕМ,с.Гельмязів,Гоголя,
1,I,Золотоніські ЕМ,с.Гельмязів,1-й Котляревського,
1,I,Золотоніські ЕМ,с.Гельмязів,Героя І.Чорного,
1,I,Золотоніські ЕМ,с.Гельмязів,Захисників України,
1,I,Золотоніські ЕМ,с.Гельмязів,Троїцька,
1,I,Золотоніські ЕМ,с.Гельмязів,Жовтнева,
1,I,Золотоніські ЕМ,с.Гельмязів,Вишневий,
1,I,Золотоніські ЕМ,с.Гельмязів,Мічуріна,
1,I,Золотоніські ЕМ,с.Гельмязів,Миру,
1,I,Золотоніські ЕМ,с.Гельмязів,Театральна,
1,I,Золотоніські ЕМ,с.Гельмязів,Центральна,
1,I,Золотоніські ЕМ,с.Гельмязів,Козацька,
1,I,Золотоніські ЕМ,с.Гельмязів,Сковороди,
1,I,Золотоніські ЕМ,с.Гельмязів,Миру,
1,I,Золотоніські ЕМ,с.Гельмязів,Перемоги,
1,I,Золотоніські ЕМ,с.Гельмязів,Шевченка,
1,I,Золотоніські ЕМ,с.Гельмязів,Енергетиків,
1,I,Золотоніські ЕМ,с.Гельмязів,Кобзаря,
1,I,Золотоніські ЕМ,с.Гельмязів,Калинова,
1,I,Золотоніські ЕМ,с.Гельмязів,Затишний,
1,I,Золотоніські ЕМ,с.Гельмязів,Круглий,
1,I,Золотоніські ЕМ,с.Гельмязів,Молодіжна,
1,I,Золотоніські ЕМ,с.Гельмязів,23 Вересня,
1,I,Золотоніські ЕМ,с.Гельмязів,Андрієнка М.К.,
1,I,Золотоніські ЕМ,с.Гельмязів,Новоселівська,
1,I,Золотоніські ЕМ,с.Гельмязів,Лугова,
1,I,Золотоніські ЕМ,с.Гельмязів,Луговий,
1,I,Золотоніські ЕМ,с.Гельмязів,Благовісна,
1,I,Золотоніські ЕМ,с.Гельмязів,Лісова,
1,I,Золотоніські ЕМ,с.Гельмязів,Ілляшенка,
1,I,Золотоніські ЕМ,с.Гельмязів,Виноградна,
1,I,Золотоніські ЕМ,с.Гельмязів,Антона Пухтинського,
1,I,Золотоніські ЕМ,с.Гельмязів,Старокиївський,
1,I,Золотоніські ЕМ,м.Золотоноша,Павла Чубинського,
1,I,Золотоніські ЕМ,м.Золотоноша,Шамо,
1,I,Золотоніські ЕМ,м.Золотоноша,Січових Стрільців,
1,I,Золотоніські ЕМ,м.Золотоноша,Підгірна,
1,I,Золотоніські ЕМ,м.Золотоноша,Перемоги,
1,I,Золотоніські ЕМ,м.Золотоноша,Баха,
1,I,Золотоніські ЕМ,м.Золотоноша,Молодіжна,
1,I,Золотоніські ЕМ,м.Золотоноша,Північна,
1,I,Золотоніські ЕМ,м.Золотоноша,Іллі Шульги,
1,I,Золотоніські ЕМ,м.Золотоноша,Монастирська,
1,I,Золотоніські ЕМ,м.Золотоноша,Катерини Полатайло,
1,I,Золотоніські ЕМ,м.Золотоноша,2-й Шота Руставелі,
1,I,Золотоніські ЕМ,м.Золотоноша,Тиха,
1,I,Золотоніські ЕМ,м.Золотоноша,Леся Курбаса,
1,I,Золотоніські ЕМ,м.Золотоноша,Польовий проїзд,
1,I,Золотоніські ЕМ,м.Золотоноша,1-й Підгірний,
1,I,Золотоніські ЕМ,м.Золотоноша,Героїв Крут,
1,I,Золотоніські ЕМ,м.Золотоноша,Ново-Польовий,
1,I,Золотоніські ЕМ,м.Золотоноша,Вікентія Хвойки,
1,I,Золотоніські ЕМ,м.Золотоноша,Антипівська,
1,I,Золотоніські ЕМ,м.Золотоноша,Павла Алепського,
1,I,Золотоніські ЕМ,м.Золотоноша,Миру,
1,I,Золотоніські ЕМ,с.Бакаївка,Бакаївська,
1,I,Золотоніські ЕМ,с.Бакаївка,Шевченка,
1,I,Золотоніські ЕМ,с.Бакаївка,Лугова,
1,I,Золотоніські ЕМ,м.Золотоноша,Богодухівська,
1,I,Золотоніські ЕМ,м.Золотоноша,Олександра Богомазова,
1,I,Золотоніські ЕМ,м.Золотоноша,Соборна,
1,I,Золотоніські ЕМ,м.Золотоноша,Черкаська,
1,I,Золотоніські ЕМ,м.Золотоноша,Шевченка,
1,I,Золотоніські ЕМ,м.Золотоноша,Незалежності,
1,I,Золотоніські ЕМ,м.Золотоноша,Благовіщенська,
1,I,Золотоніські ЕМ,м.Золотоноша,1-й Благовіщенський,
1,I,Золотоніські ЕМ,м.Золотоноша,Січова,
1,I,Золотоніські ЕМ,м.Золотоноша,Захисників України,
1,I,Золотоніські ЕМ,м.Золотоноша,Старобазарна,
1,I,Золотоніські ЕМ,м.Золотоноша,Водопійна,
1,I,Золотоніські ЕМ,м.Золотоноша,Сагайдачного,
1,I,Золотоніські ЕМ,м.Золотоноша,Миколаївська,
1,I,Золотоніські ЕМ,м.Золотоноша,Струнківська,
1,I,Золотоніські ЕМ,м.Золотоноша,Братів Касяненків,
1,I,Золотоніські ЕМ,м.Золотоноша,Марії Примаченко,
1,I,Золотоніські ЕМ,м.Золотоноша,Сосюри,
1,I,Золотоніські ЕМ,м.Золотоноша,Колективна,
1,I,Золотоніські ЕМ,м.Золотоноша,Дмитра Проки,
1,I,Золотоніські ЕМ,м.Золотоноша,Східна,
1,I,Золотоніські ЕМ,м.Золотоноша,Рєпіна,
1,I,Золотоніські ЕМ,м.Золотоноша,Грушевського,
1,I,Золотоніські ЕМ,м.Золотоноша,Гоголя,
1,I,Золотоніські ЕМ,м.Золотоноша,Степана Бандери,
1,I,Золотоніські ЕМ,м.Золотоноша,Воїнів- Миротворців,
1,I,Золотоніські ЕМ,м.Золотоноша,Заплавна,
1,I,Золотоніські ЕМ,м.Золотоноша,Зозулівська,
1,I,Золотоніські ЕМ,м.Золотоноша,Партизанська,
1,I,Золотоніські ЕМ,м.Золотоноша,Вишнева,
1,I,Золотоніські ЕМ,м.Золотоноша,Шефський,
1,I,Золотоніські ЕМ,м.Золотоноша,Баранникова,
1,I,Золотоніські ЕМ,м.Золотоноша,2-й Спартаківський,
1,I,Золотоніські ЕМ,м.Золотоноша,Іподромна,
1,I,Золотоніські ЕМ,м.Золотоноша,Театральний проїзд,
1,I,Золотоніські ЕМ,м.Золотоноша,Спартаківська,
1,I,Золотоніські ЕМ,м.Золотоноша,1-й Спартаківський,
1,I,Золотоніські ЕМ,м.Золотоноша,Терещенка,
1,I,Золотоніські ЕМ,м.Золотоноша,Костюковського,
1,I,Золотоніські ЕМ,м.Золотоноша,Валерія Лобановського,
1,I,Золотоніські ЕМ,м.Золотоноша,Спортивна,
1,I,Золотоніські ЕМ,м.Золотоноша,1-й Іподромний,
1,I,Золотоніські ЕМ,м.Золотоноша,Запорізька,
1,I,Золотоніські ЕМ,Бубнівська Слобідка,Велика,
1,I,Золотоніські ЕМ,Бубнівська Слобідка,Фесуна А.І.,
1,I,Золотоніські ЕМ,Нова Гребля,І Миру,
1,I,Золотоніські ЕМ,Нова Гребля,Садова,
1,I,Золотоніські ЕМ,Нова Гребля,Миру,
1,I,Золотоніські ЕМ,Нова Гребля,ІІ Миру,
1,I,Золотоніські ЕМ,Нова Гребля,2-й Леніна,
1,I,Золотоніські ЕМ,Нова Гребля,Шевченка,
1,I,Золотоніські ЕМ,Нова Гребля,Театральна,
1,I,Золотоніські ЕМ,Нова Гребля,Польова,
1,I,Золотоніські ЕМ,Нова Гребля,Вишнева,
1,I,Золотоніські ЕМ,Шабельники,Лісовий,
1,I,Золотоніські ЕМ,Шабельники,Незалежності,
1,I,Золотоніські ЕМ,Шабельники,Богдана Хмельницького,
1,I,Золотоніські ЕМ,Шабельники,Першотравнева,
1,I,Золотоніські ЕМ,Шабельники,Новоселівський,
1,I,Золотоніські ЕМ,Шабельники,Шевченка,
1,I,Золотоніські ЕМ,Шабельники,Котляревського,
1,I,Золотоніські ЕМ,Шабельники,Жовтнева,
1,I,Золотоніські ЕМ,Шабельники,Пугачова,
1,I,Кам'янська філія,с.Телепино,Шевченка,
1,I,Кам'янська філія,с.Телепино,Степова,
1,I,Кам'янська філія,с.Телепино,Миру,
1,I,Кам'янська філія,с.Телепино,Центральний,
1,I,Кам'янська філія,с.Телепино,Молодіжна,
1,I,Кам'янська філія,с.Телепино,Соборна,
1,I,Кам'янська філія,с.Телепино,Березівська,
1,I,Кам'янська філія,с.Телепино,Герасимівська,
1,I,Кам'янська філія,с.Телепино,Садова,
1,I,Кам'янська філія,с.Телепино,Козацька,
1,I,Кам'янська філія,с.Телепино,Вишнева,
1,I,Кам'янська філія,с.Телепино,Польова,
1,I,Кам'янська філія,с.Телепино,Центральна,75-137
1,I,Кам'янська філія,с.Баландино,
1,I,Кам'янська філія,с.Коханівка,
1,I,Кам'янська філія,с.Олянино,
1,I,Кам'янська філія,с.Лузанівка,
1,I,Кам'янська філія,с.Катеринівка,
1,I,Кам'янська філія,с.Пляківка,
1,I,Кам'янська філія,с.Ревівка,
1,I,Кам'янська філія,с.Вербівка,
1,I,Кам'янська філія,с.Лебедівка,
1,I,Кам'янська філія,с.Копійчино,
1,I,Кам'янська філія,с.Ярове,
1,I,Кам'янська філія,м.Кам'янка,Шкільна,
1,I,Кам'янська філія,м.Кам'янка,Войцехівського,
1,I,Кам'янська філія,м.Кам'янка,Івана Мазепи,
1,I,Кам'янська філія,м.Кам'янка,Тясминська,
1,I,Кам'янська філія,м.Кам'янка,П.Харченка,
1,I,Кам'янська філія,м.Кам'янка,Коцюбинського,
1,I,Кам'янська філія,м.Кам'янка,Єдності,
1,I,Кам'янська філія,м.Кам'янка,Селищна,
1,I,Кам'янська філія,м.Кам'янка,Воїнів Азову,
1,I,Кам'янська філія,м.Кам'янка,Затишна,
1,I,Кам'янська філія,м.Кам'янка,Травнева,
1,I,Кам'янська філія,м.Кам'янка,Воїнів Азову,
1,I,Кам'янська філія,м.Кам'янка,Берегова,
1,I,Кам'янська філія,м.Кам'янка,Курноса,
1,I,Кам'янська філія,м.Кам'янка,Павла Скоропадського,
1,I,Кам'янська філія,м.Кам'янка,Лесі Українки,
1,I,Кам'янська філія,м.Кам'янка,Затишна,
1,I,Кам'янська філія,м.Кам'янка,Південна,
1,I,Кам'янська філія,м.Кам'янка,Різдвяна,
1,I,Кам'янська філія,м.Кам'янка,Зарічна,
1,I,Кам'янська філія,м.Кам'янка,Волонтерська,
1,I,Кам'янська філія,м.Кам'янка,Залізнична,
1,I,Кам'янська філія,м.Кам'янка,Дружби,
1,I,Кам'янська філія,м.Кам'янка,Василя Симоненка,
1,I,Кам'янська філія,м.Кам'янка,Берегова,
1,I,Кам'янська філія,м.Кам'янка,Залізнична,
1,I,Корсунь-Шевченківська філія,с.Саморідня,
1,I,Корсунь-Шевченківська філія,с.Виграїв,
1,I,Корсунь-Шевченківська філія,с.Нехворощ,
1,I,Корсунь-Шевченківська філія,с.Пішки,
1,I,Корсунь-Шевченківська філія,с.Моринці,
1,I,Корсунь-Шевченківська філія,с.Ситники,
1,I,Корсунь-Шевченківська філія,с.Сотники,
1,I,Корсунь-Шевченківська філія,с.Киченці,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Віталія Перехреста,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Берегова,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Вишнева,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Грушевського,3-47
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Дяченка,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Каштанова,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Кооперативна,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Костомарова,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Рябошапки,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Зарічна,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Сонячна,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Г.Гуляницького,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Я.Мудрого,"112-390 (парні)"
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Я.Мудрого,"261-443 (непарні)"
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Піщана,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Степова,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Крута,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Урожайна,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Федоренка,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Василя Симиренка,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Гарбузинська,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Щедра,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Тиха,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Г.Гаврасієнко,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Г.Гуляницького,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Степовий,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Уколова,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Береговий,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Тупий,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Крутий,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,М.Вернигори,
1,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Кооперативний,
1,I,Смілянські ЕМ,м. Сміла,Абрикосова,1-23
1,I,Смілянські ЕМ,м. Сміла,Абрикосова,25
1,I,Смілянські ЕМ,м. Сміла,Б.Хмельницького,10-39
1,I,Смілянські ЕМ,м. Сміла,Баха,4-13
1,I,Смілянські ЕМ,м. Сміла,Берегова,1-30
1,I,Смілянські ЕМ,м. Сміла,Скробута,1-23
1,I,Смілянські ЕМ,м. Сміла,Будівельників,3-21
1,I,Смілянські ЕМ,м. Сміла,Весняна,1-13
1,I,Смілянські ЕМ,м. Сміла,Героїв Крут,3-23
1,I,Смілянські ЕМ,м. Сміла,Глібова,7-68
1,I,Смілянські ЕМ,м. Сміла,Григорія Сковороди,1-23
1,I,Смілянські ЕМ,м. Сміла,Чорних Запорожців,1-30
1,I,Смілянські ЕМ,м. Сміла,Дружби,1-23
1,I,Смілянські ЕМ,м. Сміла,Росяна,2-18
1,I,Смілянські ЕМ,м. Сміла,Катерини Білокур,1-122
1,I,Смілянські ЕМ,м. Сміла,Затишна,2-23/будка
1,I,Смілянські ЕМ,м. Сміла,Захисників України,35-76
1,I,Смілянські ЕМ,м. Сміла,Мазепи,1-128
1,I,Смілянські ЕМ,м. Сміла,Калинова,1-9
1,I,Смілянські ЕМ,м. Сміла,Марії Примаченко,3-17
1,I,Смілянські ЕМ,м. Сміла,Ковалевської,3-30/а
1,I,Смілянські ЕМ,м. Сміла,Котляревського,2-70
1,I,Смілянські ЕМ,м. Сміла,Луганська,7-14
1,I,Смілянські ЕМ,м. Сміла,Лугова,
1,I,Смілянські ЕМ,м. Сміла,Кармелюка,1-68
1,I,Смілянські ЕМ,м. Сміла,Каштанова,4-31
1,I,Смілянські ЕМ,м. Сміла,Клубна,5-37
1,I,Смілянські ЕМ,м. Сміла,Львівська,2-42
1,I,Смілянські ЕМ,м. Сміла,Миру,1-40
1,I,Смілянські ЕМ,м. Сміла,Молодіжна,1-45/а
1,I,Смілянські ЕМ,м. Сміла,Олімпійська,3-18
1,I,Смілянські ЕМ,м. Сміла,Переяславська,1-40
1,I,Смілянські ЕМ,м. Сміла,Першотравнева,1-112
1,I,Смілянські ЕМ,м. Сміла,Пирогова,2-38
1,I,Смілянські ЕМ,м. Сміла,Болбочана,1-30
1,I,Смілянські ЕМ,м. Сміла,Праці,1-39
1,I,Смілянські ЕМ,м. Сміла,Рилеєва,1-37
1,I,Смілянські ЕМ,м. Сміла,Станіславського,1-65
1,I,Смілянські ЕМ,м. Сміла,Стеценко,1-20
1,I,Смілянські ЕМ,м. Сміла,Сурикова,1-64
1,I,Смілянські ЕМ,м. Сміла,Сонячна,1-15
1,I,Смілянські ЕМ,м. Сміла,Ціолковського,1-47
1,I,Смілянські ЕМ,м. Сміла,Ювілейна,4-26
1,I,Смілянські ЕМ,м. Сміла,Баха,1-15
1,I,Смілянські ЕМ,м. Сміла,Береговий,1-12
1,I,Смілянські ЕМ,м. Сміла,Богдана Скробута,1-18
1,I,Смілянські ЕМ,м. Сміла,Глібова,1-10
1,I,Смілянські ЕМ,м. Сміла,Дружби,1-10
1,I,Смілянські ЕМ,м. Сміла,Жуковського,2-4
1,I,Смілянські ЕМ,м. Сміла,Кармелюка,1-22/а
1,I,Смілянські ЕМ,м. Сміла,Ковалевської,1-27
1,I,Смілянські ЕМ,м. Сміла,Котляревського,2-26
1,I,Смілянські ЕМ,м. Сміла,Бикова,3-31
1,I,Смілянські ЕМ,м. Сміла,Львівський,2-21
1,I,Смілянські ЕМ,м. Сміла,Переяславський,1-16
1,I,Смілянські ЕМ,м. Сміла,Праці,1-19
1,I,Смілянські ЕМ,м. Сміла,Робочий,1-13
1,I,Смілянські ЕМ,м. Сміла,Робочий,2/а
1,I,Смілянські ЕМ,м. Сміла,Станіславського,2-16
1,I,Смілянські ЕМ,м. Сміла,Івана Сірка,1
1,I,Смілянські ЕМ,м. Сміла,Івана Сірка,53
1,I,Смілянські ЕМ,м. Сміла,Івана Сірка,55
1,I,Смілянські ЕМ,м. Сміла,Канарського,14-29
1,I,Смілянські ЕМ,м. Сміла,Незалежності,22-36
1,I,Смілянські ЕМ,м. Сміла,Міщенка,2-33
1,I,Смілянські ЕМ,м. Сміла,Паторжинського,3-20
1,I,Смілянські ЕМ,м. Сміла,Севастопольська,1-36
1,I,Смілянські ЕМ,м. Сміла,Софіївська,4-33
1,I,Смілянські ЕМ,м. Сміла,Юрія Кондратюка,1-38
1,I,Смілянські ЕМ,м. Сміла,отаманів Соколовських,3-17
1,I,Смілянські ЕМ,м. Сміла,Юрія Кондратюка,2-12
1,I,Смілянські ЕМ,м. Сміла,Гетьманська,1-23
1,I,Смілянські ЕМ,м. Сміла,Космічна,1-31
1,I,Смілянські ЕМ,м. Сміла,Максима Величка,66-109
1,I,Смілянські ЕМ,м. Сміла,Одеська,2/1
1,I,Смілянські ЕМ,м. Сміла,Одеська,19
1,I,Смілянські ЕМ,м. Сміла,Одеська,23
1,I,Смілянські ЕМ,м. Сміла,Українська,"1Г, 1а, 1"
1,I,Смілянські ЕМ,м. Сміла,осавула Василя Бурки,2-26/а
1,I,Смілянські ЕМ,м. Сміла,Незалежності,"34, 36/1"
1,I,Смілянські ЕМ,м. Сміла,Севастопольська,54
1,I,Смілянські ЕМ,м. Сміла,Пилипа Орлика,3
1,I,Смілянські ЕМ,м. Сміла,Соборна,94-105
1,I,Смілянські ЕМ,м. Сміла,Івана Сірка,14-53
1,I,Смілянські ЕМ,м. Сміла,Канарського,1-15
1,I,Смілянські ЕМ,м. Сміла,Кузнєчна,"9, 14, 16"
1,I,Смілянські ЕМ,м. Сміла,Пилипа Орлика,4-21
1,I,Смілянські ЕМ,м. Сміла,Севастопольська,37а-54
1,I,Смілянські ЕМ,м. Сміла,Соборна,"96, 98, 106а"
1,I,Смілянські ЕМ,м. Сміла,Типографська,11
1,I,Смілянські ЕМ,м. Сміла,9 Березня,1-24
1,I,Смілянські ЕМ,м. Сміла,Гречківська,4-30
1,I,Смілянські ЕМ,м. Сміла,Одеська,2
1,I,Смілянські ЕМ,м. Сміла,9 Березня,5а
1,I,Смілянські ЕМ,м. Сміла,Владислава Синчука,1-23
1,I,Смілянські ЕМ,м. Сміла,Гоголя,2-30
1,I,Смілянські ЕМ,м. Сміла,Запорізька,"1, 3"
1,I,Смілянські ЕМ,м. Сміла,Одеська,3-17
1,I,Смілянські ЕМ,м. Сміла,Осіння,2-21
1,I,Смілянські ЕМ,м. Сміла,Українська,5/а-66
1,I,Смілянські ЕМ,м. Сміла,Шота Руставелі,1
1,I,Смілянські ЕМ,м. Сміла,отамана Івана Підкови,1-24
1,I,Смілянські ЕМ,м. Сміла,Одеський,34
1,I,Смілянські ЕМ,м. Сміла,Севастопольська,"15А, 17"
1,I,Смілянські ЕМ,м. Сміла,Незалежності,"22, 34, 34/1, 34/2"
1,I,Смілянське філія,с.Ташлик,
1,I,Смілянське філія,с.Куцівка,
1,I,Смілянське філія,с.Самгородок,
1,I,Смілянське філія,с.Макіївка,
1,I,Смілянське філія,с.Б.Макіївка,
1,I,Смілянське філія,с.Сердюківка,
1,I,Смілянське філія,с.Пастирське,
1,I,Смілянське філія,х-р. Богуново,
1,I,Смілянське філія,с.Лузанівка,
1,I,Смілянське філія,х-р Богданово,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Центральна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Вербна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Спартака,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Гоголя,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Заозерянська,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Старобірська,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Садова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Зелена,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Семеренко,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Героя Небелиці,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Святкова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Покровська,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Вишневий,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Березнева,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Бузковий,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Паркова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,І.Сльоти,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Кобзаря,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Л.Українки,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Яблунева,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Соснова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Травнева,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Райдукна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Медова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Л.Українки,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Різдвяна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Чорновола,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Франка,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Павлюка,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Євгена Ярославського,
1,I,ВСП Черкаські ЕМ,хутір Хижняки,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Шевченко,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Острівна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Соборна,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Паркова,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Василя Симоненка,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Яблунева,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Затишний,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Василя Симоненка,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Осінній,
1,I,ВСП Черкаські ЕМ,с.Яснозір'я,Пкровський,
1,I,ВСП Черкаські ЕМ,Хутір Тараненки,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Підлісна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Забір'янська,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Заводська,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Молодіжна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Чалична,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Шевченка,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Крайній,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Медичний,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Байбузівська,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Крамарівський,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Щаслива,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Кобзарський,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Обхідний,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Центральний,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Партизанська,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Окіпна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Данила Нарбута,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Гайдамацький,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Соборна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Клубний,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Садовий,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Левадна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Кладковий,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Кам'яна,
1,I,ВСП Черкаські ЕМ,с. Тубільці,Піскова,
1,I,ВСП Черкаські ЕМ,с.Соснове,Анатолія Віхтя,
1,I,ВСП Черкаські ЕМ,с.Соснове,Соснівська,
1,I,ВСП Черкаські ЕМ,с.Соснове,Малий,
1,I,ВСП Черкаські ЕМ,с.Соснове,Болотний,
1,I,ВСП Черкаські ЕМ,с.Соснове,Капітана Андрія Плохого,
1,I,ВСП Черкаські ЕМ,с.Соснове,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Соснове,Лісна,
1,I,ВСП Черкаські ЕМ,с.Соснове,Черкаська,
1,I,ВСП Черкаські ЕМ,с.Соснове,Спортивний,
1,I,ВСП Черкаські ЕМ,с.Соснове,Черкаська,
1,I,ВСП Черкаські ЕМ,с.Соснове,А.Віхтя,
1,I,ВСП Черкаські ЕМ,с.Соснове,Заїздний,
1,I,ВСП Черкаські ЕМ,с.Соснове,Кінцевий,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Дачний,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Татояна,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Зарічна,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Лісовий,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Побережна,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Скальківський,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Рибальський,
1,I,ВСП Черкаські ЕМ,с.Хрещатик,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Байбузи,Благовісна,
1,I,ВСП Черкаські ЕМ,с.Байбузи,Садова,
1,I,ВСП Черкаські ЕМ,с.Байбузи,Дружби,
1,I,ВСП Черкаські ЕМ,с.Березняки,Вишнева,
1,I,ВСП Черкаські ЕМ,с.Березняки,Підгірна,
1,I,ВСП Черкаські ЕМ,с.Березняки,Криворучко,
1,I,ВСП Черкаські ЕМ,с.Березняки,Тупіковий,
1,I,ВСП Черкаські ЕМ,с.Березняки,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Березняки,Болотний,
1,I,ВСП Черкаські ЕМ,с.Березняки,Клубний,
1,I,ВСП Черкаські ЕМ,с.Березняки,Лісова,
1,I,ВСП Черкаські ЕМ,с.Березняки,Гайова,
1,I,ВСП Черкаські ЕМ,с.Березняки,Криворучка,
1,I,ВСП Черкаські ЕМ,с.Березняки,Ватаженко,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Святослава Майора,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Черкаська,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Молодіжна,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Травнева,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Зарічна,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Поліська,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Яблунева,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Зоряна,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Михайлівська,
1,I,ВСП Черкаські ЕМ,с.Шелепухи,Кропивницького,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Михайлівська,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Набережна,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Молодіжна,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Вишнева,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Матвієвського,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Калинова,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Морянська,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Лісова,
1,I,ВСП Черкаські ЕМ,с.Софіївка,Бузкова,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Клинова,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Козацька,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Перемоги,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Мошенська,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Гетьмана Павлюка,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Новоселія,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Козацька,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Берегова,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Дмитра Гуні,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Кумейки,Хутір Слободи Мироновича,
1,I,ВСП Черкаські ЕМ,с.Станіславчик,Комарова,
1,I,ВСП Черкаські ЕМ,с.Станіславчик,Жукова,
1,I,ВСП Черкаські ЕМ,с.Станіславчик,Партизанська,
1,I,ВСП Черкаські ЕМ,с.Станіславчик,Слобідська,
1,I,ВСП Черкаські ЕМ,с.Стара Гута,Жукова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Соборна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Кооперативна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Пугачова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Шкільна,
1,I,ВСП Черкаські ЕМ,с.Мошни,І.Онищенка,
1,I,ВСП Черкаські ЕМ,с.Мошни,Ревчанська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Синчака,
1,I,ВСП Черкаські ЕМ,с.Мошни,Ткаліча,
1,I,ВСП Черкаські ЕМ,с.Мошни,Партизанська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Космонавтів,
1,I,ВСП Черкаські ЕМ,с.Мошни,Зелена,
1,I,ВСП Черкаські ЕМ,с.Мошни,Андрій Онищенко,
1,I,ВСП Черкаські ЕМ,с.Мошни,Замедянського,
1,I,ВСП Черкаські ЕМ,с.Мошни,Спасо-Преображенська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Ветеранрний,
1,I,ВСП Черкаські ЕМ,с.Мошни,Максима Преснякова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Почтовий,
1,I,ВСП Черкаські ЕМ,с.Мошни,Савченка,
1,I,ВСП Черкаські ЕМ,с.Мошни,40 років Перемоги,
1,I,ВСП Черкаські ЕМ,с.Мошни,Невського,
1,I,ВСП Черкаські ЕМ,с.Мошни,Шаповала,
1,I,ВСП Черкаські ЕМ,с.Мошни,Вишнева,
1,I,ВСП Черкаські ЕМ,с.Мошни,Армійська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Миру,
1,I,ВСП Черкаські ЕМ,с.Мошни,Смаглія,
1,I,ВСП Черкаські ЕМ,с.Мошни,Ткалича,
1,I,ВСП Черкаські ЕМ,с.Мошни,Садова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Ревчанська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Садовий,
1,I,ВСП Черкаські ЕМ,с.Мошни,Дробиша,
1,I,ВСП Черкаські ЕМ,с.Мошни,Вільшанський спуск,
1,I,ВСП Черкаські ЕМ,урочище Кулажине,
1,I,ВСП Черкаські ЕМ,с.Мошни,Вільшанська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Травнева,
1,I,ВСП Черкаські ЕМ,с.Мошни,Андрій Онищенко,
1,I,ВСП Черкаські ЕМ,с.Мошни,Молодіжна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Горіхова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Спасо-Преображенська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Шевченка,
1,I,ВСП Черкаські ЕМ,с.Мошни,Дудника,
1,I,ВСП Черкаські ЕМ,с.Мошни,Супруна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Молодіжна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Слобідська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Фестивальна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Благовісна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Комарова,
1,I,ВСП Черкаські ЕМ,с.Мошни,Короткий,
1,I,ВСП Черкаські ЕМ,с.Мошни,Перемоги,
1,I,ВСП Черкаські ЕМ,с.Мошни,Різдвяна,
1,I,ВСП Черкаські ЕМ,с.Мошни,Мошнівська,
1,I,ВСП Черкаські ЕМ,с.Мошни,Берегова,
1,I,ВСП Черкаські ЕМ,с.Лозівок,
1,I,ВСП Черкаські ЕМ,с.Сагунівка,
1,I,ВСП Черкаські ЕМ,с.Слобода,Лісова,
1,I,ВСП Черкаські ЕМ,с.Слобода,Б.Вишнивецького,
1,I,ВСП Черкаські ЕМ,с.Слобода,Соборна,
1,I,ВСП Черкаські ЕМ,с.Слобода,Польова,
1,I,Чорнобаївська філія,смт. Чорнобай,Шевченка,1-136
1,I,Чорнобаївська філія,смт. Чорнобай,Бурімська,37-61
1,I,Чорнобаївська філія,смт. Чорнобай,Комашко,
1,I,Чорнобаївська філія,смт. Чорнобай,Сонячна,
1,I,Чорнобаївська філія,смт. Чорнобай,Архітектурна,
1,I,Чорнобаївська філія,смт. Чорнобай,Толстого,
1,I,Чорнобаївська філія,смт. Чорнобай,Пушкіна,
1,I,Чорнобаївська філія,смт. Чорнобай,Енергетиків,
1,I,Чорнобаївська філія,смт. Чорнобай,Лівобережна,16-69
1,I,Чорнобаївська філія,смт. Чорнобай,Гоголя,
1,I,Чорнобаївська філія,смт. Чорнобай,Черкаська,
1,I,Чорнобаївська філія,смт. Чорнобай,Бурімська,1-10
1,I,Чорнобаївська філія,смт. Чорнобай,Одеська,
1,I,Чорнобаївська філія,смт. Чорнобай,Баха,
1,I,Чорнобаївська філія,смт. Чорнобай,Чехова,
1,I,Чорнобаївська філія,смт. Чорнобай,Центральна,237-333
1,I,Чорнобаївська філія,смт. Чорнобай,Ланова,
1,I,Чорнобаївська філія,смт. Чорнобай,Київська,
1,I,Чорнобаївська філія,смт. Чорнобай,Щаслива,
1,I,Чорнобаївська філія,смт. Чорнобай,Суворова,
1,I,Чорнобаївська філія,смт. Чорнобай,Слобідська,
1,I,Чорнобаївська філія,смт. Чорнобай,Франка,
1,I,Чорнобаївська філія,смт. Чорнобай,Старицького,18-42
1,I,Чорнобаївська філія,смт. Чорнобай,Берегова,
1,I,Чорнобаївська філія,смт. Чорнобай,Гички,
1,I,Чорнобаївська філія,смт. Чорнобай,Сагайдачного,
1,I,Чорнобаївська філія,смт. Чорнобай,Ломоносова,
1,I,Чорнобаївська філія,смт. Чорнобай,Козацька,
1,I,Чорнобаївська філія,смт. Чорнобай,Золотонійська,
1,I,Чорнобаївська філія,смт. Чорнобай,Л. Українки,
1,I,Чорнобаївська філія,смт. Чорнобай,Яблунева,
1,I,Чорнобаївська філія,смт. Чорнобай,Котляревського,
1,I,Чорнобаївська філія,смт. Чорнобай,Полтавська,
1,I,Чорнобаївська філія,смт. Чорнобай,Вишневий,
1,I,Чорнобаївська філія,смт. Чорнобай,Вільний,
1,I,Чорнобаївська філія,смт. Чорнобай,Київський,
1,I,Чорнобаївська філія,с.Хрестителево,
1,I,Чорнобаївська філія,с.Франківка,
1,I,Чорнобаївська філія,с.Бакаєво,
1,I,Чорнобаївська філія,с. Марянівка,
1,I,Чорнобаївська філія,с. В. Хутір,Молочна,
1,I,Чорнобаївська філія,смт. Чорнобай,Жовтнева,1-132
1,I,Чорнобаївська філія,смт. Чорнобай,Весняна,
1,I,Чорнобаївська філія,смт. Чорнобай,Центральна,"62, 66, 92, 94, 96, 98, 101, 112, 115, 125"
1,I,Чорнобаївська філія,смт. Чорнобай,Урожайна,
1,I,Чорнобаївська філія,смт. Чорнобай,Шевченка,117-230
1,I,Чорнобаївська філія,смт. Чорнобай,Чкалова,
1,I,Чорнобаївська філія,смт. Чорнобай,Зарічна,
1,I,Чорнобаївська філія,смт. Чорнобай,Черкаська,"18, 30-127"
1,I,Чорнобаївська філія,смт. Чорнобай,Зелений,
1,I,Чорнобаївська філія,смт. Чорнобай,Калиновий,
1,I,Чорнобаївська філія,смт. Чорнобай,Лівобережна,2-16
1,I,Чорнобаївська філія,смт. Чорнобай,Гоголя,
1,I,Чорнобаївська філія,смт. Чорнобай,Весняна,
1,I,Чорнобаївська філія,смт. Чорнобай,Бурімська,11-34
1,I,Чорнобаївська філія,смт. Чорнобай,Воробйова,
1,I,Чорнобаївська філія,смт. Чорнобай,Пластунівський,
1,I,Чорнобаївська філія,смт. Чорнобай,"71, 81, 103, 107, 109, 111, 113, 117, 119"
1,I,Шполянська філія,с. Сигнаївка,
1,I,Шполянська філія,с.Матусів,Дружби,
1,I,Шполянська філія,с.Матусів,Байрачанська,
1,I,Шполянська філія,с.Матусів,Молодіжна,
1,I,Шполянська філія,с.Матусів,Заводська,
1,I,Шполянська філія,с.Матусів,Перемоги,
1,I,Шполянська філія,с.Матусів,Космонавтів,
1,I,Шполянська філія,с.Матусів,Хмельницького,
1,I,Шполянська філія,с.Матусів,Богуна,
1,I,Шполянська філія,с.Матусів,Вишнева,
1,I,Шполянська філія,с.Матусів,Шевченка,
1,I,Шполянська філія,с.Матусів,Новошевченківська,
1,I,Шполянська філія,с.Матусів,Тодося Осмачки,
1,I,Шполянська філія,с.Матусів,Кравченка,
1,I,Шполянська філія,с.Матусів,Полтава,
1,I,Шполянська філія,с.Матусів,Станіславська,
1,I,Шполянська філія,с.Матусів,Героїв Крут,
1,I,Шполянська філія,с.Матусів,Дворянська,
1,I,Шполянська філія,с.Матусів,Ганзенка,
1,I,Шполянська філія,с. Станіславчик,
1,I,Шполянська філія,с.Сигнаївка,
1,I,Шполянська філія,с.Надточаївка,Завгородніх,частково
1,I,Шполянська філія,с.Надточаївка,Соснівка,частково
1,I,Шполянська філія,с.Надточаївка,Лиса Гора,частково
1,I,Шполянська філія,с.Мар'янівка,
1,I,Шполянська філія,с.Матусів,Богуна,частково
1,I,Шполянська філія,с.Матусів,Вишнева,частково
1,I,Шполянська філія,с.Матусів,Берегова,
1,I,Шполянська філія,с.Матусів,Б.Хмельницького,
1,I,Шполянська філія,с.Матусів,Станіславська,
1,I,Шполянська філія,с.Матусів,Мар'янівська,
1,I,Шполянська філія,с.Сигнаївка,Лесі Українки,частково
1,I,Шполянська філія,с.Сигнаївка,Бугаївка,частково
1,I,Шполянська філія,с.Сигнаївка,Молодіжна,частково
1,I,Шполянська філія,с.Сигнаївка,Гоголя,частково
1,I,Шполянська філія,м.Шпола,Рильського,частково
1,I,Шполянська філія,с. Бурти,
1,I,Калинопільська філія,с-ще Калинопіль,Вільного Козацтва,
1,I,Калинопільська філія,с-ще Калинопіль,Незалежності,
1,I,Калинопільська філія,с-ще Калинопіль,Свободи,
1,I,Калинопільська філія,с-ще Калинопіль,Вишнева,
1,I,Калинопільська філія,с-ще Калинопіль,Василя Симоненка,
1,I,Калинопільська філія,с-ще Калинопіль,Степана Бандери,
1,I,Калинопільська філія,с.Новоселиця,
1,I,Калинопільська філія,с.Розсохуватка,
1,I,Калинопільська філія,с. Мокра Калигірка,Шкільна,частково
1,I,Калинопільська філія,с. Мокра Калигірка,Миру,частково
1,I,Калинопільська філія,с. Мокра Калигірка,Лісова,частково
1,I,Калинопільська філія,с. Мокра Калигірка,Різдвяна,частково
1,I,Калинопільська філія,с. Мокра Калигірка,Набережна,частково
1,I,Калинопільська філія,с. Любисток,
1,I,Калинопільська філія,с. Ярошівка,Надвисся,частково
1,I,Черкаські міські ЕМ,м.Черкаси,Яська Воронченка,"1/1-43"
1,I,Черкаські міські ЕМ,м.Черкаси,Дружби,1-36
1,I,Черкаські міські ЕМ,м.Черкаси,Юрія Іллєнка,"27, 27/6"
1,I,Черкаські міські ЕМ,м.Черкаси,Гетьмана Сагайдачного,173
1,I,Черкаські міські ЕМ,м.Черкаси,Сінна,"1, 1/1, 1/14, 1/15, 1/2, 1/8, 2, 3, 3/1, 3а, 4, 5, 6"
1,I,Черкаські міські ЕМ,м.Черкаси,С.Амброса,"94, 96/2, 96/3, 98, 173, 175, 179, 183"
1,I,Черкаські міські ЕМ,м.Черкаси,Петра Дорошенка,"51, 53"
1,I,Черкаські міські ЕМ,м.Черкаси,Героїв Холодного Яру,68
1,I,Черкаські міські ЕМ,м.Черкаси,Чигиринська,21
1,I,Черкаські міські ЕМ,м.Черкаси,Сінна,15
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,"580, 580/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Проспект Хіміків,82
1,I,Черкаські міські ЕМ,м.Черкаси,Різдвяна,173/6
1,I,Черкаські міські ЕМ,м.Черкаси,Валерія Лобановського,"4-58"
1,I,Черкаські міські ЕМ,м.Черкаси,Зінченко,"15-70"
1,I,Черкаські міські ЕМ,м.Черкаси,Черняхівського,"3-45"
1,I,Черкаські міські ЕМ,м.Черкаси,Г.Сагайдачного,"96, 108-221"
1,I,Черкаські міські ЕМ,м.Черкаси,Сінна,"81, 83, 85, 132, 132/1, 134, 138, 140, 142"
1,I,Черкаські міські ЕМ,м.Черкаси,Кобзарська,"116,124,138,165-201"
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,"106а,126/1,215-223"
1,I,Черкаські міські ЕМ,м.Черкаси,Сіверянський,"3-26"
1,I,Черкаські міські ЕМ,м.Черкаси,Симиренківська,"56,70/64"
1,I,Черкаські міські ЕМ,м.Черкаси,Надії Суровцової,28
1,I,Черкаські міські ЕМ,м.Черкаси,Ігоря Турчина,"3-54"
1,I,Черкаські міські ЕМ,м.Черкаси,Трояндова,33
1,I,Черкаські міські ЕМ,м.Черкаси,Хрещатик,"196,200,212,214,218,221,235,259,261"
1,I,Черкаські міські ЕМ,м.Черкаси,Небесної Сотні,"2,4,6/1,6/3,8,10,10/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Дашковича,"19,23,26,27"
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянська,"21,21/1,23,23/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Шевченка,"206,207/3,207,209,237-239,239,246,248,250,258"
1,I,Черкаські міські ЕМ,м.Черкаси,Поліграфічний,3
1,I,Черкаські міські ЕМ,м.Черкаси,Будіндустрії,"3-12"
1,I,Черкаські міські ЕМ,м.Черкаси,Героїв Холодного Яру,68
1,I,Черкаські міські ЕМ,м.Черкаси,Івана Виговського,15
1,I,Черкаські міські ЕМ,м.Черкаси,Східна,"6,8"
1,I,Черкаські міські ЕМ,м.Черкаси,Залізничний,16
1,I,Черкаські міські ЕМ,м.Черкаси,Станційний,4
1,I,Черкаські міські ЕМ,м.Черкаси,Івана Виговського,"7/1,12/1,14,14/1,15,18"
1,I,Черкаські міські ЕМ,м.Черкаси,Будіндустрії,3
1,I,Черкаські міські ЕМ,м.Черкаси,Петра Дорошенка,13
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,333
1,I,Черкаські міські ЕМ,м.Черкаси,Героїв Холодного Яру,71
1,I,Черкаські міські ЕМ,м.Черкаси,Східна,"10,14,16,18"
1,I,Черкаські міські ЕМ,м.Черкаси,Чигиринська,"21,25,29,70,72,86"
1,I,Черкаські міські ЕМ,м.Черкаси,Перемоги,"5,5/3,5/9,5/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Айвазовського,3-36
1,I,Черкаські міські ЕМ,м.Черкаси,Атамановського,47
1,I,Черкаські міські ЕМ,м.Черкаси,В.Галви,39-118
1,I,Черкаські міські ЕМ,м.Черкаси,В.Чорновола,"164/1,164,168/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Павла Поповича,1-61
1,I,Черкаські міські ЕМ,м.Черкаси,Коцюбинського,2-33
1,I,Черкаські міські ЕМ,м.Черкаси,Максима Залізняка,69-142
1,I,Черкаські міські ЕМ,м.Черкаси,Пастерівська,44-351
1,I,Черкаські міські ЕМ,м.Черкаси,Пастерівський Узвіз,44
1,I,Черкаські міські ЕМ,м.Черкаси,Поднєвича,1-29
1,I,Черкаські міські ЕМ,м.Черкаси,Самійла Кішки,189-220
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянськ.шоссе,11км 131
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянська,"127/11,131,132/1,141,143,145"
1,I,Черкаські міські ЕМ,м.Черкаси,Хрещатик,131
1,I,Черкаські міські ЕМ,м.Черкаси,Івана Мазепи,148
1,I,Черкаські міські ЕМ,м.Черкаси,Чиковані,"4/2-32/2"
1,I,Черкаські міські ЕМ,м.Черкаси,Атамановського,1-63
1,I,Черкаські міські ЕМ,м.Черкаси,Будівельний,21-87
1,I,Черкаські міські ЕМ,м.Черкаси,Заводський,21-88
1,I,Черкаські міські ЕМ,м.Черкаси,М.Калашника,191
1,I,Черкаські міські ЕМ,м.Черкаси,Праці,1-64
1,I,Черкаські міські ЕМ,м.Черкаси,Профспілковий,1-31
1,I,Черкаські міські ЕМ,м.Черкаси,Хіміків,4/2
1,I,Черкаські міські ЕМ,м.Черкаси,Хіміків,"3-61"
1,I,Черкаські міські ЕМ,м.Черкаси,б-р. Шевченка,411
1,I,Черкаські міські ЕМ,м.Черкаси,Берегова,"1а-12"
1,I,Черкаські міські ЕМ,м.Черкаси,Благовісна,"436,442,547"
1,I,Черкаські міські ЕМ,м.Черкаси,Братів Чучупаків,31-92
1,I,Черкаські міські ЕМ,м.Черкаси,Верхня Гогова,88
1,I,Черкаські міські ЕМ,м.Черкаси,Гетьмана Сагайдачного,"96/1-257"
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,242
1,I,Черкаські міські ЕМ,м.Черкаси,Сінна,52-128
1,I,Черкаські міські ЕМ,м.Черкаси,Зінченка,81-113
1,I,Черкаські міські ЕМ,м.Черкаси,Кобзарська,80-143
1,I,Черкаські міські ЕМ,м.Черкаси,Надпільна,432-583
1,I,Черкаські міські ЕМ,м.Черкаси,Нарбутівська,198-239
1,I,Черкаські міські ЕМ,м.Черкаси,Петра Дорошенка,3-53
1,I,Черкаські міські ЕМ,м.Черкаси,Подолінського,23-44
1,I,Черкаські міські ЕМ,м.Черкаси,Симиренківська,25-81
1,I,Черкаські міські ЕМ,м.Черкаси,Валерія Лобановського,57-110
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,107
1,I,Черкаські міські ЕМ,м.Черкаси,Берегова-Промислова,"1В,1Б"
1,I,Черкаські міські ЕМ,м.Черкаси,Віри Борушевської,11
1,I,Черкаські міські ЕМ,м.Черкаси,Сіверянський,"22,35"
1,I,Черкаські міські ЕМ,м.Черкаси,Цегельний,9-44
1,I,Черкаські міські ЕМ,м.Черкаси,Берегова,"1,4,5"
1,I,Черкаські міські ЕМ,м.Черкаси,Татинецька,"2,8,11,13,14,39"
1,I,Черкаські міські ЕМ,м.Черкаси,Шевченка,385
1,I,Черкаські міські ЕМ,м.Черкаси,Юрія Іллєнка,27
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,104
1,I,Черкаські міські ЕМ,м.Черкаси,Благовісна,244-519
1,I,Черкаські міські ЕМ,м.Черкаси,В.Чорновола,"7,9,51"
1,I,Черкаські міські ЕМ,м.Черкаси,Верхня Горова,139-194
1,I,Черкаські міські ЕМ,м.Черкаси,Захисників України,"22-40/2"
1,I,Черкаські міські ЕМ,м.Черкаси,Г.Сагайдачного,"82-173/1"
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,350-494/1
1,I,Черкаські міські ЕМ,м.Черкаси,Гуржіївська,1-58/1
1,I,Черкаські міські ЕМ,м.Черкаси,Кривалівська,7-37
1,I,Черкаські міські ЕМ,м.Черкаси,Нарбутівська,252
1,I,Черкаські міські ЕМ,м.Черкаси,Надпільна,360-533
1,I,Черкаські міські ЕМ,м.Черкаси,Нижня Горова,2
1,I,Черкаські міські ЕМ,м.Черкаси,Новопречистенська,1-127
1,I,Черкаські міські ЕМ,м.Черкаси,Пастерівська,"44/2,45"
1,I,Черкаські міські ЕМ,м.Черкаси,Припортова,46-82
1,I,Черкаські міські ЕМ,м.Черкаси,Садова,189
1,I,Черкаські міські ЕМ,м.Черкаси,Різдвяна,54-165/1
1,I,Черкаські міські ЕМ,м.Черкаси,Благовісна,472
1,I,Черкаські міські ЕМ,м.Черкаси,Братів Чучупаків,87-106
1,I,Черкаські міські ЕМ,м.Черкаси,Гетьмана Сагайдачного,"84/1-257"
1,I,Черкаські міські ЕМ,м.Черкаси,Сінна,27-150
1,I,Черкаські міські ЕМ,м.Черкаси,Зінченка,89
1,I,Черкаські міські ЕМ,м.Черкаси,Кобзарська,102-181
1,I,Черкаські міські ЕМ,м.Черкаси,Надпільна,480-691
1,I,Черкаські міські ЕМ,м.Черкаси,Нарбутівська,126-295
1,I,Черкаські міські ЕМ,м.Черкаси,Новопречистенська,95
1,I,Черкаські міські ЕМ,м.Черкаси,Петра Дорошенка,8-93/1
1,I,Черкаські міські ЕМ,м.Черкаси,Подолинського,6-27
1,I,Черкаські міські ЕМ,м.Черкаси,Ігоря Турчина,50-58
1,I,Черкаські міські ЕМ,м.Черкаси,Симиренківська,2-66
1,I,Черкаські міські ЕМ,м.Черкаси,Валерія Лобановського,61-84
1,I,Черкаські міські ЕМ,м.Черкаси,Сумгаїтська,251
1,I,Черкаські міські ЕМ,м.Черкаси,Хрещатик,"27,109"
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,104-211
1,I,Черкаські міські ЕМ,м.Черкаси,Чигиринська,4-48
1,I,Черкаські міські ЕМ,м.Черкаси,Юрія Іллєнка,11
1,I,Черкаські міські ЕМ,м.Черкаси,Вишневий,3-37/1
1,I,Черкаські міські ЕМ,м.Черкаси,Отамана Деркача,3-10
1,I,Черкаські міські ЕМ,м.Черкаси,Віри Борушевської,53/7
1,I,Черкаські міські ЕМ,м.Черкаси,Мирослава Скорика,3-42
1,I,Черкаські міські ЕМ,м.Черкаси,Надії Суровцової,3-46
1,I,Черкаські міські ЕМ,м.Черкаси,Слобідський,1-38
1,I,Черкаські міські ЕМ,м.Черкаси,Федора Вешняка,3-9
1,I,Черкаські міські ЕМ,м.Черкаси,Фруктовий,3-6
1,I,Черкаські міські ЕМ,м.Черкаси,Чигиринський,3-10
1,I,Черкаські міські ЕМ,м.Черкаси,Петра Дорошенка,1-40
1,I,Черкаські міські ЕМ,м.Черкаси,Чигиринська,13-66
1,I,Черкаські міські ЕМ,м.Черкаси,Гетьмана Сагайдачного,273
1,I,Черкаські міські ЕМ,м.Черкаси,Вергунівський,1-34/1
1,I,Черкаські міські ЕМ,м.Черкаси,Змагайлівський,1-42
1,I,Черкаські міські ЕМ,м.Черкаси,Цегляний,1-12
1,I,Черкаські міські ЕМ,м.Черкаси,Віри Борушевської,1-40
1,I,Черкаські міські ЕМ,м.Черкаси,Івана Виговського,"7,11"
1,I,Черкаські міські ЕМ,м.Черкаси,Кобзарська,108
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,"104,106а"
1,I,Черкаські міські ЕМ,м.Черкаси,б-р. Шевченка,"305,311,348,350"
1,I,Черкаські міські ЕМ,м.Черкаси,Благовісна,387
1,I,Черкаські міські ЕМ,м.Черкаси,В.Чорновола,"2-48"
1,I,Черкаські міські ЕМ,м.Черкаси,Валерія Лобановського,"1-50"
1,I,Черкаські міські ЕМ,м.Черкаси,Гетьмана Сагайдачного,"84-126"
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,372-425
1,I,Черкаські міські ЕМ,м.Черкаси,Захисників України (Волкова),"1-55"
1,I,Черкаські міські ЕМ,м.Черкаси,Зінченка,1-58
1,I,Черкаські міські ЕМ,м.Черкаси,Ігоря Турчина,2-45
1,I,Черкаські міські ЕМ,м.Черкаси,Кривалівська,6-61
1,I,Черкаські міські ЕМ,м.Черкаси,Нижня Горова,2-57
1,I,Черкаські міські ЕМ,м.Черкаси,Припортова,35-37/1
1,I,Черкаські міські ЕМ,м.Черкаси,Чехова,122-130
1,I,Черкаські міські ЕМ,м.Черкаси,Діани Петриненко,2-18
1,I,Черкаські міські ЕМ,м.Черкаси,СГК "Дружба",1
1,I,Черкаські міські ЕМ,м.Черкаси,Кузубівський,"15,19"
1,I,Черкаські міські ЕМ,м.Черкаси,Дахнівська,1-29
1,I,Черкаські міські ЕМ,м.Черкаси,Набережна,10/10-А
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянська,"164-181"
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянська,120/1
1,I,Черкаські міські ЕМ,м.Черкаси,Смілянська,122
1,I,Черкаські міські ЕМ,м.Черкаси,проспект Хіміків,"8,4а"
1,I,Черкаські міські ЕМ,м.Черкаси,В.Чорновола,277
1,I,Черкаські міські ЕМ,м.Черкаси,Хіміків,66
1,I,Черкаські міські ЕМ,м.Черкаси,Максима Залізняка,"167,169"
1,I,Черкаські міські ЕМ,м.Черкаси,Хіміків,"1,7,66"
1,I,Черкаські міські ЕМ,м.Черкаси,А.Пашкевича,1/1
1,I,Черкаські міські ЕМ,м.Черкаси,Шевченка,251-418
1,I,Черкаські міські ЕМ,м.Черкаси,Кузубівський,19
1,I,Черкаські міські ЕМ,м.Черкаси,Дружби,38
1,I,Черкаські міські ЕМ,м.Черкаси,Клименківський,4-68
1,I,Черкаські міські ЕМ,м.Черкаси,Чорний Яр,4-84
1,I,Черкаські міські ЕМ,м.Черкаси,Катерини Білокур,16-22
1,I,Черкаські міські ЕМ,м.Черкаси,Діани Петриненко,43-84
1,I,Черкаські міські ЕМ,м.Черкаси,Василя Кричевського,19-32
1,I,Черкаські міські ЕМ,м.Черкаси,б-р. Шевченка,279-320
1,I,Черкаські міські ЕМ,м.Черкаси,Благовісна,250-355
1,I,Черкаські міські ЕМ,м.Черкаси,Верхня Горова,95-178
1,I,Черкаські міські ЕМ,м.Черкаси,Гоголя,335-383
1,I,Черкаські міські ЕМ,м.Черкаси,Гуржіївська,6-72
1,I,Черкаські міські ЕМ,м.Черкаси,Кривалівська,34
1,I,Черкаські міські ЕМ,м.Черкаси,Надпільна,304-407
1,I,Черкаські міські ЕМ,м.Черкаси,Пастерівська,1-11
1,I,Черкаські міські ЕМ,м.Черкаси,Горовий,1-10
1,I,Черкаські міські ЕМ,м.Черкаси,Катерини Білокур,2-18
1,I,Черкаські міські ЕМ,м.Черкаси,Єрмилівський,2
1,I,Черкаські міські ЕМ,м.Черкаси,Кузубівський,3-24
6,II,Канівська філія,м.Канів,Успенська,
6,II,Канівська філія,м.Канів,Леоніда Каденюка,
6,II,Канівська філія,м.Канів,Б.Хмельницького,"71,72,78"
6,II,Канівська філія,м.Канів,Жмаченка,
6,II,Канівська філія,м.Канів,Коцюбинського,
6,II,Канівська філія,м.Канів,Шкільний,
6,II,Канівська філія,м.Канів,Б.Хмельницького,
6,II,Канівська філія,м.Канів,Григорія Сковороди,
6,II,Канівська філія,м.Канів,Мирослава Скорика,
6,II,Канівська філія,м.Канів,Василя Стуса,
6,II,Канівська філія,м.Канів,Леоніда Каденюка,
6,II,Канівська філія,м.Канів,Г.Хоткевича,
6,II,Канівська філія,м.Канів,М.Максимовича,
6,II,Канівська філія,м.Канів,Довженка,
6,II,Канівська філія,м.Канів,Б.Ступки,
6,II,Канівська філія,м.Канів,Василя Кричевського,
6,II,Канівська філія,м.Канів,Миколи Костомарова,
6,II,Канівська філія,м.Канів,Вишневецького,
6,II,Канівська філія,м.Канів,Берестовецький Яр,
6,II,Канівська філія,м.Канів,Незалежності,
6,II,Канівська філія,м.Канів,Степова,
6,II,Канівська філія,м.Канів,Щаслива,
6,II,Канівська філія,м.Канів,Котляревського,
6,II,Канівська філія,м.Канів,Шкільна,
6,II,Канівська філія,м.Канів,Потужнього,
6,II,Канівська філія,м.Канів,Київська,частково
6,II,Канівська філія,м.Канів,Горького,
6,II,Канівська філія,м.Канів,Чупилки,
6,II,Канівська філія,м.Канів,1-Травня,
6,II,Канівська філія,м.Канів,Ю.Іллєнка,частково
6,II,Канівська філія,м.Канів,Паркова,
6,II,Канівська філія,м.Канів,Польова,
6,II,Канівська філія,м.Канів,Вишнева,
6,II,Канівська філія,м.Канів,Київська,
6,II,Канівська філія,м.Канів,Михайла Грушевського,
6,II,Канівська філія,м.Канів,Лесі Українки,
6,II,Канівська філія,м.Канів,Ювілейна,
6,II,Канівська філія,м.Канів,Бузницького,
6,II,Канівська філія,м.Канів,Кобзарева,
6,II,Канівська філія,м.Канів,Св.Мак.Канівського,
6,II,Канівська філія,м.Канів,Соснова,
6,II,Канівська філія,м.Канів,Пантелеймона Куліша,
6,II,Чигиринська філія,с.Зам'ятниця,
6,II,Чигиринська філія,с.Деменці,
6,II,Чигиринська філія,с.Мельники,
6,II,Чигиринська філія,с.Головківка,
6,II,Чигиринська філія,с.Медведівка,частина
6,II,Чигиринська філія,с.Мельники,
6,II,Чигиринська філія,х.Буда,
6,II,Чигиринська філія,с.Медведівка,
6,II,Чигиринська філія,с.Івківці,
2,II,Канівська філія,с.Студенець,
2,II,Канівська філія,с.Бобриця,
2,II,Канівська філія,с.Литвинець,
2,II,Канівська філія,м.Канів,Енергетиків,
2,II,Канівська філія,м.Канів,Київська,частково
2,II,Канівська філія,м.Канів,Горького,
2,II,Канівська філія,м.Канів,Чупилки,
2,II,Канівська філія,м.Канів,1-Травня,
2,II,Канівська філія,м.Канів,Ю.Іллєнка,частково
2,II,Канівська філія,м.Канів,Героїв небесної сотні,
2,II,Канівська філія,м.Канів,Шевченка,
2,II,Канівська філія,м.Канів,Торгова,
2,II,Канівська філія,м.Канів,Підстінок,
2,II,Канівська філія,м.Канів,Енергетиків,
2,II,Канівська філія,м.Канів,Бесарабія,
2,II,Канівська філія,м.Канів,Ісковщина,
2,II,Канівська філія,м.Канів,Чорноморця,
2,II,Канівська філія,м.Канів,Джирельна,
2,II,Канівська філія,м.Канів,Дунайська,
2,II,Канівська філія,м.Канів,Корчаки,
2,II,Канівська філія,м.Канів,Набережна,
2,II,Канівська філія,м.Канів,Олекси Чуприна,
2,II,Канівська філія,м.Канів,Сельце,
2,II,Канівська філія,м.Канів,Підмосковка,
2,II,Канівська філія,м.Канів,Успенська,
2,II,Канівська філія,м.Канів,Червоний Яр,
2,II,Канівська філія,м.Канів,Юрія Ільєнка,
2,II,Канівська філія,м.Канів,Волонтерська,
2,II,Канівська філія,м.Канів,Торгова,
2,II,Канівська філія,м.Канів,Кобзарева,
2,II,Канівська філія,м.Канів,Комарова,
2,II,Канівська філія,м.Канів,Канівська,
2,II,Канівська філія,м.Канів,Чупилки,
2,II,Канівська філія,м.Канів,Марка Вовчка,
2,II,Канівська філія,м.Канів,Завойка,
2,II,Канівська філія,м.Канів,Івана Підкови,
2,II,Канівська філія,м.Канів,КнязяСвятослава,
2,II,Канівська філія,м.Канів,Садова,
2,II,Канівська філія,м.Канів,Гайдамацька,
2,II,Канівська філія,м.Канів,Трипільська,
2,II,Канівська філія,м.Канів,Дунаєвська,
2,II,Канівська філія,м.Канів,Б.Хмельницького,
2,II,Канівська філія,м.Канів,Жмаченка,
2,II,Канівська філія,м.Канів,Коцюбинського,
2,II,Канівська філія,м.Канів,Шкільний,
2,II,Канівська філія,м.Канів,Б.Хмельницького,
2,II,Канівська філія,м.Канів,Григорія Сковороди,
2,II,Канівська філія,м.Канів,Мирослава Скорика,
2,II,Канівська філія,м.Канів,Василя Стуса,
2,II,Канівська філія,м.Канів,Леоніда Каденюка,
2,II,Канівська філія,м.Канів,Довженка,
2,II,Канівська філія,м.Канів,Василя Кричевського,
2,II,Канівська філія,м.Канів,Миколи Костомарова,
2,II,Канівська філія,м.Канів,Вишневецького,
2,II,Канівська філія,м.Канів,Берестовецький Яр,
2,II,Канівська філія,м.Канів,Незалежності,
2,II,Канівська філія,м.Канів,Степова,
2,II,Канівська філія,м.Канів,Щаслива,
2,II,Канівська філія,м.Канів,Котляревського,
2,II,Канівська філія,м.Канів,Шкільна,
2,II,Канівська філія,м.Канів,Потужнього,
2,II,Канівська філія,м.Канів,Київська,частково
2,II,Канівська філія,м.Канів,Горького,
2,II,Канівська філія,м.Канів,Чупилки,
2,II,Канівська філія,м.Канів,1-Травня,
2,II,Канівська філія,м.Канів,Ю.Іллєнка,частково
2,II,Чигиринська філія,с.Рацеве,
2,II,Чигиринська філія,с.Тіньки,
2,II,Чигиринська філія,с.Красносілля,
2,II,Чигиринська філія,с.Розсошенці,
2,II,Чигиринська філія,с.Погорільці,
2,II,Жашківська філія,м.Жашків,В'ячислав Чорновола,
2,II,Жашківська філія,м.Жашків,Любомської,
2,II,Жашківська філія,м.Жашків,Володимира Подзигуна,
2,II,Жашківська філія,м.Жашків,Дзвінка,
2,II,Жашківська філія,м.Жашків,Паркова,
2,II,Жашківська філія,м.Жашків,Ранкова,
2,II,Жашківська філія,м.Жашків,Промениста,
2,II,Жашківська філія,м.Жашків,Залужна,
2,II,Жашківська філія,м.Жашків,Долинна,
2,II,Жашківська філія,м.Жашків,Новосельська,
2,II,Жашківська філія,м.Жашків,Олександра Корнійчука,
2,II,Жашківська філія,м.Жашків,Совича,
2,II,Жашківська філія,м.Жашків,Віктора Лисака,
2,II,Жашківська філія,м.Жашків,Багряна,
2,II,Жашківська філія,м.Жашків,Гоголя,
2,II,Жашківська філія,м.Жашків,Франка,
2,II,Жашківська філія,м.Жашків,Лазурна,
2,II,Жашківська філія,м.Жашків,Спортивна,
2,II,Жашківська філія,м.Жашків,Берегова,
2,II,Жашківська філія,м.Жашків,Лесі Українки,
2,II,Жашківська філія,м.Жашків,Проліскова,
2,II,Жашківська філія,м.Жашків,Живописна,
2,II,Жашківська філія,м.Жашків,Ромашкова,
2,II,Жашківська філія,м.Жашків,Волошкова,
2,II,Жашківська філія,м.Жашків,Червоної Рути,
2,II,Жашківська філія,м.Жашків,Привітна,
2,II,Жашківська філія,м.Жашків,Привітний,
2,II,Жашківська філія,м.Жашків,Княгині Ольги,
2,II,Жашківська філія,м.Жашків,Надії Крупської,
2,II,Жашківська філія,м.Жашків,Фіалкова,
2,II,Жашківська філія,м.Жашків,Місячна,
2,II,Жашківська філія,м.Жашків,Перемоги,
2,II,Жашківська філія,м.Жашків,Жасмінова,
2,II,Жашківська філія,м.Жашків,Богдана Хмельницького,
2,II,Жашківська філія,м.Жашків,Князя Володимира,
2,II,Жашківська філія,м.Жашків,Барвінкова,
2,II,Жашківська філія,м.Жашків,Космонавтів,
2,II,Жашківська філія,м.Жашків,Героїв АТО,
2,II,Жашківська філія,м.Жашків,Героїв Чорнобиля,
2,II,Жашківська філія,м.Жашків,Юрія Кондратюка,
2,II,Жашківська філія,м.Жашків,Ярослава Мудрого,
2,II,Жашківська філія,с.Острожани,
2,II,Жашківська філія,с. Бузівка,
2,II,Жашківська філія,с. Беспечна,
2,II,Жашківська філія,с. Конела,
2,II,Жашківська філія,с. Соколівка,
2,II,Жашківська філія,с. Вільшанка,
2,II,Жашківська філія,с. Марійка,
2,II,Жашківська філія,с.Зелений Ріг,частина
2,II,Жашківська філія,с. Конело-Хутори,
2,II,Жашківська філія,с. Конело-Попівка,
2,II,Лисянська філія,с.Чаплинка,
2,II,Лисянська філія,с.Шушківка,
2,II,Лисянська філія,с.Боярка,
2,II,Лисянська філія,с.Порадівка,
2,II,Лисянська філія,с.П.Попівка,частково
2,II,Лисянська філія,с.Мар'янівка,
2,II,Лисянська філія,с.Руб.Міст,
2,II,Лисянська філія,с.Розкошівка,
2,II,Лисянська філія,с.Зірка,
2,II,Лисянська філія,с.Виноград,частково
2,II,Лисянська філія,смт.Лисянка,Бужанська,
2,II,Лисянська філія,смт.Лисянка,Лесі Українки,
2,II,Лисянська філія,смт.Лисянка,Михайла Коцюбинського,
2,II,Лисянська філія,смт.Лисянка,Івана Франко,
2,II,Лисянська філія,смт.Лисянка,Небесної Сотні,
2,II,Лисянська філія,смт.Лисянка,Ястребцова,
2,II,Лисянська філія,смт.Лисянка,Лісова,
2,II,Лисянська філія,смт.Лисянка,Комунальна,
2,II,Лисянська філія,смт.Лисянка,Олега Стукала,
2,II,Лисянська філія,смт.Лисянка,Комунальний,
2,II,Лисянська філія,смт.Лисянка,Мічуріна,
2,II,Маньківська філія,смт.Маньківка,Заводська,
2,II,Маньківська філія,смт.Маньківка,Івана Франка,
2,II,Маньківська філія,смт.Маньківка,Різдвяна,
2,II,Маньківська філія,смт.Маньківка,Райдужна,
2,II,Маньківська філія,смт.Маньківка,Липинського,
2,II,Маньківська філія,смт.Маньківка,Леонтовича,
2,II,Монастирищенська філія,с. Копіювата,
2,II,Монастирищенська філія,с. Степівка,
2,II,Монастирищенська філія,с. Теолин,
2,II,Монастирищенська філія,с. Княжики,
2,II,Монастирищенська філія,с. Владиславчик,
2,II,Монастирищенська філія,с. Зюбриха,
2,II,Монастирищенська філія,с. Цибулів,
2,II,Монастирищенська філія,с. Антоніна,
2,II,Монастирищенська філія,с. Шарниполь,
2,II,Монастирищенська філія,с. Зарубинці,
2,II,Монастирищенська філія,с. Владиславчик,частково
2,II,Монастирищенська філія,с. Івахни,
2,II,Монастирищенська філія,с. Долинка,
2,II,Тальнівська філія,м. Тальне,Вокзальна,
2,II,Тальнівська філія,м. Тальне,Чумацька,
2,II,Тальнівська філія,м. Тальне,Партизанська,
2,II,Тальнівська філія,м. Тальне,Залізнична,
2,II,Тальнівська філія,м. Тальне,Франка,
2,II,Тальнівська філія,м. Тальне,Лисенка,
2,II,Тальнівська філія,м. Тальне,Кошового,
2,II,Тальнівська філія,м. Тальне,І. Гонти,
2,II,Тальнівська філія,м. Тальне,Миру,
2,II,Тальнівська філія,м. Тальне,Толстого,
2,II,Тальнівська філія,м. Тальне,Коцюбинського,
2,II,Тальнівська філія,м. Тальне,Б. Хмельницького,
2,II,Тальнівська філія,м. Тальне,Свободи,
2,II,Тальнівська філія,м. Тальне,П. Курінного,
2,II,Тальнівська філія,м. Тальне,Православна,
2,II,Тальнівська філія,м. Тальне,Трипільська,
2,II,Тальнівська філія,м. Тальне,Саксаганського,
2,II,Тальнівська філія,м. Тальне,Рєпіна,
2,II,Тальнівська філія,м. Тальне,Кобзарська,
2,II,Тальнівська філія,м. Тальне,захисників України,
2,II,Тальнівська філія,м. Тальне,Дерещука,
2,II,Тальнівська філія,м. Тальне,Дерещука,
2,II,Тальнівська філія,м. Тальне,Комунальна,
2,II,Тальнівська філія,м. Тальне,Чорновола,
2,II,Тальнівська філія,м. Тальне,Майданецька,
2,II,Тальнівська філія,м. Тальне,О. Шевцова,
2,II,Тальнівська філія,м. Тальне,Затишна,
2,II,Тальнівська філія,м. Тальне,Гірська,
2,II,Тальнівська філія,м. Тальне,Хлібна,
2,II,Тальнівська філія,м. Тальне,Сонячна,
2,II,Тальнівська філія,Тальянки,
2,II,Тальнівська філія,Легедзино,
2,II,Тальнівська філія,Білашки,Колгоспна
2,II,Тальнівська філія,Білашки,Молодіжна
2,II,Тальнівська філія,Білашки,Вишнева
2,II,Тальнівська філія,Білашки,Незалежності
2,II,Уманські енергетичні мережі,м.Умань,Радзієвського,
2,II,Уманські енергетичні мережі,м.Умань,Степова,
2,II,Уманські енергетичні мережі,м.Умань,Ганджі,
2,II,Уманські енергетичні мережі,м.Умань,Авіаконструктора Антонова,
2,II,Уманські енергетичні мережі,м.Умань,Карпінського,
2,II,Уманські енергетичні мережі,м.Умань,Кропивницького,
2,II,Уманські енергетичні мережі,м.Умань,Зарічна,
2,II,Уманські енергетичні мережі,м.Умань,Залізняка,
2,II,Уманські енергетичні мережі,м.Умань,Заводська,
2,II,Уманські енергетичні мережі,м.Умань,Івана Сірка,
2,II,Уманські енергетичні мережі,м.Умань,Володимира Коника,
2,II,Уманські енергетичні мережі,м.Умань,Північна,
2,II,Уманські енергетичні мережі,м.Умань,Северина Наливайка,
2,II,Уманські енергетичні мережі,м.Умань,Академіка Амосова,
2,II,Уманські енергетичні мережі,м.Умань,Василя Захаренка,
2,II,Уманські енергетичні мережі,м.Умань,Нечуй-Левицького,
2,II,Уманські енергетичні мережі,м.Умань,Остапа Вересая,
2,II,Уманські енергетичні мережі,м.Умань,Православний,
2,II,Уманські енергетичні мережі,м.Умань,Повстанський,
2,II,Уманські енергетичні мережі,м.Умань,Холодноярський,
2,II,Уманські енергетичні мережі,м.Умань,Вячеслава Чорновола,
2,II,Уманські енергетичні мережі,м.Умань,Гетьманська,
2,II,Уманські енергетичні мережі,м.Умань,Тищика,
2,II,Уманські енергетичні мережі,м.Умань,Вернадського,
2,II,Уманські енергетичні мережі,м.Умань,Івана Пулюя,
2,II,Уманські енергетичні мережі,м.Умань,Успенська,
2,II,Уманські енергетичні мережі,м.Умань,Богдана Чорномаза,
2,II,Уманські енергетичні мережі,м.Умань,Грінченка,
2,II,Уманські енергетичні мережі,м.Умань,Вячеслава Чорновола,
2,II,Уманські енергетичні мережі,м.Умань,Івана Огієнка,
2,II,Уманські енергетичні мережі,м.Умань,Тищика,
2,II,Уманські енергетичні мережі,м.Умань,Шевченка,
2,II,Уманські енергетичні мережі,м.Умань,Лісна,
2,II,Уманські енергетичні мережі,м.Умань,Богдана Чорномаза,
2,II,Уманські енергетичні мережі,м.Умань,Крамаренка,
2,II,Уманські енергетичні мережі,м.Умань,Стуса,
2,II,Уманські енергетичні мережі,м.Умань,Європейська,
2,II,Уманські енергетичні мережі,м.Умань,Велика Фонтанна,
2,II,Уманські енергетичні мережі,м.Умань,Новософіївська,
2,II,Уманські енергетичні мережі,м.Умань,Володимирівська,
2,II,Уманські енергетичні мережі,м.Умань,Грушевського,
2,II,Уманські енергетичні мережі,м.Умань,Богуна Івана,
2,II,Уманські енергетичні мережі,м.Умань,Гонти Івана,
2,II,Уманські енергетичні мережі,м.Умань,Володимира Антоновича,
2,II,Уманські енергетичні мережі,м.Умань,Енергетична,
2,II,Уманські енергетичні мережі,м.Умань,Заводська,
2,II,Уманські енергетичні мережі,м.Умань,Залізнична,
2,II,Уманські енергетичні мережі,м.Умань,Івангородська площа,
2,II,Уманські енергетичні мережі,м.Умань,Незалежності,
2,II,Уманські енергетичні мережі,м.Умань,Виговського,
2,II,Уманські енергетичні мережі,м.Умань,Мазепи,
2,II,Уманські енергетичні мережі,м.Умань,Незалежності,
2,II,Уманські енергетичні мережі,м.Умань,Саксаганського,
2,II,Уманські енергетичні мережі,м.Умань,Драгоманова,
2,II,Уманські енергетичні мережі,м.Умань,Саксаганського,
2,II,Уманські енергетичні мережі,м.Умань,Привокзальний,
2,II,Уманські енергетичні мережі,м.Умань,Андрія Миронюка,
2,II,Уманські енергетичні мережі,м.Умань,Сонячна,
2,II,Уманські енергетичні мережі,м.Умань,Залізнодорожній,
2,II,Уманські енергетичні мережі,м.Умань,Вокзальна,
2,II,Уманські енергетичні мережі,м.Умань,Короля Данила,
2,II,Уманські енергетичні мережі,м.Умань,Кармелюка,
2,II,Уманські енергетичні мережі,м.Умань,Олекси Довбуша,
2,II,Уманські енергетичні мережі,м.Умань,Михайла Уманця,
2,II,Уманські енергетичні мережі,м.Умань,Ольги Діденко,
2,II,Уманські енергетичні мережі,м.Умань,Радісний,
2,II,Уманські енергетичні мережі,м.Умань,Теплична,
2,II,Уманські енергетичні мережі,м.Умань,Вокзальна,
2,II,Уманські енергетичні мережі,м.Умань,Короля Данила,
2,II,Уманські енергетичні мережі,м.Умань,Кармелюка,
2,II,Уманські енергетичні мережі,м.Умань,Олекси Довбуша,
2,II,Уманські енергетичні мережі,м.Умань,Михайла Уманця,
2,II,Христинівська філія,м.Христинівка,М.Кривоносова,
2,II,Христинівська філія,м.Христинівка,Героїв Крут,
2,II,Христинівська філія,м.Христинівка,Святопокровська,
2,II,Христинівська філія,м.Христинівка,Європейська,
2,II,Христинівська філія,м.Христинівка,Першотравнева,
2,II,Христинівська філія,м.Христинівка,Я.Мудрого,
2,II,Христинівська філія,м.Христинівка,І. Валюка,
2,II,Христинівська філія,м.Христинівка,С.Попика,
2,II,Христинівська філія,м.Христинівка,Стадіонна,
2,II,Христинівська філія,м.Христинівка,Коцюбинського,
2,II,Христинівська філія,м.Христинівка,І.Богуна,
2,II,Христинівська філія,м.Христинівка,Генерала Тютюнника,
2,II,Христинівська філія,м.Христинівка,Б.Хмельницького,
2,II,Христинівська філія,м.Христинівка,Сікорського,
2,II,Христинівська філія,м.Христинівка,8- Березня,
2,II,Христинівська філія,м.Христинівка,Гоголя,
2,II,Христинівська філія,м.Христинівка,І.Н.Левицького,
2,II,Христинівська філія,м.Христинівка,Є.Коновальця,
2,II,Христинівська філія,м.Христинівка,Перемоги,
2,II,Христинівська філія,м.Христинівка,Крайня,
2,II,Христинівська філія,м.Христинівка,Шкільний,
2,II,Христинівська філія,м.Христинівка,Тихий,
2,II,Христинівська філія,м.Христинівка,Спортивний,
2,II,Христинівська філія,м.Христинівка,Стадіонний,
2,II,Христинівська філія,м.Христинівка,Генерала Тютюнника,
2,II,Христинівська філія,м.Христинівка,Крайній,
2,II,Христинівська філія,м.Христинівка,Безіменний,
2,II,Христинівська філія,м.Христинівка,І.Богуна,
2,II,Христинівська філія,м.Христинівка,Лікарняний,
2,II,Христинівська філія,м.Христинівка,Б.Хмельницького,
2,II,Христинівська філія,м.Христинівка,Гоголя,
2,II,Христинівська філія,м.Христинівка,Героїв Крут,
2,II,Христинівська філія,м.Христинівка,Перемоги,
2,II,Христинівська філія,с.Христинівка,Зелена,
2,II,Христинівська філія,с.Христинівка,Панченків,
2,II,Христинівська філія,с.Христинівка,Центральна,
2,II,Христинівська філія,с.Христинівка,Набережна,
2,II,Христинівська філія,с.Христинівка,Дружби,
2,II,Христинівська філія,с.Христинівка,Заводська,
2,II,Христинівська філія,с.Христинівка,Вишнева,
2,II,Христинівська філія,с.Христинівка,Польова,
2,II,Христинівська філія,с.Христинівка,Сонячна,
2,II,Христинівська філія,с.Христинівка,Прибережна,
2,II,Христинівська філія,с.Шукайвода,Миру,
2,II,Христинівська філія,с.Шукайвода,Верхня Садибська,
2,II,Христинівська філія,с.Шукайвода,Нижня Садибська,
2,II,Христинівська філія,с.Шукайвода,Набережна,
2,II,Христинівська філія,с.Шукайвода,Мічуріна,
2,II,Христинівська філія,с.Шукайвода,Польова,
2,II,Христинівська філія,с.Шукайвода,Молодіжна,
2,II,Христинівська філія,с.Шукайвода,Незалежна,
2,II,Христинівська філія,с.Шукайвода,Учительська,
2,II,Христинівська філія,с.Шукайвода,Сято-Михайлівська,
2,II,Христинівська філія,с.Вікторівка,
5,II,Канівська філія,м.Канів,Г.Дніпра,1-13
5,II,Канівська філія,м.Канів,Кошового,
5,II,Канівська філія,м.Канів,Шевченка,11-17
5,II,Канівська філія,м.Канів,Г.Дніпра,15-31
5,II,Канівська філія,м.Канів,Шевченка,
5,II,Канівська філія,м.Канів,Дніпробудівська,
5,II,Канівська філія,м.Канів,Романа Шухевича,1
5,II,Чигиринська філія,м.Канів,Енергетиків,227
5,II,Чигиринська філія,с.Галаганівка,
5,II,Чигиринська філія,с.Стецівка,
5,II,Чигиринська філія,с.Вершаці,
5,II,Чигиринська філія,с.Т.Григорівка,
5,II,Чигиринська філія,с.Чернече,
5,II,Чигиринська філія,с.Іванівка,
5,II,Чигиринська філія,х.Херсонка,
5,II,Чигиринська філія,с.Стецівка,
5,II,Чигиринська філія,с.Суботів,
5,II,Чигиринська філія,с.Новоселиця,
5,II,Чигиринська філія,с.Чмирівка,частина
5,II,Чигиринська філія,с.Рублівка,
5,II,Чигиринська філія,с. Полуднівка,
5,II,Чигиринська філія,с.Матвіївка,
5,II,Чигиринська філія,х.Вдовичено,
5,II,Чигиринська філія,х.Скаржинка,
5,II,Чигиринська філія,м.Чигирин,Енергетиків,частково
5,II,Чигиринська філія,м.Чигирин,Миру,частково
5,II,Чигиринська філія,с.Вітово,Орбіта,
5,II,Жашківська філія,с.Тетерівка,
5,II,Жашківська філія,с.Королівка,
5,II,Жашківська філія,м.Жашків,Малинова,
5,II,Жашківська філія,м.Жашків,Серпнева,
5,II,Жашківська філія,м.Жашків,Яблунева,
5,II,Жашківська філія,м.Жашків,Березова,
5,II,Жашківська філія,с.Тинівка,
5,II,Жашківська філія,с.Павлівка,
5,II,Жашківська філія,с.Баштечки,
5,II,Жашківська філія,с.Скибин,
5,II,Жашківська філія,с.Тихий Хутір,
5,II,Лисянська філія,с.Орли,
5,II,Лисянська філія,с.Ганжелівка,
5,II,Лисянська філія,с.Смільченці,
5,II,Лисянська філія,с.Дібрівка,
5,II,Лисянська філія,с.Будище,
5,II,Лисянська філія,с.Шестеринці,
5,II,Лисянська філія,с.Жабянка,частково
5,II,Лисянська філія,смт.Лисянка,
5,II,Лисянська філія,с.Бужанка,
5,II,Лисянська філія,с.Кам.Брід,
5,II,Лисянська філія,с.Погибляк,
5,II,Лисянська філія,с.Семенівка,
5,II,Лисянська філія,с.Дубина,
5,II,Лисянська філія,с.Боярка,
5,II,Маньківська філія,с.Іваньки,
5,II,Маньківська філія,с.Тимошівка,
5,II,Маньківська філія,с.М.Маньківка,
5,II,Маньківська філія,с.Жолудькове,
5,II,Маньківська філія,с.Паланочка,
5,II,Маньківська філія,с/р Ч.Кам'янка,
5,II,Маньківська філія,с. Іваньки,Полківнича
5,II,Маньківська філія,с. Ч.Кам'янка,
5,II,Маньківська філія,с. Юрпіль,
5,II,Монастирищенська філія,с.Петрівка,
5,II,Монастирищенська філія,с.Копіювата,
5,II,Монастирищенська філія,с.Панський Міст,
5,II,Монастирищенська філія,м.Монастирище,Соборна,"126,128,130"
5,II,Монастирищенська філія,м.Монастирище,Летичівська,
5,II,Монастирищенська філія,м.Монастирище,Стеценка,
5,II,Монастирищенська філія,м.Монастирище,Квітуча,
5,II,Монастирищенська філія,м.Монастирище,Лавандова,
5,II,Монастирищенська філія,м.Монастирище,Привітна,
5,II,Монастирищенська філія,м.Монастирище,Берегова,
5,II,Монастирищенська філія,м.Монастирище,Володимирівська,
5,II,Монастирищенська філія,м.Монастирище,Шкільна,
5,II,Монастирищенська філія,м.Монастирище,Р. Бевза,
5,II,Монастирищенська філія,м.Монастирище,Ювілейний,
5,II,Монастирищенська філія,м.Монастирище,Ясеновий,
5,II,Монастирищенська філія,м.Монастирище,Зелена,
5,II,Монастирищенська філія,м.Монастирище,Тетіївська,
5,II,Монастирищенська філія,м.Монастирище,Вінницька,
5,II,Монастирищенська філія,м.Монастирище,Миру,
5,II,Монастирищенська філія,м.Монастирище,Польова,
5,II,Монастирищенська філія,м.Монастирище,Квіткова,
5,II,Монастирищенська філія,м.Монастирище,Гончара,
5,II,Монастирищенська філія,м.Монастирище,Р. Кучера,
5,II,Монастирищенська філія,м.Монастирище,Зарічна,
5,II,Монастирищенська філія,м.Монастирище,Березовий Гай,
5,II,Монастирищенська філія,м.Монастирище,Небесної Сотні,
5,II,Монастирищенська філія,м.Монастирище,М. Грушевського,
5,II,Монастирищенська філія,м.Монастирище,Козицького,
5,II,Монастирищенська філія,м.Монастирище,Кибального,
5,II,Монастирищенська філія,м.Монастирище,Героїв України,
5,II,Монастирищенська філія,м.Монастирище,Новоселів.,
5,II,Монастирищенська філія,с. Аврамівка,Київська,
5,II,Монастирищенська філія,с. Аврамівка,Вишнева,
5,II,Монастирищенська філія,с. Аврамівка,Затишна,
5,II,Монастирищенська філія,с. Аврамівка,Л.Микоди,
5,II,Монастирищенська філія,с. Аврамівка,Симоненка,
5,II,Монастирищенська філія,с. Аврамівка,Колгоспна,
5,II,Монастирищенська філія,с. Аврамівка,Р.Нищика,
5,II,Монастирищенська філія,с. Аврамівка,Героїв Майдану,
5,II,Монастирищенська філія,с. Аврамівка,Перогова,
5,II,Монастирищенська філія,с. Аврамівка,Перспективний,
5,II,Монастирищенська філія,с. Аврамівка,Туристична,
5,II,Монастирищенська філія,с. Аврамівка,Аврамівська,
5,II,Монастирищенська філія,с. Аврамівка,В. Іванюка,
5,II,Монастирищенська філія,с. Аврамівка,Дачна,
5,II,Монастирищенська філія,с. Аврамівка,Колосковий,
5,II,Монастирищенська філія,с. Аврамівка,Зразковий,
5,II,Монастирищенська філія,с. Аврамівка,Берегова,
5,II,Монастирищенська філія,с. Аврамівка,М. Боженка,
5,II,Монастирищенська філія,с. Аврамівка,Вербова,
5,II,Монастирищенська філія,с. Аврамівка,Соборна,
5,II,Тальнівська філія,Мошурів,
5,II,Тальнівська філія,С. Гордашівка,
5,II,Тальнівська філія,Білашки,Першотравнева
5,II,Тальнівська філія,Поташ,
5,II,Тальнівська філія,Романівка,
5,II,Тальнівська філія,Лацова,
5,II,Тальнівська філія,Зеленьків,
5,II,Тальнівська філія,Майданець,
5,II,Тальнівська філія,с Новомайданець,
5,II,Тальнівська філія,Тальянки,
5,II,Тальнівська філія,с. Гуляйка,
5,II,Тальнівська філія,Заліське,
5,II,Тальнівська філія,Павлівка2,
5,II,Тальнівська філія,Кобиляки,
5,II,Тальнівська філія,Онопріївка,Центральна
5,II,Тальнівська філія,Онопріївка,Миру
5,II,Тальнівська філія,м. Тальне,Урожайна,
5,II,Тальнівська філія,м. Тальне,Польовий,
5,II,Тальнівська філія,м. Тальне,Некрасова,
5,II,Тальнівська філія,м. Тальне,Малий,
5,II,Тальнівська філія,м. Тальне,Калинова,
5,II,Тальнівська філія,м. Тальне,Грушевського,
5,II,Тальнівська філія,м. Тальне,Веселокутська,
5,II,Уманські енергетичні мережі,с.Іванівка,
5,II,Уманські енергетичні мережі,с.Яроватка,
5,II,Уманські енергетичні мережі,с.Родниківка,
5,II,Уманські енергетичні мережі,с.Берестівець,
5,II,Уманські енергетичні мережі,с.Городецьке,
5,II,Уманські енергетичні мережі,с.Кочубіївка,
5,II,Уманські енергетичні мережі,м.Умань,Інженерна,
5,II,Уманські енергетичні мережі,м.Умань,Андрія Кизила,
5,II,Уманські енергетичні мережі,м.Умань,Польська,
5,II,Уманські енергетичні мережі,м.Умань,Щербаківського,
5,II,Уманські енергетичні мережі,м.Умань,Незалежності,
5,II,Уманські енергетичні мережі,м.Умань,Олени Теліги,
5,II,Уманські енергетичні мережі,м.Умань,Успенська,
5,II,Уманські енергетичні мережі,м.Умань,Стара Прорізна,
5,II,Уманські енергетичні мережі,м.Умань,Івасюка,
5,II,Уманські енергетичні мережі,м.Умань,Шухевича,
5,II,Уманські енергетичні мережі,м.Умань,Грушевського,
5,II,Уманські енергетичні мережі,м.Умань,Фортечна,
5,II,Уманські енергетичні мережі,м.Умань,Слонського Анатолія.,
5,II,Уманські енергетичні мережі,м.Умань,Академіка Кузя,
5,II,Уманські енергетичні мережі,м.Умань,Костельна,
5,II,Уманські енергетичні мережі,м.Умань,Тихий,
5,II,Уманські енергетичні мережі,м.Умань,Любові,
5,II,Уманські енергетичні мережі,м.Умань,Аркаса,
5,II,Уманські енергетичні мережі,м.Умань,Трояна,
5,II,Уманські енергетичні мережі,м.Умань,Огієнка,
5,II,Уманські енергетичні мережі,м.Умань,Осташівська,
5,II,Уманські енергетичні мережі,м.Умань,Виговського,
5,II,Уманські енергетичні мережі,м.Умань,Івасюка,
5,II,Уманські енергетичні мережі,м.Умань,Гонти Івана,
5,II,Уманські енергетичні мережі,м.Умань,Енергетична,
5,II,Уманські енергетичні мережі,м.Умань,Залізнична,
5,II,Уманські енергетичні мережі,м.Умань,Івангородська площа,
5,II,Уманські енергетичні мережі,м.Умань,Левадна,
5,II,Уманські енергетичні мережі,м.Умань,Старицького,
5,II,Уманські енергетичні мережі,м.Умань,Криворучка,
5,II,Уманські енергетичні мережі,м.Умань,Мазепи,
5,II,Уманські енергетичні мережі,м.Умань,Незалежності,
5,II,Уманські енергетичні мережі,м.Умань,Виговського,
5,II,Уманські енергетичні мережі,м.Умань,Ярослава Мудрого,
5,II,Уманські енергетичні мережі,м.Умань,Скоропадського,
5,II,Уманські енергетичні мережі,м.Умань,Івангородський,
5,II,Уманські енергетичні мережі,м.Умань,Миронюка,
5,II,Уманські енергетичні мережі,м.Умань,Івана Богуна,
5,II,Уманські енергетичні мережі,м.Умань,Революції Гідності,
5,II,Уманські енергетичні мережі,м.Умань,Саксаганського,
5,II,Уманські енергетичні мережі,м.Умань,Пісчаний,
5,II,Уманські енергетичні мережі,м.Умань,П. Мирного,
5,II,Уманські енергетичні мережі,м.Умань,Костомарова,
5,II,Уманські енергетичні мережі,м.Умань,Далекий,
5,II,Уманські енергетичні мережі,м.Умань,Молодіжна,
5,II,Уманські енергетичні мережі,м.Умань,Приємний,
5,II,Уманські енергетичні мережі,м.Умань,О. Кобилянської,
5,II,Уманські енергетичні мережі,м.Умань,М. Хвильового,
5,II,Уманські енергетичні мережі,м.Умань,Тінистий,
5,II,Уманські енергетичні мережі,м.Умань,Сєрова,
5,II,Уманські енергетичні мережі,м.Умань,Макаренка,
5,II,Уманські енергетичні мережі,м.Умань,Тичини,
5,II,Уманські енергетичні мережі,м.Умань,Берегова,
5,II,Уманські енергетичні мережі,м.Умань,Олексія Береста,
5,II,Уманські енергетичні мережі,м.Умань,Бузковий,
5,II,Уманські енергетичні мережі,м.Умань,3- Східна,
5,II,Уманські енергетичні мережі,м.Умань,4 -Східна,
5,II,Уманські енергетичні мережі,м.Умань,5- Східна,
5,II,Уманські енергетичні мережі,м.Умань,6 -Східна,
5,II,Уманські енергетичні мережі,м.Умань,Звірківська,
5,II,Уманські енергетичні мережі,м.Умань,Звірківська,
5,II,Уманські енергетичні мережі,м.Умань,Трипільська,
5,II,Уманські енергетичні мережі,м.Умань,Заньковецької,
5,II,Уманські енергетичні мережі,м.Умань,Смирнова,
5,II,Уманські енергетичні мережі,м.Умань,Коцюбинського,
5,II,Уманські енергетичні мережі,м.Умань,Злагоди,
5,II,Уманські енергетичні мережі,м.Умань,Піддубного,
5,II,Уманські енергетичні мережі,м.Умань,Туристів,
5,II,Уманські енергетичні мережі,м.Умань,Толстого,
5,II,Уманські енергетичні мережі,м.Умань,Комарницького,
5,II,Уманські енергетичні мережі,м.Умань,Проїзжа,
5,II,Уманські енергетичні мережі,м.Умань,Шкільна,
5,II,Уманські енергетичні мережі,м.Умань,Юнацька,
5,II,Уманські енергетичні мережі,м.Умань,Кооперативна,
5,II,Уманські енергетичні мережі,м.Умань,Злагоди,
5,II,Уманські енергетичні мережі,м.Умань,Довженка,
5,II,Уманські енергетичні мережі,м.Умань,Глібова,
5,II,Уманські енергетичні мережі,м.Умань,Г. Сковороди,
5,II,Уманські енергетичні мережі,м.Умань,Перемоги,
5,II,Уманські енергетичні мережі,м.Умань,Березовського,
5,II,Уманські енергетичні мережі,м.Умань,Крамського,
5,II,Уманські енергетичні мережі,м.Умань,Аеродромна,
5,II,Уманські енергетичні мережі,м.Умань,Олени Пчілки,
5,II,Уманські енергетичні мережі,м.Умань,Праці,
5,II,Уманські енергетичні мережі,м.Умань,Лисогірський,
5,II,Уманські енергетичні мережі,м.Умань,Маланюка,
5,II,Уманські енергетичні мережі,м.Умань,Учнівський,
5,II,Уманські енергетичні мережі,м.Умань,Пластовий,
5,II,Уманські енергетичні мережі,м.Умань,Тичини,
5,II,Уманські енергетичні мережі,м.Умань,Шосейна,
5,II,Уманські енергетичні мережі,м.Умань,Праці,
5,II,Уманські енергетичні мережі,м.Умань,Тичини,
5,II,Уманські енергетичні мережі,м.Умань,Лисенка,
5,II,Уманські енергетичні мережі,м.Умань,Лисенка,
5,II,Уманські енергетичні мережі,м.Умань,Калнишевського,
5,II,Уманські енергетичні мережі,м.Умань,Благовісна,
5,II,Уманські енергетичні мережі,м.Умань,Макаренка,
5,II,Уманські енергетичні мережі,м.Умань,Пересади,
5,II,Уманські енергетичні мережі,м.Умань,Калнишевського,
5,II,Уманські енергетичні мережі,м.Умань,Уманська,
5,II,Уманські енергетичні мережі,м.Умань,Січових Стрільців,
5,II,Уманські енергетичні мережі,м.Умань,Пантелеймона Куліша,
5,II,Уманські енергетичні мережі,м.Умань,О.Кобилянської,
5,II,Христинівська філія,м.Христинівка,Лисенка,
5,II,Христинівська філія,м.Христинівка,Грушевського,
5,II,Христинівська філія,м.Христинівка,Крайня,
5,II,Христинівська філія,с.Талалаївка,
5,II,Христинівська філія,с.Ягубець,
5,II,Христинівська філія,с.Шельпахівка,
5,II,Христинівська філія,с.Орадівка,
5,II,Христинівська філія,с.Заячківка,
5,II,Христинівська філія,с.К.Гребля,
5,II,Христинівська філія,с.Вільшанка,
5,II,Христинівська філія,с.М.Севастянівка,
5,II,Христинівська філія,с.К.Хутір,
5,II,Христинівська філія,х.Сичі,
5,II,Христинівська філія,с.Іванівка,
5,II,Христинівська філія,с.Сичівка,
5,II,Христинівська філія,с.Івангород,
5,II,Христинівська філія,х.Яри,
5,II,Христинівська філія,с.Синиця,Зарічна,
5,II,Христинівська філія,с.Ліщинівка,Центральна,
5,II,Христинівська філія,с.Ліщинівка,Уманська,
5,II,Христинівська філія,с.Ліщинівка,Садова,
5,II,Христинівська філія,с.Ліщинівка,О.Вишні,
5,II,Христинівська філія,с.Ліщинівка,Миру,
5,II,Христинівська філія,с.Ліщинівка,Польова,
5,II,Христинівська філія,с.Ліщинівка,Набережна,
3,II,Канівська філія,м.Канів,Енергетиків,194-202
3,II,Канівська філія,с.Озерище,
3,II,Канівська філія,с.Ліпляво,
3,II,Канівська філія,с.Прохорівка,
3,II,Канівська філія,с.Сушки,
3,II,Канівська філія,с.Келеберда,
3,II,Канівська філія,м.Канів,
3,II,Канівська філія,м.Канів,Залізнична,
3,II,Канівська філія,м.Канів,Зарубської,
3,II,Канівська філія,м.Канів,Костенка,
3,II,Канівська філія,м.Канів,Івана Богуна,
3,II,Канівська філія,м.Канів,Новоселиця,
3,II,Канівська філія,м.Канів,Колгоспна,
3,II,Канівська філія,м.Канів,Дорошенка,
3,II,Канівська філія,м.Канів,Пилипенка,
3,II,Канівська філія,м.Канів,8 Березня,
3,II,Канівська філія,м.Канів,Чорновола,
3,II,Канівська філія,м.Канів,Леоніда Іщенка,
3,II,Канівська філія,м.Канів,Отамана Зеленого,
3,II,Канівська філія,м.Канів,Володимера Науменка,
3,II,Канівська філія,м.Канів,Ліскова,
3,II,Канівська філія,м.Канів,Миру,
3,II,Канівська філія,м.Канів,Перемоги,
3,II,Канівська філія,м.Канів,Трахтомирівська,
3,II,Канівська філія,м.Канів,Церетелі,
3,II,Канівська філія,м.Канів,Степова,
3,II,Канівська філія,м.Канів,Приймака Івана,
3,II,Канівська філія,м.Канів,Десантників,
3,II,Канівська філія,м.Канів,Дружби,
3,II,Канівська філія,м.Канів,Миколи Лисенка,
3,II,Канівська філія,м.Канів,Старицького,
3,II,Канівська філія,м.Канів,Степова,
3,II,Канівська філія,м.Канів,Татарченка,
3,II,Канівська філія,м.Канів,Дорошенка,
3,II,Чигиринська філія,м.Чигирин,П.Антоненка,
3,II,Чигиринська філія,м.Чигирин,Вільного Козацтва,
3,II,Чигиринська філія,м.Чигирин,Пушкіна,
3,II,Чигиринська філія,м.Чигирин,Херсонська,
3,II,Чигиринська філія,м.Чигирин,М.Залізняка,
3,II,Чигиринська філія,м.Чигирин,Йосипа Тукалького,
3,II,Чигиринська філія,м.Чигирин,П.Тетері,
3,II,Чигиринська філія,м.Чигирин,Б.Хмельницького,109-174
3,II,Чигиринська філія,м.Чигирин,П.Дорошенка,118-195
3,II,Чигиринська філія,м.Чигирин,Міліонна,120-193
3,II,Чигиринська філія,м.Чигирин,О.Найди,79-92
3,II,Чигиринська філія,м.Чигирин,Гайдамацька,
3,II,Чигиринська філія,м.Чигирин,М.Старицького,
3,II,Чигиринська філія,м.Чигирин,Гоголя,
3,II,Чигиринська філія,м.Чигирин,Ф.Коробки,
3,II,Чигиринська філія,м.Чигирин,Коцюбинського,
3,II,Чигиринська філія,м.Чигирин,І.Чабаненка,
3,II,Чигиринська філія,м.Чигирин,Кривоноса,
3,II,Чигиринська філія,м.Чигирин,Кошового,
3,II,Чигиринська філія,м.Чигирин,Перемоги,
3,II,Чигиринська філія,м.Чигирин,М.Залізняка,
3,II,Чигиринська філія,м.Чигирин,М.Вовчок,
3,II,Чигиринська філія,м.Чигирин,12 Грудня,
3,II,Чигиринська філія,м.Чигирин,Декабристів,
3,II,Чигиринська філія,м.Чигирин,Шкільний,
3,II,Чигиринська філія,м.Чигирин,Золотаренка,частково
3,II,Чигиринська філія,м.Чигирин,Дубового,
3,II,Чигиринська філія,м.Чигирин,Лермонтова,
3,II,Чигиринська філія,м.Чигирин,А.Чекаля,
3,II,Чигиринська філія,м.Чигирин,П.Похила,
3,II,Чигиринська філія,м.Чигирин,Чигиринський,
3,II,Чигиринська філія,м.Чигирин,родини Калішевських,
3,II,Чигиринська філія,м.Чигирин,Л.Українки,
3,II,Чигиринська філія,м.Чигирин,М.Залізняка,
3,II,Чигиринська філія,м.Чигирин,Херсонська,
3,II,Чигиринська філія,м.Чигирин,П.Тетері,
3,II,Чигиринська філія,м.Чигирин,Гайдамацька,
3,II,Чигиринська філія,м.Чигирин,М.Старицького,
3,II,Чигиринська філія,м.Чигирин,Йосипа Тукальського,
3,II,Чигиринська філія,м.Чигирин,Замкова,180-231
3,II,Чигиринська філія,м.Чигирин,Ірклійська,
3,II,Чигиринська філія,м.Чигирин,Б.Хмельницького,159-226
3,II,Чигиринська філія,м.Чигирин,П.Дорошенка,166-229
3,II,Чигиринська філія,м.Чигирин,Чехова,
3,II,Чигиринська філія,м.Чигирин,Міліонна,215-243
3,II,Чигиринська філія,м.Чигирин,Б.Крупницького,
3,II,Чигиринська філія,м.Чигирин,А.Яковліва,
3,II,Чигиринська філія,м.Чигирин,Я.Щириці,
3,II,Чигиринська філія,м.Чигирин,Космонавтів,
3,II,Чигиринська філія,м.Чигирин,Родини Рвачових,
3,II,Чигиринська філія,м.Чигирин,Я.Брюховецького,
3,II,Чигиринська філія,м.Чигирин,Запорізький,
3,II,Чигиринська філія,м.Чигирин,В.Терешкової,
3,II,Чигиринська філія,м.Чигирин,Литвиненка,
3,II,Чигиринська філія,м.Чигирин,Богуна,
3,II,Чигиринська філія,м.Чигирин,В.Чигирина,
3,II,Чигиринська філія,м.Чигирин,Гайдамацький,
3,II,Чигиринська філія,м.Чигирин,Гвардійський,
3,II,Жашківська філія,
3,II,Лисянська філія,с.Ріпки,
3,II,Лисянська філія,с.П.Попівка,частково
3,II,Лисянська філія,с.Вотилівка,
3,II,Лисянська філія,с.Федюківка,
3,II,Лисянська філія,с.Погибляк,частково
3,II,Лисянська філія,с.Виноград,
3,II,Лисянська філія,с.Т.Роги,
3,II,Лисянська філія,с.Шуб.Стави,
3,II,Лисянська філія,с.Михайлівка,
3,II,Лисянська філія,с.Кучківка,
3,II,Лисянська філія,с.Яблунівка,частково
3,II,Маньківська філія,с.Молодецьке,Молодіжна,
3,II,Маньківська філія,с.Молодецьке,Кобця,
3,II,Маньківська філія,с.Молодецьке,Центральна,
3,II,Маньківська філія,с.Молодецьке,Пушкіна,
3,II,Маньківська філія,с.Молодецьке,Пархоменка,
3,II,Маньківська філія,с.Молодецьке,Зої Космодем'янської,
3,II,Маньківська філія,с. Поташ,південна частина
3,II,Маньківська філія,с.Вікторівка,
3,II,Маньківська філія,с.Подібна,
3,II,Монастирищенська філія,с. Леськово,
3,II,Монастирищенська філія,с. Матвіїха,
3,II,Монастирищенська філія,с. Аврамівка,Центральна,частково
3,II,Монастирищенська філія,с.Аврамівка,
3,II,Монастирищенська філія,с. Нове Місто,Новоміська,
3,II,Монастирищенська філія,с. Нове Місто,Київська,
3,II,Монастирищенська філія,с. Нове Місто,Енергетична,
3,II,Монастирищенська філія,с. Нове Місто,Барвиста,
3,II,Монастирищенська філія,с. Нове Місто,Набережна,
3,II,Монастирищенська філія,с. Нове Місто,М. Леонтовича,
3,II,Монастирищенська філія,с. Нове Місто,Трудова,
3,II,Монастирищенська філія,с. Нове Місто,Н. Левицького,
3,II,Монастирищенська філія,с. Нове Місто,Степова,
3,II,Монастирищенська філія,с. Нове Місто,Береговий,
3,II,Монастирищенська філія,с. Нове Місто,Вербицького,
3,II,Монастирищенська філія,с. Нове Місто,Виноградна,
3,II,Монастирищенська філія,с. Нове Місто,Т. Шевченка,
3,II,Монастирищенська філія,с. Нове Місто,Українська,
3,II,Монастирищенська філія,с. Нове Місто,Світанкова,
3,II,Монастирищенська філія,с. Нове Місто,Дубрівська,
3,II,Монастирищенська філія,с. Нове Місто,Шемінського,
3,II,Монастирищенська філія,с. Сатанівка,
3,II,Монастирищенська філія,с. Покрівка,
3,II,Тальнівська філія,Кр.Коліна,
3,II,Тальнівська філія,Корсунка,
3,II,Тальнівська філія,Павлівка 1,
3,II,Тальнівська філія,Піщана,
3,II,Тальнівська філія,Чеснопіль,
3,II,Тальнівська філія,Добрянка,
3,II,Тальнівська філія,Лотошово,
3,II,Тальнівська філія,Колодисте,
3,II,Тальнівська філія,Глибочок,
3,II,Тальнівська філія,м. Тальне,Лікарня,
3,II,Тальнівська філія,м. Тальне,Філатова,
3,II,Тальнівська філія,м. Тальне,Зелений,
3,II,Тальнівська філія,м. Тальне,Небесної Сотні,
3,II,Тальнівська філія,м. Тальне,П. Орлика,
3,II,Тальнівська філія,м. Тальне,Павлова,
3,II,Тальнівська філія,м. Тальне,Зарічна,
3,II,Тальнівська філія,м. Тальне,Вишнева,
3,II,Тальнівська філія,м. Тальне,Котляревського,
3,II,Тальнівська філія,м. Тальне,Л. Українки,
3,II,Тальнівська філія,м. Тальне,Енергетиків,
3,II,Уманські енергетичні мережі,м.Умань,Аеродромна,
3,II,Уманські енергетичні мережі,м.Умань,Бажана,
3,II,Уманські енергетичні мережі,м.Умань,Берегова,
3,II,Уманські енергетичні мережі,м.Умань,Богуна Івана,
3,II,Уманські енергетичні мережі,м.Умань,Дружби,
3,II,Уманські енергетичні мережі,м.Умань,Затишна,
3,II,Уманські енергетичні мережі,м.Умань,Звірківська,
3,II,Уманські енергетичні мережі,м.Умань,Звенигородська,
3,II,Уманські енергетичні мережі,м.Умань,Зелена,
3,II,Уманські енергетичні мережі,м.Умань,Канівська,
3,II,Уманські енергетичні мережі,м.Умань,Кармелюка,
3,II,Уманські енергетичні мережі,м.Умань,Каштанова,
3,II,Уманські енергетичні мережі,м.Умань,Корсунь-Шевченківська,
3,II,Уманські енергетичні мережі,м.Умань,Космонавтів,
3,II,Уманські енергетичні мережі,м.Умань,Олеся Гончара,
3,II,Уманські енергетичні мережі,м.Умань,Лесі Українки,
3,II,Уманські енергетичні мережі,м.Умань,Миру,
3,II,Уманські енергетичні мережі,м.Умань,Житній,
3,II,Уманські енергетичні мережі,м.Умань,Одеська,
3,II,Уманські енергетичні мережі,м.Умань,Благовісна,
3,II,Уманські енергетичні мережі,м.Умань,Остапа Вишні,
3,II,Уманські енергетичні мережі,м.Умань,Миколи Шептицького,
3,II,Уманські енергетичні мережі,м.Умань,Пирогова,
3,II,Уманські енергетичні мережі,м.Умань,Південна,
3,II,Уманські енергетичні мережі,м.Умань,Піщана,
3,II,Уманські енергетичні мережі,м.Умань,Повітрофлотська,
3,II,Уманські енергетичні мережі,м.Умань,Поріднених міст,
3,II,Уманські енергетичні мережі,м.Умань,Рєпіна,
3,II,Уманські енергетичні мережі,м.Умань,Річкова,
3,II,Уманські енергетичні мережі,м.Умань,Саксаганського,
3,II,Уманські енергетичні мережі,м.Умань,Смілянська,
3,II,Уманські енергетичні мережі,м.Умань,Сонячна,
3,II,Уманські енергетичні мережі,м.Умань,Степова,
3,II,Уманські енергетичні мережі,м.Умань,Соломії Крушельницької,
3,II,Уманські енергетичні мережі,м.Умань,Тальнівська,
3,II,Уманські енергетичні мережі,м.Умань,Ігоря Сікорського,
3,II,Уманські енергетичні мережі,м.Умань,Трояндова,
3,II,Уманські енергетичні мережі,м.Умань,Хмельницького Богдана,
3,II,Уманські енергетичні мережі,м.Умань,Мирослава Скорика,
3,II,Уманські енергетичні мережі,м.Умань,Черкаська,
3,II,Уманські енергетичні мережі,м.Умань,Чигиринська,
3,II,Уманські енергетичні мережі,м.Умань,Кобзарева,
3,II,Уманські енергетичні мережі,м.Умань,Шосейна,
3,II,Уманські енергетичні мережі,м.Умань,Шполянська,
3,II,Уманські енергетичні мережі,м.Умань,1-ша Східна,
3,II,Уманські енергетичні мережі,м.Умань,2-га Східна,
3,II,Уманські енергетичні мережі,м.Умань,3-тя Східна,
3,II,Уманські енергетичні мережі,м.Умань,Святотроїцька,
3,II,Уманські енергетичні мережі,м.Умань,Михайлівська,
3,II,Уманські енергетичні мережі,м.Умань,Козацька,
3,II,Уманські енергетичні мережі,м.Умань,Горіхова,
3,II,Уманські енергетичні мережі,м.Умань,Михайла Драгоманова,
3,II,Уманські енергетичні мережі,м.Умань,Хоткевича,
3,II,Уманські енергетичні мережі,м.Умань,Вишивана,
3,II,Уманські енергетичні мережі,м.Умань,Івана Багряного,
3,II,Уманські енергетичні мережі,м.Умань,Терещенків,
3,II,Уманські енергетичні мережі,м.Умань,Симоненка,
3,II,Уманські енергетичні мережі,м.Умань,Оксамитова,
3,II,Уманські енергетичні мережі,м.Умань,Юрія Гаврилюка,
3,II,Уманські енергетичні мережі,м.Умань,Кумановського,
3,II,Уманські енергетичні мережі,м.Умань,Медовий,
3,II,Уманські енергетичні мережі,м.Умань,Київська,
3,II,Уманські енергетичні мережі,м.Умань,Київський,
3,II,Уманські енергетичні мережі,м.Умань,Олександра Загродського,
3,II,Уманські енергетичні мережі,м.Умань,Гаврила Базильського,
3,II,Уманські енергетичні мережі,м.Умань,Єднання,
3,II,Уманські енергетичні мережі,м.Умань,Павлова,
3,II,Уманські енергетичні мережі,м.Умань,Тищика,
3,II,Уманські енергетичні мережі,м.Умань,Київська,
3,II,Уманські енергетичні мережі,м.Умань,Павлова,
3,II,Уманські енергетичні мережі,м.Умань,Шевченка,
3,II,Уманські енергетичні мережі,с.Родниківка,
3,II,Уманські енергетичні мережі,Софіївка,Симона Петлюри,
3,II,Уманські енергетичні мережі,Софіївка,Черняховського,
3,II,Уманські енергетичні мережі,Софіївка,Черняховського3,
3,II,Уманські енергетичні мережі,Софіївка,Глібка,
3,II,Уманські енергетичні мережі,м.Умань,Інститутська,
3,II,Уманські енергетичні мережі,м.Умань,Бетховена,
3,II,Уманські енергетичні мережі,м.Умань,Вавилова,
3,II,Уманські енергетичні мережі,м.Умань,Вільямса,
3,II,Уманські енергетичні мережі,м.Умань,Глібка,
3,II,Уманські енергетичні мережі,м.Умань,Василя Захаренка,
3,II,Уманські енергетичні мережі,м.Умань,Докучаєва,
3,II,Уманські енергетичні мережі,м.Умань,Інститутська,
3,II,Уманські енергетичні мережі,м.Умань,Єднання,
3,II,Уманські енергетичні мережі,м.Умань,Київська,
3,II,Уманські енергетичні мережі,м.Умань,Захисників України,
3,II,Уманські енергетичні мережі,м.Умань,Марії Примаченко,
3,II,Уманські енергетичні мережі,м.Умань,Симона Петлюри,
3,II,Уманські енергетичні мережі,м.Умань,Мічуріна,
3,II,Уманські енергетичні мережі,м.Умань,Площа Перемоги,
3,II,Уманські енергетичні мережі,м.Умань,Павлова,
3,II,Уманські енергетичні мережі,м.Умань,Черняховського,
3,II,Уманські енергетичні мережі,м.Умань,Оранжерейна,
3,II,Уманські енергетичні мережі,м.Умань,Кумановського,
3,II,Уманські енергетичні мережі,м.Умань,Слобідська,
3,II,Уманські енергетичні мережі,м.Умань,Бандери Степана,
3,II,Уманські енергетичні мережі,м.Умань,Білогрудівська,
3,II,Уманські енергетичні мережі,с.Старі Бабани,
3,II,Уманські енергетичні мережі,с.Косенівка,
3,II,Уманські енергетичні мережі,с.Танське,
3,II,Уманські енергетичні мережі,с.Старі Бабани,
3,II,Уманські енергетичні мережі,с.Старі Бабани,
3,II,Уманські енергетичні мережі,с.Танське,
3,II,Уманські енергетичні мережі,с.Старі Бабани,
3,II,Уманські енергетичні мережі,с.Пугачівка,
3,II,Христинівська філія,м.Христинівка,С.Попика,
3,II,Христинівська філія,м.Христинівка,І.Валюка,
3,II,Христинівська філія,м.Христинівка,Гонти,
3,II,Христинівська філія,м.Христинівка,І.Сірка,
3,II,Христинівська філія,м.Христинівка,Музична,
3,II,Христинівська філія,м.Христинівка,Наконечного,
3,II,Христинівська філія,м.Христинівка,Флорештська,
3,II,Христинівська філія,м.Христинівка,В.Чорновола,
3,II,Христинівська філія,м.Христинівка,Ювілейна,
3,II,Христинівська філія,м.Христинівка,Шевченка,
3,II,Христинівська філія,м.Христинівка,Соборна,
3,II,Христинівська філія,м.Христинівка,Героїв Крут,
3,II,Христинівська філія,м.Христинівка,Небесної сотні,
3,II,Христинівська філія,м.Христинівка,Українська,
3,II,Христинівська філія,м.Христинівка,Святотроїцька,
3,II,Христинівська філія,м.Христинівка,М.Терещенка,
3,II,Христинівська філія,м.Христинівка,Козацька,
3,II,Христинівська філія,м.Христинівка,Володимирська,
3,II,Христинівська філія,м.Христинівка,В.Івасюка,
3,II,Христинівська філія,м.Христинівка,Революції гідності,
3,II,Христинівська філія,м.Христинівка,І.Франка,
3,II,Христинівська філія,м.Христинівка,Героїв Холодного Яру,
3,II,Христинівська філія,м.Христинівка,Транспортна,
3,II,Христинівська філія,м.Христинівка,Локомотивна,
3,II,Христинівська філія,м.Христинівка,Миру,
3,II,Христинівська філія,м.Христинівка,О.Береста,
3,II,Христинівська філія,м.Христинівка,Вокзальна,
3,II,Христинівська філія,м.Христинівка,В.Стуса,
3,II,Христинівська філія,м.Христинівка,Симиренків,
3,II,Христинівська філія,м.Христинівка,І.Багряного,
3,II,Христинівська філія,м.Христинівка,М.Залізняка,
3,II,Христинівська філія,м.Христинівка,Р.Шухевича,
3,II,Христинівська філія,м.Христинівка,Аеродромна,
3,II,Христинівська філія,м.Христинівка,П.Орлика,
3,II,Христинівська філія,м.Христинівка,В.Симоненка,
3,II,Христинівська філія,м.Христинівка,Гайдамацька,
3,II,Христинівська філія,м.Христинівка,Кармелюка,
3,II,Христинівська філія,м.Христинівка,Першотравнева,
3,II,Христинівська філія,м.Христинівка,Ярослава Мудрого,
3,II,Христинівська філія,м.Христинівка,М.Старицького,
3,II,Христинівська філія,м.Христинівка,В.Любчича,
3,II,Христинівська філія,м.Христинівка,І.Мазепи,
3,II,Христинівська філія,м.Христинівка,Сивобокіленка,
3,II,Христинівська філія,м.Христинівка,Молодіжна,
3,II,Христинівська філія,м.Христинівка,Л.Українки,
3,II,Христинівська філія,м.Христинівка,Турчака,
3,II,Христинівська філія,м.Христинівка,В.Олійника,
3,II,Христинівська філія,м.Христинівка,С.Петлюри,
3,II,Христинівська філія,м.Христинівка,Космонавтики,
3,II,Христинівська філія,м.Христинівка,Лісна,
3,II,Христинівська філія,м.Христинівка,Карбовського,
3,II,Христинівська філія,м.Христинівка,Гонти,
3,II,Христинівська філія,м.Христинівка,Музичний,
3,II,Христинівська філія,м.Христинівка,Небесної сотні,
3,II,Христинівська філія,м.Христинівка,Героїв Крут,
3,II,Христинівська філія,м.Христинівка,Н.Терещенка,
3,II,Христинівська філія,м.Христинівка,Козацький,
3,II,Христинівська філія,м.Христинівка,Чумацький,
3,II,Христинівська філія,м.Христинівка,Миру,
3,II,Христинівська філія,м.Христинівка,В.Стуса,
3,II,Христинівська філія,м.Христинівка,Вокзальний,
3,II,Христинівська філія,м.Христинівка,Сонячний,
3,II,Христинівська філія,м.Христинівка,М.Залізняка,
1,II,Канівська філія,с.Межиріч,
1,II,Канівська філія,с.Лука,
1,II,Канівська філія,с.Горобівка,
1,II,Канівська філія,с.Попівка,
1,II,Канівська філія,с.Буда-Горобівська,
1,II,Канівська філія,с.Бабичі,
1,II,Канівська філія,с.Гамарня,
1,II,Канівська філія,с.Хмільна,
1,II,Канівська філія,с.Хутір-Хмільна,
1,II,Канівська філія,с.Кононча,
1,II,Канівська філія,с.Пекарі,
1,II,Канівська філія,с.Михайлівка,
1,II,Канівська філія,с.Синявка,
1,II,Канівська філія,с.Козарівка,
1,II,Канівська філія,селещеСтепанецьке,
1,II,Канівська філія,с.Малий Ржавець,
1,II,Канівська філія,с.Яблунів,
1,II,Канівська філія,с.Полствин,
1,II,Канівська філія,с.Пилява,
1,II,Канівська філія,с.Копіювато,
1,II,Канівська філія,совхоз Копіюватський,
1,II,Канівська філія,с.Мартинівка,
1,II,Канівська філія,с.Поташня,
1,II,Канівська філія,с.Ключники,
1,II,Канівська філія,с.Дарівка,
1,II,Канівська філія,с.Таганча,
1,II,Канівська філія,с.Мельники,
1,II,Канівська філія,с.Голяки,
1,II,Канівська філія,с.Лізки,
1,II,Канівська філія,с.Беркозівка,
1,II,Канівська філія,с.Ново Українка,
1,II,Канівська філія,м.Канів,Енергетиків,50-99
1,II,Канівська філія,м.Канів,Тичини,12-20
1,II,Канівська філія,м.Канів,Білінського,1-30
1,II,Чигиринська філія,с.Боровиця,
1,II,Чигиринська філія,с.Топилівка,
1,II,Чигиринська філія,с.Боровиця,
1,II,Чигиринська філія,с.Худоліївка,
1,II,Чигиринська філія,с.Трушівці,
1,II,Чигиринська філія,с.Медведівка,частина
1,II,Жашківська філія,м.Жашків,Голівська,
1,II,Жашківська філія,м.Жашків,Різдвяна,
1,II,Жашківська філія,м.Жашків,Березова,
1,II,Жашківська філія,м.Жашків,Серпнева,
1,II,Жашківська філія,м.Жашків,Малинова,
1,II,Жашківська філія,м.Жашків,Яблунева,
1,II,Жашківська філія,м.Жашків,Виноградна,
1,II,Жашківська філія,м.Жашків,Польова,
1,II,Жашківська філія,м.Жашків,Ляшенка,
1,II,Жашківська філія,м.Жашків,Джерельна,
1,II,Жашківська філія,м.Жашків,Загородня,
1,II,Жашківська філія,м.Жашків,Козацька,
1,II,Жашківська філія,м.Жашків,Котляревського,
1,II,Жашківська філія,м.Жашків,Романтична,
1,II,Жашківська філія,м.Жашків,Солов'їна,
1,II,Жашківська філія,м.Жашків,Коцюбинського,
1,II,Жашківська філія,м.Жашків,Зарічна,
1,II,Жашківська філія,м.Жашків,Натанівська,
1,II,Жашківська філія,м.Жашків,Робітнича,
1,II,Жашківська філія,м.Жашків,Миколи Лисенка,
1,II,Жашківська філія,м.Жашків,Радісна,
1,II,Жашківська філія,м.Жашків,Пірогова,
1,II,Жашківська філія,м.Жашків,Лікарняна,
1,II,Жашківська філія,м.Жашків,Черкаська,
1,II,Жашківська філія,м.Жашків,Молодіжна,
1,II,Жашківська філія,м.Жашків,Сегія Короля,
1,II,Жашківська філія,м.Жашків,Кармелюка,
1,II,Жашківська філія,м.Жашків,Шевченка,
1,II,Жашківська філія,м.Жашків,Добровольців,
1,II,Жашківська філія,м.Жашків,Миротворча,
1,II,Жашківська філія,м.Жашків,Містечкова,
1,II,Жашківська філія,м.Жашків,8 Березня,
1,II,Жашківська філія,м.Жашків,Соборна,
1,II,Жашківська філія,м.Жашків,Макаренка,
1,II,Жашківська філія,м.Жашків,Шкільна,
1,II,Жашківська філія,м.Жашків,Поповича,
1,II,Жашківська філія,м.Жашків,Покрови,
1,II,Жашківська філія,м.Жашків,Петра Власюка,
1,II,Жашківська філія,м.Жашків,Сосюри,
1,II,Жашківська філія,м.Жашків,Рильського,
1,II,Жашківська філія,м.Жашків,Остапа Вишні,
1,II,Жашківська філія,м.Жашків,Панаса Мирного,
1,II,Жашківська філія,м.Жашків,Глібова,
1,II,Жашківська філія,с.Пугачівка,
1,II,Жашківська філія,с.Адамівка,
1,II,Жашківська філія,с.Шуляки,
1,II,Жашківська філія,с.Кривчунка,
1,II,Жашківська філія,с.Житники,
1,II,Жашківська філія,с.Леміщиха,
1,II,Жашківська філія,с.Олександрівка,
1,II,Жашківська філія,с.Литвинівка,
1,II,Лисянська філія,смт.Лисянка,
1,II,Лисянська філія,смт.Лисянка,Олега Коваля,частина
1,II,Лисянська філія,смт.Лисянка,Вільного козацтва,
1,II,Лисянська філія,смт.Лисянка,Громова,
1,II,Лисянська філія,смт.Лисянка,Іллі Шульги,
1,II,Лисянська філія,смт.Лисянка,Козацький,
1,II,Лисянська філія,смт.Лисянка,Симеренківська,
1,II,Лисянська філія,смт.Лисянка,Івана Мазепи,
1,II,Лисянська філія,смт.Лисянка,Пилипа Орлика,
1,II,Лисянська філія,смт.Лисянка,Шевченка,
1,II,Лисянська філія,смт.Лисянка,Шевченка,
1,II,Лисянська філія,смт.Лисянка,Володимира Великого,
1,II,Лисянська філія,смт.Лисянка,Богуславський,
1,II,Лисянська філія,смт.Лисянка,Нагірна,
1,II,Лисянська філія,смт.Лисянка,Пушкіна,
1,II,Лисянська філія,смт.Лисянка,Овражна,
1,II,Лисянська філія,с.Почапенці,
1,II,Лисянська філія,с.Верещаки,
1,II,Лисянська філія,с.Журженці,част.
1,II,Лисянська філія,с.Будище,част.
1,II,Лисянська філія,с.Чеснівка,
1,II,Лисянська філія,с.Писарівка,
1,II,Лисянська філія,с.Хиженці,
1,II,Лисянська філія,с.Буда,
1,II,Лисянська філія,с.Журженці,
1,II,Лисянська філія,с.Петрівська Гута,
1,II,Лисянська філія,смт.Лисянка,Бужанський,
1,II,Лисянська філія,смт.Лисянка,Київська,
1,II,Маньківська філія,с. Буки (Антонівка),
1,II,Маньківська філія,с. Кислин,
1,II,Маньківська філія,с. Кути,
1,II,Маньківська філія,Нова Гребля,част.
1,II,Маньківська філія,смт Буки,
1,II,Маньківська філія,с.Березівка,
1,II,Маньківська філія,с.Ч.Кам'янка,частина
1,II,Маньківська філія,смт. Буки,Аерофлотська,
1,II,Маньківська філія,с.Багва,
1,II,Маньківська філія,с.Русалівка,
1,II,Маньківська філія,с.Ульянівка,
1,II,Маньківська філія,с. Кривець,
1,II,Маньківська філія,с. Рудка,
1,II,Маньківська філія,смт. Буки,
1,II,Монастирищенська філія,м.Монастирище,Миру,"35, 33, 20, 18"
1,II,Монастирищенська філія,м.Монастирище,Сагайдачного,2
1,II,Монастирищенська філія,м.Монастирище,Соборна,"111, 105, 107"
1,II,Монастирищенська філія,м.Монастирище,Д. Сайчука,13а
1,II,Монастирищенська філія,м.Монастирище,Б. Хмельницького,"34, 36"
1,II,Монастирищенська філія,м.Монастирище,І, Богуна,"3,1"
1,II,Монастирищенська філія,с. Цибулів,
1,II,Монастирищенська філія,с. Антоніна,
1,II,Монастирищенська філія,с. Шарниполь,
1,II,Монастирищенська філія,с. Зарубинці,
1,II,Монастирищенська філія,с. Владиславчик,частково
1,II,Монастирищенська філія,с. Івахни,
1,II,Монастирищенська філія,с. Долинка,
1,II,Тальнівська філія,м. Тальне,Урожайна,
1,II,Тальнівська філія,м. Тальне,Холодноярська,
1,II,Тальнівська філія,м. Тальне,Небесної Сотні,
1,II,Тальнівська філія,м. Тальне,Вишнева,
1,II,Тальнівська філія,м. Тальне,Багряна,
1,II,Тальнівська філія,м. Тальне,Урожайний,
1,II,Тальнівська філія,м. Тальне,Перемоги,
1,II,Тальнівська філія,м. Тальне,Замкова,
1,II,Тальнівська філія,м. Тальне,Набережна,
1,II,Тальнівська філія,м. Тальне,Виноградна,
1,II,Тальнівська філія,м. Тальне,Гайдамацька,
1,II,Тальнівська філія,м. Тальне,Благовіснийц,
1,II,Тальнівська філія,м. Тальне,Шкільна,
1,II,Тальнівська філія,м. Тальне,Проценка,
1,II,Тальнівська філія,м. Тальне,Паращука,
1,II,Тальнівська філія,м. Тальне,Святотроїцька,
1,II,Тальнівська філія,с Левада,
1,II,Тальнівська філія,Білашки,Лісова
1,II,Тальнівська філія,Білашки,Майданецька
1,II,Тальнівська філія,Білашки,бр. Макодзебів
1,II,Тальнівська філія,Білашки,Козенюків
1,II,Тальнівська філія,Білашки,Набережна
1,II,Тальнівська філія,м. Тальне,І. Богуна,
1,II,Тальнівська філія,м. Тальне,Шкільний,
1,II,Тальнівська філія,м. Тальне,Соборна,
1,II,Тальнівська філія,м. Тальне,Захисників України,
1,II,Тальнівська філія,м. Тальне,Плесо,
1,II,Тальнівська філія,м. Тальне,Вільних Козаків,
1,II,Тальнівська філія,м. Тальне,Інженерна,
1,II,Тальнівська філія,м. Тальне,Православна,
1,II,Тальнівська філія,м. Тальне,Вокзальна,
1,II,Тальнівська філія,с. Здобуток,
1,II,Тальнівська філія,с. Глибочок,Н. Сотні,
1,II,Тальнівська філія,с. Глибочок,Вишнева,
1,II,Тальнівська філія,с. Глибочок,Набержна,
1,II,Тальнівська філія,с. Глибочок,Замлинівська,
1,II,Тальнівська філія,с. Глибочок,Станкевича,
1,II,Тальнівська філія,с. Глибочок,Шамрая,
1,II,Тальнівська філія,с. Глибочок,Заверталюка,
1,II,Уманські енергетичні,м.Умань,Вокзальна,
1,II,Уманські енергетичні,м.Умань,Дерев'янка,
1,II,Уманські енергетичні,м.Умань,Михайла Уманця,
1,II,Уманські енергетичні,м.Умань,Вокзальна,
1,II,Уманські енергетичні,м.Умань,Князів Острозьких,
1,II,Уманські енергетичні,м.Умань,Європейська,
1,II,Уманські енергетичні,м.Умань,Євгена Коновальця,
1,II,Уманські енергетичні,м.Умань,Вячеслава Чорновола,
1,II,Уманські енергетичні,м.Умань,Садовий,
1,II,Уманські енергетичні,м.Умань,Республіканська,
1,II,Уманські енергетичні,м.Умань,Телефонний,
1,II,Уманські енергетичні,м.Умань,Суровцевої,
1,II,Уманські енергетичні,м.Умань,Волонтерів,
1,II,Уманські енергетичні,м.Умань,Пожарського,
1,II,Уманські енергетичні,м.Умань,Василіанська,
1,II,Уманські енергетичні,м.Умань,Прохожа,
1,II,Уманські енергетичні,м.Умань,Туристів,
1,II,Уманські енергетичні,м.Умань,Робоча,
1,II,Уманські енергетичні,м.Умань,Садова,
1,II,Уманські енергетичні,м.Умань,Софіївська,
1,II,Уманські енергетичні,м.Умань,Східна,
1,II,Уманські енергетичні,м.Умань,Шевченка,
1,II,Уманські енергетичні,м.Умань,Шлямара Ігоря,
1,II,Уманські енергетичні,м.Умань,Суровцової,
1,II,Уманські енергетичні,м.Умань,Мала Садова,
1,II,Уманські енергетичні,м.Умань,Васильківська,
1,II,Уманські енергетичні,м.Умань,Стуса,
1,II,Уманські енергетичні,м.Умань,Олександрівська,
1,II,Уманські енергетичні,м.Умань,Комарницького,
1,II,Уманські енергетичні,м.Умань,Базарна,
1,II,Уманські енергетичні,м.Умань,Європейська,
1,II,Уманські енергетичні,м.Умань,Потоцького,
1,II,Уманські енергетичні,м.Умань,Демуцького,
1,II,Уманські енергетичні,м.Умань,Велика Фонтанна,
1,II,Уманські енергетичні,м.Умань,Берегова,
1,II,Уманські енергетичні,м.Умань,Малофонтанна,
1,II,Уманські енергетичні,м.Умань,Гоголя,
1,II,Уманські енергетичні,м.Умань,Осипенка,
1,II,Уманські енергетичні,м.Умань,Котляревського,
1,II,Уманські енергетичні,м.Умань,Визволителів,
1,II,Уманські енергетичні,с.Городниця,
1,II,Уманські енергетичні,с.Колодисте,
1,II,Уманські енергетичні,с.Затишок,
1,II,Уманські енергетичні,с.Ладижинка,
1,II,Уманські енергетичні,с.Фурманка,
1,II,Уманські енергетичні,с.Ропотуха,
1,II,Уманські енергетичні,с.Шарин,
1,II,Уманські енергетичні,с.Громи,
1,II,Уманські енергетичні,с.Текуча,
1,II,Уманські енергетичні,с.Ладижинка,
1,II,Уманські енергетичні,с.Рижавка,
1,II,Уманські енергетичні,с.Колодисте,
1,II,Уманські енергетичні,с.Паланка,
1,II,Уманські енергетичні,с.Кочержинці,
1,II,Уманські енергетичні,с.Максимівка,
1,II,Уманські енергетичні,с.Юрківка,
1,II,Уманські енергетичні,с.Черповоди,
1,II,Уманські енергетичні,с.Посухівка,
1,II,Уманські енергетичні,с.Антонівка,
1,II,Уманські енергетичні,с. Малий затишок,
1,II,Уманські енергетичні,с.Томашівка,Зарічна,
1,II,Уманські енергетичні,с.Томашівка,Братів Курінних,
1,II,Христинівська філія,с.Синиця,
1,II,Христинівська філія,с.Осітна,
1,II,Христинівська філія,с.К.Гребля,Польова,
1,II,Христинівська філія,с.К.Гребля,Миру,
1,II,Христинівська філія,с.К.Гребля,Набережна,
3,I,Городищенська філія,смт.Вільшана,Шевченка,
3,I,Городищенська філія,смт.Вільшана,Короленка,
3,I,Городищенська філія,смт.Вільшана,Зоряна,
3,I,Городищенська філія,смт.Вільшана,Миру,
3,I,Городищенська філія,смт.Вільшана,Калабердіна,
3,I,Городищенська філія,смт.Вільшана,Травнева,
3,I,Городищенська філія,смт.Вільшана,Коцюбинського,
3,I,Городищенська філія,смт.Вільшана,Нова,
3,I,Городищенська філія,смт.Вільшана,Загреблянська,
3,I,Городищенська філія,смт.Вільшана,Свободи,
3,I,Городищенська філія,смт.Вільшана,Гайдамацька,
3,I,Городищенська філія,смт.Вільшана,Набережна,
3,I,Городищенська філія,смт.Вільшана,Пушкіна,
3,I,Городищенська філія,смт.Вільшана,Вільшанська,
3,I,Городищенська філія,смт.Вільшана,Молодіжна,
3,I,Городищенська філія,смт.Вільшана,Гоголя,
3,I,Городищенська філія,смт.Вільшана,Л.Українки,
3,I,Городищенська філія,смт.Вільшана,Захарова,
3,I,Городищенська філія,смт.Вільшана,Партизанська,
3,I,Городищенська філія,смт.Вільшана,Нижня Набережна,
3,I,Городищенська філія,смт.Вільшана,Кривоноса,
3,I,Городищенська філія,смт.Вільшана,Загреблянський,
3,I,Городищенська філія,смт.Вільшана,Короленка,
3,I,Городищенська філія,смт.Вільшана,Миру,
3,I,Городищенська філія,смт.Вільшана,Паустовського,
3,I,Городищенська філія,смт.Вільшана,Коцюбинського,
3,I,Городищенська філія,смт.Вільшана,Л.Українки,
3,I,Городищенська філія,смт.Вільшана,Набережний,
3,I,Городищенська філія,смт.Вільшана,Партизанський,
3,I,Городищенська філія,смт.Вільшана,Травневий,
3,I,Городищенська філія,смт.Вільшана,Шевченка,
3,I,Городищенська філія,с.Вербівка,
3,I,Городищенська філія,смт. Вільшана,Загреблянська,
3,I,Городищенська філія,смт. Вільшана,Вільшанська,
3,I,Городищенська філія,смт. Вільшана,Шевченка,
3,I,Городищенська філія,с.Петрики,
3,I,Городищенська філія,с.Сегединці,
3,I,Городищенська філія,с.Журавка,
3,I,Городищенська філія,смт. Вільшана,Шевченка,
3,I,Городищенська філія,смт. Вільшана,Зелена,
3,I,Городищенська філія,смт. Вільшана,Зарічна,
3,I,Городищенська філія,смт. Вільшана,Польова,
3,I,Городищенська філія,смт. Вільшана,Паустовського,
3,I,Городищенська філія,смт. Вільшана,Сагайдачний хутір,
3,I,Городищенська філія,смт. Вільшана,Захарова,
3,I,Городищенська філія,смт. Вільшана,Гагаріна,
3,I,Городищенська філія,смт. Вільшана,Правди,
3,I,Городищенська філія,смт. Вільшана,Квітнева,
3,I,Городищенська філія,с.Товста,
3,I,Городищенська філія,с.Зелена Діброва,
3,I,Драбівська філія,ст. Драбів,
3,I,Драбівська філія,с.Білоусівка,
3,I,Драбівська філія,с.Мехедівка,
3,I,Драбівська філія,с.Бойківщина,
3,I,Драбівська філія,с.Олімпіадівка,
3,I,Драбівська філія,с.Козаче,
3,I,Драбівська філія,с.Митлашівка,
3,I,Драбівська філія,с.Перервенці,
3,I,Драбівська філія,с.Ковтунівка,
3,I,Драбівська філія,с.Остапівка,Шевченка,част.
3,I,Драбівська філія,с.Остапівка,Шкільна,част.
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шполянська,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Козачанська,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Колгоспна,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченків Край,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Любомира Гузара,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Виговського,71
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Благовісна,"77, 77д, 79, 81, 83, 83а, 85, 86, 92, 92а, 94, 96"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Василя Стуса,"25, 25а, 25б, 25в, 27, 46, 48, 50, 52"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,В'ячеслава Чорновола,"33б, 35, 36, 39, 40, 42, 46, 48, 50, 55"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Дружби,"62, 65, 72, 74, 76, 79, 87, 91, 93, 95, 108"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,"38, 40-45, 44а, 47-56б, 54/10, 60-63, 65, 66, 68, 68а, 69, 69а, 71, 75, 77, 79, 81"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Марії Примаченко,14
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Миколи Міхновського,"1, 27, 39"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,"1, 3а, 5, 18, 20, 23, 24, 27-30"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Софії Терещенко,"11, 11а, 11б, 15, 17, 18, 18а, 18б, 30, 30а, 32, 34, 34а, 36, 38, 40, 42"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Тітаренка,49
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,"67, 69, 71/3, 78, 80, 80/5, 81, 82, 89, 90, 90/1, 90а, 91, 92, 93, 93/17, 93/33, 94, 96, 97, 99, 101, 101а, 103, 105, 107"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченка,"1б, 8, 10, 12а, 14, 18, 20, 31, 33, 35, 35б, 87, 93/18"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,І. Бардика,1-19
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Грушевського,131
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,В'ячеслава Чорновола,71-125а
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Василя Варченка,2-22
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гоголя,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Грушевського,155-182
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Жовтобрюха,6-15
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Звенигородська,2-122
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Виговського,51-101
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Козачанська,2-77
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,2-37
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,39
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,46
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,57-59
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,64
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,67
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,70
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,72-74
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,76
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,78
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,80
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Криницького,12-41
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Никодима Смоктія,1-75
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,7-17
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,19
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,21
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,22
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,25
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,26
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,О. Кошиця,31-60
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Свободи,82-137
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Софії Терещенко,43-48
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Тітаренка,6-21
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Українська,1-78
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Хамка,3-20
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Хохлова,6-58
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Чикаленка,21-38а
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Черняховського,8-20
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченка,20-30
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченка,32
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченка,34
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Шевченка,36-73
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Грибоєдова,1-19
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Коновала,2-16
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Леоніда Каденюка,1-11
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Левадний,1-11
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Ломоносова,1-29
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Нечуя-Левицького,1-20
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Північний,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Святослава Хороброго,
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Черкаський,1-23
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Чернишевського,1-38
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Богдана Хмельницького,"11-15, 33"
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Павла Скоропадського,42-44
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Нова (Зв),
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Пилипа Орлика,1-89
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Григорія Сковороди,1-20
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Богачівський,1-5
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Вокзальний,1-10
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Овражний,1-14
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Сонячний,1-9
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Студентський,1-10
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Романа Шухевича,1-10
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Михайла Старицького,22-60
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Олександра Довженка,1-34
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Дружби,1-36
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Каленкина Мишковича,1-15
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Комарова,1-22
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Космонавтів,1-17
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Грушевського,1-34
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Фотія Красицького,1-28
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Радоновський,1-20
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гетьмана Сагайдачного,2-67
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Лівобережна,1-66
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Вишневий,1-19
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Огієнка,1-18
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Братів Чучулаків,1-14
3,I,ВСП Звенигородські ЕМ,м. Звенигородка,Червонянська,1-14
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Благовісна,77-116
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Василя Стуса,1-52
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Софії Терещенко,11-34
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,просп. Шевченка,69-90
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,просп. Шевченка,98
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,просп. Шевченка,101
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,просп. Шевченка,107
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,просп. Шевченка,111
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,В'ячеслава Чорновола,35-50
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Кримського,60-63
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Миколи Міхновського,27
3,I,ВСП Звенигородські ЕМ,м.Звенигородка,Дружби,63-108
3,I,ВСП Звенигородські ЕМ,с.Шевченково,
3,I,ВСП Звенигородські ЕМ,х.Коново-Івасів,
3,I,Золотоніські ЕМ,с.Гельмязов,Соборна,
3,I,Золотоніські ЕМ,с.Гельмязов,Соборний,
3,I,Золотоніські ЕМ,с.Гельмязов,Яблунева,
3,I,Золотоніські ЕМ,с.Гельмязов,Садова,
3,I,Золотоніські ЕМ,с.Гельмязов,Героя І.Чорного,
3,I,Золотоніські ЕМ,с.Гельмязов,Центральна,
3,I,Золотоніські ЕМ,с.Гельмязов,Кобзаря,
3,I,Золотоніські ЕМ,с.Гельмязов,Нова,
3,I,Золотоніські ЕМ,с.Гельмязов,Єдності,
3,I,Золотоніські ЕМ,с.Гельмязов,Молодіжна,
3,I,Золотоніські ЕМ,с.Гельмязов,Новоселівська,
3,I,Золотоніські ЕМ,с.Гельмязов,Новоселівський,
3,I,Золотоніські ЕМ,с.Гельмязов,Європейська,
3,I,Золотоніські ЕМ,с.Гельмязов,Садовий,
3,I,Золотоніські ЕМ,с.Гельмязов,Парковий,
3,I,Золотоніські ЕМ,с.Гельмязов,Корольова,
3,I,Золотоніські ЕМ,с.Софіївка,Черкаський шлях,
3,I,Золотоніські ЕМ,с.Софіївка,Садова,
3,I,Золотоніські ЕМ,с.Софіївка,Шляховий,
3,I,Золотоніські ЕМ,с.Софіївка,Галини Лисенко,
3,I,Золотоніські ЕМ,с.Софіївка,Гоголя,
3,I,Золотоніські ЕМ,с.Софіївка,Нова,
3,I,Золотоніські ЕМ,с.Софіївка,Молодіжна,
3,I,Золотоніські ЕМ,с.Софіївка,Садовий,
3,I,Золотоніські ЕМ,с.Софіївка,Комарова,
3,I,Золотоніські ЕМ,с. Гладківщина,Центральна,
3,I,Золотоніські ЕМ,с. Гладківщина,Гагаріна,
3,I,Золотоніські ЕМ,с. Гладківщина,Шевченка,
3,I,Золотоніські ЕМ,с. Гладківщина,Шевченка,
3,I,Золотоніські ЕМ,с. Гладківщина,Шкільний,
3,I,Золотоніські ЕМ,с. Гладківщина,Миру,
3,I,Золотоніські ЕМ,с. Гладківщина,Шкільна,
3,I,Золотоніські ЕМ,с. Деньги,Садова,
3,I,Золотоніські ЕМ,с. Деньги,Центральна,
3,I,Золотоніські ЕМ,с. Деньги,Ромашевського,
3,I,Золотоніські ЕМ,с. Деньги,Козацький,
3,I,Золотоніські ЕМ,с. Деньги,Перемоги,
3,I,Золотоніські ЕМ,с. Деньги,Молодіжна,
3,I,Золотоніські ЕМ,с. Деньги,Сергія Шелухіна,
3,I,Золотоніські ЕМ,с. Деньги,Косівська,
3,I,Золотоніські ЕМ,с. Деньги,Зоряна,
3,I,Золотоніські ЕМ,с. Деньги,Низовий,
3,I,Золотоніські ЕМ,с. Деньги,Ярський,
3,I,Золотоніські ЕМ,с. Деньги,Броварська,
3,I,Золотоніські ЕМ,с. Деньги,Ярська,
3,I,Золотоніські ЕМ,с. Деньги,Вишнева,
3,I,Золотоніські ЕМ,с. Деньги,Центральний,
3,I,Золотоніські ЕМ,с. Деньги,Шевченка,
3,I,Золотоніські ЕМ,с. Деньги,Миру,
3,I,Золотоніські ЕМ,с. Деньги,Лісова,
3,I,Золотоніські ЕМ,с. Кропивна,Лікарняна,
3,I,Золотоніські ЕМ,с. Кропивна,Степова,
3,I,Золотоніські ЕМ,с. Кропивна,Свободи,
3,I,Золотоніські ЕМ,с. Кропивна,Кропивнянського Полку,
3,I,Золотоніські ЕМ,с. Кропивна,Нестора Морозенка,
3,I,Золотоніські ЕМ,с. Маліївка,
3,I,Золотоніські ЕМ,с. Щербинівка,
3,I,Золотоніські ЕМ,с. Кропивна,Дмитра Макаревича,
3,I,Золотоніські ЕМ,с. Кропивна,Козацька,
3,I,Золотоніські ЕМ,с. Кропивна,Лобановського,
3,I,Золотоніські ЕМ,с. Кропивна,Вишневий,
3,I,Золотоніські ЕМ,с. Кропивна,Польова,
3,I,Золотоніські ЕМ,с. Кропивна,Зарічанський,
3,I,Золотоніські ЕМ,с. Кропивна,Шевченка,
3,I,Золотоніські ЕМ,с. Кропивна,Іллі Шульги,
3,I,Золотоніські ЕМ,с. Кропивна,Золотоніська,
3,I,Золотоніські ЕМ,с. Кропивна,Польовий,
3,I,Золотоніські ЕМ,с. Кропивна,Квітнева,
3,I,Золотоніські ЕМ,с. Кропивна,Петра Кузьменка,
3,I,Золотоніські ЕМ,с. Кропивна,Молодіжна,
3,I,Золотоніські ЕМ,с. Кропивна,Садовий,
3,I,Золотоніські ЕМ,с. Кропивна,Перемоги,
3,I,Золотоніські ЕМ,с. Кропивна,Шкільний,
3,I,Золотоніські ЕМ,с.Коробівка,
3,I,Золотоніські ЕМ,с.Комарівка,
3,I,Золотоніські ЕМ,с.Кедина Гора,
3,I,Золотоніські ЕМ,с. Снігурівка,
3,I,Золотоніські ЕМ,с. Благодатне,Приморська,
3,I,Золотоніські ЕМ,с. Благодатне,Соборна,
3,I,Золотоніські ЕМ,с. Благодатне,Набережна,
3,I,Золотоніські ЕМ,с. Благодатне,Романа Тищенка,
3,I,Золотоніські ЕМ,с. Благодатне,Космонавтів,
3,I,Золотоніські ЕМ,с. Благодатне,Миру,
3,I,Золотоніські ЕМ,с. Благодатне,Визволення,
3,I,Золотоніські ЕМ,с. Благодатне,Широкий,
3,I,Золотоніські ЕМ,с. Благодатне,Пам'яті,
3,I,Золотоніські ЕМ,с. Благодатне,Кільцева,
3,I,Золотоніські ЕМ,с. Благодатне,Затишний,
3,I,Золотоніські ЕМ,с. Благодатне,Богуша,
3,I,Золотоніські ЕМ,с. Благодатне,Молодіжна,
3,I,Золотоніські ЕМ,с. Благодатне,Богдана Хмельницького,
3,I,Золотоніські ЕМ,с. Благодатне,Полуничний,
3,I,Золотоніські ЕМ,с. Благодатне,Незалежності,
3,I,Золотоніські ЕМ,с. Благодатне,Польовий,
3,I,Золотоніські ЕМ,с. Деньги,Центральна,
3,I,Золотоніські ЕМ,с. Деньги,Садова,
3,I,Золотоніські ЕМ,с. Благодатне,Піщана,
3,I,Золотоніські ЕМ,с. Благодатне,Леоніда Каденюка,
3,I,Золотоніські ЕМ,с. Благодатне,Озерна,
3,I,Золотоніські ЕМ,с. Благодатне,Соснова,
3,I,Золотоніські ЕМ,с. Благодатне,Максимовича,
3,I,Золотоніські ЕМ,с. Благодатне,Сонячна,
3,I,Золотоніські ЕМ,с. Благодатне,Садовий,
3,I,Золотоніські ЕМ,с. Благодатне,Сосновий,
3,I,Золотоніські ЕМ,с. Благодатне,Привітний,
3,I,Золотоніські ЕМ,с. Благодатне,Богдана Хмельницького,
3,I,Золотоніські ЕМ,с. Благодатне,Козацька,
3,I,Золотоніські ЕМ,с. Благодатне,Визволення,
3,I,Золотоніські ЕМ,с. Благодатне,Лісова,
3,I,Золотоніські ЕМ,с. Благодатне,Дружби,
3,I,Золотоніські ЕМ,с. Благодатне,Зелена,
3,I,Золотоніські ЕМ,с. Благодатне,Філатова,
3,I,Золотоніські ЕМ,с. Благодатне,Левка Симиренка,
3,I,Золотоніські ЕМ,с. Благодатне,Незалежності,
3,I,Золотоніські ЕМ,с. Благодатне,Калиновий,
3,I,Золотоніські ЕМ,с. Благодатне,Об'їздна,
3,I,Золотоніські ЕМ,с. Благодатне,Нова,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Соборна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Ю. Корзуна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Озерна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Привокзальна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Лісова,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Миру,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Степова,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Березова,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Молодіжна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Набережна,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Дубова,
3,I,Золотоніські ЕМ,с. Хвильово-Сорочин,Нова,
3,I,Кам'янська філія,м.Кам’янка,П. Гулака Артемовського,
3,I,Кам'янська філія,м.Кам’янка,Шевченка,
3,I,Кам'янська філія,м.Кам’янка,Юрія Горліса-Горського,
3,I,Кам'янська філія,м.Кам’янка,Героїв Крут,
3,I,Кам'янська філія,м.Кам’янка,Героїв Майдану,
3,I,Кам'янська філія,м.Кам’янка,Івана Сірка,
3,I,Кам'янська філія,м.Кам’янка,Михайла Слабошпицького,
3,I,Кам'янська філія,м.Кам’янка,Попового Яру,
3,I,Кам'янська філія,м.Кам’янка,Івана Богуна,
3,I,Кам'янська філія,м.Кам’янка,Світанкова,
3,I,Кам'янська філія,м.Кам’янка,Дмитра Павличка,
3,I,Кам'янська філія,м.Кам’янка,Василя Стуса,
3,I,Кам'янська філія,м.Кам’янка,Романа Шухевича,
3,I,Кам'янська філія,м.Кам’янка,Петра Кравченка,
3,I,Кам'янська філія,м.Кам’янка,Весняна,
3,I,Кам'янська філія,м.Кам’янка,Івана Світличного,
3,I,Кам'янська філія,м.Кам’янка,Григорія Сковороди,
3,I,Кам'янська філія,м.Кам’янка,Бойових Медиків,
3,I,Кам'янська філія,м.Кам’янка,Марії Шкаліберди,
3,I,Кам'янська філія,м.Кам’янка,Педагогічна,
3,I,Кам'янська філія,м.Кам’янка,Геологічна,
3,I,Кам'янська філія,м.Кам’янка,Задніпровського,
3,I,Кам'янська філія,м.Кам’янка,Партизанська,
3,I,Кам'янська філія,м.Кам’янка,Л.Борисової,
3,I,Кам'янська філія,м.Кам’янка,Сотника Компанійця,
3,I,Кам'янська філія,м.Кам’янка,Соборна,
3,I,Кам'янська філія,м.Кам’янка,Машинобудівна,
3,I,Кам'янська філія,м.Кам’янка,Садова,
3,I,Кам'янська філія,м.Кам’янка,Садовий,
3,I,Кам'янська філія,с.Юрчиха,Молодіжна,
3,I,Кам'янська філія,м.Кам'янка,Добровольців,
3,I,Кам'янська філія,м.Кам'янка,Юрія Горліса-Горського,40-50
3,I,Кам'янська філія,м.Кам'янка,Юрія Горліса-Горського,47-57
3,I,Кам'янська філія,м.Кам'янка,Педагогічна,41-51
3,I,Кам'янська філія,м.Кам'янка,Педагогічна,48-58
3,I,Кам'янська філія,м.Кам'янка,Романа Шухевича,8/А
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Семена Палія,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Тартацька,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Павла Чубинського,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Ярослава Мудрого,153-259
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Грушевського,2-72
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Переяслівська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Чубка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Січова,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Золотаренка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Морозенка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Сагайдачного,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Визвольна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Козатська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Гетьманська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Благовісна,48-73
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Саморіднянська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Петра Нікітіна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Рильського,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Наливайка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Кривоноса,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Змієвського,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Ярослава Мудрого,29-135
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Ярослава Мудрого,34-98
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Героїв Майдану,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Освітянська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Олександра Веділіна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Володимира Кірюші,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Світанкова,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Лермонтова,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Героїв Азову,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Мічуріна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Хойніцька,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Пушкіна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Замковий,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Кам'яна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Шолом Алейхема,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Короленка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Ремесляна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Проектна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Івана Богуна,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Симоненка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Сергієнка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Михайла Старицького,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Дорошенка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Мазепи,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Грабовського,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Лисенка,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Іліїнська,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Павлика Янчевського,
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Благовісна,1-55
3,I,Корсунь-Шевченківська філія,м.Корсунь-Шевченківський,Зарічна,
3,I,Корсунь-Шевченківська філія,с.Карашина,
3,I,Корсунь-Шевченківська філія,с.Вільхівчик,
3,I,Корсунь-Шевченківська філія,с.Черепин,
3,I,Смілянські ЕМ,м. Сміла,Симоненка,1-111
3,I,Смілянські ЕМ,м. Сміла,Марії Заньковецької,3-18
3,I,Смілянські ЕМ,м. Сміла,Проскури,1-105
3,I,Смілянські ЕМ,м. Сміла,Андрія Полякова,1-90
3,I,Смілянські ЕМ,м. Сміла,Вавілова,3-29
3,I,Смілянські ЕМ,м. Сміла,Петра Сагайдачного,53-302
3,I,Смілянські ЕМ,м. Сміла,Героїв Чорнобиля,18-48
3,I,Смілянські ЕМ,м. Сміла,Сергія Сімагова,1-36
3,I,Смілянські ЕМ,м. Сміла,Зарічна,3-17
3,I,Смілянські ЕМ,м. Сміла,Захисників України,6-30
3,I,Смілянські ЕМ,м. Сміла,Багряного,3-98
3,I,Смілянські ЕМ,м. Сміла,Дороганевського,2-41
3,I,Смілянські ЕМ,м. Сміла,Корольова,1-142
3,I,Смілянські ЕМ,м. Сміла,Коцюбинського,16-52
3,I,Смілянські ЕМ,м. Сміла,Кременчуцька,4-119
3,I,Смілянські ЕМ,м. Сміла,Левенця,1-61
3,I,Смілянські ЕМ,м. Сміла,Курбаса,3-28
3,I,Смілянські ЕМ,м. Сміла,Лобачевського,1-5
3,I,Смілянські ЕМ,м. Сміла,Євгена Саражі,31-51
3,I,Смілянські ЕМ,м. Сміла,Морозенка,2-20
3,I,Смілянські ЕМ,м. Сміла,Раїси Кириченко,4-23
3,I,Смілянські ЕМ,м. Сміла,Гірника,1-37
3,I,Смілянські ЕМ,м. Сміла,Полтавська,1-61
3,I,Смілянські ЕМ,м. Сміла,Приозерна,45
3,I,Смілянські ЕМ,м. Сміла,Марка Кропивницького,1-35
3,I,Смілянські ЕМ,м. Сміла,академіка Вернадського,1-35
3,I,Смілянські ЕМ,м. Сміла,Поштова,40
3,I,Смілянські ЕМ,м. Сміла,Бузкова,4-34
3,I,Смілянські ЕМ,м. Сміла,Степова,16
3,I,Смілянські ЕМ,м. Сміла,Східна,1-16
3,I,Смілянські ЕМ,м. Сміла,Тичини,1-25
3,I,Смілянські ЕМ,м. Сміла,Всеволода Нестайка,1-39
3,I,Смілянські ЕМ,м. Сміла,Зіньківського,3-52
3,I,Смілянські ЕМ,м. Сміла,Туполєва,3-12
3,I,Смілянські ЕМ,м. Сміла,уроч. Козарево,0
3,I,Смілянські ЕМ,м. Сміла,Філатова,1-49
3,I,Смілянські ЕМ,м. Сміла,Юрія Тютюнника,1-47
3,I,Смілянські ЕМ,м. Сміла,Ягідна,"6, 38, 43"
3,I,Смілянські ЕМ,м. Сміла,Вавілова,3-11
3,I,Смілянські ЕМ,м. Сміла,Симоненка,3-8
3,I,Смілянські ЕМ,м. Сміла,Захисників України,1-9
3,I,Смілянські ЕМ,м. Сміла,Багряного,1-16
3,I,Смілянські ЕМ,м. Сміла,Левенця,1-20
3,I,Смілянські ЕМ,м. Сміла,Раїси Кириченко,3-22
3,I,Смілянські ЕМ,м. Сміла,Гірника,1-20
3,I,Смілянські ЕМ,м. Сміла,Зіньківського,1-24
3,I,Смілянські ЕМ,м. Сміла,Уральський,7-14
3,I,Смілянські ЕМ,м. Сміла,Казимира Заремби,1-6
3,I,Смілянські ЕМ,м. Сміла,Юрія Дрогобича,3-7
3,I,Смілянські ЕМ,м. Сміла,Ільченка,1-49
3,I,Смілянські ЕМ,м. Сміла,Приозерна,3-51
3,I,Смілянські ЕМ,м. Сміла,Поштова,28-86
3,I,Смілянські ЕМ,м. Сміла,Степова,1-34
3,I,Смілянські ЕМ,м. Сміла,Східна,"5, 8, 10"
3,I,Смілянські ЕМ,м. Сміла,Ягідна,3-39
3,I,Смілянські ЕМ,м. Сміла,Героїв Небесної Сотні,15
3,I,Смілянські ЕМ,м. Сміла,Ротондівська,26
3,I,Смілянські ЕМ,м. Сміла,Соборна,"95, 97, 99, 101, 93/39, 101/а"
3,I,Смілянські ЕМ,м. Сміла,Шкільний,1-12
3,I,Смілянські ЕМ,м. Сміла,Івана Сірка,1-17
3,I,Смілянські ЕМ,м. Сміла,Кузнєчна,3-12
3,I,Смілянські ЕМ,м. Сміла,Музична,3-12
3,I,Смілянські ЕМ,м. Сміла,Перемоги,2-29а
3,I,Смілянські ЕМ,м. Сміла,Свічна,1-14
3,I,Смілянські ЕМ,м. Сміла,Соборна,73/а-92
3,I,Смілянські ЕМ,м. Сміла,Типографська,3-12
3,I,Смілянське відділення,с.Носачів,
3,I,Смілянське відділення,с.Мельниківка,
3,I,Смілянське відділення,х-р Ленський,
3,I,Смілянське відділення,с.Ротмістрівка,
3,I,Смілянське відділення,с.Ковалиха,
3,I,Смілянське відділення,с.Попівка,
3,I,Смілянське відділення,с. Санжариха,
3,I,ВСП Черкаські районні ЕМ,с.Будище,30-річчя Перемоги,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Зоряний,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Дачна,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Мошногірська,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Бр.Іщенко,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Лугова,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Велика,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Мічуріна,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Польова,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Гагаріна,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Київська,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Л.Українки,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Садовий,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Молодіжна,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Шевченко,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Небесної Сотні,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Л.Українки,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Франко,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Лісова,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Рибальська,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Дніпрова,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Клубний,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Будище,Велика,
3,I,ВСП Черкаські районні ЕМ,с.Новоселівка,Зелена,
3,I,ВСП Черкаські районні ЕМ,с.Новоселівка,Велика,
3,I,ВСП Черкаські районні ЕМ,с.Новоселівка,Садова,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Небесної Сотні,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Кошового,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Шкільна,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Рибацький,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Рибацька,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Сокоренка,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Крайній,
3,I,ВСП Черкаські районні ЕМ,с.Лозівок,Садова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Б.Хмельницького,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Сидорчука,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Героїв Небесної Сотні,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Лісна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Партизанська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Богуна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Десантна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Чкалова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Садова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Водясова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Скрипіна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Ювілейна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Лугова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Путейка,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Жирного,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Набережна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Польова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Перемоги,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,5-а Гвардійська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,3-я Гвардійська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Бабанського,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Котова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Першотравнева,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Світанківська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Бабака,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Благовісна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Виноградна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Прокопівська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Крилова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Пальохи,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Дахнівська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Жомера,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Партизанська,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Бабанського,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Берегова,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Польова,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Фуженка,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Остапа Вишні,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Пилипенка,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Польова,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Лісна,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Фуженка,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Скрипіна,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Водясова,
3,I,ВСП Черкаські районні ЕМ,с.Свидівок,Прокопівська,
3,I,ВСП Черкаські районні ЕМ,с.Єлизаветівка,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Єлизаветівка,Пригорницького,
3,I,ВСП Черкаські районні ЕМ,с.Єлизаветівка,Крайній,
3,I,ВСП Черкаські районні ЕМ,с.Сокирно,Придніпровська,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Незалежності,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Гайдамацька,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Героїв Майдану,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Б.Хмельницького,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Мічуріна,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Героїв Майдану,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Дружби,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Менделєєва,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,50-річчя Визволення,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Новий,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Волонтерський,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Ткаченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Соборності,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Л.Українки,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Богуна,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Л.Українки,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Нова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Захисників Вітчизни,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Смілянська,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,У. Громової,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Тичини,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Гусарова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Берегова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Єдності,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Свободи,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Чмеренка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Черняховського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Горіхова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Мошляка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Рильського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Чехова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Суворова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,В.Єременка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,В.Єременка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Б.Хмельницького,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,А.Бідана,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Франка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,О.Стрижаченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Свободи,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Атамановського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Козацька,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Грушевського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Героїв Чорнобиля,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,М.Грушевського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Гоголя,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Залізнична,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Лісова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Кобзарський,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Кутузова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Партизанської слави,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,А.Бідана,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Садова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Вишнева,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Ткаченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Добровольців,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Гусарова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Рильського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Миру,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Симоненка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Ткаченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Щаслива,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Свободи,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Соснова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Незалежності,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,А.Бідана,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Миру,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Чмиренка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Новий,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Смілянська,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Шевченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Філатова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Данила Нарбута,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Мошляка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Чмеренка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Пластунівський,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,І.Мірошніченка,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Перемоги,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,В'ячеслава Чорновола,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Атамановського,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Соснова,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Озірна,
3,I,ВСП Черкаські районні ЕМ,с.Білозір'я,Івана Мазепи,
3,I,Чорнобаївська філія,с. Крутьки,
3,I,Чорнобаївська філія,с. Мельники,
3,I,Чорнобаївська філія,с. Чехівка,
3,I,Чорнобаївська філія,с. Вороненці,
3,I,Чорнобаївська філія,с. Богодухівка,
3,I,Чорнобаївська філія,с. Привітне,
3,I,Чорнобаївська філія,с. Красенівка,
3,I,Чорнобаївська філія,с. Іванівка,
3,I,Чорнобаївська філія,с. Н.Життя,
3,I,Чорнобаївська філія,с. Тарасівка,
3,I,Чорнобаївська філія,с. Хрестителево,Гагаріна,1-14
3,I,Чорнобаївська філія,с. Хрестителево,Благовісна,1-66
3,I,Чорнобаївська філія,с. Франківка,Шевченка,8-43
3,I,Чорнобаївська філія,с. Франківка,Симоненка,1-71
3,I,Чорнобаївська філія,с. Франківка,Молодіжна,14-54
3,I,Чорнобаївська філія,с. Савківка,
3,I,Шполянська філія,м.Шпола,Соборна,
3,I,Шполянська філія,м.Шпола,О.Кондратюка,
3,I,Шполянська філія,м.Шпола,Кооперативна,
3,I,Шполянська філія,м.Шпола,Д. Черкаського,
3,I,Шполянська філія,м.Шпола,Київська,
3,I,Шполянська філія,м.Шпола,Холодноярська,
3,I,Шполянська філія,с.Лебедин,Молодіжна,
3,I,Шполянська філія,с.Лебедин,Небесної Сотні,
3,I,Шполянська філія,с.Лебедин,Зоряна,
3,I,Шполянська філія,с.Лебедин,Селищна,
3,I,Шполянська філія,с.Лебедин,Кравченка,
3,I,Шполянська філія,с.Лебедин,С.Ковіти,
3,I,Шполянська філія,с.Лебедин,С.Ковіти,
3,I,Шполянська філія,с.Лебедин,Залізнична,
3,I,Шполянська філія,с.Лебедин,Преображенська,
3,I,Шполянська філія,с.Лебедин,Берегова,
3,I,Шполянська філія,с.Лебедин,Яворницького,
3,I,Шполянська філія,с.Лебедин,Зелена,
3,I,Шполянська філія,с.Лебедин,Перемоги,
3,I,Шполянська філія,с.Лебедин,Соборна,
3,I,Шполянська філія,с.Лебедин,Влизька,
3,I,Шполянська філія,с.Лебедин,Тур'яна,
3,I,Шполянська філія,с.Лебедин,Малинова,
3,I,Шполянська філія,с.Лебедин,Небесної Сотні,
3,I,Шполянська філія,с.Лебедин,Лесі Українки,
3,I,Шполянська філія,с.Лебедин,Центральна,
3,I,Шполянська філія,с.Лебедин,Красвидна,
3,I,Шполянська філія,с.Лебедин,Садова,
3,I,Шполянська філія,с.Лебедин,Кооперативна,
3,I,Шполянська філія,с.Лебедин,Свободи,
3,I,Шполянська філія,с.Лебедин,Кожедуба,
3,I,Шполянська філія,с.Лебедин,Шевченка,
3,I,Шполянська філія,с.Лебедин,Лісова,
3,I,Шполянська філія,с.Лебедин,Київська,
3,I,Шполянська філія,с.Лебедин,Гоголя,
3,I,Шполянська філія,с.Лебедин,Партизанська,
3,I,Шполянська філія,с.Лебедин,Малинова,
3,I,Шполянська філія,с.Лебедин,Красвидна,
3,I,Шполянська філія,с.Лебедин,С.Ковіти,
3,I,Шполянська філія,с.Лебедин,Малинова,
3,I,Шполянська філія,с.Лебедин,Незалежності,
3,I,Шполянська філія,с.Лебедин,Науменка,
3,I,Шполянська філія,с.Лебедин хутір Орлова,
3,I,Шполянська філія,с.Журавка,
3,I,Калинопільська філія,селище Єрки,Звенигородська,частково
3,I,Калинопільська філія,с.Залізнячка,
3,I,Калинопільська філія,селище Єрки,В. Чумака,частково
3,I,Калинопільська філія,селище Єрки,В. Чорновола,частково
3,I,Калинопільська філія,селище Єрки,В. Чорновола,частково
3,I,Калинопільська філія,селище Єрки,В. Чумака,частково
3,I,Калинопільська філія,селище Єрки,Захисників Маріуполя,частково
3,I,Калинопільська філія,селище Єрки,Північна,частково
3,I,Калинопільська філія,селище Єрки,Коцюбинського,частково
3,I,Калинопільська філія,селище Єрки,Щедріна,частково
3,I,Калинопільська філія,селище Єрки,частково
3,I,Калинопільська філія,селище Єрки,Героїв Майдану,частково
3,I,Калинопільська філія,селище Єрки,Небесної Сотні,частково
3,I,Калинопільська філія,селище Єрки,Дружби,частково
3,I,Калинопільська філія,селище Єрки,Жовтнева,частково
3,I,Калинопільська філія,селище Єрки,Гагаріна,частково
3,I,Калинопільська філія,селище Єрки,Шевченка,частково
3,I,Калинопільська філія,селище Єрки,Набережна,частково
3,I,Калинопільська філія,с-ще Калинопіль,В. Чорновола,частково
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,2 Укр.фронту,"54-179"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Короля Данила,1-73
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Бігуча,3-37
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,С. Волкова,1-37
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Глібова,"20,22"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Дахнівська Січ,1-24
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Володимира Івасюка Б.,3-18
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Канівська,1-21
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Вікентія Хвойки,1-21/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Кириченка,1-70
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Ольги Чемерис,"2,4"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Лісництво,1-11
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Лісницька,1-15
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Лісова,1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,М.Максимовича,2-14
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Мальовнича,16-48
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Мошногірська,1-19
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Мудрого Ярослава,1-51
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Набережна,15-166/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Михайла Брайчевського,1-56
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Нова,3-13
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,П.Тичини,1-59
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Пластунівська,2-23
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Праслов'янська,1-46
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Підгірна,1-47
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Піддубного І.,9-11
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Сержанта Волкова,4-271
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Чумацька,2-20
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Звенигородський,3-14
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Соснівка,8/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Геронимівська-II,16-28
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Горова,5-25
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Соснівка,"8/1,14/1,18,23/2,26"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Південна,"3,7,9,10/2,29/1,31"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Князя Ольгерда,1/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Генерала Момота,1-17/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Дахнівка,1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Дахнівська,1-77
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Канівська,23а
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Святителя-хірурга Луки,2-11
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Горова,"5,25"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,О.Панченка,3-19/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Одеська,47
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Онопрієнка,"1/1,2,4,6"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Пантелеймона Куліша,"2,4,25"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Митрополита Липківського,"1,3,5,18,26"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Хрещатик,15/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Південна,"3,7"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,лейтенанта Мукана,12/5
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,С.Амброса,"94,96/2,96/3,98,173,175,179,183"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Юрія Ільєнко,65-81
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Нарбутівська,161/1-187
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Чехова,"72,82,115"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Надпільна,340-555
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Різдвяна,90-129
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Новопречистенська,22-82
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Благовісна,308-332
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Чорновола,"71,73"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Лавріна Капусти,1-6
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Братів Чучупаків,3-42
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Козака Мамая,7-21
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,б-р. Шевченка,367-450
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Благовісна,421-433
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,В.Чорновола,9/1-43
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Гоголя,436-525
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Нижня Горова,45-115
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Новопречистенська,50
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Різдвяна,3-55
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,С.Амброса,3-48
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Солом'янська,1-25
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Чехова,38-61
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Юрія Іллєнка,6-88
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Діани Петриненко,22-38
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Дніпровський,4-20
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,М.сержанта Каравайського,6-31
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Молодіжний,3-22
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Припортова,14-46
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,С.Смірнова,1-7
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Г.Дніпра,23-50
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Володимира Великого,55/1-95
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Верхня Горова,87-96
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Б. Хмельницького,3-16/2
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Козацька,7
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Шевченка,"249,273"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Промисловий,46
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Володимира Великого,"17-142"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Г.Дніпра,"15а-89"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Жукоми,1-7
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Верхня Горова,13
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Володимира Великого,"29/2-130"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Героїв Дніпра,"53/3-85"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,б-р. Шевченка,333/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,В.Чорновола,156/4
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Захисників України,"18-103"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Героїв Дніпра,"3-25"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Козацька,1/1-9
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Нижня Горова,44-154
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Новопречистенська,1-32
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Припортова,4-34/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Різдвяна,4-50
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,С.Амброса,2/1-119/1
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Солом'янська,20-66
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Хрещатик,7-11
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Чехова,0-33
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Юрія Іллєнка,7-28
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Захисників України,9-20
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Гастелло,4
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Володимира Великого,"43-142"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Героїв Дніпра,"51-69"
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Героїв Дніпра,53/2-53/3
3,I,ВСП Черкаські міські ЕМ,м.Черкаси,Козацька,1/1-1/2
4,II,Канівська філія,м.Канів,Енергетиків,
4,II,Канівська філія,м.Канів,Біляшевського,
4,II,Канівська філія,м.Канів,Гончара,
4,II,Канівська філія,м.Канів,Героїв бронепоїзда,
4,II,Канівська філія,м.Канів,Миколи Костомарова,частково
4,II,Канівська філія,м.Канів,Олени Пчілки,
4,II,Канівська філія,м.Канів,Залізнична,
4,II,Канівська філія,м.Канів,Енергетиків,4-14
4,II,Канівська філія,м.Канів,206 Дивізії,
4,II,Канівська філія,м.Канів,Г.Дніпра,35-49
4,II,Канівська філія,м.Канів,Шевченка,47
4,II,Канівська філія,м.Канів,М.Рибалки,2
4,II,Чигиринська філія,м.Чигирин,Гетьманська,6/А
4,II,Чигиринська філія,м.Чигирин,Гетьманська,37-139
4,II,Чигиринська філія,м.Чигирин,Суботівський Шлях,2-99
4,II,Чигиринська філія,м.Чигирин,Садова,1-45
4,II,Чигиринська філія,м.Чигирин,Холодноярська,1-211
4,II,Чигиринська філія,м.Чигирин,Тясминська,1-97
4,II,Чигиринська філія,м.Чигирин,П.Дорошенка,"3,3А"
4,II,Чигиринська філія,м.Чигирин,Грушевського,"4А,18,21"
4,II,Чигиринська філія,м.Чигирин,Нова,1/А-36
4,II,Чигиринська філія,м.Чигирин,Захисників України,1-26
4,II,Чигиринська філія,м.Чигирин,Черкаська,1-75
4,II,Чигиринська філія,м.Чигирин,Слави,2-24
4,II,Чигиринська філія,м.Чигирин,Піщана,2-46
4,II,Чигиринська філія,м.Чигирин,Піщана Балка,2-7
4,II,Чигиринська філія,м.Чигирин,Заозерна,1-32
4,II,Чигиринська філія,м.Чигирин,Торгова,3-22
4,II,Чигиринська філія,м.Чигирин,Короленка,2-58
4,II,Чигиринська філія,м.Чигирин,Козацька,25-58
4,II,Чигиринська філія,м.Чигирин,Привокзальна,"1А,2,2А,2Ж"
4,II,Чигиринська філія,м.Чигирин,Замкова,36-82
4,II,Чигиринська філія,м.Чигирин,Каміноломна,3-18
4,II,Чигиринська філія,м.Чигирин,Г.Москаленка,3-34
4,II,Чигиринська філія,м.Чигирин,2-й Садовий,
4,II,Чигиринська філія,м.Чигирин,М.Орленко,1-26
4,II,Чигиринська філія,м.Чигирин,Загора,1-12
4,II,Чигиринська філія,м.Чигирин,Ф.Джалалія,
4,II,Чигиринська філія,м.Чигирин,1-й Садовий,1/А-21
4,II,Чигиринська філія,м.Чигирин,Тяминський,1-8
4,II,Чигиринська філія,м.Чигирин,М.Кричевського,3-18
4,II,Чигиринська філія,м.Чигирин,Тимошівський,3-11
4,II,Чигиринська філія,м.Чигирин,Л.Капусти,1-8
4,II,Чигиринська філія,м.Чигирин,Піщаний,2-12
4,II,Чигиринська філія,м.Чигирин,Черкаський,"4,6"
4,II,Чигиринська філія,м.Чигирин,Торговий,3-7
4,II,Чигиринська філія,м.Чигирин,Фортечний,3-18
4,II,Чигиринська філія,м.Чигирин,Солов'їний,3-21
4,II,Чигиринська філія,с.Черниші,
4,II,Чигиринська філія,с.Пшеничники,
4,II,Чигиринська філія,с.Потапці,
4,II,Чигиринська філія,с.Григорівка,
4,II,Чигиринська філія,с.Трахтемирів,
4,II,Чигиринська філія,с.Бересняги,
4,II,Чигиринська філія,с.Орловець,
4,II,Чигиринська філія,с.Райок,
4,II,Чигиринська філія,с.Ковалі,
4,II,Чигиринська філія,с.Трощин,
4,II,Чигиринська філія,с.Козарівка,частково
4,II,Чигиринська філія,с.Глинча,
4,II,Чигиринська філія,с.Іваньків,
4,II,Чигиринська філія,с.Піщальники,
4,II,Чигиринська філія,с.Грищенці,
4,II,Чигиринська філія,с.Бучак,
4,II,Чигиринська філія,с.Луковиця,
4,II,Чигиринська філія,м.Чигирин,Грушевського,4-35
4,II,Чигиринська філія,м.Чигирин,Шевченка,4-44
4,II,Чигиринська філія,м.Чигирин,князя Дмитра Вишневецького,5-42
4,II,Чигиринська філія,м.Чигирин,Козацька,2-51
4,II,Чигиринська філія,м.Чигирин,О.Найди,1-82
4,II,Чигиринська філія,м.Чигирин,Міліонна,3-129
4,II,Чигиринська філія,м.Чигирин,П.Дорошенка,6-127
4,II,Чигиринська філія,м.Чигирин,П.Антоненка,41-45
4,II,Чигиринська філія,м.Чигирин,Замкова,1-123
4,II,Чигиринська філія,м.Чигирин,Б.Хмельницького,17-108
4,II,Чигиринська філія,м.Чигирин,Гетьманська,1-44
4,II,Чигиринська філія,м.Чигирин,І.Виговського,1/А-60
4,II,Чигиринська філія,м.Чигирин,М.Сікорського,1/А-44
4,II,Чигиринська філія,м.Чигирин,Йосипа Тукальського,2-66
4,II,Чигиринська філія,м.Чигирин,Фундукліївська,1/А-89
4,II,Чигиринська філія,м.Чигирин,Привокзальна,1/А-28
4,II,Чигиринська філія,м.Чигирин,П.Тетері,3-25
4,II,Чигиринська філія,м.Чигирин,М.Залізняка,2-45
4,II,Чигиринська філія,м.Чигирин,Остапа Вишні,
4,II,Чигиринська філія,м.Чигирин,Золотаренка,3-11
4,II,Чигиринська філія,м.Чигирин,Вишневий,1-3
4,II,Чигиринська філія,м.Чигирин,І.Франка,1-9
4,II,Чигиринська філія,м.Чигирин,Мельхіседека-Значко-Яворського,1/А-27
4,II,Чигиринська філія,м.Чигирин,Ф.Предтечі,1-14
4,II,Чигиринська філія,м.Чигирин,А.Химка,1-14
4,II,Чигиринська філія,м.Чигирин,Родини Рвачових,17
4,II,Жашківська філія,с. Нагірна,
4,II,Жашківська філія,с. Сорокотяга,частина
4,II,Жашківська філія,с.Сорокотяга,частина
4,II,Жашківська філія,с.Охматів,
4,II,Жашківська філія,с.Вороне,
4,II,Жашківська філія,с.Хижня,
4,II,Жашківська філія,с.Одая,
4,II,Жашківська філія,с.Червоний Кут,
4,II,Жашківська філія,с.Сабадаш,
4,II,Жашківська філія,с.Зелений Ріг,частина
4,II,Жашківська філія,с.Побійна,
4,II,Лисянська філія,смт. Лисянка,Гетьманський шлях,
4,II,Лисянська філія,смт. Лисянка,Б.Хмельницького,
4,II,Лисянська філія,смт. Лисянка,Олексія Зінченка,
4,II,Лисянська філія,смт. Лисянка,Семена Височана,
4,II,Лисянська філія,смт. Лисянка,Гайдамацький,
4,II,Лисянська філія,смт. Лисянка,Котляревського,
4,II,Лисянська філія,смт. Лисянка,Шевченка,
4,II,Лисянська філія,смт. Лисянка,Тракторна,
4,II,Лисянська філія,смт. Лисянка,Олега Коваля,
4,II,Лисянська філія,смт. Лисянка,Небесної Сотні,
4,II,Лисянська філія,смт. Лисянка,Небесної Сотні,
4,II,Лисянська філія,смт. Лисянка,Бужанська,
4,II,Лисянська філія,смт. Лисянка,Лесі Українки,
4,II,Лисянська філія,смт. Лисянка,Ястребцова,
4,II,Лисянська філія,смт. Лисянка,Звенигородська,
4,II,Лисянська філія,смт. Лисянка,Гагаріна,
4,II,Лисянська філія,смт. Лисянка,Джерельна,
4,II,Лисянська філія,смт. Лисянка,Тищика,
4,II,Лисянська філія,смт. Лисянка,Червона,
4,II,Лисянська філія,смт. Лисянка,Лисянська,
4,II,Лисянська філія,смт. Лисянка,Олега Стукала,
4,II,Лисянська філія,смт. Лисянка,Хіміча,
4,II,Лисянська філія,смт. Лисянка,Михайла Грушевського,
4,II,Лисянська філія,смт. Лисянка,Михайла Грушевського,
4,II,Лисянська філія,смт. Лисянка,Санаторна,
4,II,Лисянська філія,смт. Лисянка,Набережна,
4,II,Лисянська філія,смт. Лисянка,Набережний,
4,II,Лисянська філія,смт. Лисянка,Мічуріна,
4,II,Лисянська філія,смт. Лисянка,Поштова,
4,II,Лисянська філія,смт. Лисянка,Кобзарська,
4,II,Лисянська філія,смт. Лисянка,Академіка Івана Слєщинського,
4,II,Лисянська філія,смт. Лисянка,Ватутіна хутір,
4,II,Лисянська філія,смт. Лисянка,Поштовий,
4,II,Лисянська філія,смт. Лисянка,400 річчя Лисянки,
4,II,Лисянська філія,смт. Лисянка,Н.Левицького,
4,II,Лисянська філія,смт. Лисянка,Ударний,
4,II,Лисянська філія,смт. Лисянка,Ударна,
4,II,Лисянська філія,смт. Лисянка,Б.Хмельницького,
4,II,Лисянська філія,смт. Лисянка,Володимира Великого,
4,II,Лисянська філія,смт. Лисянка,Миру,
4,II,Лисянська філія,смт. Лисянка,площа Миру,
4,II,Лисянська філія,смт. Лисянка,Юрія Тютюнника,
4,II,Лисянська філія,смт. Лисянка,Незалежності,
4,II,Лисянська філія,смт. Лисянка,Бужанський,
4,II,Лисянська філія,смт. Лисянка,Садова,
4,II,Лисянська філія,смт. Лисянка,Вільного козацтва,
4,II,Лисянська філія,смт. Лисянка,Гоголя,
4,II,Лисянська філія,смт. Лисянка,Замкова,
4,II,Лисянська філія,смт. Лисянка,Берегового,
4,II,Лисянська філія,смт. Лисянка,Київська,
4,II,Лисянська філія,смт. Лисянка,Нова,
4,II,Лисянська філія,смт. Лисянка,Северина Наливайка,
4,II,Лисянська філія,смт. Лисянка,Київський,
4,II,Лисянська філія,смт. Лисянка,Жовтня,
4,II,Лисянська філія,смт. Лисянка,Симеренківська,
4,II,Лисянська філія,смт. Лисянка,Гоголя,
4,II,Лисянська філія,смт. Лисянка,Інтернаціоналістів,
4,II,Маньківська філія,с.с. Дзенгелівка,
4,II,Маньківська філія,с. Добра,
4,II,Маньківська філія,с. Нестерівка,
4,II,Монастирищенська філія,с. Княжа Криниця,
4,II,Монастирищенська філія,с. Лукашівка,
4,II,Монастирищенська філія,с. Тарасівка,
4,II,Монастирищенська філія,с. Балка,
4,II,Монастирищенська філія,с. Новосілка,
4,II,Монастирищенська філія,с. Коритня,
4,II,Монастирищенська філія,с. Бубельня,
4,II,Монастирищенська філія,с. Шабастівка,
4,II,Монастирищенська філія,с. Вільню,
4,II,Монастирищенська філія,м.Монастирище,В. Великого,
4,II,Монастирищенська філія,м.Монастирище,Соборна,5
4,II,Монастирищенська філія,м.Монастирище,Липовий,
4,II,Монастирищенська філія,м.Монастирище,Волошковий,1
4,II,Монастирищенська філія,с.Нове Місто,
4,II,Монастирищенська філія,с.Дубрівка,
4,II,Монастирищенська філія,с.Халаїдово,
4,II,Монастирищенська філія,с.Тарнава,
4,II,Монастирищенська філія,с.Терлиця,
4,II,Тальнівська філія,Соколівочка,
4,II,Тальнівська філія,с. Степна,
4,II,Тальнівська філія,с. В. Кут,
4,II,Тальнівська філія,с. Папуженці,
4,II,Тальнівська філія,с. Шавулиха,
4,II,Тальнівська філія,с.Лісове,
4,II,Тальнівська філія,м. Тальне,Гордашівська,
4,II,Тальнівська філія,м. Тальне,Гордашівський,
4,II,Тальнівська філія,Соколівочка,Коцюбинського
4,II,Тальнівська філія,Соколівочка,В. Проценка
4,II,Тальнівська філія,с. К. Гребля,
4,II,Тальнівська філія,с. Антонівка,
4,II,Тальнівська філія,с. Онопріївка,
4,II,Тальнівська філія,м.Умань,Гетьманська,
4,II,Тальнівська філія,м.Умань,Тищика,
4,II,Тальнівська філія,м.Умань,Європейська,
4,II,Тальнівська філія,м.Умань,Київська,
4,II,Тальнівська філія,м.Умань,Вячеслава Чорновола,
4,II,Тальнівська філія,м.Умань,Успенська,
4,II,Тальнівська філія,м.Умань,Вернадського,
4,II,Тальнівська філія,м.Умань,Залізняка,
4,II,Тальнівська філія,м.Умань,Зоряна,
4,II,Тальнівська філія,м.Умань,Северина Наливайка,
4,II,Тальнівська філія,м.Умань,Північна,
4,II,Тальнівська філія,м.Умань,Захисників України,
4,II,Тальнівська філія,м.Умань,Північний,
4,II,Тальнівська філія,м.Умань,Богдана Чорномаза,
4,II,Тальнівська філія,м.Умань,Івана Огієнка,
4,II,Тальнівська філія,м.Умань,Волдимира Коника,
4,II,Тальнівська філія,м.Умань,Заводська,
4,II,Тальнівська філія,м.Умань,Залізняка Максима,
4,II,Тальнівська філія,м.Умань,Карпінського,
4,II,Тальнівська філія,м.Умань,Івана Сірка,
4,II,Тальнівська філія,м.Умань,Северина Наливайка,
4,II,Тальнівська філія,м.Умань,Холодноярська,
4,II,Тальнівська філія,м.Умань,Північна,
4,II,Тальнівська філія,м.Умань,Авіаконструктора Антонова,
4,II,Тальнівська філія,м.Умань,Радзієвського,
4,II,Тальнівська філія,м.Умань,Вернадського,
4,II,Тальнівська філія,м.Умань,Зоряна,
4,II,Тальнівська філія,м.Умань,Ганжі,
4,II,Уманські енергетичні,м.Умань,Богуна Івана,
4,II,Уманські енергетичні,м.Умань,Набережна,
4,II,Уманські енергетичні,м.Умань,Революції Гідності,
4,II,Уманські енергетичні,м.Умань,Незалежності,
4,II,Уманські енергетичні,м.Умань,Тютюнника,
4,II,Уманські енергетичні,м.Умань,Олени Теліги,
4,II,Уманські енергетичні,м.Умань,Успенська,
4,II,Уманські енергетичні,м.Умань,Богуна,
4,II,Уманські енергетичні,м.Умань,Стефановича,
4,II,Уманські енергетичні,м.Умань,Шухевича,
4,II,Уманські енергетичні,м.Умань,Пісчаний,
4,II,Уманські енергетичні,м.Умань,Стефановича,
4,II,Уманські енергетичні,м.Умань,Революції Гідності,
4,II,Уманські енергетичні,м.Умань,Любові,
4,II,Уманські енергетичні,м.Умань,Віри Нечаєвської,
4,II,Уманські енергетичні,с.Полянецьке,
4,II,Уманські енергетичні,с.Собківка,
4,II,Уманські енергетичні,с. Громис,
4,II,Уманські енергетичні,с.Піківець,
4,II,Уманські енергетичні,с.Гереженівка,
4,II,Уманські енергетичні,с.Собківка,
4,II,Уманські енергетичні,с.Степківка,
4,II,Уманські енергетичні,с.Ятранівка,
4,II,Уманські енергетичні,с.Шарин,
4,II,Христинівська філія,с.Верхнячка,
4,II,Христинівська філія,с.Вербовата,
4,II,Христинівська філія,с. Богачівка,
4,II,Христинівська філія,с.М.Іванівка,
4,II,Христинівська філія,с.Пеніжково,
4,II,Христинівська філія,с.Угловата,
4,II,Христинівська філія,с.Чайківка,
4,II,Христинівська філія,с.Зоряне,
4,II,Христинівська філія,с.Лішинівка,
4,II,Христинівська філія,с.Ботивнівка,
4,II,Христинівська філія,с.Гребля,
4,II,Христинівська філія,м.Христинівка,Садова,
4,II,Христинівська філія,м.Христинівка,М.Терещенка,
4,II,Христинівська філія,м.Христинівка,М.Залізняка,
4,II,Христинівська філія,м.Христинівка,М.Терещенка,
4,II,Христинівська філія,с.Христинівка,Центральна,
4,II,Христинівська філія,с.Христинівка,Кільцева,
4,II,Христинівська філія,с.Христинівка,Шевченка,
4,II,Христинівська філія,с.Христинівка,Жовтнева,
4,II,Христинівська філія,с.Христинівка,І.Франка,
4,II,Христинівська філія,с.Христинівка,Тиха,
4,II,Христинівська філія,с.Христинівка,Садова,
4,II,Христинівська філія,с.Христинівка,Молодіжна,
4,II,Христинівська філія,с.Христинівка,Зарічна,
4,II,Христинівська філія,с.Христинівка,Соборний,
4,II,Христинівська філія,с.Христинівка,Миру,
4,II,Христинівська філія,с.Христинівка,Першотравневий,
4,II,Христинівська філія,с.Христинівка,Стрілецький,
4,II,Христинівська філія,с.Христинівка,Тихий,
4,II,Христинівська філія,с.Шукайвода,Вишнева,
4,II,Христинівська філія,с.Шукайвода,Б.Хмельницького,
4,II,Христинівська філія,с.Шукайвода,М.Залізняка,
4,II,Христинівська філія,с.Шукайвода,Партизанська,
4,II,Христинівська філія,с.Шукайвода,Козацька,
4,II,Христинівська філія,с.Шукайвода,Летичівка,
4,II,Христинівська філія,с.Шукайвода,Шевченка,
4,II,Христинівська філія,с.Шукайвода,Л.Українки,
4,II,Христинівська філія,с.Шукайвода,І.Гонти,
4,II,Христинівська філія,с.Шукайвода,Першотравнева,
4,II,Христинівська філія,с.Шукайвода,Хуторянського,
4,II,Христинівська філія,с.Шукайвода,Учительська,
4,II,Христинівська філія,с.Шукайвода,Кооперативна,
4,II,Христинівська філія,с.Шукайвода,Свято-Михайлівська,
4,II,Христинівська філія,с.Шукайвода,Садова,
4,II,Христинівська філія,с.Шукайвода,Б.Ялинчука,
5,I,Городищенська філія,с.Мліїв,Галина,
5,I,Городищенська філія,с.Мліїв,Низьке Загребелля,
5,I,Городищенська філія,с.Мліїв,Піщаний,
5,I,Городищенська філія,с.Мліїв,Старосілля,
5,I,Городищенська філія,с.Мліїв,Вишнева,
5,I,Городищенська філія,с.Мліїв,Героїв праці,
5,I,Городищенська філія,с.Мліїв,Діжева,
5,I,Городищенська філія,с.Мліїв,Комінтерновська,
5,I,Городищенська філія,с.Мліїв,Кооперативна,
5,I,Городищенська філія,с.Мліїв,Лісна,
5,I,Городищенська філія,с.Мліїв,Механізаторів,
5,I,Городищенська філія,с.Мліїв,Набережна,
5,I,Городищенська філія,с.Мліїв,Піщана,
5,I,Городищенська філія,с.Мліїв,Подільська,
5,I,Городищенська філія,с.Мліїв,Садова,
5,I,Городищенська філія,с.Мліїв,Слюсарна,
5,I,Городищенська філія,с.Мліїв,Данила Кушніра,
5,I,Городищенська філія,с.Мліїв,Грушевського,
5,I,Городищенська філія,с.Мліїв,Партизанки,
5,I,Городищенська філія,с.Мліїв,Лялька,
5,I,Городищенська філія,с.Мліїв,Першотравнева,
5,I,Городищенська філія,с.Мліїв,Лютнева,
5,I,Городищенська філія,с.Мліїв,Озерна,
5,I,Городищенська філія,с.Мліїв,Франка,
5,I,Городищенська філія,с.Мліїв,Київська,
5,I,Городищенська філія,с.Мліїв,Трипільська,
5,I,Городищенська філія,с.Мліїв,Гагаріна,
5,I,Городищенська філія,с.Мліїв,Польова,
5,I,Городищенська філія,с.Мліїв,Лисенко,
5,I,Городищенська філія,с.Мліїв,Захарченко,
5,I,Городищенська філія,с.Мліїв,Благовісна,
5,I,Городищенська філія,с.Мліїв,Шкільна,
5,I,Городищенська філія,с.Мліїв,Шевченка,
5,I,Городищенська філія,с.Мліїв,Марини Гнатенко,
5,I,Городищенська філія,с.Мліїв,Космонавтів,
5,I,Городищенська філія,с.Мліїв,Козацька,
5,I,Городищенська філія,с.Мліїв,Зоряний,
5,I,Городищенська філія,с.Мліїв,Низька,
5,I,Городищенська філія,с.Мліїв,Д. Кушніра,
5,I,Городищенська філія,с.Мліїв,Вишнева,
5,I,Городищенська філія,с.Мліїв,Толстого,
5,I,Городищенська філія,с.Мліїв,Миру,
5,I,Городищенська філія,с.Мліїв,Садова,
5,I,Городищенська філія,с.Мліїв,Б.Хмельницького,
5,I,Городищенська філія,с.Мліїв,Сосновка,
5,I,Городищенська філія,с.Мліїв,хутір Скіття,
5,I,Городищенська філія,с.Мліїв,Ожина,
5,I,Городищенська філія,с.Мліїв,Цегельня,
5,I,Городищенська філія,с.Мліїв,Гараня,
5,I,Городищенська філія,с.Мліїв,Буркута,
5,I,Городищенська філія,с.Мліїв,Молодіжна,
5,I,Городищенська філія,с.Мліїв,Високий,
5,I,Городищенська філія,с.Мліїв,Шкільний,
5,I,Городищенська філія,с.Мліїв,Скіття,
5,I,Городищенська філія,с.Мліїв,Толстого,
5,I,Городищенська філія,с.Мліїв,Низька,
5,I,Городищенська філія,с.Мліїв,Данила Кушніра,
5,I,Городищенська філія,с.Мліїв,Лісна,
5,I,Городищенська філія,с.Мліїв,Спеціалістів,
5,I,Городищенська філія,с.Мліїв,Чехова,
5,I,Городищенська філія,с.Мліїв,П. Чубинського,
5,I,Городищенська філія,с.Мліїв,Береговий,
5,I,Городищенська філія,с.Мліїв,Симиренка,
5,I,Городищенська філія,с.Мліїв,Шевченка,
5,I,Городищенська філія,с.Мліїв,Фесенка,
5,I,Городищенська філія,с.Мліїв,Високе Загребелля,
5,I,Городищенська філія,с.Мліїв,Низьке Загребелля,
5,I,Городищенська філія,с.Мліїв,Павла Чубинського,
5,I,Городищенська філія,с.Мліїв,Новоселівка,
5,I,Городищенська філія,с.Мліїв,Яхнів хутір,
5,I,Городищенська філія,с.Мліїв,Руденкове,
5,I,Городищенська філія,с.Мліїв,Академіка Артеменка,
5,I,Городищенська філія,с.Мліїв,Шевченка,
5,I,Городищенська філія,с.Мліїв,Пушкіна,
5,I,Городищенська філія,с.Мліїв,Яхнів хутір,
5,I,Городищенська філія,с.Мліїв,Гагаріна,
5,I,Городищенська філія,с.Мліїв,Новоселівський,
5,I,Драбівська філія,с.Свічківка,
5,I,Драбівська філія,с.Погреби,
5,I,Драбівська філія,с.Бондарівка,
5,I,Драбівська філія,с.Степанівка,
5,I,Драбівська філія,с.Старосілля,
5,I,Драбівська філія,с.Коломиці,Лісова,частково
5,I,Драбівська філія,с.Коломиці,Максименка,частково
5,I,Драбівська філія,с.Коломиці,Польова,частково
5,I,Драбівська філія,с.Коломиці,Старосільська,частково
5,I,Драбівська філія,с.Коломиці,Франка,частково
5,I,Драбівська філія,с.Остапівка,
5,I,Драбівська філія,с.Хомовщин,
5,I,Драбівська філія,с. Свічківка,Ватутіна,частково
5,I,Драбівська філія,с. Свічківка,Чорновола,частково
5,I,Драбівська філія,с-ще Драбів,Бакаївська,1-67/2
5,I,Драбівська філія,с-ще Драбів,Б.Хмельницького,1-82
5,I,Драбівська філія,с-ще Драбів,Вишнева,9-43
5,I,Драбівська філія,с-ще Драбів,Володимирська,10-200
5,I,Драбівська філія,с-ще Драбів,Грушевського,8-12
5,I,Драбівська філія,с-ще Драбів,Запоріжська,1-2
5,I,Драбівська філія,с-ще Драбів,Захисників України,155
5,I,Драбівська філія,с-ще Драбів,Козацька,7-11
5,I,Драбівська філія,с-ще Драбів,Молодіжна,1-18
5,I,Драбівська філія,с-ще Драбів,Набережна,1-71А
5,I,Драбівська філія,с-ще Драбів,Незалежності,2-149
5,I,Драбівська філія,с-ще Драбів,Паркова,24-192
5,I,Драбівська філія,с-ще Драбів,Різдвяна,2-45
5,I,Драбівська філія,с-ще Драбів,Сагайдачного,5-20
5,I,Драбівська філія,с-ще Драбів,Хліборобів,1-4
5,I,Драбівська філія,с-ще Драбів,Центральна,51-53
5,I,Драбівська філія,с-ще Драбів,Шевченка,2/1-2/4
5,I,Драбівська філія,с-ще Драбів,Шкільна,2-8
5,I,Драбівська філія,с-ще Драбів,Ювілейна,1-71
5,I,Драбівська філія,с-ще Драбів,Фізкультурний,2/3
5,I,ВСП Звенигородські ЕМ,м.Багачеве,пос.Аварійний,
5,I,ВСП Звенигородські ЕМ,м.Багачеве,пос.Шахтинський,
5,I,ВСП Звенигородські ЕМ,м.Багачеве,
5,I,ВСП Звенигородські ЕМ,с.Козацьке,
5,I,ВСП Звенигородські ЕМ,с.Павлівка,
5,I,ВСП Звенигородські ЕМ,с.Тарасівка,
5,I,ВСП Звенигородські ЕМ,с.Боровиково,
5,I,ВСП Звенигородські ЕМ,х.Юрково,
5,I,ВСП Звенигородські ЕМ,с.Ново-Українка,
5,I,ВСП Звенигородські ЕМ,с.Княжа,
5,I,ВСП Звенигородські ЕМ,с.Топильне,
5,I,ВСП Звенигородські ЕМ,с.Хлипнівка,
5,I,ВСП Звенигородські ЕМ,с.Майданівка,
5,I,ВСП Звенигородські ЕМ,с.Мурзинці,
5,I,ВСП Звенигородські ЕМ,с.Озірна,
5,I,ВСП Звенигородські ЕМ,с.Стебне,
5,I,ВСП Звенигородські ЕМ,х. Червона,
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Будівельників,1-12
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Бульварна,1-14
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Бульварна,34-95
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гоголя,1-21
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Михайла Коцюбинського,1-26
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Євгена Коновальця,1-14
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Свободи,64-101
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Піщана,1-19
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Героїв Небесної Сотні,32-87
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Михайла Шмигельського,10-29
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Ярослава Мудрого,23-43
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Тиха,
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Крашановського,1-21
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Сосюри,1-29
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Зарічний,
5,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гірський,1-16
5,I,Золотоніська філія,с. Богдани,Шевченка,
5,I,Золотоніська філія,с. Богдани,Закрайська,
5,I,Золотоніська філія,с. Богдани,х.Шкодунівка,
5,I,Золотоніська філія,с. Богдани,Кутянська,
5,I,Золотоніська філія,с. Богдани,Петровського,
5,I,Золотоніська філія,с. Богдани,Молодіжна,
5,I,Золотоніська філія,с. Броварки,х.Гаптарівщина,
5,I,Золотоніська філія,с. Броварки,х.Малинівщина,
5,I,Золотоніська філія,с. Броварки,Вишнева,
5,I,Золотоніська філія,с. Броварки,Крупської,
5,I,Золотоніська філія,с. Броварки,Центральна,
5,I,Золотоніська філія,с. Броварки,Молодіжна,
5,I,Золотоніська філія,с. Броварки,2-й Комсомольський,
5,I,Золотоніська філія,с. Гельмязів,Старокиївська,
5,I,Золотоніська філія,с. Каленики,Шевченка,
5,I,Золотоніська філія,с. Каленики,х.Ковтунівка,
5,I,Золотоніська філія,с. Каленики,Вишнева,
5,I,Золотоніська філія,с. Каленики,Новоселівська,
5,I,Золотоніська філія,с. Ковтунівка,
5,I,Золотоніська філія,с.Гельмязів,Веселий Хутір,
5,I,Золотоніська філія,с.Каленики,Підгірна,
5,I,Золотоніська філія,с.Каленики,Супійська,
5,I,Золотоніська філія,с.Каленики,Шаматульського,
5,I,Золотоніська філія,с. Підставки,Центральна,
5,I,Золотоніська філія,с. Підставки,Центральний,
5,I,Золотоніська філія,с. Підставки,Миру,
5,I,Золотоніська філія,с. Підставки,Береговий,
5,I,Золотоніська філія,с. Підставки,Берегова,
5,I,Золотоніська філія,с. Згар,Кропивнянська,
5,I,Золотоніська філія,с. Згар,Ново-Берегова,
5,I,Золотоніська філія,с. Згар,Берегова,
5,I,Золотоніська філія,с. Згар,Визволення,
5,I,Золотоніська філія,с. Згар,Згарська,
5,I,Золотоніська філія,с. Згар,Волкова,
5,I,Золотоніська філія,с. Згар,3-й Згарський,
5,I,Золотоніська філія,с. Згар,2-й Згарський,
5,I,Золотоніська філія,с. Згар,Володимира Винниченка,
5,I,Золотоніська філія,с. Згар,Героїв Праці,
5,I,Золотоніська філія,с. Згар,1-й Згарський,
5,I,Золотоніська філія,с. Згар,Хліборобна,
5,I,Золотоніська філія,м.Золотоноша,Степова,
5,I,Золотоніська філія,м.Золотоноша,Торф'яний,
5,I,Золотоніська філія,м.Золотоноша,Богодухівська,
5,I,Золотоніська філія,м.Золотоноша,Енергетиків,
5,I,Золотоніська філія,м.Золотоноша,860 км,
5,I,Золотоніська філія,м.Золотоноша,Осіння,
5,I,Золотоніська філія,м.Золотоноша,Привокзальна,
5,I,Золотоніська філія,м.Золотоноша,Луї Пастера,
5,I,Золотоніська філія,м.Золотоноша,Павла Скоропадського,
5,I,Золотоніська філія,м.Золотоноша,Залізнична,
5,I,Золотоніська філія,м.Золотоноша,Михайла Вербицького,
5,I,Золотоніська філія,м.Золотоноша,Галини Лисенко,
5,I,Золотоніська філія,м.Золотоноша,Промислова,
5,I,Золотоніська філія,м.Золотоноша,Сонячна,
5,I,Золотоніська філія,м.Золотоноша,Никифора Борисяка,
5,I,Золотоніська філія,м.Золотоноша,Південна,
5,I,Золотоніська філія,м.Золотоноша,Ігоря Сікорського,
5,I,Золотоніська філія,м.Золотоноша,Благовіщенська,
5,I,Золотоніська філія,м.Золотоноша,Трудова,
5,I,Золотоніська філія,м.Золотоноша,Трудовий проїзд,
5,I,Золотоніська філія,м.Золотоноша,1-й Трудовий,
5,I,Золотоніська філія,м.Золотоноша,Пилипа Орлика,
5,I,Золотоніська філія,м.Золотоноша,Низова,
5,I,Золотоніська філія,м.Золотоноша,Навроцького,
5,I,Золотоніська філія,м.Золотоноша,1-й Луговий,
5,I,Золотоніська філія,м.Золотоноша,2-й Луговий,
5,I,Золотоніська філія,м.Золотоноша,1-й Низовий,
5,I,Золотоніська філія,м.Золотоноша,Івана Дробного,
5,I,Золотоніська філія,м.Золотоноша,Миколи Негоди,
5,I,Золотоніська філія,м.Золотоноша,Леоніда Каденюка,
5,I,Золотоніська філія,м.Золотоноша,Богунського,
5,I,Золотоніська філія,м.Золотоноша,Чумацька,
5,I,Золотоніська філія,м.Золотоноша,Старицького,
5,I,Золотоніська філія,м.Золотоноша,Сорочинський,
5,I,Золотоніська філія,м.Золотоноша,Кропивницького,
5,I,Золотоніська філія,м.Золотоноша,Івана Черінька,
5,I,Золотоніська філія,м.Золотоноша,Родини Симиренків,
5,I,Золотоніська філія,м.Золотоноша,Карпенка-Карого,
5,I,Золотоніська філія,м.Золотоноша,Абрикосова,
5,I,Золотоніська філія,м.Золотоноша,Яблунева,
5,I,Золотоніська філія,м.Золотоноша,23 Вересня,
5,I,Золотоніська філія,м.Золотоноша,Шевченка,
5,I,Золотоніська філія,м.Золотоноша,Пирогова,
5,I,Золотоніська філія,м.Золотоноша,Весняна,
5,I,Кам'янська філія,с. Тимошівка,Дмитра Коломійця,
5,I,Кам'янська філія,с. Тимошівка,Сонячна,
5,I,Кам'янська філія,с. Тимошівка,Ярова,
5,I,Кам'янська філія,с. Тимошівка,Шкільний,
5,I,Кам'янська філія,с. Тимошівка,Вернигори,
5,I,Кам'янська філія,с. Тимошівка,Воїнів Азову,
5,I,Кам'янська філія,с. Тимошівка,Нагірний,
5,I,Кам'янська філія,с. Тимошівка,Шимановського,
5,I,Кам'янська філія,с. Тимошівка,Лісова,
5,I,Кам'янська філія,с. Тимошівка,Героїв Майдану,
5,I,Кам'янська філія,с. Тимошівка,Вишневий,
5,I,Кам'янська філія,с. Тимошівка,Весняний,
5,I,Кам'янська філія,с. Тимошівка,Набережний,
5,I,Кам'янська філія,с. Тимошівка,Миру,
5,I,Кам'янська філія,с. Косарі,Тясминська,
5,I,Кам'янська філія,с. Косарі,Залізнична,
5,I,Кам'янська філія,с. Косарі,Пушкіна,
5,I,Кам'янська філія,с. Косарі,Вишнева,
5,I,Кам'янська філія,с. Косарі,Берегова,
5,I,Кам'янська філія,с. Косарі,Сонячна,
5,I,Кам'янська філія,с.Юрчиха,Партизанська,
5,I,Кам'янська філія,с.Юрчиха,Центральна,
5,I,Кам'янська філія,с.Юрчиха,Лісна,
5,I,Кам'янська філія,с.Юрчиха,Польова,
5,I,Кам'янська філія,с.Юрчиха,Казаряна,
5,I,Кам'янська філія,с.Юрчиха,Соснова,
5,I,Кам'янська філія,с.Юрчиха,Степова,
5,I,Кам'янська філія,с.Юрчиха,Волонтерська,
5,I,Кам'янська філія,с.Юрчиха,Набережна,
5,I,Кам'янська філія,с.Косари,Івана Франка,
5,I,Кам'янська філія,с.Косари,Модестова,
5,I,Кам'янська філія,с.Косари,Польова,
5,I,Кам'янська філія,с.Косари,Садова,
5,I,Кам'янська філія,с.Косари,Шевченка,2-54
5,I,Кам'янська філія,с.Косари,Молодіжна,
5,I,Кам'янська філія,с.Косари,Перемоги,
5,I,Кам'янська філія,с.Косари,Пантелеймона Кулеша,
5,I,Кам'янська філія,с.Грушківка,
5,I,Кам'янська філія,м.Кам'янка,Черкаська,
5,I,Кам'янська філія,м.Кам'янка,Шевченка,59-187
5,I,Кам'янська філія,с.Косарі,Шевченка,1-300
5,I,Кам'янська філія,с.Косарі,Холодноярська,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,С. Гондюка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Єдності,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Симоненка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,В.Чорновола,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Осипенка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Р. Шухевича,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,В. Стуса,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Героїв Чорнобиля,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Олександра Олеся,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Хойніцька,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Незалежності,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Левченка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Гіфхорнська,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Ентузіастів,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Січових Стрільців,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Андрія Кандиби,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Федоровича,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Р.Сокуренка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Харківця,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Київська,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Абрамцева,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Хутірська,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Молодіжна,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Василя Сергієнка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,М. Старицького,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Дорошенка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Руднєва,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Захисників України,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Шкільна,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Садова,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Руденка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Романа Шухевича,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Василя Авраменка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Р.Сокуренка,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Парковий,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Б.Хмельницького,
5,I,Корсунь-Шевченківська філія,м. Корсунь-Шевченківський,Олександра Олеся,
5,I,Корсунь-Шевченківська філія,с. Селище,
5,I,Корсунь-Шевченківська філія,с. Переможенці,
5,I,Корсунь-Шевченківська філія,с. Прутильці,
5,I,Корсунь-Шевченківська філія,с. Дацьки,
5,I,Корсунь-Шевченківська філія,с. Яблунівка,
5,I,Корсунь-Шевченківська філія,с. Гута-Селещанська,
5,I,Корсунь-Шевченківська філія,с.Сухини,
5,I,Корсунь-Шевченківська філія,с. Селище,
5,I,Корсунь-Шевченківська філія,с. Тараща,
5,I,Смілянські ЕМ,м. Сміла,В.Гордієнко,1-148
5,I,Смілянські ЕМ,м. Сміла,Василя Стуса,53-108
5,I,Смілянські ЕМ,м. Сміла,Героїв УПА,2-24
5,I,Смілянські ЕМ,м. Сміла,Герцена,1-34
5,I,Смілянські ЕМ,м. Сміла,Соснівська,1-33
5,I,Смілянські ЕМ,м. Сміла,Кленова,2-50
5,I,Смілянські ЕМ,м. Сміла,Мірошниченка,1-60
5,I,Смілянські ЕМ,м. Сміла,Нижньозаводська,"13,15"
5,I,Смілянські ЕМ,м. Сміла,Одеська,95-96
5,I,Смілянські ЕМ,м. Сміла,Орєшкова,1-64
5,I,Смілянські ЕМ,м. Сміла,Федорова,3-123
5,I,Смілянські ЕМ,м. Сміла,Симиренка,1-58
5,I,Смілянські ЕМ,м. Сміла,Покровська,12
5,I,Смілянські ЕМ,м. Сміла,Раскова,5/а
5,I,Смілянські ЕМ,м. Сміла,Ромейко,1-112
5,I,Смілянські ЕМ,м. Сміла,Симбірська,3-36
5,I,Смілянські ЕМ,м. Сміла,Соборна,139-234
5,I,Смілянські ЕМ,м. Сміла,Сріблянська,3-39
5,I,Смілянські ЕМ,м. Сміла,Технічна,19-35
5,I,Смілянські ЕМ,м. Сміла,В.Гордієнко,3-16
5,I,Смілянські ЕМ,м. Сміла,Вересневий,1-31
5,I,Смілянські ЕМ,м. Сміла,Західний,1-9
5,I,Смілянські ЕМ,м. Сміла,Кримський,"1,4,6"
5,I,Смілянські ЕМ,м. Сміла,Левенцова,"4-7,9"
5,I,Смілянські ЕМ,м. Сміла,Кавказький,1-11
5,I,Смілянські ЕМ,м. Сміла,Козацький,1-22
5,I,Смілянські ЕМ,м. Сміла,Мальовничий,3-14
5,I,Смілянські ЕМ,м. Сміла,Аркаса,3
5,I,Смілянські ЕМ,м. Сміла,Федорова,2-30
5,I,Смілянські ЕМ,м. Сміла,Попова,3-39
5,I,Смілянські ЕМ,м. Сміла,Олекси Довбуша,1-12
5,I,Смілянські ЕМ,м. Сміла,Володимира Івасюка,2-17
5,I,Смілянські ЕМ,м. Сміла,Ромейко,2-26
5,I,Смілянські ЕМ,м. Сміла,Серебрянський,1-35
5,I,Смілянські ЕМ,м. Сміла,Транзитний,2-14
5,I,Смілянські ЕМ,м. Сміла,Кільцевий,1-41
5,I,Смілянські ЕМ,м. Сміла,Яцьківський,2-14
5,I,Смілянські ЕМ,м. Сміла,В'ячеслава Чорновола,16-73
5,I,Смілянські ЕМ,м. Сміла,Героїв Небесної Сотні,8-11
5,I,Смілянські ЕМ,м. Сміла,Набережна,1-22
5,I,Смілянські ЕМ,м. Сміла,Ротондівська,2-46
5,I,Смілянські ЕМ,м. Сміла,Святопокровська,31-43
5,I,Смілянські ЕМ,м. Сміла,генерала Дерев'янка,19
5,I,Смілянські ЕМ,м. Сміла,Перемоги,29а
5,I,Смілянські ЕМ,м. Сміла,Перемоги,30
5,I,Смілянські ЕМ,м. Сміла,Пилипа Орлика,2
5,I,Смілянські ЕМ,м. Сміла,Соборна,"77,83,87,89,89а/1,90,91-А,93,98,102"
5,I,Смілянські ЕМ,м. Сміла,Міщенка,1
5,I,Смілянські ЕМ,м. Сміла,Сенатора,4-65
5,I,Смілянські ЕМ,м. Сміла,Соборна,"62,64"
5,I,Смілянські ЕМ,м. Сміла,Софіївська,"2Б,2"
5,I,Смілянські ЕМ,м. Сміла,Сенатора,"17,21,26,30,32"
5,I,Смілянські ЕМ,м. Сміла,Слобідський,"2,3,4,5,8/а,8"
5,I,Смілянські ЕМ,м. Сміла,Софіївський,3-29
5,I,Смілянські ЕМ,м. Сміла,Чернігівський,2-33
5,I,Смілянські ЕМ,м. Сміла,Північна,3-15
5,I,Смілянські ЕМ,м. Сміла,Заводська,4
5,I,Смілянські ЕМ,м. Сміла,Любомирська,2
5,I,Смілянські ЕМ,м. Сміла,Механічна,14-29
5,I,Смілянські ЕМ,м. Сміла,Незалежності,78-108
5,I,Смілянські ЕМ,м. Сміла,Незалежності,85
5,I,Смілянські ЕМ,м. Сміла,Трипільська,4-50
5,I,Смілянські ЕМ,м. Сміла,Уманська,14а
5,I,Смілянські ЕМ,м. Сміла,Федосіївський,6-11
5,I,Смілянська філія,с.Балаклея,Миру,3-56
5,I,Смілянська філія,с.Балаклея,Молодіжна,
5,I,Смілянська філія,с.Балаклея,Героїв Майдану,
5,I,Смілянська філія,с.Балаклея,Філатова,
5,I,Смілянська філія,с.Балаклея,І.Франка,
5,I,Смілянська філія,с.Балаклея,Набережна,
5,I,Смілянська філія,с.Балаклея,Шевченка,1-96
5,I,Смілянська філія,с.Балаклея,Аптечний,
5,I,Смілянська філія,с.Балаклея,Лісний,
5,I,Смілянська філія,с.Будки,
5,I,Смілянська філія,с.Костянтинівка,
5,I,Смілянська філія,с.Плоске,
5,I,Смілянська філія,с.Ротмистрівка,М.Рильського,60-77
5,I,Смілянська філія,с.Ротмистрівка,Лісова,
5,I,Смілянська філія,с.Миколаївка,Миру,1-40
5,I,Смілянська філія,с.Миколаївка,Шкільна,
5,I,Смілянська філія,с.Миколаївка,Степова,
5,I,Смілянська філія,с.Миколаївка,Клубний,
5,I,Смілянська філія,с.Миколаївка,Зелений,
5,I,Смілянська філія,м.Сміла,О.Павловської,
5,I,Смілянська філія,м.Сміла,І.Федорова,
5,I,Смілянська філія,м.Сміла,Світанкова,
5,I,Смілянська філія,м.Сміла,Б.Козловського,
5,I,Смілянська філія,м.Сміла,Мєчнікова,
5,I,Смілянська філія,м.Сміла,Мліївська,
5,I,Смілянська філія,м.Сміла,О.Бакуменка,
5,I,Смілянська філія,м.Сміла,9 Березня,
5,I,Смілянська філія,м.Сміла,Трипільська,
5,I,Смілянська філія,м.Сміла,Чмиренко,
5,I,Смілянська філія,м.Сміла,Гречківська,
5,I,Смілянська філія,м.Сміла,Одеський,
5,I,Смілянська філія,м.Сміла,Медвєдєва,
5,I,Смілянська філія,м.Сміла,Гречківський,
5,I,Смілянська філія,м.Сміла,Кобзарський,
5,I,ВСП Черкаські ЕМ,с.Слобода,Різдвяна,
5,I,ВСП Черкаські ЕМ,с.Слобода,Кузнеця,
5,I,ВСП Черкаські ЕМ,с.Слобода,Івана Ведули,
5,I,ВСП Черкаські ЕМ,с.Слобода,Садовий,
5,I,ВСП Черкаські ЕМ,с.Слобода,Садова,
5,I,ВСП Черкаські ЕМ,с.Слобода,Богуна,
5,I,ВСП Черкаські ЕМ,с.Слобода,Перемоги,
5,I,ВСП Черкаські ЕМ,с.Слобода,Соборна,
5,I,ВСП Черкаські ЕМ,с.Слобода,І. Котляревського,
5,I,ВСП Черкаські ЕМ,с.Слобода,Берегова,
5,I,ВСП Черкаські ЕМ,с.Слобода,Пономаренка,
5,I,ВСП Черкаські ЕМ,с.Слобода,Рибальська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Старосільська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Леськівська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Змагайлівська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Покровська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Дружби,
5,I,ВСП Черкаські ЕМ,с.Слобода,Придніпровська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Л.Українки,
5,I,ВСП Черкаські ЕМ,с.Слобода,Фестивальна,
5,I,ВСП Черкаські ЕМ,с.Слобода,Берегова,
5,I,ВСП Черкаські ЕМ,с.Слобода,Сидоренка,
5,I,ВСП Черкаські ЕМ,с.Слобода,Сидоренка,
5,I,ВСП Черкаські ЕМ,с.Слобода,Волі,
5,I,ВСП Черкаські ЕМ,с.Слобода,Миколи Леонтовича,
5,I,ВСП Черкаські ЕМ,с.Слобода,М.Леонтовича,
5,I,ВСП Черкаські ЕМ,с.Слобода,ОлениТеліги,
5,I,ВСП Черкаські ЕМ,с.Слобода,Гайдамацька,
5,I,ВСП Черкаські ЕМ,с.Слобода,Залізняка,
5,I,ВСП Черкаські ЕМ,с.Слобода,Рибальська,
5,I,ВСП Черкаські ЕМ,с.Слобода,Героїв Майдану,
5,I,ВСП Черкаські ЕМ,с.Слобода,Олександра Гибала,
5,I,ВСП Черкаські ЕМ,с.Слобода,Пономаренка,
5,I,ВСП Черкаські ЕМ,с.Слобода,Євгена Кучугурного,
5,I,ВСП Черкаські ЕМ,с.Слобода,Пирогова,
5,I,ВСП Черкаські ЕМ,с.Слобода,Чигиринський шлях,
5,I,ВСП Черкаські ЕМ,с.Білозір'я,
5,I,ВСП Черкаські ЕМ,с.Хацьки,Героїв України,
5,I,ВСП Черкаські ЕМ,с.Хацьки,Садова,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Чигиринська,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Шевченка,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Перемоги,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Сагайдачного,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Вишнева,
5,I,ВСП Черкаські ЕМ,с.Нечаївка,Степовий,
5,I,ВСП Черкаські ЕМ,с.Думанці,Зелена,
5,I,ВСП Черкаські ЕМ,с.Думанці,Гагаріна,
5,I,ВСП Черкаські ЕМ,с.Думанці,Лісна,
5,I,ВСП Черкаські ЕМ,с.Думанці,Садова,
5,I,ВСП Черкаські ЕМ,с.Думанці,Східна,
5,I,ВСП Черкаські ЕМ,с.Леськи,
5,I,ВСП Черкаські ЕМ,с.Вергуни,Святотроїцька,
5,I,ВСП Черкаські ЕМ,с.Вергуни,Степовий,
5,I,ВСП Черкаські ЕМ,с.Вергуни,Вишнева,
5,I,ВСП Черкаські ЕМ,с.Вергуни,Сагайдачного,
5,I,ВСП Черкаські ЕМ,с.Будище,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Виноградна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Вишнева,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Л.Українки,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Шкільна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Канівська,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Вернигори,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Соснова,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Лісна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Лісова Просіка,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Левадна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Кулакова,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Корольова,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Хоменка,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Піщаний,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Хоменка,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Благовісна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,З.Діброва,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Л.Українки,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Квіткова,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Козацька,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Свободи,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Геронимівська,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Чумацька,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Вишневий,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Єдності,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Гетьманська,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Кошового,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Центральна,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Я.Мудрого,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Зелена,
5,I,ВСП Черкаські ЕМ,с.Геронимівка,Кулакова,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Єдності,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Героїв прикордонників,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Покровська,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Шраменка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Прапорщика Гречаного,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Дмитра Гордійчука,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Лісна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Вячеслава Чорновола,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Затишна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Генерал-майора Мамота,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Шевченка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Соборна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Шкільна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Шевченка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Калинова,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Ю.Чигирина,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Тиха,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Шевченка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Л.Українки,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Святоплінська,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Рильського,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Небесної сотні,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Барвінкова,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Вербна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Героїв Чорнобиля,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,старшини Єпіфанова,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Сухомлинського,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Гайдамацька,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Вербна,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Маклакова,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Святоільїнська,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Кобзарська,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Майора Петріва,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Пилипа Орлика,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Чорновола,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Вербицького,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Майора Зайцева,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Майора Вінніченка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Гуляєва,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Б.Хмельницького,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,В.Босенка,
5,I,ВСП Черкаські ЕМ,с.Руська Поляна,Виноградна,
5,I,Чорнобаївська філія,с.Тимченки,
5,I,Чорнобаївська філія,с.Жовнино,
5,I,Чорнобаївська філія,с.Вереміївка,
5,I,Чорнобаївська філія,с. Кліщинці,
5,I,Чорнобаївська філія,с.Степове,
5,I,Чорнобаївська філія,с. Лящівка,Миру,1-20
5,I,Чорнобаївська філія,с. Москаленки,
5,I,Чорнобаївська філія,с. Васютинці,
5,I,Шполянська філія,с. Скотареве,
5,I,Шполянська філія,с. Васильків,Лисенка,
5,I,Шполянська філія,с. Васильків,Молодіжна,частково
5,I,Шполянська філія,с. Васильків,Лисенка,частково
5,I,Шполянська філія,с. Васильків,Нагірна,частково
5,I,Шполянська філія,с. Васильків,Соборна,
5,I,Шполянська філія,с. Васильків,Кооперативна,
5,I,Шполянська філія,с. Васильків,Польова,
5,I,Шполянська філія,с. Васильків,Головковий,
5,I,Шполянська філія,с. Васильків,Подільна,
5,I,Шполянська філія,с. Васильків,Ставковий,
5,I,Шполянська філія,с. Васильків,Міжподільний,
5,I,Шполянська філія,с. Васильків,Козацька,частково
5,I,Шполянська філія,с. Васильків,Лісова,частково
5,I,Шполянська філія,с. Васильків,Нагірна,частково
5,I,Шполянська філія,с. Васильків,Олександрівська,частково
5,I,Шполянська філія,с. Васильків,Дружби,частково
5,I,Шполянська філія,с. Васильків,Партизанський,частково
5,I,Шполянська філія,с. Іскрене,
5,I,Шполянська філія,с. Капустине,
5,I,Шполянська філія,с. Васильків,Соборна,
5,I,Шполянська філія,с. Васильків,Залізнична,
5,I,Шполянська філія,с. Іскрене,Васильківська,
5,I,Шполянська філія,с. Іскрене,Лисенка,
5,I,Шполянська філія,с. Іскрене,Молодіжна,
5,I,Шполянська філія,с. Іскрене,Хрещатик,
5,I,Шполянська філія,с. Іскрене,Привокзальна,
5,I,Шполянська філія,с. Іскрене,Стецівська,
5,I,Шполянська філія,с. Терешки,Набережна,
5,I,Шполянська філія,с. Терешки,Дружби,
5,I,Шполянська філія,с. Терешки,Хутір,
5,I,Шполянська філія,с. Ховківка,
5,I,Шполянська філія,с.Лозуватка,
5,I,Шполянська філія,с. Сердегівка,
5,I,Шполянська філія,с. Надточаївка,Лиса Гора,
5,I,Шполянська філія,с. Надточаївка,Центральна,
5,I,Шполянська філія,с. Надточаївка,Шевченка,
5,I,Шполянська філія,с. Надточаївка,Р'ябцівка,
5,I,Шполянська філія,с. Надточаївка,Железнякова,
5,I,Шполянська філія,с. Терешки,
5,I,Шполянська філія,м. Шпола,Терешківська,
5,I,Шполянська філія,м. Шпола,Василя Стуса,
5,I,Шполянська філія,м. Шпола,Іцика Фефера,
5,I,Шполянська філія,м. Шпола,Іцика Фефера,
5,I,Шполянська філія,м. Шпола,Кленова,
5,I,Шполянська філія,м. Шпола,Польова,
5,I,Шполянська філія,с. Терешки,Покровська,
5,I,Шполянська філія,с. Терешки,Польова,
5,I,Шполянська філія,с. Терешки,Сонячна,
5,I,Шполянська філія,с. Терешки,Молодіжна,
5,I,Шполянська філія,с. Терешки,Шевченка,
5,I,Шполянська філія,с. Терешки,Дружби,
5,I,Шполянська філія,с. Терешки,Миру,
5,I,Шполянська філія,с. Терешки,Семена Гулака-Артемовського,
5,I,Шполянська філія,с. Топильно,
5,I,Шполянська філія,м.Шполи,Шевченка,
5,I,Шполянська філія,м.Шполи,Свободи,
5,I,Шполянська філія,м.Шполи,Івана Кожедуба,
5,I,Шполянська філія,м.Шполи,П.Дорошенка,
5,I,Шполянська філія,м.Шполи,М.Слабошпицького,
5,I,Шполянська філія,м.Шполи,Шевченка,
5,I,Шполянська філія,м.Шполи,Івана Гонти,
5,I,Шполянська філія,м.Шполи,Перемоги,
5,I,Шполянська філія,м.Шполи,Васильківська,
5,I,Шполянська філія,м.Шполи,Добровольців,
5,I,Шполянська філія,м.Шполи,В.Кучерявого,
5,I,Шполянська філія,с.Васильків,Є.Лисенка,частково
5,I,Шполянська філія,с.Васильків,Васильківська,
5,I,Шполянська філія,с.Васильків,Набережна,
5,I,Шполянська філія,с.Васильків,Садовий,
5,I,Шполянська філія,с.Іскрене,Соборна,
5,I,Шполянська філія,с.Іскрене,Вільного Козацтва,
5,I,Шполянська філія,с.Камяноватка,
5,I,Шполянська філія,с.Георгіївка,
5,I,Калинопільська філія,с. Вербівець,Шевченка,частково
5,I,Калинопільська філія,с. Вербівець,Центральна,частково
5,I,Калинопільська філія,с.Ромейкове,
5,I,Калинопільська філія,с-ще Калинопіль,Набережна,частково
5,I,Калинопільська філія,с-ще Калинопіль,Соборна,частково
5,I,Калинопільська філія,с-ще Калинопіль,Весняна,частково
5,I,Калинопільська філія,с-ще Калинопіль,Семена Гризли,частково
5,I,Калинопільська філія,с-ще Калинопіль,Івана Мазепи,частково
5,I,Калинопільська філія,с-ще Калинопіль,Франка,частково
5,I,Калинопільська філія,с-ще Калинопіль,Сергія Єфремова,частково
5,I,Калинопільська філія,с-ще Калинопіль,Залізнична,частково
5,I,Калинопільська філія,с-ще Єрки,Сінна,частково
5,I,Калинопільська філія,с-ще Єрки,Сінний,частково
5,I,Калинопільська філія,с-ще Єрки,Л. Толстого,частково
5,I,Калинопільська філія,с-ще Єрки,Звенигородська,частково
5,I,Калинопільська філія,с-ще Єрки,Робочий,частково
5,I,Калинопільська філія,с-ще Єрки,Пролетарський,частково
5,I,Черкаська міська філія,м.Черкаси,Одеська,"8,166"
5,I,Черкаська міська філія,м.Черкаси,Привокзальна,"3,4,6,8,10,12,16,18,22,24,26,28,30,32"
5,I,Черкаська міська філія,м.Черкаси,Максима Залізняка,"2,5,7,10,12"
5,I,Черкаська міська філія,м.Черкаси,Садова,27-94
5,I,Черкаська міська філія,м.Черкаси,Водопарковий,3-40
5,I,Черкаська міська філія,м.Черкаси,Житлокоопвський,1-39
5,I,Черкаська міська філія,м.Черкаси,Гетьмана Сагайдачного,"2-31"
5,I,Черкаська міська філія,м.Черкаси,Євгенія Кухарця,"13,32-42"
5,I,Черкаська міська філія,м.Черкаси,Максима Залізняка,"3,13-32"
5,I,Черкаська міська філія,м.Черкаси,Садова,"23,25,44,46"
5,I,Черкаська міська філія,м.Черкаси,Одеська,8
5,I,Черкаська міська філія,м.Черкаси,Смілянська,"124,126,128,131,149,153,163,165,168,169"
5,I,Черкаська міська філія,м.Черкаси,А.Пашкевича,8
5,I,Черкаська міська філія,м.Черкаси,Хіміків,8
5,I,Черкаська міська філія,м.Черкаси,Залізничний,16
5,I,Черкаська міська філія,м.Черкаси,Різдвяна,"292,302"
5,I,Черкаська міська філія,м.Черкаси,лейтенанта Мукана,12/5
5,I,Черкаська міська філія,м.Черкаси,Хіміків,74
5,I,Черкаська міська філія,м.Черкаси,лейтенанта Мукана,9-30
5,I,Черкаська міська філія,м.Черкаси,В.Чорновола,"267,273"
5,I,Черкаська міська філія,м.Черкаси,Різдвяна,292
5,I,Черкаська міська філія,м.Черкаси,Тясминський,1
5,I,Черкаська міська філія,м.Черкаси,Амет-Хана Султана,29
5,I,Черкаська міська філія,м.Черкаси,14 Грудня,8/3
5,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,"101,103"
5,I,Черкаська міська філія,м.Черкаси,В.Ложешнікова,4-20
5,I,Черкаська міська філія,м.Черкаси,Вернигори,4-16
5,I,Черкаська міська філія,м.Черкаси,Оборонна,2-18
5,I,Черкаська міська філія,м.Черкаси,Свято-Макарівська,44
5,I,Черкаська міська філія,м.Черкаси,Смілянська,75-104
5,I,Черкаська міська філія,м.Черкаси,Смілянське шосе,86
5,I,Черкаська міська філія,м.Черкаси,Смілянське шосе,94
5,I,Черкаська міська філія,м.Черкаси,М.Ханенка,3-6
5,I,Черкаська міська філія,м.Черкаси,Пальохи,2
5,I,Черкаська міська філія,м.Черкаси,М.Залізняка,2
5,I,Черкаська міська філія,м.Черкаси,Надпільна,222
5,I,Черкаська міська філія,м.Черкаси,б-р. Шевченка,"138,185,207,249,275,277,320,318"
5,I,Черкаська міська філія,м.Черкаси,Гоголя,320-376
5,I,Черкаська міська філія,м.Черкаси,Небесної Сотні,10/1
5,I,Черкаська міська філія,м.Черкаси,Пастерівська,8-25
5,I,Черкаська міська філія,м.Черкаси,Хрещатик,196-235
5,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,"19,34,37"
5,I,Черкаська міська філія,м.Черкаси,Гагаріна,140
5,I,Черкаська міська філія,м.Черкаси,Дашковича,"4,19,20,26,27"
5,I,Черкаська міська філія,м.Черкаси,Смілянська,"21,23"
5,I,Черкаська міська філія,м.Черкаси,Святотроїцька,"23-44"
5,I,Черкаська міська філія,м.Черкаси,Хрещатик,"170,173,180"
5,I,Черкаська міська філія,м.Черкаси,Б.Вишневецького,34
5,I,Черкаська міська філія,м.Черкаси,Корольова,12-32
5,I,Черкаська міська філія,м.Черкаси,Квіткова,13
5,I,Черкаська міська філія,м.Черкаси,Верхня горова,13-86
5,I,Черкаська міська філія,м.Черкаси,Смілянська,1-15
5,I,Черкаська міська філія,м.Черкаси,Ручай,6-13
5,I,Черкаська міська філія,м.Черкаси,Кривий,4-12
5,I,Черкаська міська філія,м.Черкаси,О.Дашковича,"11,19,20"
5,I,Черкаська міська філія,м.Черкаси,Корольова,"12,16,16/1,20,20/1,24,32"
5,I,Черкаська міська філія,м.Черкаси,Капітана Подолянчука,6-12
5,I,Черкаська міська філія,м.Черкаси,Квіткова,13
5,I,Черкаська міська філія,м.Черкаси,Верхня горова,2-86
5,I,Черкаська міська філія,м.Черкаси,Смілянська,"1,15,2,2/1"
5,I,Черкаська міська філія,м.Черкаси,Б. Вишневецького,1-68/3
5,I,Черкаська міська філія,м.Черкаси,Хрещатик,54-263
5,I,Черкаська міська філія,м.Черкаси,Небесної сотні,"2-10,31,33,35"
5,I,Черкаська міська філія,м.Черкаси,Митницька,1-10/5
5,I,Черкаська міська філія,м.Черкаси,бульвар Шевченка,239-249
5,I,Черкаська міська філія,м.Черкаси,Ручай,1-11
5,I,Черкаська міська філія,м.Черкаси,Кривий,2-3
5,I,Черкаська міська філія,м.Черкаси,Смілянський,6-25
5,I,Черкаська міська філія,м.Черкаси,Грузевича,3-11
5,I,Черкаська міська філія,м.Черкаси,Стрілецький,1-10
5,I,Черкаська міська філія,м.Черкаси,Удода,7
5,I,Черкаська міська філія,м.Черкаси,бульвар Шевченка,150-150/3
5,I,Черкаська міська філія,м.Черкаси,Праведниці Шулежко,"59,100/1"
5,I,Черкаська міська філія,м.Черкаси,Благовісна,34-177/1
5,I,Черкаська міська філія,м.Черкаси,Гоголя,40-160
5,I,Черкаська міська філія,м.Черкаси,Гоголя,206
5,I,Черкаська міська філія,м.Черкаси,Праведниці Шулежко,61-221
5,I,Черкаська міська філія,м.Черкаси,М.Грушевського,57-214
5,I,Черкаська міська філія,м.Черкаси,Святотроїцька,94/1
5,I,Черкаська міська філія,м.Черкаси,Надпільна,170-237
5,I,Черкаська міська філія,м.Черкаси,Добровольчих батальйонів,85-202
5,I,Черкаська міська філія,м.Черкаси,Симона Петлюри,127-216
5,I,Черкаська міська філія,м.Черкаси,Університетська,33-70
5,I,Черкаська міська філія,м.Черкаси,Стуса,7-95
5,I,Черкаська міська філія,м.Черкаси,Косинська корчма,1-17
5,I,Черкаська міська філія,м.Черкаси,Казбетська,17-64
5,I,Черкаська міська філія,м.Черкаси,Героїв Чорнобиля,74-93
5,I,Черкаська міська філія,м.Черкаси,Франка,63-146
5,I,Черкаська міська філія,м.Черкаси,Шевченка,168-174
5,I,Черкаська міська філія,м.Черкаси,Р.Кириченко,88-114
5,I,Черкаська міська філія,м.Черкаси,Івана Сірка,3-42
5,I,Черкаська міська філія,м.Черкаси,Сестер Гоменюк,3-14
5,I,Черкаська міська філія,м.Черкаси,Михайла Слабошпицького,46-74
5,I,Черкаська міська філія,м.Черкаси,Івася Коновченка,1-24
5,I,Черкаська міська філія,м.Черкаси,Івана Гонти,66-183
5,I,Черкаська міська філія,м.Черкаси,Праведниці Шулежко,3-21
5,I,Черкаська міська філія,м.Черкаси,Тобілевича,3-17
5,I,Черкаська міська філія,м.Черкаси,Абрикосова,1/1
5,I,Черкаська міська філія,м.Черкаси,Абрикосова,4
5,I,Черкаська міська філія,м.Черкаси,В. Липинського (Буркацької Г.),12-79
5,I,Черкаська міська філія,м.Черкаси,Геронімівська,5
5,I,Черкаська міська філія,м.Черкаси,Городецького,2-33
5,I,Черкаська міська філія,м.Черкаси,Грибна,1-117
5,I,Черкаська міська філія,м.Черкаси,Грузиненко,1/3
5,I,Черкаська міська філія,м.Черкаси,Золотоніська,4-18
5,I,Черкаська міська філія,м.Черкаси,І.Кулика,5-38
5,I,Черкаська міська філія,м.Черкаси,Івана Котляревського,"5,6"
5,I,Черкаська міська філія,м.Черкаси,М.Лисенка,6-54
5,I,Черкаська міська філія,м.Черкаси,Святителя-хірурга Луки,10
5,I,Черкаська міська філія,м.Черкаси,Мечнікова,"6,25"
5,I,Черкаська міська філія,м.Черкаси,Онопрієнка,20-40
5,I,Черкаська міська філія,м.Черкаси,Пахарів Хутір,4-107
5,I,Черкаська міська філія,м.Черкаси,Петра Прокоповича (Ціолковського),5-37
5,I,Черкаська міська філія,м.Черкаси,Підгосп,1
5,I,Черкаська міська філія,м.Черкаси,С.Єфремова,1-34
5,I,Черкаська міська філія,м.Черкаси,Соснівська,"17,19"
5,I,Черкаська міська філія,м.Черкаси,Яблунева,3-46
5,I,Черкаська міська філія,м.Черкаси,Західний,2-18
5,I,Черкаська міська філія,м.Черкаси,Геронімівська,"1,2,5,8,10,12,14"
5,I,Черкаська міська філія,м.Черкаси,Грузиненко,"1-27,35"
5,I,Черкаська міська філія,м.Черкаси,Дахнівська,"2,4,6,8,12"
5,I,Черкаська міська філія,м.Черкаси,Золотоніська,"1,2,3,5"
5,I,Черкаська міська філія,м.Черкаси,Петра Прокоповича (Ціолковського),12,14
5,I,Черкаська міська філія,м.Черкаси,Соснівська,"2,4,6,7,11"
5,I,Черкаська міська філія,м.Черкаси,Дахнівська Січ,1
5,I,Черкаська міська філія,м.Черкаси,Дахнівська,"1,3,5,9,11,13,15,17,19,21,23,25"
5,I,Черкаська міська філія,м.Черкаси,Митрополита Липківського,"1,3,5,28,30,32,34,36,38"
5,I,Черкаська міська філія,м.Черкаси,Святителя-хірурга Луки,"2/3,4"
5,I,Черкаська міська філія,м.Черкаси,Корольова,"3,5,7,12,14,20,20/1"
5,I,Черкаська міська філія,м.Черкаси,Квіткова,4
5,I,Черкаська міська філія,м.Черкаси,Сумгаїтська,"1/3,3,5,7,8,13,13/1,13/2,15/1"
5,I,Черкаська міська філія,м.Черкаси,Одеська,"8,50"
4,I,Городищенська філія,с.Валява,
4,I,Городищенська філія,м.Городище,площа Миру,
4,I,Городищенська філія,м.Городище,Шевченка,
4,I,Городищенська філія,м.Городище,І.Підкови,
4,I,Городищенська філія,м.Городище,Різдвяна,
4,I,Городищенська філія,м.Городище,Д.Кушніра,
4,I,Городищенська філія,м.Городище,Зелена,
4,I,Городищенська філія,м.Городище,Г. Холодного Яру,
4,I,Городищенська філія,м.Городище,П. Сагайдачного,
4,I,Городищенська філія,м.Городище,Б. Лебединцевих,
4,I,Городищенська філія,м.Городище,В. Мономаха,
4,I,Городищенська філія,м.Городище,Черняховського,
4,I,Городищенська філія,м.Городище,Котляревського,
4,I,Городищенська філія,м.Городище,Макаренка,
4,I,Городищенська філія,м.Городище,Довженка,
4,I,Городищенська філія,м.Городище,Я. Мудрого,
4,I,Городищенська філія,м.Городище,О. Гончара,
4,I,Городищенська філія,м.Городище,Правика,
4,I,Городищенська філія,м.Городище,Відродження,
4,I,Городищенська філія,м.Городище,1 Грудня,
4,I,Городищенська філія,м.Городище,Володимирська,
4,I,Городищенська філія,м.Городище,Джулаївка,
4,I,Городищенська філія,м.Городище,В. Симоненка,
4,I,Городищенська філія,м.Городище,Руху опору,
4,I,Городищенська філія,м.Городище,Л. Лук'яненка,
4,I,Городищенська філія,м.Городище,Забашти,
4,I,Городищенська філія,м.Городище,Грушевського,
4,I,Городищенська філія,м.Городище,Маніжа,
4,I,Городищенська філія,м.Городище,Вінниченка,
4,I,Городищенська філія,м.Городище,1Травня,
4,I,Городищенська філія,м.Городище,Г.Сковороди,
4,I,Городищенська філія,м.Городище,Глінки,
4,I,Городищенська філія,м.Городище,Молодіжна,
4,I,Городищенська філія,м.Городище,Садовий,
4,I,Городищенська філія,м.Городище,Д.Кушніра,
4,I,Городищенська філія,с. Набоків,Центральна,
4,I,Городищенська філія,м.Городище,Трипільська,
4,I,Городищенська філія,м.Городище,Гетманська,
4,I,Городищенська філія,м.Городище,Спаська,
4,I,Городищенська філія,м.Городище,Благовісна,
4,I,Городищенська філія,м.Городище,Прорізна,
4,I,Городищенська філія,м.Городище,Г.Коваля,
4,I,Городищенська філія,м.Городище,Покровська,
4,I,Городищенська філія,м.Городище,Т. Голого,
4,I,Городищенська філія,м.Городище,Спаська,
4,I,Городищенська філія,м.Городище,Трудова,
4,I,Городищенська філія,м.Городище,Г. Чорнобиля,
4,I,Городищенська філія,м.Городище,Гетьманський,
4,I,Городищенська філія,м.Городище,Каденюка,
4,I,Городищенська філія,м.Городище,1Травня,
4,I,Городищенська філія,м.Городище,Покровська,
4,I,Драбівська філія,с-ще. Ашанівка,
4,I,Драбівська філія,с. Великий Хутір,
4,I,Драбівська філія,с-ще Драбів,Кривогреблянська,10-211
4,I,Драбівська філія,с-ще Драбів,Черкаська,
4,I,Драбівська філія,с-ще Драбів,Бакаівська,119
4,I,Драбівська філія,с-ще Драбів,Набережна,2/12
4,I,Драбівська філія,с-ще Драбів,Паркова,114
4,I,Драбівська філія,с-ще Драбів,Паркова,23
4,I,Драбівська філія,с-ще Драбів,Набережна,13
4,I,Драбівська філія,с-ще Драбів,Паркова,10-110
4,I,Драбівська філія,с-ще Драбів,Центральна,6-37
4,I,Драбівська філія,с-ще Драбів,Фізкультурний,1-15
4,I,Драбівська філія,с-ще Драбів,І. Мировича,6-8
4,I,Драбівська філія,с-ще Драбів,Баха,
4,I,Драбівська філія,с-ще Драбів,Васильченка,61
4,I,Драбівська філія,с-ще Драбів,Паркова,
4,I,Драбівська філія,с-ще Драбів,Франка,4/1
4,I,Драбівська філія,с-ще Драбів,Центральна,26-97
4,I,Драбівська філія,с-ще Драбів,Шевченка,10-68
4,I,Драбівська філія,с-ще Драбів,Братів Ємченків,
4,I,Драбівська філія,с-ще Драбів,Васильченка,23-98
4,I,Драбівська філія,с-ще Драбів,Василя Стуса,
4,I,Драбівська філія,с-ще Драбів,Дуніновська,
4,I,Драбівська філія,с-ще Драбів,Захисників України,
4,I,Драбівська філія,с-ще Драбів,Княжа,
4,I,Драбівська філія,с-ще Драбів,Котляревського,
4,I,Драбівська філія,с-ще Драбів,Коцюбинського,
4,I,Драбівська філія,с-ще Драбів,Кривогреблянська,7-41
4,I,Драбівська філія,с-ще Драбів,Лугова,
4,I,Драбівська філія,с-ще Драбів,Набережна,
4,I,Драбівська філія,с-ще Драбів,Незалежності,
4,I,Драбівська філія,с-ще Драбів,Паркова,
4,I,Драбівська філія,с-ще Драбів,Слобідська,
4,I,Драбівська філія,с-ще Драбів,Соборна,
4,I,Драбівська філія,с-ще Драбів,Українська,
4,I,Драбівська філія,с-ще Драбів,Черкаська,3-11а
4,I,Драбівська філія,с-ще Драбів,Яблунева,
4,I,Драбівська філія,с-ще Драбів,Ярослава Мудрого,
4,I,Драбівська філія,с. Золотоношка,Івана Лисенка,93
4,I,Драбівська філія,с. Золотоношка,Шевченка,
4,I,Драбівська філія,с. Криштопівка,Київська,
4,I,Драбівська філія,с. Криштопівка,Миру,
4,I,Драбівська філія,с. Криштопівка,Молодіжна,
4,I,Драбівська філія,с. Криштопівка,Набережна,
4,I,Драбівська філія,с. Криштопівка,Садова,
4,I,Драбівська філія,с.Богданівка,
4,I,Драбівська філія,с. Квітневе,
4,I,ВСП Звенигородські ЕМ,с.Моринці,
4,I,ВСП Звенигородські ЕМ,с.Будище,
4,I,ВСП Звенигородські ЕМ,х.Шампань,
4,I,ВСП Звенигородські ЕМ,с.Пединівка,
4,I,ВСП Звенигородські ЕМ,с.Гнилець,
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Григорія Сковороди,1-38
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Дружби,1-62
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Богдана Хмельницького,2-74
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Пилипа Орлика,1-89
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Благовісна,1-76
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Героїв Євромайдану,1-9
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Героїв Небесної Сотні,2-43
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Бульварна,15-33
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Сошенка,1-103
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Михайла Шмигельського,1-17
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Свободи,1-117
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,В'ячеслава Чорновола,3-34
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Марії Примаченко,6-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Павла Скоропадського,42-44
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Нова,1
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гетьмана Сагайдачного,2-67
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Грушевського,1-200
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Романа Шухевича,1-10
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Лівобережна,1-66
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Михайла Старицького,1-60
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Сінна площа,1-29
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Олександра Кошиця,2-12
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Танкістів,1-28
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Олександра Довженка,1-34
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Ярослава Мудрого,40-93
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,2-59
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кримського,64-101
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Братів Чучупаків,1-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,В'ячеслава Липинського,3-81
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Замкова,14-41
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,28 Січня,1-18
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Березки,2-19
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,1-68
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,91-97
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,99-100
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,102-106
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,просп. Шевченка,108-112
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Багачівський,1-5
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Вокзальний,1-10
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Овражний,1-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Сонячний,1-9
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Студентський,1-10
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Вишневий,1-19
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Огієнка,1-18
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Котовського,46-56
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Нечуя-Левицького,2-15
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,А. Радецького,1-9
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Заводський,1-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Олени Теліги,1-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Радоновський,1-20
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Максима Кривоноса,1-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Червоний,1-36
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,В. Погорілого,3-15
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Гудзівський,1-44
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Зарічний,1-25
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Автобусний,3-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Єрковський,1-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Кавказький,10-32
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Київський,1-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Південний,1-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Армії УНР,1-5
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Лесі Українки,17-24
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Лікарняний,1-16
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Новий,1-9
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Робочий,2-6
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Каленика Мишковича,1-15
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Комарова,1-22
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Космонавтів,1-17
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Богуна,1-14
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Івана Гонти,1-17
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Підгорного,1-8
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Рибальський,1-17
4,I,ВСП Звенигородські ЕМ,м. Звенигородка,Робочий,2-6
4,I,Золотоніські ЕМ,с. Гельмязів,Котляревського,
4,I,Золотоніські ЕМ,с. Гельмязів,2-й Котляревського,
4,I,Золотоніські ЕМ,с. Гельмязів,Троїцький,
4,I,Золотоніські ЕМ,с. Гельмязів,Незалежності,
4,I,Золотоніські ЕМ,с. Гельмязів,Єрмишина,
4,I,Золотоніські ЕМ,с. Гельмязів,Троїцька,
4,I,Золотоніські ЕМ,с. Гельмязів,Сосновий,
4,I,Золотоніські ЕМ,с. Гельмязів,Вишнева,
4,I,Золотоніські ЕМ,с. Гельмязів,Вишневий,
4,I,Золотоніські ЕМ,с. Гельмязів,Мічуріна,
4,I,Золотоніські ЕМ,с. Гельмязів,Мічуріна,
4,I,Золотоніські ЕМ,с. Гельмязів,Театральна,
4,I,Золотоніські ЕМ,с. Гельмязів,Козацька,
4,I,Золотоніські ЕМ,с. Гельмязів,Шевченка,
4,I,Золотоніські ЕМ,с. Гельмязів,Шевченка,
4,I,Золотоніські ЕМ,с. Гельмязів,Жовтнева,
4,I,Золотоніські ЕМ,с. Гельмязів,Супійська,
4,I,Золотоніські ЕМ,с. Гельмязів,Сковороди,
4,I,Золотоніські ЕМ,с. Гельмязів,Медова,
4,I,Золотоніські ЕМ,с. Гельмязів,Наталії Лівицько-Холодної,
4,I,Золотоніські ЕМ,с. Гельмязів,Тиха,
4,I,Золотоніські ЕМ,с. Гельмязів,Старокиївська,
4,I,Золотоніські ЕМ,с. Підставки,Молодіжна,
4,I,Золотоніські ЕМ,с. Підставки,Озерна,
4,I,Золотоніські ЕМ,с. Підставки,Козацька,
4,I,Золотоніські ЕМ,с. Підставки,Шевченка,
4,I,Золотоніські ЕМ,с. Підставки,Миру,
4,I,Золотоніські ЕМ,с. Підставки,Гоголя,
4,I,Золотоніські ЕМ,с. Підставки,Шевченка,
4,I,Золотоніські ЕМ,с. Підставки,Берегова,
4,I,Золотоніські ЕМ,с. Плешкані,Левада,
4,I,Золотоніські ЕМ,с. Плешкані,Киви,
4,I,Золотоніські ЕМ,с. Плешкані,Дмитра Лисуна,
4,I,Золотоніські ЕМ,с. Плешкані,Шевченка,
4,I,Золотоніські ЕМ,с. Плешкані,Молодіжна,
4,I,Золотоніські ЕМ,с. Плешкані,В'ячеслава Гаги,
4,I,Золотоніські ЕМ,с. Плешкані,Григоряна,
4,I,Золотоніські ЕМ,с. Плешкані,Шкільна,
4,I,Золотоніські ЕМ,с. Плешкані,Центральна,
4,I,Золотоніські ЕМ,с. Плешкані,Хутірець,
4,I,Золотоніські ЕМ,с. Плешкані,Травневий,
4,I,Золотоніські ЕМ,с. Бубнова слобідка,Велика,
4,I,Золотоніські ЕМ,с. Бубнова слобідка,Фесуна А.І.,
4,I,Золотоніські ЕМ,с. Нова Гребля,І Миру,
4,I,Золотоніські ЕМ,с. Нова Гребля,Садова,
4,I,Золотоніські ЕМ,с. Нова Гребля,Миру,
4,I,Золотоніські ЕМ,с. Нова Гребля,Театральна,
4,I,Золотоніські ЕМ,с. Нова Гребля,Шевченка,
4,I,Золотоніські ЕМ,с. Нова Гребля,ІІ Миру,
4,I,Золотоніські ЕМ,с. Нова Гребля,2-й Леніна,
4,I,Золотоніські ЕМ,с. Нова Гребля,1-й Леніна,
4,I,Золотоніські ЕМ,с. Нова Гребля,Польова,
4,I,Золотоніські ЕМ,с. Нова Гребля,Вишнева,
4,I,Золотоніські ЕМ,с. Шабельники,Лісовий,
4,I,Золотоніські ЕМ,с. Шабельники,Незалежності,
4,I,Золотоніські ЕМ,с. Шабельники,Богдана Хмельницького,
4,I,Золотоніські ЕМ,с. Шабельники,Першотравнева,
4,I,Золотоніські ЕМ,с. Шабельники,Новоселівський,
4,I,Золотоніські ЕМ,с. Шабельники,Котляревського,
4,I,Золотоніські ЕМ,с. Шабельники,Жовтнева,
4,I,Золотоніські ЕМ,с. Шабельники,Пугачова,
4,I,Золотоніські ЕМ,с. Богуславець,Максимовича,
4,I,Золотоніські ЕМ,с. Богуславець,Шевченка,
4,I,Золотоніські ЕМ,с. Богуславець,Спортивна,
4,I,Золотоніські ЕМ,с. Богуславець,Миру,
4,I,Золотоніські ЕМ,с. Богуславець,Визволителів,
4,I,Золотоніські ЕМ,с. Богуславець,Молодіжна,
4,I,Золотоніські ЕМ,с. Богуславець,Шкільна,
4,I,Золотоніські ЕМ,с. Богуславець,Червнева,
4,I,Золотоніські ЕМ,с. Богуславець,Благовісна,
4,I,Золотоніські ЕМ,с. Богуславець,Дробного,
4,I,Золотоніські ЕМ,с. Богуславець,Благовісний,
4,I,Золотоніські ЕМ,с. Богуславець,Набережна,
4,I,Золотоніські ЕМ,с. Богуславець,Низова,
4,I,Золотоніські ЕМ,с. Вознесенськ,
4,I,Золотоніські ЕМ,с. Пальмира,
4,I,Золотоніські ЕМ,Х. Петрівка,
4,I,Золотоніські ЕМ,с. Привітне,
4,I,Золотоніські ЕМ,с. Синьооківка,Шевченка,
4,I,Золотоніські ЕМ,с. Синьооківка,Берегова,
4,I,Золотоніські ЕМ,с. Синьооківка,Піонерська,
4,I,Золотоніські ЕМ,с. Синьооківка,Зелена,
4,I,Золотоніські ЕМ,с. Синьооківка,Весняна,
4,I,Золотоніські ЕМ,с. Синьооківка,Космонавтів,
4,I,Золотоніські ЕМ,с. Синьооківка,Шкільна,
4,I,Золотоніські ЕМ,с. Синьооківка,Молодіжна,
4,I,Золотоніські ЕМ,с. Синьооківка,Польова,
4,I,Золотоніські ЕМ,с. Синьооківка,Миру,
4,I,Золотоніські ЕМ,с. Синьооківка,60-річчя ВЛКСМ,
4,I,Золотоніські ЕМ,с. Синьооківка,Богдана Хмельницького,
4,I,Золотоніські ЕМ,с. Синьооківка,Набережна,
4,I,Золотоніські ЕМ,с. Синьооківка,Зарічна,
4,I,Золотоніські ЕМ,с. Синьооківка,Братська,
4,I,Золотоніські ЕМ,с. Синьооківка,Лісова,
4,I,Золотоніські ЕМ,с. Хрущівка,Гагаріна,
4,I,Золотоніські ЕМ,с. Зорівка,
4,I,Золотоніські ЕМ,с. Лукашівка,
4,I,Золотоніські ЕМ,с. Хрущівка,
4,I,Золотоніські ЕМ,с. Чернещина,
4,I,Золотоніські ЕМ,с. Богуславець,Польова,
4,I,Золотоніські ЕМ,с. Богуславець,Миру,
4,I,Золотоніські ЕМ,с. Богуславець,Максимовича,
4,I,Золотоніські ЕМ,с. Богуславець,Лісова,
4,I,Золотоніські ЕМ,с. Богуславець,Богдана Хмельницького,
4,I,Золотоніські ЕМ,с. Богуславець,Симоненка,
4,I,Золотоніські ЕМ,с. Гришківка,
4,I,Золотоніські ЕМ,с. Крупське,Андрія Вовка,
4,I,Золотоніські ЕМ,с. Крупське,Садова,
4,I,Золотоніські ЕМ,с. Крупське,Максимовича,
4,I,Золотоніські ЕМ,с. Крупське,Ужвій,
4,I,Золотоніські ЕМ,с. Крупське,Сковороди,
4,I,Золотоніські ЕМ,с. Крупське,Благовісна,
4,I,Золотоніські ЕМ,с. Крупське,Дружби,
4,I,Золотоніські ЕМ,с. Крупське,Миру,
4,I,Золотоніські ЕМ,с. Крупське,Тараса Шевченка,
4,I,Золотоніські ЕМ,с. Крупське,Лугова,
4,I,Кам'янська філія,с. Ребедайлівка,
4,I,Кам'янська філія,м.Кам’янка,Зв'язківців,
4,I,Кам'янська філія,м.Кам’янка,Романа Шухевича,
4,I,Кам'янська філія,м.Кам’янка,Сонячна,
4,I,Кам'янська філія,м.Кам’янка,Г.Майдану,
4,I,Кам'янська філія,м.Кам’янка,Котляревського,
4,I,Кам'янська філія,м.Кам’янка,Сагайдачного,
4,I,Кам'янська філія,м.Кам’янка,Козацька,
4,I,Кам'янська філія,м.Кам’янка,І.Франка,
4,I,Кам'янська філія,м.Кам’янка,Незалежності,
4,I,Кам'янська філія,м.Кам’янка,Сотника Компанійця,
4,I,Кам'янська філія,м.Кам’янка,1 Грудня,
4,I,Кам'янська філія,м.Кам’янка,Степова,
4,I,Кам'янська філія,м.Кам’янка,Молодіжна,
4,I,Кам'янська філія,м.Кам’янка,Л.Борисової,
4,I,Кам'янська філія,м.Кам’янка,Валерія Волкова,
4,I,Кам'янська філія,м.Кам’янка,Семеренка,
4,I,Кам'янська філія,м.Кам’янка,Сергія Носаня,
4,I,Кам'янська філія,м.Кам’янка,Зелена,
4,I,Кам'янська філія,м.Кам’янка,Станційна,
4,I,Кам'янська філія,м.Кам’янка,Ярослава Мудрого,
4,I,Кам'янська філія,м.Кам’янка,Руднянська,
4,I,Кам'янська філія,м.Кам’янка,Привокзальна,
4,I,Кам'янська філія,м.Кам’янка,Кам’янська,
4,I,Кам'янська філія,м.Кам’янка,Петра Калнишевського,
4,I,Кам'янська філія,м.Кам’янка,Вербівська,
4,I,Кам'янська філія,м.Кам’янка,Повстанська,
4,I,Кам'янська філія,м.Кам’янка,Кам’янська,
4,I,Кам'янська філія,м.Кам’янка,Дмитра Коломійця,
4,I,Кам'янська філія,м.Кам’янка,Польова,
4,I,Кам'янська філія,м.Кам’янка,Задніпровського,
4,I,Кам'янська філія,м.Кам’янка,Генерала Безручка,
4,I,Кам'янська філія,м.Кам’янка,Набержна,
4,I,Кам'янська філія,м.Кам’янка,Перемоги,
4,I,Кам'янська філія,м.Кам’янка,Богдана Хмельницького,
4,I,Кам'янська філія,м.Кам’янка,Заводська,
4,I,Кам'янська філія,м.Кам’янка,Почаївська,
4,I,Кам'янська філія,м.Кам’янка,Вербівська,
4,I,Кам'янська філія,м.Кам’янка,Леоніда Каденюка,
4,I,Кам'янська філія,м.Кам’янка,Українська,
4,I,Кам'янська філія,м.Кам’янка,Миру,
4,I,Кам'янська філія,м.Кам’янка,Тясминська,
4,I,Кам'янська філія,м.Кам’янка,Різдвяна,
4,I,Кам'янська філія,м.Кам’янка,Нечуя- Левицького,
4,I,Кам'янська філія,м.Кам’янка,Покровська,
4,I,Кам'янська філія,м.Кам’янка,Холодноярської Республіки,
4,I,Кам'янська філія,м.Кам’янка,Травнева,
4,I,Кам'янська філія,м.Кам’янка,Весела,
4,I,Кам'янська філія,м.Кам’янка,Зоряна,
4,I,Кам'янська філія,м.Кам’янка,Волонтерська,
4,I,Кам'янська філія,м.Кам’янка,Будівельний,
4,I,Кам'янська філія,м.Кам’янка,Космонавтів,
4,I,Кам'янська філія,м.Кам’янка,Січових Стрільців,
4,I,Кам'янська філія,м.Кам’янка,Щаслива,
4,I,Кам'янська філія,с.Юрчиха,Тарана,
4,I,Кам'янська філія,с.Юрчиха,Тясминська,
4,I,Кам'янська філія,с.Юрчиха,Джерельна,
4,I,Кам'янська філія,с.Юрчиха,Пастерівська,
4,I,Кам'янська філія,с.Юрчиха,Кам'янська,
4,I,Кам'янська філія,с.Кошмак,
4,I,Кам'янська філія,с.Глушки,
4,I,Кам'янська філія,с.Миропілля,
4,I,Кам'янська філія,с.Завадівка,
4,I,Смілянські ЕМ,м. Сміла,блв. гр. О.Бобринського,3-9
4,I,Смілянські ЕМ,м. Сміла,В'ячеслава Чорновола,"1Ж, 1-7"
4,I,Смілянські ЕМ,м. Сміла,Житомирська,2а-16
4,I,Смілянські ЕМ,м. Сміла,Михайла Дорошенка,"4,7"
4,I,Смілянські ЕМ,м. Сміла,Перемоги,26
4,I,Смілянські ЕМ,м. Сміла,Святопокровська,"2/1,2б"
4,I,Смілянські ЕМ,м. Сміла,Соборна,91
4,I,Смілянські ЕМ,м. Сміла,Бобринського,2-4
4,I,Смілянські ЕМ,м. Сміла,Житомирський,"1,5"
4,I,Смілянські ЕМ,м. Сміла,Замкова,1-22
4,I,Смілянські ЕМ,м. Сміла,Кожевна,2-71
4,I,Смілянські ЕМ,м. Сміла,Кожевний,1-21/2
4,I,Смілянські ЕМ,м. Сміла,Зарічна,32/2-32/1
4,I,Смілянські ЕМ,м. Сміла,Дніпровська,16-61
4,I,Смілянські ЕМ,м. Сміла,Перемоги,"9,33а,39а"
4,I,Смілянські ЕМ,м. Сміла,Черкаська,26/а-33
4,I,Смілянські ЕМ,м. Сміла,Аптекарський,1/а-11
4,I,Смілянські ЕМ,м. Сміла,Красний,2-7
4,I,Смілянські ЕМ,м. Сміла,блв. гр. О.Бобринського,"2,3,4/13,4а,4"
4,I,Смілянські ЕМ,м. Сміла,40 років Перемоги,20
4,I,Смілянські ЕМ,м. Сміла,Незалежності,"18,18-20,20а"
4,I,Смілянські ЕМ,м. Сміла,Соборна,89-100а
4,I,Смілянські ЕМ,м. Сміла,Соборна,3-14
4,I,Смілянські ЕМ,м. Сміла,Сенатора,3-24
4,I,Смілянські ЕМ,м. Сміла,Соборна,2
4,I,Смілянські ЕМ,м. Сміла,Сел.Ірдинівка,2-16
4,I,Смілянські ЕМ,м. Сміла,Незалежності,"41,43,43а"
4,I,Смілянські ЕМ,м. Сміла,Соборна,"108/34,108а,108,108/50,110"
4,I,Смілянські ЕМ,м. Сміла,Севастопольська,58А
4,I,Смілянські ЕМ,м. Сміла,Київська,2-59
4,I,Смілянські ЕМ,м. Сміла,Незалежності,"55а,55б,57,57/г"
4,I,Смілянські ЕМ,м. Сміла,Одеська,"63А,69а,73,74"
4,I,Смілянські ЕМ,м. Сміла,Олександра Амфітеатрова,"1,3,5,7,9,13"
4,I,Смілянські ЕМ,м. Сміла,Київський,1-20
4,I,Смілянські ЕМ,м. Сміла,Київська,46-67
4,I,Смілянські ЕМ,м. Сміла,Незалежності,67H
4,I,Смілянські ЕМ,м. Сміла,Надії,8-23
4,I,Смілянські ЕМ,м. Сміла,Одеська,88-105
4,I,Смілянські ЕМ,м. Сміла,Платона Майбороди,2-31
4,I,Смілянські ЕМ,м. Сміла,Соборна,125-200
4,I,Смілянські ЕМ,м. Сміла,Технічна,3-17
4,I,Смілянські ЕМ,м. Сміла,родини Бобринських,68-115
4,I,Смілянські ЕМ,м. Сміла,Платона Майбороди,1-50
4,I,Смілянські ЕМ,м. Сміла,Рафінадний,1-18
4,I,Смілянські ЕМ,м. Сміла,Технічний,1-17
4,I,Смілянські ЕМ,м. Сміла,Соборна,107А-123
4,I,Смілянські ЕМ,м. Сміла,Ентузіастів,1-50
4,I,Смілянські ЕМ,м. Сміла,Орлова,2-8
4,I,Смілянські ЕМ,м. Сміла,Черняховського,1-34
4,I,Смілянські ЕМ,м. Сміла,Ентузіастів,1-19
4,I,Смілянські ЕМ,м. Сміла,Волошкова,3-48
4,I,Смілянські ЕМ,м. Сміла,В. Чорновола,74-141
4,I,Смілянські ЕМ,м. Сміла,Героїв Небесної Сотні,39-80
4,I,Смілянські ЕМ,м. Сміла,Святопокровська,64-137
4,I,Смілянські ЕМ,м. Сміла,Успенська,1-30
4,I,Смілянські ЕМ,м. Сміла,родини Бобринських,1-41
4,I,Смілянські ЕМ,м. Сміла,В. Чорновола,1-11
4,I,Смілянські ЕМ,м. Сміла,Героїв Небесної Сотні,1-6
4,I,Смілянські ЕМ,м. Сміла,Успенський,1-9
4,I,Смілянські ЕМ,м. Сміла,Одеська,76-86
4,I,Смілянські ЕМ,м. Сміла,Соборна,109-164
4,I,Смілянські ЕМ,м. Сміла,Центральний,1-10
4,I,Смілянські ЕМ,м. Сміла,родини Бобринських,56-01
4,I,Смілянські ЕМ,м. Сміла,Центральний,3-10
4,I,Смілянські ЕМ,м. Сміла,Вишнева,1-28
4,I,Смілянські ЕМ,м. Сміла,Волошкова,16-77
4,I,Смілянські ЕМ,м. Сміла,Графська,1-36
4,I,Смілянські ЕМ,м. Сміла,Михайла Максимовича,1-24
4,I,Смілянські ЕМ,м. Сміла,Молодогвардійська,1/а-56/а
4,I,Смілянські ЕМ,м. Сміла,Орлова,11-20
4,I,Смілянські ЕМ,м. Сміла,родини Бобринських,34-73
4,I,Смілянські ЕМ,м. Сміла,Графський,1-7
4,I,Смілянські ЕМ,м. Сміла,Волошкова,62-119/а
4,I,Смілянські ЕМ,м. Сміла,Зоряна,1-49
4,I,Смілянські ЕМ,м. Сміла,Молодогвардійська,58-84
4,I,Смілянські ЕМ,м. Сміла,Орлова,17-28
4,I,Смілянські ЕМ,м. Сміла,Дмитра Дібрівного,3-10
4,I,Смілянські ЕМ,м. Сміла,Олеся Гончара,1-23
4,I,Смілянські ЕМ,м. Сміла,Піддубного,3-6
4,I,Смілянські ЕМ,м. Сміла,Величка,2-61
4,I,Смілянські ЕМ,м. Сміла,Світличної,1-31
4,I,Смілянські ЕМ,м. Сміла,Незалежності,44-62
4,I,Смілянські ЕМ,м. Сміла,Одеська,49-67
4,I,Смілянські ЕМ,м. Сміла,Короткий,1-15
4,I,Смілянські ЕМ,м. Сміла,Посадочний,3-20
4,I,Смілянські ЕМ,м. Сміла,Благовісна,"4,9"
4,I,Смілянські ЕМ,м. Сміла,Солов'їна,1-73
4,I,Смілянські ЕМ,м. Сміла,Петра Сагайдачного,1-88
4,I,Смілянські ЕМ,м. Сміла,Журливої,3-23
4,I,Смілянські ЕМ,м. Сміла,Дмитра Гавриленка,2-32
4,I,Смілянські ЕМ,м. Сміла,Івана Ле,1-22
4,I,Смілянські ЕМ,м. Сміла,Квіткова,13-32
4,I,Смілянські ЕМ,м. Сміла,Ігоря Сікорського,3-50
4,I,Смілянські ЕМ,м. Сміла,Лисенка,1-26
4,I,Смілянські ЕМ,м. Сміла,Кошового,3-28
4,I,Смілянські ЕМ,м. Сміла,Нагорного,2-28
4,I,Смілянські ЕМ,м. Сміла,Боровця,1-19
4,I,Смілянські ЕМ,м. Сміла,Прорізна,3
4,I,Смілянські ЕМ,м. Сміла,І. Сіленка,1-42
4,I,Смілянські ЕМ,м. Сміла,Смілянська,1-61
4,I,Смілянські ЕМ,м. Сміла,Шевченка,1-52
4,I,Смілянські ЕМ,м. Сміла,Солов'їний,"3,5"
4,I,Смілянські ЕМ,м. Сміла,П. Сагайдачного,1-8
4,I,Смілянські ЕМ,м. Сміла,Смілянський,1-9
4,I,Смілянські ЕМ,м. Сміла,Василя Стуса,1-74
4,I,Смілянські ЕМ,м. Сміла,Виноградна,3-19
4,I,Смілянські ЕМ,м. Сміла,Героїв УПА,"1,3,5"
4,I,Смілянські ЕМ,м. Сміла,Коробейника,2-38
4,I,Смілянські ЕМ,м. Сміла,Соснівська,36-47
4,I,Смілянські ЕМ,м. Сміла,Локомотивний,2-31
4,I,Смілянські ЕМ,м. Сміла,Василя Стуса,1-32
4,I,Смілянські ЕМ,м. Сміла,Волгоградський,1-24
4,I,Смілянська філія,с.Березняки,
4,I,Смілянська філія,с.В.Яблунівка,
4,I,Смілянська філія,с.Райгород,
4,I,Смілянська філія,с.Холоднянське,
4,I,Смілянська філія,с.М.Смілянка,
4,I,Смілянська філія,с.Тернівка,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Шевченка,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Ситника,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Садова,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Гетьманська,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Козацька,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Гоголя,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Європейська,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Героїв України,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Грушевського,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Соборна,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Українська,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Молодіжна,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Л.Українки,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Смирнова,
4,I,ВСП Черкаські районні ЕМ,с.Степанки,Польова,
4,I,ВСП Черкаські районні ЕМ,с.Бузуків,Шевченка,
4,I,ВСП Черкаські районні ЕМ,с.Бузуків,Володимирська,
4,I,ВСП Черкаські районні ЕМ,с.Бузуків,Богуна,
4,I,ВСП Черкаські районні ЕМ,с.Бузуків,Ярослава Мудрого,
4,I,ВСП Черкаські районні ЕМ,с.Бузуків,М.Негоди,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Садова,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Шевченка,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Вишнева,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Б.Хмельницького,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Шевченка,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,1-Пригородна,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Шкільна,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Виноградна,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,2-Пригородна,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Першотравнева,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Шкільний,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Різдвяна,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Першотравневий,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Вишнева,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,Садова,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,В.Крижановського,
4,I,ВСП Черкаські районні ЕМ,с.Хутори,А.Воробкала,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,М.Залізняка,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Київська,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Різдвяна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Степовий,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Дорошенко,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Святотроїцька,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,50 років Перемоги,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Сагайдачного,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Гонти,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Симоненка,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Козацька,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Чигиринський шлях,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Стуса,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Мічуріна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Супруна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Кузнеця,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Садова,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Польова,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Дачний,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Богуна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Небесної Сотні,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Перемоги,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Мирний,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Франка,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Данила Нарбута,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Катерини Білокур,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Шевченка,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Шкільний,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Соборна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Довженка,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Котовського,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Парковий,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Пушкіна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Князя Володимира,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Іллі Іделя,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Скіфська,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Гайдамацька,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Гайдамацький,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Пилипа Орлика,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Симиренківська,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Гагаріна,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Петра Калнишевського,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Вишневий,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Івана Мазепи,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Черкаська,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Б.Хмельницького,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Олени Теліги,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Волі,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Першотравнева,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Добровольців,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Нова,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Б.Вишневецького,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Сагайдачного,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Толстого,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Мальовнича,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,О.Бережного,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Польова,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,Шевченко,
4,I,ВСП Черкаські районні ЕМ,с.Слобода,О.Береста,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Садова,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Молодіжний,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Молодіжна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Дружби,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Польова,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Грушевського,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Весняна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Смілянська,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Вернигори,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Кулакова,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Лісна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Шкільна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Шкільний,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Благовісна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Л.Українки,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,урочище "Вілла де Люкс 4",
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,урочище"Геронимівське",
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Геронимівська,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,урочище Садове 3,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Єдності,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Центральна,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Гоголя,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Хоменка,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Б.Хмельницького,
4,I,ВСП Черкаські районні ЕМ,с.Геронимівка,Пальохи,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Дружби,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Грушевського,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Сагайдачного,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Дорошенко,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Вишні,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Ю.Чигирина,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Покровська,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Гоголя,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Прапорщика Гречаного,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Козацька,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Зелена,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Франка,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Симоненка,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Павла Чубинського,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Польова,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Героїв Прикордонників,
4,I,ВСП Черкаські районні ЕМ,с.Руська Поляна,Визволення,
4,I,ВСП Черкаські районні ЕМ,с.Свидівок,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Гайдамацька,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Шевченко,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Лісова,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Л.Українка,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Мошногірська,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Героїв Холодного Яру,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Торф'яників,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,М.Залізняка,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Шкільна,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,Соборна,
4,I,ВСП Черкаські районні ЕМ,с.Ірдинь,М.Дорошенка,`,g6=T=>T==="I"?"1":T==="II"?"2":T==="III"?"3":T,S6=()=>{const[T,X]=GI.useState(null),[R,o]=GI.useState(Qt.IDLE),[N,H]=GI.useState("search"),[j,tI]=GI.useState({city:"",street:"",houseNumber:""}),[O,b]=GI.useState([]),[Y,D]=GI.useState([]),[K,bI]=GI.useState([]),[xI,DI]=GI.useState(!1);GI.useEffect(()=>{(async()=>{o(Qt.LOADING);try{const P=await o6();if(X(P),(await oc(P,"city")).length===0){const rI=y6(r6);await m6(P,rI)}const KI=await oc(P,"city");b(KI),o(Qt.READY)}catch(P){console.error(P),o(Qt.ERROR)}})()},[]),GI.useEffect(()=>{T&&j.city?oc(T,"street",{city:j.city}).then(D):D([])},[T,j.city]);const zl=async hI=>{if(hI.preventDefault(),!(!T||!j.city||!j.street)){DI(!0);try{const KI=(await v6(T,j.city,j.street)).filter(rI=>h6(j.houseNumber,rI.house_numbers)).reduce((rI,L)=>rI.some(QI=>QI.queue===L.queue&&QI.subqueue===L.subqueue&&QI.city===L.city&&QI.street===L.street)?rI:[...rI,L],[]);bI(KI),H("results"),window.scrollTo({top:0,behavior:"smooth"})}catch(P){console.error(P)}finally{DI(!1)}}},BI=()=>H("search");return _.jsx("div",{className:"min-h-screen px-4 py-12 sm:py-20",children:_.jsxs("div",{className:"app-container",children:[_.jsxs("header",{className:"mb-14 text-center",children:[_.jsx("div",{className:"inline-flex p-4 bg-white rounded-[24px] shadow-lg shadow-indigo-100 mb-6",children:_.jsx("svg",{className:"w-10 h-10 text-indigo-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:_.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2.5",d:"M13 10V3L4 14h7v7l9-11h-7z"})})}),_.jsx("h1",{className:"text-3xl font-black text-slate-900 tracking-tight leading-none mb-2",children:"ГПВ Черкащини"}),_.jsx("p",{className:"text-[11px] font-bold text-slate-400 uppercase tracking-[0.25em]",children:"Графік відключень 2025-2026"})]}),_.jsxs("main",{children:[R===Qt.LOADING&&_.jsxs("div",{className:"glass-card p-12 text-center",children:[_.jsx("div",{className:"inline-block animate-spin h-10 w-10 border-4 border-indigo-500 border-t-pink-500 rounded-full mb-4"}),_.jsx("p",{className:"text-sm font-bold text-slate-500",children:"Завантажуємо графіки..."})]}),R===Qt.READY&&N==="search"&&_.jsx("div",{className:"glass-card p-8 sm:p-10 animate-in fade-in zoom-in-95 duration-500",children:_.jsxs("form",{onSubmit:zl,className:"space-y-8",children:[_.jsx(_2,{label:"Населений пункт",required:!0,options:O,value:j.city,onChange:hI=>tI(P=>({...P,city:hI,street:""})),placeholder:"Оберіть місто чи село"}),_.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-6",children:[_.jsx("div",{className:"sm:col-span-2",children:_.jsx(_2,{label:"Вулиця",required:!0,options:Y,value:j.street,onChange:hI=>tI(P=>({...P,street:hI})),placeholder:"Введіть назву",disabled:!j.city})}),_.jsxs("div",{children:[_.jsx("label",{className:"block text-[11px] font-black text-indigo-900/30 mb-2 uppercase tracking-widest ml-1",children:"Будинок"}),_.jsx("input",{type:"text",value:j.houseNumber,onChange:hI=>tI(P=>({...P,houseNumber:hI.target.value})),placeholder:"№",className:"input-modern"})]})]}),_.jsx("div",{className:"pt-2",children:_.jsx("button",{type:"submit",disabled:!j.city||!j.street||xI,className:"w-full btn-gradient text-sm uppercase tracking-widest",children:xI?"Обробка...":"Дізнатися чергу"})})]})}),N==="results"&&_.jsxs("div",{className:"space-y-8 animate-in slide-in-from-bottom-8 duration-500",children:[_.jsxs("button",{onClick:BI,className:"flex items-center gap-3 text-sm font-bold text-indigo-600 hover:text-pink-600 transition-all ml-2",children:[_.jsx("div",{className:"w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md",children:_.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:_.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"3",d:"M15 19l-7-7 7-7"})})}),"Новий пошук"]}),K.length>0?_.jsxs("div",{className:"space-y-6",children:[K.map((hI,P)=>_.jsx("div",{className:"glass-card overflow-hidden",children:_.jsxs("div",{className:"p-8",children:[_.jsxs("div",{className:"flex flex-col items-center text-center mb-10",children:[_.jsx("div",{className:"px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6",children:"Ваша адреса знайдена"}),_.jsx("h3",{className:"text-2xl font-black text-slate-900 leading-tight",children:hI.city}),_.jsxs("p",{className:"text-slate-500 font-semibold text-lg mt-2",children:["вул. ",hI.street,j.houseNumber?`, б. ${j.houseNumber}`:""]})]}),_.jsxs("div",{className:"flex gap-4",children:[_.jsxs("div",{className:"flex-1 bg-gradient-to-br from-indigo-50 to-indigo-100/50 rounded-[28px] p-8 text-center border border-indigo-100/50",children:[_.jsx("span",{className:"text-[10px] font-black text-indigo-400 uppercase tracking-widest block mb-2",children:"Черга"}),_.jsx("div",{className:"result-number text-indigo-600",children:hI.queue})]}),_.jsxs("div",{className:"flex-1 bg-gradient-to-br from-pink-50 to-pink-100/50 rounded-[28px] p-8 text-center border border-pink-100/50",children:[_.jsx("span",{className:"text-[10px] font-black text-pink-400 uppercase tracking-widest block mb-2",children:"Підчерга"}),_.jsx("div",{className:"result-number text-pink-500",children:g6(hI.subqueue)})]})]}),_.jsx("div",{className:"mt-10 pt-6 border-t border-slate-100 text-center",children:_.jsx("p",{className:"text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]",children:hI.branch})})]})},P)),_.jsxs("div",{className:"bg-white/40 border border-white rounded-[24px] p-6 flex gap-4 items-start",children:[_.jsx("div",{className:"w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-lg shadow-indigo-200",children:_.jsx("svg",{className:"w-6 h-6",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:_.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2.5",d:"M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"})})}),_.jsx("p",{className:"text-xs text-slate-600 leading-relaxed font-bold italic",children:"Увага: час відключення може зміщуватись на 15-30 хв залежно від оперативної ситуації в мережі."})]})]}):_.jsxs("div",{className:"glass-card p-12 text-center",children:[_.jsx("div",{className:"w-24 h-24 bg-rose-50 rounded-[32px] flex items-center justify-center mx-auto mb-8 text-rose-400",children:_.jsx("svg",{className:"w-12 h-12",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:_.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2.5",d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"})})}),_.jsx("h3",{className:"text-2xl font-black text-slate-900 mb-3 tracking-tight",children:"Немає в графіку"}),_.jsx("p",{className:"text-sm font-bold text-slate-400 mb-10 px-6",children:"Ми не змогли знайти вашу адресу в поточній базі відключень. Перевірте правильність вводу."}),_.jsx("button",{onClick:BI,className:"h-14 px-10 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 uppercase text-xs tracking-widest",children:"Спробувати знову"})]})]})]}),_.jsx("footer",{className:"mt-24 text-center",children:_.jsx("p",{className:"text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] pb-10",children:"© 2025 • ПАТ Черкасиобленерго"})})]})})},M2=document.getElementById("root");if(!M2)throw new Error("Could not find root element to mount to");const b6=i6.createRoot(M2);b6.render(_.jsx(l6.StrictMode,{children:_.jsx(S6,{})}));
