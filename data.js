window.COURSE_DATA = {
  version: "2.0-week1-strict",
  student: {
    name: "Рома",
    weekNumber: 1,
    weekTitle: "Неделя 1: Железная база времён (A1 → A2)",
    goal: "Ровно 1 урок в день по порядку — без каши и перегруза"
  },

  weeksPlan: [
    { week: 1, title: "Неделя 1: База времён (BE, Прошлое, Обычно vs Сейчас, Неправильные глаголы, Вопросы)", status: "active" },
    { week: 2, title: "Неделя 2: Будущее (will / going to) и Условия (If...)", status: "locked" },
    { week: 3, title: "Неделя 3: Модальные глаголы (can, must, have to, should)", status: "locked" },
    { week: 4, title: "Неделя 4: Сравнения, количество и Зачёт уровня A2", status: "locked" },
    { week: 5, title: "Неделя 5: Present Perfect (опыт за жизнь и результат)", status: "locked" },
    { week: 6, title: "Неделя 6: Истории в прошлом (Past Continuous) и связки речи", status: "locked" },
    { week: 7, title: "Неделя 7: Страдательный залог (Passive Voice для мануалов и новостей)", status: "locked" },
    { week: 8, title: "Неделя 8: Живые диалоги, переписка, путешествия и переезд", status: "locked" },
    { week: 9, title: "Недели 9–12: Фразовые глаголы, фильмы с англ. субтитрами и выход на B1", status: "locked" }
  ],

  days: [
    {
      day: 1,
      id: "w1-d1",
      title: "Глагол BE: Сейчас (am/is/are) и Вчера (was/were)",
      subtitle: "Как говорить «кто / какой / где» без ошибок + базовые предлоги места",
      duration: "25–35 мин",
      cheat: {
        badge: "День 1 • Состояние / Где / Какой (BE)",
        color: "#38bdf8",
        triggers: "Нет действия (уставший, дома, инженер, холодный)",
        formula: "Сейчас: I am | he/she/it is | you/we/they are\nВчера: I/he/she/it was | you/we/they were\nОтрицание: isn't / aren't / wasn't / weren't (БЕЗ do/did!)",
        exampleEn: "Today I am at home. Yesterday I was at work, and I wasn't tired.",
        exampleRu: "Сегодня я дома. Вчера я был на работе, и я не устал."
      },
      tables: [
        {
          title: "📊 Таблица глагола BE (Кто / Какой / Где)",
          headers: ["Кто", "Сейчас (Today)", "Вчера (Yesterday)", "Отрицание (-)"],
          rows: [
            ["I (я)", "am", "was", "am not / wasn't"],
            ["he / she / it (он, она, отель, датчик)", "is", "was", "isn't / wasn't"],
            ["you / we / they (ты, мы, они, свечи)", "are", "were", "aren't / weren't"]
          ]
        }
      ],
      mistakes: [
        { bad: "I tired yesterday.", good: "I was tired yesterday.", why: "В английском нельзя пропускать связку «был» (was)." },
        { bad: "I didn't tired.", good: "I wasn't tired.", why: "«уставший» — это состояние, не действие → никаких didn't!" },
        { bad: "Today I am in home.", good: "Today I am at home.", why: "Устойчивая связка: дома = at home, на работе = at work." }
      ],
      rules: [
        {
          heading: "1. Когда нет действия — в английском ОБЯЗАТЕЛЕН глагол BE",
          text: "В русском мы говорим «Я дома» или «Он инженер» (без глагола). В английском так нельзя — всегда ставим связку am / is / are (сейчас) или was / were (вчера).",
          examples: [
            { en: "I am an engineer in Kazakhstan.", ru: "Я инженер в Казахстане. (I → am)" },
            { en: "The hotel is quiet and clean.", ru: "Отель тихий и чистый. (hotel = it → is)" },
            { en: "We are ready for the trip.", ru: "Мы готовы к поездке. (we → are)" },
            { en: "Yesterday I was at work.", ru: "Вчера я был на работе. (I вчера → was)" },
            { en: "The rooms were very comfortable.", ru: "Номера были очень удобными. (мн. ч. вчера → were)" }
          ]
        },
        {
          heading: "2. Отрицание и Вопрос с BE (никаких do / did!)",
          text: "Просто добавляем not (wasn't / weren't / isn't) или выносим am/is/are/was/were в начало вопроса.",
          examples: [
            { en: "I wasn't tired yesterday.", ru: "Я не устал вчера (не был уставшим)." },
            { en: "The oil pressure wasn't low.", ru: "Давление масла не было низким." },
            { en: "Are you at home now?", ru: "Ты сейчас дома?" },
            { en: "Were you at work yesterday?", ru: "Ты был на работе вчера?" }
          ]
        }
      ],
      vocab: [
        { en: "at home / at work", ru: "дома / на работе" },
        { en: "tired", ru: "уставший" },
        { en: "ready", ru: "готовый" },
        { en: "busy", ru: "занятой / загруженный" },
        { en: "quiet", ru: "тихий / спокойный" },
        { en: "trip", ru: "поездка" }
      ],
      drills: [
        { id: "d1_1", ru: "Вчера я был на работе.", sentence: "Yesterday I ___ at work.", options: ["am", "was", "did"], correct: 1, explain: "«Вчера» (yesterday) + где (состояние) + I → was." },
        { id: "d1_2", ru: "Я не устал вчера.", sentence: "I ___ tired yesterday.", options: ["didn't", "wasn't", "am not"], correct: 1, explain: "«tired» (уставший) — состояние в прошлом → wasn't (без did!)." },
        { id: "d1_3", ru: "Сегодня я дома.", sentence: "Today I ___ at home.", options: ["am", "was", "is"], correct: 0, explain: "Сегодня (сейчас) + I → am." },
        { id: "d1_4", ru: "Номера были тихими и чистыми.", sentence: "The rooms ___ quiet and clean.", options: ["was", "were", "did"], correct: 1, explain: "The rooms (множественное число) в прошлом → were." },
        { id: "d1_5", ru: "Ты был занят вчера?", sentence: "___ you busy yesterday?", options: ["Did", "Was", "Were"], correct: 2, explain: "«busy» (занят) — состояние, с «you» в прошлом всегда Were!" },
        { id: "d1_6", ru: "Отель не дорогой (expensive).", sentence: "The hotel ___ expensive.", options: ["doesn't", "isn't", "aren't"], correct: 1, explain: "The hotel (= it) + прилагательное expensive → isn't." }
      ],
      builders: [
        { id: "b1_1", ru: "Вчера я был на работе.", answer: "Yesterday I was at work", chunks: ["Yesterday", "I", "was", "at work"] },
        { id: "b1_2", ru: "Я не устал вчера.", answer: "I wasn't tired yesterday", chunks: ["I", "wasn't", "tired", "yesterday"] },
        { id: "b1_3", ru: "Сегодня мы готовы к поездке.", answer: "Today we are ready for the trip", chunks: ["Today", "we", "are", "ready", "for the trip"] },
        { id: "b1_4", ru: "Ты был дома вчера?", answer: "Were you at home yesterday", chunks: ["Were", "you", "at home", "yesterday"] },
        { id: "b1_5", ru: "Сегодня я дома.", answer: "Today I am at home", chunks: ["Today", "I", "am", "at home"] },
        { id: "b1_6", ru: "Отель был тихим и чистым.", answer: "The hotel was quiet and clean", chunks: ["The hotel", "was", "quiet", "and clean"] },
        { id: "b1_7", ru: "Номера не были дорогими.", answer: "The rooms weren't expensive", chunks: ["The rooms", "weren't", "expensive"] },
        { id: "b1_8", ru: "Давление масла было нормальным.", answer: "The oil pressure was normal", chunks: ["The oil pressure", "was", "normal"] },
        { id: "b1_9", ru: "Ты был занят вчера?", answer: "Were you busy yesterday", chunks: ["Were", "you", "busy", "yesterday"] },
        { id: "b1_10", ru: "Моя работа очень интересная.", answer: "My job is very interesting", chunks: ["My job", "is", "very", "interesting"] }
      ],
      cards: [
        { id: "w1d1_c1", ru: "Вчера я был на работе.", en: "Yesterday I was at work.", note: "Состояние/где в прошлом: I was + at work" },
        { id: "w1d1_c2", ru: "Я не устал вчера.", en: "I wasn't tired yesterday.", note: "tired = уставший (состояние → wasn't)" },
        { id: "w1d1_c3", ru: "Сегодня я дома.", en: "Today I am at home.", note: "дома = at home (НЕ in home!)" },
        { id: "w1d1_c4", ru: "Отель был тихим и чистым.", en: "The hotel was quiet and clean.", note: "quiet = тихий, clean = чистый" },
        { id: "w1d1_c5", ru: "Ты был занят вчера?", en: "Were you busy yesterday?", note: "Вопрос о состоянии с you → Were you...?" },
        { id: "w1d1_c6", ru: "Давление масла было нормальным.", en: "The oil pressure was normal.", note: "oil pressure (ед. ч.) → was" }
      ],
      reading: {
        title: "Текст Дня 1: Знакомство и мой обычный день",
        sentences: [
          { en: "Hi! My name is Roma, and I am from Kazakhstan.", ru: "Привет! Меня зовут Рома, и я из Казахстана." },
          { en: "I am a service engineer, and my job is very interesting.", ru: "Я сервисный инженер, и моя работа очень интересная." },
          { en: "Yesterday was a busy day at work.", ru: "Вчера был загруженный день на работе." },
          { en: "In the morning, the weather was cold, and the roads were icy.", ru: "Утром погода была холодной, а дороги были скользкими." },
          { en: "In the evening, I was tired, but I was happy with the result.", ru: "Вечером я устал, но был доволен результатом." },
          { en: "Today I am at home, and everything is calm and quiet.", ru: "Сегодня я дома, и всё спокойно и тихо." },
          { en: "I am ready to learn English step by step!", ru: "Я готов учить английский шаг за шагом!" }
        ]
      },
      homework: [
        { id: "hw1_1", prompt: "Сегодня я дома.", hint: "I am + at home", answer: "Today I am at home." },
        { id: "hw1_2", prompt: "Вчера я не был на работе.", hint: "Отрицание в прошлом: wasn't at work", answer: "Yesterday I wasn't at work." },
        { id: "hw1_3", prompt: "Отель был тихим.", hint: "The hotel was quiet.", answer: "The hotel was quiet." },
        { id: "hw1_4", prompt: "Ты устал вчера? (Был ли ты уставшим?)", hint: "Вопрос с you в прошлом: Were you...?", answer: "Were you tired yesterday?" },
        { id: "hw1_5", prompt: "Свечи зажигания были старыми.", hint: "Множественное число в прошлом: were", answer: "The spark plugs were old." }
      ]
    },

    {
      day: 2,
      id: "w1-d2",
      title: "Прошлое время: Действие (V2 / didn't / Did)",
      subtitle: "Разделяем «что делал» (did) и «какой/где был» (was/were)",
      duration: "25–35 мин",
      cheat: {
        badge: "День 2 • Прошлое (Действие)",
        color: "#f59e0b",
        triggers: "yesterday (вчера), last night (вчера вечером), last week",
        formula: "(+) Глагол + ed (worked, watched, checked, stopped)\n(-) didn't + 1-я форма (didn't work!)\n(?) Did + кто + 1-я форма? (Did you watch...?)",
        exampleEn: "Yesterday I watched a movie. I didn't work last night.",
        exampleRu: "Вчера я посмотрел фильм. Я не работал вчера вечером."
      },
      tables: [
        {
          title: "📊 Таблица: Действие в прошлом (Past Simple)",
          headers: ["Тип", "Схема", "Пример (EN)", "Перевод (RU)"],
          rows: [
            ["(+) Утверждение", "Кто + глагол-ed", "I watched a movie.", "Я посмотрел фильм."],
            ["(-) Отрицание", "Кто + didn't + V1", "The sensor didn't work.", "Датчик не работал."],
            ["(?) Вопрос", "Did + кто + V1?", "Did you check the oil?", "Ты проверил масло?"]
          ]
        }
      ],
      mistakes: [
        { bad: "The sensor didn't worked.", good: "The sensor didn't work.", why: "didn't уже показал прошлое — окончание -ed убираем!" },
        { bad: "The movie didn't boring.", good: "The movie wasn't boring.", why: "«скучный» — это состояние (какой?), поэтому wasn't, а не didn't." }
      ],
      rules: [
        {
          heading: "1. Действие в прошлом — добавляем -ed (в утверждении)",
          text: "Если в предложении есть ДЕЙСТВИЕ (смотрел, работал, проверял, остановился, заменил) — в утверждении добавляем окончание -ed.",
          examples: [
            { en: "I watched a great movie last night.", ru: "Я посмотрел отличный фильм вчера вечером." },
            { en: "We checked the hotel online.", ru: "Мы проверили отель онлайн." },
            { en: "The engine stopped at 6 a.m.", ru: "Двигатель остановился в 6 утра." }
          ]
        },
        {
          heading: "2. Отрицание и Вопрос: did / didn't забирает прошлое на себя!",
          text: "Как только появляется did или didn't, окончание -ed у основного глагола ИСЧЕЗАЕТ! Глагол становится обычным (1-я форма).",
          examples: [
            { en: "The sensor didn't work yesterday.", ru: "Датчик не работал вчера. (НЕ didn't worked!)" },
            { en: "I didn't like the movie.", ru: "Мне не понравился фильм." },
            { en: "Did you watch the new film?", ru: "Ты посмотрел новый фильм?" },
            { en: "Did you replace the filter?", ru: "Ты заменил фильтр?" }
          ]
        }
      ],
      vocab: [
        { en: "watch (watched)", ru: "смотреть фильм/видео" },
        { en: "like (liked)", ru: "нравиться" },
        { en: "check (checked)", ru: "проверять" },
        { en: "replace (replaced)", ru: "заменять" },
        { en: "last night", ru: "вчера вечером / прошлой ночью" },
        { en: "subtitles", ru: "субтитры" }
      ],
      drills: [
        { id: "d2_1", ru: "Мне не понравился этот фильм.", sentence: "I ___ like this movie.", options: ["wasn't", "didn't", "don't"], correct: 1, explain: "«like» — действие в прошлом → didn't + 1-я форма." },
        { id: "d2_2", ru: "Датчик не работал вчера.", sentence: "The sensor didn't ___ yesterday.", options: ["worked", "working", "work"], correct: 2, explain: "После didn't глагол ВСЕГДА в 1-й форме → work!" },
        { id: "d2_3", ru: "Ты смотрел фильм вчера вечером?", sentence: "___ you watch a movie last night?", options: ["Were", "Did", "Do"], correct: 1, explain: "«watch» — действие в прошлом → Did you watch?" },
        { id: "d2_4", ru: "Фильм был очень интересным.", sentence: "The movie ___ very interesting.", options: ["did", "was", "were"], correct: 1, explain: "Нет действия (какой фильм?) → возвращаемся к Дню 1 → was!" },
        { id: "d2_5", ru: "Мы заменили фильтр на прошлой неделе.", sentence: "We ___ the filter last week.", options: ["replace", "replaced", "did replaced"], correct: 1, explain: "Утверждение в прошлом: глагол + ed → replaced." },
        { id: "d2_6", ru: "Двигатель не остановился.", sentence: "The engine ___ stop.", options: ["wasn't", "didn't", "not"], correct: 1, explain: "«stop» — действие в прошлом → didn't stop." }
      ],
      builders: [
        { id: "b2_1", ru: "Я посмотрел отличный фильм вчера вечером.", answer: "I watched a great movie last night", chunks: ["I", "watched", "a great movie", "last night"] },
        { id: "b2_2", ru: "Датчик не работал вчера.", answer: "The sensor didn't work yesterday", chunks: ["The sensor", "didn't", "work", "yesterday"] },
        { id: "b2_3", ru: "Тебе понравился фильм?", answer: "Did you like the movie", chunks: ["Did", "you", "like", "the movie"] },
        { id: "b2_4", ru: "Мы заменили фильтр на прошлой неделе.", answer: "We replaced the filter last week", chunks: ["We", "replaced", "the filter", "last week"] },
        { id: "b2_5", ru: "Мне не понравился этот отель.", answer: "I didn't like this hotel", chunks: ["I", "didn't", "like", "this hotel"] },
        { id: "b2_6", ru: "Ты проверил давление масла?", answer: "Did you check the oil pressure", chunks: ["Did", "you", "check", "the oil pressure"] },
        { id: "b2_7", ru: "Двигатель остановился вчера.", answer: "The engine stopped yesterday", chunks: ["The engine", "stopped", "yesterday"] },
        { id: "b2_8", ru: "Двигатель не остановился.", answer: "The engine didn't stop", chunks: ["The engine", "didn't", "stop"] },
        { id: "b2_9", ru: "Вчера вечером я остался дома.", answer: "Last night I stayed at home", chunks: ["Last night", "I", "stayed", "at home"] },
        { id: "b2_10", ru: "Я проверил пять новых слов.", answer: "I checked five new words", chunks: ["I", "checked", "five", "new words"] }
      ],
      cards: [
        { id: "w1d2_c1", ru: "Я посмотрел отличный фильм вчера вечером.", en: "I watched a great movie last night.", note: "last night = вчера вечером" },
        { id: "w1d2_c2", ru: "Мне не понравился этот фильм.", en: "I didn't like this movie.", note: "didn't + 1-я форма (like)" },
        { id: "w1d2_c3", ru: "Тебе понравился фильм?", en: "Did you like the movie?", note: "Did + you + 1-я форма" },
        { id: "w1d2_c4", ru: "Датчик не работал вчера.", en: "The sensor didn't work yesterday.", note: "didn't + work (без -ed!)" },
        { id: "w1d2_c5", ru: "Мы заменили фильтр на прошлой неделе.", en: "We replaced the filter last week.", note: "replace → replaced" },
        { id: "w1d2_c6", ru: "Ты проверил давление масла?", en: "Did you check the oil pressure?", note: "Did + you + check" }
      ],
      reading: {
        title: "Текст Дня 2: Вечер кино с субтитрами",
        sentences: [
          { en: "Last night I stayed at home and watched a new action movie.", ru: "Вчера вечером я остался дома и посмотрел новый боевик." },
          { en: "I didn't watch it in Russian — I tried English with subtitles.", ru: "Я не стал смотреть его на русском — я попробовал на английском с субтитрами." },
          { en: "The movie was really exciting, and I liked the main actor.", ru: "Фильм был очень захватывающим, и мне понравился главный актёр." },
          { en: "Sometimes the actors talked very fast, so I paused the video.", ru: "Иногда актёры говорили очень быстро, поэтому я ставил видео на паузу." },
          { en: "I checked five new words and saved them.", ru: "Я проверил пять новых слов и сохранил их." },
          { en: "It wasn't hard at all, and I enjoyed the evening!", ru: "Это было совсем несложно, и мне очень понравился вечер!" }
        ]
      },
      homework: [
        { id: "hw2_1", prompt: "Вчера вечером я посмотрел фильм дома.", hint: "watched a movie at home last night", answer: "Last night I watched a movie at home." },
        { id: "hw2_2", prompt: "Мне не понравился отель.", hint: "didn't like + the hotel", answer: "I didn't like the hotel." },
        { id: "hw2_3", prompt: "Ты проверил уровень масла?", hint: "Did you check the oil level?", answer: "Did you check the oil level?" },
        { id: "hw2_4", prompt: "Двигатель остановился вчера.", hint: "The engine stopped yesterday.", answer: "The engine stopped yesterday." },
        { id: "hw2_5", prompt: "Фильм не был скучным (boring).", hint: "Внимание: нет действия → wasn't boring!", answer: "The movie wasn't boring." }
      ]
    },

    {
      day: 3,
      id: "w1-d3",
      title: "Настоящее: Обычно (Present Simple) vs Сейчас (Continuous)",
      subtitle: "Закрываем главную ошибку: usually — БЕЗ -ing, now — С am/is/are + -ing!",
      duration: "25–35 мин",
      cheat: {
        badge: "День 3 • Обычно vs Прямо сейчас",
        color: "#10b981",
        triggers: "Обычно: usually, every morning | Сейчас: now, right now, today",
        formula: "Обычно: I drink / He checks (+s для he/she/it, БЕЗ -ing!)\nСейчас: am / is / are + глагол-ing (I am drinking / He is checking)",
        exampleEn: "He checks oil every morning. Right now he is drinking tea.",
        exampleRu: "Он проверяет масло каждое утро. Прямо сейчас он пьёт чай."
      },
      tables: [
        {
          title: "📊 Сравнение: Обычно (слева) vs Прямо сейчас (справа)",
          headers: ["Что", "🔵 ОБЫЧНО (Present Simple)", "🟢 ПРЯМО СЕЙЧАС (Continuous)"],
          rows: [
            ["Слова-маяки", "usually, always, every morning", "now, right now, today"],
            ["(+) I / we / you", "I usually drink coffee.", "Today I am drinking tea."],
            ["(+) he / she / it", "He checks oil. (добавляем -s!)", "He is checking oil now."],
            ["(-) Отрицание", "I don't work / He doesn't work", "I am not working / He isn't working"],
            ["(?) Вопрос", "Do you work? / Does it run?", "Are you working? / Is it running?"]
          ]
        }
      ],
      mistakes: [
        { bad: "I usually drinking coffee.", good: "I usually drink coffee.", why: "Со словом usually НИКАКОГО -ing не ставим!" },
        { bad: "He is checking oil every morning.", good: "He checks oil every morning.", why: "«каждое утро» — регулярно, значит Present Simple (+s для he)." }
      ],
      rules: [
        {
          heading: "1. Регулярно / Обычно → НИКАКОГО -ing!",
          text: "Видишь маяки usually (обычно), always (всегда), every morning (каждое утро) — ставь простой глагол! Только для he / she / it (он, она, двигатель) добавляем -s.",
          examples: [
            { en: "I usually drink coffee in the morning.", ru: "Я обычно пью кофе утром. (usually → drink, НЕ drinking!)" },
            { en: "He checks the oil pressure every morning.", ru: "Он проверяет давление масла каждое утро. (he → checks!)" },
            { en: "Usually I don't work at home.", ru: "Обычно я не работаю дома." }
          ]
        },
        {
          heading: "2. Прямо сейчас / Временно сегодня → am / is / are + глагол-ing",
          text: "Видишь now, right now, today — обязательно ставь am/is/are и хвост -ing.",
          examples: [
            { en: "Today I am drinking tea.", ru: "Сегодня я пью чай (временно)." },
            { en: "Right now I am checking the error log.", ru: "Прямо сейчас я проверяю журнал ошибок." },
            { en: "We are waiting for a spare part.", ru: "Мы ждём запчасть (сейчас)." },
            { en: "Is the engine running now?", ru: "Двигатель сейчас работает?" }
          ]
        }
      ],
      vocab: [
        { en: "usually", ru: "обычно (одна s, две l)" },
        { en: "every morning", ru: "каждое утро" },
        { en: "right now", ru: "прямо сейчас" },
        { en: "wait for", ru: "ждать (что-то / кого-то)" },
        { en: "spare part", ru: "запчасть" },
        { en: "run smoothly", ru: "работать плавно" }
      ],
      drills: [
        { id: "d3_1", ru: "Я обычно пью кофе утром.", sentence: "I usually ___ coffee in the morning.", options: ["drink", "am drinking", "drinking"], correct: 0, explain: "Маяк «usually» → простой глагол drink, БЕЗ -ing!" },
        { id: "d3_2", ru: "Он проверяет почту каждое утро.", sentence: "He ___ his email every morning.", options: ["is checking", "checks", "check"], correct: 1, explain: "Маяк «every morning» → регулярно → he checks (с -s, без -ing!)." },
        { id: "d3_3", ru: "Прямо сейчас я проверяю журнал ошибок.", sentence: "Right now I ___ the error log.", options: ["check", "checking", "am checking"], correct: 2, explain: "Маяк «Right now» → am + checking!" },
        { id: "d3_4", ru: "Двигатель обычно работает плавно.", sentence: "The engine usually ___ smoothly.", options: ["runs", "is running", "run"], correct: 0, explain: "usually + the engine (= it) → runs!" },
        { id: "d3_5", ru: "Двигатель сейчас работает?", sentence: "___ the engine running now?", options: ["Does", "Is", "Did"], correct: 1, explain: "Есть «running» и «now» → вопрос только через Is!" },
        { id: "d3_6", ru: "Обычно я не работаю дома.", sentence: "Usually I ___ work at home.", options: ["am not", "don't", "didn't"], correct: 1, explain: "Обычно (Present Simple) + действие work → don't work." }
      ],
      builders: [
        { id: "b3_1", ru: "Я обычно пью кофе утром.", answer: "I usually drink coffee in the morning", chunks: ["I", "usually", "drink", "coffee", "in the morning"] },
        { id: "b3_2", ru: "Сегодня я пью чай.", answer: "Today I am drinking tea", chunks: ["Today", "I", "am", "drinking", "tea"] },
        { id: "b3_3", ru: "Он проверяет давление масла каждое утро.", answer: "He checks the oil pressure every morning", chunks: ["He", "checks", "the oil pressure", "every morning"] },
        { id: "b3_4", ru: "Прямо сейчас мы ждём запчасть.", answer: "Right now we are waiting for a spare part", chunks: ["Right now", "we", "are", "waiting for", "a spare part"] },
        { id: "b3_5", ru: "Двигатель обычно работает плавно.", answer: "The engine usually runs smoothly", chunks: ["The engine", "usually", "runs", "smoothly"] },
        { id: "b3_6", ru: "Прямо сейчас я проверяю журнал ошибок.", answer: "Right now I am checking the error log", chunks: ["Right now", "I", "am", "checking", "the error log"] },
        { id: "b3_7", ru: "Обычно я не работаю дома.", answer: "Usually I don't work at home", chunks: ["Usually", "I", "don't", "work", "at home"] },
        { id: "b3_8", ru: "Двигатель сейчас работает?", answer: "Is the engine running now", chunks: ["Is", "the engine", "running", "now"] },
        { id: "b3_9", ru: "Мой коллега проверяет датчик сейчас.", answer: "My colleague is testing the sensor now", chunks: ["My colleague", "is", "testing", "the sensor", "now"] },
        { id: "b3_10", ru: "Он обычно не пьёт чай вечером.", answer: "He doesn't usually drink tea in the evening", chunks: ["He", "doesn't", "usually", "drink tea", "in the evening"] }
      ],
      cards: [
        { id: "w1d3_c1", ru: "Я обычно пью кофе утром, но сегодня пью чай.", en: "I usually drink coffee in the morning, but today I am drinking tea.", note: "usually → drink; today → am drinking" },
        { id: "w1d3_c2", ru: "Он проверяет давление масла каждое утро.", en: "He checks the oil pressure every morning.", note: "every morning → checks (без -ing!)" },
        { id: "w1d3_c3", ru: "Прямо сейчас я проверяю журнал ошибок.", en: "Right now I am checking the error log.", note: "checking — пишется через ck" },
        { id: "w1d3_c4", ru: "Двигатель обычно работает плавно.", en: "The engine usually runs smoothly.", note: "engine (одна g) → runs" },
        { id: "w1d3_c5", ru: "Мы ждём запчасть.", en: "We are waiting for a spare part.", note: "wait for = ждать" },
        { id: "w1d3_c6", ru: "Обычно я не работаю дома.", en: "Usually I don't work at home.", note: "usually (одна s, две l); at home" }
      ],
      reading: {
        title: "Текст Дня 3: Обычное утро и срочный выезд",
        sentences: [
          { en: "Usually I wake up at 7 a.m. and drink coffee in the morning.", ru: "Обычно я просыпаюсь в 7 утра и пью кофе." },
          { en: "Every week, I visit different sites and check gas engines.", ru: "Каждую неделю я езжу на разные объекты и проверяю газовые двигатели." },
          { en: "Usually the engines run smoothly, and the work is calm.", ru: "Обычно двигатели работают плавно, и работа спокойная." },
          { en: "Today is different — right now I am sitting at a customer site.", ru: "Сегодня всё иначе — прямо сейчас я нахожусь на объекте заказчика." },
          { en: "The engine is making a strange noise, so I am checking the error log.", ru: "Двигатель издаёт странный шум, поэтому я проверяю журнал ошибок." },
          { en: "My colleague is testing the sensor, and we are waiting for a spare part.", ru: "Мой коллега проверяет датчик, а мы ждём запчасть." }
        ]
      },
      homework: [
        { id: "hw3_1", prompt: "Я обычно пью чай вечером.", hint: "usually + drink (без -ing!)", answer: "I usually drink tea in the evening." },
        { id: "hw3_2", prompt: "Он проверяет двигатель каждое утро.", hint: "every morning → He checks (не забудь -s!)", answer: "He checks the engine every morning." },
        { id: "hw3_3", prompt: "Прямо сейчас я смотрю фильм.", hint: "Right now I am watching a movie.", answer: "Right now I am watching a movie." },
        { id: "hw3_4", prompt: "Мы ждём такси прямо сейчас.", hint: "We are waiting for a taxi right now.", answer: "We are waiting for a taxi right now." },
        { id: "hw3_5", prompt: "Обычно он не работает дома.", hint: "Отрицание для he: doesn't work", answer: "Usually he doesn't work at home." }
      ]
    },

    {
      day: 4,
      id: "w1-d4",
      title: "Топ-12 неправильных глаголов (Жизнь и путешествия)",
      subtitle: "Самые частые слова, без которых нельзя рассказать о поездке или дне",
      duration: "25–35 мин",
      cheat: {
        badge: "День 4 • Топ-12 неправильных глаголов",
        color: "#a78bfa",
        triggers: "2-я форма нужна ТОЛЬКО в утверждении (+) в прошлом!",
        formula: "go→went | buy→bought | see→saw | take→took | find→found | have→had\nget→got | make→made | drink→drank | eat→ate | write→wrote | speak→spoke\nПосле didn't / Did — ВСЕГДА 1-я форма (didn't go, Did you buy?)!",
        exampleEn: "Yesterday I bought a ticket and went to the mountains. I didn't take a bus.",
        exampleRu: "Вчера я купил билет и поехал в горы. Я не садился на автобус."
      },
      tables: [
        {
          title: "📊 Таблица: Топ-12 самых нужных неправильных глаголов",
          headers: ["V1 (обычно / после didn't)", "V2 (вчера +)", "Перевод", "V1 → V2 (ещё 6)"],
          rows: [
            ["go", "went", "идти / ехать", "get → got (добраться)"],
            ["buy", "bought", "покупать", "make → made (сделать)"],
            ["see", "saw", "видеть", "drink → drank (пить)"],
            ["take", "took", "брать", "eat → ate (есть)"],
            ["find", "found", "находить", "write → wrote (писать)"],
            ["have", "had", "иметь / ужинать", "speak → spoke (говорить)"]
          ]
        }
      ],
      mistakes: [
        { bad: "I didn't went to work.", good: "I didn't go to work.", why: "После didn't глагол ВСЕГДА возвращается в 1-ю колонку (V1)!" },
        { bad: "Did you bought coffee?", good: "Did you buy coffee?", why: "После Did тоже ВСЕГДА 1-я колонка (buy)!" }
      ],
      rules: [
        {
          heading: "1. Первая шестёрка (самые нужные каждый день)",
          text: "Слушай 🔊 и повторяй парами вслух! Помни: 2-я форма только в (+), после didn't и Did всегда возвращаем 1-ю форму!",
          examples: [
            { en: "go → went | We went to the mountains.", ru: "ехать/идти → поехали | Мы поехали в горы." },
            { en: "buy → bought | I bought a plane ticket.", ru: "покупать → купил | Я купил билет на самолёт." },
            { en: "see → saw | We saw a beautiful lake.", ru: "видеть → видели | Мы видели красивое озеро." },
            { en: "take → took | He took a taxi to the hotel.", ru: "брать → взял | Он взял такси до отеля." },
            { en: "find → found | We found a great cafe.", ru: "находить → нашли | Мы нашли отличное кафе." },
            { en: "have → had | We had dinner together.", ru: "иметь (ужинать) → поужинали | Мы поужинали вместе." }
          ]
        },
        {
          heading: "2. Вторая шестёрка (еда, дорога, общение)",
          text: "Эти 6 глаголов постоянно встречаются в историях и на работе:",
          examples: [
            { en: "get → got | We got to the lake in two hours.", ru: "добираться → добрались | Мы добрались до озера за два часа." },
            { en: "drink → drank / eat → ate | I drank coffee and ate soup.", ru: "пить → выпил / есть → съел | Я выпил кофе и съел суп." },
            { en: "make → made | She made hot tea.", ru: "делать/готовить → сделала | Она сделала горячий чай." },
            { en: "write → wrote / speak → spoke | I wrote an email and spoke with the manager.", ru: "писать → написал / говорить → поговорил | Я написал письмо и поговорил с менеджером." }
          ]
        }
      ],
      vocab: [
        { en: "go → went", ru: "идти/ехать → пошёл/поехал" },
        { en: "buy → bought", ru: "покупать → купил" },
        { en: "see → saw", ru: "видеть → видел" },
        { en: "take → took", ru: "брать → взял" },
        { en: "find → found", ru: "находить → нашёл" },
        { en: "write → wrote", ru: "писать → написал" }
      ],
      drills: [
        { id: "d4_1", ru: "Вчера я купил билет.", sentence: "Yesterday I ___ a ticket.", options: ["buyed", "bought", "buy"], correct: 1, explain: "buy → bought (неправильный глагол!)." },
        { id: "d4_2", ru: "Мы видели красивое озеро.", sentence: "We ___ a beautiful lake.", options: ["saw", "seen", "see"], correct: 0, explain: "see → saw (2-я форма в утверждении)." },
        { id: "d4_3", ru: "Он взял такси до отеля.", sentence: "He ___ a taxi to the hotel.", options: ["taked", "took", "take"], correct: 1, explain: "take → took." },
        { id: "d4_4", ru: "Мы быстро нашли проблему.", sentence: "We ___ the problem quickly.", options: ["found", "finded", "find"], correct: 0, explain: "find → found." },
        { id: "d4_5", ru: "Вчера я не поехал в офис.", sentence: "Yesterday I didn't ___ to the office.", options: ["went", "gone", "go"], correct: 2, explain: "ЛОВУШКА! После didn't — ВСЕГДА 1-я форма → go!" },
        { id: "d4_6", ru: "Ты купил кофе?", sentence: "Did you ___ coffee?", options: ["bought", "buy", "buying"], correct: 1, explain: "После Did — ВСЕГДА 1-я форма → buy!" }
      ],
      builders: [
        { id: "b4_1", ru: "Вчера я купил билет на самолёт.", answer: "Yesterday I bought a plane ticket", chunks: ["Yesterday", "I", "bought", "a plane ticket"] },
        { id: "b4_2", ru: "Он взял такси до отеля.", answer: "He took a taxi to the hotel", chunks: ["He", "took", "a taxi", "to the hotel"] },
        { id: "b4_3", ru: "Мы быстро нашли проблему.", answer: "We found the problem quickly", chunks: ["We", "found", "the problem", "quickly"] },
        { id: "b4_4", ru: "Вчера я не пошёл на работу.", answer: "Yesterday I didn't go to work", chunks: ["Yesterday", "I", "didn't", "go", "to work"] },
        { id: "b4_5", ru: "Мы видели красивое озеро.", answer: "We saw a beautiful lake", chunks: ["We", "saw", "a beautiful", "lake"] },
        { id: "b4_6", ru: "Я написал короткий отчёт вчера.", answer: "I wrote a short report yesterday", chunks: ["I", "wrote", "a short report", "yesterday"] },
        { id: "b4_7", ru: "Мы поужинали в небольшом кафе.", answer: "We had dinner at a small cafe", chunks: ["We", "had dinner", "at a small", "cafe"] },
        { id: "b4_8", ru: "На прошлых выходных мы поехали в горы.", answer: "Last weekend we went to the mountains", chunks: ["Last weekend", "we", "went", "to the mountains"] },
        { id: "b4_9", ru: "Ты купил кофе утром?", answer: "Did you buy coffee in the morning", chunks: ["Did", "you", "buy", "coffee", "in the morning"] },
        { id: "b4_10", ru: "Мы выпили горячий чай и съели суп.", answer: "We drank hot tea and ate soup", chunks: ["We", "drank", "hot tea", "and ate", "soup"] }
      ],
      cards: [
        { id: "w1d4_c1", ru: "Вчера я купил билет на самолёт.", en: "Yesterday I bought a plane ticket.", note: "buy → bought" },
        { id: "w1d4_c2", ru: "Мы видели красивое озеро.", en: "We saw a beautiful lake.", note: "see → saw" },
        { id: "w1d4_c3", ru: "Он взял такси до отеля.", en: "He took a taxi to the hotel.", note: "take → took" },
        { id: "w1d4_c4", ru: "Мы быстро нашли проблему.", en: "We found the problem quickly.", note: "find → found" },
        { id: "w1d4_c5", ru: "Я написал короткий отчёт.", en: "I wrote a short report.", note: "write → wrote" },
        { id: "w1d4_c6", ru: "Мы поужинали в небольшом кафе.", en: "We had dinner at a small cafe.", note: "have dinner → had dinner" }
      ],
      reading: {
        title: "Текст Дня 4: Поездка в горы на выходные",
        sentences: [
          { en: "Last weekend, we went to the mountains near Almaty.", ru: "На прошлых выходных мы поехали в горы рядом с Алматы." },
          { en: "We got to the mountain lake in two hours and saw amazing views.", ru: "Мы добрались до горного озера за два часа и увидели потрясающие виды." },
          { en: "I took a lot of photos on my phone.", ru: "Я сделал много фотографий на телефон." },
          { en: "In the evening, it was cold, so we found a warm cafe.", ru: "Вечером было холодно, поэтому мы нашли тёплое кафе." },
          { en: "We drank hot tea, ate soup, and had a great dinner.", ru: "Мы выпили горячего чаю, съели суп и отлично поужинали." },
          { en: "I didn't think about work at all — it was a fantastic weekend!", ru: "Я вообще не думал о работе — это были фантастические выходные!" }
        ]
      },
      homework: [
        { id: "hw4_1", prompt: "Вчера мы поехали в горы.", hint: "go → went; to the mountains", answer: "Yesterday we went to the mountains." },
        { id: "hw4_2", prompt: "Я купил кофе и выпил его утром.", hint: "bought coffee; drank it in the morning", answer: "I bought coffee and drank it in the morning." },
        { id: "hw4_3", prompt: "Мы нашли отличное кафе.", hint: "find → found", answer: "We found a great cafe." },
        { id: "hw4_4", prompt: "Я написал письмо менеджеру вчера.", hint: "write → wrote; to the manager", answer: "I wrote an email to the manager yesterday." },
        { id: "hw4_5", prompt: "Ты видел наш новый фильм?", hint: "Did + 1-я форма: Did you see...?", answer: "Did you see our new movie?" }
      ]
    },

    {
      day: 5,
      id: "w1-d5",
      title: "Предлоги времени и места (in / at / on)",
      subtitle: "Закрываем путаницу с «утром», «дома», «в пятницу», «в аэропорту»",
      duration: "25–30 мин",
      cheat: {
        badge: "День 5 • 3 коробки предлогов (in / at / on)",
        color: "#fb7185",
        triggers: "Запоминаем готовыми связками!",
        formula: "IN (части дня / страны / города): in the morning, in the evening, in Austria\nAT (точки / часы): at home, at work, at the airport, at 8 a.m.\nON (дни недели / командировка): on Monday, on Friday, on a business trip",
        exampleEn: "On Friday I arrived at the airport in the morning.",
        exampleRu: "В пятницу я приехал в аэропорт утром."
      },
      tables: [
        {
          title: "📊 3 коробки предлогов (просто запомни по колонкам!)",
          headers: ["📦 IN (внутри / части дня)", "📍 AT (точка / часы)", "📅 ON (дни / командировка)"],
          rows: [
            ["in the morning (утром)", "at home (дома)", "on Monday (в понедельник)"],
            ["in the evening (вечером)", "at work (на работе)", "on Friday (в пятницу)"],
            ["in Kazakhstan / in Vienna", "at the airport (в аэропорту)", "on a business trip (в командировке)"],
            ["in the afternoon (днём)", "at 7 a.m. (в 7 утра)", "on the weekend (на выходных)"]
          ]
        }
      ],
      mistakes: [
        { bad: "to morning / in home", good: "in the morning / at home", why: "Части дня → IN, дома/на работе → AT." },
        { bad: "In Friday I fly home.", good: "On Friday I fly home.", why: "С днями недели ВСЕГДА предлог ON!" }
      ],
      rules: [
        {
          heading: "1. Коробка IN (внутри страны/города + части дня)",
          text: "Запомни: «утром» — это ВСЕГДА in the morning, «вечером» — in the evening.",
          examples: [
            { en: "I drink coffee in the morning.", ru: "Я пью кофе утром." },
            { en: "We arrived in Vienna in the afternoon.", ru: "Мы прилетели в Вену днём." },
            { en: "I live in Kazakhstan.", ru: "Я живу в Казахстане." }
          ]
        },
        {
          heading: "2. Коробка AT (конкретная точка + точное время)",
          text: "Дома, на работе, в аэропорту, в 8 утра — всё это AT!",
          examples: [
            { en: "I am at home / at work / at the airport.", ru: "Я дома / на работе / в аэропорту." },
            { en: "My flight left at 7 a.m.", ru: "Мой рейс вылетел в 7 утра." }
          ]
        },
        {
          heading: "3. Коробка ON (дни недели + командировка)",
          text: "С любым днём недели — только ON! И «в командировке» — on a business trip.",
          examples: [
            { en: "On Monday I was on a business trip.", ru: "В понедельник я был в командировке." },
            { en: "On Friday I am flying home.", ru: "В пятницу я лечу домой." }
          ]
        }
      ],
      vocab: [
        { en: "in the morning / evening", ru: "утром / вечером" },
        { en: "at the airport", ru: "в аэропорту" },
        { en: "on Monday / Friday", ru: "в понедельник / в пятницу" },
        { en: "on a business trip", ru: "в командировке" },
        { en: "flight", ru: "рейс / перелёт" },
        { en: "reservation", ru: "бронь (в отеле)" }
      ],
      drills: [
        { id: "d5_1", ru: "Я обычно пью кофе утром.", sentence: "I usually drink coffee ___.", options: ["to morning", "in the morning", "at morning"], correct: 1, explain: "Части дня → in the morning / in the evening." },
        { id: "d5_2", ru: "Вчера я был дома.", sentence: "Yesterday I was ___.", options: ["in home", "at home", "on home"], correct: 1, explain: "«Дома» — всегда at home!" },
        { id: "d5_3", ru: "В пятницу я лечу домой.", sentence: "___ Friday I am flying home.", options: ["In", "At", "On"], correct: 2, explain: "С днями недели всегда ON: on Friday!" },
        { id: "d5_4", ru: "Мой рейс вылетел в 7 утра.", sentence: "My flight left ___ 7 a.m.", options: ["in", "on", "at"], correct: 2, explain: "Точное время (часы) → всегда AT!" },
        { id: "d5_5", ru: "Я сейчас в командировке.", sentence: "I am ___ a business trip right now.", options: ["in", "on", "at"], correct: 1, explain: "Устойчивая фраза: on a business trip." },
        { id: "d5_6", ru: "Мы встретились в аэропорту.", sentence: "We met ___ the airport.", options: ["at", "on", "to"], correct: 0, explain: "Точка на карте → at the airport." }
      ],
      builders: [
        { id: "b5_1", ru: "В пятницу я был в командировке.", answer: "On Friday I was on a business trip", chunks: ["On Friday", "I", "was", "on a business trip"] },
        { id: "b5_2", ru: "Мой рейс вылетел в 7 утра.", answer: "My flight left at 7 a.m.", chunks: ["My flight", "left", "at 7 a.m."] },
        { id: "b5_3", ru: "Утром я был в аэропорту.", answer: "In the morning I was at the airport", chunks: ["In the morning", "I", "was", "at the airport"] },
        { id: "b5_4", ru: "У меня есть бронь в отеле.", answer: "I have a reservation at the hotel", chunks: ["I", "have", "a reservation", "at the hotel"] },
        { id: "b5_5", ru: "В понедельник я обычно на работе.", answer: "On Monday I am usually at work", chunks: ["On Monday", "I", "am usually", "at work"] },
        { id: "b5_6", ru: "Я добрался до отеля вечером.", answer: "I got to the hotel in the evening", chunks: ["I", "got", "to the hotel", "in the evening"] },
        { id: "b5_7", ru: "Мы встретились в аэропорту.", answer: "We met at the airport", chunks: ["We", "met", "at", "the airport"] },
        { id: "b5_8", ru: "Вчера вечером я был дома.", answer: "Yesterday evening I was at home", chunks: ["Yesterday evening", "I", "was", "at home"] },
        { id: "b5_9", ru: "Я приехал на работу в 8 утра.", answer: "I arrived at work at 8 a.m.", chunks: ["I", "arrived", "at work", "at 8 a.m."] },
        { id: "b5_10", ru: "В пятницу я лечу домой.", answer: "On Friday I am flying home", chunks: ["On Friday", "I", "am flying", "home"] }
      ],
      cards: [
        { id: "w1d5_c1", ru: "В пятницу я был в командировке.", en: "On Friday I was on a business trip.", note: "on Friday; on a business trip" },
        { id: "w1d5_c2", ru: "Утром я был в аэропорту.", en: "In the morning I was at the airport.", note: "in the morning; at the airport" },
        { id: "w1d5_c3", ru: "Мой рейс вылетел в 7 утра.", en: "My flight left at 7 a.m.", note: "leave → left; точное время — at" },
        { id: "w1d5_c4", ru: "У меня есть бронь в отеле.", en: "I have a reservation at the hotel.", note: "reservation = бронь" },
        { id: "w1d5_c5", ru: "Я добрался до отеля вечером.", en: "I got to the hotel in the evening.", note: "get → got; in the evening" },
        { id: "w1d5_c6", ru: "В понедельник я обычно на работе.", en: "On Monday I am usually at work.", note: "on Monday; at work" }
      ],
      reading: {
        title: "Текст Дня 5: Перелёт и отель в Вене",
        sentences: [
          { en: "On Monday I flew to Austria on a business trip.", ru: "В понедельник я полетел в Австрию в командировку." },
          { en: "My flight left Almaty at 6 a.m. in the morning.", ru: "Мой рейс вылетел из Алматы в 6 утра." },
          { en: "At the airport, I showed my passport and went to gate 14.", ru: "В аэропорту я показал паспорт и прошёл к выходу 14." },
          { en: "I arrived in Vienna in the afternoon and took a train to the center.", ru: "Я прилетел в Вену днём и сел на поезд до центра." },
          { en: "At the hotel reception, I said: 'Hello, I have a reservation.'", ru: "На ресепшене отеля я сказал: «Здравствуйте, у меня есть бронь»." },
          { en: "In the evening, I ate dinner at a cozy cafe and slept well.", ru: "Вечером я поужинал в уютном кафе и отлично выспался." }
        ]
      },
      homework: [
        { id: "hw5_1", prompt: "В понедельник я был в аэропорту утром.", hint: "On Monday; at the airport; in the morning", answer: "On Monday I was at the airport in the morning." },
        { id: "hw5_2", prompt: "Я сейчас в командировке.", hint: "on a business trip right now", answer: "I am on a business trip right now." },
        { id: "hw5_3", prompt: "Я приехал на работу в 8 утра.", hint: "at work / to work; at 8 a.m.", answer: "I arrived at work at 8 a.m." },
        { id: "hw5_4", prompt: "Вечером я обычно дома.", hint: "In the evening; at home", answer: "In the evening I am usually at home." },
        { id: "hw5_5", prompt: "У меня есть бронь в отеле.", hint: "reservation at the hotel", answer: "I have a reservation at the hotel." }
      ]
    },

    {
      day: 6,
      id: "w1-d6",
      title: "Живые вопросы (Do / Does / Did / Are / Were)",
      subtitle: "Как уверенно спрашивать в кафе, отеле, при аренде квартиры и на работе",
      duration: "25–35 мин",
      cheat: {
        badge: "День 6 • Все базовые вопросы",
        color: "#0ea5e9",
        triggers: "Вопросительное слово (Where/When/What/How much) → Помощник → Кто → Глагол",
        formula: "Обычно: Do you...? / Does he...? (Where do you live?)\nСейчас: Are you ...-ing? (What are you doing?)\nВчера действие: Did you + V1? (When did you arrive?)\nВчера где/какой: Were you...? / Was it...?",
        exampleEn: "Where do you live? What are you doing now? When did you arrive?",
        exampleRu: "Где ты живёшь? Что ты делаешь сейчас? Когда ты приехал?"
      },
      tables: [
        {
          title: "📊 Конструктор ВСЕХ вопросов (читай слева направо)",
          headers: ["1. Вопрос (если нужен)", "2. Помощник", "3. Кто", "4. Глагол / хвост"],
          rows: [
            ["Where (где)", "do", "you", "live? (живёшь?)"],
            ["How much (сколько)", "does", "this coffee", "cost? (стоит?)"],
            ["What (что)", "are", "you", "doing now? (делаешь сейчас?)"],
            ["When (когда)", "did", "you", "arrive? (приехал?)"],
            ["—", "Were", "you", "at home? (был дома?)"]
          ]
        }
      ],
      mistakes: [
        { bad: "Where you live?", good: "Where do you live?", why: "В английском вопросе ВСЕГДА нужен помощник (do/does/did/are/were) перед «you»!" },
        { bad: "Did you were at home?", good: "Were you at home?", why: "Со словом «где / какой» (BE) слово Did не используется!" }
      ],
      rules: [
        {
          heading: "1. Порядок слов в вопросе (железная схема)",
          text: "В английском перед подлежащим (you / he / the apartment) ВСЕГДА стоит помощник. Выбор помощника зависит только от времени:",
          examples: [
            { en: "Do you speak English?", ru: "Ты говоришь по-английски? (вообще → Do)" },
            { en: "How much does this apartment cost?", ru: "Сколько стоит эта квартира? (apartment = it → does)" },
            { en: "What are you doing right now?", ru: "Что ты делаешь прямо сейчас? (сейчас → are + -ing)" },
            { en: "When did you arrive?", ru: "Когда ты приехал? (вчера действие → did + V1)" },
            { en: "Were you at home last night?", ru: "Ты был дома вчера вечером? (где вчера → Were)" }
          ]
        }
      ],
      vocab: [
        { en: "Where / When / Why", ru: "Где / Когда / Почему" },
        { en: "How much...?", ru: "Сколько стоит...?" },
        { en: "apartment", ru: "квартира" },
        { en: "landlord", ru: "хозяин квартиры / арендодатель" },
        { en: "subway", ru: "метро" },
        { en: "cost", ru: "стоить" }
      ],
      drills: [
        { id: "d6_1", ru: "Ты говоришь по-английски?", sentence: "___ you speak English?", options: ["Are", "Do", "Did"], correct: 1, explain: "Навык вообще (Present Simple) + действие speak → Do!" },
        { id: "d6_2", ru: "Что ты делаешь прямо сейчас?", sentence: "What ___ you doing right now?", options: ["do", "did", "are"], correct: 2, explain: "doing (-ing) + right now → только are!" },
        { id: "d6_3", ru: "Когда ты приехал?", sentence: "When ___ you arrive?", options: ["were", "did", "do"], correct: 1, explain: "arrive — действие в прошлом → When did you arrive?" },
        { id: "d6_4", ru: "Ты был дома вчера вечером?", sentence: "___ you at home last night?", options: ["Did", "Were", "Do"], correct: 1, explain: "«дома» — место/состояние в прошлом + you → Were!" },
        { id: "d6_5", ru: "Сколько стоит этот кофе?", sentence: "How much ___ this coffee cost?", options: ["is", "do", "does"], correct: 2, explain: "this coffee (= it) + действие cost → does!" },
        { id: "d6_6", ru: "Где ты живёшь?", sentence: "Where ___ you live?", options: ["are", "do", "did"], correct: 1, explain: "Постоянный факт (живёшь сейчас вообще) → Where do you live?" }
      ],
      builders: [
        { id: "b6_1", ru: "Что ты делаешь прямо сейчас?", answer: "What are you doing right now", chunks: ["What", "are", "you", "doing", "right now"] },
        { id: "b6_2", ru: "Когда ты приехал в Алматы?", answer: "When did you arrive in Almaty", chunks: ["When", "did", "you", "arrive", "in Almaty"] },
        { id: "b6_3", ru: "Сколько стоит этот кофе?", answer: "How much does this coffee cost", chunks: ["How much", "does", "this coffee", "cost"] },
        { id: "b6_4", ru: "Ты был дома вчера вечером?", answer: "Were you at home last night", chunks: ["Were", "you", "at home", "last night"] },
        { id: "b6_5", ru: "Где ты живёшь?", answer: "Where do you live", chunks: ["Where", "do", "you", "live"] },
        { id: "b6_6", ru: "Ты говоришь по-английски?", answer: "Do you speak English", chunks: ["Do", "you", "speak", "English"] },
        { id: "b6_7", ru: "Эта квартира рядом с метро?", answer: "Is this apartment near the subway", chunks: ["Is", "this apartment", "near", "the subway"] },
        { id: "b6_8", ru: "Сколько стоит эта квартира в месяц?", answer: "How much does this apartment cost per month", chunks: ["How much", "does", "this apartment", "cost", "per month"] },
        { id: "b6_9", ru: "Почему ты не пошёл на работу?", answer: "Why didn't you go to work", chunks: ["Why", "didn't", "you", "go", "to work"] },
        { id: "b6_10", ru: "Ты проверил почту сегодня утром?", answer: "Did you check your email this morning", chunks: ["Did", "you", "check", "your email", "this morning"] }
      ],
      cards: [
        { id: "w1d6_c1", ru: "Ты говоришь по-английски?", en: "Do you speak English?", note: "Do + you + V1" },
        { id: "w1d6_c2", ru: "Где ты живёшь?", en: "Where do you live?", note: "Where + do + you + live?" },
        { id: "w1d6_c3", ru: "Что ты делаешь прямо сейчас?", en: "What are you doing right now?", note: "What + are + you + doing?" },
        { id: "w1d6_c4", ru: "Когда ты приехал?", en: "When did you arrive?", note: "When + did + you + arrive?" },
        { id: "w1d6_c5", ru: "Сколько стоит этот кофе?", en: "How much does this coffee cost?", note: "How much + does + it + cost?" },
        { id: "w1d6_c6", ru: "Эта квартира рядом с метро?", en: "Is this apartment near the subway?", note: "near the subway = рядом с метро" }
      ],
      reading: {
        title: "Текст Дня 6: Поиск квартиры за границей",
        sentences: [
          { en: "Last week, my friend looked at a nice apartment abroad.", ru: "На прошлой неделе мой друг посмотрел хорошую квартиру за границей." },
          { en: "He spoke with the landlord and asked important questions.", ru: "Он поговорил с хозяином и задал важные вопросы." },
          { en: "'How much does the apartment cost per month?' he asked.", ru: "«Сколько стоит квартира в месяц?» — спросил он." },
          { en: "'Is the subway near here? Is the neighborhood quiet?'", ru: "«Метро здесь рядом? Район тихий?»" },
          { en: "'Are water and electricity included in the price?'", ru: "«Вода и электричество включены в цену?»" },
          { en: "The price was fair, so he signed the contract and got the keys!", ru: "Цена была честной, поэтому он подписал договор и получил ключи!" }
        ]
      },
      homework: [
        { id: "hw6_1", prompt: "Где ты живёшь?", hint: "Where do you live?", answer: "Where do you live?" },
        { id: "hw6_2", prompt: "Что ты делаешь прямо сейчас?", hint: "What are you doing right now?", answer: "What are you doing right now?" },
        { id: "hw6_3", prompt: "Когда ты приехал вчера?", hint: "When did you arrive yesterday?", answer: "When did you arrive yesterday?" },
        { id: "hw6_4", prompt: "Сколько стоит этот билет?", hint: "How much does this ticket cost?", answer: "How much does this ticket cost?" },
        { id: "hw6_5", prompt: "Ты был в отеле вчера?", hint: "Were you at the hotel yesterday?", answer: "Were you at the hotel yesterday?" }
      ]
    },

    {
      day: 7,
      id: "w1-d7",
      title: "🏆 Финальный зачёт Недели 1",
      subtitle: "Закрепляем все 6 дней вместе и открываем Неделю 2!",
      duration: "30 мин",
      cheat: {
        badge: "День 7 • Зачёт Недели 1",
        color: "#10b981",
        triggers: "Сначала найди слово-маяк, потом выбери формулу!",
        formula: "yesterday / last night → V2 / didn't + V1 / was-were\nusually / every day → V1 (+s), БЕЗ -ing!\nnow / right now / today → am/is/are + -ing",
        exampleEn: "Yesterday I bought coffee, usually I drink tea, and right now I am finishing Week 1!",
        exampleRu: "Вчера я купил кофе, обычно я пью чай, а прямо сейчас я заканчиваю Неделю 1!"
      },
      tables: [
        {
          title: "📊 Супер-таблица всей Недели 1 (всё на одном экране)",
          headers: ["Время / Ситуация", "Маяк", "(+) / (-) / (?)", "Пример"],
          rows: [
            ["Состояние (BE)", "tired, at home, quiet", "am/is/are • was/were", "I wasn't tired yesterday."],
            ["Прошлое (действие)", "yesterday, last night", "V2 • didn't + V1 • Did + V1", "I bought coffee. I didn't go."],
            ["Обычно (привычка)", "usually, every morning", "V1 (+s) • don't/doesn't", "He checks oil every morning."],
            ["Прямо сейчас", "now, right now, today", "am/is/are + глагол-ing", "Right now we are waiting."]
          ]
        }
      ],
      mistakes: [
        { bad: "I usually drinking / didn't went / in home", good: "I usually drink / didn't go / at home", why: "3 главные победы Недели 1 — если помнишь их, ты уже на уровне выше!" }
      ],
      rules: [
        {
          heading: "Поздравляю — ты дошёл до 7-го дня Недели 1! 🏆",
          text: "Сегодня никаких новых правил — только проверка, насколько крепко сидит вся Неделя 1. Старайся отвечать в тренажёре и ДЗ БЕЗ шпаргалки. Как сдашь — торжественно открываем Неделю 2 (Будущее время will / going to и Условия If...)!",
          examples: [
            { en: "Step 1: Find the time word (yesterday / usually / right now).", ru: "Шаг 1: Найди слово-маяк времени (вчера / обычно / прямо сейчас)." },
            { en: "Step 2: Check if there is an ACTION (work/go) or STATE (tired/at home).", ru: "Шаг 2: Проверь, есть ли ДЕЙСТВИЕ (did/do) или СОСТОЯНИЕ (was/is)." }
          ]
        }
      ],
      vocab: [
        { en: "step by step", ru: "шаг за шагом" },
        { en: "service report", ru: "сервисный отчёт" },
        { en: "in stock", ru: "в наличии / на складе" },
        { en: "finish", ru: "заканчивать / завершать" }
      ],
      drills: [
        { id: "d7_1", ru: "Вчера я не поехал в офис.", sentence: "Yesterday I didn't ___ to the office.", options: ["went", "go", "going"], correct: 1, explain: "После didn't всегда 1-я форма → go!" },
        { id: "d7_2", ru: "Он проверяет почту каждое утро.", sentence: "He ___ his email every morning.", options: ["is checking", "check", "checks"], correct: 2, explain: "every morning → Present Simple, для he + -s → checks." },
        { id: "d7_3", ru: "Отель не был дорогим.", sentence: "The hotel ___ expensive.", options: ["didn't", "wasn't", "weren't"], correct: 1, explain: "Состояние в прошлом (ед. ч.) → wasn't." },
        { id: "d7_4", ru: "Прямо сейчас мы ждём поезд.", sentence: "Right now we ___ for the train.", options: ["wait", "waited", "are waiting"], correct: 2, explain: "Right now → are + waiting." },
        { id: "d7_5", ru: "Вчера я купил билет.", sentence: "Yesterday I ___ a ticket.", options: ["buyed", "bought", "buy"], correct: 1, explain: "buy → bought." },
        { id: "d7_6", ru: "В пятницу я был в командировке.", sentence: "___ Friday I was on a business trip.", options: ["In", "At", "On"], correct: 2, explain: "День недели → ON Friday." },
        { id: "d7_7", ru: "Где ты был вчера вечером?", sentence: "Where ___ you last night?", options: ["did", "were", "are"], correct: 1, explain: "Где (состояние) в прошлом + you → were." },
        { id: "d7_8", ru: "Сколько стоит эта деталь?", sentence: "How much ___ this part cost?", options: ["does", "is", "do"], correct: 0, explain: "this part (= it) + действие cost → does." }
      ],
      builders: [
        { id: "b7_1", ru: "Вчера я купил кофе в аэропорту.", answer: "Yesterday I bought coffee at the airport", chunks: ["Yesterday", "I", "bought", "coffee", "at the airport"] },
        { id: "b7_2", ru: "Я обычно смотрю фильмы дома.", answer: "I usually watch movies at home", chunks: ["I", "usually", "watch", "movies", "at home"] },
        { id: "b7_3", ru: "Прямо сейчас мы ждём поезд.", answer: "Right now we are waiting for the train", chunks: ["Right now", "we", "are", "waiting for", "the train"] },
        { id: "b7_4", ru: "Вчера двигатель остановился, но мы нашли проблему.", answer: "Yesterday the engine stopped but we found the problem", chunks: ["Yesterday", "the engine", "stopped", "but", "we found", "the problem"] },
        { id: "b7_5", ru: "Эта деталь есть на складе?", answer: "Is this part in stock", chunks: ["Is", "this part", "in stock"] },
        { id: "b7_6", ru: "Где ты был вчера вечером?", answer: "Where were you last night", chunks: ["Where", "were", "you", "last night"] },
        { id: "b7_7", ru: "Он проверяет почту каждое утро.", answer: "He checks his email every morning", chunks: ["He", "checks", "his email", "every morning"] },
        { id: "b7_8", ru: "Отель не был дорогим.", answer: "The hotel wasn't expensive", chunks: ["The hotel", "wasn't", "expensive"] },
        { id: "b7_9", ru: "Я учу английский шаг за шагом.", answer: "I am learning English step by step", chunks: ["I", "am learning", "English", "step by step"] },
        { id: "b7_10", ru: "Вчера я не поехал в офис.", answer: "Yesterday I didn't go to the office", chunks: ["Yesterday", "I", "didn't", "go", "to the office"] }
      ],
      cards: [
        { id: "w1d7_c1", ru: "Эта деталь есть на складе?", en: "Is this part in stock?", note: "in stock = в наличии / на складе" },
        { id: "w1d7_c2", ru: "Где ты был вчера вечером?", en: "Where were you last night?", note: "Where + were + you...?" },
        { id: "w1d7_c3", ru: "Я не понял, не могли бы вы повторить?", en: "I didn't understand, could you repeat that?", note: "Золотая фраза для общения" },
        { id: "w1d7_c4", ru: "Я учу английский шаг за шагом.", en: "I am learning English step by step.", note: "step by step = шаг за шагом" }
      ],
      reading: {
        title: "Текст Дня 7: Итоги отличной недели",
        sentences: [
          { en: "This week was busy, but it was really productive!", ru: "Эта неделя была загруженной, но очень продуктивной!" },
          { en: "On Monday I visited a customer site and checked a gas engine.", ru: "В понедельник я посетил объект заказчика и проверил газовый двигатель." },
          { en: "The oil pressure was low, so we inspected the sensor and fixed the wire.", ru: "Давление масла было низким, поэтому мы осмотрели датчик и закрепили провод." },
          { en: "On Wednesday I watched an English movie with subtitles and learned new words.", ru: "В среду я посмотрел английский фильм с субтитрами и выучил новые слова." },
          { en: "Usually I don't study on weekends, but today I am finishing Week 1!", ru: "Обычно я не занимаюсь на выходных, но сегодня я заканчиваю Неделю 1!" },
          { en: "Step by step, English is getting easier every day.", ru: "Шаг за шагом английский становится легче с каждым днём." }
        ]
      },
      homework: [
        { id: "hw7_1", prompt: "Вчера я купил кофе в аэропорту, но не поехал в офис.", hint: "bought; at the airport; didn't go", answer: "Yesterday I bought coffee at the airport, but I didn't go to the office." },
        { id: "hw7_2", prompt: "Он проверяет почту каждое утро.", hint: "every morning → He checks", answer: "He checks his email every morning." },
        { id: "hw7_3", prompt: "Прямо сейчас мы ждём поезд.", hint: "Right now we are waiting for the train.", answer: "Right now we are waiting for the train." },
        { id: "hw7_4", prompt: "Отель не был дорогим, и номер был тихим.", hint: "wasn't expensive; was quiet", answer: "The hotel wasn't expensive, and the room was quiet." },
        { id: "hw7_5", prompt: "Где ты был вчера вечером?", hint: "Where were you last night?", answer: "Where were you last night?" },
        { id: "hw7_6", prompt: "Вчера двигатель остановился, но мы быстро нашли проблему.", hint: "stopped; found the problem quickly", answer: "Yesterday the engine stopped, but we found the problem quickly." }
      ]
    }
  ],

  dictionary: {
    "service": "сервисный / обслуживание",
    "engineer": "инженер",
    "interesting": "интересный",
    "yesterday": "вчера",
    "busy": "загруженный / занятой",
    "weather": "погода",
    "cold": "холодный",
    "roads": "дороги",
    "icy": "скользкие / обледенелые",
    "tired": "уставший",
    "happy": "довольный / счастливый",
    "result": "результат",
    "calm": "спокойный",
    "quiet": "тихий",
    "ready": "готовый",
    "step": "шаг",
    "stayed": "остался",
    "watched": "посмотрел",
    "action": "боевик / действие",
    "movie": "фильм",
    "tried": "попробовал",
    "subtitles": "субтитры",
    "exciting": "захватывающий",
    "actor": "актёр",
    "talked": "говорили / разговаривали",
    "paused": "поставил на паузу",
    "checked": "проверил",
    "saved": "сохранил",
    "hard": "сложно / тяжело",
    "enjoyed": "получил удовольствие",
    "usually": "обычно",
    "wake": "просыпаться",
    "visit": "посещать",
    "different": "разные",
    "sites": "объекты",
    "engines": "двигатели",
    "engine": "двигатель",
    "smoothly": "плавно",
    "customer": "заказчик / клиент",
    "strange": "странный",
    "noise": "шум",
    "error": "ошибка",
    "log": "журнал",
    "colleague": "коллега",
    "sensor": "датчик",
    "waiting": "ждём",
    "spare": "запасной",
    "part": "деталь / часть",
    "mountains": "горы",
    "lake": "озеро",
    "amazing": "потрясающий",
    "views": "виды",
    "took": "сделал (фото) / взял",
    "photos": "фотографии",
    "found": "нашли",
    "warm": "тёплый",
    "drank": "выпили",
    "ate": "съели",
    "dinner": "ужин",
    "fantastic": "фантастический",
    "flew": "полетел",
    "trip": "поездка",
    "flight": "рейс",
    "left": "вылетел / уехал",
    "airport": "аэропорт",
    "showed": "показал",
    "passport": "паспорт",
    "gate": "выход на посадку",
    "arrived": "прилетел / приехал",
    "train": "поезд",
    "reception": "ресепшен",
    "reservation": "бронь",
    "cozy": "уютный",
    "slept": "спал",
    "apartment": "квартира",
    "abroad": "за границей",
    "spoke": "поговорил",
    "landlord": "хозяин квартиры",
    "important": "важные",
    "questions": "вопросы",
    "cost": "стоить",
    "subway": "метро",
    "neighborhood": "район",
    "electricity": "электричество",
    "included": "включены",
    "price": "цена",
    "fair": "честная",
    "signed": "подписал",
    "contract": "договор",
    "keys": "ключи",
    "productive": "продуктивный",
    "pressure": "давление",
    "inspected": "осмотрели",
    "fixed": "починили",
    "wire": "провод",
    "learned": "выучил",
    "finishing": "заканчиваю",
    "easier": "легче"
  }
};
