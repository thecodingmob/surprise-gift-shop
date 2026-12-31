(function () {
  "use strict";

  var OCCASIONS = [
    { id: "new-year", label: "New Year", icon: "fireworks", featured: true },
    { id: "birthday", label: "Birthday", icon: "cake" },
    { id: "anniversary", label: "Anniversary", icon: "hearts" },
    { id: "congratulations", label: "Congratulations", icon: "trophy" },
    { id: "thank-you", label: "Thank You", icon: "pray" },
    { id: "just-because", label: "Just Because", icon: "mail" }
  ];
  var GROUPS = [
    { id: "friends", label: "Friends", icon: "handshake", section: "Close circle",
      ids: ["p03", "p16", "p17", "p20", "p25", "p27", "p28", "p10", "p11", "p19"],
      keywords: ["beanie", "tumbler", "sunglasses", "spray", "patches", "fan"],
      comboNames: ["My Person Mix", "Squad Surprise", "Friendship Combo", "No Wahala Mix"] },
    { id: "bestie", label: "Bestie", icon: "sparkles", section: "Close circle",
      ids: ["p17", "p28", "p01", "p32", "p07", "p20", "p42"],
      keywords: ["tumbler", "beanie", "bracelet", "handbag", "perfume", "patches", "teddy"],
      comboNames: ["Bestie Forever", "My Partner in Crime", "Soft Girl Bestie", "Ride or Die Mix"] },
    { id: "lovers", label: "Lovers", icon: "heart", section: "Close circle",
      ids: ["p34", "p44", "p32", "p39", "p07", "p01", "p37", "p42", "p33"],
      keywords: ["teddy", "handbag", "perfume", "bracelet", "panda"],
      comboNames: ["All My Heart", "Big Love Mix", "Sweetheart Surprise", "For You Only"] },
    { id: "tech-bro", label: "Tech Bro", icon: "headphones", section: "Close circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p29", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["Big Man Gadgets", "No Lag Combo", "Creator Pack", "Tech Bro Special"] },
    { id: "family", label: "Family", icon: "home", section: "Family",
      ids: ["p35", "p41", "p40", "p43", "p33", "p38", "p42", "p09", "p15"],
      keywords: ["luggage", "flask", "blender", "teddy", "panda", "spray"],
      comboNames: ["Home Sweet Home", "Family Love Pack", "Heart of Home", "For The House"] },
    { id: "parents", label: "Parents", icon: "users", section: "Family",
      ids: ["p35", "p41", "p40", "p09", "p15", "p42"],
      keywords: ["luggage", "flask", "blender", "spray", "teddy"],
      comboNames: ["For Mummy and Daddy", "Honour Pack", "Home Pillars", "Thank You, Parents"] },
    { id: "siblings", label: "Siblings", icon: "users", section: "Family",
      ids: ["p30", "p03", "p16", "p27", "p10", "p19"],
      keywords: ["jersey", "beanie", "tumbler", "sunglasses", "spray", "fan"],
      comboNames: ["Bloodline Mix", "Sibling Wahala Pack", "Same House Energy", "My Own Blood"] },
    { id: "uncles", label: "Uncles", icon: "tie", section: "Family",
      ids: ["p06", "p02", "p41", "p30", "p11", "p14"],
      keywords: ["perfume", "necklace", "flask", "jersey", "spray"],
      comboNames: ["For Uncle", "Big Man Respect Pack", "Uncle's Honour Mix", "Family Pillar Pack"] },
    { id: "aunties", label: "Aunties", icon: "crown", section: "Family",
      ids: ["p32", "p39", "p07", "p01", "p42", "p09"],
      keywords: ["handbag", "perfume", "bracelet", "teddy", "spray"],
      comboNames: ["For Aunty", "Aunty's Soft Life Pack", "Queen Aunty Mix", "Family Grace Pack"] },
    { id: "relatives", label: "Relatives", icon: "sprout", section: "Family",
      ids: ["p42", "p41", "p09", "p01", "p28", "p13"],
      keywords: ["teddy", "flask", "spray", "bracelet", "beanie"],
      comboNames: ["Family Tree Mix", "Our People Pack", "Bloodline Blessings", "Relatives Love Pack"] },
    { id: "grandparents", label: "Grandparents", icon: "flower", section: "Family",
      ids: ["p42", "p41", "p15", "p40", "p33"],
      keywords: ["teddy", "flask", "blender"],
      comboNames: ["For Grandma and Grandpa", "Long Life Pack", "Roots and Blessings", "Golden Years Mix"] },
    { id: "cousins", label: "Cousins", icon: "party", section: "Family",
      ids: ["p30", "p17", "p27", "p20", "p10", "p19"],
      keywords: ["jersey", "tumbler", "sunglasses", "patches", "spray", "fan"],
      comboNames: ["Cousin Crew Mix", "Family Party Pack", "Cousins for Life", "No Dulling Cousins"] },
    { id: "mentor-boss", label: "Mentor/Boss", icon: "compass", section: "Respect & work",
      ids: ["p41", "p02", "p06", "p23", "p16"],
      keywords: ["flask", "necklace", "perfume", "smartwatch", "tumbler"],
      comboNames: ["For My Mentor", "Boss Appreciation Pack", "Guidance and Growth", "Respect Pack"] },
    { id: "pastor", label: "Pastor", icon: "dove", section: "Respect & work",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For Pastor", "Blessing and Honour", "Shepherd's Pack", "Grace Appreciation"] },
    { id: "colleagues", label: "Colleagues", icon: "briefcase", section: "Respect & work",
      ids: ["p41", "p16", "p18", "p13", "p10"],
      keywords: ["flask", "tumbler", "fan", "spray"],
      comboNames: ["Team Appreciation", "Work Family Mix", "Colleague Cheers", "Office Soft Life"] },
    { id: "neighbours", label: "Neighbours", icon: "home", section: "Respect & work",
      ids: ["p42", "p40", "p09", "p13", "p28"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["Good Neighbour Pack", "Street Family Mix", "Next Door Blessings", "Compound Love Pack"] },
    { id: "tech-group", label: "Tech Group", icon: "laptop", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Naija Devs Circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["For The Tech Group", "No Lag Crew Pack", "Builders Circle Mix", "Ship It Surprise"] },
    { id: "school-class-group", label: "School Class Group", icon: "graduation", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. SS3 Class of 2026",
      ids: ["p16", "p17", "p28", "p20", "p03", "p19"],
      keywords: ["tumbler", "beanie", "patches", "fan"],
      comboNames: ["For The Class Group", "Class Memories Pack", "School Family Mix", "No Dulling Class"] },
    { id: "family-group", label: "Family Group", icon: "users", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. The Adeyemi Family",
      ids: ["p35", "p41", "p40", "p42", "p09"],
      keywords: ["luggage", "flask", "blender", "teddy", "spray"],
      comboNames: ["For The Family Group", "Our People Pack", "Home Is Us Mix", "Family Love Bundle"] },
    { id: "church-group", label: "Church Group", icon: "church", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Grace Chapel Youth",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For The Church Family", "Grace And Favour Pack", "Fellowship Mix", "Blessings Bundle"] },
    { id: "office-team", label: "Office Team", icon: "briefcase", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Sales Team",
      ids: ["p41", "p16", "p18", "p23", "p10"],
      keywords: ["flask", "tumbler", "fan", "smartwatch", "spray"],
      comboNames: ["For The Office Team", "Team Wins Pack", "Work Family Mix", "No Wahala Office"] },
    { id: "study-group", label: "Study Group", icon: "book", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. WAEC Study Circle",
      ids: ["p16", "p41", "p18", "p29", "p28"],
      keywords: ["tumbler", "flask", "fan", "beanie"],
      comboNames: ["For The Study Group", "Brain Work Pack", "We Go Pass Mix", "Focus Crew Bundle"] },
    { id: "alumni-group", label: "Alumni Group", icon: "building", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Class of 2018 Alumni",
      ids: ["p30", "p16", "p27", "p10", "p42"],
      keywords: ["jersey", "tumbler", "sunglasses", "spray", "teddy"],
      comboNames: ["For The Alumni Group", "Old School Memories", "Class Forever Pack", "Reunion Mix"] },
    { id: "community-group", label: "Community Group", icon: "hands", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Youth Forum",
      ids: ["p42", "p40", "p09", "p28", "p13"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["For Our Community", "Together We Rise Pack", "Neighbourhood Love Mix", "Community Blessings"] },
    { id: "sports-group", label: "Football / Sports Group", icon: "ball", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Saturday Football Crew",
      ids: ["p30", "p41", "p10", "p19", "p16"],
      keywords: ["jersey", "flask", "spray", "fan", "tumbler"],
      comboNames: ["For The Sports Crew", "Match Day Pack", "Team Spirit Mix", "Champions Bundle"] },
    { id: "business-group", label: "Business Group", icon: "chart", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Business Connect",
      ids: ["p41", "p23", "p06", "p16", "p02"],
      keywords: ["flask", "smartwatch", "perfume", "tumbler", "necklace"],
      comboNames: ["For The Business Group", "Growth Circle Pack", "Money With Peace Mix", "Builders Bundle"] },
    { id: "others", label: "Others", icon: "gift", section: "Respect & work",
      ids: ["p42", "p09", "p01", "p28", "p08", "p20", "p17", "p13"],
      keywords: ["teddy", "spray", "bracelet", "beanie", "patches", "tumbler"],
      comboNames: ["Sweet and Simple", "Little Things", "Warm Wishes Mix", "Thoughtful Pick"] }
  ];

  var TONES = [
    { id: "warm", label: "Warm", icon: "heart", words: ["love","heart","warm","peace","home","kindness","gentle","comfort","always","cherish"] },
    { id: "funny", label: "Funny", icon: "laugh", words: ["laugh","laughter","smile","joy","fun","wahala","party","dance","silly","ginger"] },
    { id: "proud", label: "Proud", icon: "star", words: ["proud","strong","growth","win","success","shine","brave","greatness","achieve","rise"] },
    { id: "grateful", label: "Grateful", icon: "pray", words: ["thank","grateful","appreciate","blessing","support","kindness","help","presence","gift"] },
    { id: "romantic", label: "Romantic", icon: "hearts", words: ["love","heart","you","forever","darling","beautiful","sweetheart","kiss","mine","adore"] }
  ];
  function toneById(id){return TONES.filter(function(t){return t.id===id;})[0]||TONES[0];}
  function toneScore(variant,toneId){var t=toneById(toneId),text=(variant[0]+" "+variant[1]).toLowerCase(),score=0;t.words.forEach(function(w){if(text.indexOf(w)!==-1)score++;});if(variant[2]&&variant[2]===toneId)score+=6;return score;}
  function formatCardDate(value){var d=value?new Date(value):new Date();if(isNaN(d))d=new Date();return d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});}

  var PALETTES = [
    { bg: "#0F5132", bg2: "#1E7A4C", ink: "#FFFFFF", accent: "#FFD166", soft: "#EAF7EE", pill: "rgba(255,255,255,.16)" },
    { bg: "#2B1B2E", bg2: "#6D2B52", ink: "#FFFFFF", accent: "#FFB3C7", soft: "#FBEFF4", pill: "rgba(255,255,255,.16)" },
    { bg: "#8E2A4E", bg2: "#B83A5E", ink: "#FFFFFF", accent: "#FFD166", soft: "#FFF0F4", pill: "rgba(255,255,255,.18)" },
    { bg: "#FFF7E6", bg2: "#F3D98B", ink: "#2B1B2E", accent: "#A83E63", soft: "#5B2333", pill: "rgba(43,27,46,.10)" },
    { bg: "#5F4B16", bg2: "#8A6D1F", ink: "#FFFFFF", accent: "#FFE9A8", soft: "#FFF8E1", pill: "rgba(255,255,255,.18)" },
    { bg: "#5E1224", bg2: "#8E2434", ink: "#FFFFFF", accent: "#FFD166", soft: "#FDECEF", pill: "rgba(255,255,255,.16)" },
    { bg: "#073B3A", bg2: "#0E6B5C", ink: "#FFFFFF", accent: "#FFC857", soft: "#E7F6F1", pill: "rgba(255,255,255,.16)" },
    { bg: "#7A2E0E", bg2: "#C65D21", ink: "#FFFFFF", accent: "#FFE1A8", soft: "#FFF3E4", pill: "rgba(255,255,255,.18)" }
  ];
  function applyPalette(el, palette) {
    if (!el || !palette) return;
    el.style.setProperty("--card-bg", "linear-gradient(150deg," + palette.bg + " 0%," + palette.bg2 + " 100%)");
    el.style.setProperty("--card-bg-solid", palette.bg);
    el.style.setProperty("--card-bg2", palette.bg2);
    el.style.setProperty("--card-ink", palette.ink);
    el.style.setProperty("--card-soft", palette.soft);
    el.style.setProperty("--card-accent", palette.accent);
    el.style.setProperty("--card-pill", palette.pill);
  }
  var MOTIFS = {
    "boxing-day": ["gift", "ribbon", "heart", "sparkles"],
    "christmas": ["tree", "snow", "gift", "sparkles"],
    "birthday": ["cake", "balloon", "party", "cupcake"],
    "anniversary": ["hearts", "cheers", "rose", "ring"],
    "new-year": ["fireworks", "cheers", "sparkles", "star"],
    "congratulations": ["trophy", "party", "star", "cheers"],
    "thank-you": ["pray", "bouquet", "heart", "sparkles"],
    "just-because": ["mail", "flower", "gift", "sun"]
  };

  var LIBRARY = {};
  OCCASIONS.forEach(function (o) { LIBRARY[o.id] = {}; });
  var CARDS = LIBRARY;
  var occasionLoads = {};
  function ensureOccasion(id) {
    var occ = occasionById(id);
    if (LIBRARY[occ.id] && Object.keys(LIBRARY[occ.id]).length) return Promise.resolve(true);
    if (occasionLoads[occ.id]) return occasionLoads[occ.id];
    occasionLoads[occ.id] = new Promise(function (resolve, reject) {
      var meta = document.querySelector('meta[name="surprise-version"]');
      var v = meta ? meta.getAttribute("content") : "";
      var s = document.createElement("script");
      s.src = "/assets/card-data/" + occ.id + ".js" + (v ? "?v=" + encodeURIComponent(v) : "");
      s.onload = function () {
        var data = (window.__SurpriseCardData || {})[occ.id];
        if (data) { LIBRARY[occ.id] = data; resolve(true); }
        else { delete occasionLoads[occ.id]; reject(new Error("card data")); }
      };
      s.onerror = function () { delete occasionLoads[occ.id]; reject(new Error("card data")); };
      document.head.appendChild(s);
    });
    return occasionLoads[occ.id];
  }
  

  var LEGACY_OCCASIONS = [
    { id: "christmas", label: "Christmas", icon: "tree", legacy: true },
    { id: "boxing-day", label: "Boxing Day", icon: "gift", legacy: true }
  ];
  function occasionById(id) {
    return OCCASIONS.filter(function (o) { return o.id === id; })[0] ||
      LEGACY_OCCASIONS.filter(function (o) { return o.id === id; })[0] || OCCASIONS[0];
  }
  function occasionForCreation(id) {
    return OCCASIONS.filter(function (o) { return o.id === id; })[0] || OCCASIONS[0];
  }
  function groupById(id) {
    return GROUPS.filter(function (g) { return g.id === id; })[0] || GROUPS[0];
  }
  function isWhatsAppGroup(id) { return !!groupById(id).whatsappGroup; }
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
  var drawBags = {};
  var lastDrawn = {};
  function resetDrawBags() { drawBags = {}; lastDrawn = {}; }
  function refillDrawBag(key, variants, tone, rand) {
    var seen = {};
    var entries = [];
    variants.forEach(function (variant, i) {
      var signature = variant[0] + "\n" + variant[1];
      if (seen[signature]) return;
      seen[signature] = true;
      var score = tone ? toneScore(variant, tone) : 0;
      var weight = tone ? 1 + (score * score) / 4 : 1;
      entries.push({ i: i, key: Math.pow(Math.max(rand(), 1e-9), 1 / weight) });
    });
    entries.sort(function (a, b) { return b.key - a.key; });
    drawBags[key] = entries.map(function (entry) { return entry.i; });
    return drawBags[key];
  }
  function drawCard(occasionId, groupId, products, opts) {
    opts = opts || {};
    var rand = opts.rand || Math.random;
    var occ = occasionById(occasionId);
    var group = groupById(groupId);
    var variants = CARDS[occ.id][group.id];
    var tone = opts.tone ? toneById(opts.tone).id : "";
    var bagKey = occ.id + "|" + group.id + "|" + (tone || "any");
    var bag = drawBags[bagKey];
    if (!bag || !bag.length) bag = refillDrawBag(bagKey, variants, tone, rand);
    var avoid = opts.avoidIndex != null ? opts.avoidIndex : lastDrawn[bagKey];
    if (variants.length > 1 && bag.length === 1 && bag[0] === avoid) {
      bag = refillDrawBag(bagKey, variants, tone, rand);
    }
    if (variants.length > 1 && bag.length > 1 && bag[0] === avoid) {
      bag.push(bag.shift());
      if (bag[0] === avoid) {
        for (var swap = 1; swap < bag.length; swap++) {
          if (bag[swap] !== avoid) {
            var held = bag[0]; bag[0] = bag[swap]; bag[swap] = held;
            break;
          }
        }
      }
    }
    var idx = bag.shift();
    lastDrawn[bagKey] = idx;
    var designIdx = opts.lockDesign && opts.current ? opts.current.designIndex : idx;
    var messageIdx = idx;
    var paletteIdx = occ.id === "boxing-day" ? [6, 7, 0, 3][designIdx % 4] : designIdx % PALETTES.length;
    var palette = PALETTES[paletteIdx];
    var motif = MOTIFS[occ.id][designIdx % MOTIFS[occ.id].length];
    return {
      occasion: occ, group: group,
      designIndex: designIdx, paletteIndex: paletteIdx, messageIndex: messageIdx,
      headline: variants[messageIdx][0],
      message: variants[messageIdx][1],
      palette: palette, motif: motif,
      combo: pickCombo(group, products, rand)
    };
  }

  var PALETTE_NAMES = ["green", "plum", "rose", "cream", "olive", "wine", "boxing-teal", "boxing-coral"];

  function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,align){
    var words=String(text||"").split(/\s+/).filter(Boolean),line="",yy=y;ctx.textAlign=align||"center";
    words.forEach(function(word){var test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word;yy+=lineHeight;}else line=test;});
    if(line){ctx.fillText(line,x,yy);yy+=lineHeight;}return yy;
  }
  function downloadKeepsake(card){
    card=card||{};
    var motifImg=null;
    var render=function(){
      var canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1620;
      var ctx=canvas.getContext("2d"),p=card.palette||PALETTES[0];
      ctx.fillStyle="#FFFDF8";ctx.fillRect(0,0,1080,1620);
      ctx.globalAlpha=.05;ctx.fillStyle="#8A6D1F";
      for(var i=0;i<900;i++){ctx.fillRect(Math.random()*1080,Math.random()*1620,1.4,1.4);}
      ctx.globalAlpha=1;
      var grad=ctx.createLinearGradient(0,0,1080,650);grad.addColorStop(0,p.bg);grad.addColorStop(1,p.bg2);
      ctx.fillStyle=grad;ctx.fillRect(0,0,1080,650);
      ctx.strokeStyle=p.accent;ctx.lineWidth=3;ctx.globalAlpha=.75;ctx.strokeRect(34,34,1012,582);ctx.globalAlpha=1;
      ctx.textAlign="center";
      ctx.beginPath();ctx.arc(540,150,74,0,Math.PI*2);var badge=ctx.createLinearGradient(466,76,614,224);badge.addColorStop(0,"#FFF3C4");badge.addColorStop(.55,"#FFD166");badge.addColorStop(1,"#F6A8C0");ctx.fillStyle=badge;ctx.fill();
      ctx.lineWidth=6;ctx.strokeStyle="#C9A24B";ctx.stroke();
      if(motifImg){try{ctx.drawImage(motifImg,486,96,108,108);}catch(e){}}
      ctx.font="700 27px 'DM Sans',sans-serif";ctx.fillStyle=p.soft;
      ctx.fillText(String(card.occasionLabel||"Surprise card").toUpperCase(),540,282);
      ctx.font="600 68px Fraunces,Georgia,serif";ctx.fillStyle=p.ink;
      var hy=wrapCanvasText(ctx,card.headline||"",540,365,900,78);
      ctx.font="italic 500 42px Newsreader,Georgia,serif";ctx.fillStyle=p.soft;
      if(card.recipientName)ctx.fillText("For "+card.recipientName,540,Math.min(565,hy+38));
      ctx.save();ctx.translate(880,112);ctx.rotate(.12);ctx.strokeStyle=p.soft;ctx.lineWidth=3;ctx.globalAlpha=.85;
      ctx.beginPath();ctx.arc(0,0,72,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(0,0,58,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle=p.soft;ctx.font="700 19px 'DM Sans',sans-serif";ctx.fillText("SURPRISE!!",0,-8);
      ctx.font="500 18px 'DM Sans',sans-serif";wrapCanvasText(ctx,formatCardDate(card.createdAt),0,20,104,21);ctx.restore();ctx.globalAlpha=1;
      var y=745;ctx.fillStyle="#A83E63";ctx.font="700 25px 'DM Sans',sans-serif";ctx.textAlign="center";
      ctx.fillText("INSIDE THE CARD",540,y);y+=58;
      ctx.fillStyle="#2B1B2E";ctx.font="600 50px Fraunces,Georgia,serif";
      y=wrapCanvasText(ctx,card.headline||"",540,y,900,60)+18;
      var size=42,lineHeight=62,lines;
      function measure(sz){ctx.font="500 "+sz+"px Newsreader,Georgia,serif";var words=String(card.message||"").split(/\s+/),out=[],line="";words.forEach(function(w){var t=line?line+" "+w:w;if(ctx.measureText(t).width>880&&line){out.push(line);line=w;}else line=t;});if(line)out.push(line);return out;}
      lines=measure(size);while(lines.length*lineHeight>360&&size>32){size-=2;lineHeight=Math.round(size*1.48);lines=measure(size);}
      ctx.font="500 "+size+"px Newsreader,Georgia,serif";ctx.fillStyle="#2B1B2E";
      lines.forEach(function(line){ctx.fillText(line,540,y);y+=lineHeight;});
      if(card.memoryLine){y+=22;ctx.fillStyle="#A83E63";ctx.font="700 23px 'DM Sans',sans-serif";ctx.fillText(String(card.memoryLabel || "A memory only we know").toUpperCase(),540,y);y+=42;
        ctx.fillStyle="#57465C";ctx.font="italic 500 38px Newsreader,Georgia,serif";y=wrapCanvasText(ctx,"“"+card.memoryLine+"”",540,y,860,50);}
      ctx.fillStyle="#A83E63";ctx.font="italic 600 46px Newsreader,Georgia,serif";
      ctx.fillText(card.senderName?"With love, "+card.senderName:"With love, via Surprise!!",540,1488);
      ctx.fillStyle="#8D7C92";ctx.font="500 25px 'DM Sans',sans-serif";
      ctx.fillText(formatCardDate(card.createdAt)+" · Surprise!! · usesurprise.cv",540,1552);
      var a=document.createElement("a");a.download="surprise-card-keepsake.png";a.href=canvas.toDataURL("image/png");a.click();
    };
    var iconReady=Promise.resolve();
    if(typeof window!=="undefined"&&window.SurpriseIcons){
      iconReady=new Promise(function(resolve){
        var img=new Image();
        img.onload=function(){motifImg=img;resolve();};
        img.onerror=function(){resolve();};
        img.src=window.SurpriseIcons.iconDataUri(window.SurpriseIcons.normalizeMotif(card.motif),"#2B1B2E");
      });
    }
    if(document.fonts&&document.fonts.ready){
      Promise.all([
        document.fonts.load("600 68px Fraunces"),document.fonts.load("500 42px Newsreader"),
        document.fonts.load("italic 500 42px Newsreader"),document.fonts.load("700 27px 'DM Sans'"),iconReady
      ]).catch(function(){}).then(render);
    }else iconReady.then(render);
  }
  function savedCards(){try{return JSON.parse(localStorage.getItem("surprise_saved_cards")||"[]");}catch(e){return[];}}
  function saveCardLocally(entry){
    var list=savedCards().filter(function(x){return x.slug!==entry.slug;});list.unshift(entry);
    try{localStorage.setItem("surprise_saved_cards",JSON.stringify(list.slice(0,50)));}catch(e){}
    return list;
  }
  function removeSavedCard(slug){var list=savedCards().filter(function(x){return x.slug!==slug;});try{localStorage.setItem("surprise_saved_cards",JSON.stringify(list));}catch(e){}return list;}

  var logic = {
    OCCASIONS: OCCASIONS, GROUPS: GROUPS, TONES: TONES, CARDS: CARDS,
    PALETTES: PALETTES, PALETTE_NAMES: PALETTE_NAMES, MOTIFS: MOTIFS, applyPalette: applyPalette,
    occasionById: occasionById, occasionForCreation: occasionForCreation, groupById: groupById, isWhatsAppGroup: isWhatsAppGroup,
    poolFor: poolFor, pickCombo: pickCombo, drawCard: drawCard, ensureOccasion: ensureOccasion, resetDrawBags: resetDrawBags, toneById: toneById, toneScore: toneScore,
    formatCardDate: formatCardDate, downloadKeepsake: downloadKeepsake, savedCards: savedCards,
    saveCardLocally: saveCardLocally, removeSavedCard: removeSavedCard
  };
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof window !== "undefined") window.CardsLogic = logic;
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    if (!S) return;
    if (!document.getElementById("occasion-chips")) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var params = new URLSearchParams(location.search);
    var state = {
      occasion: occasionForCreation(params.get("occasion") || "new-year").id,
      group: groupById(params.get("group") || "friends").id,
      tone: toneById(params.get("tone") || "warm").id,
      card: null, flipped: false, lockDesign: false, data: null, shuffling: false, edited: false
    };
    var $ = function (id) { return document.getElementById(id); };

    function chipRow(el, items, activeId, onPick) {
      el.innerHTML = items.map(function (item) {
        return '<button type="button" class="type-chip' + (item.id === activeId ? " active" : "") +
          '" data-id="' + item.id + '" aria-pressed="' + (item.id === activeId) + '">' +
          '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(item.icon) + "</span>" + S.esc(item.label) +
          (item.featured ? ' <span class="featured-tag">Featured</span>' : "") + "</button>";
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () {
          onPick(btn.getAttribute("data-id"));
          var picked = el.querySelector(".type-chip.active");
          if (picked) { picked.classList.add("chip-picked"); setTimeout(function () { picked.classList.remove("chip-picked"); }, 420); }
        });
      });
    }
    function renderTones() {
      var el = $("tone-chips"); if (!el) return;
      chipRow(el, TONES, state.tone, function (id) { state.tone = id; renderTones(); draw(false); });
    }
    function personal() {
      return {
        recipientName: ($("card-recipient-name") || {}).value ? $("card-recipient-name").value.trim() : "",
        memoryLine: ($("card-memory-line") || {}).value ? $("card-memory-line").value.trim() : "",
        headline: ($("edit-headline") || {}).value ? $("edit-headline").value.trim() : (state.card ? state.card.headline : ""),
        message: ($("edit-message") || {}).value ? $("edit-message").value.trim() : (state.card ? state.card.message : "")
      };
    }
    function renderGroupChips() {
      var el = $("group-chips"); if (!el) return;
      var sections = [];
      GROUPS.forEach(function (g) { if (sections.indexOf(g.section) === -1) sections.push(g.section); });
      el.innerHTML = sections.map(function (section) {
        return '<span class="group-section-label">' + S.esc(section) + "</span>" +
          GROUPS.filter(function (g) { return g.section === section; }).map(function (g) {
            return '<button type="button" class="type-chip' + (g.id === state.group ? " active" : "") +
              '" data-id="' + g.id + '" aria-pressed="' + (g.id === state.group) + '">' +
              '<span class="chip-icon" aria-hidden="true">' + window.SurpriseIcons.icon(g.icon) + "</span>" + S.esc(g.label) + "</button>";
          }).join("");
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () {
          state.group = btn.getAttribute("data-id"); state.flipped = false; renderChips(); draw(true);
          var picked = el.querySelector(".type-chip.active");
          if (picked) { picked.classList.add("chip-picked"); setTimeout(function () { picked.classList.remove("chip-picked"); }, 420); }
        });
      });
    }
    function renderChips() {
      chipRow($("occasion-chips"), OCCASIONS, state.occasion, function (id) {
        state.occasion = id; state.flipped = false; renderChips(); draw(true); updateSnow();
      });
      renderGroupChips();
    }
    function vendorFor(card) {
      if (!state.data || !card.combo.items.length) return null;
      return S.vendorById(state.data, card.combo.items[0].vendorId);
    }
    function updateGroupFields() {
      var group = groupById(state.group);
      var isGroup = !!group.whatsappGroup;
      if ($("make-it-title")) $("make-it-title").innerHTML = "3. " + window.SurpriseIcons.icon("heart") + (isGroup ? "Make it your group's" : "Make it theirs");
      if ($("make-it-hint")) $("make-it-hint").textContent = isGroup
        ? "Your WhatsApp group name, a feeling, and one memory the group shares turn this into your group's card."
        : "A name, a feeling, and one shared memory turn a ready-made card into their card.";
      if ($("card-recipient-label")) $("card-recipient-label").textContent = isGroup ? "WhatsApp group name" : "Their name";
      if ($("card-recipient-name")) $("card-recipient-name").placeholder = isGroup ? (group.namePlaceholder || "e.g. SS3 Class of 2026") : "e.g. Adaeze";
      if ($("card-memory-label")) $("card-memory-label").innerHTML = window.SurpriseIcons.icon("camera") + (isGroup ? "One memory this group shares" : "One memory only you two know");
      if ($("card-memory-line")) $("card-memory-line").placeholder = isGroup
        ? "e.g. That night the group stayed up helping everybody prepare"
        : "e.g. That rainy evening we shared one umbrella and still got soaked";
      if ($("card-memory-display-label")) $("card-memory-display-label").textContent = isGroup ? "A memory this group shares" : "A memory only we know";
    }
    function renderCard() {
      var card = state.card;
      if (!card) return;
      updateGroupFields();
      var p = card.palette;
      applyPalette($("card-flip"), p);
      $("card-motif").innerHTML = window.SurpriseIcons.motifIcon(card.motif);
      var mine = personal();
      $("card-occasion").textContent = card.occasion.label + " card · " + toneById(state.tone).label + " · for " + card.group.label;
      $("card-headline").textContent = mine.headline || card.headline;
      $("card-inside-headline").textContent = mine.headline || card.headline;
      $("card-message").textContent = mine.message || card.message;
      $("card-to-line").textContent = mine.recipientName ? "For " + mine.recipientName : (card.group.whatsappGroup ? "For our WhatsApp group" : "For someone special");
      var today = formatCardDate(new Date());
      $("card-date-line").textContent = today;
      $("card-postmark").innerHTML = "Surprise!!<br>" + S.esc(today);
      $("card-memory").hidden = !mine.memoryLine;
      $("card-memory-text").textContent = mine.memoryLine ? "\u201C" + mine.memoryLine + "\u201D" : "";
      $("card-flip").classList.toggle("flipped", state.flipped);
      $("flip-btn").innerHTML = window.SurpriseIcons.icon("eye") + (state.flipped ? "See card front" : "Flip to read inside");
      var vendor = vendorFor(card);
      $("combo-name").textContent = card.combo.name;
      $("combo-vendor").innerHTML = vendor ?
        'Suggested combo by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + S.esc(vendor.name) + "</a>" :
        "Suggested gift combo";
      $("combo-items").innerHTML = card.combo.items.map(function (item) {
        var src = S.imgSrc(item);
        return '<div class="combo-item">' +
          (src ? '<img src="' + src + '" alt="' + S.esc(item.name) + '" loading="lazy" decoding="async" width="200" height="110">' : '<div class="combo-item-art" aria-hidden="true">' + window.SurpriseIcons.icon("gift") + '</div>') +
          "<span>" + S.esc(item.name) + "</span></div>";
      }).join("");
      var pricePill = $("combo-price");
      if (pricePill) {
        var label = S.itemsPriceLabel(card.combo.items);
        pricePill.textContent = label.indexOf("WhatsApp") !== -1 ? "Price on request" : label;
      }
      var sendBtn = $("send-card-btn");
      if (sendBtn) sendBtn.textContent = card.group.whatsappGroup ? "Create free group card" : "Send free card";
      $("lock-btn").innerHTML = window.SurpriseIcons.icon(state.lockDesign ? "lock" : "unlock") + (state.lockDesign ? "Locked" : "Design");
      $("lock-btn").setAttribute("aria-pressed", state.lockDesign ? "true" : "false");
    }
    var drawSeq = 0;
    function draw(fresh) {
      if (!state.data) return;
      var seq = ++drawSeq;
      var occasion = state.occasion;
      ensureOccasion(occasion).then(function () {
        if (seq !== drawSeq || state.occasion !== occasion) return;
        drawNow(fresh);
      }).catch(function () { status("Cards are taking long to load. Check your connection and tap again."); });
    }
    function drawNow(fresh) {
      var previousHeadline = state.card ? state.card.headline : "";
      state.card = drawCard(state.occasion, state.group, state.data.products, {
        avoidIndex: !fresh && state.card ? state.card.messageIndex : null,
        lockDesign: state.lockDesign && !fresh,
        current: state.card, tone: state.tone
      });
      state.edited = false;
      if ($("edit-headline")) $("edit-headline").value = state.card.headline;
      if ($("edit-message")) $("edit-message").value = state.card.message;
      renderCard();
      if (!fresh) {
        var flip = $("card-flip");
        flip.classList.remove("card-refreshed");
        void flip.offsetWidth;
        flip.classList.add("card-refreshed");
        setTimeout(function () { flip.classList.remove("card-refreshed"); }, 520);
        status(state.card.headline === previousHeadline
          ? "New message found. Tap Flip to read inside."
          : "New words that fit: " + state.card.headline);
      }
    }
    function confetti() {
      if (reduced || (navigator.connection && navigator.connection.saveData)) return;
      var layer = $("confetti-layer");
      var colours = ["#C4577A", "#C9A24B", "#1E5B3A", "#2B1B2E", "#D14E78"];
      for (var i = 0; i < 24; i++) {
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
      if (!CARDS[state.occasion][state.group] || !CARDS[state.occasion][state.group].length) {
        ensureOccasion(state.occasion).then(function () { shuffle(); });
        return;
      }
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
        $("card-motif").innerHTML = window.SurpriseIcons.motifIcon(MOTIFS[state.occasion][Math.floor(Math.random() * MOTIFS[state.occasion].length)]);
        if (ticks >= 5) {
          clearInterval(timer);
          stage.classList.remove("shuffling");
          state.shuffling = false;
          draw(false);
        }
      }, 80);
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
      var card = state.card; if (!card) return;
      var mine = personal();
      downloadKeepsake({
        headline: mine.headline, message: mine.message, memoryLine: mine.memoryLine,
        recipientName: mine.recipientName, senderName: "",
        palette: card.palette, motif: card.motif, createdAt: new Date(),
        memoryLabel: card.group.whatsappGroup ? "A memory this group shares" : "A memory only we know",
        occasionLabel: card.occasion.label + " card"
      });
      status("Keepsake image downloaded. Send it to your person, or keep it safe.");
    }

    var snowTimer = null;
    function updateSnow() {
      var canvas = $("cards-snow");
      if (!canvas) return;
      var conn = navigator.connection || {};
      var show = state.occasion === "new-year" && !reduced && !conn.saveData &&
        !/2g/.test(conn.effectiveType || "");
      canvas.style.display = show ? "block" : "none";
      if (snowTimer) { cancelAnimationFrame(snowTimer); snowTimer = null; }
      if (!show) return;
      var ctx = canvas.getContext("2d");
      var flakes = [];
      function resize() {
        canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      }
      resize();
      for (var i = 0; i < 36; i++) flakes.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: 1 + Math.random() * 2.6, s: 0.4 + Math.random() * 1.1, drift: Math.random() * 1.2 - 0.6
      });
      (function tick() {
        if (document.hidden) { snowTimer = requestAnimationFrame(tick); return; }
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

    $("shuffle-btn").addEventListener("click", function () {
      var btn = $("shuffle-btn");
      var label = btn.querySelector(".btn-label") || btn;
      btn.disabled = true;
      label.textContent = "Finding another…";
      shuffle();
      setTimeout(function () {
        btn.disabled = false;
        label.innerHTML = window.SurpriseIcons.icon("sparkles") + "Find words that fit";
      }, reduced ? 180 : 520);
    });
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
      status(state.lockDesign ? "Design locked. New words will keep this design." : "Design unlocked.");
    });
    $("copy-btn").addEventListener("click", function () {
      if (!state.card) return;
      if (window.CardAuth && !window.CardAuth.user()) {
        window.CardAuth.requireAuth(function () { $("copy-btn").click(); });
        return;
      }
      var mine = personal();
      copyText(mine.headline + "\n\n" + mine.message + (mine.memoryLine ? "\n\n" + (state.card.group.whatsappGroup ? "A memory this group shares: " : "A memory only we know: ") + mine.memoryLine : "") + "\n\nFrom Surprise!! usesurprise.cv/cards",
        function () { status("Message copied."); });
    });
    $("share-btn").addEventListener("click", function () {
      if (!state.card) return;
      if (window.CardAuth && !window.CardAuth.user()) {
        window.CardAuth.requireAuth(function () { $("share-btn").click(); });
        return;
      }
      var mine = personal();
      var text = mine.headline + "\n\n" + mine.message + (mine.memoryLine ? "\n\n" + (state.card.group.whatsappGroup ? "A memory this group shares: " : "A memory only we know: ") + mine.memoryLine : "");
      var url = "https://usesurprise.cv/cards?occasion=" + state.occasion + "&group=" + state.group;
      if (navigator.share) {
        navigator.share({ title: state.card.group.whatsappGroup ? "A card for our WhatsApp group" : "Surprise!! occasion card", text: text, url: url }).catch(function () {});
      } else {
        copyText(text + "\n" + url, function () { status("Card text and link copied for sharing."); });
      }
    });
    $("download-btn").addEventListener("click", function () {
      if (window.CardAuth) window.CardAuth.requireAuth(downloadPng);
      else downloadPng();
    });
    var sendCardBtn = $("send-card-btn");
    if (sendCardBtn) sendCardBtn.addEventListener("click", function () {
      var go = function () {
        var mine = personal();
        try { localStorage.setItem("surprise_card_draft", JSON.stringify({
          occasion: state.occasion, group: state.group, tone: state.tone, recipientName: mine.recipientName,
          memoryLine: mine.memoryLine, headline: mine.headline, message: mine.message, savedAt: Date.now()
        })); } catch (e) {}
        location.href = "/send-card?occasion=" + encodeURIComponent(state.occasion) +
          "&group=" + encodeURIComponent(state.group) + "&tone=" + encodeURIComponent(state.tone);
      };
      if (window.CardAuth) window.CardAuth.requireAuth(go); else go();
    });

    renderChips();
    renderTones();
    ["card-recipient-name", "card-memory-line", "edit-headline", "edit-message"].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.addEventListener("input", function () {
        if (id.indexOf("edit-") === 0) state.edited = true;
        renderCard();
      });
    });
    updateSnow();
    if (window.SEED) { state.data = window.SEED; draw(true); }
    S.loadData().then(function (data) {
      var hadCard = !!state.card;
      state.data = data;
      if (!hadCard) { draw(true); return; }
      if (state.card && state.card.combo) {
        state.card.combo.items = state.card.combo.items.map(function (item) {
          var live = (data.products || []).filter(function (p) {
            return String(p.id) === String(item.id) || (item.imageKey && p.imageKey === item.imageKey);
          })[0];
          return live || item;
        });
      }
      renderCard();
    });
  });
})();
