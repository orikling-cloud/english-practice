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
  },
  {
    id: "think-like-an-engineer",
    title: "Think Like an Engineer",
    date: "2026-12",
    words: [
      "breakthrough", "accelerate", "obsession", "prototype", "overcome",
      "analytical", "drastically", "unencumbered", "mindset", "push-forward",
      "promotion", "permission", "experience", "competitor", "slightly", "features",
      "decision", "target-market", "experiment", "examine", "technology", "charisma",
      "personality-traits", "creativity", "approach", "through", "brackets", "warranty",
      "passion-fruit", "society", "research", "sketch", "obstacle", "youth", "wash-the-dishes"
    ]
  },
  {
    id: "dreams-and-ambitions",
    title: "Dreams and Ambitions of an Engineering Student",
    date: "2026-12",
    words: [
      "ambitious", "determined", "curious", "innovative", "practical",
      "motivated", "demanding", "rewarding",
      "ambition", "civil-engineer", "mechanical-engineer", "renewable-energy", "wind-turbine",
      "prototype", "internship", "masters-degree", "reliable", "fascinated", "give-up",
      "inspire", "tutor", "graduate"
    ]
  },
  {
    id: "relationship-signals",
    title: "Relationship Signals",
    date: "2026-12",
    words: [
      "red-flag", "green-flag", "stubborn", "defensive", "clingy", "procrastination",
      "direct", "temper", "delusional", "understanding", "generous", "open-minded",
      "criticize", "signal", "qualities", "loyal", "good-listener", "notice",
      "make-a-good-impression", "jealous", "make-fun-of", "boundaries"
    ]
  },
  {
    id: "finding-your-ikigai",
    title: "Finding Your Ikigai",
    date: "2026-12",
    words: [
      "purpose", "mission", "passion", "joy", "vocation", "strength", "profession", "balance",
      "achieve", "excitement", "exact", "path", "provide", "afford", "career", "colleagues",
      "insurance-company", "ceramics", "architecture", "protractor", "graph", "concept",
      "sketch", "practised", "fifteen", "fifty"
    ]
  },
  {
    id: "university-life",
    title: "University Life",
    date: "2026-12",
    words: [
      "lecture", "seminar", "tutor", "deadline", "assignment", "campus", "tuition-fees",
      "scholarship", "graduate", "procrastination", "plagiarism", "revision", "extracurricular",
      "networking", "burnout", "accommodation", "privacy", "compulsory", "attendance",
      "time-management", "office-hours", "fall-behind", "exhausted", "interfere", "bitter",
      "weapon", "combat-soldier", "ceramics", "youth", "audience", "advertising", "went"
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
  // hard for Hebrew speakers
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
