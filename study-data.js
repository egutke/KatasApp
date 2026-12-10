// WYKKO Student Handbook & Black Belt Practice Exam Knowledge Base
// Ranks match index.html curriculum IDs: "10", "8", "7", "6", "5", "4", "3", "2", "1", "b1", "b2", "b3"

const STUDY_DATABASE = {
  // 1. Japanese Terminology (with rank tier & sub-category for smart MC distractors)
  vocabulary: [
    // --- White & Yellow Belt ("10") ---
    { id: "v_karate", rank: "10", cat: "Concepts & Titles", jp: "Karate", en: "Empty Hand", kanji: "空手" },
    { id: "v_sensei", rank: "10", cat: "Concepts & Titles", jp: "Sensei", en: "Instructor / Teacher" },
    { id: "v_dojo", rank: "10", cat: "Concepts & Titles", jp: "Dojo", en: "School / Training Hall" },
    { id: "v_rei", rank: "10", cat: "Commands & Etiquette", jp: "Rei", en: "Bow" },
    { id: "v_kiai", rank: "10", cat: "Commands & Etiquette", jp: "Kiai", en: "Spirit Yell" },
    { id: "v_yoi", rank: "10", cat: "Commands & Etiquette", jp: "Yoi", en: "Prepare / Ready" },
    { id: "v_tsuki_pos", rank: "10", cat: "Commands & Etiquette", jp: "Tsuki (Ski)", en: "Fist to Hip Position" },
    { id: "v_hajime", rank: "10", cat: "Commands & Etiquette", jp: "Hajime", en: "Begin" },
    { id: "v_yame", rank: "10", cat: "Commands & Etiquette", jp: "Yame", en: "Finish / Stop" },
    { id: "v_yasume", rank: "10", cat: "Commands & Etiquette", jp: "Yasume", en: "Relax" },
    { id: "v_kiotsuke", rank: "10", cat: "Commands & Etiquette", jp: "Kiotsuke", en: "Attention" },
    { id: "v_ichi", rank: "10", cat: "Numbers", jp: "Ichi", en: "One (1)" },
    { id: "v_ni", rank: "10", cat: "Numbers", jp: "Ni", en: "Two (2)" },
    { id: "v_san", rank: "10", cat: "Numbers", jp: "San", en: "Three (3)" },
    { id: "v_shi", rank: "10", cat: "Numbers", jp: "Shi", en: "Four (4)" },
    { id: "v_go", rank: "10", cat: "Numbers", jp: "Go", en: "Five (5)" },
    { id: "v_roku", rank: "10", cat: "Numbers", jp: "Roku", en: "Six (6)" },
    { id: "v_shichi", rank: "10", cat: "Numbers", jp: "Shichi", en: "Seven (7)" },
    { id: "v_hachi", rank: "10", cat: "Numbers", jp: "Hachi", en: "Eight (8)" },
    { id: "v_kyu_num", rank: "10", cat: "Numbers", jp: "Kyu", en: "Nine (9)" },
    { id: "v_ju", rank: "10", cat: "Numbers", jp: "Ju", en: "Ten (10)" },
    { id: "v_michi", rank: "10", cat: "Concepts & Titles", jp: "Michi", en: "The Way", kanji: "道" },
    { id: "v_zenkutsudachi", rank: "10", cat: "Stances", jp: "Zenkutsudachi", en: "Front Stance" },
    { id: "v_shikodachi", rank: "10", cat: "Stances", jp: "Shikodachi", en: "Straddle Stance" },
    { id: "v_uchihachijidachi", rank: "10", cat: "Stances", jp: "Uchihachijidachi", en: "Ready Stance" },
    { id: "v_musubidachi", rank: "10", cat: "Stances", jp: "Musubidachi", en: "Attention Stance" },
    { id: "v_jodan_uke", rank: "10", cat: "Blocks", jp: "Jodan Uke", en: "Upper Block" },
    { id: "v_chudan_uchi_uke", rank: "10", cat: "Blocks", jp: "Chudan Uchi Uke", en: "Inside Center Block" },
    { id: "v_chudan_soto_uke", rank: "10", cat: "Blocks", jp: "Chudan Soto Uke", en: "Outside Center Block" },
    { id: "v_gedan_uke", rank: "10", cat: "Blocks", jp: "Gedan Uke", en: "Down / Lower Block" },
    { id: "v_ippon_kumite", rank: "10", cat: "Training & Gear", jp: "Ippon Kumite", en: "One Step Fighting" },
    { id: "v_kyu_rank", rank: "10", cat: "Concepts & Titles", jp: "Kyu", en: "Color Belt Ranking" },
    { id: "v_yoshukai", rank: "10", cat: "Concepts & Titles", jp: "Yoshukai", en: "Strive for Excellence", kanji: "養秀会" },
    { id: "v_seiken", rank: "10", cat: "Strikes & Anatomy", jp: "Seiken", en: "Fist / Forefist" },
    { id: "v_jodan_tsuki", rank: "10", cat: "Strikes & Anatomy", jp: "Jodan Tsuki", en: "Upper Punch" },
    { id: "v_chudan_tsuki", rank: "10", cat: "Strikes & Anatomy", jp: "Chudan Tsuki", en: "Middle Punch" },
    { id: "v_gedan_tsuki", rank: "10", cat: "Strikes & Anatomy", jp: "Gedan Tsuki", en: "Down Punch" },
    { id: "v_mae_geri", rank: "10", cat: "Kicks", jp: "Mae Geri", en: "Front Kick" },
    { id: "v_mawashi_geri", rank: "10", cat: "Kicks", jp: "Mawashi Geri", en: "Round Kick" },
    { id: "v_yoko_geri", rank: "10", cat: "Kicks", jp: "Yoko Geri", en: "Side Kick" },
    { id: "v_gi", rank: "10", cat: "Training & Gear", jp: "Gi", en: "Karate Uniform" },
    { id: "v_obi", rank: "10", cat: "Training & Gear", jp: "Obi", en: "Karate Belt" },
    { id: "v_kata", rank: "10", cat: "Training & Gear", jp: "Kata", en: "Form" },

    // --- Blue & Green Belt ("6") ---
    { id: "v_ohayo", rank: "6", cat: "Commands & Etiquette", jp: "Ohayo", en: "Good Morning" },
    { id: "v_konnichiwa", rank: "6", cat: "Commands & Etiquette", jp: "Konnichiwa", en: "Good Afternoon" },
    { id: "v_konbanwa", rank: "6", cat: "Commands & Etiquette", jp: "Konbanwa", en: "Good Evening" },
    { id: "v_makiwara", rank: "6", cat: "Training & Gear", jp: "Makiwara", en: "Punching Board" },
    { id: "v_arigato", rank: "6", cat: "Commands & Etiquette", jp: "Arigato", en: "Thank You" },
    { id: "v_mokuso", rank: "6", cat: "Commands & Etiquette", jp: "Mokuso", en: "Close Eyes (Meditation)" },
    { id: "v_kaimoku", rank: "6", cat: "Commands & Etiquette", jp: "Kiamoku (Kaimoku)", en: "Open Eyes" },
    { id: "v_oyasumi", rank: "6", cat: "Commands & Etiquette", jp: "Oyasumi", en: "Good Night" },
    { id: "v_sayonara", rank: "6", cat: "Commands & Etiquette", jp: "Sayonara", en: "Good Bye" },
    { id: "v_kobudo", rank: "6", cat: "Training & Gear", jp: "Kobudo", en: "Weapons / Traditional Weaponry" },
    { id: "v_yudansha", rank: "6", cat: "Concepts & Titles", jp: "Yudansha", en: "Black Belt (Holder)" },
    { id: "v_seiza", rank: "6", cat: "Commands & Etiquette", jp: "Seiza", en: "Kneel Down" },
    { id: "v_shuto", rank: "6", cat: "Strikes & Anatomy", jp: "Shuto", en: "Knife Hand" },
    { id: "v_embi", rank: "6", cat: "Strikes & Anatomy", jp: "Embi (Empi)", en: "Elbow Strike" },
    { id: "v_uraken", rank: "6", cat: "Strikes & Anatomy", jp: "Uraken", en: "Back Fist" },
    { id: "v_shotei", rank: "6", cat: "Strikes & Anatomy", jp: "Shotei", en: "Heel Palm" },
    { id: "v_haito", rank: "6", cat: "Strikes & Anatomy", jp: "Haito", en: "Ridge Hand" },
    { id: "v_haisho", rank: "6", cat: "Strikes & Anatomy", jp: "Haisho", en: "Back Hand" },
    { id: "v_neko_ashidachi", rank: "6", cat: "Stances", jp: "Neko Ashidachi", en: "Cat Stance" },
    { id: "v_hasamidachi", rank: "6", cat: "Stances", jp: "Hasamidachi", en: "Scissor Stance" },
    { id: "v_fudodachi", rank: "6", cat: "Stances", jp: "Fudodachi", en: "Immovable Stance" },
    { id: "v_juji_uke", rank: "6", cat: "Blocks", jp: "Juji Uke", en: "Crosshand Block" },
    { id: "v_shuto_uke", rank: "6", cat: "Blocks", jp: "Shuto Uke", en: "Knifehand Block" },
    { id: "v_embi_uke", rank: "6", cat: "Blocks", jp: "Embi Uke", en: "Elbow Block" },
    { id: "v_shotei_uke", rank: "6", cat: "Blocks", jp: "Shotei Uke", en: "Heel Palm Block" },
    { id: "v_hiza_uke", rank: "6", cat: "Blocks", jp: "Hiza Uke", en: "Knee Block" },
    { id: "v_haisho_uke", rank: "6", cat: "Blocks", jp: "Haisho Uke", en: "Back Hand Block" },
    { id: "v_gyaku_tsuki", rank: "6", cat: "Strikes & Anatomy", jp: "Gyaku-Tsuki", en: "Reverse Punch" },
    { id: "v_hiza", rank: "6", cat: "Strikes & Anatomy", jp: "Hiza", en: "Knee" },
    { id: "v_tsutsuken", rank: "6", cat: "Strikes & Anatomy", jp: "Tsutsuken", en: "Hammer Fist" },
    { id: "v_tobe_yoko_geri", rank: "6", cat: "Kicks", jp: "Tobe Yoko Geri", en: "Flying Side Kick" },
    { id: "v_nidan_geri", rank: "6", cat: "Kicks", jp: "Nidan Geri", en: "Double Jump Front Kick" },
    { id: "v_ushiro_geri", rank: "6", cat: "Kicks", jp: "Ushiro Geri", en: "Back Kick" },
    { id: "v_kake_geri", rank: "6", cat: "Kicks", jp: "Kake Geri", en: "Hook Kick" },

    // --- Brown Belt ("3") ---
    { id: "v_kibadachi", rank: "3", cat: "Stances", jp: "Kibadachi", en: "Horse Stance" },
    { id: "v_heikodachi", rank: "3", cat: "Stances", jp: "Heikodachi", en: "Parallel Stance" },
    { id: "v_sanchindachi", rank: "3", cat: "Stances", jp: "Sanchindachi", en: "Hourglass Stance" },
    { id: "v_kokutsudachi", rank: "3", cat: "Stances", jp: "Kokutsudachi", en: "Back Stance" },
    { id: "v_ippon_ashidachi", rank: "3", cat: "Stances", jp: "Ippon Ashidachi", en: "One Leg / Crane Stance" },
    { id: "v_iai_dachi", rank: "3", cat: "Stances", jp: "Iai Dachi", en: "Kneeling One Knee Stance" },
    { id: "v_kakiwake_uke", rank: "3", cat: "Blocks", jp: "Kakiwake Uke", en: "Wedge Block" },
    { id: "v_haito_uke", rank: "3", cat: "Blocks", jp: "Haito Uke", en: "Ridge Hand Block" },
    { id: "v_koken", rank: "3", cat: "Strikes & Anatomy", jp: "Koken", en: "Bent Wrist" },
    { id: "v_nukite", rank: "3", cat: "Strikes & Anatomy", jp: "Nukite", en: "Spear Hand" },
    { id: "v_tobe_ushiro_geri", rank: "3", cat: "Kicks", jp: "Tobe Ushiro Geri", en: "Jump Back Kick" },
    { id: "v_ko_geri", rank: "3", cat: "Kicks", jp: "Ko Geri", en: "Crescent Kick" },
    { id: "v_kakato_otoshi", rank: "3", cat: "Kicks", jp: "Kakato Otoshi", en: "Axe Kick" },
    { id: "v_ushiro_kake_geri", rank: "3", cat: "Kicks", jp: "Ushiro Kake Geri", en: "Spinning Back Hook Kick" },
    { id: "v_tobe_mawashi_ko_geri", rank: "3", cat: "Kicks", jp: "Tobe Mawashi Ko Geri", en: "Jump Crescent Kick" },
    { id: "v_haisoku", rank: "3", cat: "Strikes & Anatomy", jp: "Haisoku", en: "Instep" },
    { id: "v_sokuto", rank: "3", cat: "Strikes & Anatomy", jp: "Sokuto", en: "Edge of Heel / Foot Blade" },
    { id: "v_kakato", rank: "3", cat: "Strikes & Anatomy", jp: "Kakato", en: "Bottom / Back of Heel" },
    { id: "v_koshi", rank: "3", cat: "Strikes & Anatomy", jp: "Koshi", en: "Ball / Bottom of Foot" },

    // --- Advanced / Black Belt ("b1") ---
    { id: "v_kumade", rank: "b1", cat: "Strikes & Anatomy", jp: "Kumade", en: "Bear Hand" },
    { id: "v_nihon_nukite", rank: "b1", cat: "Strikes & Anatomy", jp: "Nihon Nukite", en: "2-Finger Spear Hand" },
    { id: "v_oizuki", rank: "b1", cat: "Strikes & Anatomy", jp: "Oizuki", en: "Chasing / Lunge Punch" },
    { id: "v_zutsuki", rank: "b1", cat: "Strikes & Anatomy", jp: "Zutsuki", en: "Head Strike / Headbutt" },
    { id: "v_sunegeri", rank: "b1", cat: "Kicks", jp: "Sunegeri", en: "Shin Kick" },
    { id: "v_soke", rank: "b1", cat: "Concepts & Titles", jp: "Soke", en: "Founder" },
    { id: "v_kaicho", rank: "b1", cat: "Concepts & Titles", jp: "Kaicho", en: "President of Organization" },
    { id: "v_fuku_kaicho", rank: "b1", cat: "Concepts & Titles", jp: "Hu Kaicho (Fuku Kaicho)", en: "Vice President of Organization" },
    { id: "v_honbu_dojo", rank: "b1", cat: "Concepts & Titles", jp: "Honbu Dojo", en: "Main Karate School / Headquarters" },
    { id: "v_shihan", rank: "b1", cat: "Concepts & Titles", jp: "Shihan", en: "Master / Quality Instructor" },
    { id: "v_ippon", rank: "b1", cat: "Training & Gear", jp: "Ippon", en: "Full Point" },
    { id: "v_wazaari", rank: "b1", cat: "Training & Gear", jp: "Waza-ari", en: "Half Point" },
    { id: "v_hantei", rank: "b1", cat: "Training & Gear", jp: "Hantei", en: "Judge Decision" },
    { id: "v_katana", rank: "b1", cat: "Training & Gear", jp: "Katana", en: "Samurai Sword" },
    { id: "v_kama", rank: "b1", cat: "Training & Gear", jp: "Kama", en: "Sickle" },
    { id: "v_shinai", rank: "b1", cat: "Training & Gear", jp: "Shinai", en: "Bamboo Sword" },
    { id: "v_waza", rank: "b1", cat: "Training & Gear", jp: "Waza", en: "Technique" },
    { id: "v_tameshiwari", rank: "b1", cat: "Training & Gear", jp: "Tameshiwari", en: "Breaking" },
    { id: "v_dan", rank: "b1", cat: "Concepts & Titles", jp: "Dan", en: "Black Belt Ranking" },
    { id: "v_kiritsu", rank: "b1", cat: "Commands & Etiquette", jp: "Kiritsu (Kititsu)", en: "Stand Up" },
    { id: "v_rikihittatsu", rank: "b1", cat: "Concepts & Titles", jp: "Rikihittatsu", en: "Make Effort, You Will Achieve", kanji: "力必達" },
    { id: "v_shinken_shirahadori", rank: "b1", cat: "Training & Gear", jp: "Shinken Shirahadori", en: "Catch Samurai Sword with Bare Hand" },
    { id: "v_migi", rank: "b1", cat: "Commands & Etiquette", jp: "Migi", en: "Right" },
    { id: "v_hidari", rank: "b1", cat: "Commands & Etiquette", jp: "Hidari", en: "Left" },
    { id: "v_seiretsu", rank: "b1", cat: "Commands & Etiquette", jp: "Seiretsu", en: "Line Up" },
    { id: "v_ushiro_mawashi_geri", rank: "b1", cat: "Kicks", jp: "Ushiro Mawashi Geri", en: "Spinning Back Round Kick" },
    { id: "v_nin", rank: "b1", cat: "Concepts & Titles", jp: "Nin (Shinobi)", en: "Patience / Endurance", kanji: "忍" },
    { id: "v_nijuu", rank: "b1", cat: "Numbers", jp: "Niju (Nijue)", en: "Twenty (20)" },
    { id: "v_sanjuu", rank: "b1", cat: "Numbers", jp: "Sanju (Saniue)", en: "Thirty (30)" },
    { id: "v_yonjuu", rank: "b1", cat: "Numbers", jp: "Yonju (Yoniue)", en: "Forty (40)" },
    { id: "v_gojuu", rank: "b1", cat: "Numbers", jp: "Goju (Gojue)", en: "Fifty (50)" },
    { id: "v_rokujuu", rank: "b1", cat: "Numbers", jp: "Rokuju (Rokujue)", en: "Sixty (60)" },
    { id: "v_shichijuu", rank: "b1", cat: "Numbers", jp: "Shichiju (Sichijue)", en: "Seventy (70)" },
    { id: "v_hachijuu", rank: "b1", cat: "Numbers", jp: "Hachiju (Hachjue)", en: "Eighty (80)" },
    { id: "v_kyujuu", rank: "b1", cat: "Numbers", jp: "Kyuju (Kyujue)", en: "Ninety (90)" },
    { id: "v_hyaku", rank: "b1", cat: "Numbers", jp: "Hyaku (Hiyaku)", en: "One Hundred (100)" }
  ],

  // 2. Handbook Facts, History, Precepts, Rules, Weapon Origins & Rank Requirements
  facts: [
    // --- Yoshukai History & Organization ---
    {
      id: "f_founder", subType: "person",
      rank: "10",
      cat: "History & Lineage",
      q: "Who is the Founder (Soke) of Yoshukai Karate?",
      a: "Grandmaster Katsuoh Yamamoto (10th Degree)",
      distractors: ["Dr. Tsuyoshi Chitose", "Master Gichin Funakoshi", "Shihan Hiroaki Toyama"],
      isBBExam: true
    },
    {
      id: "f_year_founded", subType: "year",
      rank: "10",
      cat: "History & Lineage",
      q: "In what year was Yoshukai Karate officially founded?",
      a: "1963",
      distractors: ["1959", "1936", "1971"],
      isBBExam: true
    },
    {
      id: "f_home_city", subType: "location",
      rank: "10",
      cat: "History & Lineage",
      q: "In what city and country was Yoshukai Karate founded?",
      a: "Kitakyushu City, Japan",
      distractors: ["Naha, Okinawa", "Tokyo, Japan", "Osaka, Japan"],
      isBBExam: true
    },
    {
      id: "f_first_school", subType: "year",
      rank: "10",
      cat: "History & Lineage",
      q: "In what year did Grandmaster Katsuoh Yamamoto open his first school in Kitakyushu City?",
      a: "1959",
      distractors: ["1963", "1955", "1968"],
      isBBExam: false
    },
    {
      id: "f_yamamoto_instructor", subType: "person",
      rank: "10",
      cat: "History & Lineage",
      q: "Who was Grandmaster Katsuoh Yamamoto's instructor, and what style did he train in?",
      a: "Dr. Tsuyoshi Chitose — Chito-Ryu",
      distractors: ["Gichin Funakoshi — Shotokan", "Chojun Miyagi — Goju-Ryu", "Kenwa Mabuni — Shito-Ryu"],
      isBBExam: true
    },
    {
      id: "f_wykko_directors", subType: "person",
      rank: "10",
      cat: "History & Lineage",
      q: "Who are the Directors / Founders (Kaicho) of the World Yoshukai Karate Kobudo Organization (WYKKO)?",
      a: "Shihan Hiroaki Toyama (8th Dan) and Shihan Mike Culbreth (8th Dan)",
      distractors: ["Grandmaster Katsuoh Yamamoto and Dr. Chitose", "Sensei Ray Nelson and Sensei Jodi Nelson", "Master Funakoshi and Mas Oyama"],
      isBBExam: true
    },
    {
      id: "f_wykko_hq", subType: "location",
      rank: "10",
      cat: "History & Lineage",
      q: "Where is the U.S. Headquarters of the World Yoshukai Karate Kobudo Organization (WYKKO) located?",
      a: "1791 Ross Clark Circle, S.E., Dothan, Alabama",
      distractors: ["Roswell, Georgia", "Kitakyushu City, Japan", "Atlanta, Georgia"],
      isBBExam: false
    },
    {
      id: "f_roswell_instructors", subType: "person",
      rank: "10",
      cat: "History & Lineage",
      q: "Who are the listed instructors for the Roswell / Atlanta WYKKO dojo in the student handbook?",
      a: "Sensei Jodi Nelson and Sensei Ray Nelson",
      distractors: ["Shihan Hiroaki Toyama and Shihan Mike Culbreth", "Grandmaster Yamamoto and Dr. Chitose", "Shihan Culbreth and Sensei Ray Nelson"],
      isBBExam: false
    },
    {
      id: "f_funakoshi", subType: "person",
      rank: "b1",
      cat: "History & Lineage",
      q: "Who was the first master to pioneer karate in mainland Japan (from Okinawa)?",
      a: "Master Gichin Funakoshi",
      distractors: ["Grandmaster Katsuoh Yamamoto", "Dr. Tsuyoshi Chitose", "Master Chojun Miyagi"],
      isBBExam: true
    },
    {
      id: "f_funakoshi_year", subType: "year",
      rank: "b1",
      cat: "History & Lineage",
      q: "In what year did Master Gichin Funakoshi change the meaning of 'karate' from 'Chinese hand' to 'empty hand'?",
      a: "1937",
      distractors: ["1922", "1959", "1963"],
      isBBExam: true
    },
    {
      id: "f_usa_intro", subType: "person_year",
      rank: "b1",
      cat: "History & Lineage",
      q: "Who brought Yoshukai Karate to the U.S.A. and in what year?",
      a: "Master Yuki Koda in 1969",
      distractors: ["Shihan Hiroaki Toyama in 1971", "Grandmaster Yamamoto in 1963", "Shihan Mike Culbreth in 1975"],
      isBBExam: true
    },
    {
      id: "f_wykko_active_year", subType: "year",
      rank: "b1",
      cat: "History & Lineage",
      q: "In what year did Shihan Toyama and Shihan Culbreth found the World Yoshukai Karate Kobudo Organization (WYKKO)?",
      a: "2000",
      distractors: ["1963", "1969", "1999"],
      isBBExam: true
    },

    // --- Symbolism, Mottos & Precepts ---
    {
      id: "f_yoshukai_meaning",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What does 'Yoshukai' mean, and what is the Yoshukai byword?",
      a: "Meaning: 'Strive for Excellence' | Byword: 'Patience'",
      distractors: [
        "Meaning: 'Empty Hand Way' | Byword: 'Respect'",
        "Meaning: 'Never Give Up' | Byword: 'Fortitude'",
        "Meaning: 'Clean Heart and Mind' | Byword: 'Modesty'"
      ],
      isBBExam: false
    },
    {
      id: "f_osu_meaning",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What are the English phrases associated with 'OSU' in the WYKKO Student Handbook?",
      a: "'Push Ahead' and 'Never Give Up'",
      distractors: [
        "'Strive for Excellence' and 'Keep Patience'",
        "'Respect and Manners' and 'Keep High Spirited'",
        "'Clean Heart' and 'Clean Mind'"
      ],
      isBBExam: false
    },
    {
      id: "f_patch_elements",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What symbol does the Yoshukai patch originate from, and what does it represent?",
      a: "Yata No Kagami ('The National Mirror of Japan'), which represents truth, goodness, and beauty",
      distractors: [
        "Rikki Hitatsu ('Make Efforts and You Will Achieve'), representing strength and speed",
        "Yata No Michi ('The Way of Okinawa'), representing honor, courage, and loyalty",
        "Kagami No Karate ('The Empty Mirror'), representing patience and humility"
      ],
      isBBExam: true
    },
    {
      id: "f_precept_1",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What is the English meaning of 'Hitotsu – Reigi o omonzubeshi'?",
      a: "Respect and Manners",
      distractors: ["Be Prudent in Action", "Be Prudent in Speech", "Keep High Spirited"],
      isBBExam: true
    },
    {
      id: "f_precept_2",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What is the English meaning of 'Hitotsu – Taido o imashimubeshi'?",
      a: "Be Prudent in Action",
      distractors: ["Respect and Manners", "Be Prudent in Speech", "Keep Yourself Clean"],
      isBBExam: true
    },
    {
      id: "f_precept_3",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What is the English meaning of 'Hitotsu – Gengo o tsutsushimubeshi'?",
      a: "Be Prudent in Speech",
      distractors: ["Be Prudent in Action", "Keep High Spirited", "Respect and Manners"],
      isBBExam: true
    },
    {
      id: "f_precept_4",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What is the English meaning of 'Hitotsu – Iki o sakan ni subeshi'?",
      a: "Keep High Spirited",
      distractors: ["Keep Yourself Clean", "Respect and Manners", "Be Prudent in Speech"],
      isBBExam: true
    },
    {
      id: "f_precept_5",
      rank: "10",
      cat: "Philosophy & Precepts",
      q: "What is the English meaning of 'Hitotsu – Seiketsu o mune to subeshi'?",
      a: "Keep Yourself Clean",
      distractors: ["Keep High Spirited", "Be Prudent in Action", "Respect and Manners"],
      isBBExam: true
    },
    {
      id: "f_precepts_order",
      rank: "b1",
      cat: "Philosophy & Precepts",
      q: "What is the exact order of the 5 Precepts for Learners (Shugyosha Gokun) in Japanese?",
      a: "1. Reigi o omonzubeshi  2. Taido o imashimubeshi  3. Gengo o tsutsushimubeshi  4. Iki o sakan ni subeshi  5. Seiketsu o mune to subeshi",
      distractors: [
        "1. Taido o imashimubeshi  2. Reigi o omonzubeshi  3. Iki o sakan ni subeshi  4. Gengo o tsutsushimubeshi  5. Seiketsu o mune to subeshi",
        "1. Seiketsu o mune to subeshi  2. Reigi o omonzubeshi  3. Taido o imashimubeshi  4. Gengo o tsutsushimubeshi  5. Iki o sakan ni subeshi",
        "1. Reigi o omonzubeshi  2. Gengo o tsutsushimubeshi  3. Taido o imashimubeshi  4. Seiketsu o mune to subeshi  5. Iki o sakan ni subeshi"
      ],
      isBBExam: true
    },

    // --- Kanji Recognition ---
    {
      id: "f_kanji_yoshukai",
      rank: "10",
      cat: "Kanji Recognition",
      q: "What is the English meaning of the Japanese kanji: 養秀会 ?",
      a: "Yoshukai ('Strive for Excellence')",
      distractors: ["Karate ('Empty Hand')", "Michi ('The Way')", "Rikihittatsu ('Make Effort, You Will Achieve')"],
      isBBExam: true
    },
    {
      id: "f_kanji_michi",
      rank: "10",
      cat: "Kanji Recognition",
      q: "What is the English meaning of the Japanese kanji: 道 ?",
      a: "Michi ('The way or path')",
      distractors: ["Nin ('Patience')", "Karate ('Open Hand')", "Yoshukai ('Strive for Excellence')"],
      isBBExam: true
    },
    {
      id: "f_kanji_nin",
      rank: "b1",
      cat: "Kanji Recognition",
      q: "What is the English meaning of the Japanese kanji: 忍 ?",
      a: "Nin ('Patience')",
      distractors: ["Michi ('The way or path')", "Karate ('Open Hand')", "Rikki Hitatsu ('Make efforts and you will achieve.')"],
      isBBExam: true
    },
    {
      id: "f_kanji_karate",
      rank: "10",
      cat: "Kanji Recognition",
      q: "What is the English meaning of the Japanese kanji: 空手 ?",
      a: "Karate ('Open Hand' / 'Empty Hand')",
      distractors: ["Yoshukai ('Strive for Excellence')", "Michi ('The way or path')", "Kobudo ('Weapons')"],
      isBBExam: true
    },
    {
      id: "f_kanji_rikihittatsu",
      rank: "b1",
      cat: "Kanji Recognition",
      q: "What is the English meaning of the calligraphic kanji: 力必達 (Rikki Hitatsu)?",
      a: "Make efforts and you will achieve.",
      distractors: ["Strive for Excellence", "The way or path", "Patience and Perseverance"],
      isBBExam: true
    },

    // --- Dojo Rules & Obligations ---
    {
      id: "f_dojo_rules_count",
      rank: "10",
      cat: "Dojo Rules & Etiquette",
      q: "Which of the following is one of the 7 Dojo Rules in the WYKKO Student Handbook?",
      a: "Bow when entering and leaving the Dojo area; no profanity, jewelry, or gum chewing",
      distractors: [
        "Sparring is mandatory at every class starting at 10th Kyu",
        "Students may wear any colored t-shirt under their gi top",
        "Testing fees are waived for all Kyu ranks 9th through 1st"
      ],
      isBBExam: false
    },
    {
      id: "f_obligation_self_defense",
      rank: "10",
      cat: "Dojo Rules & Etiquette",
      q: "According to Obligation #5 of All Students (and the Black Belt Exam), when should a karate-ka use martial arts?",
      a: "Avoid all unnecessary incidents and use the art only when all other means of self-preservation fail",
      distractors: [
        "Strike first immediately whenever insulted or challenged",
        "Demonstrate katas publicly to intimidate aggressors",
        "Use full-force kicks before attempting to walk away"
      ],
      isBBExam: true
    },
    {
      id: "f_cleanliness_rule",
      rank: "10",
      cat: "Dojo Rules & Etiquette",
      q: "How does Dojo Rule #5 define 'Cleanliness'?",
      a: "Clean heart and mind plus a clean Gi and body",
      distractors: [
        "Sweeping the dojo floor before and after every class",
        "Wearing a brand new white belt for every promotion test",
        "Washing weapons after every kobudo session"
      ],
      isBBExam: false
    },

    // --- Weapon Origins (Black Belt Practice Exam Q86–91) ---
    {
      id: "f_wpn_katana",
      rank: "b1",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon is a sharp blade weapon used by warriors in battle?",
      a: "Katana",
      distractors: ["Kama", "Sai", "Tonfa"],
      isBBExam: true
    },
    {
      id: "f_wpn_kama",
      rank: "b1",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon originated as a farm tool used to cut stalks of grasses, rice, and wheat?",
      a: "Kama",
      distractors: ["Nunchaku", "Sai", "Bo"],
      isBBExam: true
    },
    {
      id: "f_wpn_nunchaku",
      rank: "6",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon originated as an Okinawan tool used to thresh rice (or horse bridle)?",
      a: "Nunchaku",
      distractors: ["Tonfa", "Kama", "Bo"],
      isBBExam: true
    },
    {
      id: "f_wpn_tonfa",
      rank: "b2",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon originated as a millstone handle / tool used to grind beans, rice, and wheat to a powder?",
      a: "Tonfa",
      distractors: ["Nunchaku", "Sai", "Kama"],
      isBBExam: true
    },
    {
      id: "f_wpn_sai",
      rank: "3",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon was derived from a pitchfork/truncheon and used defensively against the bo or samurai sword?",
      a: "Sai",
      distractors: ["Tonfa", "Katana", "Kama"],
      isBBExam: true
    },
    {
      id: "f_wpn_bo",
      rank: "4",
      cat: "Weapon Origins",
      q: "Weapon Origin: Which weapon was used by farmers or fishermen to balance heavy loads across the shoulders?",
      a: "Bo",
      distractors: ["Sai", "Tonfa", "Nunchaku"],
      isBBExam: true
    },

    // --- Rank & Testing Requirements ---
    {
      id: "f_req_10kyu_wait",
      rank: "10",
      cat: "Rank & Testing",
      q: "What is the minimum training time and testing fee for the 10th KYU Basic Test?",
      a: "Minimum 6 weeks of training; testing is free ($0)",
      distractors: ["Minimum 3 months; $50 fee", "Minimum 2 weeks; $25 fee", "Minimum 6 months; $50 fee"],
      isBBExam: false
    },
    {
      id: "f_req_kyu_fee",
      rank: "8",
      cat: "Rank & Testing",
      q: "What is the testing fee for 9th KYU through 1st KYU belt tests?",
      a: "$50",
      distractors: ["Free ($0)", "$100", "$150"],
      isBBExam: false
    },
    {
      id: "f_req_5prerequisites",
      rank: "10",
      cat: "Rank & Testing",
      q: "What are the 5 general requirements a student must meet in order to test?",
      a: "Good class attendance, demonstrate testing material, WYKKO member, WYKKO Gi, and Instructor's approval",
      distractors: [
        "100% written exam score, own all 4 weapons, 1 year in rank, board breaking, and tournament win",
        "White gi, black belt sponsor, 50 hours of sparring, and tournament attendance",
        "Instructor's approval and testing fee only"
      ],
      isBBExam: false
    },
    {
      id: "f_req_6kyu",
      rank: "6",
      cat: "Rank & Testing",
      q: "Which open-hand kata and first weapon kata are required when testing from 6th KYU to 5th KYU Blue Belt?",
      a: "Shihohai and Nunchaku Kihon Kata",
      distractors: [
        "Seisan and Bo Kata Shodan",
        "Zen Shin Kotai and Kihon Kata Yondan",
        "Niseishi and Sai Kata Zen Shin Kotai"
      ],
      isBBExam: false
    },
    {
      id: "f_req_4kyu",
      rank: "4",
      cat: "Rank & Testing",
      q: "Which weapon kata is introduced when testing from 4th KYU to 3rd KYU Green Belt?",
      a: "Bo Kata – Shodan (plus 5 Self Defense Techniques)",
      distractors: [
        "Sai Kata – Zen Shin Kotai",
        "Nunchaku – Kihon Kata Shodan",
        "Tonfa – Tensho"
      ],
      isBBExam: false
    },
    {
      id: "f_req_3kyu",
      rank: "3",
      cat: "Rank & Testing",
      q: "Which open-hand kata and first Sai kata are required when testing from 3rd KYU to 2nd KYU Brown Belt?",
      a: "Niseishi and Sai Kata – Zen Shin Kotai (plus Bo Shodan & Nidan)",
      distractors: [
        "Rohai Sho and Sai Kata – Shiho Hai",
        "Seisan and Bo Kata – Sandan",
        "Shihohai and Nunchaku – Yoshu"
      ],
      isBBExam: false
    },
    {
      id: "f_req_1dan_weapons",
      rank: "1",
      cat: "Rank & Testing",
      q: "What weapons katas are required when testing from 1st KYU to 1st Degree Black Belt?",
      a: "Bo: Kihon Shodan, Nidan, Sandan | Nunchaku: Kihon Kata, Kihon Shodan, Yoshu | Sai: Zen Shin Kotai, Shihohai, Rohai Sho",
      distractors: [
        "Bo: Shounnokon | Sai: Rohai Dai, Mugen, Bassai | Nunchaku: Yoshu Dai",
        "Bo: Bo tai Bo | Sai: Yosei No Sai & Sai tai Bo (1–5) | Tonfa: Tensho",
        "Bo: Kihon Shodan & Nidan | Nunchaku: Kihon Kata only | Sai: Zen Shin Kotai"
      ],
      isBBExam: true
    },
    {
      id: "f_req_1dan_gear",
      rank: "1",
      cat: "Rank & Testing",
      q: "According to the Black Belt Practice Exam, what attire and weapons are required as a Yoshukai Black Belt?",
      a: "Attire: Uniform, dress suit with tie & patch, hakama | Weapons: Nunchaku, Bo, and Sai",
      distractors: [
        "Attire: Black gi and red obi | Weapons: Tonfa, Katana, and Kama",
        "Attire: Dress suit only | Weapons: Shinai, Bo, and Tonfa",
        "Attire: White gi and hakama only | Weapons: Katana and Sai"
      ],
      isBBExam: true
    },
    {
      id: "f_req_2dan",
      rank: "b1",
      cat: "Rank & Testing",
      q: "Which open-hand and weapon katas are required when testing from 1st Degree to 2nd Degree Black Belt?",
      a: "Open-hand: Rohai Dai, Tenshin, Mugen, Bassai, Chinto | Weapons: Sai (Rohai Dai, Mugen, Bassai) & Bo (Shounnokon)",
      distractors: [
        "Open-hand: Sochin | Weapons: Yosei No Sai, Yo Shu Dai Nunchaku, Tensho Tonfa",
        "Open-hand: San Shi Ryu | Weapons: Bo tai Bo, Iai 1–8, Sai tai Bo 1–6",
        "Open-hand: Niseishi & Rohai Sho | Weapons: 3 Bo, 3 Nunchaku, 3 Sai"
      ],
      isBBExam: false
    },
    {
      id: "f_req_3dan",
      rank: "b2",
      cat: "Rank & Testing",
      q: "Which open-hand and weapon forms are required when testing from 2nd Degree to 3rd Degree Black Belt?",
      a: "Open-hand: Sochin | Weapons: Yosei No Kata Sai, Sai tai Bo (1–5), Yo Shu Dai Nunchaku, Tensho Tonfa",
      distractors: [
        "Open-hand: San Shi Ryu | Weapons: Bo tai Bo, Iai 1–8, Sai tai Bo 1–6",
        "Open-hand: Bassai & Chinto | Weapons: Bo Shounnokon & Sai Bassai",
        "Open-hand: Shihohai & Seisan | Weapons: Nunchaku Yoshu"
      ],
      isBBExam: false
    },
    {
      id: "f_req_4dan",
      rank: "b3",
      cat: "Rank & Testing",
      q: "Which open-hand and weapon forms are required when testing from 3rd Degree to 4th Degree Black Belt?",
      a: "Open-hand: San Shi Ryu | Weapons: Bo tai Bo, Iai (Samurai Sword 1–8), and Sai tai Bo (1–6)",
      distractors: [
        "Open-hand: Sochin | Weapons: Yosei No Kata Sai, Sai tai Bo (1–5), Yo Shu Dai Nunchaku, Tensho Tonfa",
        "Open-hand: Rohai Dai, Tenshin, Mugen, Bassai, Chinto | Weapons: Sai (Rohai Dai, Mugen, Bassai) & Bo (Shounnokon)",
        "Open-hand: Niseishi & Rohai Sho | Weapons: 3 Bo, 3 Nunchaku, 3 Sai"
      ],
      isBBExam: false
    },
    {
      id: "f_general_styles",
      rank: "b1",
      cat: "History & Lineage",
      q: "According to the Black Belt Study Guide, what are five styles of Karate?",
      a: "Yoshukai, Chito-Ryu, Shotokan, Goju-Ryu, and Isshin-Ryu",
      distractors: [
        "Karate, Sumo, Jujitsu, Judo, and Aikido",
        "Taekwondo, Kung Fu, Muay Thai, Krav Maga, and Capoeira",
        "Bo, Sai, Tonfa, Kama, and Nunchaku"
      ],
      isBBExam: true
    },
    {
      id: "f_martial_arts_styles",
      rank: "b1",
      cat: "History & Lineage",
      q: "According to the Black Belt Study Guide, what are five styles of martial arts?",
      a: "Karate, Sumo, Jujitsu, Judo, and Aikido",
      distractors: [
        "Yoshukai, Chito-Ryu, Shotokan, Goju-Ryu, and Isshin-Ryu",
        "Boxing, Wrestling, Fencing, Archery, and Kendo",
        "Kihon, Kata, Kumite, Kobudo, and Tameshiwari"
      ],
      isBBExam: true
    }
  ]
};

// 3. Complete Next-Rank Testing Requirements Checklist (indexed by Current Rank -> Next Belt Test)
const TESTING_REQUIREMENTS = {
  "10": {
    nextRank: "8th KYU Yellow Belt",
    fee: "$50",
    notes: "9th KYU Yellow Belt ($50) is for ages 10 & under only (27 Movements + 2 Combinations). Plus all requirements for previous rank.",
    items: [
      { id: "req10_kata1", cat: "Kata", text: "Ni-Ju Shichi No Kata (27 Movements)" },
      { id: "req10_kata2", cat: "Kata", text: "Kihon Kata Shodan" },
      { id: "req10_basics", cat: "Basics", text: "Basic Punches, Blocks, Kicks (25 each; front & back legs)" },
      { id: "req10_sparring", cat: "Sparring", text: "Sparring (Japanese style)" },
      { id: "req10_kumite", cat: "Ippon Kumite", text: "Ippon Kumite #1" },
      { id: "req10_break", cat: "Breaking", text: "1 hand technique\n1 foot technique" },
      { id: "req10_comb1", cat: "Combinations", text: "Front kick, spinning round kick using same foot" },
      { id: "req10_comb2", cat: "Combinations", text: "Front leg round kick, spinning sidekick" },
      { id: "req10_comb3", cat: "Combinations", text: "Twisting reverse punch" },
      { id: "req10_comb4", cat: "Combinations", text: "Down block 45° shikodachi, then reverse punch in zenkutsudachi" }
    ]
  },
  "8": {
    nextRank: "7th KYU Yellow Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req8_kata1", cat: "Kata", text: "Kihon Kata Nidan" },
      { id: "req8_kata2", cat: "Kata", text: "Kihon Kata Sandan" },
      { id: "req8_kumite", cat: "Ippon Kumite", text: "Ippon Kumite 1 & 2" },
      { id: "req8_break", cat: "Breaking", text: "2 foot techniques" },
      { id: "req8_comb1", cat: "Combinations", text: "Front leg front kick, back leg front kick, step forward reverse punch" },
      { id: "req8_comb2", cat: "Combinations", text: "Back leg round kick, skip sidekick, back fist" }
    ]
  },
  "7": {
    nextRank: "6th KYU Blue Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req7_kata1", cat: "Kata", text: "Kihon Kata Yondan" },
      { id: "req7_kata2", cat: "Kata", text: "Zen Shin Kotai" },
      { id: "req7_kumite", cat: "Ippon Kumite", text: "Ippon Kumite 1 thru 3" },
      { id: "req7_break", cat: "Breaking", text: "1 hand technique\n1 foot technique\nflying side kick or double jump front kick" },
      { id: "req7_comb1", cat: "Combinations", text: "Sliding forward back fist, reverse punch, round kick" },
      { id: "req7_comb2", cat: "Combinations", text: "Slow-motion spinning sidekick, without putting foot down side kick again, face opposite direction down block" }
    ]
  },
  "6": {
    nextRank: "5th KYU Blue Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req6_kata1", cat: "Kata", text: "Shihohai" },
      { id: "req6_wpn1", cat: "Weapons", text: "Nunchaku — Kihon Kata" },
      { id: "req6_kumite", cat: "Ippon Kumite", text: "Ippon Kumite 1 thru 4" },
      { id: "req6_break", cat: "Breaking", text: "1 hand technique\ndouble jump front kick\n2 boards side kick" },
      { id: "req6_comb1", cat: "Combinations", text: "Front foot round kick, same foot skip side kick, back fist, reverse punch" },
      { id: "req6_comb2", cat: "Combinations", text: "Slow-motion 4 round kicks in all 4 directions without putting foot down, end with down block, reverse punch" }
    ]
  },
  "5": {
    nextRank: "4th KYU Green Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req5_kata1", cat: "Kata", text: "Seisan" },
      { id: "req5_wpn1", cat: "Weapons", text: "Nunchaku — Kihon Kata & Kihon Kata Shodan" },
      { id: "req5_kumite", cat: "Ippon Kumite", text: "Ippon Kumite 1 thru 5" },
      { id: "req5_break", cat: "Breaking", text: "1 hand technique\nspinning back kick\n2 boards side kick" },
      { id: "req5_comb1", cat: "Combinations", text: "Slow-motion front kick, round kick, and side kick using back leg (double kicks without putting foot down)" },
      { id: "req5_comb2", cat: "Combinations", text: "Knee block, back fist, reverse punch, front kick, and double jump front kick" }
    ]
  },
  "4": {
    nextRank: "3rd KYU Green Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req4_wpn1", cat: "Weapons", text: "Bo Kata — Shodan" },
      { id: "req4_sd", cat: "Self Defense", text: "5 Self Defense Techniques" },
      { id: "req4_break", cat: "Breaking", text: "1 hand technique\nspinning back side kick (1 board)\nside kick (2 boards)" },
      { id: "req4_comb1", cat: "Combinations", text: "Front kick back to same position, 360° spinning hook kick put foot down, same foot round kick" },
      { id: "req4_comb2", cat: "Combinations", text: "Sliding 45° backward, down block, back fist, reverse punch, same hand ridge hand, spinning hook kick" }
    ]
  },
  "3": {
    nextRank: "2nd KYU Brown Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req3_kata1", cat: "Kata", text: "Niseishi" },
      { id: "req3_wpn1", cat: "Weapons", text: "Bo Kata — Shodan & Nidan" },
      { id: "req3_wpn2", cat: "Weapons", text: "Sai Kata — Zen Shin Kotai" },
      { id: "req3_sd", cat: "Self Defense", text: "5 Self Defense Techniques" },
      { id: "req3_break", cat: "Breaking", text: "1 hand technique\nspinning back hook kick\nflying side kick or double jump front kick\nside kick (2 boards)" },
      { id: "req3_comb1", cat: "Combinations", text: "Sliding forward 45°, outside center block, same hand back fist, reverse punch, spinning hook kick without putting foot down round kick" },
      { id: "req3_comb2", cat: "Combinations", text: "Back leg round kick, jump spinning crescent kick, back fist, reverse punch" }
    ]
  },
  "2": {
    nextRank: "1st KYU Brown Belt",
    fee: "$50",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "req2_kata1", cat: "Kata", text: "Rohai Sho" },
      { id: "req2_wpn1", cat: "Weapons", text: "Bo Kata — Shodan, Nidan, & Sandan" },
      { id: "req2_wpn2", cat: "Weapons", text: "Sai Kata — Zen Shin Kotai & Shiho Hai" },
      { id: "req2_sd", cat: "Self Defense", text: "5 Self Defense Techniques" },
      { id: "req2_break", cat: "Breaking", text: "1 hand technique\nspinning back kick\nflying side kick or double jump front kick\nside kick (2 boards)" },
      { id: "req2_comb1", cat: "Combinations", text: "Sliding forward 45°, outside center block, same hand back fist, reverse punch, spinning hook kick without putting foot down round kick" },
      { id: "req2_comb2", cat: "Combinations", text: "Back leg round kick, jump spinning crescent kick, back fist, reverse punch" }
    ]
  },
  "1": {
    nextRank: "1st Degree Black Belt (Shodan)",
    fee: "$150 + 4 Gi Photos (2x2) + Yoshukai Tie & Suit Patch ($50 set)",
    notes: "Written Black Belt Exam (30 min) + dress suit, hakama, tonfa, and katana required.",
    items: [
      { id: "req1_kata", cat: "Kata", text: "All Open-Hand Katas thru Rohai Sho" },
      { id: "req1_wpn", cat: "Weapons", text: "Bo: Kihon Shodan, Nidan, Sandan\nNunchaku: Kihon Kata, Kihon Shodan, Yoshu\nSai: Zen Shin Kotai, Shihohai, Rohai Sho" },
      { id: "req1_kumite", cat: "Ippon Kumite", text: "Ippon Kumite 1 thru 5" },
      { id: "req1_break", cat: "Breaking", text: "2 hand techniques\nspinning back hook kick\ndouble jump front kick\n1 stationary kick (2 boards)" },
      { id: "req1_sd", cat: "Self Defense", text: "5 Sets of Self Defense — continuous with 2 attackers" },
      { id: "req1_comb", cat: "Combinations", text: "5 Sets of Combinations with 5 different techniques (1 spinning back or jump kick in each)" },
      { id: "req1_exam", cat: "Written & Gear", text: "Written Black Belt Exam + Uniform, Dress Suit (with Tie & Patch), Hakama, Nunchaku, Bo & Sai" }
    ]
  },
  "b1": {
    nextRank: "2nd Degree Black Belt (Nidan)",
    fee: "$175 + 4 Gi Photos (2x2)",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "reqb1_kata", cat: "Kata", text: "Open-Hand: Rohai Dai, Tenshin, Mugen, Bassai, Chinto" },
      { id: "reqb1_wpn1", cat: "Weapons", text: "Sai Kata — Rohai Dai, Mugen, and Bassai" },
      { id: "reqb1_wpn2", cat: "Weapons", text: "Bo Kata — Shounnokon" },
      { id: "reqb1_break", cat: "Breaking", text: "1 fist\n1 spinning kick\n1 jump kick\n2 stationary kicks (2 boards)" },
      { id: "reqb1_sd", cat: "Self Defense", text: "5 Sets of Self Defense — continuous with 2 attackers" },
      { id: "reqb1_comb", cat: "Combinations", text: "5 Sets of Combinations with 5 different techniques (1 spinning back or jump kick in each)" }
    ]
  },
  "b2": {
    nextRank: "3rd Degree Black Belt (Sandan)",
    fee: "$200 + 4 Gi Photos (2x2)",
    notes: "Plus all requirements for previous ranks.",
    items: [
      { id: "reqb2_kata", cat: "Kata", text: "Open-Hand: Sochin" },
      { id: "reqb2_wpn1", cat: "Weapons", text: "Sai — Yosei No Kata Sai & Sai tai Bo (1 thru 5)" },
      { id: "reqb2_wpn2", cat: "Weapons", text: "Nunchaku — Yo Shu Dai" },
      { id: "reqb2_wpn3", cat: "Weapons", text: "Tonfa — Tensho" },
      { id: "reqb2_break", cat: "Breaking", text: "2 hand techniques\n3 kicks (1 double board)" },
      { id: "reqb2_sd", cat: "Self Defense", text: "5 Sets of Self Defense — continuous with 2 attackers" },
      { id: "reqb2_comb", cat: "Combinations", text: "5 Sets of Combinations with 5 different techniques (1 spinning back or jump kick in each)" }
    ]
  },
  "b3": {
    nextRank: "4th Degree Black Belt (Yondan)",
    fee: "$250 + 4 Gi Photos (2x2)",
    notes: "5th–7th Dan Fees: Shihan $250 | 5th $300 | 6th $350 | 7th $400.",
    items: [
      { id: "reqb3_kata", cat: "Kata", text: "Open-Hand: San Shi Ryu" },
      { id: "reqb3_wpn1", cat: "Weapons", text: "Bo — Bo tai Bo" },
      { id: "reqb3_wpn2", cat: "Weapons", text: "Iai — Samurai Sword (1 thru 8)" },
      { id: "reqb3_wpn3", cat: "Weapons", text: "Sai — Sai tai Bo (1 thru 6)" },
      { id: "reqb3_break", cat: "Breaking", text: "2 hand techniques\n3 kicks (1 double board)" },
      { id: "reqb3_sd", cat: "Self Defense", text: "5 Sets of Self Defense — continuous with 2 attackers" },
      { id: "reqb3_comb", cat: "Combinations", text: "5 Sets of Combinations with 5 different techniques (1 spinning back or jump kick in each)" }
    ]
  }
};
