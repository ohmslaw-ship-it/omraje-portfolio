// Runs in <head> before first paint. Plays the Line loader once per tab session on "/".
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
var top=root.querySelector(".ob-top"),bot=root.querySelector(".ob-bot"),a=root.querySelector(".ob-a"),b=root.querySelector(".ob-b"),nw=root.querySelector(".ob-nw"),nm=root.querySelector(".ob-nm");
var END=1280,t0=0,done=false,lit=false,shown=false,skip=false,h1Top=null;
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
var t=skip?END:Math.min(END,now-t0),H=window.innerHeight,cy=H/2;
var kn=o4(seg(t,160,540));
nm.style.transform="translateY("+(8*(1-kn))+"px)";nm.style.opacity=String(kn);
if(t>=200&&!lit){lit=true;d.setAttribute("data-boot","lit")}
if(t<780){var kd=o4(seg(t,0,400));a.style.transform=b.style.transform="scaleX("+kd+")";top.style.height=bot.style.height=cy+"px";requestAnimationFrame(frame);return}
if(h1Top===null){var h=document.querySelector("#hero h1");h1Top=h?h.getBoundingClientRect().top:-1e9}
var k=io4(seg(t,780,1280)),hw=(cy+2)*k;
top.style.height=Math.max(0,cy-hw)+"px";bot.style.height=Math.max(0,H-cy-hw)+"px";
a.style.transform="translateY("+(-hw)+"px)";b.style.transform="translateY("+hw+"px)";
var fl=1-seg(t,900,1260);a.style.opacity=b.style.opacity=String(fl*fl);
nw.style.transform="translateY("+(-hw)+"px)";nw.style.opacity=String(1-o(seg(t,780,1000)));
if(!shown&&(cy-hw<h1Top-10||t>=END)){shown=true;d.setAttribute("data-boot","open")}
if(t>=END){finish();return}
}catch(e){finish();return}
requestAnimationFrame(frame);
}
function start(){if(t0)return;requestAnimationFrame(function(now){t0=now;frame(now)})}
try{var fam=getComputedStyle(nm).fontFamily;Promise.race([Promise.all([document.fonts.load("400 21px "+fam),document.fonts.load("500 46px "+fam),document.fonts.load("600 72px "+fam)]),new Promise(function(r){setTimeout(r,1000)})]).then(start,start)}catch(e){start()}
}
requestAnimationFrame(wait);
})();`;