// Surprise!! Occasion Cards Shuffle.
// Pick an occasion, pick who it is for (Friends, Lovers, Tech Bro,
// Family, Others), shuffle greeting card designs, flip to read the
// inside message, then order the suggested gift combo on WhatsApp.
// Prices are never invented: combos show "Get price on WhatsApp".
(function () {
  "use strict";

  var OCCASIONS = [
    { id: "christmas", label: "Christmas", emoji: "🎄", featured: true },
    { id: "birthday", label: "Birthday", emoji: "🎂" },
    { id: "anniversary", label: "Anniversary", emoji: "💞" },
    { id: "new-year", label: "New Year", emoji: "🎆" },
    { id: "congratulations", label: "Congratulations", emoji: "🏆" },
    { id: "thank-you", label: "Thank You", emoji: "🙏" },
    { id: "just-because", label: "Just Because", emoji: "💌" }
  ];
  var GROUPS = [
    { id: "friends", label: "Friends", emoji: "🤝",
      ids: ["p03","p16","p17","p20","p25","p27","p28","p10","p11","p19"],
      keywords: ["beanie","tumbler","sunglasses","spray","patches","fan"],
      comboNames: ["My Person Mix", "Squad Surprise", "Friendship Combo", "No Wahala Mix"] },
    { id: "lovers", label: "Lovers", emoji: "❤️",
      ids: ["p34","p44","p32","p39","p07","p01","p37","p42","p33"],
      keywords: ["teddy","handbag","perfume","bracelet","panda"],
      comboNames: ["All My Heart", "Big Love Mix", "Sweetheart Surprise", "For You Only"] },
    { id: "tech-bro", label: "Tech Bro", emoji: "🎧",
      ids: ["p23","p24","p21","p41","p18","p29","p16"],
      keywords: ["smartwatch","ring light","turbo","flask","fan","tumbler"],
      comboNames: ["Big Man Gadgets", "No Lag Combo", "Creator Pack", "Tech Bro Special"] },
    { id: "family", label: "Family", emoji: "🏠",
      ids: ["p35","p41","p40","p43","p33","p38","p42","p09","p15"],
      keywords: ["luggage","flask","blender","teddy","panda","spray"],
      comboNames: ["Home Sweet Home", "Family Love Pack", "Heart of Home", "For The House"] },
    { id: "others", label: "Others", emoji: "🎁",
      ids: ["p42","p09","p01","p28","p08","p20","p17","p13"],
      keywords: ["teddy","spray","bracelet","beanie","patches","tumbler"],
      comboNames: ["Sweet and Simple", "Little Things", "Warm Wishes Mix", "Thoughtful Pick"] }
  ];

  var PALETTES = [
    { bg: "#1E5B3A", ink: "#FFFFFF", accent: "#C9A24B", soft: "#EAF4EE" },
    { bg: "#2B1B2E", ink: "#FFFFFF", accent: "#C4577A", soft: "#F6DDE6" },
    { bg: "#C4577A", ink: "#FFFFFF", accent: "#FFD9E4", soft: "#FDF0F4" },
    { bg: "#FAF7F5", ink: "#2B1B2E", accent: "#A83E63", soft: "#FFFFFF" },
    { bg: "#705C2A", ink: "#FFFFFF", accent: "#F3D98B", soft: "#F7F0DC" },
    { bg: "#7A1F2B", ink: "#FFFFFF", accent: "#C9A24B", soft: "#F9E8EA" }
  ];
  var MOTIFS = {
    "christmas": ["🎄", "❄️", "🎁", "✨"],
    "birthday": ["🎂", "🎈", "🎉", "🧁"],
    "anniversary": ["💞", "🥂", "🌹", "💍"],
    "new-year": ["🎆", "🥂", "✨", "🎇"],
    "congratulations": ["🏆", "🎉", "⭐", "🥂"],
    "thank-you": ["🙏", "💐", "🤍", "✨"],
    "just-because": ["💌", "🌸", "🎁", "☀️"]
  };

  // Explicit card library: [headline, inside message].
  // Christmas and Birthday carry 4 variants per group.
  var LIBRARY = {
    "christmas": {
      "friends": [
        ["Merry Christmas, my person", "Another Christmas, same solid friend. Thank you for always showing up. May your season be soft, your plate be full, and your joy be plenty."],
        ["Christmas no go dull with you", "To the friend who makes every gathering better, Merry Christmas. More laughter, more wins, and more memories together in the new year."],
        ["Season greetings, bestie", "Wishing you a Christmas as warm as your heart and as bright as your smile. Enjoy every bit of this season, you deserve it."],
        ["Merry Christmas, partner in crime", "From small small plans to big dreams, we don try. This Christmas, rest well, chop well, and shine well. I dey root for you always."]
      ],
      "lovers": [
        ["All I want this Christmas is you", "Forget the lights and the music for a second. You are the best part of my season, today and always. Merry Christmas, my love."],
        ["Merry Christmas, my heartbeat", "Every Christmas wish I ever made somehow looks like you. Thank you for loving me the way you do. Here is to us, this season and beyond."],
        ["You make Christmas feel like home", "Wherever you are, that is where my celebration is. Merry Christmas to the one who holds my heart gently and completely."],
        ["My favourite gift is you", "No box can contain what you mean to me. Wishing you a Christmas filled with the same warmth you give me every single day."]
      ],
      "tech-bro": [
        ["Merry Christmas, big man", "May your gadgets never lag, your battery never die at 1 percent, and your ideas always compile on the first try. Enjoy your Christmas, boss."],
        ["Season greetings, tech bro", "Wishing you fast internet, zero bugs, and a holiday with no emergency calls. Rest that brain, you have earned it. Merry Christmas."],
        ["Merry Christmas, code wizard", "May your Christmas be bug free and your new year deploy without errors. More wins, more gadgets, more soft life."],
        ["Christmas mode: activated", "Time to log off small and enjoy. Merry Christmas to the one who fixes everything. This season, let life fix something sweet for you too."]
      ],
      "family": [
        ["Merry Christmas to the heart of home", "Home is not a place, it is you people. Thank you for every prayer, every meal, and every sacrifice. May this Christmas return love to you in full."],
        ["Season greetings, dear family", "Wishing our home peace, good health, and plenty laughter this Christmas. May we gather like this for many more years."],
        ["Merry Christmas, my first team", "Before the world knew my name, you believed in me. This Christmas, I celebrate you. Thank you for being my foundation."],
        ["Home for Christmas, always", "Distance means nothing when family means everything. Sending you all my love this Christmas, wherever you are reading this."]
      ],
      "others": [
        ["Season's greetings and warm wishes", "Wishing you a peaceful Christmas and a joyful new year. May the season bring you rest, good news, and reasons to smile."],
        ["Merry Christmas to you", "May your Christmas be filled with warmth, kindness, and the company of people who appreciate you. Warm wishes from my heart."],
        ["Warm wishes this Christmas", "Thank you for being part of this year. Wishing you health, happiness, and a beautiful start to the new year."],
        ["Joy to you this season", "May the light of Christmas find you wherever you are. Have a wonderful celebration and a blessed new year ahead."]
      ]
    },
    "birthday": {
      "friends": [
        ["Happy birthday, my person", "Another year of you being the realest friend anybody could ask for. May this new age bring you soft life, big wins, and zero stress."],
        ["Birthday blessings, bestie", "Today we celebrate the one who never misses. Enjoy your day to the fullest, you have earned every bit of the love coming your way."],
        ["Happy birthday, partner in crime", "From laughter to late night gist, life is better with you in it. Cheers to more adventures and bigger blessings this year."],
        ["Your day don reach", "Happy birthday to a friend who is family by choice. May your cake be sweet and your year be even sweeter."]
      ],
      "lovers": [
        ["Happy birthday, my love", "The day you were born, my favourite story began. Thank you for being my calm, my joy, and my home. I celebrate you today and always."],
        ["Birthday blessings, heartbeat", "Wishing the love of my life a year as beautiful as your heart. May every dream you whispered come true, one by one."],
        ["Happy birthday to my everything", "You make ordinary days feel special, so today we go all out for you. I love you more with every year."],
        ["Another year of loving you", "Happy birthday, sweetheart. May this year hold you gently and reward you richly. I will be right beside you for all of it."]
      ],
      "tech-bro": [
        ["Happy birthday, big man", "New age, new level. May your code ship clean, your deals close fast, and your gadgets upgrade themselves. Enjoy your day, boss."],
        ["Birthday blessings, tech bro", "Version update successful. Wishing you a year with zero downtime, plenty bandwidth, and blessings loading every day."],
        ["Happy birthday, code wizard", "May this year bring you big bags, bigger ideas, and rest when you need it. Keep building, we dey see you."],
        ["Level up, my guy", "Happy birthday to the one who solves every problem. This year, may life solve a few sweet ones for you too."]
      ],
      "family": [
        ["Happy birthday to our pillar", "Thank you for holding this family together with love and strength. May your new year return every sacrifice as blessing. We love you."],
        ["Birthday blessings, dear one", "Wishing you good health, long life, and laughter that fills the house. Happy birthday from all of us who love you."],
        ["Happy birthday, heart of home", "Your love built this home. Today we celebrate you and pray this year is gentle and generous with you."],
        ["Many happy returns", "May your days be long, your heart be light, and your table always full. Happy birthday, we are grateful for you."]
      ],
      "others": [
        ["Happy birthday to you", "Wishing you a wonderful birthday and a year filled with good health, favour, and pleasant surprises. Enjoy your day."],
        ["Birthday wishes, warmly", "May this new year of your life bring you closer to everything you have been hoping for. Happy birthday."],
        ["Cheers to your new age", "Wishing you joy today and blessings all year long. Have a beautiful celebration."],
        ["Happy birthday, enjoy your day", "May your year ahead be bright, peaceful, and full of good news. Warm birthday wishes to you."]
      ]
    }
  };

  // Other occasions: 3 variants per group, composed from occasion
  // greetings and group-specific lines so every card stays personal.
  var OTHER = {
    "anniversary": {
      greet: ["Happy anniversary", "Cheers to another year", "Love, still going strong"],
      body: [
        "Another year of choosing each other, and it still looks good on you. Wishing you many more years of love and laughter.",
        "Your story keeps getting sweeter. May this new chapter bring you deeper love and bigger dreams together.",
        "Years pass, but the spark is still there. Congratulations on another beautiful year together."
      ],
      groupLine: {
        "friends": "We have watched this love story from the front row and we are proud of you both.",
        "lovers": "Every year with you is my favourite year. Thank you for loving me so well.",
        "tech-bro": "No bugs in this love story, just smooth running year after year. Respect, big man.",
        "family": "Your union is a blessing to this whole family. We celebrate you today.",
        "others": "Wishing you continued happiness and many more celebrations together."
      }
    },
    "new-year": {
      greet: ["Happy New Year", "Welcome to your year", "New year, new blessings"],
      body: [
        "May this year open doors you did not even knock on. Good health, favour, and soft life all the way.",
        "Fresh page, fresh grace. Wishing you a year of answered prayers and pleasant surprises.",
        "Step into this year with confidence. Everything you planted will start to show."
      ],
      groupLine: {
        "friends": "My person, this year we go again, bigger and better. No dulling.",
        "lovers": "Another year to love you louder. Let us make it our best one yet.",
        "tech-bro": "New year, new builds, new bags. May your ideas ship and your wins stack.",
        "family": "May our home know peace and plenty this year. We move together.",
        "others": "Warm wishes for a healthy, happy, and prosperous year ahead."
      }
    },
    "congratulations": {
      greet: ["Congratulations", "You did it", "Big win energy"],
      body: [
        "All that hard work finally showed. This win is well deserved, enjoy every moment of it.",
        "From dreaming it to doing it. We are so proud of you, and this is only the beginning.",
        "Grace plus effort equals this moment. Congratulations on a job excellently done."
      ],
      groupLine: {
        "friends": "My person don make am. I always knew you had it in you.",
        "lovers": "Watching you win is my favourite thing. I am proud of you, my love.",
        "tech-bro": "Shipped it. Big man moves only. More wins loading.",
        "family": "You have made this family proud. We celebrate you with full chest.",
        "others": "Wishing you even greater success in all that comes next."
      }
    },
    "thank-you": {
      greet: ["Thank you so much", "Grateful for you", "You are appreciated"],
      body: [
        "Words are small compared to what you did, but thank you. Your kindness will not be forgotten.",
        "You showed up when it mattered, and that means everything. Thank you from my heart.",
        "Some people make life lighter just by being in it. You are one of them. Thank you."
      ],
      groupLine: {
        "friends": "Real friends are rare. Thank you for being one of the realest.",
        "lovers": "Thank you for loving me in big and small ways, every single day.",
        "tech-bro": "You came through like premium support. Thank you, boss.",
        "family": "Thank you for every sacrifice nobody saw. We see you, and we love you.",
        "others": "Your kindness is deeply appreciated. Thank you once again."
      }
    },
    "just-because": {
      greet: ["Just because", "Thinking of you", "A small surprise for you"],
      body: [
        "No occasion, no reason. You crossed my mind and I wanted you to smile today.",
        "Sometimes the best surprises have no date attached. This one is simply for you.",
        "Consider this a small reminder that you are loved, valued, and doing great."
      ],
      groupLine: {
        "friends": "My person, just checking in with love. You matter to me.",
        "lovers": "No special day needed to celebrate you. You are special every day.",
        "tech-bro": "Small package, big respect. Keep going, big man.",
        "family": "Just sending love home, because family is everything.",
        "others": "Warm wishes, simply because you deserve them."
      }
    }
  };

  function buildLibrary() {
    var lib = JSON.parse(JSON.stringify(LIBRARY));
    Object.keys(OTHER).forEach(function (occ) {
      lib[occ] = {};
      GROUPS.forEach(function (g) {
        lib[occ][g.id] = OTHER[occ].greet.map(function (head, i) {
          var suffix = g.id === "friends" ? ", my person" :
            g.id === "lovers" ? ", my love" :
            g.id === "tech-bro" ? ", big man" :
            g.id === "family" ? ", dear family" : "";
          return [head + suffix, OTHER[occ].body[i] + " " + OTHER[occ].groupLine[g.id]];
        });
      });
    });
    return lib;
  }
  var CARDS = buildLibrary();

  function occasionById(id) {
    return OCCASIONS.filter(function (o) { return o.id === id; })[0] || OCCASIONS[0];
  }
  function groupById(id) {
    return GROUPS.filter(function (g) { return g.id === id; })[0] || GROUPS[0];
  }
  function poolFor(group, products) {
    var all = (products || []).slice();
    var pool = all.filter(function (p) { return group.ids.indexOf(String(p.id)) !== -1; });
    if (pool.length < 4) {
      var extra = all.filter(function (p) {
        if (pool.indexOf(p) !== -1) return false;
        var hay = (String(p.name || "") + " " + String(p.category || "")).toLowerCase();
        return group.keywords.some(function (k) { return hay.indexOf(k) !== -1; });
      });
      pool = pool.concat(extra);
    }
    if (pool.length < 4) pool = pool.concat(all.filter(function (p) { return pool.indexOf(p) === -1; }));
    return pool;
  }
  function pickCombo(group, products, rand) {
    rand = rand || Math.random;
    var pool = poolFor(group, products).slice();
    var count = Math.min(pool.length, rand() < 0.5 ? 3 : 4);
    var picked = [];
    while (picked.length < count && pool.length) {
      var idx = Math.floor(rand() * pool.length);
      picked.push(pool.splice(idx, 1)[0]);
    }
    return {
      name: group.comboNames[Math.floor(rand() * group.comboNames.length)],
      items: picked
    };
  }
  function drawCard(occasionId, groupId, products, opts) {
    opts = opts || {};
    var rand = opts.rand || Math.random;
    var occ = occasionById(occasionId);
    var group = groupById(groupId);
    var variants = CARDS[occ.id][group.id];
    var idx = Math.floor(rand() * variants.length);
    if (opts.avoidIndex != null && variants.length > 1) {
      while (idx === opts.avoidIndex) idx = Math.floor(rand() * variants.length);
    }
    var designIdx = opts.lockDesign && opts.current ? opts.current.designIndex : idx;
    var messageIdx = idx;
    var palette = PALETTES[designIdx % PALETTES.length];
    var motif = MOTIFS[occ.id][designIdx % MOTIFS[occ.id].length];
    return {
      occasion: occ, group: group,
      designIndex: designIdx, messageIndex: messageIdx,
      headline: variants[designIdx][0],
      message: variants[messageIdx][1],
      palette: palette, motif: motif,
      combo: pickCombo(group, products, rand)
    };
  }

  var logic = {
    OCCASIONS: OCCASIONS, GROUPS: GROUPS, CARDS: CARDS,
    PALETTES: PALETTES, MOTIFS: MOTIFS,
    occasionById: occasionById, groupById: groupById,
    poolFor: poolFor, pickCombo: pickCombo, drawCard: drawCard
  };
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof window !== "undefined") window.CardsLogic = logic;
  if (typeof document === "undefined") return;

  // ---- Page UI ----
  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    if (!S) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var params = new URLSearchParams(location.search);
    var state = {
      occasion: occasionById(params.get("occasion") || "christmas").id,
      group: groupById(params.get("group") || "friends").id,
      card: null, flipped: false, lockDesign: false, data: null, shuffling: false
    };
    var $ = function (id) { return document.getElementById(id); };

    function chipRow(el, items, activeId, onPick) {
      el.innerHTML = items.map(function (item) {
        return '<button type="button" class="type-chip' + (item.id === activeId ? " active" : "") +
          '" data-id="' + item.id + '" aria-pressed="' + (item.id === activeId) + '">' +
          '<span class="chip-emoji" aria-hidden="true">' + item.emoji + "</span>" + S.esc(item.label) +
          (item.featured ? ' <span class="featured-tag">Featured</span>' : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () { onPick(btn.getAttribute("data-id")); });
      });
    }
    function renderChips() {
      chipRow($("occasion-chips"), OCCASIONS, state.occasion, function (id) {
        state.occasion = id; state.flipped = false; renderChips(); draw(true); updateSnow();
      });
      chipRow($("group-chips"), GROUPS, state.group, function (id) {
        state.group = id; state.flipped = false; renderChips(); draw(true);
      });
    }
    function vendorFor(card) {
      if (!state.data || !card.combo.items.length) return null;
      return S.vendorById(state.data, card.combo.items[0].vendorId);
    }
    function orderLink(card) {
      var vendor = vendorFor(card);
      var names = card.combo.items.map(function (p) { return p.name; }).join(", ");
      var msg = "Hello Surprise!! I shuffled an occasion card and want to order the suggested combo.\n" +
        "Occasion: " + card.occasion.label + "\n" +
        "For: " + card.group.label + "\n" +
        "Card: " + card.headline + "\n" +
        "Message inside: " + card.message + "\n" +
        "Combo: " + card.combo.name + " (" + names + ")" +
        (vendor ? " from " + vendor.name : "") +
        "\nPlease send me the price and delivery details.\nRecipient city/area: ";
      return S.waLink(vendor && vendor.whatsapp ? vendor.whatsapp : S.DEFAULT_WA, msg);
    }
    function renderCard() {
      var card = state.card;
      if (!card) return;
      var p = card.palette;
      var front = $("card-front"), inside = $("card-inside");
      front.style.background = "linear-gradient(150deg," + p.bg + "," + p.bg + "E6)";
      front.style.color = p.ink;
      inside.style.background = p.soft;
      $("card-motif").textContent = card.motif;
      $("card-occasion").textContent = card.occasion.label + " card · for " + card.group.label;
      $("card-headline").textContent = card.headline;
      $("card-inside-headline").textContent = card.headline;
      $("card-message").textContent = card.message;
      $("card-flip").classList.toggle("flipped", state.flipped);
      $("flip-btn").textContent = state.flipped ? "See card front" : "Flip to read inside";
      var vendor = vendorFor(card);
      $("combo-name").textContent = card.combo.name;
      $("combo-vendor").innerHTML = vendor ?
        'Suggested combo by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + S.esc(vendor.name) + "</a>" :
        "Suggested gift combo";
      $("combo-items").innerHTML = card.combo.items.map(function (item) {
        var src = S.imgSrc(item);
        return '<div class="combo-item">' +
          (src ? '<img src="' + src + '" alt="' + S.esc(item.name) + '" loading="lazy">' : '<div class="combo-item-art" aria-hidden="true">🎁</div>') +
          "<span>" + S.esc(item.name) + "</span></div>";
      }).join("");
      $("order-btn").href = orderLink(card);
      $("lock-btn").textContent = state.lockDesign ? "Design locked 🔒" : "Lock this design";
      $("lock-btn").setAttribute("aria-pressed", state.lockDesign ? "true" : "false");
    }
    function draw(fresh) {
      if (!state.data) return;
      state.card = drawCard(state.occasion, state.group, state.data.products, {
        avoidIndex: !fresh && state.card ? state.card.messageIndex : null,
        lockDesign: state.lockDesign && !fresh,
        current: state.card
      });
      renderCard();
    }
    function confetti() {
      if (reduced) return;
      var layer = $("confetti-layer");
      var colours = ["#C4577A", "#C9A24B", "#1E5B3A", "#2B1B2E", "#D14E78"];
      for (var i = 0; i < 36; i++) {
        var bit = document.createElement("span");
        bit.className = "confetti-bit";
        bit.style.left = (8 + Math.random() * 84) + "%";
        bit.style.background = colours[i % colours.length];
        bit.style.animationDelay = (Math.random() * 0.25) + "s";
        bit.style.transform = "rotate(" + Math.floor(Math.random() * 360) + "deg)";
        layer.appendChild(bit);
        (function (b) { setTimeout(function () { b.remove(); }, 1800); })(bit);
      }
    }
    function shuffle() {
      if (state.shuffling || !state.data) return;
      if (reduced) { draw(false); return; }
      state.shuffling = true;
      state.flipped = false;
      var stage = $("card-stage");
      stage.classList.add("shuffling");
      var variants = CARDS[state.occasion][state.group];
      var ticks = 0;
      var timer = setInterval(function () {
        ticks++;
        var v = variants[Math.floor(Math.random() * variants.length)];
        $("card-headline").textContent = v[0];
        $("card-motif").textContent = MOTIFS[state.occasion][Math.floor(Math.random() * MOTIFS[state.occasion].length)];
        if (ticks >= 9) {
          clearInterval(timer);
          stage.classList.remove("shuffling");
          state.shuffling = false;
          draw(false);
          confetti();
        }
      }, 95);
    }
    function status(text) { $("card-status").textContent = text; }
    function copyText(text, done) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { status("Copy failed, long-press to copy."); });
      } else status("Copy is not supported on this browser.");
    }
    function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
      var words = text.split(" "), line = "", yy = y;
      words.forEach(function (word) {
        var test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          ctx.fillText(line, x, yy); line = word; yy += lineHeight;
        } else line = test;
      });
      if (line) { ctx.fillText(line, x, yy); yy += lineHeight; }
      return yy;
    }
    function downloadPng() {
      var card = state.card;
      if (!card) return;
      var canvas = document.createElement("canvas");
      canvas.width = 1080; canvas.height = 1350;
      var ctx = canvas.getContext("2d");
      var p = card.palette;
      ctx.fillStyle = p.bg; ctx.fillRect(0, 0, 1080, 1350);
      ctx.fillStyle = p.accent;
      for (var i = 0; i < 60; i++) {
        ctx.globalAlpha = 0.25 + Math.random() * 0.5;
        ctx.beginPath();
        ctx.arc(Math.random() * 1080, Math.random() * 1350, 3 + Math.random() * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.textAlign = "center"; ctx.fillStyle = p.ink;
      ctx.font = "120px serif";
      ctx.fillText(card.motif, 540, 240);
      ctx.font = "700 34px sans-serif";
      ctx.fillText((card.occasion.label + " card · for " + card.group.label).toUpperCase(), 540, 330);
      ctx.font = "700 76px Georgia, serif";
      var y = wrapText(ctx, card.headline, 540, 450, 880, 92);
      ctx.font = "42px Georgia, serif";
      y = wrapText(ctx, card.message, 540, y + 50, 840, 60);
      ctx.font = "700 40px sans-serif"; ctx.fillStyle = p.accent;
      ctx.fillText("Surprise!! · usesurprise.cv", 540, 1260);
      var a = document.createElement("a");
      a.download = "surprise-" + card.occasion.id + "-card.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      status("Card image downloaded. Send it to your person.");
    }

    // Snow only for Christmas cards.
    var snowTimer = null;
    function updateSnow() {
      var canvas = $("cards-snow");
      if (!canvas) return;
      var show = state.occasion === "christmas" && !reduced;
      canvas.style.display = show ? "block" : "none";
      if (snowTimer) { cancelAnimationFrame(snowTimer); snowTimer = null; }
      if (!show) return;
      var ctx = canvas.getContext("2d");
      var flakes = [];
      function resize() {
        canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      }
      resize();
      for (var i = 0; i < 70; i++) flakes.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.6, s: 0.4 + Math.random() * 1.1, drift: Math.random() * 1.2 - 0.6
      });
      (function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "rgba(196,87,122,0.35)";
        flakes.forEach(function (f) {
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
          f.y += f.s; f.x += f.drift;
          if (f.y > canvas.height) { f.y = -4; f.x = Math.random() * canvas.width; }
          if (f.x > canvas.width) f.x = 0; if (f.x < 0) f.x = canvas.width;
        });
        snowTimer = requestAnimationFrame(tick);
      })();
    }

    $("shuffle-btn").addEventListener("click", shuffle);
    $("flip-btn").addEventListener("click", function () {
      state.flipped = !state.flipped; renderCard();
    });
    $("card-flip").addEventListener("click", function () {
      state.flipped = !state.flipped; renderCard();
    });
    $("card-flip").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); state.flipped = !state.flipped; renderCard(); }
    });
    $("lock-btn").addEventListener("click", function () {
      state.lockDesign = !state.lockDesign; renderCard();
      status(state.lockDesign ? "Design locked. Shuffle will change the message and combo only." : "Design unlocked.");
    });
    $("copy-btn").addEventListener("click", function () {
      if (!state.card) return;
      copyText(state.card.headline + "\n\n" + state.card.message + "\n\nFrom Surprise!! usesurprise.cv/cards",
        function () { status("Message copied."); });
    });
    $("share-btn").addEventListener("click", function () {
      if (!state.card) return;
      var text = state.card.headline + "\n\n" + state.card.message;
      var url = "https://usesurprise.cv/cards?occasion=" + state.occasion + "&group=" + state.group;
      if (navigator.share) {
        navigator.share({ title: "Surprise!! occasion card", text: text, url: url }).catch(function () {});
      } else {
        copyText(text + "\n" + url, function () { status("Card text and link copied for sharing."); });
      }
    });
    $("download-btn").addEventListener("click", downloadPng);

    renderChips();
    updateSnow();
    S.loadData().then(function (data) {
      state.data = data;
      draw(true);
    });
  });
})();
