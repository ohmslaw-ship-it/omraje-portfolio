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
function rndAZ(){var c=65+Math.floor(Math.random()*26);return Math.random()<.5?String.fromCharCode(c):String.fromCharCode(c+32)}
function rndLike(ch){var c=ch.charCodeAt(0);if(c>=97&&c<=122)return String.fromCharCode(97+Math.floor(Math.random()*26));if(c>=65&&c<=90)return String.fromCharCode(65+Math.floor(Math.random()*26));return ch}
function wait(){var r=document.getElementById("om-boot");if(r&&document.body)run(r);else requestAnimationFrame(wait)}
function run(root){
if(!d.hasAttribute("data-boot")||window.__omBoot)return;
window.__omBoot=1;
var curtain=root.querySelector(".ob-curtain"),curve=root.querySelector(".ob-curve"),nm=root.querySelector(".ob-nm"),field=root.querySelector(".ob-field");
var END=1950,t0=0,done=false,lit=false,shown=false,skip=false,curveHeight=0,curveMeasured=false,lastFld=0,lastNm=0;
var nameChars=[],fld=[];
try{sessionStorage.setItem("omBootSeen","1")}catch(e){}
d.setAttribute("data-booted","");
d.style.overflow="hidden";document.body.style.overflow="hidden";
window.scrollTo(0,0);
function onSkip(){skip=true}
function finish(){if(done)return;done=true;d.removeAttribute("data-boot");d.style.overflow="";document.body.style.overflow="";
window.removeEventListener("keydown",onSkip);root.removeEventListener("pointerdown",onSkip);window.dispatchEvent(new Event("omboot:done"))}
window.addEventListener("keydown",onSkip);root.addEventListener("pointerdown",onSkip);
setTimeout(finish,3800);
var raw=nm.getAttribute("data-name")||"Om Raje";nm.textContent="";
for(var i=0;i<raw.length;i++){
var ch=raw[i],sp=document.createElement("span");sp.className="ob-ch";
if(ch===" "){sp.innerHTML="&nbsp;";sp.dataset.space="1";sp.dataset.real=" "}else{sp.textContent=ch;sp.dataset.real=ch}
nm.appendChild(sp);nameChars.push(sp);
}
for(var j=0;j<nameChars.length;j++){nameChars[j].style.width=nameChars[j].offsetWidth+"px"}
var nFld=window.innerWidth<768?70:140;
for(var k=0;k<nFld;k++){
var lp,tp,tr=0;
do{lp=5+Math.random()*90;tp=5+Math.random()*90;tr++}while(tr<40&&lp>=20&&lp<=80&&tp>=35&&tp<=65);
var fs=document.createElement("span");fs.textContent=rndAZ();
fs.style.left=lp+"%";fs.style.top=tp+"%";
fld.push({el:fs,lp:lp,tp:tp,topac:0.12+Math.random()*0.2,fadeStart:450+Math.random()*500});field.appendChild(fs);
}
function frame(now){
if(done)return;
try{
var t=skip?END:Math.min(END,now-t0),H=window.innerHeight,W=window.innerWidth;
if(!curveMeasured&&curve){curveHeight=curve.offsetHeight;curveMeasured=true}
if(!skip){
if(now-lastFld>=70){lastFld=now;for(var fi=0;fi<fld.length;fi++){if(Math.random()<0.25)fld[fi].el.textContent=rndAZ()}}
if(now-lastNm>=50){lastNm=now;for(var ni=0;ni<nameChars.length;ni++){
var nc=nameChars[ni],lt=380+ni*75;if(nc.dataset.space||t>=lt)continue;nc.textContent=rndLike(nc.dataset.real)}}
for(var fii=0;fii<fld.length;fii++){
var F=fld[fii],fe=F.el,fin=o(seg(t,0,220)),fout=seg(t,F.fadeStart,F.fadeStart+220),op;
if(t<F.fadeStart+220&&t>=F.fadeStart){op=F.topac*(1-fout);var dx=(50-F.lp)*0.01*W,dy=(50-F.tp)*0.01*H,len=Math.sqrt(dx*dx+dy*dy)||1,dr=6*fout;
fe.style.transform="translate(-50%,-50%) translate("+(dx/len*dr)+"px,"+(dy/len*dr)+"px)"}
else if(t>=F.fadeStart+220){op=0;fe.style.transform="translate(-50%,-50%)"}
else{op=F.topac*fin;fe.style.transform="translate(-50%,-50%)"}
fe.style.opacity=String(op)}
for(var ci=0;ci<nameChars.length;ci++){
var C=nameChars[ci],lck=380+ci*75,real=C.dataset.real;
if(C.dataset.space){if(t>=120){C.style.opacity="1";C.style.transform="translateY(0px)"}continue}
if(t<120){C.style.opacity="0";C.style.transform="translateY(0px)";continue}
C.style.opacity="1";
if(t<lck){if(!C.dataset.scr){C.textContent=rndLike(real);C.dataset.scr="1"}C.style.transform="translateY(0px)"}
else{C.textContent=real;var st=o(seg(t,lck,lck+160));C.style.transform="translateY("+(4*(1-st))+"px)"}}
var nf=o(seg(t,1150,1350));
nm.style.opacity=String(1-nf);nm.style.transform="translateY("+(-24*nf)+"px)";
}else{nm.style.opacity="0";nm.style.transform="translateY(-24px)"}
if(t>=200&&!lit){lit=true;d.setAttribute("data-boot","lit")}
var k=io4(seg(t,1150,1950));
curtain.style.transform="translateY("+(-k*(H+curveHeight))+"px)";
if(curve)curve.style.transform="scaleY("+(1-.85*o(seg(t,1600,1950)))+")";
if(!shown&&t>=1500){shown=true;d.setAttribute("data-boot","open")}
if(t>=END){finish();return}
}catch(e){finish();return}
requestAnimationFrame(frame);
}
function start(){if(t0)return;requestAnimationFrame(function(now){t0=now;lastFld=now;lastNm=now;frame(now)})}
try{var fam=getComputedStyle(nm).fontFamily;Promise.race([Promise.all([document.fonts.load("400 21px "+fam),document.fonts.load("500 46px "+fam),document.fonts.load("600 72px "+fam)]),new Promise(function(r){setTimeout(r,1000)})]).then(start,start)}catch(e){start()}
}
requestAnimationFrame(wait);
})();`;