(function(){
 var d=document,root=d.documentElement;
 root.classList.add("js");
 var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;

 /* headline: word-by-word */
 d.querySelectorAll(".hero h1").forEach(function(h){
  var t=h.textContent.trim().split(/\s+/);h.textContent="";
  t.forEach(function(w,i){
   var s=d.createElement("span");s.className="w";s.style.setProperty("--i",i);s.textContent=w;h.appendChild(s);
   if(i<t.length-1)h.appendChild(d.createTextNode(" "));
  });
 });

 /* scroll reveals (replay when the page changes) */
 var sel=".block .wrap>h2,.block .wrap>p,.split>div>h2,.split>div>p,.split>div>.btn,.card,.values li,.ways>*,.contact form,.marquee";
 var els=d.querySelectorAll(sel);
 els.forEach(function(e){
  e.classList.add("reveal");
  var i=Array.prototype.indexOf.call(e.parentNode.children,e);
  e.style.setProperty("--d",Math.min(i,5));
 });
 var io="IntersectionObserver" in window?new IntersectionObserver(function(es){
  es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}});
 },{threshold:.12,rootMargin:"0px 0px -6% 0px"}):null;
 function watch(){els.forEach(function(e){if(io)io.observe(e);else e.classList.add("in")})}
 watch();
 addEventListener("hashchange",function(){
  els.forEach(function(e){e.classList.remove("in");if(io)io.unobserve(e)});
  setTimeout(watch,30);
 });

 /* floating buttons */
 var wa=d.querySelector('a[href^="https://wa.me"]');
 if(wa){
  var a=d.createElement("a");a.id="wa";a.className="fab";a.href=wa.href;a.target="_blank";a.rel="noopener";
  a.setAttribute("aria-label","Chat with us on WhatsApp");
  a.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.7 7.1L3 21l1.9-6.1A8 8 0 1 1 21 12z"/></svg>';
  d.body.appendChild(a);
 }
 var tp=d.createElement("button");tp.id="top";tp.className="fab";tp.type="button";tp.setAttribute("aria-label","Back to top");tp.textContent="\u2191";
 tp.addEventListener("click",function(){scrollTo({top:0,behavior:rm?"auto":"smooth"})});
 d.body.appendChild(tp);

 /* header: glass + progress line */
 var hd=d.querySelector("header"),pg=d.createElement("div");pg.id="prog";hd.appendChild(pg);
 var busy=false;
 function onScroll(){
  if(busy)return;busy=true;
  requestAnimationFrame(function(){
   var y=scrollY,h=root.scrollHeight-innerHeight;
   hd.classList.toggle("scrolled",y>20);
   pg.style.transform="scaleX("+(h>0?Math.min(y/h,1):0)+")";
   tp.classList.toggle("show",y>600);
   busy=false;
  });
 }
 addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);onScroll();

 /* card tilt (mouse only) */
 if(!rm&&matchMedia("(hover:hover) and (pointer:fine)").matches){
  d.querySelectorAll("a.card,article.card").forEach(function(c){
   c.addEventListener("pointermove",function(e){
    var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.setProperty("--ry",(x*8)+"deg");c.style.setProperty("--rx",(-y*8)+"deg");
   });
   c.addEventListener("pointerleave",function(){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")});
  });
 }
})();

(function(){
 var nav=document.getElementById("nav"),btn=document.getElementById("menu");
 if(btn&&nav){btn.addEventListener("click",function(){var o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o)});}
 var f=document.getElementById("f");
 if(!f)return;
 var m=document.getElementById("m"),c=document.getElementById("c"),note=document.getElementById("note");
 m.addEventListener("input",function(){c.textContent=m.value.length});
 f.addEventListener("submit",function(ev){
  ev.preventDefault();
  if(!f.checkValidity()){note.textContent="Please complete every field, using a valid email address.";f.reportValidity();return}
  var body="Name: "+f.name.value+"\nEmail: "+f.email.value+"\nPhone: "+f.phone.value+"\n\n"+f.message.value;
  var url="mailto:hello@Bizhelpa.co.za?subject="+encodeURIComponent("Website enquiry: "+f.service.value)+"&body="+encodeURIComponent(body);
  note.textContent="Your email app will open with your message ready to send.";
  window.location.href=url;
 });
})();
