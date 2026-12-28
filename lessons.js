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
  },

  // ===== Lesson: Think Like an Engineer =====
  "breakthrough": {
    w: "breakthrough", pos: "noun", say: "brayk-throo", src: "vocab",
    def: "An important discovery or success, often after a long time of trying.",
    syn: ["discovery", "advance", "success"], ant: ["failure", "setback"],
    ex: "The engineers finally made a breakthrough after months of unsuccessful experiments.",
    gap: "After years of research, the scientists made a ___ in cancer treatment.",
    he: "פריצת דרך", note: "Teacher's pronunciation: brayk-throo"
  },
  "accelerate": {
    w: "accelerate", pos: "verb", say: "ak-sel-lir-rayt", src: "vocab",
    def: "To start moving or developing faster.",
    syn: ["speed up", "go faster", "quicken"], ant: ["slow down"],
    ex: "When everyone else gets tired, that's the moment to accelerate.",
    gap: "New technology can ___ the speed of change in society.",
    he: "להאיץ", note: "Teacher: accelerate = go faster. Pronunciation: ak-sel-lir-rayt"
  },
  "obsession": {
    w: "obsession", pos: "noun", say: "ub-SESH-un", src: "vocab",
    def: "Something you cannot stop thinking about.",
    syn: ["fixation", "passion", "preoccupation"], ant: ["indifference"],
    ex: "Improving the vacuum cleaner became an obsession for James Dyson.",
    gap: "Football is more than a hobby for him; it's an ___.",
    he: "אובססיה"
  },
  "prototype": {
    w: "prototype", pos: "noun", say: "PRO-tuh-type", src: "vocab",
    def: "The first test version of a product, used to check if the design works.",
    syn: ["first model", "test version", "trial model"], ant: ["final product"],
    ex: "Dyson built 5,127 prototypes before his bagless vacuum worked.",
    gap: "They built another ___ to test whether the new design worked.",
    he: "אב טיפוס", note: "Teacher: before a product reaches the shops: research, target market, sketches, prototype."
  },
  "overcome": {
    w: "overcome", pos: "verb", say: "oh-ver-KUM", src: "vocab",
    def: "To successfully deal with a problem or difficulty.",
    syn: ["beat", "get over", "conquer", "deal with"], ant: ["give in", "give up"],
    ex: "Failure happens; what matters is how you overcome it.",
    gap: "She worked hard to ___ her fear of speaking in public.",
    he: "להתגבר על"
  },
  "analytical": {
    w: "analytical", pos: "adjective", say: "an-uh-LIT-ih-kul", src: "vocab",
    def: "Using careful thinking and logic to understand something.",
    syn: ["logical", "rational", "systematic"], ant: ["emotional", "intuitive"],
    ex: "Engineering is an analytical process that involves examining problems carefully.",
    gap: "She makes decisions using data and logic. She is very ___.",
    he: "אנליטי, ניתוחי"
  },
  "drastically": {
    w: "drastically", pos: "adverb", say: "DRAS-tik-lee", src: "vocab",
    def: "In a very big or noticeable way.",
    syn: ["dramatically", "hugely", "radically"], ant: ["slightly"],
    ex: "New technology can drastically reduce the amount of energy we use.",
    gap: "Prices have changed ___ since last year; everything is twice as expensive.",
    he: "באופן דרסטי, משמעותית"
  },
  "unencumbered": {
    w: "unencumbered", pos: "adjective", say: "un-en-KUM-bird", src: "vocab",
    def: "Not limited or held back by something.",
    syn: ["free", "unrestricted", "not held back"], ant: ["burdened", "held back"],
    ex: "Young people are unencumbered by experience and question what seems impossible.",
    gap: "Without kids or a mortgage, he felt ___ and free to travel the world.",
    he: "לא כבול, חופשי ממגבלות", note: "Teacher: unencumbered (un-em-kum-bird) = there is nothing in my way"
  },
  "push-forward": {
    w: "push forward", pos: "phrasal verb", say: "POOSH FOR-wurd", src: "vocab",
    def: "To help something develop or make progress; to keep going despite problems.",
    syn: ["move ahead", "press on", "advance"], ant: ["hold back", "give up"],
    ex: "New ideas and technologies can push a business forward quickly.",
    gap: "Even after many failures, they decided to ___ with the project.",
    he: "לדחוף קדימה, להתקדם"
  },
  "promotion": {
    w: "promotion", pos: "noun", say: "pruh-MOH-shun", src: "note",
    def: "A move to a higher, more important position at work.",
    syn: ["advancement", "step up", "upgrade"], ant: ["demotion"],
    ex: "She got a promotion and became the head of the team.",
    gap: "After three years of hard work, he finally got a ___ to manager.",
    he: "קידום"
  },
  "permission": {
    w: "permission", pos: "noun", say: "per-MISH-un", src: "note",
    def: "When someone says you are allowed to do something.",
    syn: ["approval", "consent", "OK"], ant: ["ban", "refusal"],
    ex: "You need permission from your manager to work from home.",
    gap: "Children need their parents' ___ to go on the school trip.",
    he: "רשות, אישור"
  },
  "experience": {
    w: "experience", pos: "noun / verb", say: "ex-PEE-ree-yins", src: "note",
    def: "Knowledge or skill you get from doing something for a long time.",
    syn: ["know-how", "practice", "skill"], ant: ["inexperience"],
    ex: "Someone experienced tells you your idea is impossible.",
    gap: "She has ten years of ___ as a software engineer.",
    he: "ניסיון; לחוות", note: "Teacher's pronunciation: ex-pee-ree-yins(d) for experienced"
  },
  "competitor": {
    w: "competitor", pos: "noun", say: "kom-PEH-teh-tir", src: "note",
    def: "A person or company trying to be more successful than others selling the same thing.",
    syn: ["rival", "opponent"], ant: ["partner", "ally"],
    ex: "Your product is only slightly better than your competitor's.",
    gap: "Coca-Cola's biggest ___ is Pepsi.",
    he: "מתחרה", note: "Teacher's pronunciation: kom-peh-teh-tir"
  },
  "slightly": {
    w: "slightly", pos: "adverb", say: "SLITE-lee", src: "note",
    def: "A little; not very much.",
    syn: ["a little", "a bit", "somewhat"], ant: ["drastically", "very"],
    ex: "Your product is only slightly better than your competitor's.",
    gap: "The new phone is only ___ bigger than the old one.",
    he: "מעט, קצת", note: "Teacher: slightly = a little"
  },
  "features": {
    w: "features", pos: "noun (plural)", say: "FEE-chirs", src: "note",
    def: "Important parts or qualities of a product.",
    syn: ["functions", "characteristics", "qualities"], ant: [],
    ex: "The new phone has many great features, like a better camera.",
    gap: "This car has some amazing ___, like self-parking.",
    he: "תכונות, מאפיינים", note: "Teacher's pronunciation: fee-chirs"
  },
  "decision": {
    w: "decision", pos: "noun", say: "dih-SIZH-un", src: "note",
    def: "A choice that you make after thinking about it.",
    syn: ["choice", "judgment", "resolution"], ant: ["indecision"],
    ex: "Moving abroad was a difficult decision.",
    gap: "It was my ___ to study engineering; nobody forced me.",
    he: "החלטה", note: "Teacher: decision = my choice"
  },
  "target-market": {
    w: "target market", pos: "noun phrase", say: "TAR-git MAR-kit", src: "note",
    def: "The group of people a company wants to sell its product to.",
    syn: ["target audience", "customers"], ant: [],
    ex: "Teenagers are the main target market for this app.",
    gap: "Before you design a product, you need to know your ___.",
    he: "קהל יעד", note: "Teacher: target market = people we sell to"
  },
  "experiment": {
    w: "experiment", pos: "noun / verb", say: "ex-PEH-reh-mint", src: "note",
    def: "A scientific test to find out if an idea is true or works.",
    syn: ["test", "trial"], ant: [],
    ex: "The engineers finally made a breakthrough after months of unsuccessful experiments.",
    gap: "In chemistry class we did an ___ with water and salt.",
    he: "ניסוי; להתנסות", note: "Teacher's pronunciation: ex-peh-reh-mint"
  },
  "examine": {
    w: "examine", pos: "verb", say: "ig-ZAM-in", src: "note",
    def: "To look at something carefully to learn about it.",
    syn: ["inspect", "study", "check"], ant: ["ignore"],
    ex: "Engineering involves examining problems carefully.",
    gap: "The doctor will ___ your leg to see if it is broken.",
    he: "לבחון, לבדוק", note: "Teacher's pronunciation: ex-zam-min-ning (examining)"
  },
  "technology": {
    w: "technology", pos: "noun", say: "tek-NOL-uh-jee", src: "note",
    def: "Machines, devices and scientific knowledge used to make life easier.",
    syn: ["tech", "innovation"], ant: [],
    ex: "New technology can drastically reduce the amount of energy we use.",
    gap: "Smartphones are an example of modern ___.",
    he: "טכנולוגיה", note: "Teacher: the 'ch' sounds like 'k' (tek)"
  },
  "charisma": {
    w: "charisma", pos: "noun", say: "kuh-RIZ-muh", src: "note",
    def: "A strong personal charm that makes people like and follow you.",
    syn: ["charm", "presence", "magnetism"], ant: [],
    ex: "A good leader often has a lot of charisma.",
    gap: "The new manager has so much ___ that everyone listens to him.",
    he: "כריזמה", note: "Teacher: what makes a good business leader? charisma, personality traits"
  },
  "personality-traits": {
    w: "personality traits", pos: "noun phrase", say: "per-suh-NAL-ih-tee TRAYTS", src: "note",
    def: "Qualities that make up a person's character, like being kind or patient.",
    syn: ["characteristics", "qualities"], ant: [],
    ex: "Patience and honesty are important personality traits for a teacher.",
    gap: "Kindness and curiosity are her best ___.",
    he: "תכונות אופי"
  },
  "creativity": {
    w: "creativity", pos: "noun", say: "kree-yay-TIV-vit-tee", src: "note",
    def: "The ability to make new things or think of new ideas.",
    syn: ["imagination", "originality", "inventiveness"], ant: [],
    ex: "Is analytical thinking or creativity more important in business?",
    gap: "Artists need a lot of ___ to make something new.",
    he: "יצירתיות", note: "Teacher's pronunciation: kree-yay-tiv-vit-tee"
  },
  "approach": {
    w: "approach", pos: "noun", say: "uh-PROHCH", src: "note",
    def: "A way of doing or dealing with something.",
    syn: ["method", "way", "strategy"], ant: [],
    ex: "Do you think Dyson's approach would work outside engineering?",
    gap: "We need a new ___ to this problem because the old way isn't working.",
    he: "גישה, דרך", note: "Teacher: approach = way of doing things"
  },
  "through": {
    w: "through", pos: "preposition", say: "THROO", src: "note",
    def: "From one side or end of something to the other.",
    syn: ["across", "via"], ant: [],
    ex: "Go through each prompt and talk about it.",
    gap: "The train goes ___ a long tunnel under the mountain.",
    he: "דרך, לאורך", note: "Teacher's pronunciation: throo (the 'gh' is silent)"
  },
  "brackets": {
    w: "brackets", pos: "noun (plural)", say: "BRAK-kits", src: "note",
    def: "The marks ( ) used around extra words in writing.",
    syn: ["parentheses"], ant: [],
    ex: "Use the target word in brackets.",
    gap: "Write the extra information in ___ at the end of the sentence.",
    he: "סוגריים", note: "Teacher's pronunciation: brak-kits ( ..... )"
  },
  "warranty": {
    w: "warranty", pos: "noun", say: "WOR-un-tee", src: "note",
    def: "A promise from a company to repair or replace a product if it breaks.",
    syn: ["guarantee"], ant: [],
    ex: "My laptop has a two-year warranty.",
    gap: "The TV broke after a month, but it was still under ___, so they fixed it for free.",
    he: "אחריות (למוצר)", note: "Teacher: warranty = guarantee for a product"
  },
  "passion-fruit": {
    w: "passion fruit", pos: "noun", say: "PASH-un FROOT", src: "note",
    def: "A tropical fruit with a purple skin and sweet, juicy seeds inside.",
    syn: [], ant: [],
    ex: "I love passion fruit juice in the summer.",
    gap: "This ice cream has a sweet ___ flavour.",
    he: "פסיפלורה"
  },
  "society": {
    w: "society", pos: "noun", say: "so-SY-yit-tee", src: "note",
    def: "All the people living together in a country or community.",
    syn: ["community", "the public", "people"], ant: [],
    ex: "Technology and change are moving quickly in society.",
    gap: "Teachers play an important role in ___.",
    he: "חברה (קהילה)", note: "Teacher's pronunciation: so-sy-yit-tee"
  },
  "research": {
    w: "research", pos: "noun / verb", say: "rih-SURCH", src: "note",
    def: "Careful study to find new facts or information.",
    syn: ["study", "investigation"], ant: [],
    ex: "Before a product reaches the shops, the company does a lot of research.",
    gap: "Scientists did years of ___ before the new medicine was ready.",
    he: "מחקר; לחקור"
  },
  "sketch": {
    w: "sketch", pos: "noun / verb", say: "SKECH", src: "note",
    def: "A quick, simple drawing.",
    syn: ["drawing", "outline", "draft"], ant: [],
    ex: "The designer made a few sketches before building the prototype.",
    gap: "She drew a quick ___ of the bridge on a piece of paper.",
    he: "סקיצה, שרטוט", note: "Teacher: sketch = drawing"
  },
  "obstacle": {
    w: "obstacle", pos: "noun", say: "OB-stuh-kul", src: "note",
    def: "Something that blocks your way or makes progress difficult.",
    syn: ["barrier", "problem", "difficulty"], ant: ["help", "advantage"],
    ex: "Talk about a serious obstacle you once had to face and beat.",
    gap: "Lack of money was the biggest ___ to starting her business.",
    he: "מכשול", note: "Teacher: obstacle = something in your way"
  },
  "youth": {
    w: "youth", pos: "noun", say: "YOOTH", src: "note",
    def: "Young people; also the time of life when you are young.",
    syn: ["young people", "teenagers"], ant: ["old age"],
    ex: "The new youth centre is a place for young people to meet after school.",
    gap: "The city opened a new ___ centre with sports and music for teenagers.",
    he: "נוער, צעירים", note: "Teacher: youth = young people. Youth centre = a place for young people."
  },
  "wash-the-dishes": {
    w: "wash the dishes", pos: "phrase", say: "WOSH thuh DISH-iz", src: "note",
    def: "To clean the plates, cups and cutlery after eating.",
    syn: ["do the dishes", "do the washing-up"], ant: [],
    ex: "After dinner, it's my turn to wash the dishes.",
    gap: "I cooked, so you can ___ tonight.",
    he: "לשטוף כלים", note: "Teacher: wash the dishes = clean the plates"
  },

  // ===== Lesson: Dreams and Ambitions of an Engineering Student =====
  "ambitious": {
    w: "ambitious", pos: "adjective", say: "am-BISH-us", src: "vocab",
    def: "Having a strong wish to be successful or to achieve something.",
    syn: ["driven", "goal-oriented", "aspiring"], ant: ["unambitious", "lazy"],
    ex: "Maya is very ambitious: she wants to start her own company one day.",
    gap: "He is very ___ and wants to become the CEO by the age of 40.",
    he: "שאפתן"
  },
  "determined": {
    w: "determined", pos: "adjective", say: "dih-TUR-mind", src: "vocab",
    def: "Not giving up, even when things are difficult.",
    syn: ["persistent", "resolute", "strong-willed"], ant: ["hesitant", "weak-willed"],
    ex: "Being determined is more important than being a genius.",
    gap: "She failed the exam, but she was ___ to pass it the second time.",
    he: "נחוש"
  },
  "curious": {
    w: "curious", pos: "adjective", say: "KYOOR-ee-us", src: "vocab",
    def: "Wanting to learn or know more about things.",
    syn: ["inquisitive", "interested"], ant: ["uninterested", "indifferent"],
    ex: "Children are curious about how everything works.",
    gap: "I was ___ to know what was inside the box, so I opened it.",
    he: "סקרן"
  },
  "innovative": {
    w: "innovative", pos: "adjective", say: "IN-uh-vay-tiv", src: "vocab",
    def: "Using new and clever ideas or methods.",
    syn: ["creative", "original", "inventive", "groundbreaking"], ant: ["traditional", "old-fashioned"],
    ex: "The smartphone was an innovative product that changed our lives.",
    gap: "The company is famous for its ___ designs that nobody has seen before.",
    he: "חדשני"
  },
  "practical": {
    w: "practical", pos: "adjective", say: "PRAK-tih-kul", src: "vocab",
    def: "Good at doing real things, not only thinking about them.",
    syn: ["hands-on", "realistic", "sensible"], ant: ["theoretical", "impractical"],
    ex: "She is very practical: she can fix almost anything in the house.",
    gap: "Engineering students need both theory and ___ skills.",
    he: "מעשי, פרקטי"
  },
  "motivated": {
    w: "motivated", pos: "adjective", say: "MOH-tih-vay-tid", src: "vocab",
    def: "Having a strong reason or energy to do something.",
    syn: ["driven", "eager", "enthusiastic"], ant: ["unmotivated", "bored"],
    ex: "What keeps you motivated when a task is boring or hard?",
    gap: "The team was very ___ to win the final match.",
    he: "בעל מוטיבציה"
  },
  "demanding": {
    w: "demanding", pos: "adjective", say: "dih-MAN-ding", src: "vocab",
    def: "Needing a lot of time, effort or skill.",
    syn: ["challenging", "difficult", "tough", "hard"], ant: ["easy", "undemanding"],
    ex: "Her course is demanding: lectures every morning and a lot of maths homework.",
    gap: "Being a doctor is a ___ job with very long hours.",
    he: "תובעני, קשה"
  },
  "rewarding": {
    w: "rewarding", pos: "adjective", say: "rih-WOR-ding", src: "vocab",
    def: "Giving you a good feeling or a useful result.",
    syn: ["fulfilling", "satisfying", "worthwhile"], ant: ["unrewarding", "pointless"],
    ex: "Teaching children is hard work, but it is very rewarding.",
    gap: "Helping people in need is one of the most ___ things you can do.",
    he: "מתגמל, משתלם"
  },
  "civil-engineer": {
    w: "civil engineer", pos: "noun", say: "SIV-ul en-juh-NEER", src: "text",
    def: "An engineer who designs bridges, roads and buildings.",
    syn: [], ant: [],
    ex: "A civil engineer designed the new bridge over the river.",
    gap: "My uncle is a ___ who plans roads and bridges.",
    he: "מהנדס אזרחי"
  },
  "mechanical-engineer": {
    w: "mechanical engineer", pos: "noun", say: "muh-KAN-ih-kul en-juh-NEER", src: "text",
    def: "An engineer who works with machines and engines.",
    syn: [], ant: [],
    ex: "Maya wants to become a mechanical engineer.",
    gap: "A ___ designs machines and engines.",
    he: "מהנדס מכונות"
  },
  "renewable-energy": {
    w: "renewable energy", pos: "noun phrase", say: "rih-NOO-uh-bul EN-er-jee", src: "text",
    def: "Energy from the sun, wind and water, which will not run out.",
    syn: ["green energy", "clean energy"], ant: ["fossil fuels"],
    ex: "Maya's biggest ambition is to work in renewable energy.",
    gap: "Solar panels and wind turbines produce ___.",
    he: "אנרגיה מתחדשת"
  },
  "wind-turbine": {
    w: "wind turbine", pos: "noun", say: "WIND TUR-bine", src: "text",
    def: "A tall machine with large blades that uses the wind to make electricity.",
    syn: ["windmill"], ant: [],
    ex: "She dreams of designing small wind turbines for villages.",
    gap: "A ___ turns wind into electricity.",
    he: "טורבינת רוח"
  },
  "internship": {
    w: "internship", pos: "noun", say: "IN-turn-ship", src: "text",
    def: "A short period of work at a company to get experience, often for students.",
    syn: ["work placement", "traineeship"], ant: [],
    ex: "Next summer she hopes to get an internship at a solar panel company.",
    gap: "Many ___s are unpaid, but they give you great experience.",
    he: "התמחות (סטאז')"
  },
  "masters-degree": {
    w: "master's degree", pos: "noun", say: "MAS-terz dih-GREE", src: "text",
    def: "A university degree you can study for after your first (bachelor's) degree.",
    syn: ["MA", "MSc", "postgraduate degree"], ant: [],
    ex: "After graduating, she plans to do a master's degree abroad.",
    gap: "After her first degree, she went on to do a ___ in physics.",
    he: "תואר שני"
  },
  "reliable": {
    w: "reliable", pos: "adjective", say: "rih-LY-uh-bul", src: "text",
    def: "Something or someone you can trust to work well every time.",
    syn: ["dependable", "trustworthy", "steady"], ant: ["unreliable"],
    ex: "Some villages do not have reliable electricity.",
    gap: "My old car is not very ___; it breaks down every month.",
    he: "אמין"
  },
  "fascinated": {
    w: "fascinated", pos: "adjective", say: "FAS-ih-nay-tid", src: "text",
    def: "Very interested in something.",
    syn: ["captivated", "very interested", "amazed"], ant: ["bored"],
    ex: "She has been fascinated by how things work ever since she was ten.",
    gap: "The children were ___ by the dinosaur bones in the museum.",
    he: "מוקסם, מרותק"
  },
  "give-up": {
    w: "give up", pos: "phrasal verb", say: "giv UP", src: "text",
    def: "To stop trying to do something.",
    syn: ["quit", "stop trying", "surrender"], ant: ["keep going", "persevere"],
    ex: "Last year she nearly gave up after failing an exam.",
    gap: "Don't ___! You're almost at the finish line.",
    he: "לוותר"
  },
  "inspire": {
    w: "inspire", pos: "verb", say: "in-SPY-er", src: "text",
    def: "To give someone the wish or the ideas to do something.",
    syn: ["motivate", "encourage", "influence"], ant: ["discourage"],
    ex: "Who inspires you the most?",
    gap: "Her story can ___ young girls to study science.",
    he: "לעורר השראה"
  },
  "ambition": {
    w: "ambition", pos: "noun", say: "am-BISH-un", src: "text",
    def: "Something you really want to achieve in the future.",
    syn: ["dream", "goal", "aim"], ant: [],
    ex: "Maya's biggest ambition is to work in renewable energy.",
    gap: "His ___ is to play football for the national team.",
    he: "שאיפה, אמביציה", note: "Ambition language: dream of, hope to, plan to, would like to."
  },

  // ===== Lesson: Relationship Signals =====
  "red-flag": {
    w: "red flag", pos: "noun", say: "red FLAG", src: "vocab",
    def: "A bad sign; a warning of a possible problem in a person or relationship.",
    syn: ["warning sign", "bad sign"], ant: ["green flag"],
    ex: "If someone never apologizes when they are wrong, that's a red flag.",
    gap: "When he lied on our first date, I saw it as a big ___.",
    he: "דגל אדום, סימן אזהרה"
  },
  "green-flag": {
    w: "green flag", pos: "noun", say: "green FLAG", src: "vocab",
    def: "A good sign; something positive in a person or relationship.",
    syn: ["good sign", "positive sign"], ant: ["red flag"],
    ex: "Remembering small details about your life is a green flag.",
    gap: "He listens to me and respects my friends. That's a ___.",
    he: "דגל ירוק, סימן טוב", note: "Teacher: green flag = not jealous / loyal"
  },
  "stubborn": {
    w: "stubborn", pos: "adjective", say: "STUB-urn", src: "vocab",
    def: "Refusing to change your mind.",
    syn: ["obstinate", "inflexible", "pig-headed"], ant: ["flexible", "open-minded"],
    ex: "My brother is so stubborn: everything must be his way.",
    gap: "She's too ___ to admit she was wrong.",
    he: "עקשן", note: "Teacher: stubborn = everything must be my way"
  },
  "defensive": {
    w: "defensive", pos: "adjective", say: "dee-FEN-siv", src: "vocab",
    def: "Reacting quickly and angrily when someone criticizes you.",
    syn: ["touchy", "oversensitive"], ant: ["open", "receptive"],
    ex: "He gets defensive every time I say something about his cooking.",
    gap: "Don't get ___; I'm just trying to help you.",
    he: "מתגונן", note: "Teacher's pronunciation: dee-fen-siv"
  },
  "clingy": {
    w: "clingy", pos: "adjective", say: "KLING-gee", src: "vocab",
    def: "Needing to be very close to another person all the time.",
    syn: ["needy", "dependent", "possessive"], ant: ["independent"],
    ex: "My friend gets upset if I don't reply in five minutes. She's a bit clingy.",
    gap: "He wants to be with his girlfriend 24/7. He's really ___.",
    he: "נצמד, תלותי", note: "Teacher: clingy = wants to be with you 24/7. Pronunciation: kling-gee"
  },
  "procrastination": {
    w: "procrastination", pos: "noun", say: "pro-kras-tin-NAY-shin", src: "vocab",
    def: "Delaying something that you need to do now.",
    syn: ["delay", "putting things off", "stalling"], ant: ["promptness"],
    ex: "Procrastination is the biggest problem for many students.",
    gap: "Because of ___, I started my essay the night before the deadline.",
    he: "דחיינות", note: "Teacher's pronunciation: pro-kras-tin-nay-shin. Verb: procrastinate"
  },
  "direct": {
    w: "direct", pos: "adjective", say: "dih-REKT", src: "vocab",
    def: "Saying exactly what you think, in a clear and honest way.",
    syn: ["straightforward", "frank", "honest", "blunt"], ant: ["indirect", "vague"],
    ex: "She's very direct: if she doesn't like your idea, she tells you.",
    gap: "I prefer people who are ___ and tell me the truth.",
    he: "ישיר"
  },
  "temper": {
    w: "temper", pos: "noun", say: "TEM-per", src: "vocab",
    def: "How easily someone gets angry.",
    syn: ["short fuse", "anger"], ant: ["patience", "calmness"],
    ex: "He has a bad temper and shouts when he's tired.",
    gap: "Be careful what you say to him; he has a terrible ___.",
    he: "מזג (חם), נטייה לכעוס", note: "Teacher: temper = get angry fast"
  },
  "delusional": {
    w: "delusional", pos: "adjective", say: "de-LOO-shin-nil", src: "vocab",
    def: "Believing things that are not true.",
    syn: ["unrealistic", "living in a fantasy"], ant: ["realistic", "rational"],
    ex: "He insists he is a world-famous singer, but nobody has heard his music. He's delusional.",
    gap: "If you think you can pass the exam without studying, you're ___.",
    he: "הוזה, מנותק מהמציאות", note: "Teacher's pronunciation: de-loo-shin-nil"
  },
  "understanding": {
    w: "understanding", pos: "adjective", say: "un-der-STAN-ding", src: "vocab",
    def: "Kind and able to see how others feel.",
    syn: ["sympathetic", "compassionate", "caring"], ant: ["unsympathetic", "cold"],
    ex: "She listened patiently and said, \"That sounds really tough.\" She's very understanding.",
    gap: "My boss was very ___ when I had to leave early because my child was sick.",
    he: "מבין, אמפתי"
  },
  "generous": {
    w: "generous", pos: "adjective", say: "JEN-er-us", src: "vocab",
    def: "Happy to give or share with others.",
    syn: ["giving", "kind", "unselfish"], ant: ["selfish", "mean", "stingy"],
    ex: "My grandmother is very generous: she always gives us food to take home.",
    gap: "It was very ___ of you to pay for everyone's dinner.",
    he: "נדיב", note: "Teacher: generous = giving"
  },
  "open-minded": {
    w: "open-minded", pos: "adjective", say: "OH-pun MINE-did", src: "vocab",
    def: "Ready to accept new ideas and opinions.",
    syn: ["tolerant", "accepting", "flexible"], ant: ["narrow-minded", "stubborn"],
    ex: "Travelling has made me more open-minded about other cultures.",
    gap: "Try to be ___ and listen to their idea before you say no.",
    he: "פתוח לרעיונות חדשים"
  },
  "criticize": {
    w: "criticize", pos: "verb", say: "KRIT-teh-syz", src: "note",
    def: "To say something negative about someone or something.",
    syn: ["find fault with", "judge", "complain about"], ant: ["praise"],
    ex: "He gets defensive when someone criticizes him.",
    gap: "Please don't ___ my cooking; I tried my best!",
    he: "לבקר, למתוח ביקורת", note: "Teacher: criticize = say something negative. Pronunciation: krit-teh-syz (criticizes = krit-teh-sy-ziz)"
  },
  "signal": {
    w: "signal", pos: "noun", say: "SIG-nil", src: "note",
    def: "A sign or action that gives information or a message.",
    syn: ["sign", "indication", "message"], ant: [],
    ex: "Some behaviors are signals that a relationship is healthy.",
    gap: "A red light is a ___ to stop.",
    he: "סימן, אות", note: "Teacher's pronunciation: sig-nil"
  },
  "qualities": {
    w: "qualities", pos: "noun (plural)", say: "KWAL-lit-tees", src: "note",
    def: "Parts of someone's character, especially good ones.",
    syn: ["traits", "characteristics", "features"], ant: [],
    ex: "What qualities make someone a good friend?",
    gap: "Honesty and kindness are the ___ I look for in a friend.",
    he: "תכונות", note: "Teacher's pronunciation: kwal-lit-tees"
  },
  "loyal": {
    w: "loyal", pos: "adjective", say: "LOY-ul", src: "note",
    def: "Always supporting a friend or partner, and never betraying them.",
    syn: ["faithful", "devoted", "true"], ant: ["disloyal", "unfaithful"],
    ex: "A good friend is loyal and kind.",
    gap: "My dog is very ___; he follows me everywhere.",
    he: "נאמן"
  },
  "good-listener": {
    w: "good listener", pos: "noun phrase", say: "good LIS-uh-ner", src: "note",
    def: "A person who listens carefully and with interest when you talk.",
    syn: ["attentive friend"], ant: [],
    ex: "Being a good listener is a big green flag.",
    gap: "You can tell her your problems; she's a ___.",
    he: "מקשיב טוב"
  },
  "notice": {
    w: "notice", pos: "verb", say: "NOH-tis", src: "note",
    def: "To see or become aware of something.",
    syn: ["see", "spot", "realize"], ant: ["miss", "ignore"],
    ex: "Is it easier to notice green flags or red flags in others?",
    gap: "Did you ___ that she changed her hair?",
    he: "לשים לב, להבחין", note: "Teacher: notice (no-tis) = to see"
  },
  "make-a-good-impression": {
    w: "make a good impression", pos: "phrase", say: "mayk uh good im-PRESH-un", src: "note",
    def: "To make people think good things about you when they first meet you.",
    syn: ["impress", "make a good first impression"], ant: [],
    ex: "At the beginning of a relationship, people try to make a good impression.",
    gap: "Wear something nice to the interview to ___.",
    he: "לעשות רושם טוב"
  },
  "jealous": {
    w: "jealous", pos: "adjective", say: "JEL-us", src: "note",
    def: "Unhappy or angry because someone has something you want, or because you are afraid of losing someone.",
    syn: ["envious", "possessive"], ant: ["trusting"],
    ex: "In a good friendship, is it normal to feel a little bit jealous sometimes?",
    gap: "He gets ___ when his girlfriend talks to other men.",
    he: "קנאי, מקנא"
  },
  "make-fun-of": {
    w: "make fun of", pos: "phrase", say: "mayk FUN uv", src: "note",
    def: "To laugh at someone in an unkind way.",
    syn: ["laugh at", "tease", "mock"], ant: ["respect"],
    ex: "A good friend doesn't make fun of you in front of others.",
    gap: "It's not nice to ___ people because of their accent.",
    he: "לצחוק על, ללעוג", note: "Teacher: laughing at someone = making fun of someone"
  },
  "boundaries": {
    w: "boundaries", pos: "noun (plural)", say: "BOWN-dreez", src: "text",
    def: "Personal limits that show what you are and aren't OK with.",
    syn: ["limits", "personal space"], ant: [],
    ex: "Not respecting your boundaries is a red flag.",
    gap: "It's important to set clear ___ with people at work.",
    he: "גבולות"
  },

  // ===== Lesson: Finding Your Ikigai =====
  "purpose": {
    w: "purpose", pos: "noun", say: "PUR-pus", src: "vocab",
    def: "The reason or goal behind what you do in life.",
    syn: ["reason", "goal", "aim", "meaning"], ant: [],
    ex: "Ikigai combines the happiness of life with having a purpose.",
    gap: "Having a clear ___ in life makes it easier to make important decisions.",
    he: "מטרה, תכלית", note: "Teacher: purpose = why // reason"
  },
  "mission": {
    w: "mission", pos: "noun", say: "MISH-un", src: "vocab",
    def: "A special goal or task you want to achieve.",
    syn: ["goal", "task", "aim", "calling"], ant: [],
    ex: "What does the world need? That can be your mission.",
    gap: "The company's ___ is to provide affordable healthcare to everyone.",
    he: "משימה, שליחות"
  },
  "passion": {
    w: "passion", pos: "noun", say: "PASH-un", src: "vocab",
    def: "A strong feeling of love or excitement for something.",
    syn: ["love", "enthusiasm", "excitement"], ant: ["indifference"],
    ex: "Music has always been my passion.",
    gap: "His ___ for traveling has taken him to over 20 countries.",
    he: "תשוקה, אהבה גדולה"
  },
  "joy": {
    w: "joy", pos: "noun", say: "JOY", src: "vocab",
    def: "A feeling of great happiness.",
    syn: ["happiness", "delight", "pleasure"], ant: ["sadness", "sorrow"],
    ex: "Ikigai describes finding joy and meaning in life.",
    gap: "Spending time with family brings ___ into my life after a busy week.",
    he: "שמחה"
  },
  "vocation": {
    w: "vocation", pos: "noun", say: "voh-KAY-shun", src: "vocab",
    def: "A job that you feel deeply connected to or called to do.",
    syn: ["calling", "career", "life's work"], ant: [],
    ex: "For her, teaching is not just a job; it's a vocation.",
    gap: "He realized his ___ was to help people and decided to become a doctor.",
    he: "ייעוד, קריאה (מקצועית)"
  },
  "strength": {
    w: "strength", pos: "noun", say: "STRENGTH", src: "vocab",
    def: "Something you are good at; also the quality of being strong.",
    syn: ["skill", "talent", "strong point"], ant: ["weakness"],
    ex: "Identify your natural strengths or skills.",
    gap: "She showed great ___ when she overcame the challenges in her life.",
    he: "חוזקה, כוח"
  },
  "profession": {
    w: "profession", pos: "noun", say: "pruh-FESH-un", src: "vocab",
    def: "A job that requires special skills or training.",
    syn: ["career", "job", "occupation"], ant: [],
    ex: "Medicine and law are respected professions.",
    gap: "After years of working in his ___, he decided to start his own business.",
    he: "מקצוע", note: "Teacher: profession = career / job"
  },
  "balance": {
    w: "balance", pos: "noun", say: "BAL-uns", src: "vocab",
    def: "Keeping different parts of your life equal, like work, rest and fun.",
    syn: ["equilibrium", "harmony"], ant: ["imbalance"],
    ex: "Some students study too much; balance is important.",
    gap: "Achieving a good ___ between work and family is key to a happy life.",
    he: "איזון"
  },
  "achieve": {
    w: "achieve", pos: "verb", say: "ah-CHEEV", src: "note",
    def: "To succeed in doing something after working hard.",
    syn: ["accomplish", "reach", "succeed in"], ant: ["fail"],
    ex: "A mission is a special goal you want to achieve.",
    gap: "If you work hard, you can ___ your dreams.",
    he: "להשיג", note: "Teacher: achieve (ah-cheev) = have success"
  },
  "excitement": {
    w: "excitement", pos: "noun", say: "ix-SYT-mint", src: "note",
    def: "A feeling of being very happy and enthusiastic.",
    syn: ["enthusiasm", "thrill", "eagerness"], ant: ["boredom"],
    ex: "Passion is a strong feeling of love or excitement for something.",
    gap: "The children could hardly sleep because of their ___ before the trip.",
    he: "התרגשות", note: "Teacher's pronunciation: ix-syt-mint"
  },
  "exact": {
    w: "exact", pos: "adjective", say: "ix-ZAKT", src: "note",
    def: "Completely correct in every detail.",
    syn: ["precise", "accurate", "correct"], ant: ["approximate", "rough"],
    ex: "There's no exact English word for ikigai.",
    gap: "What is the ___ time? My phone says 10:03.",
    he: "מדויק", note: "Teacher's pronunciation: ix-zakt"
  },
  "path": {
    w: "path", pos: "noun", say: "PATH", src: "note",
    def: "A way or road; also the direction your life is going in.",
    syn: ["road", "way", "direction", "route"], ant: [],
    ex: "How do you know when you're on the right path in life?",
    gap: "After university, she wasn't sure which career ___ to choose.",
    he: "דרך, שביל", note: "Teacher: path = road. Signs you're on the right path: moving myself forward."
  },
  "provide": {
    w: "provide", pos: "verb", say: "pruh-VIDE", src: "note",
    def: "To give someone something they need.",
    syn: ["give", "supply", "offer"], ant: ["take away"],
    ex: "The company's mission is to provide affordable healthcare to everyone.",
    gap: "The hotel will ___ towels and breakfast.",
    he: "לספק, לתת", note: "Teacher: provide = to give"
  },
  "afford": {
    w: "afford", pos: "verb", say: "uh-FORD", src: "note",
    def: "To have enough money for something.",
    syn: ["pay for", "manage to buy"], ant: [],
    ex: "I can't afford a new car this year.",
    gap: "Students often can't ___ to live in the city centre.",
    he: "לעמוד במחיר, להרשות לעצמי", note: "Teacher: afford = have enough money for something. affordable = not too expensive."
  },
  "career": {
    w: "career", pos: "noun", say: "kuh-REER", src: "note",
    def: "The job or series of jobs you do during your working life.",
    syn: ["profession", "job", "occupation"], ant: [],
    ex: "She wants a career in renewable energy.",
    gap: "He started his ___ as a waiter and now owns three restaurants.",
    he: "קריירה"
  },
  "colleagues": {
    w: "colleagues", pos: "noun (plural)", say: "KOL-eegz", src: "note",
    def: "People who work with you.",
    syn: ["co-workers", "workmates"], ant: [],
    ex: "My colleagues are the best part of my job.",
    gap: "I go out for lunch with my ___ every Friday.",
    he: "עמיתים לעבודה"
  },
  "insurance-company": {
    w: "insurance company", pos: "noun", say: "in-SHOOR-uns KUM-puh-nee", src: "note",
    def: "A company you pay regularly so it will pay you if something bad happens, like an accident.",
    syn: ["insurer"], ant: [],
    ex: "I work at an insurance company in the city centre.",
    gap: "After the car accident, the ___ paid for the repairs.",
    he: "חברת ביטוח"
  },
  "ceramics": {
    w: "ceramics", pos: "noun", say: "ser-RAH-miks", src: "note",
    def: "The art of making pots and other objects from clay.",
    syn: ["pottery"], ant: [],
    ex: "I do ceramics once a week; it helps me relax.",
    gap: "She made this beautiful bowl in her ___ class.",
    he: "קרמיקה", note: "Teacher's pronunciation: ser-rah-miks (the 'c' sounds like 's')"
  },
  "architecture": {
    w: "architecture", pos: "noun", say: "AR-kee-tek-chir", src: "note",
    def: "The design of buildings, or the study of designing them.",
    syn: ["building design"], ant: [],
    ex: "She is studying architecture at university.",
    gap: "Barcelona is famous for its beautiful ___.",
    he: "אדריכלות", note: "Teacher's pronunciation: ar-kee-tek-chir (the 'ch' sounds like 'k')"
  },
  "protractor": {
    w: "protractor", pos: "noun", say: "pro-TRAK-ter", src: "note",
    def: "An instrument for measuring and drawing angles.",
    syn: [], ant: [],
    ex: "In maths class we used a protractor to draw a 45-degree angle.",
    gap: "Use a ruler and a ___ to draw the triangle.",
    he: "מד-זווית", note: "Teacher: protractor = instrument for drawing angles"
  },
  "graph": {
    w: "graph", pos: "noun", say: "GRAHF", src: "note",
    def: "A drawing that shows information with lines, bars or circles.",
    syn: ["chart", "diagram"], ant: [],
    ex: "Explain the meaning of this graph.",
    gap: "The ___ shows that sales went up last year.",
    he: "גרף", note: "Teacher's pronunciation: grahf (the 'ph' sounds like 'f')"
  },
  "concept": {
    w: "concept", pos: "noun", say: "KON-sept", src: "note",
    def: "An idea or principle.",
    syn: ["idea", "notion", "principle"], ant: [],
    ex: "Share your thoughts on this concept.",
    gap: "Ikigai is a Japanese ___ about finding a reason to live.",
    he: "מושג, רעיון", note: "Teacher's pronunciation: kon-sept"
  },
  "practised": {
    w: "practised", pos: "verb (past)", say: "PRAK-tist", src: "note",
    def: "Did something many times to get better at it.",
    syn: ["trained", "rehearsed", "drilled"], ant: [],
    ex: "Write down 3 things you're good at or have practised over time.",
    gap: "She ___ the piano every day for ten years.",
    he: "תרגל", note: "Teacher's pronunciation: prak-tisd. (US spelling: practiced)"
  },
  "fifteen": {
    w: "fifteen", pos: "number", say: "fif-TEEN", src: "note",
    def: "The number 15.",
    syn: [], ant: [],
    ex: "The class starts in fifteen minutes.",
    gap: "Ten plus five is ___.",
    he: "חמש עשרה (15)", note: "Teacher: 13 = thirteen, 14 = fourteen, 15 = fifteen. Stress the end: fif-TEEN."
  },
  "fifty": {
    w: "fifty", pos: "number", say: "FIF-tee", src: "note",
    def: "The number 50.",
    syn: [], ant: [],
    ex: "My father is fifty years old.",
    gap: "Twenty-five plus twenty-five is ___.",
    he: "חמישים (50)", note: "Teacher: 50 = fifty, 20 = twenty. Stress the start: FIF-ty (not fif-TEEN!)."
  },

  // ===== Lesson: University Life =====
  "lecture": {
    w: "lecture", pos: "noun", say: "LEK-chir", src: "vocab",
    def: "A talk given by a teacher to a large group of students.",
    syn: ["talk", "class", "presentation"], ant: [],
    ex: "I have a lecture on economics at nine in the morning.",
    gap: "Over 200 students came to the ___ about climate change.",
    he: "הרצאה", note: "Teacher's pronunciation: lek-chir"
  },
  "seminar": {
    w: "seminar", pos: "noun", say: "SEM-ih-nar", src: "vocab",
    def: "A small class where students discuss a topic.",
    syn: ["discussion group", "workshop", "tutorial"], ant: [],
    ex: "In the seminar we discussed the article in small groups.",
    gap: "There are only twelve students in our weekly ___.",
    he: "סמינר"
  },
  "tutor": {
    w: "tutor", pos: "noun", say: "TOO-ter", src: "vocab",
    def: "A teacher who gives personal help and advice to a student.",
    syn: ["teacher", "mentor", "instructor"], ant: ["student"],
    ex: "Her tutor encouraged her to try the exam again.",
    gap: "If you don't understand the lecture, ask your ___ during office hours.",
    he: "מורה אישי, מנחה"
  },
  "deadline": {
    w: "deadline", pos: "noun", say: "DED-line", src: "vocab",
    def: "The last day or time by which you must finish something.",
    syn: ["due date", "time limit"], ant: [],
    ex: "I have three deadlines on the same day!",
    gap: "The ___ for the essay is Friday at midnight.",
    he: "מועד אחרון, דדליין"
  },
  "assignment": {
    w: "assignment", pos: "noun", say: "uh-SINE-mint", src: "vocab",
    def: "A piece of work that students must do for a course.",
    syn: ["task", "homework", "project"], ant: [],
    ex: "A friend asked to copy my assignment, but I said no.",
    gap: "Our teacher gave us a long ___ to finish over the weekend.",
    he: "מטלה", note: "Spelling: assignment (the 'g' is silent)"
  },
  "campus": {
    w: "campus", pos: "noun", say: "KAM-pus", src: "vocab",
    def: "The land and buildings of a university.",
    syn: ["university grounds"], ant: [],
    ex: "Living on campus means you are close to your classes and the library.",
    gap: "There is a big library and a gym on the university ___.",
    he: "קמפוס"
  },
  "tuition-fees": {
    w: "tuition fees", pos: "noun (plural)", say: "too-ISH-un FEEZ", src: "vocab",
    def: "The money you pay to study at a university.",
    syn: ["fees", "tuition"], ant: [],
    ex: "Tuition fees in the UK are very high.",
    gap: "Should university be free, or should students pay ___?",
    he: "שכר לימוד", note: "Teacher's pronunciation: too-ih-shin"
  },
  "scholarship": {
    w: "scholarship", pos: "noun", say: "SKOL-er-ship", src: "vocab",
    def: "Money given to a student to help pay for their studies.",
    syn: ["grant", "bursary", "award"], ant: [],
    ex: "She won a scholarship to study in the USA.",
    gap: "Thanks to a ___, he didn't have to pay for his degree.",
    he: "מלגה"
  },
  "graduate": {
    w: "graduate", pos: "noun / verb", say: "GRAJ-oo-it (noun) / GRAJ-oo-ayt (verb)", src: "vocab",
    def: "A person who has finished a university degree; (verb) to finish a degree.",
    syn: ["alumnus", "degree holder"], ant: ["undergraduate", "student"],
    ex: "After graduating, she plans to do a master's degree abroad.",
    gap: "She is a ___ of Tel Aviv University.",
    he: "בוגר; לסיים תואר"
  },
  "plagiarism": {
    w: "plagiarism", pos: "noun", say: "PLAY-juh-riz-um", src: "vocab",
    def: "Using another person's work or ideas and saying they are yours.",
    syn: ["copying", "cheating"], ant: [],
    ex: "Students who commit plagiarism can be thrown out of university.",
    gap: "Copying an essay from the internet is ___.",
    he: "העתקה, גניבה ספרותית"
  },
  "revision": {
    w: "revision", pos: "noun", say: "rih-VIZH-un", src: "vocab",
    def: "Studying again what you have learned, before an exam.",
    syn: ["review", "studying", "going over"], ant: [],
    ex: "Revision is more useful in a group than alone.",
    gap: "I'm doing ___ for my maths exam next week.",
    he: "חזרה (על החומר)"
  },
  "extracurricular": {
    w: "extracurricular", pos: "adjective", say: "ek-struh-kuh-RIK-yuh-ler", src: "vocab",
    def: "Outside your normal classes, like clubs and sports.",
    syn: ["after-school", "outside class"], ant: [],
    ex: "Extracurricular activities are as important as studying.",
    gap: "She plays in the orchestra and the football team as ___ activities.",
    he: "חוץ-לימודי"
  },
  "networking": {
    w: "networking", pos: "noun", say: "NET-wur-king", src: "vocab",
    def: "Meeting people who can help you with your career.",
    syn: ["making contacts", "connecting"], ant: [],
    ex: "Networking at university can be more important than grades.",
    gap: "Conferences are great for ___ with people in your field.",
    he: "נטוורקינג, יצירת קשרים"
  },
  "burnout": {
    w: "burnout", pos: "noun", say: "BURN-owt", src: "vocab",
    def: "Extreme tiredness and stress caused by working too hard.",
    syn: ["exhaustion", "overwork", "fatigue"], ant: ["work-life balance"],
    ex: "Burnout is common among students today.",
    gap: "After working 70 hours a week for a year, he suffered from ___.",
    he: "שחיקה"
  },
  "accommodation": {
    w: "accommodation", pos: "noun", say: "uh-kom-uh-DAY-shun", src: "text",
    def: "A place to live or stay.",
    syn: ["housing", "lodging", "place to stay"], ant: [],
    ex: "Many first-year students live in student accommodation on campus.",
    gap: "It's hard to find cheap ___ near the university.",
    he: "מגורים, דיור"
  },
  "privacy": {
    w: "privacy", pos: "noun", say: "PRY-vuh-see", src: "text",
    def: "Being alone, without other people seeing or hearing you.",
    syn: ["personal space", "seclusion"], ant: ["publicity"],
    ex: "In student housing you have less privacy.",
    gap: "I need some ___ to make this phone call.",
    he: "פרטיות"
  },
  "compulsory": {
    w: "compulsory", pos: "adjective", say: "kum-PUL-suh-ree", src: "text",
    def: "Something you must do because it is a rule.",
    syn: ["mandatory", "required", "obligatory"], ant: ["optional", "voluntary"],
    ex: "Attendance at lectures should be compulsory.",
    gap: "Wearing a seatbelt is ___ in most countries.",
    he: "חובה"
  },
  "attendance": {
    w: "attendance", pos: "noun", say: "uh-TEN-dunss", src: "text",
    def: "Being present at a class or event.",
    syn: ["presence", "participation"], ant: ["absence"],
    ex: "From my point of view, attendance at lectures should be compulsory.",
    gap: "The teacher checks ___ at the start of every class.",
    he: "נוכחות"
  },
  "time-management": {
    w: "time management", pos: "noun phrase", say: "TIME MAN-ij-mint", src: "text",
    def: "Planning how to use your time well.",
    syn: ["planning", "organisation"], ant: ["procrastination"],
    ex: "Good time management is essential at university.",
    gap: "With good ___, you can study, work and still have fun.",
    he: "ניהול זמן"
  },
  "office-hours": {
    w: "office hours", pos: "noun (plural)", say: "OF-iss OW-erz", src: "text",
    def: "Times when a teacher is in their office and students can come for help.",
    syn: ["consultation hours"], ant: [],
    ex: "Tutors have office hours, and a short conversation can solve a big problem.",
    gap: "If you have questions, come to my ___ on Tuesday.",
    he: "שעות קבלה"
  },
  "fall-behind": {
    w: "fall behind", pos: "phrasal verb", say: "fawl bih-HIND", src: "text",
    def: "To not do as much as you should, so you are behind others.",
    syn: ["lag behind", "get behind"], ant: ["catch up", "keep up"],
    ex: "Some students go out too often and fall behind.",
    gap: "I was sick for two weeks and started to ___ in my classes.",
    he: "לפגר, להישאר מאחור"
  },
  "exhausted": {
    w: "exhausted", pos: "adjective", say: "ig-ZAWS-tid", src: "text",
    def: "Extremely tired.",
    syn: ["worn out", "very tired", "drained"], ant: ["energetic", "refreshed"],
    ex: "Some students study too much and become exhausted.",
    gap: "After the long flight, I was completely ___.",
    he: "מותש"
  },
  "interfere": {
    w: "interfere", pos: "verb", say: "in-ter-FEER", src: "text",
    def: "To get in the way of something.",
    syn: ["get in the way", "disrupt", "meddle"], ant: ["help"],
    ex: "\"I have never let my schooling interfere with my education.\" (Mark Twain)",
    gap: "Don't let your phone ___ with your studies.",
    he: "להפריע, להתערב"
  },
  "bitter": {
    w: "bitter", pos: "adjective", say: "BIT-er", src: "text",
    def: "Unpleasant; not sweet (taste or experience).",
    syn: ["sour", "unpleasant", "harsh"], ant: ["sweet"],
    ex: "\"The roots of education are bitter, but the fruit is sweet.\" (Aristotle)",
    gap: "Dark chocolate tastes a little ___.",
    he: "מר"
  },
  "weapon": {
    w: "weapon", pos: "noun", say: "WEP-un", src: "text",
    def: "Something used to fight.",
    syn: ["arm", "tool for fighting"], ant: [],
    ex: "\"Education is the most powerful weapon which you can use to change the world.\" (Nelson Mandela)",
    gap: "Knowledge is the best ___ against fake news.",
    he: "נשק"
  },
  "combat-soldier": {
    w: "combat soldier", pos: "noun", say: "KOM-bat SOHL-jer", src: "note",
    def: "A soldier who fights in the army.",
    syn: ["fighter", "infantry soldier"], ant: [],
    ex: "My brother was a combat soldier before he went to university.",
    gap: "He served as a ___ for three years.",
    he: "לוחם", note: "Teacher: combat soldier = fighting in the army"
  },
  "audience": {
    w: "audience", pos: "noun", say: "AW-dee-unss", src: "note",
    def: "The people watching or listening to a show, talk or film.",
    syn: ["viewers", "spectators", "crowd"], ant: ["performers"],
    ex: "The audience clapped at the end of the lecture.",
    gap: "The singer waved to the ___ at the end of the concert.",
    he: "קהל", note: "Teacher: audience = people watching a show"
  },
  "advertising": {
    w: "advertising", pos: "noun", say: "AD-ver-ty-zing", src: "note",
    def: "Promoting a product or service so people will buy it.",
    syn: ["marketing", "promotion", "ads"], ant: [],
    ex: "She works in advertising and creates TV ads.",
    gap: "Companies spend millions on ___ every year.",
    he: "פרסום", note: "Teacher: advertising (ad-ver-ty-zing) = promoting a product or service. One ad = an advertisement / advert."
  },
  "went": {
    w: "went", pos: "verb (past of go)", say: "WENT", src: "note",
    def: "The past form of 'go'.",
    syn: [], ant: [],
    ex: "Yesterday I went to the library to study.",
    gap: "Last summer we ___ to Italy.",
    he: "הלכתי / הלך (עבר של go)", note: "Teacher: I went = I go in the past"
  },
  "compensation": {
    w: "compensation", pos: "noun", say: "kom-pen-SAY-shun", src: "vocab",
    def: "The total pay and rewards a worker gets, including salary, bonuses and benefits.",
    syn: ["pay", "remuneration", "salary"], ant: [],
    ex: "Compensation includes salary, bonuses and benefits.",
    gap: "The job offers good ___, including a yearly bonus and health insurance.",
    he: "תגמול, שכר והטבות", note: "Teacher's pronunciation of remuneration (= pay): ree-myoon-nir-ray-shin"
  },
  "tough-luck": {
    w: "tough luck", pos: "phrase", say: "TUF luk", src: "vocab",
    def: "Something you say when a bad thing happens to someone.",
    syn: ["hard luck", "bad break", "bad luck"], ant: ["good luck"],
    ex: "Tough luck is an expression of sympathy for misfortune.",
    gap: "You missed the bus by one minute? ___!",
    he: "חוסר מזל, איזה באסה", note: "The 'gh' in tough sounds like 'f'. Careful: it can also sound like \"that's your problem\"."
  },
  "mental-health-day": {
    w: "mental health day", pos: "noun phrase", say: "MEN-tul HELTH day", src: "vocab",
    def: "A day off work to rest and take care of your emotional well-being.",
    syn: ["wellness day", "personal day"], ant: [],
    ex: "She took a mental health day to recharge.",
    gap: "After a very stressful month, she took a ___ to rest at home.",
    he: "יום חופש לבריאות הנפש"
  },
  "trade": {
    w: "trade", pos: "noun", say: "TRAYD", src: "vocab",
    def: "A skilled job that needs special training, like an electrician or a plumber.",
    syn: ["craft", "skilled job", "profession"], ant: [],
    ex: "Electricians and plumbers work in a trade.",
    gap: "He didn't go to university. He learned a ___ and became a carpenter.",
    he: "מקצוע, מלאכה", note: "Trade can also mean מסחר (buying and selling)."
  },
  "talent": {
    w: "talent", pos: "noun", say: "TAL-unt", src: "vocab",
    def: "A natural ability, or people who have valuable skills.",
    syn: ["skill", "ability", "gift"], ant: [],
    ex: "The company looks for talent with valuable skills.",
    gap: "She has a real ___ for solving difficult problems.",
    he: "כישרון, אנשים מוכשרים"
  },
  "office-committee": {
    w: "office committee", pos: "noun phrase", say: "OF-iss kuh-MIT-ee", src: "vocab",
    def: "A group of workers who volunteer to organize projects or events at work.",
    syn: ["workgroup", "task force"], ant: [],
    ex: "The office committee organizes workplace projects.",
    gap: "The ___ met after work to plan the charity event.",
    he: "ועד עובדים, צוות התנדבותי במשרד"
  },
  "ulterior-motive": {
    w: "ulterior motive", pos: "noun phrase", say: "ul-TEER-ee-er MOH-tiv", src: "vocab",
    def: "A hidden reason behind what someone does.",
    syn: ["hidden agenda", "secret intention"], ant: [],
    ex: "He had an ulterior motive behind his actions.",
    gap: "He was so nice to me that I thought he had an ___.",
    he: "מניע נסתר", note: "Teacher: like a two-faced person"
  },
  "morale": {
    w: "morale", pos: "noun", say: "muh-RAL", src: "vocab",
    def: "How positive and motivated the people in a group feel.",
    syn: ["team spirit", "mood", "enthusiasm"], ant: [],
    ex: "Good leadership improves team morale.",
    gap: "After the bonuses were cancelled, ___ in the office was very low.",
    he: "מורל", note: "Careful: morale (muh-RAL) is not the same as moral (MOR-ul, מוסרי)."
  },
  "subjective-opinion": {
    w: "subjective opinion", pos: "noun phrase", say: "sub-JEK-tiv uh-PIN-yun", src: "vocab",
    def: "What one person thinks, based on feelings and not on facts.",
    syn: ["personal view", "individual perspective"], ant: ["objective fact"],
    ex: "A subjective opinion is based on personal feelings.",
    gap: "\"This is the best film ever\" is a ___, not a fact.",
    he: "דעה סובייקטיבית"
  },
  "mind-game": {
    w: "mind game", pos: "noun", say: "MIND gaym", src: "vocab",
    def: "A trick used to control or confuse what someone thinks.",
    syn: ["mental trick", "psychological manipulation"], ant: [],
    ex: "Mind games are used to manipulate people.",
    gap: "I don't trust him. Every conversation feels like a ___.",
    he: "משחק פסיכולוגי, מניפולציה"
  },
  "mention": {
    w: "mention", pos: "verb", say: "MEN-shun", src: "note",
    def: "To say something about a subject, usually in a few words.",
    syn: ["say", "refer to", "bring up"], ant: [],
    ex: "Did he mention the salary in the interview?",
    gap: "Please don't ___ the party. It's a surprise!",
    he: "להזכיר, לציין", note: "Teacher: mention = say something"
  },
  "cliche": {
    w: "cliché", pos: "noun", say: "klee-SHAY", src: "note",
    def: "A phrase that people use so often that it has lost its meaning.",
    syn: ["overused phrase"], ant: [],
    ex: "\"We are like a family here\" is a corporate cliché.",
    gap: "\"Follow your dreams\" is a bit of a ___.",
    he: "קלישאה", note: "Teacher's pronunciation: klee-shay"
  },
  "cough": {
    w: "cough", pos: "verb / noun", say: "KOF", src: "note",
    def: "To push air out of your throat with a sudden noise, often when you are ill.",
    syn: ["clear your throat"], ant: [],
    ex: "I have a cold and I can't stop coughing.",
    gap: "The smoke made everyone ___.",
    he: "להשתעל, שיעול", note: "Teacher: laugh / cough. In both, 'gh' sounds like 'f'."
  },
  "plumber": {
    w: "plumber", pos: "noun", say: "PLUM-er", src: "note",
    def: "A person whose job is to fix water pipes, toilets and sinks.",
    syn: ["pipe fitter"], ant: [],
    ex: "We called a plumber because the sink was leaking.",
    gap: "There is water all over the bathroom floor. Call a ___!",
    he: "שרברב, אינסטלטור", note: "Teacher's pronunciation: plum-mir (the 'b' is silent)"
  },
  "two-faced": {
    w: "two-faced", pos: "adjective", say: "too-FAYST", src: "note",
    def: "Nice to you directly, but saying bad things when you are not there.",
    syn: ["insincere", "dishonest", "fake"], ant: ["sincere", "honest"],
    ex: "Don't tell her secrets. She is two-faced.",
    gap: "He is so ___: he smiles at me and then complains about me to the boss.",
    he: "דו־פרצופי"
  },
  "satisfaction": {
    w: "satisfaction", pos: "noun", say: "sah-tis-FAK-shun", src: "note",
    def: "The good feeling you have when you get what you wanted.",
    syn: ["contentment", "pleasure", "fulfilment"], ant: ["dissatisfaction"],
    ex: "Job satisfaction is more important to me than money.",
    gap: "Finishing the project gave her a feeling of ___.",
    he: "שביעות רצון, סיפוק", note: "Teacher's pronunciation: sah-tis-fak-shin"
  },
  "deceive": {
    w: "deceive", pos: "verb", say: "dih-SEEV", src: "note",
    def: "To make someone believe something that is not true.",
    syn: ["trick", "mislead", "lie to"], ant: [],
    ex: "The advert tried to deceive customers.",
    gap: "He tried to ___ his boss by saying he was sick.",
    he: "לרמות, להטעות", note: "Teacher's pronunciation: deh-seev"
  },
  "side-hustle": {
    w: "side hustle", pos: "noun", say: "SIDE HUS-ul", src: "vocab",
    def: "A small job you do in your free time to earn extra money.",
    syn: ["extra job", "second job", "gig"], ant: ["full-time job"],
    ex: "A side hustle is a small job to earn extra money.",
    gap: "He is a student, but he sells old books online as a ___.",
    he: "עבודה צדדית", note: "Teacher's pronunciation: hus-sel (the 't' is silent)"
  },
  "social-media": {
    w: "social media", pos: "noun", say: "SOH-shul MEE-dee-uh", src: "vocab",
    def: "Apps and websites for sharing photos, videos and messages.",
    syn: ["social networks"], ant: [],
    ex: "What is your favorite social media app?",
    gap: "Many teenagers spend hours on ___, chatting with friends.",
    he: "רשתות חברתיות", note: "Teacher's pronunciation: so-shil. We say social media, not \"social medias\"."
  },
  "post": {
    w: "post", pos: "noun / verb", say: "POHST", src: "vocab",
    def: "A photo, video or message you put online; to put it online.",
    syn: ["upload", "publish", "share"], ant: ["delete"],
    ex: "What kind of things do you like to post online?",
    gap: "Her funny ___ about the trip got over 200 likes.",
    he: "פוסט; לפרסם"
  },
  "owner": {
    w: "owner", pos: "noun", say: "OH-ner", src: "vocab",
    def: "The person that something belongs to.",
    syn: ["proprietor", "holder"], ant: [],
    ex: "Do you know the owner of any small shop?",
    gap: "The ___ of the bookstore gives students a discount.",
    he: "בעלים"
  },
  "customer": {
    w: "customer", pos: "noun", say: "KUS-tuh-mer", src: "vocab",
    def: "A person who buys something.",
    syn: ["client", "buyer", "shopper"], ant: ["seller"],
    ex: "Have you ever had a problem as a customer?",
    gap: "The ___ asked for a refund because her coffee was cold.",
    he: "לקוח"
  },
  "mess": {
    w: "mess", pos: "noun", say: "MES", src: "vocab",
    def: "Something untidy or not organized.",
    syn: ["clutter", "disorder", "chaos"], ant: ["order"],
    ex: "When was your room last a mess?",
    gap: "My room is always a ___ because I leave clothes everywhere.",
    he: "בלגן"
  },
  "package": {
    w: "package", pos: "noun", say: "PAK-ij", src: "vocab",
    def: "A box or bag with something inside, often sent by mail.",
    syn: ["parcel", "box"], ant: [],
    ex: "When did you last receive a package?",
    gap: "I was excited to open the ___ that arrived yesterday.",
    he: "חבילה"
  },
  "thrift-shop": {
    w: "thrift shop", pos: "noun", say: "THRIFT shop", src: "vocab",
    def: "A store that sells used clothes and other items.",
    syn: ["second-hand shop", "charity shop"], ant: [],
    ex: "Have you bought something cool from a thrift shop?",
    gap: "She found a vintage jacket for five dollars at a ___.",
    he: "חנות יד שנייה"
  },
  "take-care-of": {
    w: "take care of", pos: "phrasal verb", say: "tayk KAIR uv", src: "vocab",
    def: "To give someone or something the help and attention they need.",
    syn: ["look after", "care for"], ant: ["neglect"],
    ex: "Who or what do you take care of at home?",
    gap: "When my parents travel, I have to ___ my little brother.",
    he: "לטפל ב־, לדאוג ל־"
  },
  "adore": {
    w: "adore", pos: "verb", say: "uh-DOR", src: "vocab",
    def: "To love someone or something a lot.",
    syn: ["love", "be crazy about"], ant: ["hate"],
    ex: "What is something you absolutely adore?",
    gap: "I ___ my dog. He makes me smile every day.",
    he: "לאהוב מאוד, להעריץ", note: "Teacher: adore = really love"
  },
  "cute": {
    w: "cute", pos: "adjective", say: "KYOOT", src: "vocab",
    def: "Pretty or sweet in a way that makes you smile.",
    syn: ["adorable", "sweet", "lovely"], ant: ["ugly"],
    ex: "What is the cutest thing you have ever seen?",
    gap: "The kitten is so ___ that everyone wants to hold it.",
    he: "חמוד", note: "Teacher's pronunciation: kyoot"
  },
  "certificate": {
    w: "certificate", pos: "noun", say: "ser-TIF-ih-kut", src: "note",
    def: "An official paper that proves something, for example that you finished a course.",
    syn: ["diploma", "official document"], ant: [],
    ex: "The restaurant displays its kosher certificate at the entrance.",
    gap: "At the end of the course, every student gets a ___.",
    he: "תעודה"
  },
  "insurance": {
    w: "insurance", pos: "noun", say: "in-SHUR-uns", src: "note",
    def: "Money you pay to a company so it pays you if something bad happens.",
    syn: ["cover", "protection"], ant: [],
    ex: "You need insurance before you drive the car.",
    gap: "The ___ paid for the repairs after the accident.",
    he: "ביטוח", note: "Teacher's pronunciation: in-shur-rins"
  },
  "earn": {
    w: "earn", pos: "verb", say: "URN", src: "note",
    def: "To get money for work that you do.",
    syn: ["make money", "be paid"], ant: ["spend"],
    ex: "How much can you earn from babysitting?",
    gap: "I want to ___ some extra money this summer.",
    he: "להרוויח (כסף מעבודה)", note: "Teacher's pronunciation: earning = ir-ning"
  },
  "flexible": {
    w: "flexible", pos: "adjective", say: "FLEK-suh-bul", src: "note",
    def: "Able to change easily.",
    syn: ["adaptable", "adjustable"], ant: ["fixed", "rigid"],
    ex: "My working hours are flexible, so I can study too.",
    gap: "I can meet on any day. My schedule is very ___.",
    he: "גמיש", note: "Teacher: flexible = times can change"
  },
  "exhaustion": {
    w: "exhaustion", pos: "noun", say: "ig-ZAWS-chun", src: "note",
    def: "The feeling of being extremely tired.",
    syn: ["extreme tiredness", "fatigue"], ant: ["energy"],
    ex: "Working two jobs can lead to exhaustion.",
    gap: "After three nights without sleep, he was ill from ___.",
    he: "תשישות", note: "Teacher: exhaustion = very tired"
  },
  "receive": {
    w: "receive", pos: "verb", say: "rih-SEEV", src: "note",
    def: "To get something that someone gives or sends you.",
    syn: ["get", "be given"], ant: ["send", "give"],
    ex: "I received your message this morning.",
    gap: "You will ___ an email with all the details.",
    he: "לקבל", note: "Teacher: received (ree-seevd) = to get"
  },
  "bought": {
    w: "bought", pos: "verb (past of buy)", say: "BAWT", src: "note",
    def: "The past form of 'buy'.",
    syn: ["purchased", "got"], ant: ["sold"],
    ex: "I bought this jacket at a thrift shop.",
    gap: "Yesterday she ___ a new pair of shoes.",
    he: "קניתי / קנה (עבר של buy)", note: "Teacher: bought = buy in the past. The 'gh' is silent."
  },
  "practice": {
    w: "practice", pos: "noun / verb", say: "PRAK-tis", src: "note",
    def: "Doing something again and again to get better at it.",
    syn: ["training", "exercise", "rehearsal"], ant: [],
    ex: "Speaking English every day is good practice.",
    gap: "You need more ___ before the driving test.",
    he: "תרגול; להתאמן", note: "Teacher's pronunciation: prak-tis"
  },
  "delivery-person": {
    w: "delivery person", pos: "noun", say: "dih-LIV-er-ee PUR-sun", src: "note",
    def: "Someone whose job is to bring packages or food to people.",
    syn: ["courier"], ant: [],
    ex: "The delivery person left the package at the door.",
    gap: "The ___ brought our pizza in twenty minutes.",
    he: "שליח/ה"
  },
  "council": {
    w: "council", pos: "noun", say: "KOWN-sul", src: "note",
    def: "A group of people chosen to make decisions for a city or organization.",
    syn: ["committee", "board"], ant: [],
    ex: "The city council decided to build a new park.",
    gap: "She was elected to the student ___.",
    he: "מועצה"
  },
  "throw-up": {
    w: "throw up", pos: "phrasal verb", say: "throh UP", src: "note",
    def: "To be sick, so that food comes back out of your stomach.",
    syn: ["be sick", "vomit"], ant: [],
    ex: "The boy ate too much and threw up.",
    gap: "I feel terrible. I think I'm going to ___.",
    he: "להקיא", note: "Teacher: throw up / be sick"
  },
  "medicine": {
    w: "medicine", pos: "noun", say: "MED-uh-sin", src: "vocab",
    def: "The study and treatment of illness; also something you take to feel better.",
    syn: ["healthcare", "medical science"], ant: [],
    ex: "She decided to study medicine because she wants to help people.",
    gap: "He is studying ___ because he wants to be a doctor.",
    he: "רפואה; תרופה"
  },
  "pm": {
    w: "p.m.", pos: "adverb", say: "pee-EM", src: "vocab",
    def: "Used for times between noon and midnight.",
    syn: ["in the afternoon", "in the evening"], ant: ["a.m."],
    ex: "The class starts at 3 p.m. and finishes at 5 p.m.",
    gap: "The shop closes at 9 ___, so come in the evening.",
    he: "אחר הצהריים / בערב"
  },
  "rubber-boat": {
    w: "rubber boat", pos: "noun", say: "RUB-er boht", src: "vocab",
    def: "A small, soft boat filled with air.",
    syn: ["inflatable boat", "dinghy"], ant: [],
    ex: "We used a rubber boat to cross the river.",
    gap: "We put air into the ___ and went out on the lake.",
    he: "סירת גומי"
  },
  "introduction": {
    w: "introduction", pos: "noun", say: "in-truh-DUK-shun", src: "vocab",
    def: "The first part of a book, talk or lesson that explains what it is about.",
    syn: ["opening", "beginning", "preface"], ant: ["conclusion"],
    ex: "The introduction explained the main topic of the lecture.",
    gap: "In the ___, the writer explains why she wrote the book.",
    he: "מבוא, הקדמה"
  },
  "basics": {
    w: "basics", pos: "noun (plural)", say: "BAY-siks", src: "vocab",
    def: "The most important and simple things to know about a subject.",
    syn: ["fundamentals", "foundations", "essentials"], ant: [],
    ex: "First, you need to learn the basics of programming.",
    gap: "Before you cook a big dinner, learn the ___ of cooking.",
    he: "יסודות"
  },
  "degree": {
    w: "degree", pos: "noun", say: "dih-GREE", src: "vocab",
    def: "What you get when you finish your studies at university.",
    syn: ["qualification", "diploma"], ant: [],
    ex: "She earned a degree in computer science.",
    gap: "It took him four years to finish his ___ in engineering.",
    he: "תואר (אקדמי)"
  },
  "repair": {
    w: "repair", pos: "verb / noun", say: "rih-PAIR", src: "vocab",
    def: "To make something that is broken work again.",
    syn: ["fix", "mend"], ant: ["break", "damage"],
    ex: "He can repair almost any machine.",
    gap: "My bike is broken. Can you ___ it?",
    he: "לתקן; תיקון"
  },
  "course": {
    w: "course", pos: "noun", say: "KORS", src: "vocab",
    def: "A set of lessons about one subject.",
    syn: ["class", "program"], ant: [],
    ex: "I am taking a course in data analysis this semester.",
    gap: "She signed up for an online ___ in photography.",
    he: "קורס"
  },
  "competition": {
    w: "competition", pos: "noun", say: "kom-puh-TISH-un", src: "vocab",
    def: "An event where people or teams try to win.",
    syn: ["contest", "tournament"], ant: ["cooperation"],
    ex: "Our team won the robotics competition.",
    gap: "Ten schools took part in the swimming ___.",
    he: "תחרות"
  },
  "machine": {
    w: "machine", pos: "noun", say: "muh-SHEEN", src: "vocab",
    def: "A piece of equipment with moving parts that does a job.",
    syn: ["device", "equipment"], ant: [],
    ex: "This machine can produce a thousand bottles per hour.",
    gap: "Put your clothes in the washing ___.",
    he: "מכונה"
  },
  "barista": {
    w: "barista", pos: "noun", say: "buh-REES-tuh", src: "vocab",
    def: "A person whose job is to make and serve coffee.",
    syn: ["coffee maker"], ant: [],
    ex: "The barista made my coffee exactly how I like it.",
    gap: "The ___ drew a heart on top of my latte.",
    he: "בריסטה, מוזג קפה"
  },
  "tip": {
    w: "tip", pos: "noun", say: "TIP", src: "vocab",
    def: "Extra money you give for good service.",
    syn: ["gratuity"], ant: [],
    ex: "We left a generous tip for the friendly waiter.",
    gap: "The service was great, so we left a big ___.",
    he: "טיפ, תשר"
  },
  "shift": {
    w: "shift", pos: "noun", say: "SHIFT", src: "vocab",
    def: "The period of time when a person works.",
    syn: ["working hours"], ant: [],
    ex: "My shift at the cafe starts at seven in the morning.",
    gap: "She is a nurse and she works the night ___.",
    he: "משמרת"
  },
  "rush-hour": {
    w: "rush hour", pos: "noun", say: "RUSH OW-er", src: "vocab",
    def: "The busiest time of the day.",
    syn: ["peak time", "busy period"], ant: [],
    ex: "The cafe is very busy during the morning rush hour.",
    gap: "Don't drive at 8 a.m. It's ___ and the roads are full.",
    he: "שעת עומס"
  },
  "takeaway": {
    w: "takeaway", pos: "noun", say: "TAYK-uh-way", src: "vocab",
    def: "Food or drink you buy and take with you instead of eating it there.",
    syn: ["food to go", "takeout"], ant: [],
    ex: "I ordered a takeaway coffee on my way to work.",
    gap: "We were too tired to cook, so we got a ___.",
    he: "אוכל או שתייה לקחת, טייק־אוויי"
  },
  "solve": {
    w: "solve", pos: "verb", say: "SOLV", src: "vocab",
    def: "To find the answer to a problem.",
    syn: ["fix", "work out", "resolve"], ant: [],
    ex: "We need to solve this problem before the customers arrive.",
    gap: "Can you help me ___ this maths problem?",
    he: "לפתור"
  },
  "statistics": {
    w: "statistics", pos: "noun (plural)", say: "stuh-TIS-tiks", src: "note",
    def: "Numbers that show facts about something.",
    syn: ["data", "figures", "numbers"], ant: [],
    ex: "Statistics show that coffee sales increase in winter.",
    gap: "___ show that most people drink coffee in the morning.",
    he: "סטטיסטיקה", note: "Teacher's pronunciation: stah-tis-tiks"
  },
  "receipt": {
    w: "receipt", pos: "noun", say: "rih-SEET", src: "vocab",
    def: "A piece of paper that shows what you paid.",
    syn: ["proof of purchase"], ant: [],
    ex: "Please keep your receipt in case you want to return the item.",
    gap: "You can't return the shoes without the ___.",
    he: "קבלה", note: "Teacher's pronunciation: ree-seet (the 'p' is silent)"
  },
  "allergy": {
    w: "allergy", pos: "noun", say: "AL-er-jee", src: "vocab",
    def: "When your body reacts badly to a food or another thing.",
    syn: ["sensitivity", "bad reaction"], ant: [],
    ex: "She has an allergy to nuts, so she checks every menu.",
    gap: "He can't eat peanuts because he has an ___.",
    he: "אלרגיה", note: "Teacher's pronunciation: a-lir-jee"
  },
  "complaint": {
    w: "complaint", pos: "noun", say: "kum-PLAYNT", src: "vocab",
    def: "When a customer says they are not happy about something.",
    syn: ["criticism", "objection"], ant: ["compliment"],
    ex: "The manager handled the customer's complaint politely.",
    gap: "The food was cold, so we made a ___ to the manager.",
    he: "תלונה", note: "Teacher's pronunciation: kom-playnt"
  },
  "refund": {
    w: "refund", pos: "noun", say: "REE-fund", src: "vocab",
    def: "Money that is given back to a customer.",
    syn: ["money back", "repayment"], ant: [],
    ex: "They offered me a refund because the coffee was cold.",
    gap: "The shirt was broken, so the shop gave me a full ___.",
    he: "החזר כספי"
  },
  "stray-cat": {
    w: "stray cat", pos: "noun", say: "STRAY kat", src: "note",
    def: "A cat that has no home and lives on the street.",
    syn: ["street cat", "homeless cat"], ant: ["pet cat"],
    ex: "A stray cat often sits outside the cafe.",
    gap: "We feed a ___ that lives near our building.",
    he: "חתול רחוב"
  },
  "look-after": {
    w: "look after", pos: "phrasal verb", say: "luk AF-ter", src: "vocab",
    def: "To watch someone or something and keep them safe.",
    syn: ["take care of", "watch", "mind"], ant: ["neglect"],
    ex: "Can you look after my bag while I order?",
    gap: "My grandmother used to ___ me when my parents worked.",
    he: "לשמור על, לטפל ב־"
  },
  "container": {
    w: "container", pos: "noun", say: "kun-TAY-ner", src: "note",
    def: "Something you put things in, like a box or a bottle.",
    syn: ["box", "jar", "tub"], ant: [],
    ex: "Put the leftovers in a container to keep them fresh.",
    gap: "She put the salad in a plastic ___ and took it to work.",
    he: "מכל, קופסה"
  },
  "manners": {
    w: "manners", pos: "noun (plural)", say: "MAN-erz", src: "vocab",
    def: "Polite ways of behaving with other people.",
    syn: ["politeness", "courtesy"], ant: ["rudeness"],
    ex: "Good manners are important when speaking to customers.",
    gap: "It is good ___ to say please and thank you.",
    he: "נימוסים"
  },
  "touch": {
    w: "touch", pos: "verb / noun", say: "TUCH", src: "vocab",
    def: "To put your hand or fingers on something.",
    syn: ["feel", "handle"], ant: [],
    ex: "The silk scarf is soft to the touch.",
    gap: "Don't ___ the coffee machine! It's hot.",
    he: "לגעת; מגע"
  },
  "should": {
    w: "should", pos: "modal verb", say: "SHUD", src: "note",
    def: "Used to give advice or say what is a good idea.",
    syn: ["ought to"], ant: ["shouldn't"],
    ex: "You should try the new cake.",
    gap: "You look tired. You ___ take a break.",
    he: "כדאי, צריך", note: "Teacher's pronunciation: shood (the 'l' is silent)"
  },
  "texture": {
    w: "texture", pos: "noun", say: "TEKS-cher", src: "note",
    def: "How something feels when you touch it or eat it.",
    syn: ["feel", "consistency"], ant: [],
    ex: "I love the smooth texture of this yogurt.",
    gap: "I like the taste of mushrooms, but not the ___.",
    he: "מרקם", note: "Teacher's pronunciation: tex-chir"
  },
  "smooth": {
    w: "smooth", pos: "adjective", say: "SMOOTH", src: "vocab",
    def: "With no rough parts; pleasant and not bitter.",
    syn: ["even", "silky", "soft"], ant: ["rough"],
    ex: "This coffee has a smooth and rich flavor.",
    gap: "The baby's skin is very soft and ___.",
    he: "חלק"
  },
  "tongue": {
    w: "tongue", pos: "noun", say: "TUNG", src: "note",
    def: "The soft part inside your mouth that you use for tasting and speaking.",
    syn: [], ant: [],
    ex: "Be careful not to burn your tongue on the hot soup.",
    gap: "The soup was so hot that I burned my ___.",
    he: "לשון", note: "Teacher's pronunciation: tung (the 'ue' is silent)"
  },
  "tasty": {
    w: "tasty", pos: "adjective", say: "TAY-stee", src: "vocab",
    def: "Having a very good flavor.",
    syn: ["delicious", "yummy", "flavorful"], ant: ["tasteless", "bland"],
    ex: "The sandwich was very tasty.",
    gap: "This cake is really ___. Can I have another piece?",
    he: "טעים"
  },
  "technique": {
    w: "technique", pos: "noun", say: "tek-NEEK", src: "note",
    def: "A special way of doing something that needs skill.",
    syn: ["method", "way", "skill"], ant: [],
    ex: "The barista used a special technique to froth the milk.",
    gap: "The swimming coach taught us a new breathing ___.",
    he: "טכניקה, שיטה", note: "Teacher's pronunciation: tek-neek"
  },
  "espresso": {
    w: "espresso", pos: "noun", say: "ess-PRESS-oh", src: "vocab",
    def: "A small, strong coffee.",
    syn: ["short black coffee"], ant: [],
    ex: "He drinks an espresso after every meal.",
    gap: "I need something small and strong. One ___, please.",
    he: "אספרסו", note: "It is es-presso, not \"ex-presso\"."
  },
  "latte": {
    w: "latte", pos: "noun", say: "LAH-tay", src: "vocab",
    def: "Coffee with a lot of hot milk.",
    syn: ["milky coffee"], ant: [],
    ex: "Could I have a latte, please?",
    gap: "She likes a lot of milk in her coffee, so she ordered a ___.",
    he: "לאטה, קפה עם הרבה חלב"
  },
  "menu": {
    w: "menu", pos: "noun", say: "MEN-yoo", src: "vocab",
    def: "A list of the food and drinks you can order.",
    syn: ["list of dishes"], ant: [],
    ex: "Could you give me the menu, please?",
    gap: "The waiter gave us the ___ and we chose the soup.",
    he: "תפריט"
  },
  "order": {
    w: "order", pos: "noun / verb", say: "OR-der", src: "vocab",
    def: "A request for food or drink; to ask for it.",
    syn: ["request", "ask for"], ant: ["cancel"],
    ex: "May I take your order?",
    gap: "Are you ready to ___, or do you need more time?",
    he: "הזמנה; להזמין"
  },
  "customer-service": {
    w: "customer service", pos: "noun phrase", say: "KUS-tuh-mer SUR-vis", src: "vocab",
    def: "The help and attention that staff give to people who buy things.",
    syn: ["customer support"], ant: [],
    ex: "The hotel is famous for its excellent customer service.",
    gap: "I called ___ because my new phone didn't work.",
    he: "שירות לקוחות"
  },
  "period": {
    w: "period", pos: "noun", say: "PEER-ee-ud", src: "note",
    def: "An amount of time.",
    syn: ["time", "stretch", "phase"], ant: [],
    ex: "A shift is a period of time when you work.",
    gap: "He lived in London for a short ___ of time.",
    he: "תקופה, פרק זמן", note: "Teacher's pronunciation: pee-ree-yid"
  },
  "piece": {
    w: "piece", pos: "noun", say: "PEES", src: "note",
    def: "One part of something bigger.",
    syn: ["part", "slice", "bit"], ant: ["whole"],
    ex: "A receipt is a piece of paper that shows what you paid.",
    gap: "Would you like a ___ of cake?",
    he: "חתיכה, פיסה", note: "Teacher's pronunciation: pees. Sounds the same as peace (שלום)."
  },
  "strain": {
    w: "strain", pos: "verb", say: "STRAYN", src: "note",
    def: "To pour something through a tool with small holes, to separate liquid from solid parts.",
    syn: ["filter", "sieve"], ant: [],
    ex: "Strain the tea before you serve it.",
    gap: "Cook the pasta for ten minutes and then ___ it.",
    he: "לסנן", note: "Strain can also mean מאמץ, עומס."
  },
  "attention": {
    w: "attention", pos: "noun", say: "uh-TEN-shun", src: "note",
    def: "Watching, listening or thinking about something carefully.",
    syn: ["focus", "notice", "concentration"], ant: [],
    ex: "Good staff give attention to every customer.",
    gap: "Please pay ___ to the teacher.",
    he: "תשומת לב, קשב", note: "Teacher's pronunciation: ah-ten-shin"
  },
  "argue": {
    w: "argue", pos: "verb", say: "AR-gyoo", src: "note",
    def: "To speak angrily with someone because you don't agree.",
    syn: ["fight", "quarrel", "disagree"], ant: ["agree"],
    ex: "It is better to give a refund than to argue with a customer.",
    gap: "My brothers always ___ about who will drive.",
    he: "להתווכח, לריב", note: "Teacher's pronunciation: ar-gew"
  },
  "agree": {
    w: "agree", pos: "verb", say: "uh-GREE", src: "note",
    def: "To have the same opinion as someone.",
    syn: ["share an opinion", "think the same"], ant: ["disagree"],
    ex: "I agree with you. The coffee here is great.",
    gap: "You're right. I completely ___ with you.",
    he: "להסכים", note: "We say \"I agree\", not \"I am agree\"."
  },
  "disagree": {
    w: "disagree", pos: "verb", say: "dis-uh-GREE", src: "note",
    def: "To have a different opinion from someone.",
    syn: ["have a different opinion", "differ"], ant: ["agree"],
    ex: "I disagree. I think tips should be shared.",
    gap: "I like you, but I ___ with your opinion.",
    he: "לא להסכים"
  },
  "sixty": {
    w: "sixty", pos: "number", say: "SIKS-tee", src: "note",
    def: "The number 60.",
    syn: [], ant: [],
    ex: "The cafe has sixty seats.",
    gap: "There are ___ minutes in an hour.",
    he: "שישים (60)", note: "Teacher: 60 = sixty. Compare sixteen (16): six-TEEN."
  },
  "semester": {
    w: "semester", pos: "noun", say: "suh-MES-ter", src: "vocab",
    def: "One of the two parts of the university year.",
    syn: ["term", "half-year"], ant: [],
    ex: "This semester I am taking four courses.",
    gap: "The exams are at the end of the ___.",
    he: "סמסטר"
  },
  "dormitory": {
    w: "dormitory", pos: "noun", say: "DOR-muh-tor-ee", src: "vocab",
    def: "A building where students live.",
    syn: ["dorm", "student housing", "residence hall"], ant: [],
    ex: "Many students live in a dormitory near campus.",
    gap: "He shares a small room in the ___ with another student.",
    he: "מעונות"
  },
  "major": {
    w: "major", pos: "noun", say: "MAY-jer", src: "vocab",
    def: "The main subject you study at university.",
    syn: ["main subject", "specialization"], ant: ["minor"],
    ex: "Her major is marketing, but she also studies design.",
    gap: "She changed her ___ from biology to engineering.",
    he: "תחום לימוד ראשי, חוג ראשי"
  },
  "minor": {
    w: "minor", pos: "noun", say: "MY-ner", src: "vocab",
    def: "The second, smaller subject you study at university.",
    syn: ["second subject"], ant: ["major"],
    ex: "He chose psychology as his minor.",
    gap: "Her main subject is history, with a ___ in art.",
    he: "תחום לימוד משני, חוג משני"
  },
  "thesis": {
    w: "thesis", pos: "noun", say: "THEE-sis", src: "vocab",
    def: "A long piece of writing based on your own research, for a university degree.",
    syn: ["dissertation", "research paper"], ant: [],
    ex: "She is writing her thesis on consumer behavior.",
    gap: "He spent a year doing research for his ___.",
    he: "תזה, עבודת גמר"
  },
  "laboratory": {
    w: "laboratory", pos: "noun", say: "LAB-ruh-tor-ee", src: "vocab",
    def: "A room where scientists do tests and experiments.",
    syn: ["lab"], ant: [],
    ex: "We have a chemistry class in the laboratory today.",
    gap: "You must wear glasses and gloves in the chemistry ___.",
    he: "מעבדה"
  },
  "presentation": {
    w: "presentation", pos: "noun", say: "prez-un-TAY-shun", src: "vocab",
    def: "A talk in which you show and explain something to a group.",
    syn: ["talk", "slide show"], ant: [],
    ex: "Our group gave a presentation about the project.",
    gap: "I was nervous before I gave my ___ to the class.",
    he: "מצגת, פרזנטציה", note: "We say \"give a presentation\", not \"make\"."
  },
  "grade": {
    w: "grade", pos: "noun", say: "GRAYD", src: "vocab",
    def: "A number or letter that shows how good your work is.",
    syn: ["mark", "score"], ant: [],
    ex: "He got a high grade on the final exam.",
    gap: "She studied hard and got a good ___ in maths.",
    he: "ציון"
  },
  "exam": {
    w: "exam", pos: "noun", say: "ig-ZAM", src: "vocab",
    def: "An important test of what you know.",
    syn: ["test", "examination"], ant: [],
    ex: "The exam covers everything we learned this semester.",
    gap: "I can't go out tonight. I have an ___ tomorrow.",
    he: "מבחן, בחינה"
  },
  "library": {
    w: "library", pos: "noun", say: "LY-brair-ee", src: "vocab",
    def: "A place where you can read, study and borrow books.",
    syn: ["reading room"], ant: [],
    ex: "I study in the library because it is quiet.",
    gap: "I borrowed three books from the ___.",
    he: "ספרייה"
  },
  "professor": {
    w: "professor", pos: "noun", say: "pruh-FES-er", src: "vocab",
    def: "A senior teacher at a university.",
    syn: ["lecturer", "academic"], ant: ["student"],
    ex: "The professor explained the theory clearly.",
    gap: "The ___ answered questions after the lecture.",
    he: "פרופסור, מרצה"
  },
  "classmate": {
    w: "classmate", pos: "noun", say: "KLAS-mayt", src: "vocab",
    def: "A person who studies in the same class as you.",
    syn: ["fellow student"], ant: [],
    ex: "My classmate helped me understand the assignment.",
    gap: "I missed the lesson, so I asked a ___ for her notes.",
    he: "חבר/ה לכיתה"
  },
  "inventor": {
    w: "inventor", pos: "noun", say: "in-VEN-ter", src: "vocab",
    def: "A person who creates something that did not exist before.",
    syn: ["creator", "designer"], ant: [],
    ex: "James Dyson is a famous inventor known for his vacuum cleaners.",
    gap: "Thomas Edison was a famous ___.",
    he: "ממציא"
  },
  "vacuum-cleaner": {
    w: "vacuum cleaner", pos: "noun", say: "VAK-yoom KLEE-ner", src: "vocab",
    def: "An electric machine that sucks up dirt from the floor.",
    syn: ["hoover", "vacuum"], ant: [],
    ex: "Our new vacuum cleaner works much better than the old one.",
    gap: "The carpet is dirty. Where is the ___?",
    he: "שואב אבק"
  },
  "design": {
    w: "design", pos: "noun / verb", say: "dih-ZINE", src: "vocab",
    def: "The way something is planned and made; to plan how it will look and work.",
    syn: ["plan", "create", "layout"], ant: [],
    ex: "Good design makes a product easy to use.",
    gap: "I like the ___ of this chair. It is simple and modern.",
    he: "עיצוב; לעצב", note: "The 'g' is silent. Teacher's tip: designed for / made of / used for."
  },
  "challenge": {
    w: "challenge", pos: "noun", say: "CHAL-inj", src: "vocab",
    def: "Something difficult that tests your ability.",
    syn: ["difficult task", "test", "problem"], ant: [],
    ex: "Building this bridge was a huge engineering challenge.",
    gap: "Learning a new language is a big ___, but it is worth it.",
    he: "אתגר"
  },
  "solution": {
    w: "solution", pos: "noun", say: "suh-LOO-shun", src: "vocab",
    def: "The answer to a problem.",
    syn: ["answer", "fix"], ant: ["problem"],
    ex: "We finally found a solution to the problem.",
    gap: "We talked for hours, but we couldn't find a ___.",
    he: "פתרון"
  },
  "improve": {
    w: "improve", pos: "verb", say: "im-PROOV", src: "vocab",
    def: "To make something better, or to become better.",
    syn: ["make better", "upgrade", "develop"], ant: ["worsen"],
    ex: "He wanted to improve the design of the machine.",
    gap: "I practise every day to ___ my English.",
    he: "לשפר, להשתפר"
  },
  "failure": {
    w: "failure", pos: "noun", say: "FAYL-yer", src: "vocab",
    def: "When something does not succeed.",
    syn: ["lack of success", "defeat"], ant: ["success"],
    ex: "Failure is often part of the learning process.",
    gap: "The first test was a ___, but the second one worked.",
    he: "כישלון"
  },
  "attempt": {
    w: "attempt", pos: "noun / verb", say: "uh-TEMPT", src: "vocab",
    def: "The act of trying to do something.",
    syn: ["try", "effort", "go"], ant: [],
    ex: "After many attempts, the prototype finally worked.",
    gap: "He passed his driving test on the third ___.",
    he: "ניסיון; לנסות", note: "Attempt = a try. Experience = ניסיון חיים."
  },
  "efficient": {
    w: "efficient", pos: "adjective", say: "ih-FISH-unt", src: "vocab",
    def: "Working well without wasting time, money or energy.",
    syn: ["productive", "economical", "effective"], ant: ["wasteful", "inefficient"],
    ex: "This engine is more efficient than the previous model.",
    gap: "The new system is very ___ and saves us a lot of time.",
    he: "יעיל"
  },
  "powerful": {
    w: "powerful", pos: "adjective", say: "POW-er-ful", src: "vocab",
    def: "Having a lot of strength or force.",
    syn: ["strong", "mighty"], ant: ["weak"],
    ex: "The new motor is very powerful.",
    gap: "This car has a very ___ engine.",
    he: "חזק, עוצמתי"
  },
  "lightweight": {
    w: "lightweight", pos: "adjective", say: "LITE-wayt", src: "vocab",
    def: "Not heavy.",
    syn: ["light", "easy to carry"], ant: ["heavy"],
    ex: "The bicycle frame is strong but lightweight.",
    gap: "I need a ___ laptop that I can carry all day.",
    he: "קל משקל"
  },
  "durable": {
    w: "durable", pos: "adjective", say: "DUR-uh-bul", src: "vocab",
    def: "Strong and able to last a long time.",
    syn: ["long-lasting", "strong", "tough"], ant: ["fragile"],
    ex: "We need durable materials for outdoor use.",
    gap: "These boots are very ___. I have had them for ten years.",
    he: "עמיד"
  },
  "material": {
    w: "material", pos: "noun", say: "muh-TEER-ee-ul", src: "vocab",
    def: "What something is made of, like wood, metal or plastic.",
    syn: ["substance", "fabric"], ant: [],
    ex: "What material is this chair made of?",
    gap: "Wood is a natural ___.",
    he: "חומר"
  },
  "device": {
    w: "device", pos: "noun", say: "dih-VISE", src: "vocab",
    def: "A small machine or tool made for a special job.",
    syn: ["gadget", "tool", "instrument"], ant: [],
    ex: "This small device can measure temperature accurately.",
    gap: "A phone is a ___ that most people carry every day.",
    he: "מכשיר"
  },
  "engineer": {
    w: "engineer", pos: "noun", say: "en-juh-NEER", src: "vocab",
    def: "A person who designs and builds machines, roads, software and more.",
    syn: ["designer", "technical expert"], ant: [],
    ex: "An engineer must solve practical problems.",
    gap: "The ___ explained how the bridge was built.",
    he: "מהנדס"
  },
  "creative": {
    w: "creative", pos: "adjective", say: "kree-AY-tiv", src: "vocab",
    def: "Good at thinking of new and original things.",
    syn: ["imaginative", "original", "inventive"], ant: ["unimaginative"],
    ex: "She has a creative approach to problem-solving.",
    gap: "He is very ___: he paints, writes and makes music.",
    he: "יצירתי"
  },
  "idea": {
    w: "idea", pos: "noun", say: "eye-DEE-uh", src: "vocab",
    def: "A thought or a plan.",
    syn: ["thought", "suggestion", "plan"], ant: [],
    ex: "That is a brilliant idea for a new product.",
    gap: "I have a great ___ for your birthday party!",
    he: "רעיון"
  },
  "leadership": {
    w: "leadership", pos: "noun", say: "LEE-der-ship", src: "vocab",
    def: "The ability to guide and inspire a group of people.",
    syn: ["guidance", "direction", "management"], ant: [],
    ex: "Good leadership inspires people to do their best.",
    gap: "The team succeeded thanks to her strong ___.",
    he: "מנהיגות"
  },
  "manager": {
    w: "manager", pos: "noun", say: "MAN-ih-jer", src: "vocab",
    def: "The person who is in charge of workers or a business.",
    syn: ["boss", "supervisor", "head"], ant: ["employee"],
    ex: "Our manager holds a meeting every Monday.",
    gap: "I asked my ___ for a day off.",
    he: "מנהל/ת"
  },
  "team": {
    w: "team", pos: "noun", say: "TEEM", src: "vocab",
    def: "A group of people who work or play together.",
    syn: ["group", "crew", "squad"], ant: ["individual"],
    ex: "Our team finished the project ahead of schedule.",
    gap: "There are eleven players in a football ___.",
    he: "צוות, קבוצה"
  },
  "responsibility": {
    w: "responsibility", pos: "noun", say: "rih-spon-suh-BIL-ih-tee", src: "vocab",
    def: "Something that is your job or duty to deal with.",
    syn: ["duty", "obligation", "accountability"], ant: [],
    ex: "She took responsibility for the mistake.",
    gap: "Feeding the dog is my ___.",
    he: "אחריות"
  },
  "feedback": {
    w: "feedback", pos: "noun", say: "FEED-bak", src: "vocab",
    def: "Comments about how good or useful something is.",
    syn: ["comments", "response", "review"], ant: [],
    ex: "Customer feedback helps us improve the product.",
    gap: "My teacher gave me useful ___ on my essay.",
    he: "משוב", note: "Uncountable: some feedback, not \"feedbacks\"."
  },
  "launch": {
    w: "launch", pos: "verb / noun", say: "LAWNCH", src: "vocab",
    def: "To start selling something new, or to start a big project.",
    syn: ["release", "introduce", "start"], ant: ["cancel"],
    ex: "The company will launch the new product next month.",
    gap: "They plan to ___ the new app in January.",
    he: "להשיק; השקה"
  },
  "market": {
    w: "market", pos: "noun", say: "MAR-kit", src: "vocab",
    def: "The people who may buy a product; also a place where people buy and sell things.",
    syn: ["customers", "marketplace"], ant: [],
    ex: "We need to understand the market before launching.",
    gap: "There is a big ___ for electric cars.",
    he: "שוק"
  },
  "product": {
    w: "product", pos: "noun", say: "PROD-ukt", src: "vocab",
    def: "Something that is made to be sold.",
    syn: ["item", "goods", "merchandise"], ant: [],
    ex: "This product is popular with young customers.",
    gap: "The company's most popular ___ is a small camera.",
    he: "מוצר"
  },
  "quality": {
    w: "quality", pos: "noun", say: "KWOL-ih-tee", src: "vocab",
    def: "How good or bad something is.",
    syn: ["standard", "level", "excellence"], ant: ["quantity"],
    ex: "Quality is more important than quantity.",
    gap: "These shoes are expensive, but the ___ is excellent.",
    he: "איכות"
  },
  "meeting": {
    w: "meeting", pos: "noun", say: "MEE-ting", src: "vocab",
    def: "When people come together to talk about something, usually at work.",
    syn: ["discussion", "conference"], ant: [],
    ex: "The meeting lasted for two hours.",
    gap: "We have a ___ with the whole team at ten o'clock.",
    he: "פגישה, ישיבה"
  },
  "goal": {
    w: "goal", pos: "noun", say: "GOHL", src: "vocab",
    def: "Something you want to achieve.",
    syn: ["aim", "target", "objective"], ant: [],
    ex: "Our goal is to increase sales this year.",
    gap: "My ___ is to speak English fluently.",
    he: "מטרה, יעד"
  },
  "strategy": {
    w: "strategy", pos: "noun", say: "STRAT-uh-jee", src: "vocab",
    def: "A plan for reaching something you want.",
    syn: ["plan", "approach", "method"], ant: [],
    ex: "The company changed its marketing strategy.",
    gap: "We need a new ___ to win more customers.",
    he: "אסטרטגיה"
  },
  "budget": {
    w: "budget", pos: "noun", say: "BUJ-it", src: "vocab",
    def: "The amount of money you plan to spend.",
    syn: ["funds", "spending plan"], ant: [],
    ex: "We have a limited budget for this project.",
    gap: "We can't stay at that hotel. It's over our ___.",
    he: "תקציב"
  },
  "hire": {
    w: "hire", pos: "verb", say: "HY-er", src: "vocab",
    def: "To give someone a job.",
    syn: ["employ", "recruit", "take on"], ant: ["fire"],
    ex: "They plan to hire two new engineers.",
    gap: "The cafe wants to ___ another barista for the summer.",
    he: "להעסיק, לגייס לעבודה"
  },
  "employee": {
    w: "employee", pos: "noun", say: "em-PLOY-ee", src: "vocab",
    def: "A person who is paid to work for a company.",
    syn: ["worker", "staff member"], ant: ["employer"],
    ex: "Every employee received a bonus this year.",
    gap: "The company gave each ___ a new laptop.",
    he: "עובד/ת", note: "Employee = עובד. Employer = מעסיק."
  },
  "success": {
    w: "success", pos: "noun", say: "suk-SES", src: "vocab",
    def: "When you achieve what you wanted.",
    syn: ["achievement", "triumph", "win"], ant: ["failure"],
    ex: "The launch was a great success.",
    gap: "The party was a big ___. Everyone had fun.",
    he: "הצלחה"
  },
  "safety": {
    w: "safety", pos: "noun", say: "SAYF-tee", src: "vocab",
    def: "Being protected from danger.",
    syn: ["security", "protection"], ant: ["danger"],
    ex: "Safety is our top priority at work.",
    gap: "For your ___, please wear a seat belt.",
    he: "בטיחות"
  },
  "airline": {
    w: "airline", pos: "noun", say: "AIR-line", src: "note",
    def: "A company that takes people to places by plane.",
    syn: ["air carrier"], ant: [],
    ex: "Which airline are you flying with tomorrow?",
    gap: "The ___ lost my suitcase on the flight to Rome.",
    he: "חברת תעופה"
  },
  "kindergarten": {
    w: "kindergarten", pos: "noun", say: "KIN-der-gar-tun", src: "vocab",
    def: "A school for young children, usually around age five.",
    syn: ["preschool", "nursery school"], ant: [],
    ex: "Children usually start kindergarten at age five.",
    gap: "My son is four, and he loves his teacher at ___.",
    he: "גן ילדים"
  },
  "cultural": {
    w: "cultural", pos: "adjective", say: "KUL-cher-ul", src: "vocab",
    def: "Connected to the traditions, art and way of life of a group of people.",
    syn: ["traditional", "social"], ant: [],
    ex: "It is an important cultural festival in our country.",
    gap: "There are big ___ differences between Japan and Israel.",
    he: "תרבותי"
  },
  "harsh": {
    w: "harsh", pos: "adjective", say: "HARSH", src: "vocab",
    def: "Unkind, severe or very hard.",
    syn: ["severe", "cruel", "strict"], ant: ["gentle", "kind"],
    ex: "His harsh words hurt her feelings.",
    gap: "The winter in Finland is long and ___.",
    he: "נוקשה, קשה, מחמיר"
  },
  "discouraging": {
    w: "discouraging", pos: "adjective", say: "dis-KUR-ij-ing", src: "vocab",
    def: "Making you feel less confident or less hopeful.",
    syn: ["demoralizing", "disheartening"], ant: ["encouraging"],
    ex: "The initial feedback was quite discouraging.",
    gap: "It is ___ to work so hard and see no results.",
    he: "מייאש, מרפה ידיים"
  },
  "reduce": {
    w: "reduce", pos: "verb", say: "rih-DOOS", src: "vocab",
    def: "To make something smaller or less.",
    syn: ["decrease", "cut", "lower"], ant: ["increase"],
    ex: "We are focused on reducing our daily expenses.",
    gap: "Exercise can help to ___ stress.",
    he: "להפחית, לצמצם"
  },
  "state": {
    w: "state", pos: "noun", say: "STAYT", src: "vocab",
    def: "The condition that someone or something is in.",
    syn: ["condition", "situation"], ant: [],
    ex: "He was in a calm state of mind during the exam.",
    gap: "After the storm, the house was in a terrible ___.",
    he: "מצב (וגם: מדינה)", note: "Teacher: \"What state are you in?\""
  },
  "neighborhood": {
    w: "neighborhood", pos: "noun", say: "NAY-ber-hood", src: "vocab",
    def: "One area of a city, and the people who live there.",
    syn: ["area", "district", "community"], ant: [],
    ex: "Our neighborhood is quiet and friendly.",
    gap: "There is a new playground in our ___.",
    he: "שכונה"
  },
  "suburb": {
    w: "suburb", pos: "noun", say: "SUB-urb", src: "vocab",
    def: "An area where people live outside the center of a city.",
    syn: ["outskirts", "residential area"], ant: ["city center"],
    ex: "They live in a suburb outside the city.",
    gap: "They moved from the city center to a quiet ___.",
    he: "פרבר"
  },
  "downtown": {
    w: "downtown", pos: "noun / adverb", say: "down-TOWN", src: "vocab",
    def: "The central business part of a city.",
    syn: ["city center", "town center"], ant: ["suburbs"],
    ex: "We went shopping downtown yesterday.",
    gap: "The big stores and offices are ___.",
    he: "מרכז העיר", note: "We say \"go downtown\", without \"to\"."
  },
  "traffic": {
    w: "traffic", pos: "noun", say: "TRAF-ik", src: "vocab",
    def: "All the cars and other vehicles on the road.",
    syn: ["cars on the road", "congestion"], ant: [],
    ex: "There is a lot of traffic in the morning.",
    gap: "I was late because of the ___ on the highway.",
    he: "תנועה, פקקים", note: "Uncountable: a lot of traffic, not \"traffics\"."
  },
  "crowded": {
    w: "crowded", pos: "adjective", say: "KROW-did", src: "vocab",
    def: "Full of people.",
    syn: ["packed", "full", "busy"], ant: ["empty"],
    ex: "The market was very crowded on Friday.",
    gap: "The bus was so ___ that I couldn't sit down.",
    he: "צפוף, עמוס"
  },
  "quiet": {
    w: "quiet", pos: "adjective", say: "KWY-ut", src: "vocab",
    def: "With very little noise.",
    syn: ["silent", "calm", "peaceful"], ant: ["noisy", "loud"],
    ex: "I prefer living in a quiet area.",
    gap: "Please be ___. The baby is sleeping.",
    he: "שקט", note: "Don't mix up quiet (KWY-ut) and quite (KWYT = למדי)."
  },
  "noisy": {
    w: "noisy", pos: "adjective", say: "NOY-zee", src: "vocab",
    def: "Making a lot of sound.",
    syn: ["loud", "rowdy"], ant: ["quiet"],
    ex: "The street near our house is noisy at night.",
    gap: "I can't study here. It's too ___.",
    he: "רועש"
  },
  "park": {
    w: "park", pos: "noun", say: "PARK", src: "vocab",
    def: "A green public place where people walk, rest and play.",
    syn: ["public garden", "green space"], ant: [],
    ex: "Children play in the park after school.",
    gap: "Let's have a picnic in the ___.",
    he: "פארק, גן ציבורי"
  },
  "bridge": {
    w: "bridge", pos: "noun", say: "BRIJ", src: "vocab",
    def: "Something built over a river or road so people can cross it.",
    syn: ["crossing", "overpass"], ant: [],
    ex: "We crossed the bridge to get to the other side of the river.",
    gap: "The ___ over the river is closed, so we need another way.",
    he: "גשר"
  },
  "building": {
    w: "building", pos: "noun", say: "BIL-ding", src: "vocab",
    def: "A structure with walls and a roof, like a house or an office.",
    syn: ["structure", "block"], ant: [],
    ex: "That tall building is an office tower.",
    gap: "There are ten floors in this ___.",
    he: "בניין"
  },
  "apartment": {
    w: "apartment", pos: "noun", say: "uh-PART-munt", src: "vocab",
    def: "A set of rooms for living in, inside a bigger building.",
    syn: ["flat", "unit", "home"], ant: [],
    ex: "She rents a small apartment near the university.",
    gap: "Our ___ is on the third floor.",
    he: "דירה"
  },
  "street": {
    w: "street", pos: "noun", say: "STREET", src: "vocab",
    def: "A road in a city or town with houses or shops.",
    syn: ["road", "avenue"], ant: [],
    ex: "Our street has many trees.",
    gap: "Look both ways before you cross the ___.",
    he: "רחוב", note: "Teacher's tip: on the street, in the city, at the corner."
  },
  "corner": {
    w: "corner", pos: "noun", say: "KOR-ner", src: "vocab",
    def: "The place where two streets or two sides meet.",
    syn: ["angle", "junction"], ant: [],
    ex: "The bakery is on the corner of the street.",
    gap: "Turn left at the next ___.",
    he: "פינה"
  },
  "opposite": {
    w: "opposite", pos: "preposition", say: "OP-uh-zit", src: "vocab",
    def: "On the other side, facing something.",
    syn: ["across from", "facing"], ant: ["next to"],
    ex: "The bank is opposite the post office.",
    gap: "The school is ___ the park, on the other side of the road.",
    he: "מול", note: "Opposite can also mean הפוך, ההפך."
  },
  "near": {
    w: "near", pos: "preposition", say: "NEER", src: "vocab",
    def: "Not far away from something.",
    syn: ["close to", "by", "next to"], ant: ["far from"],
    ex: "There is a supermarket near our house.",
    gap: "I walk to work because I live ___ the office.",
    he: "קרוב ל־, ליד", note: "We say \"near our house\", not \"near to\"."
  },
  "far": {
    w: "far", pos: "adjective / adverb", say: "FAR", src: "vocab",
    def: "A long way away.",
    syn: ["distant", "a long way"], ant: ["near", "close"],
    ex: "The airport is far from the city center.",
    gap: "I can't walk there. It's too ___.",
    he: "רחוק"
  },
  "distance": {
    w: "distance", pos: "noun", say: "DIS-tunss", src: "vocab",
    def: "How much space there is between two places.",
    syn: ["space", "length", "gap"], ant: [],
    ex: "What is the distance between the two cities?",
    gap: "The ___ from my house to the beach is two kilometers.",
    he: "מרחק"
  },
  "convenient": {
    w: "convenient", pos: "adjective", say: "kun-VEEN-yunt", src: "vocab",
    def: "Easy to use or easy to get to, so it saves you time.",
    syn: ["handy", "easy", "practical"], ant: ["inconvenient"],
    ex: "Living near work is very convenient.",
    gap: "Online shopping is ___ because you don't have to leave home.",
    he: "נוח (קל ונגיש)", note: "Convenient = saves time. Comfortable = נוח לגוף."
  },
  "public-transport": {
    w: "public transport", pos: "noun phrase", say: "PUB-lik TRANS-port", src: "vocab",
    def: "Buses, trains and trams that everyone can use.",
    syn: ["public transportation", "mass transit"], ant: ["private car"],
    ex: "Public transport in this city is cheap and reliable.",
    gap: "I don't have a car, so I use ___.",
    he: "תחבורה ציבורית"
  },
  "pedestrian": {
    w: "pedestrian", pos: "noun", say: "puh-DES-tree-un", src: "vocab",
    def: "A person who is walking, not driving.",
    syn: ["walker", "person on foot"], ant: ["driver"],
    ex: "Pedestrians should cross at the crosswalk.",
    gap: "The driver stopped to let a ___ cross the road.",
    he: "הולך רגל"
  },
  "crosswalk": {
    w: "crosswalk", pos: "noun", say: "KROSS-wawk", src: "vocab",
    def: "The marked place where people can walk safely across a road.",
    syn: ["pedestrian crossing", "zebra crossing"], ant: [],
    ex: "Use the crosswalk to cross the road safely.",
    gap: "Cars must stop when people are on the ___.",
    he: "מעבר חצייה", note: "The 'l' in walk is silent."
  },
  "kosher": {
    w: "kosher", pos: "adjective", say: "KOH-sher", src: "vocab",
    def: "Prepared according to Jewish food laws.",
    syn: ["following Jewish food laws"], ant: ["non-kosher"],
    ex: "This restaurant serves only kosher food.",
    gap: "My grandparents only eat at ___ restaurants.",
    he: "כשר"
  },
  "tradition": {
    w: "tradition", pos: "noun", say: "truh-DISH-un", src: "vocab",
    def: "Something a family or group has done for many years.",
    syn: ["custom", "ritual"], ant: [],
    ex: "It is a family tradition to eat together on Friday.",
    gap: "Lighting candles together is a ___ in our family.",
    he: "מסורת"
  },
  "celebration": {
    w: "celebration", pos: "noun", say: "sel-uh-BRAY-shun", src: "vocab",
    def: "A party or special event for a happy occasion.",
    syn: ["party", "festivity"], ant: [],
    ex: "We had a big celebration for her birthday.",
    gap: "We had a big ___ when my sister finished university.",
    he: "חגיגה"
  },
  "relative": {
    w: "relative", pos: "noun", say: "REL-uh-tiv", src: "vocab",
    def: "A person in your family.",
    syn: ["family member", "relation"], ant: ["stranger"],
    ex: "Many relatives came to the wedding.",
    gap: "I have a ___ in Canada: my mother's uncle.",
    he: "קרוב משפחה"
  },
  "cousin": {
    w: "cousin", pos: "noun", say: "KUZ-un", src: "vocab",
    def: "The child of your aunt or uncle.",
    syn: ["aunt's or uncle's child"], ant: [],
    ex: "My cousin lives in Greece.",
    gap: "My ___ and I are the same age. Her mother is my aunt.",
    he: "בן דוד / בת דודה"
  },
  "niece": {
    w: "niece", pos: "noun", say: "NEES", src: "vocab",
    def: "The daughter of your brother or sister.",
    syn: ["your sibling's daughter"], ant: ["nephew"],
    ex: "My niece is five years old.",
    gap: "My sister had a baby girl, so now I have a ___.",
    he: "אחיינית"
  },
  "nephew": {
    w: "nephew", pos: "noun", say: "NEF-yoo", src: "vocab",
    def: "The son of your brother or sister.",
    syn: ["your sibling's son"], ant: ["niece"],
    ex: "My nephew started school this year.",
    gap: "My brother's son is my ___.",
    he: "אחיין"
  },
  "wedding": {
    w: "wedding", pos: "noun", say: "WED-ing", src: "vocab",
    def: "The event where two people get married.",
    syn: ["marriage ceremony"], ant: ["divorce"],
    ex: "Their wedding was beautiful.",
    gap: "The bride wore a white dress at her ___.",
    he: "חתונה"
  },
  "anniversary": {
    w: "anniversary", pos: "noun", say: "an-uh-VUR-suh-ree", src: "vocab",
    def: "The date when something important happened in an earlier year.",
    syn: ["yearly celebration"], ant: [],
    ex: "They celebrated their tenth anniversary.",
    gap: "My parents got married 30 years ago. Today is their ___.",
    he: "יום נישואין, יום שנה", note: "Birthday = יום הולדת. Anniversary = of a wedding or event."
  },
  "recipe": {
    w: "recipe", pos: "noun", say: "RES-uh-pee", src: "vocab",
    def: "Instructions for how to cook something.",
    syn: ["cooking instructions"], ant: [],
    ex: "This recipe comes from my grandmother.",
    gap: "This cake is great! Can you give me the ___?",
    he: "מתכון", note: "3 parts: RES-uh-pee"
  },
  "ingredient": {
    w: "ingredient", pos: "noun", say: "in-GREE-dee-unt", src: "vocab",
    def: "One of the foods you use to make a dish.",
    syn: ["component", "item"], ant: [],
    ex: "Fresh ingredients make the dish tastier.",
    gap: "Flour is the main ___ in bread.",
    he: "מרכיב"
  },
  "dish": {
    w: "dish", pos: "noun", say: "DISH", src: "vocab",
    def: "Food prepared in a certain way as part of a meal.",
    syn: ["meal", "course", "plate"], ant: [],
    ex: "This dish is typical of Greek cuisine.",
    gap: "My favorite Italian ___ is lasagna.",
    he: "מנה, תבשיל"
  },
  "cuisine": {
    w: "cuisine", pos: "noun", say: "kwih-ZEEN", src: "vocab",
    def: "The style of cooking of a country or region.",
    syn: ["cooking style", "food"], ant: [],
    ex: "I love Mediterranean cuisine.",
    gap: "Thai ___ is often very spicy.",
    he: "מטבח, סגנון בישול", note: "Cuisine = סגנון בישול. Kitchen = המטבח בבית."
  },
  "tavern": {
    w: "tavern", pos: "noun", say: "TAV-ern", src: "vocab",
    def: "A simple place that serves food and drink.",
    syn: ["taverna", "inn", "pub"], ant: [],
    ex: "We ate at a small tavern by the sea.",
    gap: "In the Greek village, we had fish and wine at a little ___.",
    he: "טברנה"
  },
  "hospitality": {
    w: "hospitality", pos: "noun", say: "hos-pih-TAL-ih-tee", src: "vocab",
    def: "Being friendly and generous to guests.",
    syn: ["warm welcome", "friendliness"], ant: ["unfriendliness"],
    ex: "Greek hospitality is famous around the world.",
    gap: "Thank you for your ___. We felt at home!",
    he: "הכנסת אורחים, אירוח"
  },
  "cosmetic": {
    w: "cosmetic", pos: "adjective", say: "koz-MET-ik", src: "vocab",
    def: "Meant to make your face or body look better.",
    syn: ["beauty-related", "aesthetic"], ant: ["medical"],
    ex: "She works in a cosmetic clinic.",
    gap: "The treatment is only ___. It is not for health reasons.",
    he: "קוסמטי"
  },
  "procedure": {
    w: "procedure", pos: "noun", say: "pruh-SEE-jer", src: "vocab",
    def: "A set of steps for doing something, often a medical treatment.",
    syn: ["process", "operation", "treatment"], ant: [],
    ex: "The procedure takes about an hour.",
    gap: "The doctor explained every step of the ___.",
    he: "הליך, פרוצדורה"
  },
  "surgery": {
    w: "surgery", pos: "noun", say: "SUR-juh-ree", src: "vocab",
    def: "Medical treatment in which a doctor cuts open the body.",
    syn: ["operation"], ant: [],
    ex: "He had surgery on his knee.",
    gap: "After the accident, she needed ___ on her leg.",
    he: "ניתוח"
  },
  "recovery": {
    w: "recovery", pos: "noun", say: "rih-KUV-er-ee", src: "vocab",
    def: "Getting healthy again after an illness or injury.",
    syn: ["healing", "getting better"], ant: ["decline"],
    ex: "Her recovery after the operation was quick.",
    gap: "The doctor said the ___ will take six weeks.",
    he: "החלמה"
  },
  "appearance": {
    w: "appearance", pos: "noun", say: "uh-PEER-unss", src: "vocab",
    def: "The way someone or something looks.",
    syn: ["look", "looks", "image"], ant: [],
    ex: "She cares a lot about her appearance.",
    gap: "He changed his ___: new clothes and a new haircut.",
    he: "מראה, הופעה חיצונית"
  },
  "natural": {
    w: "natural", pos: "adjective", say: "NACH-er-ul", src: "vocab",
    def: "Coming from nature; not made or changed by people.",
    syn: ["real", "organic", "pure"], ant: ["artificial", "fake"],
    ex: "She prefers a natural look.",
    gap: "This juice is 100% ___, with no added sugar.",
    he: "טבעי"
  },
  "treatment": {
    w: "treatment", pos: "noun", say: "TREET-munt", src: "vocab",
    def: "Something a doctor or specialist does to help or heal you.",
    syn: ["therapy", "care"], ant: [],
    ex: "The treatment improved her skin.",
    gap: "The doctor suggested a new ___ for his back pain.",
    he: "טיפול"
  },
  "clinic": {
    w: "clinic", pos: "noun", say: "KLIN-ik", src: "vocab",
    def: "A place where people get medical care, smaller than a hospital.",
    syn: ["medical center", "doctor's office"], ant: [],
    ex: "The clinic is open until eight in the evening.",
    gap: "She made an appointment with a doctor at the ___.",
    he: "מרפאה"
  },
  "critical": {
    w: "critical", pos: "adjective", say: "KRIT-ih-kul", src: "vocab",
    def: "Thinking carefully about whether something is true or good.",
    syn: ["questioning", "careful", "skeptical"], ant: ["trusting"],
    ex: "You should be more critical of the claims you see online.",
    gap: "Be ___ of what you read online. Not everything is true.",
    he: "ביקורתי; קריטי", note: "Critical can also mean very important (קריטי)."
  },
  "advertise": {
    w: "advertise", pos: "verb", say: "AD-ver-tize", src: "vocab",
    def: "To tell people about a product so they will buy it.",
    syn: ["promote", "market"], ant: [],
    ex: "Companies advertise their products on social media to attract younger customers.",
    gap: "Many brands ___ their products on TV.",
    he: "לפרסם (מוצר)", note: "Advertise = לפרסם מוצר. Post = לפרסם פוסט."
  },
  "catch": {
    w: "catch", pos: "verb", say: "KACH", src: "vocab",
    def: "To get hold of something that is moving.",
    syn: ["grab", "seize"], ant: ["drop", "throw"],
    ex: "He caught the ball with one hand.",
    gap: "I will throw the ball and you ___ it.",
    he: "לתפוס", note: "Teacher: caught (KAWT) = catch in the past"
  },
  "ad": {
    w: "ad", pos: "noun", say: "AD", src: "vocab",
    def: "A picture, video or text that tries to sell you something.",
    syn: ["advertisement", "commercial", "advert"], ant: [],
    ex: "I saw an interesting ad for a new language app.",
    gap: "I saw a funny ___ for a new phone on TV.",
    he: "מודעה, פרסומת", note: "Sounds like \"add\". Short for advertisement."
  },
  "suspiciously": {
    w: "suspiciously", pos: "adverb", say: "suh-SPISH-us-lee", src: "vocab",
    def: "In a way that makes you think something is wrong.",
    syn: ["strangely", "questionably"], ant: ["innocently"],
    ex: "The timing of his arrival seemed suspiciously convenient.",
    gap: "The house was ___ quiet, so I went to check on the children.",
    he: "באופן מחשיד"
  },
  "workout-plan": {
    w: "workout plan", pos: "noun phrase", say: "WURK-owt plan", src: "vocab",
    def: "A list of exercises to do and when to do them.",
    syn: ["training program", "exercise plan"], ant: [],
    ex: "The trainer created a personalized workout plan for me.",
    gap: "My ___ includes running twice a week.",
    he: "תוכנית אימונים"
  },
  "level-of-fitness": {
    w: "level of fitness", pos: "noun phrase", say: "LEV-ul uv FIT-nus", src: "vocab",
    def: "How strong and healthy your body is.",
    syn: ["physical condition", "shape"], ant: [],
    ex: "You can adjust each exercise to match your level of fitness.",
    gap: "Choose exercises that match your ___.",
    he: "רמת כושר"
  },
  "lay-down": {
    w: "lay down", pos: "verb (past of lie down)", say: "lay DOWN", src: "vocab",
    def: "Put your body flat, for example on a bed, to rest (past).",
    syn: ["stretched out", "rested"], ant: ["got up", "stood up"],
    ex: "I lay down on the couch for a quick nap.",
    gap: "I was so tired that I ___ and fell asleep.",
    he: "נשכבתי / נשכב (עבר של lie down)", note: "The present form is lie down (לשכב): \"I want to lie down.\" In everyday speech many people say \"lay down\" for both."
  },
  "cast": {
    w: "cast", pos: "noun", say: "KAST", src: "note",
    def: "A hard cover that protects a broken bone while it heals.",
    syn: ["plaster cast"], ant: [],
    ex: "The doctor put a cast on his arm after the accident.",
    gap: "She broke her leg and had a ___ for six weeks.",
    he: "גבס"
  },
  "hear-of": {
    w: "hear of", pos: "phrasal verb", say: "HEER uv", src: "vocab",
    def: "To know that someone or something exists.",
    syn: ["know about", "be aware of"], ant: [],
    ex: "I had never heard of that restaurant before today.",
    gap: "Did you ever ___ a singer called Adele?",
    he: "לשמוע על, להכיר"
  },
  "recommendation": {
    w: "recommendation", pos: "noun", say: "rek-uh-men-DAY-shun", src: "vocab",
    def: "Advice about what is good or what to choose.",
    syn: ["suggestion", "advice", "tip"], ant: [],
    ex: "I decided to try the restaurant based on my friend's recommendation.",
    gap: "I need a good book. Do you have a ___?",
    he: "המלצה"
  },
  "recommend": {
    w: "recommend", pos: "verb", say: "rek-uh-MEND", src: "vocab",
    def: "To say that something is good and that someone should try it.",
    syn: ["suggest", "advise"], ant: ["warn against"],
    ex: "I am recommending this book to everyone in our study group.",
    gap: "Can you ___ a good restaurant near here?",
    he: "להמליץ", note: "Teacher's pronunciation: recommending = reh-kom-mend-ding"
  },
  "personalized": {
    w: "personalized", pos: "adjective", say: "PUR-suh-nuh-lyzd", src: "vocab",
    def: "Designed or changed for one specific person.",
    syn: ["customized", "tailored", "individual"], ant: ["general", "standard"],
    ex: "The app gives you a personalized study plan.",
    gap: "She got a ___ mug with her name on it.",
    he: "מותאם אישית"
  },
  "implement": {
    w: "implement", pos: "verb", say: "IM-pluh-ment", src: "vocab",
    def: "To put a plan or system into action.",
    syn: ["carry out", "put into practice", "apply"], ant: [],
    ex: "It took months to implement the new policy.",
    gap: "The plan is good. Now we need to ___ it.",
    he: "ליישם, להוציא לפועל"
  },
  "daunting": {
    w: "daunting", pos: "adjective", say: "DAWN-ting", src: "vocab",
    def: "Seeming difficult and a little frightening.",
    syn: ["intimidating", "scary", "overwhelming"], ant: ["easy", "encouraging"],
    ex: "The task seemed daunting at first, but we did it together.",
    gap: "Moving to a new country alone can be ___.",
    he: "מרתיע, מאיים", note: "Teacher: daunting = scared / nervous"
  },
  "cash-flow": {
    w: "cash flow", pos: "noun", say: "KASH floh", src: "vocab",
    def: "The movement of money in and out of a business.",
    syn: ["flow of money"], ant: [],
    ex: "The company struggled with cash flow because customers paid late.",
    gap: "The shop sells a lot, but it has ___ problems because customers pay late.",
    he: "תזרים מזומנים"
  },
  "loan": {
    w: "loan", pos: "noun", say: "LOHN", src: "vocab",
    def: "Money that is borrowed and must be paid back.",
    syn: ["credit", "borrowed money"], ant: ["gift"],
    ex: "She decided to take out a loan to open a cafe.",
    gap: "They took a ___ from the bank to buy a house.",
    he: "הלוואה"
  },
  "six-pack": {
    w: "six-pack", pos: "noun", say: "SIKS-pak", src: "vocab",
    def: "Stomach muscles that you can clearly see.",
    syn: ["visible abs", "toned stomach"], ant: [],
    ex: "He finally got a six-pack after a year of training.",
    gap: "He goes to the gym every day because he wants a ___.",
    he: "קוביות בבטן"
  },
  "insole": {
    w: "insole", pos: "noun", say: "IN-sohl", src: "vocab",
    def: "A soft pad inside a shoe, for comfort or extra height.",
    syn: ["shoe pad", "inner sole"], ant: [],
    ex: "She bought insoles because her feet hurt.",
    gap: "My shoes are more comfortable with a soft ___ inside.",
    he: "מדרס, רפידה לנעל"
  },
  "manipulative": {
    w: "manipulative", pos: "adjective", say: "muh-NIP-yuh-luh-tiv", src: "vocab",
    def: "Trying to control or influence someone in an unfair way.",
    syn: ["controlling", "scheming"], ant: ["honest", "sincere"],
    ex: "The ad was manipulative because it used people's fears.",
    gap: "He makes you feel guilty to get what he wants. He is very ___.",
    he: "מניפולטיבי"
  },
  "ethical": {
    w: "ethical", pos: "adjective", say: "ETH-ih-kul", src: "vocab",
    def: "Morally right or acceptable.",
    syn: ["moral", "fair", "right"], ant: ["unethical", "wrong"],
    ex: "Is it ethical for AI to show ads?",
    gap: "It is not ___ to sell people's private information.",
    he: "אתי, מוסרי", note: "Teacher's pronunciation: eth-thee-kil"
  },
  "misleading": {
    w: "misleading", pos: "adjective", say: "mis-LEE-ding", src: "vocab",
    def: "Giving a false idea.",
    syn: ["deceptive", "confusing", "false"], ant: ["honest", "clear"],
    ex: "The misleading ad made customers believe the product was free.",
    gap: "The title of the article was ___. The story was about something else.",
    he: "מטעה"
  },
  "specific": {
    w: "specific", pos: "adjective", say: "spuh-SIF-ik", src: "note",
    def: "Exact and clear; about one particular thing.",
    syn: ["particular", "exact", "precise"], ant: ["general", "vague"],
    ex: "Ask the AI a specific question to get a better answer.",
    gap: "Can you be more ___? What exactly do you need?",
    he: "ספציפי, מסוים", note: "Teacher's pronunciation: speh-sif-fik"
  },
  "assistant": {
    w: "assistant", pos: "noun", say: "uh-SIS-tunt", src: "note",
    def: "A person or a tool that helps you do things.",
    syn: ["helper", "aide"], ant: ["boss"],
    ex: "What AI assistants have you used so far?",
    gap: "The manager asked her ___ to book a flight.",
    he: "עוזר/ת", note: "Teacher's pronunciation: ah-sis-tints (plural)"
  },
  "company": {
    w: "company", pos: "noun", say: "KUM-puh-nee", src: "note",
    def: "A business that makes or sells things.",
    syn: ["business", "firm"], ant: [],
    ex: "Is it okay for companies to use AI to sell products?",
    gap: "She works for a big software ___.",
    he: "חברה (עסקית)", note: "Teacher's pronunciation: companies = kum-pin-nees"
  },
  "financial": {
    w: "financial", pos: "adjective", say: "fy-NAN-shul", src: "note",
    def: "Connected to money.",
    syn: ["monetary", "economic"], ant: [],
    ex: "Would you trust AI to give you financial advice?",
    gap: "The bank gave us ___ advice about buying a house.",
    he: "פיננסי, כספי", note: "Teacher's pronunciation: fy-nan-shil"
  },
  "borrow": {
    w: "borrow", pos: "verb", say: "BOR-oh", src: "note",
    def: "To take something and give it back later.",
    syn: ["take for a while"], ant: ["lend"],
    ex: "Can I borrow your pen for a minute?",
    gap: "I forgot my umbrella. Can I ___ yours?",
    he: "לשאול, ללוות", note: "Teacher: borrow = take something but you need to give it back. Lend = להשאיל."
  },
  "physiotherapy": {
    w: "physiotherapy", pos: "noun", say: "fiz-ee-oh-THER-uh-pee", src: "note",
    def: "Treatment that uses exercise and movement to help your body heal.",
    syn: ["physical therapy", "rehab"], ant: [],
    ex: "After the cast came off, I started physiotherapy.",
    gap: "He does ___ twice a week to make his knee stronger.",
    he: "פיזיותרפיה"
  },
  "clothing": {
    w: "clothing", pos: "noun", say: "KLOH-thing", src: "note",
    def: "The things that people wear.",
    syn: ["clothes", "garments"], ant: [],
    ex: "Clothing is advertised a lot online.",
    gap: "This shop sells warm winter ___.",
    he: "ביגוד, בגדים"
  }
};

window.LESSONS = [
  {
    id: "finding-your-ikigai",
    title: "Finding Your Ikigai",
    date: "2026-11-09",
    words: [
      "purpose", "mission", "passion", "joy", "vocation", "strength", "profession", "balance",
      "achieve", "excitement", "exact", "path", "provide", "afford", "career", "colleagues",
      "insurance-company", "ceramics", "architecture", "protractor", "graph", "concept", "sketch",
      "practised", "fifteen", "fifty"
    ]
  },
  {
    id: "relationship-signals",
    title: "Relationship Signals",
    date: "2026-11-12",
    words: [
      "red-flag", "green-flag", "stubborn", "defensive", "clingy", "procrastination", "direct",
      "temper", "delusional", "understanding", "generous", "open-minded", "criticize", "signal",
      "qualities", "loyal", "good-listener", "notice", "make-a-good-impression", "jealous",
      "make-fun-of", "boundaries"
    ]
  },
  {
    id: "workplace-scams",
    title: "Workplace Scams and Red Flags",
    date: "2026-11-12",
    words: [
      "compensation", "tough-luck", "mental-health-day", "trade", "talent", "office-committee",
      "ulterior-motive", "morale", "subjective-opinion", "mind-game", "mention", "cliche", "cough",
      "plumber", "two-faced", "satisfaction", "deceive", "laugh"
    ]
  },
  {
    id: "side-hustle-ideas",
    title: "Side Hustle Ideas for Students",
    date: "2026-11-19",
    words: [
      "side-hustle", "social-media", "post", "owner", "customer", "mess", "package", "thrift-shop",
      "take-care-of", "adore", "cute", "certificate", "insurance", "earn", "flexible", "exhaustion",
      "receive", "bought", "practice", "delivery-person", "council", "throw-up", "internship",
      "tutor", "barista"
    ]
  },
  {
    id: "dreams-and-ambitions",
    title: "Dreams and Ambitions of an Engineering Student",
    date: "2026-11-24",
    words: [
      "ambitious", "determined", "curious", "innovative", "practical", "motivated", "demanding",
      "rewarding", "ambition", "civil-engineer", "mechanical-engineer", "renewable-energy",
      "wind-turbine", "prototype", "internship", "masters-degree", "reliable", "fascinated",
      "give-up", "inspire", "tutor", "graduate", "medicine", "pm", "rubber-boat", "introduction",
      "basics", "degree", "repair", "course", "competition", "machine", "lecture"
    ]
  },
  {
    id: "ordering-coffee",
    title: "Ordering Coffee: Working in a Cafe",
    date: "2026-11-27",
    words: [
      "barista", "tip", "shift", "rush-hour", "takeaway", "solve", "statistics", "receipt",
      "allergy", "complaint", "refund", "stray-cat", "look-after", "container", "manners", "touch",
      "should", "texture", "smooth", "tongue", "tasty", "technique", "espresso", "latte", "menu",
      "order", "customer-service", "period", "piece", "strain", "attention", "argue", "agree",
      "disagree", "sixty", "customer", "ingredient"
    ]
  },
  {
    id: "university-life",
    title: "University Life",
    date: "2026-11-29",
    words: [
      "lecture", "seminar", "tutor", "deadline", "assignment", "campus", "tuition-fees",
      "scholarship", "graduate", "procrastination", "plagiarism", "revision", "extracurricular",
      "networking", "burnout", "accommodation", "privacy", "compulsory", "attendance",
      "time-management", "office-hours", "fall-behind", "exhausted", "interfere", "bitter",
      "weapon", "combat-soldier", "ceramics", "youth", "audience", "advertising", "went",
      "semester", "dormitory", "major", "minor", "thesis", "laboratory", "presentation", "grade",
      "exam", "library", "professor", "classmate", "research", "experiment"
    ]
  },
  {
    id: "great-inventors",
    title: "Learning from Great Inventors",
    date: "2026-12-01",
    words: [
      "inventor", "vacuum-cleaner", "design", "challenge", "solution", "improve", "failure",
      "attempt", "efficient", "powerful", "lightweight", "durable", "material", "device",
      "engineer", "creative", "idea", "technology"
    ]
  },
  {
    id: "think-like-an-engineer",
    title: "Think Like an Engineer: Leading a Team",
    date: "2026-12-03",
    words: [
      "breakthrough", "accelerate", "obsession", "prototype", "overcome", "analytical",
      "drastically", "unencumbered", "mindset", "push-forward", "promotion", "permission",
      "experience", "competitor", "slightly", "features", "decision", "target-market", "experiment",
      "examine", "technology", "charisma", "personality-traits", "creativity", "approach",
      "through", "brackets", "warranty", "passion-fruit", "society", "research", "sketch",
      "obstacle", "youth", "wash-the-dishes", "leadership", "manager", "team", "responsibility",
      "feedback", "launch", "market", "product", "quality", "meeting", "goal", "strategy", "budget",
      "hire", "employee", "success", "customer", "deadline", "colleagues"
    ]
  },
  {
    id: "happiest-country",
    title: "The Happiest Country",
    date: "2026-12-08",
    words: [
      "nordic-nation", "demoralizing", "pretend", "wealth", "life-expectancy", "well-being",
      "welfare", "cheerful", "grim", "content", "satisfied", "measured", "considered", "nation",
      "laugh", "freedom", "comfortable", "wheat", "harvest", "mindset", "warm-up", "overrated",
      "self-esteem", "fulfilling", "work-life-balance", "possessions", "safety", "airline",
      "kindergarten", "cultural", "harsh", "discouraging", "reduce", "state"
    ]
  },
  {
    id: "describing-your-city",
    title: "Describing Your City",
    date: "2026-12-10",
    words: [
      "neighborhood", "suburb", "downtown", "traffic", "crowded", "quiet", "noisy", "park",
      "bridge", "building", "apartment", "street", "corner", "opposite", "near", "far", "distance",
      "convenient", "public-transport", "pedestrian", "crosswalk"
    ]
  },
  {
    id: "food-family-celebrations",
    title: "Food, Family and Celebrations",
    date: "2026-12-15",
    words: [
      "kosher", "certificate", "tradition", "celebration", "relative", "cousin", "niece", "nephew",
      "wedding", "anniversary", "recipe", "ingredient", "dish", "cuisine", "tavern", "hospitality",
      "cosmetic", "procedure", "surgery", "recovery", "appearance", "natural", "treatment",
      "clinic"
    ]
  },
  {
    id: "everyday-ai",
    title: "Everyday AI: Trust Me, I'm an Algorithm",
    date: "2026-12-22",
    words: [
      "critical", "advertise", "catch", "ad", "suspiciously", "workout-plan", "level-of-fitness",
      "lay-down", "cast", "hear-of", "recommendation", "recommend", "personalized", "implement",
      "daunting", "cash-flow", "loan", "six-pack", "insole", "manipulative", "ethical",
      "misleading", "specific", "assistant", "company", "financial", "borrow", "physiotherapy",
      "clothing", "concept"
    ]
  }
];

// ===== Pronunciation practice =====
// Words the teacher split into sound chunks on the lesson slides, plus a few that are hard for Hebrew speakers.
// The chunks and the stress come from each word's `say` (CAPS = the stressed part).
// tip: extra advice in Hebrew (optional). Add new words here after each lesson.
window.PRON = [
  // from the slides
  { id: "satisfied" }, { id: "measured" }, { id: "laugh", tip: "gh בסוף נשמע כמו F. אין כאן ג׳ או ג." },
  { id: "accelerate" }, { id: "breakthrough" }, { id: "experience" }, { id: "experiment" }, { id: "examine" },
  { id: "competitor" }, { id: "creativity" }, { id: "society" }, { id: "unencumbered" }, { id: "features" }, { id: "brackets" },
  { id: "signal" }, { id: "qualities" }, { id: "delusional" }, { id: "defensive" }, { id: "criticize" },
  { id: "procrastination" }, { id: "clingy" }, { id: "notice" },
  { id: "exact" }, { id: "excitement" }, { id: "architecture", tip: "ch כאן נשמע כמו K, לא כמו צ׳." }, { id: "ceramics", tip: "c בהתחלה נשמע כמו S." },
  { id: "achieve" }, { id: "concept" }, { id: "practised" },
  { id: "lecture" }, { id: "tuition-fees" }, { id: "advertising" },
  { id: "cliche", tip: "ההדגשה בסוף: klee-SHAY." }, { id: "compensation" }, { id: "cough", tip: "gh בסוף נשמע כמו F, כמו ב־laugh." }, { id: "plumber", tip: "ה־b לא נשמעת." },
  { id: "satisfaction" }, { id: "deceive" }, { id: "side-hustle", tip: "ה־t ב־hustle לא נשמעת." }, { id: "social-media" },
  { id: "insurance" }, { id: "earn", tip: "צליל אחד: urn. לא e-arn." }, { id: "receive" }, { id: "practice" },
  { id: "cute" }, { id: "statistics" }, { id: "period" }, { id: "piece" },
  { id: "receipt", tip: "ה־p לא נשמעת." }, { id: "allergy" }, { id: "complaint" }, { id: "attention" },
  { id: "argue" }, { id: "should", tip: "ה־l לא נשמעת." }, { id: "tongue", tip: "נשמע כמו tung. ה־ue בסוף לא נשמע." }, { id: "technique", tip: "ch כאן נשמע כמו K, וההדגשה בסוף." },
  { id: "texture" }, { id: "specific" }, { id: "assistant" }, { id: "company" },
  { id: "recommend" }, { id: "financial" }, { id: "ethical", tip: "th: הלשון בין השיניים. לא etikal ולא esikal." },
  // hard for Hebrew speakers
  { id: "thesis", tip: "th בהתחלה: הלשון בין השיניים. לא tesis ולא sesis." },
  { id: "smooth", tip: "th רך בסוף: הלשון בין השיניים והקול רועד. לא smooz ולא smood." },
  { id: "thrift-shop", tip: "th בהתחלה: הלשון בין השיניים, ומיד R." },
  { id: "wedding", tip: "W ולא V: מעגלים את השפתיים." },
  { id: "vacuum-cleaner", tip: "V בהתחלה: השיניים העליונות על השפה. לא W." },
  { id: "powerful", tip: "W באמצע: pow-er, לא pover." },
  { id: "quiet", tip: "שני חלקים: KWY-ut. לא להתבלבל עם quite." },
  { id: "neighborhood", tip: "ה־gh לא נשמע: NAY-ber." },
  { id: "crosswalk", tip: "ה־l ב־walk לא נשמעת." },
  { id: "design", tip: "ה־g לא נשמעת, וה־s נשמעת כמו Z." },
  { id: "device", tip: "ההדגשה בסוף, ובסוף צליל S: dih-VISE." },
  { id: "engineer", tip: "ההדגשה בסוף: en-juh-NEER." },
  { id: "responsibility", tip: "ההדגשה על BIL." },
  { id: "strategy", tip: "ההדגשה בהתחלה: STRAT. לא stra-TE-gya." },
  { id: "launch" },
  { id: "cuisine", tip: "ההדגשה בסוף: kwih-ZEEN." },
  { id: "recipe", tip: "שלושה חלקים: RES-uh-pee. ה־c נשמע כמו S." },
  { id: "anniversary" },
  { id: "niece" },
  { id: "suburb", tip: "ההדגשה בהתחלה: SUB-urb." },
  { id: "through", tip: "th: הלשון בין השיניים ונושפים. לא ת׳ ולא ס׳." },
  { id: "wealth", tip: "th בסוף המילה: הלשון בין השיניים. לא welt ולא wels." },
  { id: "youth", tip: "th בסוף המילה: הלשון בין השיניים." },
  { id: "wheat", tip: "W ולא V: מעגלים את השפתיים, כמו בהתחלה של ׳וואו׳." },
  { id: "well-being", tip: "W ולא V בהתחלה." },
  { id: "comfortable", tip: "רק 3 חלקים: KUMF-ter-bul. לא com-for-ta-ble." },
  { id: "content", tip: "כתואר (מרוצה) ההדגשה בחלק השני." },
  { id: "fifteen", tip: "ההדגשה בסוף: fif-TEEN. ככה מבדילים מ־fifty." },
  { id: "fifty", tip: "ההדגשה בהתחלה: FIF-tee. ככה מבדילים מ־fifteen." }
];
