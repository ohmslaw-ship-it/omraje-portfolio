// Runs in <head> before first paint. Plays the curtain loader once per tab session on "/".
export const BOOT_SCRIPT = `(function(){
var d=document.documentElement;
try{localStorage.removeItem("omraje:intro")}catch(e){}
try{
if(location.pathname!=="/"||sessionStorage.getItem("omBootSeen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
}catch(e){return}
d.setAttribute("data-boot","run");
setTimeout(function(){if(!window.__omBoot)d.removeAttribute("data-boot")},2000);
function o(t){return 1-Math.pow(1-t,3)}
function o4(t){return 1-Math.pow(1-t,4)}
function io4(t){return t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2}
function seg(t,a,b){var x=(t-a)/(b-a);return x<0?0:x>1?1:x}
function wait(){var r=document.getElementById("om-boot");if(r&&document.body)run(r);else requestAnimationFrame(wait)}
function run(root){
if(!d.hasAttribute("data-boot")||window.__omBoot)return;
window.__omBoot=1;
var curtain=root.querySelector(".ob-curtain"),curve=root.querySelector(".ob-curve"),nm=root.querySelector(".ob-nm");
var END=1500,t0=0,done=false,lit=false,shown=false,skip=false,curveHeight=0,curveMeasured=false;
try{sessionStorage.setItem("omBootSeen","1")}catch(e){}
d.setAttribute("data-booted","");
d.style.overflow="hidden";document.body.style.overflow="hidden";
window.scrollTo(0,0);
function onSkip(){skip=true}
function finish(){if(done)return;done=true;d.removeAttribute("data-boot");d.style.overflow="";document.body.style.overflow="";
window.removeEventListener("keydown",onSkip);root.removeEventListener("pointerdown",onSkip);window.dispatchEvent(new Event("omboot:done"))}
window.addEventListener("keydown",onSkip);root.addEventListener("pointerdown",onSkip);
setTimeout(finish,3200);
function frame(now){
if(done)return;
try{
var t=skip?END:Math.min(END,now-t0),H=window.innerHeight;
if(!curveMeasured&&curve){curveHeight=curve.offsetHeight;curveMeasured=true}
var kn=o4(seg(t,160,540));
if(t<700){nm.style.transform="translateY("+(8*(1-kn))+"px)";nm.style.opacity=String(kn)}
else{var kfade=o(seg(t,700,950));nm.style.opacity=String(1-kfade);nm.style.transform="translateY("+(-kfade*24)+"px)"}
if(t>=200&&!lit){lit=true;d.setAttribute("data-boot","lit")}
var k=io4(seg(t,700,1500));
curtain.style.transform="translateY("+(-k*(H+curveHeight))+"px)";
if(curve)curve.style.transform="scaleY("+(1-.85*o(seg(t,1150,1500)))+")";
if(!shown&&t>=1050){shown=true;d.setAttribute("data-boot","open")}
if(t>=END){finish();return}
}catch(e){finish();return}
requestAnimationFrame(frame);
}
function start(){if(t0)return;requestAnimationFrame(function(now){t0=now;frame(now)})}
try{var fam=getComputedStyle(nm).fontFamily;Promise.race([Promise.all([document.fonts.load("400 21px "+fam),document.fonts.load("500 46px "+fam),document.fonts.load("600 72px "+fam)]),new Promise(function(r){setTimeout(r,1000)})]).then(start,start)}catch(e){start()}
}
requestAnimationFrame(wait);
})();`;