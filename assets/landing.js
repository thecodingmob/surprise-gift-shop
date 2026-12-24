// Surprise!! landing page motion: scroll reveals, chat loop, gift burst, parallax.
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll-triggered reveals + journey path drawing
  var targets = document.querySelectorAll(".reveal, #journey");
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  // WhatsApp chat mockup loop (sample conversation)
  var bubbles = Array.prototype.slice.call(document.querySelectorAll("[data-chat]"));
  var typing = document.getElementById("chat-typing");
  var status = document.getElementById("chat-status");
  if (bubbles.length) {
    if (reduced) {
      bubbles.forEach(function (b) { b.classList.add("show"); });
      if (typing) typing.classList.remove("show");
    } else {
      var timers = [];
      function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
      function playChat() {
        timers.forEach(clearTimeout); timers = [];
        bubbles.forEach(function (b) { b.classList.remove("show"); });
        if (typing) typing.classList.remove("show");
        var t = 500;
        bubbles.forEach(function (bubble, i) {
          var isThem = bubble.classList.contains("them");
          if (isThem && typing) {
            later(function () {
              typing.classList.add("show");
              if (status) status.textContent = "typing…";
            }, t);
            t += 1100;
          }
          later(function () {
            if (typing) typing.classList.remove("show");
            if (status) status.textContent = "online";
            bubble.classList.add("show");
          }, t);
          t += i === bubbles.length - 1 ? 4200 : 1500;
        });
        later(playChat, t);
      }
      // Start when the phone scrolls into view; fall back to immediate.
      var phone = document.querySelector(".phone");
      if (phone && "IntersectionObserver" in window) {
        var started = false;
        var pio = new IntersectionObserver(function (entries) {
          if (entries[0].isIntersecting && !started) { started = true; playChat(); pio.disconnect(); }
        }, { threshold: 0.3 });
        pio.observe(phone);
        // Safety: if it never intersects (odd layout), still show the chat.
        setTimeout(function () { if (!started) { started = true; playChat(); } }, 6000);
      } else {
        playChat();
      }
    }
  }

  // Tap the gift: lid burst + confetti explosion
  var stage = document.getElementById("gift-stage");
  var tap = document.getElementById("gift-tap");
  if (stage && tap) {
    tap.addEventListener("click", function () {
      if (reduced) return;
      stage.classList.remove("burst");
      void stage.offsetWidth; // restart animation
      stage.classList.add("burst");
      var colors = ["#C4577A", "#A83E63", "#C9A24B", "#E9A9BE", "#D9C6E3"];
      for (var i = 0; i < 26; i++) {
        var piece = document.createElement("span");
        var angle = Math.random() * Math.PI * 2;
        var dist = 90 + Math.random() * 150;
        piece.style.cssText =
          "position:absolute;left:50%;top:42%;width:8px;height:13px;border-radius:2px;pointer-events:none;z-index:3;" +
          "background:" + colors[i % colors.length] + ";" +
          "transition:transform .95s cubic-bezier(.15,.8,.35,1),opacity .95s ease;";
        stage.appendChild(piece);
        (function (el, a, d) {
          requestAnimationFrame(function () {
            el.style.transform = "translate(" + Math.cos(a) * d + "px," + (Math.sin(a) * d + 130) + "px) rotate(" + (Math.random() * 640 - 320) + "deg)";
            el.style.opacity = "0";
          });
          setTimeout(function () { el.remove(); }, 1050);
        })(piece, angle, dist);
      }
      setTimeout(function () { stage.classList.remove("burst"); }, 950);
    });
  }

  // Gentle parallax on floating chips (fine pointers only)
  if (!reduced && stage && window.matchMedia("(pointer: fine)").matches) {
    var chips = stage.querySelectorAll(".float-chip");
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      chips.forEach(function (chip, i) {
        var depth = 8 + i * 6;
        chip.style.translate = (-x * depth) + "px " + (-y * depth) + "px";
      });
    });
    stage.addEventListener("pointerleave", function () {
      chips.forEach(function (chip) { chip.style.translate = ""; });
    });
  }
})();
