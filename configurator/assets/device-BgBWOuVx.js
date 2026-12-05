import{a as e,n as t,r as n,t as r}from"./types-EhT36u8B.js";import{t as i}from"./device-BArMFr82.js";import{m as a}from"./axis-_rywoZdh.js";import{a as o,r as s}from"./chart-overlay-DixUQN9Y.js";function c(){return{x:new Float64Array,y:new Float64Array,count:0,version:0,metadata:l,epoch:0}}var l={count:0,isSortedX:!0,uniformXStep:void 0,xRange:a.empty,yRange:a.empty};function u(e,t){if(e.length!==t.length)throw RangeError(`X and Y must have the same length, not ${String(e.length)} and ${String(t.length)}.`)}var ee=1e-9,d=class{lastX=0;hasPoints=!1;isUnsorted=!1;isNotUniform=!1;step=0;minX=1/0;maxX=-1/0;minY=1/0;maxY=-1/0;add(e,t,n=0,r=e.length){for(let i=n;i<r;i++){this.addX(e[i]);let n=t[i];Number.isFinite(n)&&(this.minY=Math.min(this.minY,n),this.maxY=Math.max(this.maxY,n))}}static stateLength=9;saveTo(e){e[0]=this.lastX,e[1]=+!!this.hasPoints,e[2]=+!!this.isUnsorted,e[3]=+!!this.isNotUniform,e[4]=this.step,e[5]=this.minX,e[6]=this.maxX,e[7]=this.minY,e[8]=this.maxY}loadFrom(e){this.lastX=e[0]??0,this.hasPoints=e[1]===1,this.isUnsorted=e[2]===1,this.isNotUniform=e[3]===1,this.step=e[4]??0,this.minX=e[5]??1/0,this.maxX=e[6]??-1/0,this.minY=e[7]??1/0,this.maxY=e[8]??-1/0}toMetadata(e){return{count:e,isSortedX:!this.isUnsorted,uniformXStep:e>=2&&!this.isNotUniform?this.step:void 0,xRange:f(this.minX,this.maxX),yRange:f(this.minY,this.maxY)}}addX(e){Number.isFinite(e)&&(this.minX=Math.min(this.minX,e),this.maxX=Math.max(this.maxX,e)),this.hasPoints?e>=this.lastX?this.isNotUniform||this.updateStep(e-this.lastX):(this.isUnsorted=!0,this.isNotUniform=!0):(this.hasPoints=!0,this.isUnsorted=Number.isNaN(e),this.isNotUniform=this.isUnsorted),this.lastX=e}updateStep(e){this.step===0?(this.step=e,this.isNotUniform=!(e>0&&Number.isFinite(e))):Math.abs(e-this.step)>this.step*ee&&(this.isNotUniform=!0)}};function f(e,t){return e<=t?new a(e,t):a.empty}function p(){return typeof SharedArrayBuffer==`function`&&globalThis.crossOriginIsolated===!0}function m(e,t){return t?new Float64Array(new SharedArrayBuffer(e*8)):new Float64Array(e)}var h=class{path=`shared`;x;y;control;state;scanner=new d;written;constructor(e){this.x=new Float64Array(e.x),this.y=new Float64Array(e.y),this.control=new Int32Array(e.control),this.state=new Float64Array(e.metadata),this.scanner.loadFrom(this.state),this.written=Atomics.load(this.control,1)}get count(){return this.written}get capacity(){return this.x.length}append(e,t){let n=this.written;typeof e==`number`||typeof t==`number`?(this.ensureRoom(1),this.x[n]=e,this.y[n]=t,this.publish(n,n+1)):(u(e,t),this.ensureRoom(e.length),this.x.set(e,n),this.y.set(t,n),this.publish(n,n+e.length))}flush(){}ensureRoom(e){if(this.written+e>this.x.length)throw RangeError(`The shared data source holds ${String(this.x.length)} points; ${String(this.written+e)} do not fit.`)}publish(e,t){this.scanner.add(this.x,this.y,e,t),Atomics.add(this.control,0,1),this.scanner.saveTo(this.state),Atomics.store(this.control,1,t),Atomics.add(this.control,0,1),this.written=t}},g=class{endpoint;stream;blockSize;path=`transferred`;x;y;filled=0;scheduled=!1;constructor(e,t=`data`,n=65536){this.endpoint=e,this.stream=t,this.blockSize=n,this.x=new Float64Array(n),this.y=new Float64Array(n)}append(e,t){if(typeof e==`number`||typeof t==`number`)this.put(e,t);else{u(e,t);let n=0;for(;n<e.length;){let r=this.blockSize-this.filled,i=Math.min(r,e.length-n);for(let r=0;r<i;r++)this.x[this.filled+r]=e[n+r],this.y[this.filled+r]=t[n+r];this.filled+=i,n+=i,this.filled===this.blockSize&&this.flush()}}this.schedule()}flush(){if(this.scheduled=!1,this.filled===0)return;let e=this.filled===this.blockSize?this.x:this.x.slice(0,this.filled),t=this.filled===this.blockSize?this.y:this.y.slice(0,this.filled),n={kind:`tachyon-data-block`,stream:this.stream,x:e,y:t};this.endpoint.postMessage(n,[e.buffer,t.buffer]),e===this.x&&(this.x=new Float64Array(this.blockSize),this.y=new Float64Array(this.blockSize)),this.filled=0}put(e,t){this.x[this.filled]=e,this.y[this.filled]=t,this.filled++,this.filled===this.blockSize&&this.flush()}schedule(){!this.scheduled&&this.filled>0&&(this.scheduled=!0,Promise.resolve().then(()=>{this.flush()}))}};function te(e,t,n={}){let r=n.stream??`data`;if(n.share!==!1&&n.capacity!==void 0&&`shareWithWorker`in e&&p()){let i={kind:`tachyon-data-link`,stream:r,handle:e.shareWithWorker(n.capacity??0)};return t.postMessage(i,[]),`shared`}t.addEventListener(`message`,t=>{let n=t.data;n.kind===`tachyon-data-block`&&n.stream===r&&n.x&&n.y&&e.append(n.x,n.y)}),t.start?.();let i={kind:`tachyon-data-link`,stream:r,handle:void 0};return t.postMessage(i,[]),`transferred`}function ne(e,t=`data`){return new Promise(n=>{e.addEventListener(`message`,r=>{let i=r.data;i.kind===`tachyon-data-link`&&i.stream===t&&n(i.handle?new h(i.handle):new g(e,t))}),e.start?.()})}var re=16,_=2**31-1,v=class{x;y;count=0;changes=0;epoch=0;scanner=new d;current;writing=!1;shared;link;constructor(e=0,t={}){if(!Number.isInteger(e)||e<0||e>_)throw RangeError(`The capacity must be from 0 to ${String(_)}, not ${String(e)}.`);this.shared=t.shared??p(),this.x=m(e,this.shared),this.y=m(e,this.shared),this.current=this.scanner.toMetadata(0)}get isShared(){return this.shared||this.link!==void 0}get isWrittenByWorker(){return this.link!==void 0}get version(){return this.follow(),this.changes}get metadata(){return this.follow(),this.current}snapshot(){return this.follow(),{x:this.x,y:this.y,count:this.count,version:this.changes,metadata:this.current,epoch:this.epoch}}snapshotInto(e){return this.follow(),e.x=this.x,e.y=this.y,e.count=this.count,e.version=this.changes,e.metadata=this.current,e.epoch=this.epoch,e}latest(){return this.follow(),this.count>0?this.y[this.count-1]:void 0}append(e,t){typeof e==`number`||typeof t==`number`?(this.ensureNotWriting(),this.ensureCapacity(1),this.x[this.count]=e,this.y[this.count]=t,this.publish(this.count,1)):(u(e,t),this.ensureNotWriting(),this.ensureCapacity(e.length),this.x.set(e,this.count),this.y.set(t,this.count),this.publish(this.count,e.length))}beginWrite(e){if(!Number.isInteger(e)||e<0)throw RangeError(`The count must be 0 or more, not ${String(e)}.`);this.ensureNotWriting(),this.ensureCapacity(e),this.writing=!0;let t=this.count,n=this.x.subarray(t,t+e),r=this.y.subarray(t,t+e),i=!0,a=()=>{if(!i)throw Error(`The writer is already closed.`);i=!1,this.writing=!1};return{x:n,y:r,commit:(n=e)=>{if(!Number.isInteger(n)||n<0||n>e)throw RangeError(`The count must be from 0 to ${String(e)}, not ${String(n)}.`);a(),this.publish(t,n)},cancel:a}}clear(){this.ensureNotWriting(),this.x=m(0,this.shared),this.y=m(0,this.shared),this.count=0,this.epoch++,this.scanner=new d,this.current=this.scanner.toMetadata(0),this.changes++}publish(e,t){this.scanner.add(this.x,this.y,e,e+t),this.count=e+t,this.current=this.scanner.toMetadata(this.count),this.changes++}ensureCapacity(e){let t=this.count+e;if(t<=this.x.length)return;if(t>_)throw RangeError(`The data source cannot hold that many points.`);let n=Math.min(Math.max(t,this.x.length*2,re),_),r=m(n,this.shared),i=m(n,this.shared);r.set(this.x.subarray(0,this.count)),i.set(this.y.subarray(0,this.count)),this.x=r,this.y=i}shareWithWorker(e){if(this.ensureNotWriting(),typeof SharedArrayBuffer!=`function`)throw TypeError(`This page cannot share memory with workers.`);if(!Number.isInteger(e)||e<this.count||e>_)throw RangeError(`The capacity must hold the ${String(this.count)} points, not ${String(e)}.`);let t=m(e,!0),n=m(e,!0);t.set(this.x.subarray(0,this.count)),n.set(this.y.subarray(0,this.count)),this.x=t,this.y=n;let r=new SharedArrayBuffer(8),i=new SharedArrayBuffer(d.stateLength*8),a={control:new Int32Array(r),state:new Float64Array(i),sequence:0};return Atomics.store(a.control,1,this.count),this.scanner.saveTo(a.state),this.link=a,{kind:`tachyon-shared-data`,x:t.buffer,y:n.buffer,control:r,metadata:i}}follow(){let e=this.link;if(!e)return;let t=Atomics.load(e.control,0);if(t===e.sequence||(t&1)==1)return;let n=Atomics.load(e.control,1);this.scanner.loadFrom(e.state),Atomics.load(e.control,0)===t&&(e.sequence=t,n!==this.count&&(this.count=n,this.current=this.scanner.toMetadata(n),this.changes++))}ensureNotWriting(){if(this.link)throw Error(`A worker writes this data source.`);if(this.writing)throw Error(`A writer of this data source is still open.`)}},y={"high-contrast":{name:`High Contrast`,surface:{background:`#000000`,plotArea:`linear(#000000, #000000)`,border:`#FFFFFF`},grid:{major:`#FFFFFF80`,minor:`#FFFFFF30`,band:`#00000000`},axis:{line:`#FFFFFF`,tick:`#FFFFFF`,label:`#FFFFFF`,title:`#FFFF00`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#FFFF00`,`#00FFFF`,`#FF00FF`,`#00FF00`],crosshair:{line:`#FFFFFF66`,labelBackground:`#4CC9F0`,labelText:`#0E1117`},effects:{glow:{enabled:!1,radius:6,intensity:.6},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},instrument:{name:`Instrument`,surface:{background:`#0B0E12`,plotArea:`linear(#05070A, #05070A)`,border:`#2C3440`},grid:{major:`#FFFFFF1F`,minor:`#FFFFFF0C`,band:`#00000000`},axis:{line:`#5A6472`,tick:`#5A6472`,label:`#C8D0DA`,title:`#E6EBF0`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#F5D63C`,`#46D778`,`#5AAAFF`,`#F06EAA`],crosshair:{line:`#FFFFFF66`,labelBackground:`#4CC9F0`,labelText:`#0E1117`},effects:{glow:{enabled:!1,radius:6,intensity:.6},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},neon:{name:`Neon`,surface:{background:`#07040F`,plotArea:`linear(#120A24, #07040F)`,border:`#3A1E6E`},grid:{major:`#B388FF26`,minor:`#B388FF0D`,band:`#00000000`},axis:{line:`#6A3FD0`,tick:`#6A3FD0`,label:`#C7B5F5`,title:`#F72585`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#4CC9F0`,`#F72585`,`#39FF14`,`#FFE600`],crosshair:{line:`#FFFFFF66`,labelBackground:`#4CC9F0`,labelText:`#0E1117`},effects:{glow:{enabled:!0,radius:9,intensity:.8},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},paper:{name:`Paper`,surface:{background:`#FFFFFF`,plotArea:`linear(#FFFFFF, #FFFFFF)`,border:`#000000`},grid:{major:`#00000026`,minor:`#0000000D`,band:`#00000000`},axis:{line:`#000000`,tick:`#000000`,label:`#000000`,title:`#000000`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#000000`,`#555555`,`#999999`],crosshair:{line:`#20293666`,labelBackground:`#0077B6`,labelText:`#FFFFFF`},effects:{glow:{enabled:!1,radius:6,intensity:.4},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},signal:{name:`Signal`,surface:{background:`#FFFFFF`,plotArea:`linear(#FFFFFF, #F7F7F7)`,border:`#C8C9CA`},grid:{major:`#58595B33`,minor:`#58595B14`,band:`#00000000`},axis:{line:`#58595B`,tick:`#58595B`,label:`#333333`,title:`#000000`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#E90029`,`#333333`,`#808285`,`#A7A9AC`],crosshair:{line:`#20293666`,labelBackground:`#0077B6`,labelText:`#FFFFFF`},effects:{glow:{enabled:!1,radius:6,intensity:.4},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},"tachyon-dark":{name:`Tachyon Dark`,surface:{background:`#0E1117`,plotArea:`linear(#141922, #0E1117)`,border:`#232A36`},grid:{major:`#FFFFFF14`,minor:`#FFFFFF08`,band:`#FFFFFF04`},axis:{line:`#3A4352`,tick:`#3A4352`,label:`#9AA4B2`,title:`#C9D1D9`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#4CC9F0`,`#F72585`,`#7CFC9A`,`#FFB703`,`#B388FF`,`#FF6B6B`],crosshair:{line:`#FFFFFF66`,labelBackground:`#4CC9F0`,labelText:`#0E1117`},effects:{glow:{enabled:!1,radius:6,intensity:.6},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}},"tachyon-light":{name:`Tachyon Light`,surface:{background:`#F4F6FA`,plotArea:`linear(#FFFFFF, #EDF1F7)`,border:`#C6CDD8`},grid:{major:`#26364A24`,minor:`#26364A10`,band:`#4C78A80A`},axis:{line:`#7B8798`,tick:`#7B8798`,label:`#526071`,title:`#202936`},text:{fontFamily:`Roboto, Segoe UI, SF Pro, sans-serif`,size:12},palette:[`#0077B6`,`#D81B60`,`#218739`,`#C77D00`,`#7048B8`,`#D64545`],crosshair:{line:`#20293666`,labelBackground:`#0077B6`,labelText:`#FFFFFF`},effects:{glow:{enabled:!1,radius:6,intensity:.4},seriesOpacity:1},colormap:`turbo`,animation:{durationMs:250,easing:`cubicOut`}}},b=Object.freeze({backgroundColor:{r:24,g:28,b:36,a:255},plotGradientStart:{r:32,g:38,b:50,a:255},plotGradientEnd:{r:32,g:38,b:50,a:255},borderColor:{r:255,g:255,b:255,a:0},majorGridColor:{r:58,g:66,b:82,a:255},minorGridColor:{r:255,g:255,b:255,a:0},bandColor:{r:255,g:255,b:255,a:0},zoomRectangleColor:{r:120,g:170,b:255,a:48},zoomRectangleBorderColor:{r:120,g:170,b:255,a:220}});function ie(e){return n(e)}function x(e){if(e.startsWith(`#`)){let t=n(e);return{start:t,end:t}}let t=/^linear\(([^,]+),([^)]+)\)$/i.exec(e.trim());if(!t?.[1]||!t[2])throw Error(`"${e}" is no plot area of the form #RRGGBB or linear(start, end).`);return{start:n(t[1].trim()),end:n(t[2].trim())}}function S(e,t){return e===void 0&&t===void 0?void 0:{...e,...t}}function C(e,t){let n=S(e.effects?.glow,t.effects?.glow),r=S(e.effects,t.effects);return ae({name:t.name.trim()===``?e.name:t.name,surface:S(e.surface,t.surface),grid:S(e.grid,t.grid),axis:S(e.axis,t.axis),text:S(e.text,t.text),palette:t.palette??e.palette,crosshair:S(e.crosshair,t.crosshair),effects:r&&{...r,glow:n},colormap:t.colormap??e.colormap,animation:S(e.animation,t.animation)})}function ae(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}var w=Object.values(y);function T(e){let t=e.trim().toLowerCase();return y[{dark:`tachyon-dark`,light:`tachyon-light`}[t]??t]??w.find(e=>e.name.toLowerCase()===t)}function oe(e,t=new Map){let n=new Set,r=e=>{let i=e.base,a={...e};if(delete a.base,i===void 0)return a;let o=i.toLowerCase();if(n.has(o))throw Error(`Theme inheritance contains a cycle at '${i}'.`);n.add(o);let s=t.get(i)??T(i);if(!s)throw Error(`Base theme '${i}' is unknown.`);let c=C(r(s),a);return n.delete(o),c};return r(e)}function se(e){let t=JSON.parse(e);if(typeof t!=`object`||!t||typeof t.name!=`string`)throw Error(`A theme document needs a name.`);let n=new Set([`name`,`base`,`surface`,`grid`,`axis`,`text`,`palette`,`crosshair`,`effects`,`colormap`,`animation`]),r=Object.keys(t).filter(e=>!n.has(e));if(r.length>0)throw Error(`The theme has unknown tokens: ${r.join(`, `)}.`);return t}function E(e){let t=b,r=(e,t)=>e?n(e):t,i=e.surface?.plotArea?x(e.surface.plotArea):void 0;return{...t,backgroundColor:r(e.surface?.background,t.backgroundColor),plotGradientStart:i?.start??t.plotGradientStart,plotGradientEnd:i?.end??t.plotGradientEnd,borderColor:r(e.surface?.border,t.borderColor),majorGridColor:r(e.grid?.major,t.majorGridColor),minorGridColor:r(e.grid?.minor,t.minorGridColor),bandColor:r(e.grid?.band,t.bandColor)}}var D=new Map,ce=class e{synchronizesRange=!0;synchronizesAxisWidth=!0;onCursorMoved;members=[];crosshairs=new Map;range=a.empty;left=0;right=0;static get(t){if(t.length===0)throw RangeError(`A group needs a name.`);let n=D.get(t);return n||(n=new e,D.set(t,n)),n}get charts(){return this.members.map(e=>e.chart)}get firstChart(){return this.members[0]?.chart}add(e,t){let n=t??e.horizontalAxes[0];if(!n)throw RangeError(`The chart has no horizontal axis.`);if(this.members.some(t=>t.chart===e))return;let r=this.members[0]?.axis;this.synchronizesRange&&this.range.isEmpty&&r&&!r.isAutoRange&&(this.range=r.visibleRange),this.synchronizesRange&&!this.range.isEmpty&&(n.visibleRange=this.range),this.members.push({chart:e,axis:n,stamp:n.version,left:0,right:0,sharesAxisWidth:!t}),e.setGroup(this)}remove(e){let t=this.members.findIndex(t=>t.chart===e);return t<0?!1:(this.members.splice(t,1),e.setGroup(void 0),e.setPlotInsets(0,0),!0)}connect(e){if(!this.crosshairs.has(e)){let t=t=>{this.moved(e,t)};this.crosshairs.set(e,t),e.movedListeners.add(t)}}disconnect(e){let t=this.crosshairs.get(e);t&&(e.movedListeners.delete(t),this.crosshairs.delete(e))}showCursor(e){this.moved(void 0,e)}onFrameStarting(e){if(!this.synchronizesRange)return;let t=this.members.find(t=>t.chart===e);if(t&&t.axis.version!==t.stamp){t.stamp=t.axis.version,this.range=t.axis.visibleRange;for(let e of this.members)e!==t&&!e.axis.visibleRange.equals(this.range)&&(e.axis.visibleRange=this.range,e.stamp=e.axis.version,e.chart.invalidate())}}onMeasured(e,t,n){if(!this.synchronizesAxisWidth)return;let r=this.members.find(t=>t.chart===e);if(!r?.sharesAxisWidth)return;r.left=t,r.right=n;let i=this.members.filter(e=>e.sharesAxisWidth),a=Math.max(...i.map(e=>e.left)),o=Math.max(...i.map(e=>e.right));if(a===this.left&&o===this.right)e.setPlotInsets(this.left,this.right);else{this.left=a,this.right=o;for(let e of i)e.chart.setPlotInsets(this.left,this.right)}}moved(e,t){this.onCursorMoved?.(t);for(let n of this.crosshairs.keys()){let r=n.interaction,i=r?.chart.horizontalAxes[0];if(n===e||!r||!i)continue;let a=n.overlay;r.run(()=>{t===void 0?a.hide():a.showAt(i,t)})}}},O=class{priority;chartInteraction;isEnabled=!0;constructor(e=0){this.priority=e}get interaction(){return this.chartInteraction}attach(e){this.chartInteraction&&this.onDetached(this.chartInteraction),this.chartInteraction=e,e&&this.onAttached(e)}onAttached(e){}onDetached(e){}onPointer(e){return`ignored`}onWheel(e){return`ignored`}onKey(e){return`ignored`}onGesture(e){return`ignored`}onCaptureLost(e){}},k=e=>e===`released`||e===`canceled`,A=e=>e===`completed`||e===`canceled`,le=class{list=[];pointerCaptures=new Map;keyboardCapture;gestureCapture;chartInteraction;get interaction(){return this.chartInteraction}set interaction(e){this.chartInteraction=e;for(let t of this.list)t.attach(e)}get modifiers(){return this.list}add(e){if(this.list.includes(e))throw RangeError(`The modifier is already in this pipeline.`);let t=0;for(;t<this.list.length&&this.list[t].priority>=e.priority;)t++;this.list.splice(t,0,e),e.attach(this.chartInteraction)}remove(e){let t=this.list.indexOf(e);return t<0?!1:(this.list.splice(t,1),this.releaseCaptures(e),e.attach(void 0),!0)}clear(){this.cancelAllCaptures();for(let e of this.list)e.attach(void 0);this.list.length=0}isPointerCaptured(e){return this.pointerCaptures.has(e)}cancelAllCaptures(){let e=[...this.pointerCaptures];this.pointerCaptures.clear();for(let[t,n]of e)n.onCaptureLost({kind:`pointer`,pointerId:t});let t=this.keyboardCapture;this.keyboardCapture=void 0,t?.onCaptureLost({kind:`keyboard`,pointerId:0});let n=this.gestureCapture;this.gestureCapture=void 0,n?.onCaptureLost({kind:`gesture`,pointerId:0})}processPointer(e){if(this.forwardPointer(e))return!0;for(let t of this.list){if(!t.isEnabled)continue;let n=t.onPointer(e);if(n!==`ignored`)return n===`capture`&&!k(e.kind)&&this.pointerCaptures.set(e.pointerId,t),!0}return!1}processWheel(e){for(let t of this.list){if(!t.isEnabled)continue;let n=t.onWheel(e);if(n===`capture`||n===`release`)throw Error(`Wheel input cannot be captured or released.`);if(n===`handled`)return!0}return!1}processKey(e){let t=this.keyboardCapture;if(t){if(t.isEnabled)return t.onKey(e)===`release`&&(this.keyboardCapture=void 0),!0;this.keyboardCapture=void 0,t.onCaptureLost({kind:`keyboard`,pointerId:0})}for(let t of this.list){if(!t.isEnabled)continue;let n=t.onKey(e);if(n!==`ignored`)return n===`capture`&&(this.keyboardCapture=t),!0}return!1}processGesture(e){if(this.forwardGesture(e))return!0;for(let t of this.list){if(!t.isEnabled)continue;let n=t.onGesture(e);if(n!==`ignored`)return n===`capture`&&!A(e.phase)&&(this.gestureCapture=t),!0}return!1}forwardPointer(e){let t=this.pointerCaptures.get(e.pointerId);return t?t.isEnabled?((t.onPointer(e)===`release`||k(e.kind))&&this.pointerCaptures.delete(e.pointerId),!0):(this.pointerCaptures.delete(e.pointerId),t.onCaptureLost({kind:`pointer`,pointerId:e.pointerId}),!1):!1}forwardGesture(e){let t=this.gestureCapture;return t?t.isEnabled?((t.onGesture(e)===`release`||A(e.phase))&&(this.gestureCapture=void 0),!0):(this.gestureCapture=void 0,t.onCaptureLost({kind:`gesture`,pointerId:0}),!1):!1}releaseCaptures(e){let t=[];for(let[n,r]of this.pointerCaptures)r===e&&t.push(n);for(let n of t)this.pointerCaptures.delete(n),e.onCaptureLost({kind:`pointer`,pointerId:n});this.keyboardCapture===e&&(this.keyboardCapture=void 0,e.onCaptureLost({kind:`keyboard`,pointerId:0})),this.gestureCapture===e&&(this.gestureCapture=void 0,e.onCaptureLost({kind:`gesture`,pointerId:0}))}},j={none:0,shift:1,control:2,alt:4,meta:8};function M(e,t){return t.key===e.key&&t.modifiers===(e.modifiers??j.none)&&t.kind===(e.kind??`pressed`)}var ue=class e extends O{static defaultPriority=10;zoomDirection=`both`;panDirection=`both`;zoomStep=1.2;panButton=`primary`;pane;last={x:0,y:0};pointerId=0;isPanning=!1;constructor(){super(e.defaultPriority)}onWheel(e){let t=this.interaction,n=t?.hitPane(e.position);return!t||e.delta.y===0||!n?`ignored`:(t.zoom(n,e.position,this.zoomStep**-e.delta.y,this.zoomDirection),`handled`)}onPointer(e){if(this.isPanning)return e.pointerId===this.pointerId?this.continuePan(e):`ignored`;let t=this.interaction;if(e.kind!==`pressed`||e.changedButton!==this.panButton||e.modifiers!==j.none||!t)return`ignored`;let n=t.hitPane(e.position);return n?e.clickCount>=2?(t.autoRangePane(n),`handled`):(this.pane=n,this.isPanning=!0,this.pointerId=e.pointerId,this.last=e.position,`capture`):`ignored`}onGesture(e){let t=this.interaction,n=t?.hitPane(e.position);return!t||!n?`ignored`:(e.kind===`pan`&&(e.delta.x!==0||e.delta.y!==0)?t.pan(n,e.delta,this.panDirection):e.kind===`pinch`&&e.scale>0&&e.scale!==1&&t.zoom(n,e.position,1/e.scale,this.zoomDirection),`handled`)}onCaptureLost(){this.isPanning=!1}continuePan(e){switch(e.kind){case`moved`:return this.pane&&this.interaction?.pan(this.pane,{x:e.position.x-this.last.x,y:e.position.y-this.last.y},this.panDirection),this.last=e.position,`handled`;case`released`:case`canceled`:return this.isPanning=!1,`release`;default:return`handled`}}},de=class e extends O{static defaultPriority=20;direction=`both`;modifierKey=j.control;button=`primary`;minimumExtent=4;pane;start={x:0,y:0};pointerId=0;isDragging=!1;isCanceled=!1;constructor(){super(e.defaultPriority)}onPointer(e){if(this.isDragging)return e.pointerId===this.pointerId?this.continueDrag(e):`ignored`;let t=this.interaction?.hitPane(e.position);return e.kind!==`pressed`||e.changedButton!==this.button||e.modifiers!==this.modifierKey||!t?`ignored`:(this.pane=t,this.isDragging=!0,this.isCanceled=!1,this.pointerId=e.pointerId,this.start=e.position,`capture`)}onKey(e){return this.isDragging&&!this.isCanceled&&e.key===`Escape`&&e.kind===`pressed`?(this.isCanceled=!0,this.interaction?.showZoomRectangle(void 0),`handled`):`ignored`}onCaptureLost(){this.isDragging=!1,this.interaction?.showZoomRectangle(void 0)}continueDrag(e){switch(e.kind){case`moved`:return this.isCanceled||this.interaction?.showZoomRectangle(this.areaTo(e.position)),`handled`;case`released`:return this.finish(this.areaTo(e.position)),`release`;case`canceled`:return this.isCanceled=!0,this.finish(s.empty),`release`;default:return`handled`}}finish(e){this.isDragging=!1;let t=this.interaction;if(!t||!this.pane)return;t.showZoomRectangle(void 0);let n=this.direction===`y`||e.width>=this.minimumExtent,r=this.direction===`x`||e.height>=this.minimumExtent;!this.isCanceled&&n&&r&&t.zoomTo(this.pane,e,this.direction)}areaTo(e){let t=this.pane.bounds,n=Math.min(Math.max(e.x,t.x),t.right),r=Math.min(Math.max(e.y,t.y),t.bottom),i=this.direction!==`y`,a=this.direction!==`x`,o=i?Math.min(this.start.x,n):t.x,c=i?Math.max(this.start.x,n):t.right,l=a?Math.min(this.start.y,r):t.y,u=a?Math.max(this.start.y,r):t.bottom;return new s(o,l,c-o,u-l)}},fe=.01,pe=class e extends O{static defaultPriority=30;onlyColorAxes=!1;scaleKey=j.shift;zoomStep=1.2;axis;start={x:0,y:0};last={x:0,y:0};pointerId=0;isDragging=!1;constructor(){super(e.defaultPriority)}onPointer(e){if(this.isDragging)return e.pointerId===this.pointerId?this.continueDrag(e):`ignored`;let t=this.interaction,n=this.applies(t?.hitAxis(e.position));return e.kind!==`pressed`||e.changedButton!==`primary`||!t||!n?`ignored`:e.clickCount>=2?(t.autoRange(n.axis),`handled`):(this.axis=n,this.isDragging=!0,this.pointerId=e.pointerId,this.start=e.position,this.last=e.position,`capture`)}onWheel(e){let t=this.interaction,n=this.applies(t?.hitAxis(e.position));if(!t||e.delta.y===0||!n)return`ignored`;let r=n.axis.isHorizontal?e.position.x:e.position.y;return t.zoomAxis(n,r,this.zoomStep**-e.delta.y),`handled`}onCaptureLost(){this.isDragging=!1}applies(e){return e&&(!this.onlyColorAxes||e.axis instanceof o)?e:void 0}continueDrag(e){switch(e.kind){case`moved`:return this.drag(e),`handled`;case`released`:case`canceled`:return this.isDragging=!1,`release`;default:return`handled`}}drag(e){let t={x:e.position.x-this.last.x,y:e.position.y-this.last.y};this.last=e.position;let n=this.interaction,r=this.axis;if(!n||!r)return;let i=r.axis.isHorizontal,a=i?t.x:t.y;if(this.scaleKey!==j.none&&(e.modifiers&this.scaleKey)===this.scaleKey){let e=i?a:-a;n.zoomAxis(r,i?this.start.x:this.start.y,Math.exp(-e*fe))}else n.panAxis(r,a)}},me=class extends O{bindings=new Map([[`panLeft`,{key:`Left`}],[`panRight`,{key:`Right`}],[`panUp`,{key:`Up`}],[`panDown`,{key:`Down`}],[`zoomIn`,{key:`Add`}],[`zoomOut`,{key:`Subtract`}],[`autoRange`,{key:`Home`}],[`undo`,{key:`Z`,modifiers:j.control}],[`redo`,{key:`Y`,modifiers:j.control}]]);panStep=.1;zoomStep=1.2;constructor(){super(5)}onKey(e){let t=this.interaction,n=t?.chart.currentLayout;if(!t||!n)return`ignored`;for(let[t,r]of this.bindings)if(M(r,e)){let e=n.plotArea;return this.perform(t,{x:e.x+e.width/2,y:e.y+e.height/2},e.width,e.height),`handled`}return`ignored`}perform(e,t,n,r){let i=this.interaction,a=i?.hitPane(t);if(!i||!a)return;let o=n*this.panStep,s=r*this.panStep;switch(e){case`panLeft`:i.pan(a,{x:o,y:0},`x`);break;case`panRight`:i.pan(a,{x:-o,y:0},`x`);break;case`panUp`:i.pan(a,{x:0,y:s},`y`);break;case`panDown`:i.pan(a,{x:0,y:-s},`y`);break;case`zoomIn`:i.zoom(a,t,1/this.zoomStep,`both`);break;case`zoomOut`:i.zoom(a,t,this.zoomStep,`both`);break;case`autoRange`:i.autoRangePane(a);break;case`undo`:i.undo();break;default:i.redo()}}},he=class extends O{key={key:`F12`};constructor(){super(0)}onKey(e){return!M(this.key,e)||e.isRepeat||!this.interaction?`ignored`:(this.interaction.toggleDiagnostics(),`handled`)}},N=[{r:245,g:214,b:60,a:255},{r:70,g:215,b:120,a:255},{r:90,g:170,b:255,a:255},{r:240,g:110,b:170,a:255}];function P(e,t){let n=1/0,r=-1/0,i=0,a=0,o=0;for(let e of t)Number.isFinite(e)&&(n=Math.min(n,e),r=Math.max(r,e),i+=e,a+=e*e,o++);return o===0?{minimum:NaN,maximum:NaN,mean:NaN,rms:NaN,frequency:NaN}:{minimum:n,maximum:r,mean:i/o,rms:Math.sqrt(a/o),frequency:ge(e,t,n,r)}}function ge(e,t,n,r){let i=n+(r-n)*.6,a=n+(r-n)*.4,o=!1,s=NaN,c=NaN,l=0;for(let n=0;n<t.length&&n<e.length;n++){let r=t[n];r<a?o=!0:o&&r>i&&(o=!1,s=l===0?e[n]:s,c=e[n],l++)}return l>=2&&c>s?(l-1)/(c-s):NaN}var F=class{display;number;data=new v;readout={left:0,right:0,top:0,bottom:0};isUnbounded=!1;perDivision=1;offset=0;measured=P([],[]);acquisitions=0;channelColor;constructor(e,t,n){this.display=e,this.number=t,this.channelColor=n}get color(){return this.channelColor}set color(e){this.channelColor=e}get voltsPerDivision(){return this.perDivision}set voltsPerDivision(e){if(!(e>0))throw RangeError(`The volts per division must be positive.`);this.perDivision=e,this.display.touchScale()}get position(){return this.offset}set position(e){this.offset=this.isUnbounded?e:Math.min(Math.max(e,-4),4),this.display.touchScale()}get measurements(){return this.measured}get acquisitionCount(){return this.acquisitions}get axisId(){return`ch${String(this.number)}`}setWaveform(e,t){let n=Float32Array.from(t);this.measured=P(e,n),this.data.clear(),this.data.append(e,n),this.acquisitions++,this.display.touch()}range(){return new a((-4-this.offset)*this.perDivision,(4-this.offset)*this.perDivision)}},I=class{triggerStatus;channelList=[];timeBase=.001;timeShift=0;level=0;changes=0;scaleChanges=0;persistenceMode=`off`;persistenceTime=.3;get channels(){return this.channelList}get timePerDivision(){return this.timeBase}set timePerDivision(e){if(!(e>0))throw RangeError(`The time per division must be positive.`);this.timeBase=e,this.touchScale()}get timeOffset(){return this.timeShift}set timeOffset(e){this.timeShift=e,this.touchScale()}get triggerLevel(){return this.level}set triggerLevel(e){this.level=e,this.touch()}get persistence(){return this.persistenceMode}set persistence(e){this.persistenceMode=e,this.touchScale()}get persistenceSeconds(){return this.persistenceTime}set persistenceSeconds(e){if(!(e>0))throw RangeError(`The persistence must be positive.`);this.persistenceTime=e,this.touch()}get version(){return this.changes}get scaleVersion(){return this.scaleChanges}addChannel(){let e=new F(this,this.channelList.length+1,N[this.channelList.length%N.length]);return this.channelList.push(e),e}timeRange(){let e=5*this.timeBase;return new a(this.timeShift-e,this.timeShift+e)}clearPersistence(){this.touchScale()}touch(){this.changes++}touchScale(){this.scaleChanges++,this.touch()}},L=`// Solid triangles with per-vertex color. Positions are pixels relative to the top left of the target.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) color: vec4f,
}

@vertex
fn vs_main(@location(0) position: vec2f, @location(1) color: vec4f) -> VertexOutput {
    var output: VertexOutput;
    let ndc = position / params.target_size * 2.0 - 1.0;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.color = color;
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    return input.color;
}
`,_e=`// A texture on a rectangle. The rectangle comes from the uniforms, so that no vertex buffer is needed.
// textureLoad picks the nearest texel, like the Skia backend, so that both show the same pixels.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
    scale: vec2f,
    offset: vec2f,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    unused_e: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}
@group(1) @binding(0) var image: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) vertex_index: u32) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let position = params.offset + params.scale * corner;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.uv = corner;
    return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let size = vec2i(textureDimensions(image));
    let texel = clamp(vec2i(input.uv * vec2f(size)), vec2i(0), size - 1);
    return textureLoad(image, texel, 0);
}
`,ve=`// One instanced quad per scatter point. Shapes and their inward borders are analytic signed
// distance fields, so their edges stay smooth without MSAA.

struct Params {
    target_size: vec2f,
    border_width: f32,
    border_color: vec4f,
    scale: vec2f,
    offset: vec2f,
    size_scale: f32,
    shape: u32,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) local: vec2f,
    @location(1) color: vec4f,
    @location(2) @interpolate(flat) half_size: f32,
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) marker_position: vec2f,
    @location(1) marker_size: f32,
    @location(2) color: vec4f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0),
        vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0),
    );

    let half_size = marker_size * params.size_scale * 0.5;
    let local = corners[vertex_index];
    let pixel = marker_position * params.scale + params.offset + local * (half_size + 1.0);
    let ndc = turned(pixel) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.local = local * (1.0 + 1.0 / max(half_size, 0.001));
    output.color = color;
    output.half_size = half_size;
    return output;
}

fn box_distance(point: vec2f, half_extent: vec2f) -> f32 {
    let delta = abs(point) - half_extent;
    return length(max(delta, vec2f(0.0))) + min(max(delta.x, delta.y), 0.0);
}

fn plus_distance(point: vec2f) -> f32 {
    return min(box_distance(point, vec2f(0.34, 1.0)), box_distance(point, vec2f(1.0, 0.34)));
}

fn triangle_distance(value: vec2f) -> f32 {
    let root_three = 1.7320508;
    var point = vec2f(abs(value.x) - 1.0, value.y + 0.57735027);
    if (point.x + root_three * point.y > 0.0) {
        point = vec2f(point.x - root_three * point.y, -root_three * point.x - point.y) * 0.5;
    }
    point.x = point.x - clamp(point.x, -2.0, 0.0);
    return -length(point) * sign(point.y);
}

fn shape_distance(point: vec2f) -> f32 {
    switch params.shape {
        case 0u: { return length(point) - 1.0; }
        case 1u: { return box_distance(point, vec2f(1.0)); }
        case 2u: { return triangle_distance(vec2f(point.x, -point.y)); }
        case 3u: { return (abs(point.x) + abs(point.y) - 1.0) * 0.70710678; }
        case 4u: {
            let rotated = vec2f(point.x + point.y, point.y - point.x) * 0.70710678;
            return plus_distance(rotated);
        }
        default: { return plus_distance(point); }
    }
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    if (input.half_size <= 0.0) {
        discard;
    }

    let distance_pixels = shape_distance(input.local) * input.half_size;
    let outer_coverage = clamp(0.5 - distance_pixels, 0.0, 1.0);
    let fill_coverage = clamp(0.5 - distance_pixels - params.border_width, 0.0, 1.0);
    let border_coverage = outer_coverage - fill_coverage;
    let alpha = input.color.a * fill_coverage + params.border_color.a * border_coverage;
    let rgb = select(
        vec3f(0.0),
        (input.color.rgb * input.color.a * fill_coverage
            + params.border_color.rgb * params.border_color.a * border_coverage) / alpha,
        alpha > 0.0,
    );
    return vec4f(rgb, alpha);
}
`,R=`// One instanced quad per line segment. The fragment shader computes the distance to the segment,
// which gives analytic anti-aliasing and round joins and caps without MSAA.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
    scale: vec2f,
    offset: vec2f,
    glow_radius: f32,
    glow_intensity: f32,
    // The fields of the other pipelines in between; the layout is shared.
    unused_a: vec4f,
    unused_b: vec4f,
    unused_c: vec4f,
    unused_d: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}

struct VertexOutput {
    @builtin(position) position: vec4f,
    // Position in the segment frame: x along the segment from its start, y across it.
    @location(0) local: vec2f,
    @location(1) @interpolate(flat) segment_length: f32,
}

// Lines below one pixel render one pixel wide with reduced coverage.
fn half_width() -> f32 {
    return max(params.width, 1.0) * 0.5;
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) start: vec2f,
    @location(1) end: vec2f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0),
        vec2f(0.0, -1.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    // A gap point interrupts the line. All corners collapse, so the quad covers nothing.
    if (start.x >= 1e30 || end.x >= 1e30) {
        var hidden: VertexOutput;
        hidden.position = vec4f(0.0, 0.0, 0.0, 1.0);
        hidden.local = vec2f(0.0);
        hidden.segment_length = 0.0;
        return hidden;
    }

    let first = start * params.scale + params.offset;
    let segment = (end - start) * params.scale;
    let segment_length = length(segment);
    let direction = select(vec2f(1.0, 0.0), segment / segment_length, segment_length > 0.0);
    let normal = vec2f(-direction.y, direction.x);

    // One extra pixel leaves room for the anti-aliased edge and the round caps.
    let extent = half_width() + 1.0 + params.glow_radius;
    let corner = corners[vertex_index];
    let along = corner.x * (segment_length + 2.0 * extent) - extent;
    let across = corner.y * extent;

    let position = first + direction * along + normal * across;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.local = vec2f(along, across);
    output.segment_length = segment_length;
    return output;
}

fn segment_distance(input: VertexOutput) -> f32 {
    let nearest = clamp(input.local.x, 0.0, input.segment_length);
    return length(vec2f(input.local.x - nearest, input.local.y));
}

// Drawn with a maximum blend: neighboring segments overlap, and their glow must not add up.
@fragment
fn fs_glow(input: VertexOutput) -> @location(0) vec4f {
    let reach = segment_distance(input) / params.glow_radius;
    let alpha = params.color.a * params.glow_intensity * exp(-2.0 * reach * reach);
    return vec4f(params.color.rgb * alpha, alpha);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let distance = segment_distance(input);
    let coverage = clamp(half_width() + 0.5 - distance, 0.0, 1.0) * min(params.width, 1.0);
    return vec4f(params.color.rgb, params.color.a * coverage);
}
`,ye=`// A texture of values on a rectangle, colored by a table. Changing the colors only needs another table.
// textureLoad picks the nearest texel, like the Skia backend, so that both show the same pixels.

struct Params {
    target_size: vec2f,
    is_interpolated: f32,
    // x: 0 nearest, 1 mean, 2 maximum.
    reduction: vec4f,
    scale: vec2f,
    offset: vec2f,
    is_log: f32,
    row_shift: u32,
    value_min: f32,
    value_max: f32,
    section_origin: vec2f,
    section_size: vec2f,
    missing_color: vec4f,
    // A negative alpha stands for the end of the table.
    below_color: vec4f,
    above_color: vec4f,
    turn: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

// A quarter turn clockwise for a chart whose X axis runs down: (x, y) lands at (sum - y, x).
fn turned(point: vec2f) -> vec2f {
    if (params.turn.x > 0.5) {
        return vec2f(params.turn.y - point.y, point.x);
    }

    return point;
}
@group(1) @binding(0) var values: texture_2d<f32>;
@group(2) @binding(0) var colormap: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) section: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) vertex_index: u32) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let position = params.offset + params.scale * corner;
    let ndc = turned(position) / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.section = params.section_origin + params.section_size * corner;
    return output;
}

fn table_color(position: f32) -> vec4f {
    let last = i32(textureDimensions(colormap).x) - 1;
    let index = clamp(i32(floor(position * f32(last) + 0.5)), 0, last);
    return textureLoad(colormap, vec2i(index, 0), 0);
}

fn load_value(position: vec2i, size: vec2i) -> f32 {
    var texel = clamp(position, vec2i(0), size - 1);
    texel.y = i32((u32(texel.y) + params.row_shift) % u32(size.y));
    return textureLoad(values, texel, 0).r;
}

// A comparison could be optimized away, because shaders may assume that there is no NaN.
fn is_nan(value: f32) -> bool {
    return (bitcast<u32>(value) & 0x7fffffffu) > 0x7f800000u;
}

// Reads up to this many texels per direction, spread over the pixel.
const max_samples = 8;

fn reduce_value(section: vec2f, size: vec2i) -> f32 {
    let footprint = abs(params.section_size) * vec2f(size) / params.scale;
    let samples = clamp(vec2i(ceil(footprint)), vec2i(1), vec2i(max_samples));
    let start = section * vec2f(size) - footprint * 0.5;
    let spacing = footprint / vec2f(samples);
    var sum = 0.0;
    var highest = 0.0;
    var found = 0;
    for (var y = 0; y < samples.y; y++) {
        for (var x = 0; x < samples.x; x++) {
            let position = start + (vec2f(f32(x), f32(y)) + 0.5) * spacing;
            let value = load_value(vec2i(floor(position)), size);
            if !is_nan(value) {
                highest = select(max(highest, value), value, found == 0);
                sum += value;
                found += 1;
            }
        }
    }

    if found == 0 {
        var nan_bits = 0x7fc00000u;
        return bitcast<f32>(nan_bits);
    }

    return select(sum / f32(found), highest, params.reduction.x > 1.5);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let size = vec2i(textureDimensions(values));
    var value = 0.0;
    if params.is_interpolated > 0.5 {
        let position = input.section * vec2f(size) - 0.5;
        let cell = vec2i(floor(position));
        let part = position - floor(position);
        let a = load_value(cell, size);
        let b = load_value(cell + vec2i(1, 0), size);
        let c = load_value(cell + vec2i(0, 1), size);
        let d = load_value(cell + vec2i(1, 1), size);
        if is_nan(a) || is_nan(b) || is_nan(c) || is_nan(d) {
            return params.missing_color;
        }

        value = mix(mix(a, b, part.x), mix(c, d, part.x), part.y);
    } else {
        value = select(load_value(vec2i(floor(input.section * vec2f(size))), size), reduce_value(input.section, size), params.reduction.x > 0.5);
        if is_nan(value) {
            return params.missing_color;
        }
    }

    if value < params.value_min || (params.is_log > 0.5 && value <= 0.0) {
        return select(table_color(0.0), params.below_color, params.below_color.a >= 0.0);
    }

    if value > params.value_max {
        return select(table_color(1.0), params.above_color, params.above_color.a >= 0.0);
    }

    var position = (value - params.value_min) / (params.value_max - params.value_min);
    if params.is_log > 0.5 {
        position = log(value / params.value_min) / log(params.value_max / params.value_min);
    }

    return table_color(position);
}
`,be=`// Instanced glyph quads, sampled from a multi-channel signed distance field. The median of the
// channels restores sharp corners that a single distance channel would round off.

struct Params {
    target_size: vec2f,
    width: f32,
    color: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(1) @binding(0) var atlas: texture_2d<f32>;

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) color: vec4f,
    @location(2) @interpolate(flat) distance_scale: f32,
}

@vertex
fn vs_main(
    @builtin(vertex_index) vertex_index: u32,
    @location(0) glyph_position: vec2f,
    @location(1) glyph_size: vec2f,
    @location(2) uv_min: vec2f,
    @location(3) uv_max: vec2f,
    @location(4) color: vec4f,
    @location(5) distance_scale: f32,
    @location(6) rotation: f32,
    @location(7) pivot: vec2f,
) -> VertexOutput {
    var corners = array<vec2f, 6>(
        vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0),
        vec2f(0.0, 0.0), vec2f(1.0, 1.0), vec2f(0.0, 1.0),
    );

    let corner = corners[vertex_index];
    let offset = glyph_position + glyph_size * corner - pivot;
    let turn = vec2f(cos(rotation), sin(rotation));
    let position = pivot + vec2f(offset.x * turn.x - offset.y * turn.y, offset.x * turn.y + offset.y * turn.x);
    let ndc = position / params.target_size * 2.0 - 1.0;

    var output: VertexOutput;
    output.position = vec4f(ndc.x, -ndc.y, 0.0, 1.0);
    output.uv = uv_min + (uv_max - uv_min) * corner;
    output.color = color;
    output.distance_scale = distance_scale;
    return output;
}

fn median(a: f32, b: f32, c: f32) -> f32 {
    return max(min(a, b), min(max(a, b), c));
}

// Bilinear in the shader: hardware filters differ in precision and the field amplifies every difference.
fn sample_atlas(uv: vec2f) -> vec3f {
    let size = vec2i(textureDimensions(atlas));
    let position = uv * vec2f(size) - 0.5;
    let base = clamp(vec2i(floor(position)), vec2i(0), size - 1);
    let next = min(base + 1, size - 1);
    let weight = clamp(position - vec2f(base), vec2f(0.0), vec2f(1.0));

    let upper = mix(
        textureLoad(atlas, base, 0).rgb,
        textureLoad(atlas, vec2i(next.x, base.y), 0).rgb,
        weight.x);
    let lower = mix(
        textureLoad(atlas, vec2i(base.x, next.y), 0).rgb,
        textureLoad(atlas, next, 0).rgb,
        weight.x);
    return mix(upper, lower, weight.y);
}

// Small text gets slightly stronger strokes: a stroke of one pixel or less that falls between two pixels would
// otherwise show as two faint columns. The em size in pixels is the distance scale times 40 / (2 * 4), the em size
// and range of the field. The same rule is in the glyph rasterizer of the software renderer.
fn embolden(distance_scale: f32) -> f32 {
    let em_pixels = distance_scale * 5.0;
    return clamp((16.0 - em_pixels) / 8.0, 0.0, 1.0) * 0.15;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    let distance = sample_atlas(input.uv);
    let signed_distance = median(distance.r, distance.g, distance.b) - 0.5;
    let coverage = clamp(signed_distance * input.distance_scale + 0.5 + embolden(input.distance_scale), 0.0, 1.0);
    return vec4f(input.color.rgb, input.color.a * coverage);
}
`,z={color:{operation:`add`,srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`one-minus-src-alpha`}},B={operation:`max`,srcFactor:`one`,dstFactor:`one`},xe={color:B,alpha:B},Se=class{gpu;uniformLayout;textureLayout;layout;textLayout;valuesLayout;rasterLayout;rasterShader;imageShader;textShader;flatShader;polylineShader;markerShader;byFormat=new Map;constructor(e){this.gpu=e,this.uniformLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:144}}]}),this.layout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout]}),this.textureLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`}}]}),this.textLayout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout,this.textureLayout]}),this.valuesLayout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`unfilterable-float`,viewDimension:`2d`}}]}),this.rasterLayout=e.createPipelineLayout({bindGroupLayouts:[this.uniformLayout,this.valuesLayout,this.textureLayout]}),this.rasterShader=e.createShaderModule({label:`raster.wgsl`,code:ye}),this.imageShader=e.createShaderModule({label:`image.wgsl`,code:_e}),this.textShader=e.createShaderModule({label:`text.wgsl`,code:be}),this.flatShader=e.createShaderModule({label:`flat.wgsl`,code:L}),this.polylineShader=e.createShaderModule({label:`polyline.wgsl`,code:R}),this.markerShader=e.createShaderModule({label:`marker.wgsl`,code:ve})}get(e){let t=this.byFormat.get(e);if(!t){let n=this.pipeline(this.flatShader,e,z,`fs_main`,[{arrayStride:12,stepMode:`vertex`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`unorm8x4`}]}]),r=[{arrayStride:8,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`}]},{arrayStride:8,stepMode:`instance`,attributes:[{shaderLocation:1,offset:0,format:`float32x2`}]}];t={flat:n,polyline:this.pipeline(this.polylineShader,e,z,`fs_main`,r),glow:this.pipeline(this.polylineShader,e,xe,`fs_glow`,r),marker:this.pipeline(this.markerShader,e,z,`fs_main`,[{arrayStride:16,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`float32`},{shaderLocation:2,offset:12,format:`unorm8x4`}]}]),text:this.pipeline(this.textShader,e,z,`fs_main`,[{arrayStride:52,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`float32x2`},{shaderLocation:2,offset:16,format:`float32x2`},{shaderLocation:3,offset:24,format:`float32x2`},{shaderLocation:4,offset:32,format:`unorm8x4`},{shaderLocation:5,offset:36,format:`float32`},{shaderLocation:6,offset:40,format:`float32`},{shaderLocation:7,offset:44,format:`float32x2`}]}],this.textLayout),raster:this.pipeline(this.rasterShader,e,z,`fs_main`,[],this.rasterLayout),image:this.pipeline(this.imageShader,e,z,`fs_main`,[],this.textLayout)},this.byFormat.set(e,t)}return t}pipeline(e,t,n,r,i,a=this.layout){return this.gpu.createRenderPipeline({layout:a,vertex:{module:e,entryPoint:`vs_main`,buffers:i},fragment:{module:e,entryPoint:r,targets:[{format:t,blend:n}]},primitive:{topology:`triangle-list`,cullMode:`none`}})}},Ce=r.vertex|r.uniform|r.storage,V={rgba8unorm:4,r8unorm:1,r32float:4};function H(e,t){if(!e)throw RangeError(t)}var U=class{device;sizeInBytes;usage;buffer;disposed=!1;constructor(e,t,n){this.device=e,this.sizeInBytes=t,this.usage=n,H(Number.isInteger(t)&&t>0&&t%4==0,`A buffer needs a size above 0 and a multiple of 4, not ${String(t)}.`),H(t<=e.capabilities.maxBufferSize,`${String(t)} bytes exceed the largest buffer of the device, ${String(e.capabilities.maxBufferSize)}.`),H(n!==0&&(n&~Ce)===0,`The usage ${String(n)} is no combination of BufferUsage flags.`);let i=GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;n&r.vertex&&(i|=GPUBufferUsage.VERTEX),n&r.uniform&&(i|=GPUBufferUsage.UNIFORM),n&r.storage&&(i|=GPUBufferUsage.STORAGE),this.buffer=e.gpu.createBuffer({size:t,usage:i})}write(e,t){this.ensureUsable(),H(Number.isInteger(e)&&e>=0&&e%4==0,`The offset must be a multiple of 4 from 0, not ${String(e)}.`),H(t.byteLength%4==0,`The data must be a multiple of 4 bytes long, not ${String(t.byteLength)}.`),H(e+t.byteLength<=this.sizeInBytes,`${String(t.byteLength)} bytes at ${String(e)} do not fit into ${String(this.sizeInBytes)}.`),this.device.gpu.queue.writeBuffer(this.buffer,e,t.buffer,t.byteOffset,t.byteLength),this.device.uploadedByteCount+=t.byteLength}dispose(){this.disposed||(this.disposed=!0,this.buffer.destroy())}ensureUsable(){if(this.disposed)throw Error(`The buffer is disposed.`);this.device.ensureUsable()}},W=class{device;size;format;texture;view;disposed=!1;constructor(e,t,n){this.device=e,this.size=t,this.format=n;let r=e.capabilities.maxTextureDimension;H(Number.isInteger(t.width)&&Number.isInteger(t.height)&&t.width>0&&t.height>0&&t.width<=r&&t.height<=r,`A texture needs a size from 1 to ${String(r)} on each side, not ${String(t.width)} × ${String(t.height)}.`),H(n in V,`"${n}" is no texture format.`),this.texture=e.gpu.createTexture({size:{width:t.width,height:t.height},format:n,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC}),this.view=this.texture.createView()}write(e){this.ensureUsable();let t=this.size.width*V[this.format];H(e.byteLength===t*this.size.height,`The texture takes ${String(t*this.size.height)} bytes, not ${String(e.byteLength)}.`),this.device.gpu.queue.writeTexture({texture:this.texture},e.buffer,{offset:e.byteOffset,bytesPerRow:t,rowsPerImage:this.size.height},{width:this.size.width,height:this.size.height}),this.device.uploadedByteCount+=e.byteLength}writeRow(e,t){this.ensureUsable();let n=this.size.width*V[this.format];H(Number.isInteger(e)&&e>=0&&e<this.size.height,`Row ${String(e)} is outside of 0..${String(this.size.height-1)}.`),H(t.byteLength===n,`A row takes ${String(n)} bytes, not ${String(t.byteLength)}.`),this.device.gpu.queue.writeTexture({texture:this.texture,origin:{x:0,y:e}},t.buffer,{offset:t.byteOffset,bytesPerRow:n},{width:this.size.width,height:1}),this.device.uploadedByteCount+=n}dispose(){this.disposed||(this.disposed=!0,this.texture.destroy())}ensureUsable(){if(this.disposed)throw Error(`The texture is disposed.`);this.device.ensureUsable()}},G;(function(e){e[e.Flat=0]=`Flat`,e[e.Polyline=1]=`Polyline`,e[e.Markers=2]=`Markers`,e[e.Glyphs=3]=`Glyphs`,e[e.Raster=4]=`Raster`,e[e.Image=5]=`Image`})(G||={});var we={nearest:0,mean:1,maximum:2},Te={circle:0,square:1,triangle:2,diamond:3,cross:4,plus:5},Ee=class{kind=G.Flat;first=0;count=0;buffer;texture;hasClip=!1;clipX=0;clipY=0;clipWidth=0;clipHeight=0;slot=0;width=0;red=0;green=0;blue=0;alpha=0;scaleX=1;scaleY=1;offsetX=0;offsetY=0;extra=0;extra2=0;turn;colormap;raster},K=(...e)=>e.every(Number.isFinite),q=t,De=class{device;target;pipelines;ops=[];opCount=0;slots=1;hasClear=!1;clearValue={r:0,g:0,b:0,a:0};turn;vertexWords=new Float32Array(3072);vertexColors=new Uint32Array(this.vertexWords.buffer);vertexCount=0;uniformFloats=new Float32Array;uniformWords=new Uint32Array;glyphWords=new Float32Array(3328);glyphCount=0;glyphBuffer;textureGroups=new WeakMap;valueGroups=new WeakMap;vertexBuffer;uniformBuffer;uniformGroup;uniformStride;offset=new Uint32Array(1);attachment;passDescriptor;constructor(e){this.device=e,this.pipelines=new Se(e.gpu);let t=e.gpu.limits.minUniformBufferOffsetAlignment;this.uniformStride=Math.ceil(144/t)*t,this.attachment={view:void 0,loadOp:`load`,storeOp:`store`,clearValue:this.clearValue},this.passDescriptor={colorAttachments:[this.attachment]}}get isActive(){return this.target!==void 0}begin(e){if(e.size.width===0||e.size.height===0)throw RangeError(`A target without size gets no frames; stop drawing until it has one.`);return this.target=e,this.reset(),this.hasClear=!1,this.turn=void 0,this}clear(e){this.ensureRecording(),this.reset(),this.hasClear=!0,this.clearValue.r=e.r/255,this.clearValue.g=e.g/255,this.clearValue.b=e.b/255,this.clearValue.a=e.a/255}fillRectangle(e,t){if(this.ensureRecording(),!J(e))return;let n=e.x+e.width,r=e.y+e.height,i=q(t);this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,e.y,i),this.vertex(n,r,i),this.beginTriangle(),this.vertex(e.x,e.y,i),this.vertex(n,r,i),this.vertex(e.x,r,i)}fillLinearGradient(e,t,n,r){if(this.ensureRecording(),!J(e))return;let i=e.x+e.width,a=e.y+e.height,o=q(t),s=q(n),c=r?o:s,l=r?s:o;this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,e.y,c),this.vertex(i,a,s),this.beginTriangle(),this.vertex(e.x,e.y,o),this.vertex(i,a,s),this.vertex(e.x,a,l)}fillTriangle(e,t,n,r,i,a,o){if(this.ensureRecording(),K(e,t,n,r,i,a)){let s=q(o);this.beginTriangle(),this.vertex(e,t,s),this.vertex(n,r,s),this.vertex(i,a,s)}}fillMesh(t,n,r){this.ensureRecording();let i=Math.min(n,Math.floor(t.length/3)),a=i-i%3;if(a<=0)return;let o=this.nextOp(G.Flat);o.first=this.vertexCount,o.count=a,this.setClip(o,r),this.ensureVertices(a);let s=e(t),c=t.byteOffset/4;for(let e=0;e<a;e++)this.vertex(t[e*3],t[e*3+1],s[c+e*3+2])}drawTextPlaceholder(e,t){this.fillRectangle(e,t)}drawPolyline(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<2)return;X(e,t,n,8);let a=this.nextOp(G.Polyline);a.buffer=i,a.first=t,a.count=n,a.width=r.widthInPixels,Y(a,r.color),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.glowRadius??0,a.extra2=r.glowIntensity??0,a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawMarkers(e,t,n,r){this.ensureRecording();let i=this.vertexSource(e);if(n<1)return;X(e,t,n,16);let a=this.nextOp(G.Markers);a.buffer=i,a.first=t,a.count=n,a.width=r.borderWidthInPixels,Y(a,r.borderColor),a.scaleX=r.scaleX??1,a.scaleY=r.scaleY??1,a.offsetX=r.offsetX??0,a.offsetY=r.offsetY??0,a.extra=r.sizeScale??1,a.extra2=Te[r.shape],a.slot=this.slots++,a.turn=this.turn,this.setClip(a,r.clip)}drawGlyphs(t,n,r){if(this.ensureRecording(),!(t instanceof W)||t.device!==this.device)throw TypeError(`The atlas belongs to another device.`);t.ensureUsable();let i=Math.min(r,Math.floor(n.length/13));if(i<=0)return;let a=this.nextOp(G.Glyphs);a.texture=t,a.first=this.glyphCount,a.count=i;let o=(this.glyphCount+i)*13;if(o>this.glyphWords.length){let e=new Float32Array(Math.max(o,this.glyphWords.length*2));e.set(this.glyphWords.subarray(0,this.glyphCount*13)),this.glyphWords=e}let s=e(n),c=n.byteOffset/4,l=e(this.glyphWords),u=this.glyphCount*13;for(let e=0;e<i*13;e++)l[u+e]=s[c+e];this.glyphCount+=i}drawImage(e,t){if(this.ensureRecording(),!(e instanceof W)||e.device!==this.device)throw TypeError(`The image belongs to another device.`);if(e.ensureUsable(),!(t.width>0&&t.height>0))return;let n=this.nextOp(G.Image);n.texture=e,n.scaleX=t.width,n.scaleY=t.height,n.offsetX=t.x,n.offsetY=t.y,n.slot=this.slots++,n.turn=this.turn}drawRaster(e,t,n,r){this.ensureRecording();for(let n of[e,t]){if(!(n instanceof W)||n.device!==this.device)throw TypeError(`The texture belongs to another device.`);n.ensureUsable()}let i=this.nextOp(G.Raster);i.texture=e,i.colormap=t,i.raster=r,i.scaleX=n.width,i.scaleY=n.height,i.offsetX=n.x,i.offsetY=n.y,i.slot=this.slots++,i.turn=this.turn}setQuarterTurn(e){this.ensureRecording(),this.turn=e}submit(){this.ensureRecording();let e=this.target,t=this.device.gpu;this.uploadVertices(),this.uploadGlyphs(),this.uploadUniforms(e);let n=this.pipelines.get(e.format),r=t.createCommandEncoder();this.attachment.view=e.frameView(),this.attachment.loadOp=this.hasClear?`clear`:`load`;let i=r.beginRenderPass(this.passDescriptor),{width:a,height:o}=e.size;for(let e=0;e<this.opCount;e++){let t=this.ops[e];this.offset[0]=t.slot*this.uniformStride,i.setBindGroup(0,this.uniformGroup,this.offset),t.hasClip&&Oe(i,t,a,o),this.drawOp(i,t,n),this.device.drawCallCount++,t.hasClip&&i.setScissorRect(0,0,a,o)}i.end(),t.queue.submit([r.finish()]),this.finish()}drawOp(e,t,n){if(t.kind===G.Flat)e.setPipeline(n.flat),e.setVertexBuffer(0,this.vertexBuffer),e.draw(t.count,1,t.first,0);else if(t.kind===G.Glyphs)e.setPipeline(n.text),e.setBindGroup(1,this.textureGroup(t.texture)),e.setVertexBuffer(0,this.glyphBuffer,t.first*52,t.count*52),e.draw(6,t.count,0,0);else if(t.kind===G.Raster)e.setPipeline(n.raster),e.setBindGroup(1,this.valuesGroup(t.texture)),e.setBindGroup(2,this.textureGroup(t.colormap)),e.draw(6,1,0,0);else if(t.kind===G.Image)e.setPipeline(n.image),e.setBindGroup(1,this.textureGroup(t.texture)),e.draw(6,1,0,0);else if(t.kind===G.Markers)e.setPipeline(n.marker),e.setVertexBuffer(0,t.buffer,t.first*16,t.count*16),e.draw(6,t.count,0,0);else{let r=t.first*8,i=(t.count-1)*8;e.setVertexBuffer(0,t.buffer,r,i),e.setVertexBuffer(1,t.buffer,r+8,i),t.extra>0&&(e.setPipeline(n.glow),e.draw(6,t.count-1,0,0),this.device.drawCallCount++),e.setPipeline(n.polyline),e.draw(6,t.count-1,0,0)}}dispose(){this.isActive&&this.finish()}reset(){for(let e=0;e<this.opCount;e++){let t=this.ops[e];t.buffer=void 0,t.texture=void 0}this.opCount=0,this.slots=1,this.vertexCount=0,this.glyphCount=0}finish(){this.reset(),this.target=void 0,this.attachment.view=void 0}nextOp(e){let t=this.ops[this.opCount];return t||(t=new Ee,this.ops.push(t)),this.opCount++,t.kind=e,t.slot=0,t.count=0,t.hasClip=!1,t.turn=void 0,t}beginTriangle(){let e=this.opCount>0?this.ops[this.opCount-1]:void 0,t=e?.kind===G.Flat&&!e.hasClip&&e.first+e.count===this.vertexCount,n=t?e:this.nextOp(G.Flat);t||(n.first=this.vertexCount),n.count+=3,this.ensureVertices(3)}vertex(e,t,n){let r=this.vertexCount*3;this.turn===void 0?(this.vertexWords[r]=e,this.vertexWords[r+1]=t):(this.vertexWords[r]=this.turn-t,this.vertexWords[r+1]=e),this.vertexColors[r+2]=n,this.vertexCount++}ensureVertices(e){let t=(this.vertexCount+e)*3;if(t>this.vertexWords.length){let e=new Float32Array(Math.max(t,this.vertexWords.length*2));e.set(this.vertexWords.subarray(0,this.vertexCount*3)),this.vertexWords=e,this.vertexColors=new Uint32Array(e.buffer)}}setClip(e,t){t&&(e.hasClip=!0,this.turn===void 0?(e.clipX=t.x,e.clipY=t.y,e.clipWidth=t.width,e.clipHeight=t.height):(e.clipX=this.turn-(t.y+t.height),e.clipY=t.x,e.clipWidth=t.height,e.clipHeight=t.width))}valuesGroup(e){let t=this.valueGroups.get(e);return t||(t=this.device.gpu.createBindGroup({layout:this.pipelines.valuesLayout,entries:[{binding:0,resource:e.view}]}),this.valueGroups.set(e,t)),t}textureGroup(e){let t=this.textureGroups.get(e);return t||(t=this.device.gpu.createBindGroup({layout:this.pipelines.textureLayout,entries:[{binding:0,resource:e.view}]}),this.textureGroups.set(e,t)),t}uploadGlyphs(){if(this.glyphCount===0)return;let e=this.glyphCount*52;if(!this.glyphBuffer||this.glyphBuffer.size<e){let t=Math.max(e,(this.glyphBuffer?.size??0)*2);this.glyphBuffer?.destroy(),this.glyphBuffer=this.device.gpu.createBuffer({size:t,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}this.device.gpu.queue.writeBuffer(this.glyphBuffer,0,this.glyphWords.buffer,0,e)}uploadVertices(){if(this.vertexCount===0)return;let e=this.vertexCount*12;if(!this.vertexBuffer||this.vertexBuffer.size<e){let t=Math.max(e,(this.vertexBuffer?.size??0)*2);this.vertexBuffer?.destroy(),this.vertexBuffer=this.device.gpu.createBuffer({size:t,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST})}this.device.gpu.queue.writeBuffer(this.vertexBuffer,0,this.vertexWords.buffer,0,e)}rasterUniforms(e,t){let n=this.uniformFloats;n[e+2]=+(t.isInterpolated===!0),n[e+4]=we[t.reduction??`nearest`],n[e+12]=+(t.isLogarithmic===!0),this.uniformWords[e+13]=t.rowShift??0,n[e+14]=t.minimum,n[e+15]=t.maximum,n[e+16]=t.sectionX??0,n[e+17]=t.sectionY??0,n[e+18]=t.sectionWidth??1,n[e+19]=t.sectionHeight??1;let r=(t,r)=>{n[e+t]=r?r.r/255:-1,n[e+t+1]=r?r.g/255:-1,n[e+t+2]=r?r.b/255:-1,n[e+t+3]=r?r.a/255:-1};r(20,t.missingColor??{r:0,g:0,b:0,a:0}),r(24,t.belowColor),r(28,t.aboveColor)}uploadUniforms(e){let t=this.uniformStride/4,n=this.slots*t;this.uniformFloats.length<n&&(this.uniformFloats=new Float32Array(Math.max(n,this.uniformFloats.length*2)),this.uniformWords=new Uint32Array(this.uniformFloats.buffer));let r=this.uniformFloats,{width:i,height:a}=e.size;r.fill(0,0,n),r[0]=i,r[1]=a;for(let e=0;e<this.opCount;e++){let n=this.ops[e];if(n.kind===G.Flat)continue;let o=n.slot*t;r[o]=i,r[o+1]=a,r[o+2]=n.width,r[o+4]=n.red,r[o+5]=n.green,r[o+6]=n.blue,r[o+7]=n.alpha,r[o+8]=n.scaleX,r[o+9]=n.scaleY,r[o+10]=n.offsetX,r[o+11]=n.offsetY,r[o+12]=n.extra,n.kind===G.Markers?this.uniformWords[o+13]=n.extra2:r[o+13]=n.extra2,n.kind===G.Raster&&n.raster&&this.rasterUniforms(o,n.raster),n.turn!==void 0&&(r[o+32]=1,r[o+33]=n.turn)}let o=this.slots*this.uniformStride;if(!this.uniformBuffer||this.uniformBuffer.size<o){let e=Math.max(o,(this.uniformBuffer?.size??0)*2);this.uniformBuffer?.destroy(),this.uniformBuffer=this.device.gpu.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.uniformGroup=this.device.gpu.createBindGroup({layout:this.pipelines.uniformLayout,entries:[{binding:0,resource:{buffer:this.uniformBuffer,size:144}}]})}this.device.gpu.queue.writeBuffer(this.uniformBuffer,0,r.buffer,0,o)}vertexSource(e){if(!(e instanceof U)||e.device!==this.device)throw TypeError(`The buffer belongs to another device.`);if((e.usage&r.vertex)===0)throw TypeError(`The buffer was not created for vertex data.`);return e.ensureUsable(),e.buffer}ensureRecording(){if(!this.target)throw Error(`The frame is not recording: it was submitted or disposed.`);this.target.ensureUsable()}};function J(e){return K(e.x,e.y,e.width,e.height)&&e.width>0&&e.height>0}function Y(e,t){e.red=t.r/255,e.green=t.g/255,e.blue=t.b/255,e.alpha=t.a/255}function X(e,t,n,r){if(!Number.isInteger(t)||!Number.isInteger(n)||t<0||(t+n)*r>e.sizeInBytes)throw RangeError(`${String(n)} elements from ${String(t)} do not fit into a buffer of ${String(e.sizeInBytes)} bytes.`)}function Oe(e,t,n,r){let i=(e,t,n)=>Math.min(n,Math.max(t,e)),a=i(Math.floor(t.clipX),0,n),o=i(Math.floor(t.clipY),0,r),s=i(Math.ceil(t.clipX+t.clipWidth),a,n),c=i(Math.ceil(t.clipY+t.clipHeight),o,r);e.setScissorRect(a,o,s-a,c-o)}var Z=class{device;currentSize;currentDpiScale;format;disposed=!1;constructor(e,t,n,r){this.device=e,this.currentSize=t,this.currentDpiScale=n,this.format=r,Q(t,e.capabilities.maxTextureDimension,!0)}get size(){return this.currentSize}get dpiScale(){return this.currentDpiScale}dispose(){this.disposed||(this.disposed=!0,this.release())}ensureUsable(){if(this.disposed)throw Error(`The render target is disposed.`);this.device.ensureUsable()}};function Q(e,t,n){let r=+!n,i=e=>Number.isInteger(e)&&e>=r&&e<=t;if(!i(e.width)||!i(e.height))throw RangeError(`A target needs a size from ${String(r)} to ${String(t)} on each side, not ${String(e.width)} × ${String(e.height)}.`)}var ke=class extends Z{texture;view;constructor(e,t,n){super(e,t,n,`rgba8unorm`),Q(t,e.capabilities.maxTextureDimension,!1),this.texture=e.gpu.createTexture({size:{width:t.width,height:t.height},format:`rgba8unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),this.view=this.texture.createView()}frameView(){return this.view}async readPixels(){this.ensureUsable();let{width:e,height:t}=this.size,n=e*4,r=Math.ceil(n/256)*256,i=this.device.gpu,a=i.createBuffer({size:r*t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let o=i.createCommandEncoder();o.copyTextureToBuffer({texture:this.texture},{buffer:a,bytesPerRow:r},{width:e,height:t}),i.queue.submit([o.finish()]),await a.mapAsync(GPUMapMode.READ);let s=new Uint8Array(a.getMappedRange()),c=new Uint8Array(n*t);for(let e=0;e<t;e++)c.set(s.subarray(e*r,e*r+n),e*n);return a.unmap(),c}finally{a.destroy()}}release(){this.texture.destroy()}},Ae=class extends Z{canvas;context;constructor(e,t,n,r,i){super(e,n,r,i);let a=t.canvas,o=typeof a?.getContext==`function`?a.getContext(`webgpu`):null;if(!a||!o)throw TypeError(`The surface is no canvas with a WebGPU context.`);this.canvas=a,this.context=o,o.configure({device:e.gpu,format:i,alphaMode:`opaque`}),this.applySize()}resize(e,t){this.ensureUsable(),Q(e,this.device.capabilities.maxTextureDimension,!0),this.currentSize=e,this.currentDpiScale=t,this.applySize()}frameView(){return this.context.getCurrentTexture().createView()}release(){this.context.unconfigure()}applySize(){this.canvas.width!==this.size.width&&(this.canvas.width=this.size.width),this.canvas.height!==this.size.height&&(this.canvas.height=this.size.height)}},je=20;async function Me(e={}){let t=e.gpu??globalThis.navigator?.gpu;if(!t)return;let n=await t.requestAdapter({powerPreference:e.powerPreference??`high-performance`});if(!n)return;let r=n.limits,i=n.features.has(`float32-filterable`)?[`float32-filterable`]:[],a=await n.requestDevice({requiredFeatures:i,requiredLimits:{maxBufferSize:r.maxBufferSize,maxStorageBufferBindingSize:r.maxStorageBufferBindingSize,maxTextureDimension2D:r.maxTextureDimension2D,maxTextureDimension3D:r.maxTextureDimension3D}}),o=n.info,s=[o.vendor,o.architecture].filter(e=>e!==``).join(` `);return new $(a,{backendName:s===``?`WebGPU`:`WebGPU (${s})`,supportsCompute:!0,maxBufferSize:a.limits.maxBufferSize,maxTextureDimension:a.limits.maxTextureDimension2D,maxSampleCount:4},t.getPreferredCanvasFormat()).watchLoss()}var $=class{gpu;capabilities;canvasFormat;disposed=!1;lost;lostListeners=new Set;validationErrors=[];frame;drawCallCount=0;uploadedByteCount=0;constructor(e,t,n=`bgra8unorm`){this.gpu=e,this.capabilities=t,this.canvasFormat=n,this.frame=new De(this),e.addEventListener(`uncapturederror`,e=>{this.validationErrors.length<je&&this.validationErrors.push(e.error.message)})}watchLoss(){return this.gpu.lost.then(e=>{this.disposed||this.markLost(e.message===``?`The device was lost (${e.reason}).`:e.message)}),this}get isLost(){return this.lost!==void 0}get lostReason(){return this.lost}get errors(){return this.validationErrors}onLost(e){return this.lost===void 0?(this.lostListeners.add(e),()=>this.lostListeners.delete(e)):(e(this.lost),()=>void 0)}simulateLoss(){this.ensureNotDisposed(),this.markLost(`The device loss was simulated.`),this.gpu.destroy()}createBuffer(e){return this.ensureUsable(),new U(this,e.sizeInBytes,e.usage)}createTexture(e){return this.ensureUsable(),new W(this,e.size,e.format)}createOffscreenTarget(e,t){return this.ensureUsable(),new ke(this,e,t)}createSurfaceTarget(e,t,n){return this.ensureUsable(),new Ae(this,e,t,n,this.canvasFormat)}beginFrame(e){if(this.ensureUsable(),!(e instanceof Z)||e.device!==this)throw TypeError(`The target belongs to another device.`);if(this.frame.isActive)throw Error(`A frame is still being recorded; submit or dispose it first.`);return e.ensureUsable(),this.frame.begin(e)}async whenIdle(){this.ensureNotDisposed(),this.lost===void 0&&await this.gpu.queue.onSubmittedWorkDone()}dispose(){this.disposed||(this.disposed=!0,this.lostListeners.clear(),this.gpu.destroy())}ensureUsable(){if(this.ensureNotDisposed(),this.lost!==void 0)throw new i(this.lost)}ensureNotDisposed(){if(this.disposed)throw Error(`The render device is disposed.`)}markLost(e){if(this.lost!==void 0)return;this.lost=e;let t=[...this.lostListeners];this.lostListeners.clear();for(let n of t)n(e)}};export{te as A,C,h as D,g as E,u as M,l as N,ne as O,c as P,E as S,v as T,T as _,P as a,x as b,me as c,j as d,M as f,w as g,ce as h,I as i,d as j,p as k,de as l,le as m,Me as n,pe as o,O as p,F as r,he as s,$ as t,ue as u,se as v,b as w,oe as x,ie as y};