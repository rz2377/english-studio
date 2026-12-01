window.COURSE_DATA = {
  version: "2026.12.01-w1",
  student: {
    name: "Рома",
    role: "Сервисный инженер (Jenbacher)",
    level: "A1 → B1",
    currentWeek: 1,
    goal: "Живое общение, путешествия, фильмы, переезд и техническая работа",
    dailyMinutes: "30–60 мин/день"
  },

  roadmap: [
    { week: "Неделя 1", topic: "Каркас базовых времён: Прошлое (did/was), Обычно vs Сейчас, Топ-15 неправильных глаголов, Вопросы + Зачёт (Уроки 1.1–1.5)", status: "active" },
    { week: "Неделя 2", topic: "Будущее время (will / going to), Условия (If...) и планы на жизнь/поездки (Уроки 2.1–2.4)", status: "pending" },
    { week: "Неделя 3", topic: "Модальные глаголы (can, must, have to, should — советы, правила, отель, работа)", status: "pending" },
    { week: "Неделя 4", topic: "Сравнения, количество (much/many/some/any), описание мест и вещей + Зачёт Этапа 1 (уверенный A2)", status: "pending" },
    { week: "Неделя 5", topic: "Present Perfect: опыт за жизнь (Have you ever...?) и результат работы (already / yet / just)", status: "pending" },
    { week: "Неделя 6", topic: "Past Continuous (что делал в конкретный момент) и истории из жизни", status: "pending" },
    { week: "Неделя 7", topic: "Страдательный залог (Passive Voice — 50% всех мануалов, новостей и инструкций)", status: "pending" },
    { week: "Неделя 8", topic: "Переписка, звонки, аренда жилья и деловой/сервисный английский", status: "pending" },
    { week: "Недели 9–12", topic: "Фразовые глаголы, связки речи, фильмы с англ. субтитрами и выход на уверенный B1", status: "pending" }
  ],

  cheatsheet: [
    {
      badge: "1. Прошлое (Действие)",
      color: "#f59e0b",
      triggers: "yesterday (вчера), last week (на прошлой неделе), ago (назад)",
      formula: "(+) V2: +ed или 2-я форма (went, saw, bought, had)\n(-) didn't + V1 (обычная 1-я форма: didn't go!)\n(?) Did + кто + V1? (Did you see...?)",
      exampleEn: "Yesterday I went to a cafe. I didn't buy coffee.",
      exampleRu: "Вчера я ходил в кафе. Я не покупал кофе."
    },
    {
      badge: "2. Прошлое (Состояние / Где / Какой)",
      color: "#fb7185",
      triggers: "was / were (БЕЗ did и didn't!)",
      formula: "I / he / she / it → was / wasn't\nyou / we / they → were / weren't\n(?) Was he...? / Were you...?",
      exampleEn: "I wasn't tired. The movie was great. Were you at home?",
      exampleRu: "Я не устал. Фильм был классным. Ты был дома?"
    },
    {
      badge: "3. Обычно / Регулярно (Present Simple)",
      color: "#38bdf8",
      triggers: "usually (обычно), always (всегда), every day / morning (каждый день)",
      formula: "Простой глагол БЕЗ -ing! Для he/she/it добавляем -s (works, checks)\n(-) don't / doesn't + V1\n(?) Do you...? / Does he...?",
      exampleEn: "I usually drink coffee. He checks oil every morning.",
      exampleRu: "Я обычно пью кофе. Он проверяет масло каждое утро."
    },
    {
      badge: "4. Прямо сейчас / Сегодня (Present Continuous)",
      color: "#10b981",
      triggers: "now (сейчас), right now (прямо сейчас), today (сегодня)",
      formula: "ОБЯЗАТЕЛЬНО: am / is / are + глагол-ing\n(?) Are you working? / Is it running?",
      exampleEn: "Today I am drinking tea. Are you watching a movie now?",
      exampleRu: "Сегодня я пью чай. Ты сейчас смотришь фильм?"
    },
    {
      badge: "5. Предлоги (чтобы не путать)",
      color: "#a78bfa",
      triggers: "Устойчивые связки — просто запомнить целиком",
      formula: "in the morning / in the evening (утром / вечером)\nat home / at work / at the airport (дома / на работе / в аэропорту)\non Monday / on Friday (в понедельник / в пятницу)",
      exampleEn: "I work at home on Friday, not in the morning.",
      exampleRu: "Я работаю дома в пятницу, не утром."
    }
  ],

  lessons: [
    {
      id: "lesson-1",
      week: 1,
      number: "1.1",
      title: "Прошлое (Past Simple): Действие (did + V1) vs Состояние (was / were)",
      status: "done",
      score: "6 / 6 (Отлично!)",
      feedback: "Ты справился на 100% с логикой прошедшего времени! Помни: местоимение «I» всегда с заглавной, а перед конкретными предметами ставим «the» (the spark plugs).",
      rules: [
        {
          heading: "Формула А — Есть ДЕЙСТВИЕ (go, work, check, stop, watch)",
          text: "В утверждении берём 2-ю форму глагола (+ed или неправильную). В отрицании и вопросе появляется помощник did / didn't, а основной глагол возвращается в 1-ю форму!",
          examples: [
            { en: "The engine stopped yesterday.", ru: "Двигатель остановился вчера." },
            { en: "The sensor didn't work yesterday.", ru: "Датчик не работал вчера." },
            { en: "Did you check the oil pressure?", ru: "Ты проверил давление масла?" },
            { en: "We watched a great movie last night.", ru: "Мы посмотрели отличный фильм вчера вечером." }
          ]
        },
        {
          heading: "Формула Б — Нет действия, есть СОСТОЯНИЕ / ГДЕ / КАКОЙ (was / were)",
          text: "Никаких did и didn't! Используем was (I, he, she, it) и were (you, we, they).",
          examples: [
            { en: "Yesterday I was at work.", ru: "Вчера я был на работе." },
            { en: "I wasn't tired yesterday.", ru: "Я не устал вчера (не был уставшим)." },
            { en: "The hotel was quiet and clean.", ru: "Отель был тихим и чистым." },
            { en: "The spark plugs were old.", ru: "Свечи зажигания были старыми." }
          ]
        }
      ],
      vocab: [
        { en: "check (checked)", ru: "проверять (проверил)" },
        { en: "replace (replaced)", ru: "заменять (заменил)" },
        { en: "engine", ru: "двигатель" },
        { en: "oil pressure", ru: "давление масла" },
        { en: "spark plugs", ru: "свечи зажигания" },
        { en: "tired", ru: "уставший" }
      ],
      homework: [
        { id: "l1_1", type: "translate", prompt: "Вчера я был на работе.", hint: "Состояние в прошлом: was at work", answer: "Yesterday I was at work.", userSaved: "Yesterday i was at work" },
        { id: "l1_2", type: "translate", prompt: "Датчик не работал вчера.", hint: "Отрицание действия: didn't + V1", answer: "The sensor didn't work yesterday.", userSaved: "The sensor didn't work yesterday" },
        { id: "l1_3", type: "translate", prompt: "Ты проверил давление масла?", hint: "Вопрос в прошлом: Did + you + V1", answer: "Did you check the oil pressure?", userSaved: "Did you check the oil pressure" },
        { id: "l1_4", type: "translate", prompt: "Мы заменили свечи зажигания на прошлой неделе.", hint: "replace → replaced; the spark plugs", answer: "We replaced the spark plugs last week.", userSaved: "We replaced spark plugs last week" },
        { id: "l1_5", type: "translate", prompt: "Я не устал вчера.", hint: "Состояние: I wasn't tired", answer: "I wasn't tired yesterday.", userSaved: "I wasn't tired yesterday" },
        { id: "l1_6", type: "translate", prompt: "Двигатель не остановился.", hint: "Отрицание действия: didn't stop", answer: "The engine didn't stop.", userSaved: "The engine didn't stop" }
      ]
    },
    {
      id: "lesson-2",
      week: 1,
      number: "1.2",
      title: "Настоящее: Обычно (Present Simple) vs Прямо сейчас (Present Continuous)",
      status: "done",
      score: "5 / 7 (Хорошо!)",
      feedback: "Present Continuous (прямо сейчас) ты усвоил отлично! Закрепляем главную ловушку: со словами «usually» (обычно) и «every morning» (каждое утро) НИКАКОГО -ing не ставим! И помним правописание: usually, checking, engine.",
      rules: [
        {
          heading: "1. Обычно / Регулярно (Present Simple)",
          text: "Маяки: usually (обычно), always (всегда), every day / morning (каждый день / утро). НИКАКОГО -ing! Для he / she / it добавляем -s к глаголу.",
          examples: [
            { en: "I usually drink coffee in the morning.", ru: "Я обычно пью кофе утром." },
            { en: "He checks the oil pressure every morning.", ru: "Он проверяет давление масла каждое утро." },
            { en: "Usually I don't work at home.", ru: "Обычно я не работаю дома." }
          ]
        },
        {
          heading: "2. Прямо сейчас / Временно сегодня (Present Continuous)",
          text: "Маяки: now (сейчас), right now (прямо сейчас), today (сегодня). Формула: am / is / are + глагол-ing.",
          examples: [
            { en: "Today I am drinking tea.", ru: "Сегодня я пью чай." },
            { en: "Right now I am checking the error log.", ru: "Прямо сейчас я проверяю журнал ошибок." },
            { en: "We are waiting for a spare part.", ru: "Мы ждём запчасть (сейчас)." },
            { en: "Is the engine running right now?", ru: "Двигатель работает прямо сейчас?" }
          ]
        }
      ],
      vocab: [
        { en: "usually", ru: "обычно (одна s, две l)" },
        { en: "right now", ru: "прямо сейчас" },
        { en: "run smoothly", ru: "работать плавно" },
        { en: "error log", ru: "журнал ошибок" },
        { en: "spare part", ru: "запчасть" },
        { en: "wait for", ru: "ждать (что-то / кого-то)" }
      ],
      homework: [
        { id: "l2_1", type: "translate", prompt: "Я обычно пью кофе утром, но сегодня я пью чай.", hint: "usually + drink (без -ing!); today + am drinking", answer: "I usually drink coffee in the morning, but today I'm drinking tea.", userSaved: "I ussualy drinking coffee in the morning, but today I am drinking tea" },
        { id: "l2_2", type: "translate", prompt: "Прямо сейчас я проверяю журнал ошибок.", hint: "Right now + I am + checking + the error log", answer: "Right now I am checking the error log.", userSaved: "Right now I am cheking the error log" },
        { id: "l2_3", type: "translate", prompt: "Он проверяет давление масла каждое утро.", hint: "every morning → He checks (без is/-ing!)", answer: "He checks the oil pressure every morning.", userSaved: "He is checking oil pressure every morning" },
        { id: "l2_4", type: "translate", prompt: "Мы ждём запчасть (прямо сейчас).", hint: "We are waiting for a spare part.", answer: "We are waiting for a spare part.", userSaved: "We are waiting for a spare part" },
        { id: "l2_5", type: "translate", prompt: "Двигатель сейчас работает? (запущен)", hint: "Is the engine running right now?", answer: "Is the engine running right now?", userSaved: "is the engine running right now" },
        { id: "l2_6", type: "translate", prompt: "Обычно я не работаю дома.", hint: "Usually I don't work at home.", answer: "Usually I don't work at home.", userSaved: "Ussualy I don't work at home" },
        { id: "l2_7", type: "translate", prompt: "Сейчас двигатель издаёт странный шум.", hint: "The engine is making a strange noise now.", answer: "The engine is making a strange noise now.", userSaved: "The enggine is making a strange noise now" }
      ]
    },
    {
      id: "lesson-1-3",
      week: 1,
      number: "1.3",
      title: "Топ-15 неправильных глаголов (Жизнь, путешествия, работа) + Предлоги",
      status: "current",
      score: "",
      feedback: "",
      rules: [
        {
          heading: "1. Зачем учить именно эти 15 глаголов?",
          text: "В английском ~200 неправильных глаголов, но в 80% реальной речи используются всего 15 штук! Запомни главное правило: 2-я форма нужна ТОЛЬКО в утверждении (+). В отрицании (didn't) и вопросе (Did...?) глагол ВСЕГДА возвращается в 1-ю форму!",
          examples: [
            { en: "go → went | I went to the airport. / I didn't go.", ru: "идти/ехать → пошёл/поехал | Я поехал в аэропорт. / Я не поехал." },
            { en: "have → had | We had dinner at a cafe.", ru: "иметь → имел (ужинали) | Мы поужинали в кафе." },
            { en: "buy → bought | I bought a ticket yesterday.", ru: "покупать → купил | Я купил билет вчера." },
            { en: "see → saw | I saw a great movie last night.", ru: "видеть → видел | Я видел отличный фильм вчера вечером." },
            { en: "take → took | He took a taxi to the hotel.", ru: "брать → взял | Он взял такси до отеля." },
            { en: "find → found | We found the problem quickly.", ru: "находить → нашёл | Мы быстро нашли проблему." }
          ]
        },
        {
          heading: "2. Ещё 9 супер-частых глаголов (в парах — так легче запомнить)",
          text: "Не зубри список глазами — нажимай 🔊 на каждой строке и проговаривай вслух!",
          examples: [
            { en: "get → got | I got to the hotel at 9 p.m.", ru: "получать/добираться → добрался | Я добрался до отеля в 9 вечера." },
            { en: "make → made | She made hot coffee.", ru: "делать/готовить → сделала | Она сделала горячий кофе." },
            { en: "drink → drank / eat → ate | I drank tea and ate soup.", ru: "пить → выпил / есть → съел | Я выпил чаю и съел суп." },
            { en: "write → wrote / speak → spoke | I wrote an email and spoke with support.", ru: "писать → написал / говорить → поговорил | Я написал письмо и поговорил с поддержкой." },
            { en: "come → came / run → ran | He came early, and the engine ran well.", ru: "приходить → пришёл / работать(бежать) → работал | Он пришёл рано, и двигатель работал хорошо." },
            { en: "know → knew / think → thought | I thought the hotel was near the center.", ru: "знать → знал / думать → думал | Я думал, отель был рядом с центром." }
          ]
        },
        {
          heading: "3. Три золотых предлога времени и места (in / at / on)",
          text: "Просто запомни эти 3 коробки — они закрывают 90% ошибок с предлогами:",
          examples: [
            { en: "IN: in the morning, in the evening, in Kazakhstan, in a hotel", ru: "IN (внутри / части дня): утром, вечером, в Казахстане" },
            { en: "AT: at home, at work, at the airport, at 8 a.m.", ru: "AT (точка / точное время): дома, на работе, в аэропорту, в 8 утра" },
            { en: "ON: on Monday, on Friday, on a business trip", ru: "ON (дни недели / командировка): в понедельник, в пятницу, в командировке" }
          ]
        }
      ],
      vocab: [
        { en: "go → went", ru: "идти / ехать → пошёл / поехал" },
        { en: "buy → bought", ru: "покупать → купил" },
        { en: "see → saw", ru: "видеть → видел" },
        { en: "take → took", ru: "брать → взял" },
        { en: "find → found", ru: "находить → нашёл" },
        { en: "get → got", ru: "получать / добираться → получил / добрался" },
        { en: "write → wrote", ru: "писать → написал" },
        { en: "speak → spoke", ru: "говорить → поговорил" },
        { en: "ticket", ru: "билет" },
        { en: "airport", ru: "аэропорт" }
      ],
      homework: [
        {
          id: "l13_1",
          type: "translate",
          prompt: "Вчера я купил билет на самолёт (plane ticket).",
          hint: "buy → bought (утверждение в прошлом)",
          answer: "Yesterday I bought a plane ticket."
        },
        {
          id: "l13_2",
          type: "translate",
          prompt: "Мы видели отличный фильм вчера вечером.",
          hint: "see → saw; last night (вчера вечером)",
          answer: "We saw a great movie last night."
        },
        {
          id: "l13_3",
          type: "translate",
          prompt: "Я не поехал в аэропорт утром — я взял такси вечером.",
          hint: "Отрицание: didn't go (1-я форма!); take → took; in the morning / in the evening",
          answer: "I didn't go to the airport in the morning, I took a taxi in the evening."
        },
        {
          id: "l13_4",
          type: "translate",
          prompt: "Мы быстро нашли проблему и написали отчёт.",
          hint: "find → found; write → wrote",
          answer: "We found the problem quickly and wrote a report."
        },
        {
          id: "l13_5",
          type: "translate",
          prompt: "В пятницу я был в командировке.",
          hint: "On Friday + I was + on a business trip",
          answer: "On Friday I was on a business trip."
        },
        {
          id: "l13_6",
          type: "translate",
          prompt: "[Закрепление 1.2] Он обычно пьёт кофе утром, но сейчас он пьёт воду.",
          hint: "usually + drinks (БЕЗ -ing, не забудь -s для he!); now + is drinking",
          answer: "He usually drinks coffee in the morning, but now he is drinking water."
        },
        {
          id: "l13_7",
          type: "translate",
          prompt: "[Закрепление 1.1] Ты купил кофе? (вопрос в прошлом)",
          hint: "После Did глагол возвращается в 1-ю форму: Did you buy...?",
          answer: "Did you buy coffee?"
        }
      ]
    },
    {
      id: "lesson-1-4",
      week: 1,
      number: "1.4",
      title: "Живые вопросы и диалоги (Do / Does / Did / Are / Were)",
      status: "upcoming",
      score: "",
      feedback: "",
      rules: [
        {
          heading: "Главный секрет ВСЕХ вопросов в английском",
          text: "В русском мы просто меняем интонацию («Ты работаешь здесь?»). В английском ПЕРЕД «ты / он / они» ВСЕГДА выносим слово-помощник: Do / Does (обычно), Did (вчера), Am / Is / Are (сейчас или кто/где), Was / Were (где/какой вчера).",
          examples: [
            { en: "Do you speak English? — Yes, a little.", ru: "Ты говоришь по-английски? — Да, немного." },
            { en: "Does this train go to the center?", ru: "Этот поезд идёт в центр? (train = it → Does)" },
            { en: "Did you like the movie?", ru: "Тебе понравился фильм? (вчера → Did + V1)" },
            { en: "Are you waiting for a taxi?", ru: "Ты ждёшь такси? (прямо сейчас → Are + -ing)" },
            { en: "Were you at the hotel yesterday?", ru: "Ты был в отеле вчера? (где вчера → Were, без Did!)" }
          ]
        },
        {
          heading: "Вопросительные слова (ставишь в самое начало, ПЕРЕД помощником!)",
          text: "Where (где/куда), When (когда), What (что), Why (почему), How much (сколько стоит).",
          examples: [
            { en: "Where do you live?", ru: "Где ты живёшь?" },
            { en: "What are you doing right now?", ru: "Что ты делаешь прямо сейчас?" },
            { en: "When did you arrive?", ru: "Когда ты приехал?" },
            { en: "How much does this coffee cost?", ru: "Сколько стоит этот кофе?" }
          ]
        }
      ],
      vocab: [
        { en: "Where...?", ru: "Где / Куда...?" },
        { en: "When...?", ru: "Когда...?" },
        { en: "Why...?", ru: "Почему...?" },
        { en: "How much...?", ru: "Сколько стоит...?" },
        { en: "train", ru: "поезд" },
        { en: "live", ru: "жить" }
      ],
      homework: [
        { id: "l14_1", type: "translate", prompt: "Ты говоришь по-английски?", hint: "Обычно → Do you speak...?", answer: "Do you speak English?" },
        { id: "l14_2", type: "translate", prompt: "Где ты живёшь?", hint: "Where + do + you + live?", answer: "Where do you live?" },
        { id: "l14_3", type: "translate", prompt: "Что ты делаешь прямо сейчас?", hint: "What + are + you + doing right now?", answer: "What are you doing right now?" },
        { id: "l14_4", type: "translate", prompt: "Когда ты приехал в Алматы?", hint: "Прошлое действие: When + did + you + arrive...?", answer: "When did you arrive in Almaty?" },
        { id: "l14_5", type: "translate", prompt: "Ты был дома вчера вечером?", hint: "Состояние/где в прошлом: Were you at home last night?", answer: "Were you at home last night?" },
        { id: "l14_6", type: "translate", prompt: "Сколько стоит этот билет?", hint: "How much + does + this ticket + cost?", answer: "How much does this ticket cost?" }
      ]
    },
    {
      id: "lesson-1-5",
      week: 1,
      number: "1.5",
      title: "🏆 Финальный зачёт Недели 1 (Без шпаргалки → переход на Неделю 2)",
      status: "upcoming",
      score: "",
      feedback: "",
      rules: [
        {
          heading: "Правила зачёта Недели 1",
          text: "Здесь собраны ВСЕ 4 темы Недели 1 вперемешку: Прошлое (did/was), Обычно vs Сейчас, Неправильные глаголы и Вопросы. Пробуй перевести БЕЗ шпаргалки и БЕЗ подсказок! Набираешь 7 из 8 — Неделя 1 официально ЗАКРЫТА, и мы переходим к Неделе 2 (Будущее will/going to и Условия If...).",
          examples: [
            { en: "Tip: Always look for the time trigger first!", ru: "Совет: всегда сначала ищи слово-маяк времени (yesterday / usually / right now)!" }
          ]
        }
      ],
      vocab: [
        { en: "yesterday / last week", ru: "маяк Прошлого (V2 / didn't / was)" },
        { en: "usually / every day", ru: "маяк Обычно (V1 / +s, БЕЗ -ing!)" },
        { en: "now / right now / today", ru: "маяк Сейчас (am / is / are + -ing)" }
      ],
      homework: [
        { id: "l15_1", type: "translate", prompt: "Вчера я купил кофе в аэропорту, но не поехал в офис.", hint: "buy → bought; didn't go; at the airport", answer: "Yesterday I bought coffee at the airport, but I didn't go to the office." },
        { id: "l15_2", type: "translate", prompt: "Я обычно смотрю фильмы дома, но сегодня я в кинотеатре.", hint: "usually watch; at home; today I am at the cinema", answer: "I usually watch movies at home, but today I am at the cinema." },
        { id: "l15_3", type: "translate", prompt: "Он проверяет почту (email) каждое утро.", hint: "every morning → He checks (без is/-ing!)", answer: "He checks his email every morning." },
        { id: "l15_4", type: "translate", prompt: "Прямо сейчас мы ждём поезд.", hint: "Right now we are waiting for the train.", answer: "Right now we are waiting for the train." },
        { id: "l15_5", type: "translate", prompt: "Отель не был дорогим (expensive), и номер был тихим.", hint: "Состояние в прошлом: wasn't expensive, was quiet", answer: "The hotel wasn't expensive, and the room was quiet." },
        { id: "l15_6", type: "translate", prompt: "Ты видел наш новый фильм вчера?", hint: "Did you see...?", answer: "Did you see our new movie yesterday?" },
        { id: "l15_7", type: "translate", prompt: "Где ты был вчера вечером?", hint: "Where were you last night?", answer: "Where were you last night?" },
        { id: "l15_8", type: "translate", prompt: "Вчера двигатель остановился, но мы быстро нашли проблему.", hint: "stopped, found the problem quickly", answer: "Yesterday the engine stopped, but we found the problem quickly." }
      ]
    }
  ],

  builders: [
    { id: "b01", tag: "Обычно vs Сейчас", ru: "Я обычно пью кофе утром.", answer: "I usually drink coffee in the morning", chunks: ["I", "usually", "drink", "coffee", "in the morning"] },
    { id: "b02", tag: "Обычно vs Сейчас", ru: "Сегодня я пью чай.", answer: "Today I am drinking tea", chunks: ["Today", "I", "am", "drinking", "tea"] },
    { id: "b03", tag: "Обычно vs Сейчас", ru: "Он проверяет давление масла каждое утро.", answer: "He checks the oil pressure every morning", chunks: ["He", "checks", "the oil pressure", "every morning"] },
    { id: "b04", tag: "Обычно vs Сейчас", ru: "Прямо сейчас мы ждём запчасть.", answer: "Right now we are waiting for a spare part", chunks: ["Right now", "we", "are", "waiting for", "a spare part"] },
    { id: "b05", tag: "Обычно vs Сейчас", ru: "Обычно я не работаю дома.", answer: "Usually I don't work at home", chunks: ["Usually", "I", "don't", "work", "at home"] },
    { id: "b06", tag: "Прошлое (did vs was)", ru: "Вчера я не пошёл на работу.", answer: "Yesterday I didn't go to work", chunks: ["Yesterday", "I", "didn't", "go", "to work"] },
    { id: "b07", tag: "Прошлое (did vs was)", ru: "Я не устал вчера.", answer: "I wasn't tired yesterday", chunks: ["I", "wasn't", "tired", "yesterday"] },
    { id: "b08", tag: "Прошлое (did vs was)", ru: "Датчик не работал вчера.", answer: "The sensor didn't work yesterday", chunks: ["The sensor", "didn't", "work", "yesterday"] },
    { id: "b09", tag: "Неправильные глаголы", ru: "Вчера я купил билет на самолёт.", answer: "Yesterday I bought a plane ticket", chunks: ["Yesterday", "I", "bought", "a plane ticket"] },
    { id: "b10", tag: "Неправильные глаголы", ru: "Мы видели отличный фильм вчера вечером.", answer: "We saw a great movie last night", chunks: ["We", "saw", "a great movie", "last night"] },
    { id: "b11", tag: "Неправильные глаголы", ru: "Мы быстро нашли проблему.", answer: "We found the problem quickly", chunks: ["We", "found", "the problem", "quickly"] },
    { id: "b12", tag: "Неправильные глаголы", ru: "Он взял такси до отеля.", answer: "He took a taxi to the hotel", chunks: ["He", "took", "a taxi", "to the hotel"] },
    { id: "b13", tag: "Вопросы", ru: "Что ты делаешь прямо сейчас?", answer: "What are you doing right now", chunks: ["What", "are", "you", "doing", "right now"] },
    { id: "b14", tag: "Вопросы", ru: "Когда ты приехал в Алматы?", answer: "When did you arrive in Almaty", chunks: ["When", "did", "you", "arrive", "in Almaty"] },
    { id: "b15", tag: "Вопросы", ru: "Ты был дома вчера вечером?", answer: "Were you at home last night", chunks: ["Were", "you", "at home", "last night"] },
    { id: "b16", tag: "Вопросы", ru: "Сколько стоит этот кофе?", answer: "How much does this coffee cost", chunks: ["How much", "does", "this coffee", "cost"] }
  ],

  drills: [
    { id: "d01", tag: "Обычно vs Сейчас", ru: "Я обычно пью кофе утром.", sentence: "I usually ___ coffee in the morning.", options: ["drink", "am drinking", "drinking"], correct: 0, explain: "Маяк «usually» (обычно) → регулярное действие → простой глагол drink, БЕЗ -ing!" },
    { id: "d02", tag: "Обычно vs Сейчас", ru: "Сегодня я пью чай (временно).", sentence: "Today I ___ tea.", options: ["drink", "am drinking", "drinking"], correct: 1, explain: "Маяк «today» (сегодня, временно) → am + drinking (без am нельзя!)." },
    { id: "d03", tag: "Обычно vs Сейчас", ru: "Он проверяет давление масла каждое утро.", sentence: "He ___ the oil pressure every morning.", options: ["is checking", "checks", "check"], correct: 1, explain: "Маяк «every morning» (каждое утро) → регулярно → БЕЗ -ing! Для «he» добавляем -s → checks." },
    { id: "d04", tag: "Обычно vs Сейчас", ru: "Прямо сейчас он проверяет журнал ошибок.", sentence: "Right now he ___ the error log.", options: ["checks", "is checking", "checked"], correct: 1, explain: "Маяк «Right now» (прямо сейчас) → is + checking." },
    { id: "d05", tag: "Обычно vs Сейчас", ru: "Двигатель обычно работает плавно.", sentence: "The engine usually ___ smoothly.", options: ["is running", "run", "runs"], correct: 2, explain: "Маяк «usually» + the engine (= it) → добавляем -s → runs." },
    { id: "d06", tag: "Обычно vs Сейчас", ru: "Мы ждём запчасть (прямо сейчас).", sentence: "We ___ for a spare part right now.", options: ["wait", "are waiting", "waiting"], correct: 1, explain: "Прямо сейчас → are + waiting." },
    { id: "d07", tag: "Обычно vs Сейчас", ru: "Двигатель сейчас работает?", sentence: "___ the engine running now?", options: ["Does", "Is", "Did"], correct: 1, explain: "Видишь «running» (-ing) и «now» → помощник только Is!" },
    { id: "d08", tag: "Прошлое (did vs was)", ru: "Датчик не работал вчера.", sentence: "The sensor ___ work yesterday.", options: ["wasn't", "didn't", "don't"], correct: 1, explain: "«work» — это ДЕЙСТВИЕ в прошлом → отрицание через didn't + 1-я форма." },
    { id: "d09", tag: "Прошлое (did vs was)", ru: "Давление масла было низким.", sentence: "The oil pressure ___ low.", options: ["was", "did", "were"], correct: 0, explain: "«низким» — это СОСТОЯНИЕ (нет действия), давление (ед. ч.) → was." },
    { id: "d10", tag: "Прошлое (did vs was)", ru: "Вчера я не пошёл на работу.", sentence: "Yesterday I didn't ___ to work.", options: ["went", "gone", "go"], correct: 2, explain: "После didn't глагол ВСЕГДА возвращается в 1-ю форму → go!" },
    { id: "d11", tag: "Прошлое (did vs was)", ru: "Я не устал вчера (не был уставшим).", sentence: "I ___ tired yesterday.", options: ["didn't", "wasn't", "am not"], correct: 1, explain: "«tired» (уставший) — состояние в прошлом → wasn't." },
    { id: "d12", tag: "Прошлое (did vs was)", ru: "Свечи зажигания были старыми.", sentence: "The spark plugs ___ old.", options: ["was", "were", "did"], correct: 1, explain: "«spark plugs» — множественное число → were." },
    { id: "d19", tag: "Неправильные глаголы", ru: "Вчера я купил билет.", sentence: "Yesterday I ___ a ticket.", options: ["buyed", "bought", "buy"], correct: 1, explain: "buy → bought (неправильный глагол!)." },
    { id: "d20", tag: "Неправильные глаголы", ru: "Мы видели отличный фильм вчера вечером.", sentence: "We ___ a great movie last night.", options: ["see", "seen", "saw"], correct: 2, explain: "see → saw (2-я форма в утверждении)." },
    { id: "d21", tag: "Неправильные глаголы", ru: "Он взял такси до отеля.", sentence: "He ___ a taxi to the hotel.", options: ["taked", "took", "take"], correct: 1, explain: "take → took (неправильный глагол!)." },
    { id: "d22", tag: "Неправильные глаголы", ru: "Мы быстро нашли проблему.", sentence: "We ___ the problem quickly.", options: ["finded", "found", "find"], correct: 1, explain: "find → found (нашёл)." },
    { id: "d23", tag: "Неправильные глаголы", ru: "Я написал письмо вчера.", sentence: "I ___ an email yesterday.", options: ["wrote", "writed", "write"], correct: 0, explain: "write → wrote (написал)." },
    { id: "d24", tag: "Неправильные глаголы", ru: "Ты купил кофе? (вопрос!)", sentence: "Did you ___ coffee?", options: ["bought", "buy", "buying"], correct: 1, explain: "ЛОВУШКА! После «Did» глагол ВСЕГДА возвращается в 1-ю форму → buy!" },
    { id: "d25", tag: "Вопросы", ru: "Ты говоришь по-английски?", sentence: "___ you speak English?", options: ["Are", "Do", "Did"], correct: 1, explain: "Вообще (привычка/навык) + действие speak → Do you speak?" },
    { id: "d26", tag: "Вопросы", ru: "Что ты делаешь прямо сейчас?", sentence: "What ___ you doing right now?", options: ["do", "did", "are"], correct: 2, explain: "Видишь «doing» (-ing) + «right now» → только are!" },
    { id: "d27", tag: "Вопросы", ru: "Ты был дома вчера вечером?", sentence: "___ you at home last night?", options: ["Did", "Were", "Was"], correct: 1, explain: "«дома» — это ГДЕ (состояние, нет действия) + you → Were you!" },
    { id: "d28", tag: "Вопросы", ru: "Когда ты приехал?", sentence: "When ___ you arrive?", options: ["were", "did", "do"], correct: 1, explain: "«arrive» — действие в прошлом → When did you arrive?" },
    { id: "d29", tag: "Вопросы", ru: "Сколько стоит этот кофе?", sentence: "How much ___ this coffee cost?", options: ["is", "do", "does"], correct: 2, explain: "this coffee (= it) + действие cost → does!" },
    { id: "d17", tag: "Предлоги", ru: "Я обычно пью кофе утром.", sentence: "I usually drink coffee ___.", options: ["to morning", "in the morning", "at morning"], correct: 1, explain: "Устойчивая связка: «утром» = in the morning, «вечером» = in the evening." },
    { id: "d18", tag: "Предлоги", ru: "Обычно я не работаю дома.", sentence: "Usually I don't work ___.", options: ["in home", "at home", "to home"], correct: 1, explain: "Устойчивая связка: «дома» = at home, «на работе» = at work, «в аэропорту» = at the airport." },
    { id: "d30", tag: "Предлоги", ru: "В пятницу я был в командировке.", sentence: "___ Friday I was on a business trip.", options: ["In", "At", "On"], correct: 2, explain: "С днями недели ВСЕГДА предлог ON: on Monday, on Friday!" }
  ],

  flashcards: [
    { id: "c01", ru: "Я обычно пью кофе утром, но сегодня я пью чай.", en: "I usually drink coffee in the morning, but today I'm drinking tea.", note: "usually = обычно (без -ing!); today → am drinking" },
    { id: "c02", ru: "Вчера я не пошёл на работу, потому что устал.", en: "Yesterday I didn't go to work because I was tired.", note: "didn't + go (1-я форма); was tired (состояние)" },
    { id: "c03", ru: "Двигатель остановился вчера вечером.", en: "The engine stopped last night.", note: "engine (одна g); stop → stopped" },
    { id: "c04", ru: "Датчик не работал.", en: "The sensor didn't work.", note: "Отрицание действия в прошлом: didn't + V1" },
    { id: "c05", ru: "Давление масла было низким.", en: "The oil pressure was low.", note: "Состояние в прошлом: was (ед. ч.)" },
    { id: "c06", ru: "Свечи зажигания были старыми.", en: "The spark plugs were old.", note: "Состояние в прошлом: were (мн. ч.)" },
    { id: "c07", ru: "Ты проверил уровень масла?", en: "Did you check the oil level?", note: "Вопрос в прошлом: Did + подлежащее + V1" },
    { id: "c08", ru: "Мы заменили фильтр на прошлой неделе.", en: "We replaced the filter last week.", note: "replace → replaced (заменить)" },
    { id: "c09", ru: "Он проверяет давление масла каждое утро.", en: "He checks the oil pressure every morning.", note: "every morning = регулярно → he checks (без is/-ing!)" },
    { id: "c10", ru: "Я приехал на объект в 8 утра.", en: "I arrived at the site at 8 a.m.", note: "arrive = прибывать; at the site = на объекте" },
    { id: "c11", ru: "Мы проверили журнал ошибок.", en: "We checked the error log.", note: "checking / checked — пишется через ck" },
    { id: "c12", ru: "Один провод был плохо закреплён.", en: "One wire was loose.", note: "wire = провод; loose = ослабленный / болтающийся" },
    { id: "c13", ru: "Двигатель работал плавно.", en: "The engine ran smoothly.", note: "run → ran (неправильный); smoothly = плавно" },
    { id: "c14", ru: "Я написал короткий сервисный отчёт.", en: "I wrote a short service report.", note: "write → wrote (неправильный)" },
    { id: "c15", ru: "Эта деталь есть на складе?", en: "Is this part in stock?", note: "in stock = в наличии / на складе" },
    { id: "c16", ru: "Мы ждём запасную часть.", en: "We are waiting for a spare part.", note: "wait for = ждать; spare part = запчасть" },
    { id: "c17", ru: "Температура охлаждающей жидкости была высокой.", en: "The coolant temperature was high.", note: "coolant = охлаждающая жидкость" },
    { id: "c18", ru: "Прямо сейчас я проверяю журнал ошибок.", en: "Right now I am checking the error log.", note: "Present Continuous: am + checking (через ck)" },
    { id: "c19", ru: "Двигатель сейчас издаёт странный шум.", en: "The engine is making a strange noise now.", note: "make a noise = издавать шум" },
    { id: "c20", ru: "Вчера я купил билет на самолёт.", en: "Yesterday I bought a plane ticket.", note: "buy → bought (неправильный глагол)" },
    { id: "c21", ru: "Мы видели отличный фильм вчера вечером.", en: "We saw a great movie last night.", note: "see → saw (неправильный глагол)" },
    { id: "c22", ru: "Он взял такси до отеля.", en: "He took a taxi to the hotel.", note: "take → took (неправильный глагол)" },
    { id: "c23", ru: "Я сейчас в командировке.", en: "I am on a business trip right now.", note: "on a business trip = в командировке" },
    { id: "c24", ru: "Я не понял, не могли бы вы повторить?", en: "I didn't understand, could you repeat that?", note: "Полезная фраза для живого общения и звонков" },
    { id: "c25", ru: "Мы быстро нашли проблему.", en: "We found the problem quickly.", note: "find → found (неправильный глагол)" },
    { id: "c26", ru: "У меня есть бронь в отеле.", en: "I have a reservation at the hotel.", note: "reservation = бронь (для путешествий)" },
    { id: "c27", ru: "Мне нужно перезапустить двигатель.", en: "I need to restart the engine.", note: "need to + V1 = мне нужно..." },
    { id: "c28", ru: "Что ты делаешь прямо сейчас?", en: "What are you doing right now?", note: "Вопрос в Present Continuous: What + are + you + doing?" },
    { id: "c29", ru: "Когда ты приехал?", en: "When did you arrive?", note: "Вопрос в прошлом: When + did + you + V1?" },
    { id: "c30", ru: "Ты был дома вчера вечером?", en: "Were you at home last night?", note: "Вопрос о месте в прошлом: Were you (без Did!)" },
    { id: "c31", ru: "Сколько стоит этот кофе?", en: "How much does this coffee cost?", note: "this coffee (= it) → does + cost" },
    { id: "c32", ru: "Я добрался до отеля в 9 вечера.", en: "I got to the hotel at 9 p.m.", note: "get → got (добираться)" },
    { id: "c33", ru: "Мы поужинали в небольшом кафе.", en: "We had dinner at a small cafe.", note: "have dinner → had dinner (поужинать)" },
    { id: "c34", ru: "В пятницу я обычно работаю из дома.", en: "On Friday I usually work from home.", note: "с днями недели — ON Friday" }
  ],

  dictionary: {
    "service": "сервисный / обслуживание",
    "engineer": "инженер",
    "visit": "посещать / ездить на",
    "different": "разные",
    "sites": "объекты / площадки",
    "site": "объект / площадка",
    "check": "проверять",
    "checked": "проверил",
    "checking": "проверяю / проверка",
    "gas": "газовый",
    "engines": "двигатели",
    "engine": "двигатель",
    "usually": "обычно",
    "calm": "спокойный",
    "everything": "всё",
    "runs": "работает (о технике)",
    "ran": "работал (прош. от run)",
    "well": "хорошо",
    "yesterday": "вчера",
    "busy": "загруженный / насыщенный",
    "morning": "утро",
    "client": "клиент",
    "called": "позвонил",
    "early": "рано",
    "stopped": "остановился",
    "warning": "предупреждение",
    "control": "управление",
    "panel": "панель",
    "drank": "выпил (прош. от drink)",
    "quickly": "быстро",
    "took": "взял (прош. от take)",
    "tools": "инструменты",
    "drove": "поехал на машине (прош. от drive)",
    "arrived": "прибыл / приехал",
    "cold": "холодный",
    "first": "сначала",
    "read": "прочитал (произносится «ред»)",
    "error": "ошибка",
    "log": "журнал (записей)",
    "oil": "масло",
    "pressure": "давление",
    "low": "низкий",
    "before": "до / перед",
    "shutdown": "аварийная остановка / отключение",
    "level": "уровень",
    "inspected": "осмотрел / проинспектировал",
    "filter": "фильтр",
    "fine": "в порядке / нормальный",
    "problem": "проблема",
    "itself": "само по себе",
    "next": "затем / далее / следующий",
    "looked": "посмотрел",
    "sensor": "датчик",
    "wire": "провод",
    "loose": "ослабленный / плохо закреплённый",
    "send": "отправлять / передавать",
    "signal": "сигнал",
    "also": "также",
    "spark": "искра / свеча (в связке spark plug)",
    "plugs": "свечи (зажигания)",
    "because": "потому что",
    "regular": "регулярный / плановый",
    "maintenance": "техобслуживание (ТО)",
    "old": "старый",
    "replaced": "заменил",
    "fixed": "починил / закрепил",
    "cleaned": "почистил",
    "restarted": "перезапустил",
    "normal": "нормальный",
    "smoothly": "плавно / ровно",
    "happy": "довольный / счастливый",
    "wrote": "написал (прош. от write)",
    "short": "короткий",
    "report": "отчёт",
    "went": "пошёл / поехал (прош. от go)",
    "tired": "уставший",
    "flight": "рейс / полёт",
    "flew": "полетел (прош. от fly)",
    "training": "обучение / тренинг",
    "course": "курс",
    "trip": "поездка",
    "nervous": "взволнованный / немного нервничал",
    "excited": "в предвкушении / рад",
    "airport": "аэропорт",
    "passport": "паспорт",
    "luggage": "багаж",
    "reservation": "бронь",
    "receptionist": "администратор на ресепшене",
    "quiet": "тихий",
    "view": "вид (из окна)",
    "ordered": "заказал",
    "waiter": "официант",
    "spoke": "говорил (прош. от speak)",
    "slowly": "медленно",
    "clearly": "чётко / ясно",
    "understood": "понял (прош. от understand)",
    "almost": "почти",
    "customer": "заказчик / клиент",
    "automatically": "автоматически",
    "during": "во время",
    "operation": "работа / эксплуатация",
    "respond": "отвечать / реагировать",
    "correctly": "правильно / корректно",
    "worn": "изношенный",
    "confirm": "подтвердить",
    "replacement": "замена / сменный",
    "stock": "склад / наличие",
    "cable": "кабель",
    "connection": "соединение / подключение",
    "cabinet": "шкаф (управления)",
    "sometimes": "иногда",
    "causes": "вызывает (причину)",
    "serial": "серийный (номер)",
    "availability": "наличие",
    "drops": "падает / снижается",
    "tomorrow": "завтра",
    "weekend": "выходные",
    "movie": "фильм",
    "movies": "фильмы",
    "cinema": "кинотеатр",
    "subtitles": "субтитры",
    "comedy": "комедия",
    "thriller": "триллер",
    "choose": "выбирать",
    "boring": "скучный",
    "actor": "актёр",
    "favorite": "любимый",
    "snacks": "закуски / перекус",
    "sound": "звук",
    "understand": "понимать",
    "practice": "практика / практиковать",
    "mountains": "горы",
    "rent": "арендовать / снимать",
    "weather": "погода",
    "forecast": "прогноз (погоды)",
    "sunny": "солнечный",
    "cloudy": "облачный",
    "rains": "идёт дождь",
    "road": "дорога",
    "map": "карта",
    "traffic": "пробки / дорожное движение",
    "lake": "озеро",
    "photos": "фотографии",
    "jacket": "куртка",
    "warm": "тёплый",
    "apartment": "квартира",
    "abroad": "за границей",
    "landlord": "арендодатель / хозяин квартиры",
    "neighborhood": "район",
    "subway": "метро",
    "supermarket": "супермаркет",
    "price": "цена",
    "deposit": "депозит / залог",
    "contract": "договор / контракт",
    "furniture": "мебель",
    "kitchen": "кухня",
    "balcony": "балкон",
    "sign": "подписывать",
    "move": "переезжать / двигаться",
    "near": "рядом с / возле",
    "broken": "сломанный",
    "order": "заказывать",
    "manager": "менеджер / руководитель",
    "friday": "пятница",
    "bought": "купил (прош. от buy)",
    "found": "нашёл (прош. от find)",
    "saw": "видел (прош. от see)"
  },

  readings: [
    {
      id: "read-1",
      title: "1. Рабочий день на электростанции (Jenbacher)",
      level: "A1–A2",
      sentences: [
        { en: "My name is Alex, and I work as a service engineer in Kazakhstan.", ru: "Меня зовут Алекс, и я работаю сервисным инженером в Казахстане." },
        { en: "Every week, I visit different sites and check gas engines.", ru: "Каждую неделю я езжу на разные объекты и проверяю газопоршневые двигатели." },
        { en: "Usually, the work is calm, and everything runs well.", ru: "Обычно работа спокойная, и всё работает хорошо." },
        { en: "Yesterday was a busy day.", ru: "Вчера был загруженный день." },
        { en: "In the morning, a client called me early.", ru: "Утром мне рано позвонил клиент." },
        { en: "Their Jenbacher gas engine stopped at 6 a.m., and there was a warning on the control panel.", ru: "Их газовый двигатель Jenbacher остановился в 6 утра, и на панели управления появилось предупреждение." },
        { en: "I drank my coffee quickly, took my tools, and drove to the site.", ru: "Я быстро выпил кофе, взял инструменты и поехал на объект." },
        { en: "When I arrived, the engine was cold.", ru: "Когда я приехал, двигатель был холодным." },
        { en: "First, I checked the control panel and read the error log.", ru: "Сначала я проверил панель управления и прочитал журнал ошибок." },
        { en: "The oil pressure was too low before the shutdown.", ru: "Давление масла было слишком низким перед отключением." },
        { en: "Then I checked the oil level and inspected the oil filter.", ru: "Затем я проверил уровень масла и осмотрел масляный фильтр." },
        { en: "The oil level was fine, so the problem wasn't the oil itself.", ru: "Уровень масла был в норме, поэтому проблема была не в самом масле." },
        { en: "Next, I looked at the pressure sensor.", ru: "Дальше я посмотрел на датчик давления." },
        { en: "One wire was loose, and the sensor didn't send a signal.", ru: "Один провод болтался (был ослаблен), и датчик не передавал сигнал." },
        { en: "I also checked the spark plugs because it was time for regular maintenance.", ru: "Я также проверил свечи зажигания, потому что пришло время для планового ТО." },
        { en: "Two spark plugs were old, so I replaced them with new ones.", ru: "Две свечи были старыми, поэтому я заменил их на новые." },
        { en: "After that, I fixed the wire, cleaned the sensor, and restarted the engine.", ru: "После этого я закрепил провод, почистил датчик и перезапустил двигатель." },
        { en: "The oil pressure was normal, and the engine ran smoothly.", ru: "Давление масла было нормальным, и двигатель работал ровно." },
        { en: "I wrote a short service report and went home at 5 p.m.", ru: "Я написал короткий сервисный отчёт и поехал домой в 5 вечера." },
        { en: "I was tired, but it was a good day.", ru: "Я устал, но это был хороший день." }
      ]
    },
    {
      id: "read-2",
      title: "2. Поездка в Австрию на обучение (Аэропорт и Отель)",
      level: "A1–A2",
      sentences: [
        { en: "Last month, I flew to Austria for a technical training course.", ru: "В прошлом месяце я летал в Австрию на курс технического обучения." },
        { en: "It was my first trip to Europe, so I was a little nervous, but also very excited.", ru: "Это была моя первая поездка в Европу, поэтому я немного нервничал, но и очень радовался." },
        { en: "My flight left Almaty early in the morning.", ru: "Мой рейс вылетел из Алматы рано утром." },
        { en: "At the airport, I went to the check-in desk and showed my passport.", ru: "В аэропорту я подошёл к стойке регистрации и показал паспорт." },
        { en: "I arrived in Vienna in the afternoon.", ru: "Я прилетел в Вену днём." },
        { en: "After passport control, I picked up my luggage and took a train to the city center.", ru: "После паспортного контроля я забрал багаж и сел на поезд до центра города." },
        { en: "When I got to the hotel, I walked to the reception desk.", ru: "Когда я добрался до отеля, я подошёл к стойке ресепшена." },
        { en: "Good afternoon, I have a reservation, I said.", ru: "«Добрый день, у меня есть бронь», — сказал я." },
        { en: "The receptionist smiled, checked my name, and gave me the key card.", ru: "Администратор улыбнулся, проверил моё имя и выдал мне ключ-карту." },
        { en: "My room wasn't very big, but it was quiet and had a great view.", ru: "Мой номер был не очень большим, но тихим и с отличным видом." },
        { en: "In the evening, I ordered soup and coffee at a small restaurant.", ru: "Вечером я заказал суп и кофе в небольшом ресторане." },
        { en: "The waiter spoke English slowly and clearly, and I understood almost everything!", ru: "Официант говорил по-английски медленно и чётко, и я понял почти всё!" }
      ]
    },
    {
      id: "read-3",
      title: "3. Рабочая переписка с поддержкой (Двигатель J320)",
      level: "A2",
      sentences: [
        { en: "Hello Support Team, yesterday we visited a customer site in Kazakhstan.", ru: "Здравствуйте, команда поддержки! Вчера мы посетили объект заказчика в Казахстане." },
        { en: "Their J320 engine stopped automatically during operation.", ru: "Их двигатель J320 автоматически остановился во время работы." },
        { en: "The error log showed a low oil pressure warning.", ru: "Журнал ошибок показал предупреждение о низком давлении масла." },
        { en: "We checked the oil level, and it was normal.", ru: "Мы проверили уровень масла — он был в норме." },
        { en: "We tested the oil pressure sensor, and it did not respond correctly.", ru: "Мы проверили датчик давления масла, и он не отвечал корректно." },
        { en: "We also inspected the spark plugs and replaced two worn plugs.", ru: "Мы также осмотрели свечи зажигания и заменили две изношенные свечи." },
        { en: "Could you please confirm the correct part number for the replacement sensor?", ru: "Не могли бы вы подтвердить правильный артикул для сменного датчика?" },
        { en: "Also, do you have it in stock?", ru: "И ещё: есть ли он у вас на складе?" },
        { en: "Reply: Before you order a new sensor, please check the cable connection to the control cabinet.", ru: "Ответ: Прежде чем заказывать новый датчик, пожалуйста, проверьте кабельное соединение со шкафом управления." },
        { en: "Sometimes a loose wire causes this exact warning.", ru: "Иногда ослабленный провод вызывает именно это предупреждение." },
        { en: "If the cable is okay, please send us the serial number of the engine.", ru: "Если с кабелем всё в порядке, пожалуйста, пришлите нам серийный номер двигателя." }
      ]
    },
    {
      id: "read-5",
      title: "4. Кино и вечер пятницы (Фильмы и английские субтитры)",
      level: "A1–A2",
      sentences: [
        { en: "Yesterday I watched a new action movie at home.", ru: "Вчера я посмотрел новый боевик дома." },
        { en: "Usually I watch movies in Russian, but last night I tried English with subtitles.", ru: "Обычно я смотрю фильмы на русском, но вчера вечером попробовал на английском с субтитрами." },
        { en: "My friend likes comedies, and I prefer action movies or thrillers.", ru: "Моему другу нравятся комедии, а я предпочитаю боевики или триллеры." },
        { en: "First, I bought some snacks and made hot tea.", ru: "Сначала я купил какие-то закуски и сделал горячий чай." },
        { en: "I really liked the main actor in this film.", ru: "Мне очень понравился главный актёр в этом фильме." },
        { en: "Sometimes the actors spoke very fast, so I paused and read the subtitles.", ru: "Иногда актёры говорили очень быстро, поэтому я ставил на паузу и читал субтитры." },
        { en: "I found five useful phrases and wrote them down in my flashcards.", ru: "Я нашёл пять полезных фраз и записал их в свои карточки." },
        { en: "Watching movies is a fun and easy way to practice English every week.", ru: "Смотреть фильмы — это весёлый и лёгкий способ практиковать английский каждую неделю." }
      ]
    },
    {
      id: "read-6",
      title: "5. Путешествие в горы на выходные (Погода и дорога)",
      level: "A1–A2",
      sentences: [
        { en: "Last weekend, we rented a car and drove to the mountains.", ru: "На прошлых выходных мы арендовали машину и поехали в горы." },
        { en: "Before the trip, I always check the weather forecast.", ru: "Перед поездкой я всегда проверяю прогноз погоды." },
        { en: "On Saturday morning, the weather was sunny and calm.", ru: "В субботу утром погода была солнечной и спокойной." },
        { en: "We left the city early to avoid heavy traffic.", ru: "Мы выехали из города рано, чтобы избежать сильных пробок." },
        { en: "We got to the mountain lake in two hours and took a lot of photos.", ru: "Мы добрались до горного озера за два часа и сделали много фотографий." },
        { en: "In the evening, it was cold, so I put on a warm jacket.", ru: "Вечером было холодно, поэтому я надел тёплую куртку." },
        { en: "Then we went to a warm cafe, drank hot coffee, and had dinner.", ru: "Потом мы зашли в тёплое кафе, выпили горячего кофе и поужинали." },
        { en: "We were tired, but we had a fantastic weekend!", ru: "Мы устали, но провели фантастические выходные!" }
      ]
    },
    {
      id: "read-7",
      title: "6. Поиск квартиры в новом городе (Переезд за границу)",
      level: "A2",
      sentences: [
        { en: "Last week, my friend moved abroad and rented a nice apartment.", ru: "На прошлой неделе мой друг переехал за границу и снял хорошую квартиру." },
        { en: "First, he looked at three apartments near the subway.", ru: "Сначала он посмотрел три квартиры рядом с метро." },
        { en: "The neighborhood is quiet, and there is a big supermarket across the street.", ru: "Район тихий, а через дорогу есть большой супермаркет." },
        { en: "The apartment has modern furniture, a clean kitchen, and a small balcony.", ru: "В квартире есть современная мебель, чистая кухня и небольшой балкон." },
        { en: "He spoke with the landlord about the monthly price and the deposit.", ru: "Он поговорил с арендодателем про ежемесячную цену и залог." },
        { en: "He asked: 'Are water and electricity included in the price?'", ru: "Он спросил: «Вода и электричество включены в цену?»" },
        { en: "The price was fair and the landlord was friendly, so he signed the contract.", ru: "Цена была честной, а хозяин дружелюбным, поэтому он подписал договор." },
        { en: "Right now he is unpacking his bags and starting a new chapter of his life!", ru: "Прямо сейчас он разбирает чемоданы и начинает новую главу своей жизни!" }
      ]
    },
    {
      id: "read-4",
      title: "7. Диагностика J420 на выезде (Рабочая практика)",
      level: "A2",
      sentences: [
        { en: "Yesterday I visited a new power plant near Astana.", ru: "Вчера я посетил новую электростанцию рядом с Астаной." },
        { en: "The client has a Jenbacher J420 gas engine.", ru: "У клиента установлен газопоршневой двигатель Jenbacher J420." },
        { en: "Usually, the engine runs smoothly, but yesterday it made a strange noise.", ru: "Обычно двигатель работает плавно, но вчера он издавал странный шум." },
        { en: "When I arrived at the site, I checked the error log first.", ru: "Когда я приехал на объект, я сначала проверил журнал ошибок." },
        { en: "Then I inspected the coolant temperature and the oil pressure.", ru: "Затем я проверил температуру охлаждающей жидкости и давление масла." },
        { en: "We found a broken sensor and replaced it right away.", ru: "Мы нашли сломанный датчик и сразу его заменили." },
        { en: "In the evening, I wrote a service report and sent it to the manager.", ru: "Вечером я написал сервисный отчёт и отправил его менеджеру." },
        { en: "Now the engine is running smoothly, and I am flying home on Friday!", ru: "Сейчас двигатель работает ровно, а в пятницу я лечу домой!" }
      ]
    }
  ],

  links: [
    {
      name: "Test-English (Грамматика A1–B2)",
      url: "https://test-english.com/grammar-points/a1/",
      desc: "Бесплатные короткие уроки и тесты по уровням — отлично дополняет наши занятия."
    },
    {
      name: "YouGlish (Живое произношение)",
      url: "https://youglish.com/",
      desc: "Введи любое английское слово — покажет тысячи примеров, как его реально произносят в YouTube."
    },
    {
      name: "BBC 6 Minute English",
      url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english",
      desc: "Короткие 6-минутные подкасты с текстом и разбором слов — есть бесплатное приложение на iPhone."
    },
    {
      name: "AnkiWeb (Бесплатные карточки на iPhone)",
      url: "https://ankiweb.net/",
      desc: "Бесплатный вход через Safari на iPhone (на ноутбуке Anki Desktop уже установлен!)."
    },
    {
      name: "asbplayer (YouTube с субтитрами)",
      url: "https://github.com/asbplayer/asbplayer",
      desc: "Open-source плеер и расширение Chrome для изучения английского по видео и фильмам."
    }
  ]
};
