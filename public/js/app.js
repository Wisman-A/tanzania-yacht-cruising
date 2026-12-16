
/* EDIT: WhatsApp number, international format, digits only (e.g. 2557XXXXXXXX). */
var WHATSAPP="255XXXXXXXXX", INSTAGRAM="https://www.instagram.com/tanzania_yacht_cruising";
/* Booking API (Cloudflare Worker), mf. "https://tanzania-yacht-api.<subdomain>.workers.dev".
   Acha "" ili fomu itumie WhatsApp pekee (bila API). */
var API_BASE=(window.TYC_API_BASE||"").replace(/\/$/,"");
var IMG={logo:"assets/img/logo.png",cut:"assets/img/cut.webp",hero:"assets/img/hero.jpg",g1:"assets/img/g1.jpg",g2:"assets/img/g2.jpg",g3:"assets/img/g3.jpg"};
var PIC={sunset:"hero",private:"g1",events:"g2"};
var T={
en:{n1:"Cruises",n2:"Gallery",n3:"The yacht",n4:"Book now",nav:"Main menu",pills:"Cruise type",
tag:"Sunset cruises and private catamaran charters on the Tanzanian coast.",stat:"guests maximum",
l1:"Cruise type",l2:"Date",l3:"Guests",req:"Request booking",
o_sunset:"Sunset cruise",o_private:"Private charter",o_events:"Group or event",
d_sunset:"Leave in the afternoon, watch the sun go down over the water and return after dark.",
d_private:"Hire the whole yacht for your family, friends or team and set the route and time together.",
d_events:"Birthdays, team days and celebrations on board, for up to 25 guests.",
p_sunset:"Sunset over the water",p_private:"Guests on deck arriving at the coast",p_events:"Deck lounge with table and seating",
h1:"Find your escape, live it today",pick:"Book this cruise",h2:"On the water",prev:"Previous photo",next:"Next photo",
c1:"Arriving at the coast",c2:"Deck lounge",c3:"Cabin",c4:"Under sail",c5:"The catamaran",boat:"Catamaran with sails",
h3:"Inside",p3:"Cabins with double beds, a shaded lounge and a professional crew.",
h4:"Request your booking",p4:"Fill in the form and your request opens in WhatsApp, ready to send. We reply with availability and the price for your date.",
ig:"Prefer Instagram? Message",ph1:"Your name",ph2:"Number of guests (max 25)",ph3:"Anything we should know? (optional)",send:"Send on WhatsApp",
ph4:"Email (for booking confirmation)",bk_sending:"Sending your request…",bk_ok:"Booking request received. Reference:",bk_ref:"Booking reference",bk_wa:"Send details on WhatsApp",bk_err:"Could not send right now. Please try WhatsApp.",bk_conflict:"That date is already booked. Please pick another date.",bk_email_req:"Add your email to confirm your booking online.",
logo:"Tanzania Yacht Cruising logo",sw:"SW",swl:"Badilisha lugha kuwa Kiswahili",
m0:"Hello Tanzania Yacht Cruising, I’d like to book.",mn:"Name",mc:"Cruise",md:"Date",mg:"Guests",mo:"Notes",
title:"Tanzania Yacht Cruising | Sunset cruises and private charters",desc:"Book a sunset cruise or private catamaran charter in Tanzania. Up to 25 guests."},
sw:{n1:"Safari",n2:"Picha",n3:"Boti",n4:"Weka nafasi",nav:"Menyu kuu",pills:"Aina ya safari",
tag:"Safari za machweo na kukodi boti ya catamaran binafsi kwenye pwani ya Tanzania.",stat:"wageni wasiozidi",
l1:"Aina ya safari",l2:"Tarehe",l3:"Wageni",req:"Tuma ombi",
o_sunset:"Safari ya machweo",o_private:"Kukodi binafsi",o_events:"Kikundi au tukio",
d_sunset:"Ondoka alasiri, tazama jua likizama majini kisha urudi baada ya giza kuingia.",
d_private:"Kodi boti nzima kwa familia, marafiki au timu yako, na tupange njia na muda pamoja.",
d_events:"Siku za kuzaliwa, siku za timu na sherehe ndani ya boti, kwa wageni hadi 25.",
p_sunset:"Machweo juu ya maji",p_private:"Wageni kwenye sitaha wakifika pwani",p_events:"Sehemu ya kupumzikia yenye meza na viti",
h1:"Tafuta mapumziko yako, yaishi leo",pick:"Weka nafasi ya safari hii",h2:"Majini",prev:"Picha iliyotangulia",next:"Picha inayofuata",
c1:"Tunafika pwani",c2:"Sehemu ya kupumzikia",c3:"Chumba",c4:"Tukisafiri na tanga",c5:"Catamaran",boat:"Boti ya catamaran yenye tanga",
h3:"Ndani",p3:"Vyumba vyenye vitanda vikubwa, sehemu ya kupumzikia yenye kivuli na wahudumu wataalamu.",
h4:"Tuma ombi lako la safari",p4:"Jaza fomu na ombi lako litafunguka WhatsApp likiwa tayari kutumwa. Tutakujibu kuhusu upatikanaji na bei ya tarehe yako.",
ig:"Unapendelea Instagram? Tuandikie",ph1:"Jina lako",ph2:"Idadi ya wageni (hadi 25)",ph3:"Kuna jambo tunalopaswa kujua? (si lazima)",send:"Tuma kupitia WhatsApp",
ph4:"Barua pepe (kwa uthibitisho wa booking)",bk_sending:"Inatuma ombi lako…",bk_ok:"Ombi la booking limepokelewa. Kumbukumbu:",bk_ref:"Kumbukumbu ya booking",bk_wa:"Tuma maelezo kwa WhatsApp",bk_err:"Imeshindikana kutuma sasa. Tafadhali jaribu WhatsApp.",bk_conflict:"Tarehe hiyo imeshabookingiwa. Tafadhali chagua tarehe nyingine.",bk_email_req:"Ongeza barua pepe yako ili kuthibitisha booking yako mtandaoni.",
logo:"Nembo ya Tanzania Yacht Cruising",sw:"EN",swl:"Switch language to English",
m0:"Habari Tanzania Yacht Cruising, ningependa kuweka nafasi.",mn:"Jina",mc:"Safari",md:"Tarehe",mg:"Wageni",mo:"Maelezo",
title:"Tanzania Yacht Cruising | Safari za machweo na kukodi boti",desc:"Weka nafasi ya safari ya machweo au kukodi boti ya catamaran Tanzania. Wageni hadi 25."}};
var L="en",cur="sunset",$=function(s){return document.querySelector(s)},$$=function(s){return document.querySelectorAll(s)};
$$("[data-img]").forEach(function(e){e.src=IMG[e.dataset.img]});
function setLang(l){
  L=l;var t=T[l];document.documentElement.lang=l;document.title=t.title;$('meta[name=description]').content=t.desc;
  $$("[data-i]").forEach(function(e){e.textContent=t[e.dataset.i]});
  $$("[data-p]").forEach(function(e){e.placeholder=t[e.dataset.p]});
  $$("[data-al]").forEach(function(e){e.alt=t[e.dataset.al]});
  $$("[data-ar]").forEach(function(e){e.setAttribute("aria-label",t[e.dataset.ar])});
  var b=$("#lang");b.textContent=t.sw;b.setAttribute("aria-label",t.swl);
  $("#desc").textContent=t["d_"+cur];$("#pimg").alt=t["p_"+cur];
  try{localStorage.setItem("lang",l)}catch(e){}
}
$("#lang").onclick=function(){setLang(L==="en"?"sw":"en")};
$$(".pill").forEach(function(p){p.onclick=function(){
  cur=p.dataset.c;$$(".pill").forEach(function(x){x.setAttribute("aria-pressed",x===p)});
  var im=$("#pimg");im.classList.add("f");
  setTimeout(function(){im.src=IMG[PIC[cur]];im.alt=T[L]["p_"+cur];im.classList.remove("f")},250);
  $("#desc").textContent=T[L]["d_"+cur];$("#ftype").value=cur;
}});
var saved=null;try{saved=localStorage.getItem("lang")}catch(e){}
setLang(saved||((navigator.language||"").toLowerCase().indexOf("sw")===0?"sw":"en"));
$("#yr").textContent=new Date().getFullYear();
var today=new Date().toISOString().split("T")[0];$$("input[type=date]").forEach(function(i){i.min=today});
function waLink(m){return /^\d{9,15}$/.test(WHATSAPP)?"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(m):INSTAGRAM}
function buildMsg(f,t){
  return t.m0+"\n"+(f.get("name")?t.mn+": "+f.get("name")+"\n":"")+t.mc+": "+t["o_"+f.get("type")]+"\n"+t.md+": "+f.get("date")+"\n"+t.mg+": "+f.get("guests")+(f.get("msg")?"\n"+t.mo+": "+f.get("msg"):"");
}
function bkPanel(){
  var el=document.getElementById("bkres");
  if(!el){
    el=document.createElement("div");el.id="bkres";el.className="note";
    el.setAttribute("role","status");el.setAttribute("aria-live","polite");el.style.marginTop="12px";
    var form=document.getElementById("full");form.parentNode.insertBefore(el,form.nextSibling);
  }
  return el;
}
function showResult(html,ok){var el=bkPanel();el.innerHTML=html;el.style.color=ok?"#b9f6ca":"#ffd6a5";}
async function go(e,id){
  e.preventDefault();
  var form=document.getElementById(id),f=new FormData(form),t=T[L];
  /* Quick search: prefill the full booking form and scroll to it */
  if(id==="quick"){
    var full=document.getElementById("full");
    full.querySelector("[name=type]").value=f.get("type");
    full.querySelector("[name=date]").value=f.get("date");
    full.querySelector("[name=guests]").value=f.get("guests");
    document.getElementById("book").scrollIntoView({behavior:"smooth"});
    full.querySelector("[name=name]").focus({preventScroll:true});
    return false;
  }
  var m=buildMsg(f,t);
  var email=(f.get("email")||"").trim();
  /* No API configured / no email / offline → WhatsApp flow (original behaviour) */
  if(!API_BASE||!email||!navigator.onLine){
    window.open(waLink(m),"_blank","noopener");
    if(API_BASE&&!email) showResult(t.bk_email_req,false);
    return false;
  }
  var btn=form.querySelector("button[type=submit]");if(btn)btn.disabled=true;
  showResult(t.bk_sending,true);
  try{
    var r=await fetch(API_BASE+"/api/bookings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:f.get("name"),email:email,phone:"",yachtId:"main-catamaran",cruiseType:f.get("type"),date:f.get("date"),guests:Number(f.get("guests")),notes:f.get("msg")||""})});
    var d=await r.json().catch(function(){return{}});
    if(r.status===201&&d.ok){
      var ref=d.booking.id;
      var wa=waLink(m+"\n"+t.bk_ref+": "+ref);
      showResult(t.bk_ok+" <b>"+ref+"</b> — <a href='"+wa+"' target='_blank' rel='noopener' style='text-decoration:underline'>"+t.bk_wa+"</a>",true);
      form.reset();
    }else if(r.status===409){
      showResult(t.bk_conflict,false);
    }else{
      showResult(t.bk_err,false);
      window.open(waLink(m),"_blank","noopener");
    }
  }catch(err){
    showResult(t.bk_err,false);
    window.open(waLink(m),"_blank","noopener");
  }finally{if(btn)btn.disabled=false;}
  return false;
}
/* 3D tilt on cards */
$$(".tilt").forEach(function(c){
  c.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateY("+x*14+"deg) rotateX("+-y*14+"deg) translateZ(8px)"});
  c.addEventListener("pointerleave",function(){c.style.transform=""});
});
var tr=$("#track");$("#prev").onclick=function(){tr.scrollBy({left:-300,behavior:"smooth"})};$("#next").onclick=function(){tr.scrollBy({left:300,behavior:"smooth"})};
/* Hero depth: pointer parallax, scroll depth, gentle auto-drift for touch screens */
var hero=$("#hero"),ins=$("#inside"),mx=0,my=0,tx=0,ty=0,last=0,vis=true,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
addEventListener("pointermove",function(e){last=Date.now();tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2});
new IntersectionObserver(function(en){vis=en[0].isIntersecting}).observe(hero);
function tick(t){
  if(vis&&!calm){
    if(Date.now()-last>1800){tx=Math.sin(t/2300)*.75;ty=Math.cos(t/3100)*.35}
    mx+=(tx-mx)*.06;my+=(ty-my)*.06;
    hero.style.setProperty("--mx",mx.toFixed(3));hero.style.setProperty("--my",my.toFixed(3));
    hero.style.setProperty("--sy",Math.min(scrollY/innerHeight,1).toFixed(3));
    if(window.__draw)window.__draw(t/1000,mx,my);
  }
  if(!calm){var r=ins.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)ins.style.setProperty("--iy",((r.top+r.height/2)/innerHeight-.5).toFixed(3))}
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
addEventListener("load",function(){setTimeout(function(){document.body.classList.add("ready")},900)});
setTimeout(function(){document.body.classList.add("ready")},4000);
/* 3D ocean + catamaran (three.js r128). Falls back to a photo if WebGL is unavailable. */
(function(){
if(!window.THREE){hero.classList.add("nogl");return}
var cv=$("#gl"),R;
try{R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){hero.classList.add("nogl");return}
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.setClearColor(0,0);
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(36,1,1,300),SUN=new THREE.Vector3(.12,.05,-1).normalize();
var WV=[[.958,.287,.39,.18,1.17],[-.37,.93,.70,.10,1.57],[.707,-.707,1.14,.05,2.0],[-.98,-.2,1.96,.025,2.64]];
function H(x,z,t){var h=0;for(var i=0;i<4;i++){var w=WV[i];h+=w[3]*Math.sin(w[2]*(w[0]*x+w[1]*z)+w[4]*t)}return h}
/* ---- ocean ---- */
var wf="";WV.forEach(function(w){var f=w.map(function(n){return n.toFixed(3)});wf+="wv(q,vec2("+f[0]+","+f[1]+"),"+f[2]+","+f[3]+","+f[4]+",h,g);\n"});
var U={t:{value:0},camP:{value:C.position},sunD:{value:SUN},yaw:{value:0}};
var ocean=new THREE.Mesh(new THREE.PlaneGeometry(130,130,260,260).rotateX(-Math.PI/2),new THREE.ShaderMaterial({uniforms:U,transparent:true,
vertexShader:"uniform float t;varying vec3 vW;varying float vH;varying vec2 vG;\nvoid wv(vec2 p,vec2 d,float k,float a,float s,inout float h,inout vec2 g){float ph=k*dot(d,p)+s*t;h+=a*sin(ph);g+=a*k*cos(ph)*d;}\nvoid main(){vec2 q=position.xz;float h=0.;vec2 g=vec2(0.);\n"+wf+"vH=h;vG=g;vec4 w=modelMatrix*vec4(position.x,h,position.z,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
fragmentShader:"uniform float t,yaw;uniform vec3 camP,sunD;varying vec3 vW;varying float vH;varying vec2 vG;\n"+
"float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n"+
"float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}\n"+
"vec3 sky(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.96,.72,.52),vec3(.28,.52,.74),smoothstep(0.,.22,y));c=mix(c,vec3(.05,.12,.32),smoothstep(.18,.8,y));float s=max(dot(d,sunD),0.);return c+vec3(1.,.7,.4)*(pow(s,14.)*.5+pow(s,220.)*2.5);}\n"+
"void main(){vec3 V=normalize(camP-vW);vec2 uv=vW.xz;float dist=length(camP-vW);float dt=1./(1.+dist*.045);\n"+
"vec2 n1=vec2(ns(uv*2.2+vec2(t*.3,t*.2)),ns(uv*2.2+17.+vec2(-t*.25,t*.3)))-.5;vec2 n2=vec2(ns(uv*5.+vec2(t*.5,-t*.4)),ns(uv*5.+31.+vec2(t*.4,t*.5)))-.5;\n"+
"vec3 N=normalize(vec3(-vG.x+(n1.x*.16+n2.x*.08)*dt,1.,-vG.y+(n1.y*.16+n2.y*.08)*dt));\n"+
"float fr=.02+.98*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y);\n"+
"vec3 body=mix(vec3(.01,.11,.19),vec3(.05,.46,.5),clamp(smoothstep(-.2,.32,vH)*.8+.2*ns(uv*.3),0.,1.));\n"+
"vec3 col=mix(body,sky(R),clamp(fr*1.2,0.,1.))+vec3(1.,.8,.55)*pow(max(dot(R,sunD),0.),450.)*2.6;\n"+
"float c=cos(yaw),s=sin(yaw);vec2 lp=vec2(uv.x*c-uv.y*s,uv.x*s+uv.y*c);\n"+
"float sd=length(vec2(max(abs(lp.x)-2.9,0.),abs(lp.y)-1.45))-.45;float sh=length(vec2(max(abs(lp.x)-2.7,0.),max(abs(lp.y)-1.7,0.)));\n"+
"col*=1.-.45*smoothstep(1.2,0.,sh);\n"+
"float fo=smoothstep(.32,0.,sd)*(.5+.5*ns(uv*5.+t*.6))*.55+smoothstep(.2,.3,vH+n2.x*.12)*.22;col=mix(col,vec3(.96,.98,1.),clamp(fo,0.,1.)*.6);\n"+
"col=mix(col,vec3(.9,.66,.48),smoothstep(14.,58.,dist)*.4);\n"+
"gl_FragColor=vec4(col,1.-smoothstep(46.,60.,dist));}"}));
S.add(ocean);
/* ---- catamaran ---- */
var B=new THREE.Group();S.add(B);var SUP=new THREE.Group();SUP.position.y=.22;B.add(SUP);
var white=new THREE.MeshStandardMaterial({color:0xf5f8fc,roughness:.32,metalness:.04}),
glass=new THREE.MeshStandardMaterial({color:0x102a46,roughness:.25,metalness:.3}),
deckM=new THREE.MeshStandardMaterial({color:0xdfe5ec,roughness:.6}),
alu=new THREE.MeshStandardMaterial({color:0xcfd7e2,roughness:.35,metalness:.8}),
net=new THREE.MeshStandardMaterial({color:0x14233d,roughness:.9});
var pts=[];for(var i=0;i<=26;i++){var y=-3.5+7*i/26,u=Math.abs(y)/3.5;pts.push(new THREE.Vector2(.46*Math.pow(Math.max(1-Math.pow(u,y>0?2.6:2.1),0),.55),y))}
var hullG=new THREE.LatheGeometry(pts,28).rotateZ(-Math.PI/2).scale(1,1.3,.78);
[1.45,-1.45].forEach(function(z){var h=new THREE.Mesh(hullG,white);h.position.set(0,.3,z);B.add(h)});
function bx(w,h,d,x,y,z,m){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);SUP.add(o);return o}
bx(5.8,.14,3.9,-.1,.7,0,deckM);bx(1.5,.03,2.9,2.75,.78,0,net);
bx(3.0,.32,2.5,-.35,.93,0,white);bx(3.04,.5,2.54,-.35,1.34,0,glass);bx(3.4,.1,2.9,-.35,1.64,0,white);
var mast=new THREE.Mesh(new THREE.CylinderGeometry(.05,.075,5.8,10),alu);mast.position.set(.9,3.6,0);SUP.add(mast);
var boom=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,3.4,8),alu);boom.rotation.z=Math.PI/2;boom.position.set(-.8,1.9,0);SUP.add(boom);
function sail(tk,hd,cl,bul,mat){var P=[],Uv=[],I=[],n=16,m=10;
for(var i=0;i<=n;i++){var a=i/n;for(var j=0;j<=m;j++){var b=j/m;P.push(tk[0]+a*(hd[0]-tk[0])+b*(1-a)*(cl[0]-tk[0]),tk[1]+a*(hd[1]-tk[1])+b*(1-a)*(cl[1]-tk[1]),bul*Math.sin(Math.PI*b)*(1-a*.5));Uv.push(b,a)}}
for(i=0;i<n;i++)for(j=0;j<m;j++){var k=i*(m+1)+j;I.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1)}
var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(P,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(Uv,2));g.setIndex(I);g.computeVertexNormals();
var o=new THREE.Mesh(g,mat);SUP.add(o)}
var cx=document.createElement("canvas");cx.width=cx.height=256;var c2=cx.getContext("2d");
c2.fillStyle="#1e9e4a";c2.fillRect(0,0,256,256);c2.fillStyle="#111";c2.beginPath();c2.moveTo(0,0);c2.lineTo(0,256);c2.lineTo(256,256);c2.fill();
c2.strokeStyle="#f2c230";c2.lineWidth=34;c2.beginPath();c2.moveTo(-10,-10);c2.lineTo(266,266);c2.stroke();
var tex=new THREE.CanvasTexture(cx);tex.encoding=THREE.sRGBEncoding;
sail([.9,2.0,0],[.9,6.3,0],[-2.5,2.0,0],.55,new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide,roughness:.75}));
sail([3.35,.95,0],[1.05,6.0,0],[.95,1.7,0],.4,new THREE.MeshStandardMaterial({color:0xf7f3ea,side:THREE.DoubleSide,roughness:.8}));
var L=[];function ln(a,b){L.push(a[0],a[1],a[2],b[0],b[1],b[2])}
var top=[.9,6.3,0];ln(top,[3.45,.86,0]);[1.4,-1.4].forEach(function(z){ln(top,[-3.2,.78,z]);ln(top,[.9,.75,z*1.3]);ln([.9,3.5,0],[.9,.75,z*1.3])});
var lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(L,3));SUP.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xe6edf6,transparent:true,opacity:.65})));
S.add(new THREE.HemisphereLight(0xcfe6ff,0x2a5b66,.9));
var key=new THREE.DirectionalLight(0xfff0dc,1.6);key.position.set(-6,8,9);S.add(key);
var rim=new THREE.DirectionalLight(0xffc98a,1.7);rim.position.set(2,2,-9);S.add(rim);
/* ---- layout, pose, render ---- */
var asp=1.7,yb=-.55;
function size(){
  var w=hero.clientWidth,h=hero.clientHeight;asp=w/h;
  R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.setSize(w,h,false);C.aspect=asp;
  var por=asp<1,vh=por?17.5:13.2,d=vh/(2*Math.tan(18*Math.PI/180)),ty=2.6,e=5.5*Math.PI/180;
  yb=por?-1.0:-.55;
  C.position.set(0,ty+d*Math.sin(e),d*Math.cos(e));C.lookAt(0,ty,0);
  C.setViewOffset(w,h,0,Math.round(h*(por?.13:.05)),w,h);C.updateProjectionMatrix();C.updateMatrixWorld();
  var v=new THREE.Vector3(0,0,-2000).project(C);hero.style.setProperty("--hz",((1-v.y)/2*100).toFixed(1)+"%");
}
function draw(t,mx,my){
  var yaw=yb+Math.sin(t*.35)*.4+(mx||0)*.3,cs=Math.cos(yaw),sn=Math.sin(yaw);
  function h(a,b){return H(a*cs+b*sn,-a*sn+b*cs,t)}
  var hb=h(3,0),hs=h(-3,0),hp=h(0,1.6),hq=h(0,-1.6);
  B.rotation.order="YZX";B.rotation.set(-Math.atan((hp-hq)/3.2)*.8,yaw,Math.atan((hb-hs)/6)*.8);
  B.position.y=(hb+hs+hp+hq)/4*.9-.12;
  U.t.value=t;U.yaw.value=yaw;R.render(S,C);
}
size();addEventListener("resize",function(){size();if(calm)draw(1.5,0,0)});
window.__draw=draw;if(calm)draw(1.5,0,0);
})();
