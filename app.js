(() => {
  const STORAGE_KEY = "hello-english-g3a-full";

  const W = (id, en, zh, emoji, speak = en, icon = "") => ({
    id,
    en,
    zh,
    emoji,
    speak,
    icon,
  });

  const BANK = {
    // Unit 1 — 易错：eraser 不能用海绵，pencil box 不能用工具箱
    ruler: W("ruler", "ruler", "尺子", "📏"),
    pencil: W("pencil", "pencil", "铅笔", "✏️"),
    eraser: W("eraser", "eraser", "橡皮", "", "eraser", "eraser"),
    crayon: W("crayon", "crayon", "蜡笔", "🖍️"),
    bag: W("bag", "bag", "书包", "🎒"),
    pen: W("pen", "pen", "钢笔", "🖊️"),
    "pencil box": W("pencil box", "pencil box", "铅笔盒", "", "pencil box", "pencil-box"),
    book: W("book", "book", "书", "📘"),
    hello: W("hello", "Hello!", "你好", "👋", "Hello!"),
    hi: W("hi", "Hi!", "嗨", "🙋", "Hi!"),
    goodbye: W("goodbye", "Goodbye!", "再见", "🚶", "Goodbye!"),
    bye: W("bye", "Bye!", "拜拜", "✌️", "Bye!"),

    // Unit 2 colours
    red: W("red", "red", "红色", "🔴"),
    green: W("green", "green", "绿色", "🟢"),
    yellow: W("yellow", "yellow", "黄色", "🟡"),
    blue: W("blue", "blue", "蓝色", "🔵"),
    black: W("black", "black", "黑色", "⚫"),
    brown: W("brown", "brown", "棕色", "🟤"),
    white: W("white", "white", "白色", "", "white", "swatch-white"),
    orange: W("orange", "orange", "橙色", "🟠"),

    // Unit 3 body — hand 不用和 bye 撞车的 ✋；head 不用“说话头”
    face: W("face", "face", "脸", "🙂"),
    ear: W("ear", "ear", "耳朵", "👂"),
    eye: W("eye", "eye", "眼睛", "👁️"),
    nose: W("nose", "nose", "鼻子", "👃"),
    mouth: W("mouth", "mouth", "嘴", "👄"),
    arm: W("arm", "arm", "胳膊", "💪"),
    hand: W("hand", "hand", "手", "🖐️"),
    head: W("head", "head", "头", "👤"),
    body: W("body", "body", "身体", "🧍"),
    leg: W("leg", "leg", "腿", "🦵"),
    foot: W("foot", "foot", "脚", "🦶"),

    // Unit 4 animals
    duck: W("duck", "duck", "鸭子", "🦆"),
    pig: W("pig", "pig", "猪", "🐷"),
    cat: W("cat", "cat", "猫", "🐱"),
    bear: W("bear", "bear", "熊", "🐻"),
    dog: W("dog", "dog", "狗", "🐶"),
    elephant: W("elephant", "elephant", "大象", "🐘"),
    monkey: W("monkey", "monkey", "猴子", "🐵"),
    bird: W("bird", "bird", "鸟", "🐦"),
    tiger: W("tiger", "tiger", "老虎", "🐯"),
    panda: W("panda", "panda", "大熊猫", "🐼"),

    // Unit 5 food
    bread: W("bread", "bread", "面包", "🍞"),
    juice: W("juice", "juice", "果汁", "🧃"),
    egg: W("egg", "egg", "蛋", "🥚"),
    milk: W("milk", "milk", "牛奶", "🥛"),
    water: W("water", "water", "水", "💧"),
    cake: W("cake", "cake", "蛋糕", "🍰"),
    fish: W("fish", "fish", "鱼肉", "🐟"),
    rice: W("rice", "rice", "米饭", "🍚"),

    // Unit 6 numbers
    one: W("one", "one", "一", "1️⃣", "one"),
    two: W("two", "two", "二", "2️⃣", "two"),
    three: W("three", "three", "三", "3️⃣", "three"),
    four: W("four", "four", "四", "4️⃣", "four"),
    five: W("five", "five", "五", "5️⃣", "five"),
    six: W("six", "six", "六", "6️⃣", "six"),
    seven: W("seven", "seven", "七", "7️⃣", "seven"),
    eight: W("eight", "eight", "八", "8️⃣", "eight"),
    nine: W("nine", "nine", "九", "9️⃣", "nine"),
    ten: W("ten", "ten", "十", "🔟", "ten"),
  };

  // Fix duplicate white key - person vs color. Rebuild person entries with unique keys used only via arrays.
  const PEOPLE = [
    W("p-white", "Miss White", "怀特老师", "👩‍🏫", "Miss White"),
    W("p-binbin", "Wu Binbin", "吴斌斌", "👦", "Wu Binbin"),
    W("p-sarah", "Sarah", "萨拉", "👧", "Sarah"),
    W("p-mike", "Mike", "迈克", "🧒", "Mike"),
    W("p-john", "John", "约翰", "🧑", "John"),
  ];

  const GREET = [BANK.hello, BANK.hi, BANK.goodbye, BANK.bye];
  const STATIONERY_A = [BANK.ruler, BANK.pencil, BANK.eraser, BANK.crayon];
  const STATIONERY_B = [BANK.bag, BANK.pen, BANK["pencil box"], BANK.book];
  const STATIONERY = [...STATIONERY_A, ...STATIONERY_B];
  const COLOURS_A = [BANK.red, BANK.green, BANK.yellow, BANK.blue];
  const COLOURS_B = [BANK.black, BANK.brown, BANK.white, BANK.orange];
  const COLOURS = [...COLOURS_A, ...COLOURS_B];
  const BODY_A = [BANK.face, BANK.ear, BANK.eye, BANK.nose, BANK.mouth];
  const BODY_B = [BANK.arm, BANK.hand, BANK.head, BANK.body, BANK.leg, BANK.foot];
  const BODY = [...BODY_A, ...BODY_B];
  const ANIMALS_A = [BANK.duck, BANK.pig, BANK.cat, BANK.bear, BANK.dog];
  const ANIMALS_B = [BANK.elephant, BANK.monkey, BANK.bird, BANK.tiger, BANK.panda];
  const ANIMALS = [...ANIMALS_A, ...ANIMALS_B];
  const FOOD_A = [BANK.bread, BANK.juice, BANK.egg, BANK.milk];
  const FOOD_B = [BANK.water, BANK.cake, BANK.fish, BANK.rice];
  const FOOD = [...FOOD_A, ...FOOD_B];
  const NUM_A = [BANK.one, BANK.two, BANK.three, BANK.four, BANK.five];
  const NUM_B = [BANK.six, BANK.seven, BANK.eight, BANK.nine, BANK.ten];
  const NUMS = [...NUM_A, ...NUM_B];

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function pickDistractors(pool, correctId, count) {
    return shuffle(pool.filter((x) => x.id !== correctId)).slice(0, count);
  }

  function visualHTML(item) {
    if (!item) return "";
    if (item.icon) {
      return `<span class="pic pic-${item.icon}" aria-hidden="true"></span>`;
    }
    return `<span class="emoji">${item.emoji || ""}</span>`;
  }

  function choiceCard(option, { textOnly = false } = {}) {
    return {
      id: option.id,
      emoji: option.emoji,
      icon: option.icon || "",
      label: option.en,
      textOnly,
    };
  }

  function makeQuestion({
    type,
    speakText,
    answerSpeak,
    prompt = "",
    promptHTML = "",
    hint,
    answerId,
    choices,
    textOnly = false,
    trackKey,
  }) {
    return {
      type,
      speakText,
      answerSpeak,
      prompt,
      promptHTML,
      hint,
      answerId,
      choices: shuffle(choices.map((c) => choiceCard(c, { textOnly }))),
      textOnly,
      trackKey: trackKey || answerId,
    };
  }

  function listenPick(pool, count, hint = "听一听，选出正确的图。") {
    const full = pool.length >= 4 ? pool : pool;
    return shuffle(pool)
      .slice(0, count)
      .map((item) =>
        makeQuestion({
          type: "listen",
          speakText: item.speak,
          hint,
          answerId: item.id,
          choices: [item, ...pickDistractors(full, item.id, Math.min(3, full.length - 1))],
          trackKey: `listen:${item.id}`,
        })
      );
  }

  function lookWord(pool, count, distractorPool = pool) {
    return shuffle(pool)
      .slice(0, count)
      .map((item) =>
        makeQuestion({
          type: "look-word",
          speakText: "What is this?",
          answerSpeak: item.speak,
          prompt: "",
          promptHTML: `${visualHTML(item)}<span class="prompt-ask">这是什么？</span>`,
          hint: "看图，选出正确的英文。",
          answerId: item.id,
          choices: [item, ...pickDistractors(distractorPool, item.id, Math.min(3, distractorPool.length - 1))],
          textOnly: true,
          trackKey: `look:${item.id}`,
        })
      );
  }

  function mixWord(pool, count) {
    const half = Math.ceil(count / 2);
    return shuffle([...listenPick(pool, half), ...lookWord(pool, count - half, pool)]).slice(0, count);
  }

  function whoAmI() {
    const templates = [
      (p) => `Hello, I'm ${p.en}.`,
      (p) => `Hi, I'm ${p.en}.`,
      (p) => `My name's ${p.en}.`,
    ];
    return shuffle(PEOPLE)
      .slice(0, 5)
      .map((person, i) =>
        makeQuestion({
          type: "listen",
          speakText: templates[i % templates.length](person),
          hint: "听自我介绍，点出是谁。",
          answerId: person.id,
          choices: [person, ...pickDistractors(PEOPLE, person.id, 3)],
          trackKey: `who:${person.id}`,
        })
      );
  }

  function nameQA() {
    return shuffle(PEOPLE)
      .slice(0, 5)
      .map((person) => {
        const right = `My name's ${person.en}.`;
        const wrong = shuffle(PEOPLE.filter((p) => p.id !== person.id)).map((p) => `My name's ${p.en}.`);
        const choices = shuffle([
          { id: "right", en: right, emoji: "" },
          { id: "w1", en: wrong[0], emoji: "" },
          { id: "w2", en: `Hello, ${person.en}!`, emoji: "" },
          { id: "w3", en: "Goodbye!", emoji: "" },
        ]);
        return {
          type: "text",
          speakText: "What's your name?",
          prompt: `回答：我是 ${person.zh}`,
          hint: "听到 What's your name? 后，选出正确回答。",
          answerId: "right",
          choices: choices.map((c) => ({ id: c.id, emoji: "", label: c.en, textOnly: true })),
          textOnly: true,
          trackKey: `name:${person.id}`,
        };
      });
  }

  function iHave(pool) {
    return shuffle(pool)
      .slice(0, 6)
      .map((item) => {
        const article = /^[aeiou]/i.test(item.en) ? "an" : "a";
        const line = `I have ${article} ${item.en}.`;
        return makeQuestion({
          type: "listen",
          speakText: line,
          prompt: line.replace(item.en, "_____"),
          hint: "听整句，点出他说有什么。",
          answerId: item.id,
          choices: [item, ...pickDistractors(pool, item.id, 3)],
          trackKey: `have:${item.id}`,
        });
      });
  }

  function colourSee(pool) {
    return shuffle(pool)
      .slice(0, 6)
      .map((item) =>
        makeQuestion({
          type: "listen",
          speakText: `I see ${item.en}.`,
          prompt: "I see _____.",
          hint: "听一听，他看见了什么颜色？",
          answerId: item.id,
          choices: [item, ...pickDistractors(COLOURS, item.id, 3)],
          trackKey: `see:${item.id}`,
        })
      );
  }

  function colourAsk(pool) {
    return shuffle(pool)
      .slice(0, 6)
      .map((item) => {
        const choices = shuffle([
          { id: "right", en: `It's ${item.en}.`, emoji: "" },
          ...pickDistractors(COLOURS, item.id, 3).map((c, i) => ({
            id: `w${i}`,
            en: `It's ${c.en}.`,
            emoji: "",
          })),
        ]);
        return {
          type: "look-word",
          speakText: "What colour is it?",
          answerSpeak: item.speak,
          prompt: "",
          promptHTML: `${visualHTML(item)}<span class="prompt-ask">What colour is it?</span>`,
          hint: "看颜色，选出正确回答。",
          answerId: "right",
          choices: choices.map((c) => ({ id: c.id, emoji: "", icon: "", label: c.en, textOnly: true })),
          textOnly: true,
          trackKey: `colour:${item.id}`,
        };
      });
  }

  function lookAtBody(pool) {
    return shuffle(pool)
      .slice(0, 6)
      .map((item) =>
        makeQuestion({
          type: "listen",
          speakText: `Look at my ${item.en}!`,
          prompt: "Look at my _____!",
          hint: "听一听，他让你看身体的哪一部分？",
          answerId: item.id,
          choices: [item, ...pickDistractors(BODY, item.id, 3)],
          trackKey: `lookat:${item.id}`,
        })
      );
  }

  function howAreYou() {
    const answers = [
      { id: "fine", en: "I'm fine, thank you.", emoji: "😊" },
      { id: "well", en: "Very well, thanks.", emoji: "😄" },
      { id: "hello", en: "Hello!", emoji: "👋" },
      { id: "bye", en: "Goodbye!", emoji: "🚶" },
    ];
    return [0, 1].map((i) => ({
      type: "text",
      speakText: "How are you?",
      prompt: "别人问 How are you? 怎么答？",
      hint: "选出合适的回答。",
      answerId: answers[i].id,
      choices: shuffle(answers).map((c) => ({
        id: c.id,
        emoji: c.emoji,
        label: c.en,
        textOnly: false,
      })),
      textOnly: false,
      trackKey: `howareyou:${answers[i].id}`,
    }));
  }

  function whatsThis(pool, count = 6) {
    return shuffle(pool)
      .slice(0, count)
      .map((item, i) => {
        const article = /^[aeiou]/i.test(item.en) ? "an" : "a";
        const q = i % 2 === 0 ? "What's this?" : "What's that?";
        return makeQuestion({
          type: "listen",
          speakText: `${q} It's ${article} ${item.en}.`,
          prompt: q,
          hint: "听一听，这是什么动物？",
          answerId: item.id,
          choices: [item, ...pickDistractors(ANIMALS, item.id, 3)],
          trackKey: `animal:${item.id}`,
        });
      });
  }

  function foodHave(pool) {
    return shuffle(pool)
      .slice(0, 6)
      .map((item) =>
        makeQuestion({
          type: "listen",
          speakText: `Have some ${item.en}.`,
          prompt: "Have some _____.",
          hint: "听一听，请你吃/喝什么？",
          answerId: item.id,
          choices: [item, ...pickDistractors(FOOD, item.id, 3)],
          trackKey: `havefood:${item.id}`,
        })
      );
  }

  function foodAsk(pool) {
    return shuffle(pool)
      .slice(0, 5)
      .map((item) =>
        makeQuestion({
          type: "listen",
          speakText: `Can I have some ${item.en}, please?`,
          prompt: "Can I have some _____, please?",
          hint: "听一听，他想要什么？",
          answerId: item.id,
          choices: [item, ...pickDistractors(FOOD, item.id, 3)],
          trackKey: `canihave:${item.id}`,
        })
      );
  }

  function numberListen(pool) {
    return listenPick(pool, pool.length, "听数字，选出正确的。");
  }

  function howOld() {
    const ages = [BANK.five, BANK.six, BANK.seven, BANK.eight, BANK.nine, BANK.ten];
    return shuffle(ages)
      .slice(0, 5)
      .map((n) => {
        const choices = shuffle([
          { id: "right", en: `I'm ${n.en} years old.`, emoji: "" },
          ...pickDistractors(ages, n.id, 3).map((c, i) => ({
            id: `w${i}`,
            en: `I'm ${c.en} years old.`,
            emoji: "",
          })),
        ]);
        return {
          type: "text",
          speakText: `How old are you? I'm ${n.en} years old.`,
          prompt: `回答：我 ${n.zh} 岁`,
          hint: "听到年龄，选出正确句子。",
          answerId: "right",
          choices: choices.map((c) => ({ id: c.id, emoji: "", label: c.en, textOnly: true })),
          textOnly: true,
          trackKey: `age:${n.id}`,
        };
      });
  }

  function birthdayMix() {
    const q1 = {
      type: "text",
      speakText: "Happy birthday!",
      prompt: "过生日时可以说？",
      hint: "选出祝贺语。",
      answerId: "hb",
      choices: shuffle([
        { id: "hb", emoji: "🎂", label: "Happy birthday!" },
        { id: "a", emoji: "👋", label: "Goodbye!" },
        { id: "b", emoji: "📏", label: "I have a ruler." },
        { id: "c", emoji: "🔴", label: "I see red." },
      ]),
      textOnly: false,
      trackKey: "birthday:hb",
    };
    return shuffle([q1, ...howOld().slice(0, 4), ...numberListen(NUMS).slice(0, 4)]).slice(0, 10);
  }

  const UNITS = [
    {
      id: "u1",
      no: 1,
      title: "Hello!",
      zh: "打招呼与文具",
      emoji: "👋",
      tip: "练 Hello/Hi、问名字，以及文具单词。",
      levels: [
        { id: "l1", title: "打招呼", desc: "Hello / Hi / Bye", emoji: "👋", tip: "听一听，选出打招呼或道别。", summary: "今天练了打招呼和说再见。", build: () => listenPick(GREET, 4) },
        { id: "l2", title: "我是谁", desc: "I'm …", emoji: "🪪", tip: "听自我介绍，点出是谁。", summary: "今天练了自我介绍。", build: whoAmI },
        { id: "l3", title: "问名字", desc: "What's your name?", emoji: "❓", tip: "听问题，选出合适回答。", summary: "今天练了询问名字。", build: nameQA },
        { id: "l4", title: "文具上", desc: "ruler pencil eraser crayon", emoji: "✏️", tip: "听单词选图，或看图选词。", summary: "今天认了前半组文具。", build: () => mixWord(STATIONERY_A, 8) },
        { id: "l5", title: "文具下", desc: "bag pen pencil box book", emoji: "🎒", tip: "听单词选图，或看图选词。", summary: "今天认了后半组文具。", build: () => mixWord(STATIONERY_B, 8) },
        { id: "l6", title: "我有…", desc: "I have a/an …", emoji: "🎁", tip: "听整句，点出文具。注意 an eraser。", summary: "今天练了 I have…。", build: () => iHave(STATIONERY) },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "本单元综合练习。", summary: "完成了 Unit 1 综合闯关。", build: () => shuffle([...listenPick(GREET, 2), ...whoAmI().slice(0, 2), ...mixWord(STATIONERY, 4), ...iHave(STATIONERY).slice(0, 2)]).slice(0, 10) },
      ],
    },
    {
      id: "u2",
      no: 2,
      title: "Colours",
      zh: "颜色",
      emoji: "🎨",
      tip: "认颜色，练 I see… / What colour is it?",
      levels: [
        { id: "l1", title: "颜色上", desc: "red green yellow blue", emoji: "🔴", tip: "听颜色选图，或看图选词。", summary: "今天认了红绿黄蓝。", build: () => mixWord(COLOURS_A, 8) },
        { id: "l2", title: "颜色下", desc: "black brown white orange", emoji: "🟠", tip: "听颜色选图，或看图选词。", summary: "今天认了黑棕白橙。", build: () => mixWord(COLOURS_B, 8) },
        { id: "l3", title: "我看见", desc: "I see …", emoji: "👀", tip: "听 I see…，选出颜色。", summary: "今天练了 I see…。", build: () => colourSee(COLOURS) },
        { id: "l4", title: "什么颜色", desc: "What colour is it?", emoji: "❓", tip: "看颜色，选出 It's…。", summary: "今天练了问颜色。", build: () => colourAsk(COLOURS) },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "颜色综合练习。", summary: "完成了 Unit 2 综合闯关。", build: () => shuffle([...mixWord(COLOURS, 4), ...colourSee(COLOURS).slice(0, 3), ...colourAsk(COLOURS).slice(0, 3)]).slice(0, 10) },
      ],
    },
    {
      id: "u3",
      no: 3,
      title: "Look at me!",
      zh: "身体部位",
      emoji: "🧍",
      tip: "认脸、五官和身体部位，练 Look at my…",
      levels: [
        { id: "l1", title: "五官", desc: "face ear eye nose mouth", emoji: "🙂", tip: "听一听、认一认五官。", summary: "今天认了五官。", build: () => mixWord(BODY_A, 8) },
        { id: "l2", title: "身体", desc: "arm hand head body leg foot", emoji: "💪", tip: "听一听、认一认身体部位。", summary: "今天认了身体部位。", build: () => mixWord(BODY_B, 8) },
        { id: "l3", title: "看我", desc: "Look at my …", emoji: "👀", tip: "听 Look at my…，选出部位。", summary: "今天练了 Look at my…。", build: () => lookAtBody(BODY) },
        { id: "l4", title: "你好吗", desc: "How are you?", emoji: "😊", tip: "练 How are you? 的回答。", summary: "今天练了问候应答。", build: () => shuffle([...howAreYou(), ...howAreYou(), ...listenPick(BODY_A, 4)]).slice(0, 8) },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "身体部位综合练习。", summary: "完成了 Unit 3 综合闯关。", build: () => shuffle([...mixWord(BODY, 4), ...lookAtBody(BODY).slice(0, 4), ...howAreYou()]).slice(0, 10) },
      ],
    },
    {
      id: "u4",
      no: 4,
      title: "We love animals",
      zh: "动物",
      emoji: "🐼",
      tip: "认动物，练 What's this/that? It's a/an…",
      levels: [
        { id: "l1", title: "动物上", desc: "duck pig cat bear dog", emoji: "🐶", tip: "听一听、认一认常见动物。", summary: "今天认了前半组动物。", build: () => mixWord(ANIMALS_A, 8) },
        { id: "l2", title: "动物下", desc: "elephant monkey bird tiger panda", emoji: "🐘", tip: "听一听、认一认动物园动物。", summary: "今天认了后半组动物。", build: () => mixWord(ANIMALS_B, 8) },
        { id: "l3", title: "这是什么", desc: "What's this/that?", emoji: "❓", tip: "听问句和回答，选出动物。", summary: "今天练了 What's this?。", build: () => whatsThis(ANIMALS, 8) },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "动物综合练习。", summary: "完成了 Unit 4 综合闯关。", build: () => shuffle([...mixWord(ANIMALS, 5), ...whatsThis(ANIMALS, 5)]).slice(0, 10) },
      ],
    },
    {
      id: "u5",
      no: 5,
      title: "Let's eat!",
      zh: "食物饮料",
      emoji: "🍎",
      tip: "认食物，练 Have some… / Can I have some…?",
      levels: [
        { id: "l1", title: "吃喝上", desc: "bread juice egg milk", emoji: "🍞", tip: "听一听、认一认食物饮料。", summary: "今天认了面包果汁鸡蛋牛奶。", build: () => mixWord(FOOD_A, 8) },
        { id: "l2", title: "吃喝下", desc: "water cake fish rice", emoji: "🍰", tip: "听一听、认一认更多食物。", summary: "今天认了水蛋糕鱼米饭。", build: () => mixWord(FOOD_B, 8) },
        { id: "l3", title: "吃一点", desc: "Have some …", emoji: "🍽️", tip: "听 Have some…，选出食物。", summary: "今天练了 Have some…。", build: () => foodHave(FOOD) },
        { id: "l4", title: "我想要", desc: "Can I have some…?", emoji: "🙏", tip: "听请求句，选出他想要的。", summary: "今天练了 Can I have some…。", build: () => foodAsk(FOOD) },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "食物综合练习。", summary: "完成了 Unit 5 综合闯关。", build: () => shuffle([...mixWord(FOOD, 4), ...foodHave(FOOD).slice(0, 3), ...foodAsk(FOOD).slice(0, 3)]).slice(0, 10) },
      ],
    },
    {
      id: "u6",
      no: 6,
      title: "Happy birthday!",
      zh: "数字与生日",
      emoji: "🎂",
      tip: "认 1–10，练 How old are you? / Happy birthday!",
      levels: [
        { id: "l1", title: "数字 1–5", desc: "one two three four five", emoji: "5️⃣", tip: "听数字，选出正确的。", summary: "今天认了 1 到 5。", build: () => mixWord(NUM_A, 8) },
        { id: "l2", title: "数字 6–10", desc: "six seven eight nine ten", emoji: "🔟", tip: "听数字，选出正确的。", summary: "今天认了 6 到 10。", build: () => mixWord(NUM_B, 8) },
        { id: "l3", title: "你几岁", desc: "How old are you?", emoji: "🎈", tip: "练年龄问答。", summary: "今天练了 How old are you?。", build: howOld },
        { id: "l4", title: "生日快乐", desc: "Happy birthday!", emoji: "🎂", tip: "生日用语和数字综合。", summary: "今天练了生日祝福。", build: birthdayMix },
        { id: "boss", title: "单元 Boss", desc: "综合闯关", emoji: "⭐", boss: true, tip: "数字与生日综合练习。", summary: "完成了 Unit 6 综合闯关。", build: () => shuffle([...mixWord(NUMS, 4), ...howOld().slice(0, 3), ...birthdayMix().slice(0, 3)]).slice(0, 10) },
      ],
    },
  ];

  const els = {
    screens: {
      home: document.getElementById("screen-home"),
      units: document.getElementById("screen-units"),
      map: document.getElementById("screen-map"),
      play: document.getElementById("screen-play"),
      result: document.getElementById("screen-result"),
    },
    parentMode: document.getElementById("parent-mode"),
    unitMap: document.getElementById("unit-map"),
    levelMap: document.getElementById("level-map"),
    mapEyebrow: document.getElementById("map-eyebrow"),
    mapTitle: document.getElementById("map-title"),
    mapTip: document.getElementById("map-tip"),
    playEyebrow: document.getElementById("play-eyebrow"),
    playTitle: document.getElementById("play-title"),
    playProgress: document.getElementById("play-progress"),
    parentHint: document.getElementById("parent-hint"),
    promptText: document.getElementById("prompt-text"),
    choices: document.getElementById("choices"),
    feedback: document.getElementById("feedback"),
    resultBadge: document.getElementById("result-badge"),
    resultStars: document.getElementById("result-stars"),
    resultTitle: document.getElementById("result-title"),
    resultSummary: document.getElementById("result-summary"),
    resultParent: document.getElementById("result-parent"),
  };

  const state = {
    parentMode: true,
    progress: loadProgress(),
    unitId: null,
    levelId: null,
    mode: "level",
    queue: [],
    index: 0,
    correctFirstTry: 0,
    hintsUsed: 0,
    locked: false,
  };

  function starKey(unitId, levelId) {
    return `${unitId}:${levelId}`;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { stars: {}, reviewWrong: [] };
      const data = JSON.parse(raw);
      return {
        stars: data.stars || {},
        reviewWrong: Array.isArray(data.reviewWrong) ? data.reviewWrong : [],
      };
    } catch {
      return { stars: {}, reviewWrong: [] };
    }
  }

  function saveProgress() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        stars: state.progress.stars,
        reviewWrong: state.progress.reviewWrong.slice(-60),
      })
    );
  }

  function showScreen(name) {
    Object.entries(els.screens).forEach(([key, node]) => {
      node.classList.toggle("hidden", key !== name);
    });
  }

  function setParentMode(on) {
    state.parentMode = on;
    document.body.classList.toggle("hide-parent", !on);
  }

  let speechWatch = null;
  function keepSpeechAlive() {
    if (!window.speechSynthesis || speechWatch) return;
    speechWatch = setInterval(() => {
      try {
        if (window.speechSynthesis.speaking) window.speechSynthesis.resume();
      } catch {
        /* ignore */
      }
    }, 250);
  }
  function stopSpeechWatch() {
    if (!speechWatch) return;
    clearInterval(speechWatch);
    speechWatch = null;
  }
  function speak(text) {
    if (!window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      stopSpeechWatch();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en-US/i.test(v.lang) && /female|samantha|google/i.test(v.name)) ||
        voices.find((v) => /en-US/i.test(v.lang)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      u.onend = stopSpeechWatch;
      u.onerror = stopSpeechWatch;
      keepSpeechAlive();
      window.speechSynthesis.speak(u);
    } catch {
      stopSpeechWatch();
    }
  }
  if (window.speechSynthesis) {
    try {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        try {
          window.speechSynthesis.getVoices();
        } catch {
          /* ignore */
        }
      };
    } catch {
      /* ignore */
    }
  }

  function getUnit(id) {
    return UNITS.find((u) => u.id === id);
  }

  function unitBossDone(unit) {
    return Boolean(state.progress.stars[starKey(unit.id, "boss")]);
  }

  function isUnitUnlocked(index) {
    if (index === 0) return true;
    return unitBossDone(UNITS[index - 1]);
  }

  function isLevelUnlocked(unit, levelIndex) {
    if (levelIndex === 0) return true;
    const prev = unit.levels[levelIndex - 1];
    return Boolean(state.progress.stars[starKey(unit.id, prev.id)]);
  }

  function unitStars(unit) {
    return unit.levels.reduce((sum, lv) => sum + (state.progress.stars[starKey(unit.id, lv.id)] || 0), 0);
  }

  function renderUnits() {
    els.unitMap.innerHTML = "";
    UNITS.forEach((unit, index) => {
      const unlocked = isUnitUnlocked(index);
      const stars = unitStars(unit);
      const max = unit.levels.length * 3;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-card${unitBossDone(unit) ? " done" : ""}`;
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <div class="level-emoji">${unit.emoji}</div>
        <div class="level-copy">
          <h3>Unit ${unit.no} ${unit.title}</h3>
          <p>${unlocked ? unit.zh : "先通关上一单元 Boss"}</p>
        </div>
        <div class="level-stars">${unlocked ? (stars ? `${stars}/${max}★` : "开始") : "🔒"}</div>
      `;
      btn.addEventListener("click", () => openUnit(unit.id));
      els.unitMap.appendChild(btn);
    });
  }

  function openUnit(unitId) {
    const unit = getUnit(unitId);
    if (!unit) return;
    state.unitId = unitId;
    els.mapEyebrow.textContent = `Unit ${unit.no}`;
    els.mapTitle.textContent = unit.title;
    els.mapTip.textContent = unit.tip;
    renderLevels();
    showScreen("map");
  }

  function renderLevels() {
    const unit = getUnit(state.unitId);
    els.levelMap.innerHTML = "";
    unit.levels.forEach((level, index) => {
      const unlocked = isLevelUnlocked(unit, index);
      const stars = state.progress.stars[starKey(unit.id, level.id)] || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `level-card${level.boss ? " boss" : ""}${stars ? " done" : ""}`;
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <div class="level-emoji">${level.emoji}</div>
        <div class="level-copy">
          <h3>${index + 1}. ${level.title}</h3>
          <p>${unlocked ? level.desc : "先通关上一关"}</p>
        </div>
        <div class="level-stars">${stars ? "★".repeat(stars) + "☆".repeat(3 - stars) : unlocked ? "开始" : "🔒"}</div>
      `;
      btn.addEventListener("click", () => startLevel(unit.id, level.id));
      els.levelMap.appendChild(btn);
    });
  }

  function startLevel(unitId, levelId) {
    const unit = getUnit(unitId);
    const level = unit?.levels.find((l) => l.id === levelId);
    if (!level) return;
    state.mode = "level";
    state.unitId = unitId;
    state.levelId = levelId;
    state.queue = level.build();
    state.index = 0;
    state.correctFirstTry = 0;
    state.hintsUsed = 0;
    state.locked = false;
    els.playEyebrow.textContent = level.boss ? `Unit ${unit.no} Boss` : `Unit ${unit.no} · 关卡`;
    els.playTitle.textContent = level.title;
    els.parentHint.textContent = level.tip;
    showScreen("play");
    renderQuestion();
  }

  function allQuestionBank() {
    return [
      ...listenPick(GREET, 4),
      ...mixWord(STATIONERY, 6),
      ...mixWord(COLOURS, 6),
      ...mixWord(BODY, 6),
      ...mixWord(ANIMALS, 6),
      ...mixWord(FOOD, 6),
      ...mixWord(NUMS, 6),
      ...colourSee(COLOURS).slice(0, 3),
      ...lookAtBody(BODY).slice(0, 3),
      ...whatsThis(ANIMALS, 3),
      ...foodHave(FOOD).slice(0, 3),
      ...howOld().slice(0, 3),
    ];
  }

  function startReview() {
    state.mode = "review";
    state.unitId = null;
    state.levelId = "review";
    const bank = allQuestionBank();
    const preferred = bank.filter((q) => state.progress.reviewWrong.includes(q.trackKey));
    const filler = shuffle(bank.filter((q) => !state.progress.reviewWrong.includes(q.trackKey)));
    state.queue = shuffle([...preferred, ...filler]).slice(0, 12);
    state.index = 0;
    state.correctFirstTry = 0;
    state.hintsUsed = 0;
    state.locked = false;
    els.playEyebrow.textContent = "周末复习";
    els.playTitle.textContent = "全册复习包";
    els.parentHint.textContent = "混合练习已学内容，错题会优先出现。";
    showScreen("play");
    renderQuestion();
  }

  function currentQuestion() {
    return state.queue[state.index];
  }

  function renderQuestion() {
    const q = currentQuestion();
    if (!q) {
      finishRound();
      return;
    }
    state.locked = false;
    els.playProgress.textContent = `${state.index + 1}/${state.queue.length}`;
    if (q.promptHTML) {
      els.promptText.innerHTML = q.promptHTML;
    } else {
      els.promptText.textContent = q.prompt || "";
    }
    els.feedback.textContent = "";
    els.feedback.className = "feedback";
    els.choices.innerHTML = "";
    q.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `choice${q.textOnly || choice.textOnly ? " text-only" : ""}`;
      btn.dataset.id = choice.id;
      const pic = choice.icon
        ? `<span class="pic pic-${choice.icon}" aria-hidden="true"></span>`
        : `<span class="emoji">${choice.emoji || ""}</span>`;
      btn.innerHTML =
        q.textOnly || choice.textOnly
          ? `<span class="label">${choice.label}</span>`
          : `${pic}<span class="label">${choice.label}</span>`;
      btn.addEventListener("click", () => onChoose(choice.id, btn));
      els.choices.appendChild(btn);
    });
    if (q.type !== "look-word") speak(q.speakText);
  }

  function rememberWrong(trackKey) {
    if (!trackKey) return;
    const list = state.progress.reviewWrong.filter((k) => k !== trackKey);
    list.push(trackKey);
    state.progress.reviewWrong = list;
    saveProgress();
  }

  function clearWrong(trackKey) {
    state.progress.reviewWrong = state.progress.reviewWrong.filter((k) => k !== trackKey);
    saveProgress();
  }

  function onChoose(choiceId, btn) {
    if (state.locked) return;
    const q = currentQuestion();
    const firstTry = !q._retried;
    if (choiceId === q.answerId) {
      state.locked = true;
      btn.classList.add("correct");
      els.feedback.textContent = "对啦！";
      els.feedback.className = "feedback ok";
      if (firstTry) state.correctFirstTry += 1;
      clearWrong(q.trackKey);
      if (q.answerSpeak) speak(q.answerSpeak);
      setTimeout(() => {
        state.index += 1;
        if (state.index >= state.queue.length) finishRound();
        else renderQuestion();
      }, 700);
      return;
    }
    btn.classList.add("wrong");
    els.feedback.textContent = q.type === "look-word" ? "再看一看，再选一次" : "再听一次，再选一次";
    els.feedback.className = "feedback bad";
    q._retried = true;
    state.hintsUsed += 1;
    rememberWrong(q.trackKey);
    if (q.type !== "look-word") speak(q.speakText);
    setTimeout(() => btn.classList.remove("wrong"), 450);
  }

  function calcStars() {
    const total = state.queue.length || 1;
    const ratio = state.correctFirstTry / total;
    if (ratio >= 0.85 && state.hintsUsed <= 1) return 3;
    if (ratio >= 0.6) return 2;
    return 1;
  }

  function finishRound() {
    const stars = calcStars();
    if (state.mode === "level" && state.unitId && state.levelId) {
      const key = starKey(state.unitId, state.levelId);
      state.progress.stars[key] = Math.max(state.progress.stars[key] || 0, stars);
      saveProgress();
    }

    const unit = getUnit(state.unitId);
    const level = unit?.levels.find((l) => l.id === state.levelId);
    els.resultBadge.textContent = stars === 3 ? "闪亮通关" : stars === 2 ? "很棒" : "完成啦";
    els.resultStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    els.resultTitle.textContent = state.mode === "review" ? "复习包完成" : `${level?.title || "本关"}完成`;
    els.resultSummary.textContent = `一次答对 ${state.correctFirstTry}/${state.queue.length} 题`;
    els.resultParent.textContent =
      state.mode === "review" ? "周末复习完成。错题会留在下次复习包里。" : level?.summary || "";

    const nextBtn = document.getElementById("btn-next");
    if (state.mode === "review" || !unit || !level) {
      nextBtn.textContent = "回单元列表";
      nextBtn.dataset.action = "units";
    } else {
      const idx = unit.levels.findIndex((l) => l.id === level.id);
      if (idx >= unit.levels.length - 1) {
        const uIdx = UNITS.findIndex((u) => u.id === unit.id);
        if (uIdx < UNITS.length - 1 && unitBossDone(unit)) {
          nextBtn.textContent = "下一单元";
          nextBtn.dataset.action = "next-unit";
          nextBtn.dataset.nextUnit = UNITS[uIdx + 1].id;
        } else {
          nextBtn.textContent = "回单元列表";
          nextBtn.dataset.action = "units";
        }
      } else {
        nextBtn.textContent = "下一关";
        nextBtn.dataset.action = "next-level";
        nextBtn.dataset.nextLevel = unit.levels[idx + 1].id;
      }
    }
    showScreen("result");
  }

  function bindEvents() {
    document.getElementById("btn-start").addEventListener("click", () => {
      renderUnits();
      showScreen("units");
    });
    document.getElementById("btn-review").addEventListener("click", startReview);
    document.getElementById("btn-units-review").addEventListener("click", startReview);
    document.getElementById("btn-map-review").addEventListener("click", startReview);
    document.getElementById("btn-units-home").addEventListener("click", () => showScreen("home"));
    document.getElementById("btn-map-back").addEventListener("click", () => {
      renderUnits();
      showScreen("units");
    });
    document.getElementById("btn-play-back").addEventListener("click", () => {
      window.speechSynthesis?.cancel();
      if (state.mode === "review" || !state.unitId) {
        renderUnits();
        showScreen("units");
      } else {
        renderLevels();
        showScreen("map");
      }
    });
    document.getElementById("btn-listen").addEventListener("click", () => {
      const q = currentQuestion();
      if (q) {
        state.hintsUsed += 1;
        speak(q.speakText);
      }
    });
    document.getElementById("btn-retry").addEventListener("click", () => {
      if (state.mode === "review") startReview();
      else startLevel(state.unitId, state.levelId);
    });
    document.getElementById("btn-next").addEventListener("click", (e) => {
      const action = e.currentTarget.dataset.action;
      if (action === "next-level") startLevel(state.unitId, e.currentTarget.dataset.nextLevel);
      else if (action === "next-unit") openUnit(e.currentTarget.dataset.nextUnit);
      else {
        renderUnits();
        showScreen("units");
      }
    });
    document.getElementById("btn-result-map").addEventListener("click", () => {
      if (state.unitId) {
        renderLevels();
        showScreen("map");
      } else {
        renderUnits();
        showScreen("units");
      }
    });
    els.parentMode.addEventListener("change", (e) => setParentMode(e.target.checked));
  }

  bindEvents();
  setParentMode(els.parentMode.checked);
  showScreen("home");
})();
