/* ============================================================
   Frames & Memories — Curated Sequential Archive Data (50 HD Frames)
   Organized into 6 storytelling chapters in visual sequence
   ============================================================ */

window.ARCHIVE_CHAPTERS = [
  {
    id: 'portraits',
    num: 'Chapter I',
    name: 'Solo Portraits',
    bn: 'একক পোর্ট্রেট ও স্টাইল',
    cover: 'assets/thumbs/photo_01.jpg',
    description: 'Warm interiors, calm gaze, and timeless signature frames.'
  },
  {
    id: 'nature',
    num: 'Chapter II',
    name: 'Nature & Horizons',
    bn: 'প্রকৃতি, নদী ও সবুজ দিগন্ত',
    cover: 'assets/thumbs/photo_45.jpg',
    description: 'Misty mornings, wide green fields, quiet rivers, and open skies.'
  },
  {
    id: 'friends',
    num: 'Chapter III',
    name: 'Friends & Brotherhood',
    bn: 'বন্ধুত্ব ও একসাথে কাটানো সময়',
    cover: 'assets/thumbs/photo_11.jpg',
    description: 'Festive gatherings, shared laughter, and unforgettable company.'
  },
  {
    id: 'sports',
    num: 'Chapter IV',
    name: 'Sports & Field Spirit',
    bn: 'খেলার মাঠ ও দলের চেতনা',
    cover: 'assets/thumbs/photo_04.jpg',
    description: 'Match-day energy, jerseys, indoor turf, and team brotherhood.'
  },
  {
    id: 'journeys',
    num: 'Chapter V',
    name: 'Journeys & Streets',
    bn: 'পথ, ভ্রমণ ও রাতের আলো',
    cover: 'assets/thumbs/photo_22.jpg',
    description: 'Roads at golden hour, transit windows, landmarks, and night lights.'
  },
  {
    id: 'candid',
    num: 'Chapter VI',
    name: 'Candid & Night Mood',
    bn: 'ক্যান্ডিড ও রাতের মুহূর্ত',
    cover: 'assets/thumbs/photo_07.jpg',
    description: 'Unfiltered close-ups, shadows, reflections, and late-evening calm.'
  },
  {
    id: 'new-memories',
    num: 'Chapter VII',
    name: 'New Memories',
    bn: 'নতুন যোগ করা মুহূর্ত',
    cover: 'assets/thumbs/photo_49.jpg',
    description: 'Fresh moments you upload to keep the archive growing.'
  }
];

window.ARCHIVE_PHOTOS = [
  // ---- Chapter I: Solo Portraits (10) ----
  { id: 'p01', seq: 1, chapter: 'portraits', src: 'assets/photos/photo_01.jpg', thumb: 'assets/thumbs/photo_01.jpg', title: 'Brick Wall Afternoon', caption: 'Warm daylight across a quiet café table.', bn: 'ইটের দেয়ালের পাশে শান্ত দুপুরের এক ফ্রেম।', dims: '1080×1440' },
  { id: 'p44', seq: 2, chapter: 'portraits', src: 'assets/photos/photo_44.jpg', thumb: 'assets/thumbs/photo_44.jpg', title: 'Amber Lounge', caption: 'Golden interior lighting and composed silence.', bn: 'উষ্ণ আলোর মাঝে স্থির একটি মুহূর্ত।', dims: '1080×1440' },
  { id: 'p47', seq: 3, chapter: 'portraits', src: 'assets/photos/photo_47.jpg', thumb: 'assets/thumbs/photo_47.jpg', title: 'Round Mirror Halo', caption: 'Soft backlight framing a clean reflection.', bn: 'গোল আয়নার নরম আলোয় প্রতিচ্ছবি।', dims: '1080×1440' },
  { id: 'p15', seq: 4, chapter: 'portraits', src: 'assets/photos/photo_15.jpg', thumb: 'assets/thumbs/photo_15.jpg', title: 'Cobalt & Florals', caption: 'Rich color contrast beside bright blossoms.', bn: 'রঙিন ফুল ও নীল পটভূমির উজ্জ্বল ফ্রেম।', dims: '1436×1440' },
  { id: 'p16', seq: 5, chapter: 'portraits', src: 'assets/photos/photo_16.jpg', thumb: 'assets/thumbs/photo_16.jpg', title: 'Terracotta Seat', caption: 'Relaxed portrait on a classic leather chair.', bn: 'আরামদায়ক মুহূর্তে ক্লাসিক পোর্ট্রেট।', dims: '1264×1440' },
  { id: 'p18', seq: 6, chapter: 'portraits', src: 'assets/photos/photo_18.jpg', thumb: 'assets/thumbs/photo_18.jpg', title: 'Corner by the Painting', caption: 'Minimal room tones with soft lamp warmth.', bn: 'শান্ত ঘরের কোণে মৃদু আলোর ছোঁয়া।', dims: '1080×1440' },
  { id: 'p20', seq: 7, chapter: 'portraits', src: 'assets/photos/photo_20.jpg', thumb: 'assets/thumbs/photo_20.jpg', title: 'Between Indoor Palms', caption: 'Clean vertical light against indoor greenery.', bn: 'সবুজ পাতা ও উজ্জ্বল আলোর মাঝে।', dims: '1080×1440' },
  { id: 'p35', seq: 8, chapter: 'portraits', src: 'assets/photos/photo_35.jpg', thumb: 'assets/thumbs/photo_35.jpg', title: 'Bamboo Glow', caption: 'Warm hanging pendants and handcrafted textures.', bn: 'বাঁশের কারুকাজ ও ঝুলন্ত আলোর উষ্ণতা।', dims: '1080×1440' },
  { id: 'p40', seq: 9, chapter: 'portraits', src: 'assets/photos/photo_40.jpg', thumb: 'assets/thumbs/photo_40.jpg', title: 'Evening in Bamboo Frame', caption: 'Nighttime café ambiance lit from above.', bn: 'সন্ধ্যার শান্ত ক্যাফেতে উষ্ণ আলো।', dims: '1080×1440' },
  { id: 'p54', seq: 10, chapter: 'portraits', src: 'assets/photos/photo_54.jpg', thumb: 'assets/thumbs/photo_54.jpg', title: 'Quiet Prayer Frame', caption: 'Calm portrait in maroon jacket and crisp white cap.', bn: 'শান্ত অভিব্যক্তিতে স্নিগ্ধ এক পোর্ট্রেট।', dims: '1080×1440' },
  { id: 'p55', seq: 11, chapter: 'portraits', src: 'assets/photos/photo_55.jpg', thumb: 'assets/thumbs/photo_55.jpg', title: 'Blue Hour Field Portrait', caption: 'Evening stadium lights glowing softly across open grass.', bn: 'রাতের মাঠের আলোয় দারুণ পোর্ট্রেট।', dims: '1080×1440' },
  { id: 'p46', seq: 12, chapter: 'portraits', src: 'assets/photos/photo_46.jpg', thumb: 'assets/thumbs/photo_46.jpg', title: 'Magazine Feature Edit', caption: 'Editorial spread tribute keeping memories in print.', bn: 'ম্যাগাজিন পাতার মতো সাজানো স্মৃতি।', dims: '1440×1440' },

  // ---- Chapter II: Nature & Horizons (11) ----
  { id: 'p02', seq: 11, chapter: 'nature', src: 'assets/photos/photo_02.jpg', thumb: 'assets/thumbs/photo_02.jpg', title: 'Misty Morning Walk', caption: 'Cool winter fog drifting quietly through the trees.', bn: 'কুয়াশাচ্ছন্ন শীতের সকালের স্নিগ্ধতা।', dims: '810×1440' },
  { id: 'p05', seq: 12, chapter: 'nature', src: 'assets/photos/photo_05.jpg', thumb: 'assets/thumbs/photo_05.jpg', title: 'Golden Tree Path', caption: 'Late-afternoon sunlight cutting across a rural lane.', bn: 'বিকেলের সোনালী রোদে গ্রাম্য পথ।', dims: '810×1440' },
  { id: 'p10', seq: 13, chapter: 'nature', src: 'assets/photos/photo_10.jpg', thumb: 'assets/thumbs/photo_10.jpg', title: 'Under the Date Palm', caption: 'Fog hanging low over open grass at sunrise.', bn: 'খেজুর গাছের নিচে কুয়াশা ভেজা ভোর।', dims: '1080×1440' },
  { id: 'p12', seq: 14, chapter: 'nature', src: 'assets/photos/photo_12.jpg', thumb: 'assets/thumbs/photo_12.jpg', title: 'Quiet Orchard Shade', caption: 'Soft green canopy reflecting beside calm water.', bn: 'সবুজ ছায়া ও জলের শান্ত পরিবেশ।', dims: '1427×1440' },
  { id: 'p23', seq: 15, chapter: 'nature', src: 'assets/photos/photo_23.jpg', thumb: 'assets/thumbs/photo_23.jpg', title: 'Wide Wetland Bench', caption: 'Sitting still where open water meets the horizon.', bn: 'খোলা হাওর ও শান্ত বিকেলের বাতাস।', dims: '1080×1440' },
  { id: 'p24', seq: 16, chapter: 'nature', src: 'assets/photos/photo_24.jpg', thumb: 'assets/thumbs/photo_24.jpg', title: 'Bougainvillea Arch', caption: 'Vibrant pink blooms draping over the doorway.', bn: 'বাগানবিলাসের রঙিন ছায়ায় এক মুহূর্ত।', dims: '803×1440' },
  { id: 'p31', seq: 17, chapter: 'nature', src: 'assets/photos/photo_31.jpg', thumb: 'assets/thumbs/photo_31.jpg', title: 'Boats Along the Hill', caption: 'Wooden boats resting beneath lush green slopes.', bn: 'সবুজ পাহাড় ও নদীর তীরে সারি সারি নৌকা।', dims: '1440×1440' },
  { id: 'p33', seq: 18, chapter: 'nature', src: 'assets/photos/photo_33.jpg', thumb: 'assets/thumbs/photo_33.jpg', title: 'Reflections by the Lake', caption: 'Calm overcast light mirroring trees across the pond.', bn: 'পুকুরের শান্ত জলে সবুজ প্রতিচ্ছবি।', dims: '1417×1440' },
  { id: 'p45', seq: 19, chapter: 'nature', src: 'assets/photos/photo_45.jpg', thumb: 'assets/thumbs/photo_45.jpg', title: 'Endless Open Field', caption: 'A quiet pastel dusk standing across wide grassland.', bn: 'দিগন্তজোড়া খোলা মাঠে নীরব গোধূলি।', dims: '1101×1440' },
  { id: 'p48', seq: 20, chapter: 'nature', src: 'assets/photos/photo_48.jpg', thumb: 'assets/thumbs/photo_48.jpg', title: 'Lakeside Breeze', caption: 'Evening stillness under wide spreading branches.', bn: 'পুকুরপাড়ের ঠান্ডা বাতাসে শান্ত সন্ধ্যা।', dims: '1080×1440' },
  { id: 'p49', seq: 21, chapter: 'nature', src: 'assets/photos/photo_49.jpg', thumb: 'assets/thumbs/photo_49.jpg', title: 'Shades & Paddy Fields', caption: 'Golden sun washing over fresh green fields.', bn: 'ধানক্ষেতের সবুজে রোদেলা হাসি।', dims: '1440×810' },
  { id: 'p56', seq: 22, chapter: 'nature', src: 'assets/photos/photo_56.jpg', thumb: 'assets/thumbs/photo_56.jpg', title: 'Misty Blossom Horizon', caption: 'Pale winter sky rising above a serene flower field.', bn: 'কুয়াশাচ্ছন্ন সাদা আকাশ ও ফুলের মাঠ।', dims: '1406×1440' },
  { id: 'p58', seq: 23, chapter: 'nature', src: 'assets/photos/photo_58.jpg', thumb: 'assets/thumbs/photo_58.jpg', title: 'Sunlit Green Garden', caption: 'Crisp afternoon sunlight filtering across vibrant greenery.', bn: 'রোদেলা সবুজ বাগানে উজ্জ্বল মুহূর্ত।', dims: '1080×1440' },

  // ---- Chapter III: Friends & Brotherhood (9) ----
  { id: 'p03', seq: 24, chapter: 'friends', src: 'assets/photos/photo_03.jpg', thumb: 'assets/thumbs/photo_03.jpg', title: 'On the River Boat', caption: 'Restored throwback memory out on the water with friends.', bn: 'বন্ধুদের সাথে নৌকা ভ্রমণের প্রিয় স্মৃতি।', dims: '501×1200' },
  { id: 'p09', seq: 25, chapter: 'friends', src: 'assets/photos/photo_09.jpg', thumb: 'assets/thumbs/photo_09.jpg', title: 'Three-Way Selfie', caption: 'Easy daylight frame capturing genuine company.', bn: 'তিন বন্ধুর এক সাথে হাসিমুখের ফ্রেম।', dims: '1440×810' },
  { id: 'p11', seq: 26, chapter: 'friends', src: 'assets/photos/photo_11.jpg', thumb: 'assets/thumbs/photo_11.jpg', title: 'Festive Panjabi Squad', caption: 'Four friends lined up in crisp traditional attire.', bn: 'পাঞ্জাবিতে ঈদ ও উৎসবের সুন্দর মুহূর্ত।', dims: '1080×1440' },
  { id: 'p13', seq: 27, chapter: 'friends', src: 'assets/photos/photo_13.jpg', thumb: 'assets/thumbs/photo_13.jpg', title: 'Skyline Over the Fields', caption: 'Calm afternoon perched above an endless green plain.', bn: 'সবুজ মাঠের পাশে বিকেলের আড্ডা।', dims: '1080×1440' },
  { id: 'p14', seq: 28, chapter: 'friends', src: 'assets/photos/photo_14.jpg', thumb: 'assets/thumbs/photo_14.jpg', title: 'After the Match Walk', caption: 'Jerseys, laughter, and quiet trees behind the crew.', bn: 'খেলার শেষে বন্ধুদের সাথে আনন্দঘন মুহূর্ত।', dims: '1080×1440' },
  { id: 'p38', seq: 29, chapter: 'friends', src: 'assets/photos/photo_38.jpg', thumb: 'assets/thumbs/photo_38.jpg', title: 'Evening Conversation', caption: 'A warm indoor frame beneath framed calligraphy.', bn: 'সন্ধ্যার আড্ডায় আন্তরিক এক ছবি।', dims: '1440×1080' },
  { id: 'p39', seq: 30, chapter: 'friends', src: 'assets/photos/photo_39.jpg', thumb: 'assets/thumbs/photo_39.jpg', title: 'Golden Hour Duo', caption: 'Classic panjabis lit warmly by afternoon sun.', bn: 'বিকেলের সোনালী আলোয় দুই ভাই।', dims: '1080×1440' },
  { id: 'p52', seq: 31, chapter: 'friends', src: 'assets/photos/photo_52.jpg', thumb: 'assets/thumbs/photo_52.jpg', title: 'Eid Day Brotherhood', caption: 'Traditional attire and warm festive smiles together.', bn: 'ঈদের দিনে টুপি-পাঞ্জাবিতে ভাইদের সাথে।', dims: '1440×1080' },
  { id: 'p57', seq: 32, chapter: 'friends', src: 'assets/photos/photo_57.jpg', thumb: 'assets/thumbs/photo_57.jpg', title: 'Four Friends Corridor', caption: 'Candid group selfie capturing the everyday crew.', bn: 'চার বন্ধুর এক সাথে হাসিমুখের আড্ডা।', dims: '1440×810' },
  { id: 'p60', seq: 33, chapter: 'friends', src: 'assets/photos/photo_60.jpg', thumb: 'assets/thumbs/photo_60.jpg', title: '🫀🫀', caption: '🫀🫀', bn: '🫀🫀', dims: '407×1024' },

  // ---- Chapter IV: Sports & Field Spirit (6) ----
  { id: 'p04', seq: 33, chapter: 'sports', src: 'assets/photos/photo_04.jpg', thumb: 'assets/thumbs/photo_04.jpg', title: 'Turf Partners', caption: 'Red and white kits glowing under the indoor stadium lights.', bn: 'ইনডোর টার্ফে জার্সি ও জয়ের স্পিরিট।', dims: '1080×1440' },
  { id: 'p32', seq: 34, chapter: 'sports', src: 'assets/photos/photo_32.jpg', thumb: 'assets/thumbs/photo_32.jpg', title: 'Squad in the River', caption: 'Full team celebration with the football after a great game.', bn: 'খেলার পর পুরো দলের নদীর জলে উল্লাস।', dims: '1440×960' },
  { id: 'p41', seq: 35, chapter: 'sports', src: 'assets/photos/photo_41.jpg', thumb: 'assets/thumbs/photo_41.jpg', title: 'Cricket Field Lineup', caption: 'Bats, smiles, and the whole team gathered on the grass.', bn: 'ক্রিকেট মাঠের সবাই মিলে স্মরণীয় ছবি।', dims: '1440×1080' },
  { id: 'p42', seq: 36, chapter: 'sports', src: 'assets/photos/photo_42.jpg', thumb: 'assets/thumbs/photo_42.jpg', title: 'Half-Time Turf Crew', caption: 'Catching breath together between intense matches.', bn: 'খেলার বিরতিতে দলের সবাই একসাথে।', dims: '1440×1080' },
  { id: 'p51', seq: 37, chapter: 'sports', src: 'assets/photos/photo_51.jpg', thumb: 'assets/thumbs/photo_51.jpg', title: 'Rainy Evening Squad', caption: 'Whole football crew standing strong under monsoon rain.', bn: 'বৃষ্টির সন্ধ্যায় পুরো দলের স্মরণীয় ফ্রেম।', dims: '1008×1440' },
  { id: 'p53', seq: 38, chapter: 'sports', src: 'assets/photos/photo_53.jpg', thumb: 'assets/thumbs/photo_53.jpg', title: 'Yellow Jersey Mood', caption: 'Match-day colors ready for kickoff.', bn: 'হলুদ জার্সিতে খেলার আমেজ।', dims: '1080×1440' },

  // ---- Chapter V: Journeys & Streets (10) ----
  { id: 'p19', seq: 39, chapter: 'journeys', src: 'assets/photos/photo_19.jpg', thumb: 'assets/thumbs/photo_19.jpg', title: 'Evening Courtyard', caption: 'Warm lights spilling across geometric stone steps.', bn: 'সন্ধ্যার উজ্জ্বল আলোয় সুন্দর প্রাঙ্গণ।', dims: '1080×1440' },
  { id: 'p21', seq: 40, chapter: 'journeys', src: 'assets/photos/photo_21.jpg', thumb: 'assets/thumbs/photo_21.jpg', title: 'Midnight Fountain', caption: 'Glowing night fountain illuminating the park rail.', bn: 'রাতের আলোকিত ঝরনার পাশে শান্ত মুহূর্ত।', dims: '1080×1440' },
  { id: 'p22', seq: 41, chapter: 'journeys', src: 'assets/photos/photo_22.jpg', thumb: 'assets/thumbs/photo_22.jpg', title: 'Palm Avenue at Night', caption: 'City lights shimmering softly behind twin palms.', bn: 'রাতের শহরে আলোর ঝলকানি।', dims: '1440×1080' },
  { id: 'p25', seq: 42, chapter: 'journeys', src: 'assets/photos/photo_25.jpg', thumb: 'assets/thumbs/photo_25.jpg', title: 'Window Seat Journey', caption: 'Watching towns drift past from the bus window.', bn: 'বাসের জানালার পাশে চলতে থাকা পথ।', dims: '1440×1080' },
  { id: 'p26', seq: 43, chapter: 'journeys', src: 'assets/photos/photo_26.jpg', thumb: 'assets/thumbs/photo_26.jpg', title: 'Open Terminal Sky', caption: 'Clear blue horizons stretching above the departure plaza.', bn: 'নীল আকাশের নিচে নতুন যাত্রার অপেক্ষা।', dims: '796×1440' },
  { id: 'p27', seq: 44, chapter: 'journeys', src: 'assets/photos/photo_27.jpg', thumb: 'assets/thumbs/photo_27.jpg', title: 'By the Iron Railing', caption: 'A quiet pause beneath old campus trees.', bn: 'রেলিংয়ের পাশে ছায়াঘেরা বিকেল।', dims: '1080×1440' },
  { id: 'p28', seq: 45, chapter: 'journeys', src: 'assets/photos/photo_28.jpg', thumb: 'assets/thumbs/photo_28.jpg', title: 'Moment of Pause', caption: 'Still side profile against lush foliage.', bn: 'সবুজ গাছের নিচে নীরব ভাবনা।', dims: '1080×1440' },
  { id: 'p29', seq: 46, chapter: 'journeys', src: 'assets/photos/photo_29.jpg', thumb: 'assets/thumbs/photo_29.jpg', title: 'Quiet Golden Road', caption: 'Empty afternoon highway bathed in crisp sunlight.', bn: 'বিকেলের রোদে ফাঁকা ও শান্ত সড়ক।', dims: '1440×1080' },
  { id: 'p30', seq: 47, chapter: 'journeys', src: 'assets/photos/photo_30.jpg', thumb: 'assets/thumbs/photo_30.jpg', title: 'Late Afternoon Stop', caption: 'Warm sun catching the edges along the roadside.', bn: 'রাস্তার পাশে বিকেলের নরম আলো।', dims: '1440×1080' },
  { id: 'p43', seq: 48, chapter: 'journeys', src: 'assets/photos/photo_43.jpg', thumb: 'assets/thumbs/photo_43.jpg', title: 'Pillars & Pond View', caption: 'Fresh blue sky framing a peaceful countryside view.', bn: 'শান্ত পুকুর ও নীল আকাশের মাঝে।', dims: '1440×810' },

  // ---- Chapter VI: Candid & Night Mood (9) ----
  { id: 'p06', seq: 49, chapter: 'candid', src: 'assets/photos/photo_06.jpg', thumb: 'assets/thumbs/photo_06.jpg', title: 'Under Bright Blue Sky', caption: 'Orientation-corrected close-up bathed in crisp daylight.', bn: 'সুনীল আকাশের নিচে স্পষ্ট ক্যান্ডিড ফ্রেম।', dims: '1440×810' },
  { id: 'p07', seq: 50, chapter: 'candid', src: 'assets/photos/photo_07.jpg', thumb: 'assets/thumbs/photo_07.jpg', title: 'Warm Bokeh Night', caption: 'Dark tones softened by distant golden lights.', bn: 'রাতের নরম আলো ও গভীর টোন।', dims: '754×1440' },
  { id: 'p08', seq: 51, chapter: 'candid', src: 'assets/photos/photo_08.jpg', thumb: 'assets/thumbs/photo_08.jpg', title: 'Morning Fog Close-Up', caption: 'Unfiltered early-morning calm on a misty trail.', bn: 'কুয়াশাচ্ছন্ন সকালের স্বাভাবিক মুহূর্ত।', dims: '810×1440' },
  { id: 'p17', seq: 52, chapter: 'candid', src: 'assets/photos/photo_17.jpg', thumb: 'assets/thumbs/photo_17.jpg', title: 'Linear Ceiling Lights', caption: 'Geometric overhead lines creating crisp symmetry.', bn: 'সিলিংয়ের আলোর মাঝে জ্যামিতিক ফ্রেম।', dims: '1440×1080' },
  { id: 'p34', seq: 53, chapter: 'candid', src: 'assets/photos/photo_34.jpg', thumb: 'assets/thumbs/photo_34.jpg', title: 'Chiaroscuro Study', caption: 'Dramatic light and lifted shadows in low-key style.', bn: 'আলো-আঁধারির নাটকীয় ও গভীর পোর্ট্রেট।', dims: '1080×1440' },
  { id: 'p36', seq: 54, chapter: 'candid', src: 'assets/photos/photo_36.jpg', thumb: 'assets/thumbs/photo_36.jpg', title: 'Greenhouse Shadows', caption: 'Night foliage glowing softly behind a calm portrait.', bn: 'রাতের সবুজ পাতার আড়ালে শান্ত ফ্রেম।', dims: '1440×1080' },
  { id: 'p37', seq: 55, chapter: 'candid', src: 'assets/photos/photo_37.jpg', thumb: 'assets/thumbs/photo_37.jpg', title: 'Blue Mirror Flash', caption: 'Cool midnight tint captured in a raw reflection.', bn: 'নীলাভ রাতের আয়না-প্রতিচ্ছবি।', dims: '810×1440' },
  { id: 'p59', seq: 56, chapter: 'candid', src: 'assets/photos/photo_59.jpg', thumb: 'assets/thumbs/photo_59.jpg', title: 'Noir Mirror Reflection', caption: 'Monochrome late-night silhouette with subtle shadow lift.', bn: 'সাদাকালো রাতের নীরব প্রতিচ্ছবি।', dims: '1440×810' },
  { id: 'p50', seq: 57, chapter: 'candid', src: 'assets/photos/photo_50.jpg', thumb: 'assets/thumbs/photo_50.jpg', title: 'Closing Night Frame', caption: 'Soft flash cutting through the quiet darkness.', bn: 'রাতের নীরবতায় শেষের শান্ত ফ্রেম।', dims: '1440×1080' }
];
