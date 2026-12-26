// Surprise!! Occasion Cards Shuffle.
// Pick an occasion, pick who it is for (people plus WhatsApp groups
// like Tech Group and School Class Group), find greeting card words, flip to read the
// inside message, then send it free with an account.
// Prices are never invented: a combo total shows only when every
// suggested item is priced by the vendor.
(function () {
  "use strict";

  var OCCASIONS = [
    { id: "boxing-day", label: "Boxing Day", emoji: "🎁", featured: true },
    { id: "christmas", label: "Christmas", emoji: "🎄" },
    { id: "birthday", label: "Birthday", emoji: "🎂" },
    { id: "anniversary", label: "Anniversary", emoji: "💞" },
    { id: "new-year", label: "New Year", emoji: "🎆" },
    { id: "congratulations", label: "Congratulations", emoji: "🏆" },
    { id: "thank-you", label: "Thank You", emoji: "🙏" },
    { id: "just-because", label: "Just Because", emoji: "💌" }
  ];
  var GROUPS = [
    { id: "friends", label: "Friends", emoji: "🤝", section: "Close circle",
      ids: ["p03", "p16", "p17", "p20", "p25", "p27", "p28", "p10", "p11", "p19"],
      keywords: ["beanie", "tumbler", "sunglasses", "spray", "patches", "fan"],
      comboNames: ["My Person Mix", "Squad Surprise", "Friendship Combo", "No Wahala Mix"] },
    { id: "bestie", label: "Bestie", emoji: "💅", section: "Close circle",
      ids: ["p17", "p28", "p01", "p32", "p07", "p20", "p42"],
      keywords: ["tumbler", "beanie", "bracelet", "handbag", "perfume", "patches", "teddy"],
      comboNames: ["Bestie Forever", "My Partner in Crime", "Soft Girl Bestie", "Ride or Die Mix"] },
    { id: "lovers", label: "Lovers", emoji: "❤️", section: "Close circle",
      ids: ["p34", "p44", "p32", "p39", "p07", "p01", "p37", "p42", "p33"],
      keywords: ["teddy", "handbag", "perfume", "bracelet", "panda"],
      comboNames: ["All My Heart", "Big Love Mix", "Sweetheart Surprise", "For You Only"] },
    { id: "tech-bro", label: "Tech Bro", emoji: "🎧", section: "Close circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p29", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["Big Man Gadgets", "No Lag Combo", "Creator Pack", "Tech Bro Special"] },
    { id: "family", label: "Family", emoji: "🏠", section: "Family",
      ids: ["p35", "p41", "p40", "p43", "p33", "p38", "p42", "p09", "p15"],
      keywords: ["luggage", "flask", "blender", "teddy", "panda", "spray"],
      comboNames: ["Home Sweet Home", "Family Love Pack", "Heart of Home", "For The House"] },
    { id: "parents", label: "Parents", emoji: "👨‍👩‍👧", section: "Family",
      ids: ["p35", "p41", "p40", "p09", "p15", "p42"],
      keywords: ["luggage", "flask", "blender", "spray", "teddy"],
      comboNames: ["For Mummy and Daddy", "Honour Pack", "Home Pillars", "Thank You, Parents"] },
    { id: "siblings", label: "Siblings", emoji: "🧑‍🤝‍🧑", section: "Family",
      ids: ["p30", "p03", "p16", "p27", "p10", "p19"],
      keywords: ["jersey", "beanie", "tumbler", "sunglasses", "spray", "fan"],
      comboNames: ["Bloodline Mix", "Sibling Wahala Pack", "Same House Energy", "My Own Blood"] },
    { id: "uncles", label: "Uncles", emoji: "👔", section: "Family",
      ids: ["p06", "p02", "p41", "p30", "p11", "p14"],
      keywords: ["perfume", "necklace", "flask", "jersey", "spray"],
      comboNames: ["For Uncle", "Big Man Respect Pack", "Uncle's Honour Mix", "Family Pillar Pack"] },
    { id: "aunties", label: "Aunties", emoji: "👑", section: "Family",
      ids: ["p32", "p39", "p07", "p01", "p42", "p09"],
      keywords: ["handbag", "perfume", "bracelet", "teddy", "spray"],
      comboNames: ["For Aunty", "Aunty's Soft Life Pack", "Queen Aunty Mix", "Family Grace Pack"] },
    { id: "relatives", label: "Relatives", emoji: "🌳", section: "Family",
      ids: ["p42", "p41", "p09", "p01", "p28", "p13"],
      keywords: ["teddy", "flask", "spray", "bracelet", "beanie"],
      comboNames: ["Family Tree Mix", "Our People Pack", "Bloodline Blessings", "Relatives Love Pack"] },
    { id: "grandparents", label: "Grandparents", emoji: "🌺", section: "Family",
      ids: ["p42", "p41", "p15", "p40", "p33"],
      keywords: ["teddy", "flask", "blender"],
      comboNames: ["For Grandma and Grandpa", "Long Life Pack", "Roots and Blessings", "Golden Years Mix"] },
    { id: "cousins", label: "Cousins", emoji: "🎉", section: "Family",
      ids: ["p30", "p17", "p27", "p20", "p10", "p19"],
      keywords: ["jersey", "tumbler", "sunglasses", "patches", "spray", "fan"],
      comboNames: ["Cousin Crew Mix", "Family Party Pack", "Cousins for Life", "No Dulling Cousins"] },
    { id: "mentor-boss", label: "Mentor/Boss", emoji: "🧭", section: "Respect & work",
      ids: ["p41", "p02", "p06", "p23", "p16"],
      keywords: ["flask", "necklace", "perfume", "smartwatch", "tumbler"],
      comboNames: ["For My Mentor", "Boss Appreciation Pack", "Guidance and Growth", "Respect Pack"] },
    { id: "pastor", label: "Pastor", emoji: "🕊️", section: "Respect & work",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For Pastor", "Blessing and Honour", "Shepherd's Pack", "Grace Appreciation"] },
    { id: "colleagues", label: "Colleagues", emoji: "💼", section: "Respect & work",
      ids: ["p41", "p16", "p18", "p13", "p10"],
      keywords: ["flask", "tumbler", "fan", "spray"],
      comboNames: ["Team Appreciation", "Work Family Mix", "Colleague Cheers", "Office Soft Life"] },
    { id: "neighbours", label: "Neighbours", emoji: "🏡", section: "Respect & work",
      ids: ["p42", "p40", "p09", "p13", "p28"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["Good Neighbour Pack", "Street Family Mix", "Next Door Blessings", "Compound Love Pack"] },
    { id: "tech-group", label: "Tech Group", emoji: "💻", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Naija Devs Circle",
      ids: ["p23", "p24", "p21", "p41", "p18", "p16"],
      keywords: ["smartwatch", "ring light", "turbo", "flask", "fan", "tumbler"],
      comboNames: ["For The Tech Group", "No Lag Crew Pack", "Builders Circle Mix", "Ship It Surprise"] },
    { id: "school-class-group", label: "School Class Group", emoji: "🎓", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. SS3 Class of 2026",
      ids: ["p16", "p17", "p28", "p20", "p03", "p19"],
      keywords: ["tumbler", "beanie", "patches", "fan"],
      comboNames: ["For The Class Group", "Class Memories Pack", "School Family Mix", "No Dulling Class"] },
    { id: "family-group", label: "Family Group", emoji: "👨‍👩‍👧‍👦", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. The Adeyemi Family",
      ids: ["p35", "p41", "p40", "p42", "p09"],
      keywords: ["luggage", "flask", "blender", "teddy", "spray"],
      comboNames: ["For The Family Group", "Our People Pack", "Home Is Us Mix", "Family Love Bundle"] },
    { id: "church-group", label: "Church Group", emoji: "⛪", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Grace Chapel Youth",
      ids: ["p41", "p42", "p09", "p15"],
      keywords: ["flask", "teddy", "spray"],
      comboNames: ["For The Church Family", "Grace And Favour Pack", "Fellowship Mix", "Blessings Bundle"] },
    { id: "office-team", label: "Office Team", emoji: "🧑‍💼", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Sales Team",
      ids: ["p41", "p16", "p18", "p23", "p10"],
      keywords: ["flask", "tumbler", "fan", "smartwatch", "spray"],
      comboNames: ["For The Office Team", "Team Wins Pack", "Work Family Mix", "No Wahala Office"] },
    { id: "study-group", label: "Study Group", emoji: "📚", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. WAEC Study Circle",
      ids: ["p16", "p41", "p18", "p29", "p28"],
      keywords: ["tumbler", "flask", "fan", "beanie"],
      comboNames: ["For The Study Group", "Brain Work Pack", "We Go Pass Mix", "Focus Crew Bundle"] },
    { id: "alumni-group", label: "Alumni Group", emoji: "🏫", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Class of 2018 Alumni",
      ids: ["p30", "p16", "p27", "p10", "p42"],
      keywords: ["jersey", "tumbler", "sunglasses", "spray", "teddy"],
      comboNames: ["For The Alumni Group", "Old School Memories", "Class Forever Pack", "Reunion Mix"] },
    { id: "community-group", label: "Community Group", emoji: "🤲", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Youth Forum",
      ids: ["p42", "p40", "p09", "p28", "p13"],
      keywords: ["teddy", "blender", "spray", "beanie"],
      comboNames: ["For Our Community", "Together We Rise Pack", "Neighbourhood Love Mix", "Community Blessings"] },
    { id: "sports-group", label: "Football / Sports Group", emoji: "⚽", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Saturday Football Crew",
      ids: ["p30", "p41", "p10", "p19", "p16"],
      keywords: ["jersey", "flask", "spray", "fan", "tumbler"],
      comboNames: ["For The Sports Crew", "Match Day Pack", "Team Spirit Mix", "Champions Bundle"] },
    { id: "business-group", label: "Business Group", emoji: "📈", section: "WhatsApp groups", whatsappGroup: true,
      namePlaceholder: "e.g. Ado Business Connect",
      ids: ["p41", "p23", "p06", "p16", "p02"],
      keywords: ["flask", "smartwatch", "perfume", "tumbler", "necklace"],
      comboNames: ["For The Business Group", "Growth Circle Pack", "Money With Peace Mix", "Builders Bundle"] },
    { id: "others", label: "Others", emoji: "🎁", section: "Respect & work",
      ids: ["p42", "p09", "p01", "p28", "p08", "p20", "p17", "p13"],
      keywords: ["teddy", "spray", "bracelet", "beanie", "patches", "tumbler"],
      comboNames: ["Sweet and Simple", "Little Things", "Warm Wishes Mix", "Thoughtful Pick"] }
  ];

  var TONES = [
    { id: "warm", label: "Warm", emoji: "🤍", words: ["love","heart","warm","peace","home","kindness","gentle","comfort","always","cherish"] },
    { id: "funny", label: "Funny", emoji: "😄", words: ["laugh","laughter","smile","joy","fun","wahala","party","dance","silly","ginger"] },
    { id: "proud", label: "Proud", emoji: "🌟", words: ["proud","strong","growth","win","success","shine","brave","greatness","achieve","rise"] },
    { id: "grateful", label: "Grateful", emoji: "🙏", words: ["thank","grateful","appreciate","blessing","support","kindness","help","presence","gift"] },
    { id: "romantic", label: "Romantic", emoji: "💞", words: ["love","heart","you","forever","darling","beautiful","sweetheart","kiss","mine","adore"] }
  ];
  function toneById(id){return TONES.filter(function(t){return t.id===id;})[0]||TONES[0];}
  function toneScore(variant,toneId){var t=toneById(toneId),text=(variant[0]+" "+variant[1]).toLowerCase(),score=0;t.words.forEach(function(w){if(text.indexOf(w)!==-1)score++;});if(variant[2]&&variant[2]===toneId)score+=6;return score;}
  function formatCardDate(value){var d=value?new Date(value):new Date();if(isNaN(d))d=new Date();return d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});}

  // Colourful festive gradients. Ink/soft are paired per palette so
  // headline + eyebrow keep >= 4.5:1 contrast on BOTH gradient ends
  // (white/cream on dark palettes, dark plum on cream).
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
  // Apply a palette to a card flip container; both faces inherit the
  // CSS variables, so front, inside band and pill stay in sync.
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
    "boxing-day": ["🎁", "🎀", "🧡", "✨"],
    "christmas": ["🎄", "❄️", "🎁", "✨"],
    "birthday": ["🎂", "🎈", "🎉", "🧁"],
    "anniversary": ["💞", "🥂", "🌹", "💍"],
    "new-year": ["🎆", "🥂", "✨", "🎇"],
    "congratulations": ["🏆", "🎉", "⭐", "🥂"],
    "thank-you": ["🙏", "💐", "🤍", "✨"],
    "just-because": ["💌", "🌸", "🎁", "☀️"]
  };

  // Explicit card library: [headline, heartfelt inside message].
  // Every inside message is at least 30 words. Christmas and
  // Birthday carry 4 variants per group, other occasions 3.
  var LIBRARY = {
    "christmas": {
      "friends": [
        [
          "Merry Christmas, my person",
          "Through every season of this year, your friendship has been one of the steady gifts I never take for granted. May this season rest your heart, fill your table and remind you that better days are truly coming. We go again, my person, bigger and happier. I am rooting for you always."
        ],
        [
          "Christmas no go dull with you",
          "Through every season of this year, your friendship has been one of the steady gifts I never take for granted. I pray this Christmas brings healing, peace and joy that stays long after the decorations come down. Thank you for being family by choice. You have a friend who truly has your back."
        ],
        [
          "Season greetings, bestie",
          "Through every season of this year, your friendship has been one of the steady gifts I never take for granted. May light find the quiet corners of your life where you have been hoping for a breakthrough. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ],
        [
          "Merry Christmas, partner in crime",
          "Through every season of this year, your friendship has been one of the steady gifts I never take for granted. May your Christmas be warm, surrounded by love, good food, sincere laughter and people who wish you well. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ]
      ],
      "lovers": [
        [
          "All I want this Christmas is you",
          "In a year of many moments, the ones spent close to you are still the ones my heart returns to most. I pray this Christmas brings healing, peace and joy that stays long after the decorations come down. I love you deeply, and I will keep choosing you in every season of life."
        ],
        [
          "Merry Christmas, my heartbeat",
          "In a year of many moments, the ones spent close to you are still the ones my heart returns to most. May light find the quiet corners of your life where you have been hoping for a breakthrough. Thank you for being my peace, my joy and my home, my darling."
        ],
        [
          "You make Christmas feel like home",
          "In a year of many moments, the ones spent close to you are still the ones my heart returns to most. May your Christmas be warm, surrounded by love, good food, sincere laughter and people who wish you well. Whatever comes next, we face it together, hand in hand, heart to heart."
        ],
        [
          "My favourite gift is you",
          "In a year of many moments, the ones spent close to you are still the ones my heart returns to most. May this season rest your heart, fill your table and remind you that better days are truly coming. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ]
      ],
      "tech-bro": [
        [
          "Merry Christmas, big man",
          "I see how hard you build, how much you carry quietly, and how you still show up for everybody around you. May light find the quiet corners of your life where you have been hoping for a breakthrough. Keep building and remember to rest too. Soft life is coming for you soon."
        ],
        [
          "Season greetings, tech bro",
          "I see how hard you build, how much you carry quietly, and how you still show up for everybody around you. May your Christmas be warm, surrounded by love, good food, sincere laughter and people who wish you well. More wins and open doors, boss. I dey your corner, proud of you always."
        ],
        [
          "Merry Christmas, code wizard",
          "I see how hard you build, how much you carry quietly, and how you still show up for everybody around you. May this season rest your heart, fill your table and remind you that better days are truly coming. May your ideas find honour and your name enter rooms of great opportunity."
        ],
        [
          "Christmas mode: activated",
          "I see how hard you build, how much you carry quietly, and how you still show up for everybody around you. I pray this Christmas brings healing, peace and joy that stays long after the decorations come down. No dulling, big man. The best chapters of your story are still ahead."
        ]
      ],
      "family": [
        [
          "Merry Christmas to the heart of home",
          "Your prayers, sacrifices and everyday love have carried this family through more than words can say. May your Christmas be warm, surrounded by love, good food, sincere laughter and people who wish you well. We love you deeply. May our home keep knowing peace, unity and long life."
        ],
        [
          "Season greetings, dear family",
          "Your prayers, sacrifices and everyday love have carried this family through more than words can say. May this season rest your heart, fill your table and remind you that better days are truly coming. Thank you for being our foundation. May you enjoy the fruits of your sacrifices."
        ],
        [
          "Merry Christmas, my first team",
          "Your prayers, sacrifices and everyday love have carried this family through more than words can say. I pray this Christmas brings healing, peace and joy that stays long after the decorations come down. Home will always be where your love is. We celebrate you today."
        ],
        [
          "Home for Christmas, always",
          "Your prayers, sacrifices and everyday love have carried this family through more than words can say. May light find the quiet corners of your life where you have been hoping for a breakthrough. May God keep you and reward you openly. This family is blessed by you."
        ]
      ],
      "others": [
        [
          "Season's greetings and warm wishes",
          "I may not say it often, but your presence and kindness this year have truly meant more than you know. May this season rest your heart, fill your table and remind you that better days are truly coming. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ],
        [
          "Merry Christmas to you",
          "I may not say it often, but your presence and kindness this year have truly meant more than you know. I pray this Christmas brings healing, peace and joy that stays long after the decorations come down. May good things locate you and the coming days be kinder and brighter."
        ],
        [
          "Warm wishes this Christmas",
          "I may not say it often, but your presence and kindness this year have truly meant more than you know. May light find the quiet corners of your life where you have been hoping for a breakthrough. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ],
        [
          "Joy to you this season",
          "I may not say it often, but your presence and kindness this year have truly meant more than you know. May your Christmas be warm, surrounded by love, good food, sincere laughter and people who wish you well. May you be surrounded by love and rewarded for every quiet effort."
        ]
      ]
    },
    "birthday": {
      "friends": [
        [
          "Happy birthday, my person",
          "Another year of you is another year of laughter, loyalty and the kind of friendship people pray to find. May this new age open the right doors and reward the effort you have been putting in quietly. Thank you for being family by choice. You have a friend who truly has your back."
        ],
        [
          "Birthday blessings, bestie",
          "Another year of you is another year of laughter, loyalty and the kind of friendship people pray to find. I pray this year brings you health, peace, favour and love that never makes you beg. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ],
        [
          "Happy birthday, partner in crime",
          "Another year of you is another year of laughter, loyalty and the kind of friendship people pray to find. May the dreams you whispered in private begin to answer you in public, one testimony after another. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ],
        [
          "Your day don reach",
          "Another year of you is another year of laughter, loyalty and the kind of friendship people pray to find. May you laugh more, worry less and receive the goodness you freely give to other people. We go again, my person, bigger and happier. I am rooting for you always."
        ]
      ],
      "lovers": [
        [
          "Happy birthday, my love",
          "The day you came into this world quietly prepared one of the greatest blessings my own life would ever receive. I pray this year brings you health, peace, favour and love that never makes you beg. Thank you for being my peace, my joy and my home, my darling."
        ],
        [
          "Birthday blessings, heartbeat",
          "The day you came into this world quietly prepared one of the greatest blessings my own life would ever receive. May the dreams you whispered in private begin to answer you in public, one testimony after another. Whatever comes next, we face it together, hand in hand, heart to heart."
        ],
        [
          "Happy birthday to my everything",
          "The day you came into this world quietly prepared one of the greatest blessings my own life would ever receive. May you laugh more, worry less and receive the goodness you freely give to other people. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ],
        [
          "Another year of loving you",
          "The day you came into this world quietly prepared one of the greatest blessings my own life would ever receive. May this new age open the right doors and reward the effort you have been putting in quietly. I love you deeply, and I will keep choosing you in every season of life."
        ]
      ],
      "tech-bro": [
        [
          "Happy birthday, big man",
          "I have watched you think, build and push through hard days, and I am genuinely proud of the man you are becoming. May the dreams you whispered in private begin to answer you in public, one testimony after another. More wins and open doors, boss. I dey your corner, proud of you always."
        ],
        [
          "Birthday blessings, tech bro",
          "I have watched you think, build and push through hard days, and I am genuinely proud of the man you are becoming. May you laugh more, worry less and receive the goodness you freely give to other people. May your ideas find honour and your name enter rooms of great opportunity."
        ],
        [
          "Happy birthday, code wizard",
          "I have watched you think, build and push through hard days, and I am genuinely proud of the man you are becoming. May this new age open the right doors and reward the effort you have been putting in quietly. No dulling, big man. The best chapters of your story are still ahead."
        ],
        [
          "Level up, my guy",
          "I have watched you think, build and push through hard days, and I am genuinely proud of the man you are becoming. I pray this year brings you health, peace, favour and love that never makes you beg. Keep building and remember to rest too. Soft life is coming for you soon."
        ]
      ],
      "family": [
        [
          "Happy birthday to our pillar",
          "Happy birthday to someone our home cannot do without. Your strength, prayers and sacrifices hold more of this family together than you realise. May you laugh more, worry less and receive the goodness you freely give to other people. Thank you for being our foundation. May you enjoy the fruits of your sacrifices."
        ],
        [
          "Birthday blessings, dear one",
          "Happy birthday to someone our home cannot do without. Your strength, prayers and sacrifices hold more of this family together than you realise. May this new age open the right doors and reward the effort you have been putting in quietly. Home will always be where your love is. We celebrate you today."
        ],
        [
          "Happy birthday, heart of home",
          "Happy birthday to someone our home cannot do without. Your strength, prayers and sacrifices hold more of this family together than you realise. I pray this year brings you health, peace, favour and love that never makes you beg. May God keep you and reward you openly. This family is blessed by you."
        ],
        [
          "Many happy returns",
          "Happy birthday to someone our home cannot do without. Your strength, prayers and sacrifices hold more of this family together than you realise. May the dreams you whispered in private begin to answer you in public, one testimony after another. We love you deeply. May our home keep knowing peace, unity and long life."
        ]
      ],
      "others": [
        [
          "Happy birthday to you",
          "Today is a good day to pause and honour the life you are living and the person you are becoming. May this new age open the right doors and reward the effort you have been putting in quietly. May good things locate you and the coming days be kinder and brighter."
        ],
        [
          "Birthday wishes, warmly",
          "Today is a good day to pause and honour the life you are living and the person you are becoming. I pray this year brings you health, peace, favour and love that never makes you beg. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ],
        [
          "Cheers to your new age",
          "Today is a good day to pause and honour the life you are living and the person you are becoming. May the dreams you whispered in private begin to answer you in public, one testimony after another. May you be surrounded by love and rewarded for every quiet effort."
        ],
        [
          "Happy birthday, enjoy your day",
          "Today is a good day to pause and honour the life you are living and the person you are becoming. May you laugh more, worry less and receive the goodness you freely give to other people. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ]
      ]
    },
    "anniversary": {
      "friends": [
        [
          "Happy anniversary, my person",
          "Watching your love grow has been a quiet lesson in patience, friendship and choosing each other on ordinary days too. May the years ahead deepen your friendship, protect your peace and multiply your laughter together. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ],
        [
          "Cheers to another year, my person",
          "Watching your love grow has been a quiet lesson in patience, friendship and choosing each other on ordinary days too. I pray your home remains a soft place to land and your love keeps maturing beautifully. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ],
        [
          "Love, still going strong, my person",
          "Watching your love grow has been a quiet lesson in patience, friendship and choosing each other on ordinary days too. May you keep growing together, forgiving quickly and celebrating even the small wins side by side. We go again, my person, bigger and happier. I am rooting for you always."
        ]
      ],
      "lovers": [
        [
          "Happy anniversary, my love",
          "Another year beside you has taught me that real love is not loud, it is steady, kind and always present. I pray your home remains a soft place to land and your love keeps maturing beautifully. Whatever comes next, we face it together, hand in hand, heart to heart."
        ],
        [
          "Cheers to another year, my love",
          "Another year beside you has taught me that real love is not loud, it is steady, kind and always present. May you keep growing together, forgiving quickly and celebrating even the small wins side by side. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ],
        [
          "Love, still going strong, my love",
          "Another year beside you has taught me that real love is not loud, it is steady, kind and always present. May God renew your strength, bless your plans and fill your home with health and peace. I love you deeply, and I will keep choosing you in every season of life."
        ]
      ],
      "tech-bro": [
        [
          "Happy anniversary, big man",
          "Behind all the building and busy days, the way you protect and honour your home truly inspires me. May you keep growing together, forgiving quickly and celebrating even the small wins side by side. May your ideas find honour and your name enter rooms of great opportunity."
        ],
        [
          "Cheers to another year, big man",
          "Behind all the building and busy days, the way you protect and honour your home truly inspires me. May God renew your strength, bless your plans and fill your home with health and peace. No dulling, big man. The best chapters of your story are still ahead."
        ],
        [
          "Love, still going strong, big man",
          "Behind all the building and busy days, the way you protect and honour your home truly inspires me. May the years ahead deepen your friendship, protect your peace and multiply your laughter together. Keep building and remember to rest too. Soft life is coming for you soon."
        ]
      ],
      "family": [
        [
          "Happy anniversary, dear family",
          "Happy anniversary to a union that blesses this whole family. Your love has given us stability, laughter and a beautiful example to follow. May God renew your strength, bless your plans and fill your home with health and peace. Home will always be where your love is. We celebrate you today."
        ],
        [
          "Cheers to another year, dear family",
          "Happy anniversary to a union that blesses this whole family. Your love has given us stability, laughter and a beautiful example to follow. May the years ahead deepen your friendship, protect your peace and multiply your laughter together. May God keep you and reward you openly. This family is blessed by you."
        ],
        [
          "Love, still going strong, dear family",
          "Happy anniversary to a union that blesses this whole family. Your love has given us stability, laughter and a beautiful example to follow. I pray your home remains a soft place to land and your love keeps maturing beautifully. We love you deeply. May our home keep knowing peace, unity and long life."
        ]
      ],
      "others": [
        [
          "Happy anniversary",
          "Your commitment to each other is something worth celebrating, and I am glad to witness another year of it. May the years ahead deepen your friendship, protect your peace and multiply your laughter together. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ],
        [
          "Cheers to another year",
          "Your commitment to each other is something worth celebrating, and I am glad to witness another year of it. I pray your home remains a soft place to land and your love keeps maturing beautifully. May you be surrounded by love and rewarded for every quiet effort."
        ],
        [
          "Love, still going strong",
          "Your commitment to each other is something worth celebrating, and I am glad to witness another year of it. May you keep growing together, forgiving quickly and celebrating even the small wins side by side. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ]
      ]
    },
    "new-year": {
      "friends": [
        [
          "Happy New Year, my person",
          "If this year taught me anything, it is that good friends make even hard seasons lighter to carry. May this year answer old prayers, restore what was lost and surprise you with unexpected goodness. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ],
        [
          "Welcome to your year, my person",
          "If this year taught me anything, it is that good friends make even hard seasons lighter to carry. I pray for open doors, sound health, clear direction and courage for every opportunity ahead. We go again, my person, bigger and happier. I am rooting for you always."
        ],
        [
          "New year, new blessings, my person",
          "If this year taught me anything, it is that good friends make even hard seasons lighter to carry. May old worries lose their power, your work bear fruit and your heart stay hopeful. Thank you for being family by choice. You have a friend who truly has your back."
        ]
      ],
      "lovers": [
        [
          "Happy New Year, my love",
          "Whatever this year brings, my favourite plan is still simple: face it together, hand in hand, heart to heart. I pray for open doors, sound health, clear direction and courage for every opportunity ahead. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ],
        [
          "Welcome to your year, my love",
          "Whatever this year brings, my favourite plan is still simple: face it together, hand in hand, heart to heart. May old worries lose their power, your work bear fruit and your heart stay hopeful. I love you deeply, and I will keep choosing you in every season of life."
        ],
        [
          "New year, new blessings, my love",
          "Whatever this year brings, my favourite plan is still simple: face it together, hand in hand, heart to heart. May help find you early, favour locate you and joy stay with you all year. Thank you for being my peace, my joy and my home, my darling."
        ]
      ],
      "tech-bro": [
        [
          "Happy New Year, big man",
          "You ended last year building through pressure, and I believe this year will reward the seeds nobody saw you plant. May old worries lose their power, your work bear fruit and your heart stay hopeful. No dulling, big man. The best chapters of your story are still ahead."
        ],
        [
          "Welcome to your year, big man",
          "You ended last year building through pressure, and I believe this year will reward the seeds nobody saw you plant. May help find you early, favour locate you and joy stay with you all year. Keep building and remember to rest too. Soft life is coming for you soon."
        ],
        [
          "New year, new blessings, big man",
          "You ended last year building through pressure, and I believe this year will reward the seeds nobody saw you plant. May this year answer old prayers, restore what was lost and surprise you with unexpected goodness. More wins and open doors, boss. I dey your corner, proud of you always."
        ]
      ],
      "family": [
        [
          "Happy New Year, dear family",
          "We crossed into another year together, and that alone is a testimony I do not take lightly at all. May help find you early, favour locate you and joy stay with you all year. May God keep you and reward you openly. This family is blessed by you."
        ],
        [
          "Welcome to your year, dear family",
          "We crossed into another year together, and that alone is a testimony I do not take lightly at all. May this year answer old prayers, restore what was lost and surprise you with unexpected goodness. We love you deeply. May our home keep knowing peace, unity and long life."
        ],
        [
          "New year, new blessings, dear family",
          "We crossed into another year together, and that alone is a testimony I do not take lightly at all. I pray for open doors, sound health, clear direction and courage for every opportunity ahead. Thank you for being our foundation. May you enjoy the fruits of your sacrifices."
        ]
      ],
      "others": [
        [
          "Happy New Year",
          "A fresh year is a gentle reminder that life still has beautiful chapters waiting to be written for you. May this year answer old prayers, restore what was lost and surprise you with unexpected goodness. May you be surrounded by love and rewarded for every quiet effort."
        ],
        [
          "Welcome to your year",
          "A fresh year is a gentle reminder that life still has beautiful chapters waiting to be written for you. I pray for open doors, sound health, clear direction and courage for every opportunity ahead. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ],
        [
          "New year, new blessings",
          "A fresh year is a gentle reminder that life still has beautiful chapters waiting to be written for you. May old worries lose their power, your work bear fruit and your heart stay hopeful. May good things locate you and the coming days be kinder and brighter."
        ]
      ]
    },
    "congratulations": {
      "friends": [
        [
          "Congratulations, my person",
          "I know the nights, the doubts and the quiet effort behind this win, and nobody deserves this moment more than you. May this achievement open bigger doors and remind you that you are capable of great things. We go again, my person, bigger and happier. I am rooting for you always."
        ],
        [
          "You did it, my person",
          "I know the nights, the doubts and the quiet effort behind this win, and nobody deserves this moment more than you. I pray this win becomes a foundation, and greater opportunities keep finding you prepared and ready. Thank you for being family by choice. You have a friend who truly has your back."
        ],
        [
          "Big win energy, my person",
          "I know the nights, the doubts and the quiet effort behind this win, and nobody deserves this moment more than you. Enjoy this moment fully, you earned it. Your consistency will keep speaking for you. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ]
      ],
      "lovers": [
        [
          "Congratulations, my love",
          "Watching you work for this and finally hold it in your hands fills my heart with a pride words cannot carry. I pray this win becomes a foundation, and greater opportunities keep finding you prepared and ready. I love you deeply, and I will keep choosing you in every season of life."
        ],
        [
          "You did it, my love",
          "Watching you work for this and finally hold it in your hands fills my heart with a pride words cannot carry. Enjoy this moment fully, you earned it. Your consistency will keep speaking for you. Thank you for being my peace, my joy and my home, my darling."
        ],
        [
          "Big win energy, my love",
          "Watching you work for this and finally hold it in your hands fills my heart with a pride words cannot carry. May favour follow this success and your next level come with peace and honour. Whatever comes next, we face it together, hand in hand, heart to heart."
        ]
      ],
      "tech-bro": [
        [
          "Congratulations, big man",
          "You built, you waited, you stayed consistent when results were slow, and now the evidence is speaking for itself. Enjoy this moment fully, you earned it. Your consistency will keep speaking for you. Keep building and remember to rest too. Soft life is coming for you soon."
        ],
        [
          "You did it, big man",
          "You built, you waited, you stayed consistent when results were slow, and now the evidence is speaking for itself. May favour follow this success and your next level come with peace and honour. More wins and open doors, boss. I dey your corner, proud of you always."
        ],
        [
          "Big win energy, big man",
          "You built, you waited, you stayed consistent when results were slow, and now the evidence is speaking for itself. May this achievement open bigger doors and remind you that you are capable of great things. May your ideas find honour and your name enter rooms of great opportunity."
        ]
      ],
      "family": [
        [
          "Congratulations, dear family",
          "This win belongs to you, but it lifts this whole family, because your rising has always carried others with it. May favour follow this success and your next level come with peace and honour. We love you deeply. May our home keep knowing peace, unity and long life."
        ],
        [
          "You did it, dear family",
          "This win belongs to you, but it lifts this whole family, because your rising has always carried others with it. May this achievement open bigger doors and remind you that you are capable of great things. Thank you for being our foundation. May you enjoy the fruits of your sacrifices."
        ],
        [
          "Big win energy, dear family",
          "This win belongs to you, but it lifts this whole family, because your rising has always carried others with it. I pray this win becomes a foundation, and greater opportunities keep finding you prepared and ready. Home will always be where your love is. We celebrate you today."
        ]
      ],
      "others": [
        [
          "Congratulations",
          "Behind this achievement is discipline and courage that many people never saw, and it deserves to be celebrated properly. May this achievement open bigger doors and remind you that you are capable of great things. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ],
        [
          "You did it",
          "Behind this achievement is discipline and courage that many people never saw, and it deserves to be celebrated properly. I pray this win becomes a foundation, and greater opportunities keep finding you prepared and ready. May good things locate you and the coming days be kinder and brighter."
        ],
        [
          "Big win energy",
          "Behind this achievement is discipline and courage that many people never saw, and it deserves to be celebrated properly. Enjoy this moment fully, you earned it. Your consistency will keep speaking for you. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ]
      ]
    },
    "thank-you": {
      "friends": [
        [
          "Thank you so much, my person",
          "When life got heavy, you did not just send words, you showed up, stayed close and helped me breathe again. May life return your kindness to you in ways that will leave you truly amazed. Thank you for being family by choice. You have a friend who truly has your back."
        ],
        [
          "Grateful for you, my person",
          "When life got heavy, you did not just send words, you showed up, stayed close and helped me breathe again. May help find you quickly, your burdens be lifted and your heart keep smiling. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ],
        [
          "You are appreciated, my person",
          "When life got heavy, you did not just send words, you showed up, stayed close and helped me breathe again. I pray God blesses your work, protects your home and surrounds you with genuine love. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ]
      ],
      "lovers": [
        [
          "Thank you so much, my love",
          "You have loved me in my strong moments and my weak ones, and that kind of love changes a person forever. May help find you quickly, your burdens be lifted and your heart keep smiling. Thank you for being my peace, my joy and my home, my darling."
        ],
        [
          "Grateful for you, my love",
          "You have loved me in my strong moments and my weak ones, and that kind of love changes a person forever. I pray God blesses your work, protects your home and surrounds you with genuine love. Whatever comes next, we face it together, hand in hand, heart to heart."
        ],
        [
          "You are appreciated, my love",
          "You have loved me in my strong moments and my weak ones, and that kind of love changes a person forever. Your goodness will not go unrewarded. May open doors and good news find you soon. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ]
      ],
      "tech-bro": [
        [
          "Thank you so much, big man",
          "You came through for me with your time, your skill and your heart, and I have not forgotten any of it. I pray God blesses your work, protects your home and surrounds you with genuine love. More wins and open doors, boss. I dey your corner, proud of you always."
        ],
        [
          "Grateful for you, big man",
          "You came through for me with your time, your skill and your heart, and I have not forgotten any of it. Your goodness will not go unrewarded. May open doors and good news find you soon. May your ideas find honour and your name enter rooms of great opportunity."
        ],
        [
          "You are appreciated, big man",
          "You came through for me with your time, your skill and your heart, and I have not forgotten any of it. May life return your kindness to you in ways that will leave you truly amazed. No dulling, big man. The best chapters of your story are still ahead."
        ]
      ],
      "family": [
        [
          "Thank you so much, dear family",
          "So much of what I am today stands on sacrifices you made quietly, prayers you prayed and love you never withdrew. Your goodness will not go unrewarded. May open doors and good news find you soon. Thank you for being our foundation. May you enjoy the fruits of your sacrifices."
        ],
        [
          "Grateful for you, dear family",
          "So much of what I am today stands on sacrifices you made quietly, prayers you prayed and love you never withdrew. May life return your kindness to you in ways that will leave you truly amazed. Home will always be where your love is. We celebrate you today."
        ],
        [
          "You are appreciated, dear family",
          "So much of what I am today stands on sacrifices you made quietly, prayers you prayed and love you never withdrew. May help find you quickly, your burdens be lifted and your heart keep smiling. May God keep you and reward you openly. This family is blessed by you."
        ]
      ],
      "others": [
        [
          "Thank you so much",
          "Your kindness reached me at exactly the right time, and I want you to know it truly made a difference. May life return your kindness to you in ways that will leave you truly amazed. May good things locate you and the coming days be kinder and brighter."
        ],
        [
          "Grateful for you",
          "Your kindness reached me at exactly the right time, and I want you to know it truly made a difference. May help find you quickly, your burdens be lifted and your heart keep smiling. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ],
        [
          "You are appreciated",
          "Your kindness reached me at exactly the right time, and I want you to know it truly made a difference. I pray God blesses your work, protects your home and surrounds you with genuine love. May you be surrounded by love and rewarded for every quiet effort."
        ]
      ]
    },
    "just-because": {
      "friends": [
        [
          "Just because, my person",
          "No occasion, no big announcement, just a reminder that your friendship is one of my life's quiet blessings. May today remind you that you are valued, prayed for and deeply appreciated always. More memories, more wins, more reasons to celebrate us. I appreciate you deeply."
        ],
        [
          "Thinking of you, my person",
          "No occasion, no big announcement, just a reminder that your friendship is one of my life's quiet blessings. I pray something good finds you soon and makes you smile from your heart. Stay soft, stay strong, stay yourself. I am grateful to call you my friend."
        ],
        [
          "A small surprise for you, my person",
          "No occasion, no big announcement, just a reminder that your friendship is one of my life's quiet blessings. Keep going and keep believing. Your presence makes rooms warmer and burdens lighter. We go again, my person, bigger and happier. I am rooting for you always."
        ]
      ],
      "lovers": [
        [
          "Just because, my love",
          "I do not need a special date to tell you that loving you is still my favourite part of every day. I pray something good finds you soon and makes you smile from your heart. Whatever comes next, we face it together, hand in hand, heart to heart."
        ],
        [
          "Thinking of you, my love",
          "I do not need a special date to tell you that loving you is still my favourite part of every day. Keep going and keep believing. Your presence makes rooms warmer and burdens lighter. You are loved beyond measure and beyond distance. Never doubt that, my love."
        ],
        [
          "A small surprise for you, my love",
          "I do not need a special date to tell you that loving you is still my favourite part of every day. May peace settle in your heart and favour locate you in beautiful ways. I love you deeply, and I will keep choosing you in every season of life."
        ]
      ],
      "tech-bro": [
        [
          "Just because, big man",
          "In between all the building and pressure, I wanted you to receive something that simply says I see you. Keep going and keep believing. Your presence makes rooms warmer and burdens lighter. May your ideas find honour and your name enter rooms of great opportunity."
        ],
        [
          "Thinking of you, big man",
          "In between all the building and pressure, I wanted you to receive something that simply says I see you. May peace settle in your heart and favour locate you in beautiful ways. No dulling, big man. The best chapters of your story are still ahead."
        ],
        [
          "A small surprise for you, big man",
          "In between all the building and pressure, I wanted you to receive something that simply says I see you. May today remind you that you are valued, prayed for and deeply appreciated always. Keep building and remember to rest too. Soft life is coming for you soon."
        ]
      ],
      "family": [
        [
          "Just because, dear family",
          "Distance and busy days can never change the fact that home, for me, will always be you people. May peace settle in your heart and favour locate you in beautiful ways. Home will always be where your love is. We celebrate you today."
        ],
        [
          "Thinking of you, dear family",
          "Distance and busy days can never change the fact that home, for me, will always be you people. May today remind you that you are valued, prayed for and deeply appreciated always. May God keep you and reward you openly. This family is blessed by you."
        ],
        [
          "A small surprise for you, dear family",
          "Distance and busy days can never change the fact that home, for me, will always be you people. I pray something good finds you soon and makes you smile from your heart. We love you deeply. May our home keep knowing peace, unity and long life."
        ]
      ],
      "others": [
        [
          "Just because",
          "You crossed my mind today, and I wanted you to know that your life and presence genuinely matter to people. May today remind you that you are valued, prayed for and deeply appreciated always. Warm wishes to you. Your story still has beautiful pages ahead, keep hoping."
        ],
        [
          "Thinking of you",
          "You crossed my mind today, and I wanted you to know that your life and presence genuinely matter to people. I pray something good finds you soon and makes you smile from your heart. May you be surrounded by love and rewarded for every quiet effort."
        ],
        [
          "A small surprise for you",
          "You crossed my mind today, and I wanted you to know that your life and presence genuinely matter to people. Keep going and keep believing. Your presence makes rooms warmer and burdens lighter. Wishing you health, happiness and beautiful days ahead, from my heart to yours."
        ]
      ]
    }
  };

  // Expanded groups and messages: every group gets heartfelt variants
  // for every occasion. New groups get 3 variants per occasion,
  // original groups get 2 extra variants per occasion. Each message
  // joins a group-specific heart line, an occasion wish and a
  // group-specific closer, so every full message is unique, at
  // least 35 words, warm and respectful where the group calls for it.
  var EXTRA_VOICE = {"friends": {"address": ["my person", "my friend", "partner in crime"], "tones": ["grateful", "funny"], "heart": ["Some friendships quietly become family, and yours has done exactly that in my life without any noise or announcement.", "You have laughed with me in good times and stood close in the hard ones, and I have never forgotten either."], "closer": ["Thank you for always showing up. I pray life shows up for you in big, beautiful ways too.", "No wahala between us, ever. I am proud of you and I will always be in your corner."]}, "lovers": {"address": ["my love", "my darling", "my heartbeat"], "tones": ["romantic", "warm"], "heart": ["Loving you has taught my heart a softer language, one made of patience, laughter, prayer and choosing each other daily.", "Every ordinary day feels a little more golden because your love is woven quietly through the middle of it."], "closer": ["I will keep loving you with intention, in words and in action, for as long as God gives us breath.", "You are my peace and my favourite answered prayer. Thank you for making love feel safe and sweet."]}, "tech-bro": {"address": ["big man", "boss", "tech bro"], "tones": ["proud", "funny"], "heart": ["Behind every late night, every deadline and every quiet sacrifice, I see a man building something that will outlive the struggle.", "Your consistency is inspiring, even on the days nobody claps for you or sees how much you carry."], "closer": ["Keep going, but rest when you need to. Your soft life season is loading, and I am proud of you.", "More open doors, more honour, more money with peace of mind. I dey your corner always, big man."]}, "family": {"address": ["dear family", "my people", "heart of home"], "tones": ["grateful", "warm"], "heart": ["Family is the first place love taught me its name, and every sacrifice made for this home still speaks loudly.", "Through distance, busy seasons and changing times, the bond we share remains one of God's kindest gifts to me."], "closer": ["May God keep this family in unity, health and long life. I love you all more than words can carry.", "Home will always be where your love is. Thank you for prayers, covering and a place to belong."]}, "others": {"address": ["dear one", "friend", "special one"], "tones": ["warm", "grateful"], "heart": ["Sometimes a person crosses your path and leaves warmth behind without even knowing how much it mattered to others.", "Your presence carries a quiet goodness, and people around you are better for the kindness you give so freely."], "closer": ["May life repay your goodness openly, with health, peace and people who celebrate you the way you deserve.", "Wishing you beautiful days ahead and reasons to smile from your heart. You are appreciated more than you know."]}, "bestie": {"address": ["bestie", "my bestie", "my forever person"], "tones": ["warm", "funny", "grateful"], "heart": ["Bestie, you know my stories before I finish telling them, and you have loved me through every version of myself.", "You are my emergency contact for laughter, tears, gist and prayer, and life simply makes more sense with you in it.", "Some people are friends, but you are family I got to choose, and choosing you remains one of my best decisions."], "closer": ["Thank you for being my safe place and my loudest cheerleader. Besties for life, no negotiation, no expiry date.", "May your own dreams locate you quickly. I will be front row, screaming your name when they do, bestie.", "I appreciate you deeply, today and always. Whatever life brings, we face it together, side by side, heart to heart."]}, "parents": {"address": ["Mummy and Daddy", "my dear parents", "my first heroes"], "tones": ["grateful", "warm", "proud"], "heart": ["Mummy and Daddy, your sacrifices built the ground I stand on today, including the ones you made silently so we would not worry.", "Your prayers have carried me through seasons I did not even understand, and your love remains my safest covering on earth.", "Everything good in me has your fingerprints on it, from your discipline to your kindness to your unshakeable faith in God."], "closer": ["May God reward you openly, keep you in health and long life, and let you enjoy the fruits of your labour.", "Thank you for loving us with everything you had. I honour you today and I will keep making you proud.", "I pray your latter days are sweeter than the former, filled with peace, honour, laughter and answered prayers."]}, "siblings": {"address": ["my sibling", "my own blood", "partner in crime"], "tones": ["warm", "funny", "proud"], "heart": ["Growing up with you gave me a built in friend, a rival for the last piece of meat, and a witness to my whole story.", "We may argue like it is our full time job, but nobody should ever try you, because my blood will always defend you.", "You know where all the family stories are buried, and somehow you still choose to love me through every chapter."], "closer": ["I am proud of the person you are becoming. May life favour you loudly and keep us close for life.", "Same house, same blood, same team forever. Thank you for being my person since day one, no wahala.", "May God bless your hustle, guard your heart and give you wins worth celebrating together as a family."]}, "uncles": {"address": ["Uncle", "my dear Uncle", "Uncle mi"], "tones": ["grateful", "warm", "proud"], "heart": ["Uncle, your guidance, jokes and timely support have carried this family more times than people may ever fully know or say.", "You have been a father figure, a protector and a steady voice of wisdom, and I honour the place you hold in our lives.", "Sir, the respect I have for you is deep, because you show up for family with strength, humour and a generous heart."], "closer": ["May God bless you with long life, good health and honour, and reward every seed you have sown into this family.", "Thank you for standing for us, Uncle. I pray your own children and dreams rise and make you proud.", "We celebrate you today, sir. May favour locate you, may peace guard your home, and may your strength never fail."]}, "aunties": {"address": ["Aunty", "my dear Aunty", "Aunty mi"], "tones": ["grateful", "warm", "proud"], "heart": ["Aunty, your love has a way of making everybody feel covered, fed, prayed for and remembered, all at the same time.", "You are grace, strength and softness in one person, and this family is warmer because your heart is in it.", "Ma, your advice, your laughter and your open door have blessed more lives than you may ever count or imagine."], "closer": ["May God honour you openly, keep you in health and long life, and fill your home with the joy you give others.", "Thank you for mothering us in your own beautiful way, Aunty. I pray soft life finds you and stays with you.", "We celebrate you today, ma. May your prayers return to you as testimonies, and may your strength be renewed daily."]}, "relatives": {"address": ["my dear relative", "family", "my own person"], "tones": ["warm", "grateful", "proud"], "heart": ["Family ties are a gift we did not choose, yet I am grateful that life connected my story to yours in this way.", "Even when distance and busy seasons keep us apart, knowing we share blood and history still means something deep to me.", "Our family story has many chapters, and your place in it matters, in the laughter, the lessons and the love we share."], "closer": ["May God keep you and your household in peace, health and favour, and may we gather more often for joy, not only emergencies.", "Wishing you open doors and quiet victories. Family is family, and I am glad you are part of mine.", "May love, unity and long life follow our whole family tree, and may your own branch flourish beautifully this year."]}, "grandparents": {"address": ["Grandma and Grandpa", "our dear grandparents", "my dear grandparents"], "tones": ["grateful", "warm", "proud"], "heart": ["Your lives are living history, full of prayers, sacrifices and stories that still teach this family how to stand strong.", "The love you poured into generations before us is the reason many of us can dream, pray and hope today.", "Every wrinkle carries wisdom, every prayer you whisper still covers us, and your presence is a blessing we never take lightly."], "closer": ["May God keep you in health, peace and long life, surrounded by children and grandchildren who honour you well.", "Thank you for your prayers and your legacy. We pray your days are gentle, joyful and full of honour.", "We celebrate you today with full hearts. May your latter years be sweet, and may your blessings speak for generations."]}, "cousins": {"address": ["cousin", "my cousin", "cousin mi"], "tones": ["funny", "warm", "proud"], "heart": ["Cousin, you are the family member who doubles as a friend, and every gathering is louder and better when you arrive.", "We grew up sharing secrets, snacks and family gist, and that bond still feels like one of life's sweetest gifts.", "You understand the family madness from the inside, which is exactly why laughing with you heals something in me."], "closer": ["May your wins come loudly this year, cousin. I will be there celebrating like it is my own testimony.", "Cousins for life, no dulling. Thank you for the laughter, the loyalty and the memories we keep making together.", "I am proud of you and rooting for you always. May favour, money and peace of mind locate you quickly."]}, "mentor-boss": {"address": ["my mentor", "Boss", "sir and ma"], "tones": ["grateful", "proud", "warm"], "heart": ["Your guidance has shaped how I think, work and carry myself, and I do not take that investment in me lightly.", "You corrected me with wisdom, opened doors with generosity and believed in my growth before the results were visible to anyone.", "Leadership looks good on you because you lead with excellence and humanity, and working under you has stretched me in the best ways."], "closer": ["Thank you for pouring into me. May God honour your labour, expand your influence and reward you openly in due season.", "I pray for greater wisdom, health and open doors for you, and I hope to make your investment in me proud.", "With gratitude and respect, I celebrate you today. May your own dreams receive the same support you give others."]}, "pastor": {"address": ["Pastor", "my dear Pastor", "sir and ma"], "tones": ["grateful", "warm", "proud"], "heart": ["Pastor, your prayers, teaching and quiet sacrifices have strengthened my faith and steadied my life in seasons I could not explain.", "You shepherd people with patience and truth, and many of us are standing today because you refused to give up on us.", "Your words have corrected, comforted and redirected me more times than you know, and I honour the grace of God on your life."], "closer": ["May God renew your strength, bless your family and reward every hidden labour with open testimonies and lasting fruit.", "Thank you for standing in the gap for us. I pray fresh oil, long life and peace over you and your household.", "With honour and gratitude, I celebrate you today. May the God you serve honour you before men in beautiful ways."]}, "colleagues": {"address": ["my colleague", "team", "work family"], "tones": ["warm", "proud", "grateful"], "heart": ["Work is easier and days are lighter because of colleagues like you who bring competence, kindness and good energy to the team.", "I appreciate how you show up, share knowledge and keep things moving even when deadlines are doing the most.", "Beyond the tasks and meetings, your presence has made this workplace feel a little more human and a lot more bearable."], "closer": ["Wishing you growth, recognition and wins that match your effort. Thank you for being a great person to work with.", "May your career open up beautifully this year, with favour, good health and people who value what you bring.", "Cheers to more collaboration and less wahala. I am glad our paths crossed in this season of work and life."]}, "neighbours": {"address": ["my good neighbour", "neighbour", "next door family"], "tones": ["warm", "grateful", "funny"], "heart": ["A good neighbour is a quiet blessing, and your kindness, greetings and watchful presence make this street feel safer and warmer.", "Thank you for the small things that are never really small, the check ins, the help and the peace you bring around here.", "Living near people with good hearts is a gift, and I do not take the harmony we share for granted at all."], "closer": ["May God bless your home with peace, health and provision, and reward the kindness you show this neighbourhood daily.", "Wishing you and your household beautiful days ahead. Thank you for being the kind of neighbour everybody prays for.", "May favour locate your family, may your doors open to good news, and may our street keep knowing peace."]}};
  var OCCASION_WISHES = {"boxing-day": {"head": ["Happy Boxing Day, {a}", "Boxing Day blessings, {a}", "Unwrap some love, {a}"], "wish": ["After all the Christmas rush, I pray today gives you real rest, warm leftovers, easy laughter and time with people who make your heart feel at home.", "Boxing Day is for gratitude after the celebration, so thank you for every gift of love, prayer, food and kindness you shared with us this season.", "May today unwrap fresh joy for you, with family visits, generous hearts, sweet memories and a gentle reminder that you are deeply loved and appreciated."]}, "christmas": {"head": ["Merry Christmas, {a}", "Season greetings, {a}", "Christmas blessings, {a}"], "wish": ["This Christmas, I pray your home is filled with peace, good food, sincere laughter and the warmth of people who truly love you.", "May the joy of this season rest your heart, answer quiet prayers and remind you that better days are truly coming.", "I pray light finds every corner of your life this Christmas, bringing healing, favour and reasons to dance with gratitude."]}, "birthday": {"head": ["Happy birthday, {a}", "Birthday blessings, {a}", "Cheers to you, {a}"], "wish": ["On your birthday, I pray this new year of your life brings health, favour, open doors and joy that does not need announcement.", "May this next chapter reward your quiet efforts, surprise you with goodness and surround you with people who celebrate you well.", "I pray long life, peace of mind and beautiful testimonies follow you into this new age, today and every day after."]}, "anniversary": {"head": ["Happy anniversary, {a}", "Cheers to love, {a}", "Anniversary blessings, {a}"], "wish": ["This anniversary is proof that love, patience and grace can build something beautiful that time only makes stronger and sweeter.", "May the years ahead bring deeper laughter, fresh romance, answered prayers and a home that keeps knowing peace and plenty.", "I celebrate the commitment, friendship and tenderness in this union, and I pray God keeps renewing your love daily."]}, "new-year": {"head": ["Happy New Year, {a}", "New Year blessings, {a}", "Cheers to a fresh start, {a}"], "wish": ["This new year, I pray doors open with ease, your health stays strong and your efforts finally meet the honour they deserve.", "May the months ahead bring clarity, favour, good news and the courage to walk boldly into everything God has prepared for you.", "I pray this year is kinder, richer and more peaceful, with testimonies that make last year's tears make sense at last."]}, "congratulations": {"head": ["Congratulations, {a}", "You did it, {a}", "Big congratulations, {a}"], "wish": ["This win did not happen by luck alone, it carries your discipline, prayers and persistence, and it deserves to be celebrated loudly.", "I am so proud of how far you have come, and I pray this breakthrough is only the beginning of greater open doors.", "May this achievement bring honour, fresh opportunities and the confidence to aim even higher in the seasons ahead of you."]}, "thank-you": {"head": ["Thank you, {a}", "With gratitude, {a}", "I appreciate you, {a}"], "wish": ["Thank you for the help, prayers, patience and kindness you gave when it truly mattered, even when nobody was watching or clapping.", "Your support made a hard season lighter, and I carry that gratitude with me more deeply than these words can fully express.", "May God repay you openly for every seed of kindness you sowed into my life, in health, favour and answered prayers."]}, "just-because": {"head": ["Just because, {a}", "Thinking of you, {a}", "A small surprise for you, {a}"], "wish": ["No occasion and no big announcement, just a reminder that you are valued, prayed for and appreciated more than you know.", "You crossed my mind today, and I wanted your heart to receive a little warmth, encouragement and sincere good wishes from me.", "May something good find you soon, make you smile from your heart and remind you that your story still has beautiful pages."]}};
  // WhatsApp groups speak in plural voice: admins, members, shared
  // gist, group memories and everybody celebrating together.
  var WHATSAPP_VOICE = {
    "tech-group": {
      address: ["tech family", "builders", "my tech people"], tones: ["proud", "funny", "grateful"],
      heart: [
        "This tech group has carried late night debugging, job links, honest reviews and the kind of encouragement that keeps builders building when motivation is low.",
        "From shared resources to quick answers and loud celebrations for every small win, this group proves that nobody has to grow in tech alone.",
        "Admins and members alike have made this space useful, funny and safe for questions, and that culture is worth celebrating properly together."
      ],
      closer: [
        "May our laptops stay charged, our code ship cleanly and our soft life season arrive with money and peace of mind.",
        "More open doors, remote roles, clients and honour for everybody here. We rise together, and nobody gets left behind in this group.",
        "Thank you all for the knowledge and ginger. May the next level locate every member, one beautiful testimony after another."
      ]
    },
    "school-class-group": {
      address: ["class family", "my classmates", "school family"], tones: ["warm", "funny", "proud"],
      heart: [
        "This class group holds our jokes, old photos, assignment reminders and memories that still make us laugh like we are back in the classroom together.",
        "Through exams, punishments, celebrations and plenty gist, we became more than classmates, we became a small family with a shared story.",
        "Admins keep this group alive, members keep the laughter coming, and every reunion message reminds us how special those school days were."
      ],
      closer: [
        "May every classmate win in life, and may our next reunion be full of good news, fine pictures and genuine joy.",
        "Class family for life, no dulling. Thank you all for the memories, the loyalty and the love that distance cannot finish.",
        "I pray favour, health and open doors for everybody here, and may we keep celebrating one another for many years."
      ]
    },
    "family-group": {
      address: ["family", "my people", "dear family group"], tones: ["grateful", "warm", "proud"],
      heart: [
        "This family group keeps us close across distance, with prayers, announcements, old pictures and the kind of love that always finds its way home.",
        "Through celebrations and difficult seasons, this family has shown up for one another with food, money, advice, laughter and covering prayers.",
        "Admins and elders keep order here, younger ones bring the energy, and together we carry a family name and story worth honouring."
      ],
      closer: [
        "May God keep this family in unity, health and long life, and may we gather more often for joy than emergencies.",
        "Thank you all for love that never expires. May every household here know peace, provision and beautiful answered prayers.",
        "Our family tree will flourish in every branch. I love and appreciate every one of you, today and always."
      ]
    },
    "church-group": {
      address: ["church family", "beloved family", "fellowship family"], tones: ["grateful", "warm", "proud"],
      heart: [
        "This church group has carried prayers, testimonies, service reminders and encouragement that strengthened many of us in seasons nobody else fully understood.",
        "From workers to members, this fellowship shows what love looks like when people pray, serve, give and stand with one another faithfully.",
        "Admins keep us informed, intercessors keep us covered, and every testimony shared here reminds us that God is still doing wonders among us."
      ],
      closer: [
        "May God bless every home represented here with peace, health, favour and testimonies that will make this group shout for joy.",
        "Thank you all for fellowship that feels like family. May grace multiply in our lives and in our church continually.",
        "I pray fresh strength for our leaders and workers, and open heavens over every member in Jesus name, amen."
      ]
    },
    "office-team": {
      address: ["team", "office family", "my people at work"], tones: ["proud", "grateful", "funny"],
      heart: [
        "This office team makes deadlines lighter with competence, humour, shared knowledge and the kind of support that turns pressure into progress together.",
        "From quick updates to covering for one another, this group proves that good colleagues can become a real work family over time.",
        "Admins keep us aligned, everybody brings their strength, and even on stressful days somebody here finds a way to make us laugh."
      ],
      closer: [
        "May our targets be met, our efforts recognised and our careers open up with favour, health and peace of mind.",
        "Thank you all for teamwork without wahala. More wins, more growth and more reasons to celebrate together as a team.",
        "I appreciate every person here. May promotion, good news and soft life locate us one after another this season."
      ]
    },
    "study-group": {
      address: ["study family", "my reading partners", "future graduates"], tones: ["proud", "grateful", "funny"],
      heart: [
        "This study group has shared notes, past questions, explanations and midnight encouragement that made difficult topics finally begin to make sense for everybody.",
        "Through tired eyes and tight deadlines, we kept one another accountable, and that discipline is quietly building the future we all prayed for.",
        "Admins drop materials, members answer questions, and nobody is allowed to give up here, even when the syllabus is doing the most."
      ],
      closer: [
        "May our results shock us with joy, and may every late night reading turn into distinction, admission and open doors.",
        "We go pass, together. Thank you all for the notes, ginger and prayers. Our testimonies will be loud and beautiful.",
        "I pray clarity, retentive memory and favour for everybody here. The effort will speak for us in due season."
      ]
    },
    "alumni-group": {
      address: ["alumni family", "old school family", "my people"], tones: ["warm", "proud", "funny"],
      heart: [
        "This alumni group keeps our school story alive with old pictures, reunion plans, support for one another and laughter that never really graduated.",
        "Years after leaving school, we still show up for weddings, businesses, emergencies and celebrations, and that bond is something truly special to keep.",
        "Admins keep the house in order, members keep the memories fresh, and every update reminds us how far we have all come."
      ],
      closer: [
        "May every alumnus here flourish, and may our next reunion be bigger, happier and full of testimonies worth celebrating together.",
        "Class forever, no expiry date. Thank you all for loyalty, laughter and love that time and distance could not finish.",
        "I pray health, favour and open doors for everybody, and may our school name keep shining through our lives."
      ]
    },
    "community-group": {
      address: ["community family", "my people", "dear community"], tones: ["grateful", "warm", "proud"],
      heart: [
        "This community group shows the power of people looking out for one another with information, support, prayers and practical help when it matters most.",
        "From announcements to emergency support and celebrations, this group reminds us that together we are stronger, safer and better than alone.",
        "Admins serve quietly, members contribute generously, and the unity here is building a community our children will be proud to inherit."
      ],
      closer: [
        "May peace, progress and provision rest on every home here, and may our community keep rising together in unity and love.",
        "Thank you all for showing up for one another. May God reward every act of kindness with open doors and honour.",
        "I pray good news for every family represented here, and strength for those who serve this community faithfully daily."
      ]
    },
    "sports-group": {
      address: ["team", "sports family", "my champions"], tones: ["funny", "proud", "warm"],
      heart: [
        "This sports group brings the energy every match day, with banter, predictions, celebrations and the kind of loyalty that never switches sides anyhow.",
        "Win or lose, this crew shows up with passion, jokes and support, and that team spirit is bigger than any single result.",
        "Admins keep fixtures coming, members keep the group loud, and every victory here feels like we all lifted the trophy together."
      ],
      closer: [
        "May our team keep winning, our bodies stay fit and our celebrations stay loud. Champions only in this group, always.",
        "Thank you all for the passion and laughter. More trophies, more good health and more match day joy for everybody.",
        "I pray favour on and off the pitch for every member. We move together, we win together, no dulling at all."
      ]
    },
    "business-group": {
      address: ["business family", "builders", "my growth people"], tones: ["proud", "grateful", "warm"],
      heart: [
        "This business group shares opportunities, honest advice, referrals and encouragement that help small brands grow with wisdom instead of struggling alone in silence.",
        "From pricing gist to customer lessons and loud support for every launch, this group proves that collaboration can multiply everybody's results beautifully.",
        "Admins keep value flowing, members show up for one another, and the culture of honour here is raising the standard for business."
      ],
      closer: [
        "May sales increase, customers locate us easily and money come with peace of mind for every business represented in this group.",
        "Thank you all for knowledge and referrals. More growth, more honour and more testimonies, one beautiful breakthrough after another together.",
        "I pray open doors, loyal customers and wisdom for every member. We will build, scale and celebrate together, by grace."
      ]
    }
  };
  var WHATSAPP_OCCASION_WISHES = {
    "boxing-day": {
      head: ["Happy Boxing Day, {a}", "Boxing Day blessings, {a}", "Unwrap some love, {a}"],
      wish: [
        "After the Christmas rush, may today give everybody here real rest, warm food, easy laughter and gratitude for how far we have come together.",
        "Boxing Day is for appreciation after the celebration, so thank you all for every prayer, gift, message and kindness shared in this group this season.",
        "May today unwrap fresh joy for every member, with family visits, generous hearts and sweet memories we will keep talking about here."
      ]
    },
    "christmas": {
      head: ["Merry Christmas, {a}", "Christmas blessings, {a}", "Season greetings, {a}"],
      wish: [
        "This Christmas, may peace rest in every home represented here, with good food, sincere laughter and answered prayers for us all.",
        "May the joy of this season strengthen our bond, heal quiet worries and remind everybody here that better days are truly coming.",
        "I pray light, favour and celebration find every member this Christmas, and may our group enter the new year with testimonies."
      ]
    },
    "birthday": {
      head: ["Happy birthday to our celebrants, {a}", "Birthday blessings, {a}", "Cheers to our celebrants, {a}"],
      wish: [
        "Today we celebrate the gift of life among us, praying health, favour, open doors and joy that does not need announcement for our celebrants.",
        "May this new age bring beautiful testimonies, long life and people who celebrate our celebrants the way this group celebrates them today.",
        "We thank God for another year, and we pray the months ahead reward every quiet effort with honour, peace and laughter."
      ]
    },
    "anniversary": {
      head: ["Happy anniversary, {a}", "Cheers to us, {a}", "Anniversary blessings, {a}"],
      wish: [
        "This anniversary proves that commitment, patience and grace can build something beautiful that time only makes stronger for everybody connected to it.",
        "May the years ahead bring deeper unity, fresh laughter, answered prayers and more milestones for us to celebrate together in this group.",
        "We honour the journey so far and pray God keeps renewing love, strength and favour over every home and dream represented here."
      ]
    },
    "new-year": {
      head: ["Happy New Year, {a}", "New Year blessings, {a}", "Cheers to a fresh start, {a}"],
      wish: [
        "This new year, may doors open with ease for everybody here, with strong health, clear direction and efforts finally meeting honour.",
        "May the months ahead bring favour, good news and courage for every member to walk boldly into what God has prepared.",
        "I pray this year is kinder, richer and more peaceful for us all, with testimonies that make last year's tears make sense."
      ]
    },
    "congratulations": {
      head: ["Congratulations, {a}", "We did it, {a}", "Big congratulations, {a}"],
      wish: [
        "This win carries discipline, prayers and persistence, and it deserves to be celebrated loudly by everybody who watched the journey unfold here.",
        "We are proud of how far we have come together, and we pray this breakthrough opens greater doors for every member connected to it.",
        "May this achievement bring honour, fresh opportunities and confidence to aim even higher in the seasons ahead for us all."
      ]
    },
    "thank-you": {
      head: ["Thank you, {a}", "With gratitude, {a}", "We appreciate you all, {a}"],
      wish: [
        "Thank you for the help, prayers, patience and kindness shared here when it truly mattered, even when nobody outside was watching or clapping.",
        "Your support made hard seasons lighter for many people, and this group carries that gratitude more deeply than words can fully express.",
        "May God repay every seed of kindness sown here openly, with health, favour, provision and answered prayers for every giver."
      ]
    },
    "just-because": {
      head: ["Just because, {a}", "Thinking of you all, {a}", "A small surprise for us, {a}"],
      wish: [
        "No occasion and no big announcement, just a reminder that everybody here is valued, prayed for and appreciated more than you know.",
        "You all crossed my mind today, and I wanted this group to receive a little warmth, encouragement and sincere good wishes from me.",
        "May something good find every member soon, make us smile from our hearts and remind us our story still has beautiful pages."
      ]
    }
  };
  (function buildExtraCards() {
    var original = { friends: 1, lovers: 1, "tech-bro": 1, family: 1, others: 1 };
    OCCASIONS.forEach(function (occ, occIdx) {
      if (!LIBRARY[occ.id]) LIBRARY[occ.id] = {};
      GROUPS.forEach(function (group) {
        var voice = group.whatsappGroup ? WHATSAPP_VOICE[group.id] : EXTRA_VOICE[group.id];
        if (!voice) return;
        if (!LIBRARY[occ.id][group.id]) LIBRARY[occ.id][group.id] = [];
        var count = group.whatsappGroup || occ.id === "boxing-day" ? 3 : (original[group.id] ? 2 : 3);
        for (var v = 0; v < count; v++) {
          var wish = group.whatsappGroup ? WHATSAPP_OCCASION_WISHES[occ.id] : OCCASION_WISHES[occ.id];
          var headline = wish.head[v % wish.head.length].replace("{a}", voice.address[v % voice.address.length]);
          var message = voice.heart[v % voice.heart.length] + " " +
            wish.wish[(v + occIdx) % wish.wish.length] + " " +
            voice.closer[v % voice.closer.length];
          LIBRARY[occ.id][group.id].push([headline, message, voice.tones[v % voice.tones.length]]);
        }
      });
    });
  })();
  var CARDS = LIBRARY;

  function occasionById(id) {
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
  // Shuffle-bag draw: every distinct headline/message for this
  // occasion + group + tone is used once before the bag refills.
  // Tone changes the weighted order (best fits tend to come first),
  // but it can no longer shrink the pool to a single card and make
  // "Show me another" repeat the same words forever.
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
      // Exact tone tags score +6 in toneScore; keep that meaningful
      // without excluding the rest of the library from the cycle.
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
      // Keep the avoided card in this cycle, just not immediately.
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

  // Stable palette names stored with shared cards (same order as PALETTES).
  var PALETTE_NAMES = ["green", "plum", "rose", "cream", "olive", "wine", "boxing-teal", "boxing-coral"];


  function wrapCanvasText(ctx,text,x,y,maxWidth,lineHeight,align){
    var words=String(text||"").split(/\s+/).filter(Boolean),line="",yy=y;ctx.textAlign=align||"center";
    words.forEach(function(word){var test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word;yy+=lineHeight;}else line=test;});
    if(line){ctx.fillText(line,x,yy);yy+=lineHeight;}return yy;
  }
  // High-resolution keepsake: front + inside + memory + date in one
  // image the recipient can keep in their gallery forever.
  function downloadKeepsake(card){
    card=card||{};
    var render=function(){
      var canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1620;
      var ctx=canvas.getContext("2d"),p=card.palette||PALETTES[0];
      ctx.fillStyle="#FFFDF8";ctx.fillRect(0,0,1080,1620);
      // subtle paper grain
      ctx.globalAlpha=.05;ctx.fillStyle="#8A6D1F";
      for(var i=0;i<900;i++){ctx.fillRect(Math.random()*1080,Math.random()*1620,1.4,1.4);}
      ctx.globalAlpha=1;
      var grad=ctx.createLinearGradient(0,0,1080,650);grad.addColorStop(0,p.bg);grad.addColorStop(1,p.bg2);
      ctx.fillStyle=grad;ctx.fillRect(0,0,1080,650);
      ctx.strokeStyle=p.accent;ctx.lineWidth=3;ctx.globalAlpha=.75;ctx.strokeRect(34,34,1012,582);ctx.globalAlpha=1;
      ctx.textAlign="center";
      ctx.beginPath();ctx.arc(540,150,74,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.94)";ctx.fill();
      ctx.lineWidth=5;ctx.strokeStyle=p.accent;ctx.stroke();
      ctx.font="78px serif";ctx.fillStyle=p.ink;ctx.fillText(card.motif||"🎄",540,180);
      ctx.font="700 27px 'DM Sans',sans-serif";ctx.fillStyle=p.soft;
      ctx.fillText(String(card.occasionLabel||"Christmas card").toUpperCase(),540,282);
      ctx.font="600 68px Fraunces,Georgia,serif";ctx.fillStyle=p.ink;
      var hy=wrapCanvasText(ctx,card.headline||"",540,365,900,78);
      ctx.font="italic 500 42px Newsreader,Georgia,serif";ctx.fillStyle=p.soft;
      if(card.recipientName)ctx.fillText("For "+card.recipientName,540,Math.min(565,hy+38));
      // postmark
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
    if(document.fonts&&document.fonts.ready){
      Promise.all([
        document.fonts.load("600 68px Fraunces"),document.fonts.load("500 42px Newsreader"),
        document.fonts.load("italic 500 42px Newsreader"),document.fonts.load("700 27px 'DM Sans'")
      ]).catch(function(){}).then(render);
    }else render();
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
    occasionById: occasionById, groupById: groupById, isWhatsAppGroup: isWhatsAppGroup,
    poolFor: poolFor, pickCombo: pickCombo, drawCard: drawCard, resetDrawBags: resetDrawBags, toneById: toneById, toneScore: toneScore,
    formatCardDate: formatCardDate, downloadKeepsake: downloadKeepsake, savedCards: savedCards,
    saveCardLocally: saveCardLocally, removeSavedCard: removeSavedCard
  };
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
  if (typeof window !== "undefined") window.CardsLogic = logic;
  if (typeof document === "undefined") return;

  // ---- Page UI ----
  document.addEventListener("DOMContentLoaded", function () {
    var S = window.Surprise;
    if (!S) return;
    // Other pages (send-a-card, recipient view) load this file only for
    // window.CardsLogic; the shuffle UI runs only on cards.html.
    if (!document.getElementById("occasion-chips")) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var params = new URLSearchParams(location.search);
    var state = {
      occasion: occasionById(params.get("occasion") || "boxing-day").id,
      group: groupById(params.get("group") || "friends").id,
      tone: toneById(params.get("tone") || "warm").id,
      card: null, flipped: false, lockDesign: false, data: null, shuffling: false, edited: false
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
              '<span class="chip-emoji" aria-hidden="true">' + g.emoji + "</span>" + S.esc(g.label) + "</button>";
          }).join("");
      }).join("");
      Array.prototype.forEach.call(el.querySelectorAll(".type-chip"), function (btn) {
        btn.addEventListener("click", function () {
          state.group = btn.getAttribute("data-id"); state.flipped = false; renderChips(); draw(true);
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
      if ($("make-it-title")) $("make-it-title").textContent = isGroup ? "Make it your group's" : "Make it theirs";
      if ($("make-it-hint")) $("make-it-hint").textContent = isGroup
        ? "Your WhatsApp group name, a feeling, and one memory the group shares turn this into your group's card."
        : "A name, a feeling, and one shared memory turn a ready-made card into their card.";
      if ($("card-recipient-label")) $("card-recipient-label").textContent = isGroup ? "WhatsApp group name" : "Their name";
      if ($("card-recipient-name")) $("card-recipient-name").placeholder = isGroup ? (group.namePlaceholder || "e.g. SS3 Class of 2026") : "e.g. Adaeze";
      if ($("card-memory-label")) $("card-memory-label").textContent = isGroup ? "One memory this group shares" : "One memory only you two know";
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
      $("card-motif").textContent = card.motif;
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
      $("flip-btn").textContent = state.flipped ? "See card front" : "Flip to read inside";
      var vendor = vendorFor(card);
      $("combo-name").textContent = card.combo.name;
      $("combo-vendor").innerHTML = vendor ?
        'Suggested combo by <a href="/vendors/' + encodeURIComponent(vendor.slug || vendor.id) + '">' + S.esc(vendor.name) + "</a>" :
        "Suggested gift combo";
      $("combo-items").innerHTML = card.combo.items.map(function (item) {
        var src = S.imgSrc(item);
        return '<div class="combo-item">' +
          (src ? '<img src="' + src + '" alt="' + S.esc(item.name) + '" loading="lazy" decoding="async" width="200" height="110">' : '<div class="combo-item-art" aria-hidden="true">🎁</div>') +
          "<span>" + S.esc(item.name) + "</span></div>";
      }).join("");
      var pricePill = $("combo-price");
      if (pricePill) {
        var label = S.itemsPriceLabel(card.combo.items);
        pricePill.textContent = label.indexOf("WhatsApp") !== -1 ? "Price on request" : label;
      }
      var sendBtn = $("send-card-btn");
      if (sendBtn) sendBtn.textContent = card.group.whatsappGroup
        ? ((card.occasion.id === "christmas" || card.occasion.id === "boxing-day") ? "Create group card link" : "Share to WhatsApp group")
        : ((card.occasion.id === "christmas" || card.occasion.id === "boxing-day") ? "Send this card with a link" : "Send this card");
      $("lock-btn").textContent = state.lockDesign ? "Design locked 🔒" : "Lock this design";
      $("lock-btn").setAttribute("aria-pressed", state.lockDesign ? "true" : "false");
    }
    function draw(fresh) {
      if (!state.data) return;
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

    // Snow only for Christmas cards.
    var snowTimer = null;
    function updateSnow() {
      var canvas = $("cards-snow");
      if (!canvas) return;
      var conn = navigator.connection || {};
      var show = state.occasion === "christmas" && !reduced && !conn.saveData &&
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
        label.textContent = "Find words that fit";
      }, reduced ? 180 : 520);
      // No signup prompt here: it used to cover the button after the
      // first shuffle. The account gate still appears on send/share.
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
        if (state.occasion === "christmas" || state.occasion === "boxing-day") {
          var mine = personal();
          try { localStorage.setItem("surprise_card_draft", JSON.stringify({
            group: state.group, tone: state.tone, recipientName: mine.recipientName,
            memoryLine: mine.memoryLine, headline: mine.headline, message: mine.message, savedAt: Date.now()
          })); } catch (e) {}
          location.href = (state.occasion === "boxing-day" ? "/send-boxing-day-card" : "/send-christmas-card") +
            "?group=" + encodeURIComponent(state.group) + "&tone=" + encodeURIComponent(state.tone);
        } else {
          $("share-btn").click();
        }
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
    // Instant first card from the small seed catalogue; live data then
    // refreshes combo prices/vendor in the background without changing
    // the card the visitor is already reading.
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
