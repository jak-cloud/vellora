(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* sticky header shrink */
  var header = document.querySelector("header.site");
  function onScroll(){
    if(!header) return;
    if(window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  /* mobile menu */
  var burger = document.querySelector(".burger");
  var mobile = document.querySelector(".mobile");
  if(burger && mobile){
    burger.addEventListener("click", function(){
      var open = mobile.classList.toggle("open");
      document.body.style.overflow = open ? "hidden" : "";
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobile.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){
        mobile.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* scroll reveal */
  var revs = [].slice.call(document.querySelectorAll(".reveal"));
  if(reduce || !("IntersectionObserver" in window)){
    revs.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {threshold:0.14, rootMargin:"0px 0px -8% 0px"});
    revs.forEach(function(el){ io.observe(el); });
  }

  /* animated counters */
  function animateCount(el){
    var to = parseFloat(el.getAttribute("data-to"));
    var dec = (el.getAttribute("data-dec")|0);
    var dur = 1400, start = null;
    if(reduce){ el.textContent = to.toFixed(dec); return; }
    function tick(ts){
      if(start===null) start = ts;
      var p = Math.min((ts-start)/dur, 1);
      var eased = 1-Math.pow(1-p,3);
      el.textContent = (to*eased).toFixed(dec);
      if(p<1) requestAnimationFrame(tick);
      else el.textContent = to.toFixed(dec);
    }
    requestAnimationFrame(tick);
  }
  var counts = [].slice.call(document.querySelectorAll("[data-to]"));
  if(counts.length){
    if(reduce || !("IntersectionObserver" in window)){
      counts.forEach(animateCount);
    } else {
      var cio = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting){ animateCount(e.target); cio.unobserve(e.target); }
        });
      }, {threshold:0.6});
      counts.forEach(function(el){ cio.observe(el); });
    }
  }

  /* enquiry form (client-side only, sends nowhere) */
  var form = document.querySelector("form.enq");
  if(form){
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var ok = document.querySelector(".form-ok");
      form.style.display = "none";
      if(ok) ok.classList.add("show");
    });
  }

  /* footer year */
  var y = document.querySelector("[data-year]");
  if(y) y.textContent = new Date().getFullYear();
})();
