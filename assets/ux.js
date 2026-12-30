/* Surprise!! UX polish: progressive enhancement only. */
(function(){
"use strict";
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function icon(n){return window.SurpriseIcons?window.SurpriseIcons.icon(n):""}

/* Theme: persisted, system-aware, wipe from toggle */
function applyTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem("surprise_theme",t)}catch(e){}
 $$(".theme-btn").forEach(function(b){b.innerHTML=icon(t==="dark"?"sun":"moon");b.setAttribute("aria-label",t==="dark"?"Use light theme":"Use dark theme");b.dataset.tooltip=t==="dark"?"Light theme":"Dark theme"})}
function initTheme(){
 var saved=null;try{saved=localStorage.getItem("surprise_theme")}catch(e){}
 var t=saved||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
 document.documentElement.dataset.theme=t;
 var nav=$(".nav");if(!nav||$(".theme-btn"))return;
 var b=document.createElement("button");b.type="button";b.className="theme-btn";
 var menu=$("#menu-btn");nav.insertBefore(b,menu||null);
 applyTheme(t);
 b.addEventListener("click",function(e){
  var next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  document.documentElement.style.setProperty("--theme-x",e.clientX+"px");
  document.documentElement.style.setProperty("--theme-y",e.clientY+"px");
  if(document.startViewTransition&&!reduced){document.documentElement.classList.add("theme-wiping");
   document.startViewTransition(function(){applyTheme(next)}).finished.finally(function(){document.documentElement.classList.remove("theme-wiping")});
  }else applyTheme(next);
  pulse(b);
 });
}

/* Safe-triangle More menu */
function initNav(){
 var more=$(".nav-more");if(!more||more.dataset.navInit)return;more.dataset.navInit="1";
 var btn=$(".nav-more-btn",more),menu=$(".nav-submenu",more),timer=null,last=null;
 btn.setAttribute("aria-haspopup","true");btn.setAttribute("aria-expanded","false");
 function open(v){more.classList.toggle("open",v);btn.setAttribute("aria-expanded",v?"true":"false")}
 btn.addEventListener("click",function(e){e.stopPropagation();open(!more.classList.contains("open"))});
 $$("a",menu).forEach(function(a){a.addEventListener("click",function(){open(false)})});
 if(fine){
  more.addEventListener("mouseenter",function(){clearTimeout(timer);open(true)});
  more.addEventListener("mousemove",function(e){last={x:e.clientX,y:e.clientY}});
  more.addEventListener("mouseleave",function(e){
   /* Keep open briefly while pointer travels diagonally toward submenu. */
   var r=menu.getBoundingClientRect();
   var toward=e.clientY<r.bottom&&e.clientX>r.left-70&&e.clientX<r.right+20;
   clearTimeout(timer);timer=setTimeout(function(){if(!more.matches(":hover"))open(false)},toward?420:120);
  });
 }
 document.addEventListener("click",function(e){if(more.classList.contains("open")&&!more.contains(e.target))open(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&more.classList.contains("open")){open(false);btn.focus()}});
}

/* Toasts + check draw + decode */
function toast(text,type){
 var host=$(".ux-toasts");if(!host){host=document.createElement("div");host.className="ux-toasts";host.setAttribute("aria-live","polite");document.body.appendChild(host)}
 var el=document.createElement("div");el.className="ux-toast "+(type||"");
 el.innerHTML=(type==="success"?'<span class="ux-check-draw">'+icon("check-circle")+"</span>":icon(type==="error"?"x":"sparkles"))+"<span></span>";
 el.lastChild.textContent=text;host.appendChild(el);
 while(host.children.length>4)host.firstChild.remove();
 setTimeout(function(){el.style.opacity="0";setTimeout(function(){el.remove()},250)},4200);
 return el;
}
function decode(el){
 if(reduced||!el||el.dataset.decoded)return;el.dataset.decoded="1";
 var target=el.textContent,chars="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",i=0;
 var iv=setInterval(function(){i++;el.textContent=target.split("").map(function(c,j){return j<i*2||c===" "?c:chars[Math.floor(Math.random()*chars.length)]}).join("");
  if(i*2>=target.length){el.textContent=target;clearInterval(iv)}},28);
}
function pulse(el){if(!el||reduced)return;el.classList.remove("ux-pulse");void el.offsetWidth;el.classList.add("ux-pulse")}

/* Rolling numbers */
function roll(el){
 if(el.dataset.rolled)return;var raw=el.textContent.trim(),m=raw.match(/^([^\d]*)([\d,]+)(.*)$/);if(!m)return;
 var end=parseInt(m[2].replace(/,/g,""),10);if(!isFinite(end)||end>10000000)return;el.dataset.rolled="1";
 if(reduced)return;var start=performance.now();
 function frame(now){var p=Math.min(1,(now-start)/650),v=Math.round(end*(1-Math.pow(1-p,3)));
  el.textContent=m[1]+v.toLocaleString("en-NG")+m[3];if(p<1)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}

/* Reveal, carousel depth, avatar stack */
var revealIO=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("ux-in");revealIO.unobserve(e.target)}})},{threshold:0,rootMargin:"0px 0px -4% 0px"}):null;
function enhance(root){
 root=root||document;
 $$(".card,.step,.dash-row,.inbox-card,.my-card,.stat",root).forEach(function(el,i){
  if(el.classList.contains("ux-reveal"))return;el.classList.add("ux-reveal");el.style.setProperty("--ux-i",i%6);
 });
 if(revealIO){$$(".ux-reveal:not(.ux-in)",root).forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add("ux-in");else revealIO.observe(el)})}
 else $$(".ux-reveal",root).forEach(function(el){el.classList.add("ux-in")});
 ["featured-combos","featured-products","vendor-shops"].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.add("ux-carousel")});
 $$(".ux-carousel",root).forEach(function(car){
  if(car.dataset.depth)return;car.dataset.depth="1";
  function active(){var mid=car.scrollLeft+car.clientWidth/2,best=null,bd=1e9;
   Array.prototype.forEach.call(car.children,function(c){var d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;best=c}});
   Array.prototype.forEach.call(car.children,function(c){c.classList.toggle("ux-active",c===best)})}
  var ticking=false;car.addEventListener("scroll",function(){if(ticking)return;ticking=true;requestAnimationFrame(function(){ticking=false;active()})},{passive:true});active();
 });
 var names=$("#hero-vendor-names");
 if(names&&!$(".avatar-stack",names)){
  var vendors=$$("#vendor-shops .profile-name h3").map(function(h){return h.textContent.trim()});
  if(vendors.length){var s=document.createElement("span");s.className="avatar-stack";s.setAttribute("aria-label","Vendors: "+vendors.join(", "));
   s.innerHTML=vendors.slice(0,6).map(function(n){return '<span class="stack-av" title="'+n.replace(/"/g,"")+'">'+n.split(/\s+/).slice(0,2).map(function(w){return w[0]}).join("")+"</span>"}).join("");
   names.insertBefore(s,names.firstChild)}
 }
 $$(".stat .value,.profile-stats .num,.inbox-count",root).forEach(roll);
 initTabs(root);initHoldDelete(root);initSwipe(root);initTooltips(root);
}

/* Sliding tabs */
function initTabs(root){
 $$(".profile-tabs,.dash-tabs,.inbox-filters,.tabs",root).forEach(function(bar){
  if(bar.dataset.ink)return;bar.dataset.ink="1";bar.classList.add("ux-tabs");
  var ink=document.createElement("span");ink.className="ux-tab-ink";bar.appendChild(ink);
  function move(){var a=$(".active,[aria-selected='true'],[aria-pressed='true']",bar);
   if(!a){ink.style.width="0";return}ink.style.left=(a.offsetLeft+10)+"px";ink.style.width=Math.max(0,a.offsetWidth-20)+"px"}
  bar.addEventListener("click",function(){setTimeout(move,30)});window.addEventListener("resize",move);setTimeout(move,60);
 });
}

/* Hold-to-delete with keyboard hold alternative */
function initHoldDelete(root){
 $$("[data-modal='confirm-delete'],#card-delete-confirm",root).forEach(function(btn){
  if(btn.dataset.hold)return;btn.dataset.hold="1";btn.classList.add("hold-delete");
  if(!$(".hold-hint",btn)){var h=document.createElement("span");h.className="hold-hint";h.textContent="Press and hold to delete";btn.appendChild(h)}
  var start=0,raf=0,done=false;
  function tick(){var p=Math.min(1,(performance.now()-start)/900);btn.style.setProperty("--hold",p);
   if(p>=1){done=true;btn.click();reset()}else raf=requestAnimationFrame(tick)}
  function begin(e){if(done)return;start=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)}
  function reset(){cancelAnimationFrame(raf);btn.style.setProperty("--hold",0)}
  btn.addEventListener("click",function(e){if(!done){e.preventDefault();e.stopImmediatePropagation();pulse(btn)}done=false},true);
  btn.addEventListener("pointerdown",begin);["pointerup","pointerleave","pointercancel"].forEach(function(ev){btn.addEventListener(ev,reset)});
  btn.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&!e.repeat){e.preventDefault();begin()}});
  btn.addEventListener("keyup",function(e){if(e.key==="Enter"||e.key===" ")reset()});
 });
}

/* Swipe rows: reveal existing actions, never auto-delete */
function initSwipe(root){
 if(fine)return;
 $$(".dash-row,.inbox-card,.my-card",root).forEach(function(row){
  if(row.dataset.swipe)return;row.dataset.swipe="1";row.classList.add("swipe-row");
  var x=null;
  row.addEventListener("touchstart",function(e){x=e.touches[0].clientX},{passive:true});
  row.addEventListener("touchend",function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x;
   if(dx<-45)row.classList.add("swiped");if(dx>35)row.classList.remove("swiped");x=null},{passive:true});
 });
}

/* Tooltips: first delay, then instant */
var tipSeen=false,tipEl=null,tipTimer=null;
function initTooltips(root){
 $$("button[aria-label],a[aria-label],[data-tooltip]",root).forEach(function(el){
  if(el.dataset.tip)return;var label=el.dataset.tooltip||el.getAttribute("aria-label");if(!label||label.length>42)return;el.dataset.tip="1";
  function show(){if(!fine)return;if(!tipEl){tipEl=document.createElement("div");tipEl.className="ux-tip";document.body.appendChild(tipEl)}
   var r=el.getBoundingClientRect();tipEl.textContent=label;tipEl.style.left=Math.max(76,Math.min(innerWidth-76,r.left+r.width/2))+"px";tipEl.style.top=(r.bottom+8)+"px";
   tipTimer=setTimeout(function(){tipEl.classList.add("show");tipSeen=true},tipSeen?0:550)}
  function hide(){clearTimeout(tipTimer);if(tipEl)tipEl.classList.remove("show")}
  el.addEventListener("mouseenter",show);el.addEventListener("mouseleave",hide);
  el.addEventListener("click",hide);el.addEventListener("blur",hide);
 });
}

/* Copy/share/order/reaction pulse + icon swap */
document.addEventListener("click",function(e){
 var el=e.target.closest("button,a");if(!el)return;
 var text=(el.textContent||"").toLowerCase();
 if(/copy|share|order|whatsapp|reaction|love it|touched|laugh|thankful|keep|save/.test(text)||el.hasAttribute("data-reaction"))pulse(el);
 if(/copy/.test(text)){
  var old=el.innerHTML;el.classList.add("ux-swapping");
  setTimeout(function(){el.innerHTML=icon("check")+"Copied";el.classList.remove("ux-swapping");
   setTimeout(function(){el.innerHTML=old},1600)},180);
 }
 var card=e.target.closest(".card,.hero-mosaic-item");
 if(card){var img=$("img",card);if(img&&document.startViewTransition)img.classList.add("ux-shared")}
 /* Origin-aware modal */
 var r=el.getBoundingClientRect();
 document.documentElement.style.setProperty("--ux-origin-x",(r.left+r.width/2)+"px");
 setTimeout(function(){$$(".dash-modal").forEach(function(m){var mr=m.getBoundingClientRect();
  m.style.setProperty("--ux-origin",((r.left+r.width/2-mr.left)/mr.width*100)+"% "+((r.top+r.height/2-mr.top)/mr.height*100)+"%")})},30);
},true);

/* Notices -> toast stack, success decode/check, error shake */
var seenNotices=new WeakSet();
function watchNotices(){
 $$(".notice.success,.notice.error,[role='alert']").forEach(function(n){
  if(n.classList.contains("no-toast")){seenNotices.add(n);return}
  if(seenNotices.has(n)||!n.textContent.trim())return;seenNotices.add(n);
  var type=n.classList.contains("error")||n.getAttribute("role")==="alert"?"error":"success";
  toast(n.textContent.trim().slice(0,180),type);
  if(type==="error"){n.classList.add("ux-shake");var f=$("input,textarea,select",n.closest("form")||document);if(f)f.classList.add("ux-shake")}
  else decode($("strong",n)||n);
 });
}
document.addEventListener("invalid",function(e){e.target.classList.add("ux-touched","ux-shake");
 setTimeout(function(){e.target.classList.remove("ux-shake")},500)},true);

/* Menu icon swap */
function initMenuIcon(){
 var btn=$("#menu-btn"),nav=$("#nav-links");if(!btn||!nav||btn.dataset.menuInit)return;btn.dataset.menuInit="1";
 function sync(){var open=nav.classList.contains("open");
  btn.innerHTML=icon(open?"x":"menu")+(open?"Close":"Menu");btn.setAttribute("aria-label",open?"Close menu":"Open menu")}
 btn.addEventListener("click",function(){btn.classList.add("ux-swapping");setTimeout(function(){sync();btn.classList.remove("ux-swapping")},140)});
 sync();
}

function boot(){initTheme();initNav();initMenuIcon();enhance(document);$$(".notice.success,.notice.error,[role='alert']").forEach(function(n){seenNotices.add(n)});
 var pending=false;
 var mo=new MutationObserver(function(){
  if(pending)return;pending=true;
  requestAnimationFrame(function(){pending=false;enhance(document);watchNotices();initTheme();initNav();initMenuIcon()});
 });
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.SurpriseUX={toast:toast,pulse:pulse,decode:decode,enhance:enhance};
})();
