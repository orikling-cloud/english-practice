// ===== Vocabulary data =====
// Each word is stored once (by id) so progress is shared across lessons.
// src: "vocab" = from the vocabulary slides, "note" = from the teacher's notes, "text" = from the lesson text
// say: simple sound-it-out hint (teacher's spelling when given)
// gap: sentence with ___ for the fill-in practice

window.WORDS = {
  "nordic-nation": {
    w: "Nordic nation", pos: "noun phrase", say: "NOR-dik NAY-shun", src: "vocab",
    def: "A country in Northern Europe, like Sweden, Norway, Denmark, Finland or Iceland.",
    syn: ["Scandinavian country", "northern European country"], ant: [],
    ex: "Finland is a Nordic nation famous for its saunas and long winters.",
    gap: "Sweden is a ___ known for its high quality of life and strong welfare system.",
    he: "מדינה נורדית"
  },
  "demoralizing": {
    w: "demoralizing", pos: "adjective", say: "dih-MOR-uh-lie-zing", src: "vocab",
    def: "Making you lose confidence, hope or energy.",
    syn: ["discouraging", "disheartening", "depressing"], ant: ["encouraging", "motivating"],
    ex: "Getting a bad grade after studying so hard was really demoralizing.",
    gap: "Losing the game was ___ for the team, but they learned from their mistakes.",
    he: "מייאש, מוריד את המורל"
  },
  "pretend": {
    w: "pretend", pos: "verb", say: "pri-TEND", src: "vocab",
    def: "To act as if something is true when it is not.",
    syn: ["fake", "act as if", "make believe"], ant: [],
    ex: "He pretended to be asleep so he wouldn't have to wash the dishes.",
    gap: "She had to ___ she was happy, even though she was feeling sad inside.",
    he: "להעמיד פנים"
  },
  "wealth": {
    w: "wealth", pos: "noun", say: "WELTH", src: "vocab",
    def: "A large amount of money and possessions.",
    syn: ["money", "riches", "fortune"], ant: ["poverty"],
    ex: "Wealth can make life easier, but it can't buy real friends.",
    gap: "___ can bring happiness, but it is not the only factor that contributes to well-being.",
    he: "עושר", note: "Teacher: wealth = money"
  },
  "life-expectancy": {
    w: "life expectancy", pos: "noun", say: "LIFE ik-SPEK-tun-see", src: "vocab",
    def: "The average age a person is expected to live to.",
    syn: ["average lifespan"], ant: [],
    ex: "Life expectancy has gone up thanks to better medicine.",
    gap: "Japan has one of the highest ___ in the world.",
    he: "תוחלת חיים"
  },
  "well-being": {
    w: "well-being", pos: "noun", say: "wel-BEE-ing", src: "vocab",
    def: "A state of being healthy, happy and comfortable in your life.",
    syn: ["wellness", "health and happiness", "welfare (personal)"], ant: ["misery"],
    ex: "Spending time in nature is good for your well-being.",
    gap: "Yoga and exercise are great ways to improve your ___ and reduce stress.",
    he: "רווחה אישית, תחושה טובה", note: "Teacher: a state = מצב. \"What state are you in?\""
  },
  "welfare": {
    w: "welfare", pos: "noun", say: "WEL-fair", src: "vocab",
    def: "Money and help that the government gives to people who need it.",
    syn: ["social security", "government aid", "benefits"], ant: [],
    ex: "Many families depend on welfare when they lose their jobs.",
    gap: "The government's ___ program provides support for low-income families.",
    he: "רווחה (סיוע ממשלתי)"
  },
  "cheerful": {
    w: "cheerful", pos: "adjective", say: "CHEER-ful", src: "vocab",
    def: "Happy and positive, in a way that others can see.",
    syn: ["happy", "upbeat", "jolly", "bright"], ant: ["gloomy", "grim"],
    ex: "Our neighbor is always cheerful, even early in the morning.",
    gap: "Despite facing many challenges, she remained ___ and optimistic about the future.",
    he: "עליז, שמח", note: "Teacher: cheerful = happy"
  },
  "grim": {
    w: "grim", pos: "adjective", say: "GRIM", src: "vocab",
    def: "Very serious, harsh, or without hope.",
    syn: ["bleak", "gloomy", "harsh", "dark"], ant: ["cheerful", "hopeful"],
    ex: "The news about the economy was grim.",
    gap: "The economic situation in the country was ___ because of high levels of inflation.",
    he: "קודר, עגום"
  },
  "content": {
    w: "content", pos: "adjective", say: "kun-TENT (stress on the 2nd part!)", src: "vocab",
    def: "Happy and satisfied with what you have; not wanting more.",
    syn: ["satisfied", "pleased", "at peace"], ant: ["dissatisfied", "unhappy"],
    ex: "She is content with a simple life in a small town.",
    gap: "After retiring, she was ___ to spend her days gardening and reading.",
    he: "מרוצה, שבע רצון", note: "Teacher: content = satisfied. Careful: CON-tent (noun) means תוכן."
  },
  "satisfied": {
    w: "satisfied", pos: "adjective", say: "SAH-tis-fyd", src: "note",
    def: "Pleased because you got what you wanted or needed.",
    syn: ["content", "pleased", "happy with"], ant: ["disappointed"],
    ex: "I'm satisfied with my new job.",
    gap: "The customer was very ___ with the service and left a good review.",
    he: "מרוצה", note: "Teacher's pronunciation: sah-tis-fyd"
  },
  "measured": {
    w: "measured", pos: "verb (past)", say: "MEH-zhurd", src: "note",
    def: "Found the size, amount or level of something.",
    syn: ["calculated", "assessed", "checked"], ant: [],
    ex: "How can happiness be measured?",
    gap: "The nurse ___ my height and weight.",
    he: "נמדד", note: "Teacher's pronunciation: meh-zhurd (the 's' sounds like zh)"
  },
  "considered": {
    w: "considered", pos: "verb (past)", say: "kun-SID-erd", src: "note",
    def: "Thought of or believed to be something.",
    syn: ["thought of as", "seen as", "regarded as"], ant: [],
    ex: "Finland is considered the happiest country in the world.",
    gap: "Finnish is ___ one of the most challenging languages to learn.",
    he: "נחשב", note: "Teacher: considered = think about"
  },
  "nation": {
    w: "nation", pos: "noun", say: "NAY-shun", src: "note",
    def: "A country and the people who live in it.",
    syn: ["country", "state", "land"], ant: [],
    ex: "Which nations are the happiest in the world?",
    gap: "The whole ___ watched the final game on TV.",
    he: "אומה, מדינה"
  },
  "laugh": {
    w: "laugh", pos: "verb / noun", say: "LAF (British: LARF)", src: "note",
    def: "To make sounds with your voice because something is funny.",
    syn: ["giggle", "chuckle"], ant: ["cry"],
    ex: "My friends always make me laugh.",
    gap: "That joke was so funny that I couldn't stop ___ing.",
    he: "לצחוק, צחוק", note: "Teacher's pronunciation: larf. The 'gh' sounds like 'f'."
  },
  "freedom": {
    w: "freedom", pos: "noun", say: "FREE-dum", src: "note",
    def: "Being able to do, say or choose what you want.",
    syn: ["liberty", "independence"], ant: ["restriction"],
    ex: "For me, happiness means freedom to travel.",
    gap: "After the exams, I finally had the ___ to sleep late.",
    he: "חופש"
  },
  "comfortable": {
    w: "comfortable", pos: "adjective", say: "KUMF-ter-bul", src: "note",
    def: "Feeling relaxed and safe, with no pain or worry.",
    syn: ["relaxed", "at ease", "safe", "cozy"], ant: ["uncomfortable", "uneasy"],
    ex: "I feel comfortable at home with my family.",
    gap: "This sofa is so ___ that I fell asleep on it.",
    he: "נוח, בנוח", note: "Teacher: comfortable (safe). Say it in 3 parts: KUMF-ter-bul"
  },
  "wheat": {
    w: "wheat", pos: "noun", say: "WEET", src: "note",
    def: "A plant whose grain is used to make flour and bread.",
    syn: ["grain"], ant: [],
    ex: "Bread is usually made from wheat flour.",
    gap: "The farmers grow ___ to make flour.",
    he: "חיטה", note: "Teacher's pronunciation: weet"
  },
  "harvest": {
    w: "harvest", pos: "noun / verb", say: "HAR-vist", src: "note",
    def: "The time when crops are collected from the fields, or the act of collecting them.",
    syn: ["crop", "gathering", "reaping"], ant: ["planting"],
    ex: "The apple harvest was very good this year.",
    gap: "In autumn, the farmers ___ their crops.",
    he: "קציר, יבול"
  },
  "mindset": {
    w: "mindset", pos: "noun", say: "MIND-set", src: "note",
    def: "A person's usual way of thinking about things.",
    syn: ["attitude", "outlook", "way of thinking"], ant: [],
    ex: "My grandparents have an older mindset about work.",
    gap: "A positive ___ can help you get through hard times.",
    he: "צורת חשיבה, תפיסה", note: "Teacher: older mindset"
  },
  "warm-up": {
    w: "warm-up", pos: "noun", say: "WORM-up", src: "note",
    def: "A short, easy activity to get ready before the main activity.",
    syn: ["lead-in", "preparation", "starter"], ant: [],
    ex: "We start every lesson with a short warm-up conversation.",
    gap: "Before running, always do a ten-minute ___.",
    he: "חימום, פתיחה", note: "Teacher: lead-in = warm-up"
  },
  "overrated": {
    w: "overrated", pos: "adjective", say: "oh-ver-RAY-tid", src: "text",
    def: "Thought to be better or more important than it really is.",
    syn: ["overvalued", "overhyped"], ant: ["underrated"],
    ex: "Some people think expensive restaurants are overrated.",
    gap: "Material possessions and wealth are ___. True happiness is found in relationships.",
    he: "מוערך יותר מדי"
  },
  "self-esteem": {
    w: "self-esteem", pos: "noun", say: "self-ih-STEEM", src: "text",
    def: "How much you value and respect yourself.",
    syn: ["self-confidence", "self-respect", "self-worth"], ant: ["insecurity"],
    ex: "Comparing yourself to others on Instagram can lower your self-esteem.",
    gap: "Praise from her teacher really boosted her ___.",
    he: "הערכה עצמית, ביטחון עצמי"
  },
  "fulfilling": {
    w: "fulfilling", pos: "adjective", say: "ful-FIL-ing", src: "text",
    def: "Making you feel happy and satisfied because it is meaningful.",
    syn: ["rewarding", "satisfying", "meaningful"], ant: ["unrewarding"],
    ex: "Being a nurse is hard, but it's a very fulfilling career.",
    gap: "Volunteering at the shelter was the most ___ thing I did this year.",
    he: "מספק, ממלא, משמעותי"
  },
  "work-life-balance": {
    w: "work-life balance", pos: "noun phrase", say: "WURK-life BAL-uns", src: "text",
    def: "Having enough time for both your job and your personal life.",
    syn: ["balance between job and life"], ant: ["burnout"],
    ex: "Finland is known for a good work-life balance.",
    gap: "I changed jobs to have a better ___ and more time with my kids.",
    he: "איזון בין עבודה לחיים"
  },
  "possessions": {
    w: "possessions", pos: "noun (plural)", say: "puh-ZESH-unz", src: "text",
    def: "Things that you own.",
    syn: ["belongings", "property", "stuff"], ant: [],
    ex: "She sold most of her possessions before moving abroad.",
    gap: "Material ___ don't always make people happier.",
    he: "רכוש, חפצים"
  }
};

window.LESSONS = [
  {
    id: "happiest-country",
    title: "The Happiest Country",
    date: "2026-12",
    words: [
      "nordic-nation", "demoralizing", "pretend", "wealth", "life-expectancy",
      "well-being", "welfare", "cheerful", "grim", "content",
      "satisfied", "measured", "considered", "nation", "laugh", "freedom",
      "comfortable", "wheat", "harvest", "mindset", "warm-up",
      "overrated", "self-esteem", "fulfilling", "work-life-balance", "possessions"
    ]
  }
];
