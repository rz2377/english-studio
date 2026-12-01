window.COURSE_DATA = {
  student: {
    name: "Рома",
    role: "Сервисный инженер (Jenbacher)",
    level: "A1 → B1",
    goal: "Работа (диагностика, мануалы, переписка), путешествия, фильмы, переезд",
    dailyMinutes: "30–60 мин/день"
  },

  roadmap: [
    { week: "Неделя 1", topic: "Past Simple (did/was) + Present Simple vs Continuous — Уроки 1–2 + закрепление (до зачёта!)", status: "active" },
    { week: "Неделя 2", topic: "Будущее (will / going to), Условия (If...) и Топ-20 неправильных глаголов — Урок 3+", status: "active" },
    { week: "Неделя 3", topic: "Вопросы всех типов (аэропорт, отель, кафе, техподдержка)", status: "pending" },
    { week: "Неделя 4", topic: "Модальные глаголы (can, must, have to, should) + контрольный тест Этапа 1", status: "pending" },
    { week: "Неделя 5", topic: "Present Perfect (опыт за жизнь и результат работы)", status: "pending" },
    { week: "Неделя 6", topic: "Артикли, предлоги и сравнение (bigger / the best / too / enough)", status: "pending" },
    { week: "Неделя 7", topic: "Страдательный залог (Passive Voice для мануалов и новостей)", status: "pending" },
    { week: "Неделя 8", topic: "Живые диалоги, переписка и отчёты (работа + путешествия)", status: "pending" },
    { week: "Недели 9–12", topic: "Связки, фразовые глаголы, фильмы без русских субтитров и выход на B1", status: "pending" }
  ],

  lessons: [
    {
      id: "lesson-1",
      number: 1,
      title: "Past Simple: Действие (did + V1) против Состояния (was / were)",
      status: "done",
      score: "6 / 6 (Отлично!)",
      feedback: "Ты справился на 100% с логикой прошедшего времени! Два мелких штриха: 1) местоимение «I» (я) всегда пишется с заглавной буквы; 2) в фразе «We replaced the spark plugs last week» лучше ставить артикль «the», потому что речь о конкретных свечах этого двигателя.",
      rules: [
        {
          heading: "Формула А — Есть ДЕЙСТВИЕ (go, work, check, stop, replace)",
          text: "В утверждении берём 2-ю форму глагола (+ed или неправильную форму). В отрицании и вопросе появляется помощник did / didn't, а основной глагол возвращается в 1-ю форму!",
          examples: [
            { en: "The engine stopped yesterday.", ru: "Двигатель остановился вчера." },
            { en: "The sensor didn't work yesterday.", ru: "Датчик не работал вчера." },
            { en: "Did you check the oil pressure?", ru: "Ты проверил давление масла?" },
            { en: "We replaced the spark plugs last week.", ru: "Мы заменили свечи зажигания на прошлой неделе." }
          ]
        },
        {
          heading: "Формула Б — Нет действия, есть СОСТОЯНИЕ / ГДЕ / КАКОЙ (was / were)",
          text: "Никаких did и didn't! Используем was (для I, he, she, it, ед. ч.) и were (для you, we, they, мн. ч.).",
          examples: [
            { en: "Yesterday I was at work.", ru: "Вчера я был на работе." },
            { en: "I wasn't tired yesterday.", ru: "Я не устал вчера (не был уставшим)." },
            { en: "The oil pressure was low.", ru: "Давление масла было низким." },
            { en: "The spark plugs were old.", ru: "Свечи зажигания были старыми." }
          ]
        }
      ],
      vocab: [
        { en: "check (checked)", ru: "проверять (проверил)" },
        { en: "replace (replaced)", ru: "заменять деталь (заменил)" },
        { en: "engine", ru: "двигатель" },
        { en: "oil pressure", ru: "давление масла" },
        { en: "spark plug / spark plugs", ru: "свеча / свечи зажигания" },
        { en: "sensor", ru: "датчик" }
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
      number: 2,
      title: "Present Simple vs Present Continuous (Обычно vs Прямо сейчас)",
      status: "done",
      score: "5 / 7 (Хороший прогресс!)",
      feedback: "Present Continuous (прямо сейчас: am/is/are + -ing) ты усвоил отлично! Единственная ловушка: когда есть слова «usually» (обычно) или «every morning» (каждое утро) — это регулярное действие, там НИКАКОГО -ing не нужно (I usually drink, He checks every morning). Плюс 3 слова на правописание: usually (одна s, две l), checking (через ck), engine (одна g).",
      rules: [
        {
          heading: "1. Present Simple — Регулярно, обычно, вообще (привычки и факты)",
          text: "Слова-маркеры: usually (обычно), always (всегда), every day (каждый день), often (часто). ВАЖНО: для he / she / it (он, она, двигатель, датчик) в утверждении добавляем окончание -s к глаголу! Отрицание и вопрос: don't / doesn't (для he/she/it).",
          examples: [
            { en: "I usually drink coffee in the morning.", ru: "Я обычно пью кофе утром." },
            { en: "The engine usually runs smoothly.", ru: "Двигатель обычно работает плавно. (engine = it → runs!)" },
            { en: "He checks the oil level every day.", ru: "Он проверяет уровень масла каждый день. (he → checks!)" },
            { en: "The sensor doesn't work properly.", ru: "Датчик не работает как положено. (doesn't + V1 без -s)" },
            { en: "Do you work in Kazakhstan?", ru: "Ты работаешь в Казахстане?" }
          ]
        },
        {
          heading: "2. Present Continuous — Прямо сейчас или временно сегодня",
          text: "Слова-маркеры: now (сейчас), right now (прямо сейчас), today (сегодня), at the moment (в данный момент). Формула: am / is / are + глагол с окончанием -ing. Без am/is/are эта формула НЕ работает!",
          examples: [
            { en: "Today I am drinking tea.", ru: "Сегодня я пью чай. (временно, отличие от обычного)" },
            { en: "Right now I am checking the error log.", ru: "Прямо сейчас я проверяю журнал ошибок." },
            { en: "The engine is making a strange noise.", ru: "Двигатель издаёт странный шум (прямо сейчас)." },
            { en: "We are waiting for a spare part.", ru: "Мы ждём запчасть (в данный момент)." },
            { en: "Is the engine running now?", ru: "Двигатель сейчас работает (запущен)?" }
          ]
        },
        {
          heading: "3. Полезные предлоги времени и места (чтобы не путать)",
          text: "Запомни 4 устойчивые связки — они встречаются каждый день:",
          examples: [
            { en: "in the morning / in the evening", ru: "утром / вечером (НЕ «to morning»)" },
            { en: "at home / at work / at the site", ru: "дома / на работе / на объекте (НЕ «in home»)" },
            { en: "every day / every week", ru: "каждый день / каждую неделю (без предлога)" },
            { en: "usually ≠ already", ru: "usually = обычно, already = уже" }
          ]
        }
      ],
      vocab: [
        { en: "usually", ru: "обычно" },
        { en: "right now / at the moment", ru: "прямо сейчас / в данный момент" },
        { en: "run smoothly", ru: "работать плавно (о двигателе)" },
        { en: "error log", ru: "журнал ошибок" },
        { en: "spare part", ru: "запасная часть (запчасть)" },
        { en: "wait for", ru: "ждать (кого-то / что-то)" },
        { en: "strange noise", ru: "странный шум" },
        { en: "coolant temperature", ru: "температура охлаждающей жидкости" }
      ],
      homework: [
        { id: "l2_1", type: "translate", prompt: "Я обычно пью кофе утром, но сегодня я пью чай.", hint: "usually + drink (без -ing!); today + am drinking", answer: "I usually drink coffee in the morning, but today I'm drinking tea.", userSaved: "I ussualy drinking coffee in the morning, but today I am drinking tea" },
        { id: "l2_2", type: "translate", prompt: "Прямо сейчас я проверяю журнал ошибок.", hint: "Right now + I am + checking + the error log", answer: "Right now I am checking the error log.", userSaved: "Right now I am cheking the error log" },
        { id: "l2_3", type: "translate", prompt: "Он проверяет давление масла каждое утро.", hint: "Регулярное действие (every morning) → He checks (без is/-ing!)", answer: "He checks the oil pressure every morning.", userSaved: "He is checking oil pressure every morning" },
        { id: "l2_4", type: "translate", prompt: "Мы ждём запчасть (прямо сейчас).", hint: "We are waiting for a spare part.", answer: "We are waiting for a spare part.", userSaved: "We are waiting for a spare part" },
        { id: "l2_5", type: "translate", prompt: "Двигатель сейчас работает? (запущен)", hint: "Вопрос в Present Continuous: Is + the engine + running...?", answer: "Is the engine running now?", userSaved: "is the engine running right now" },
        { id: "l2_6", type: "translate", prompt: "Обычно я не работаю дома.", hint: "Usually + I don't work at home", answer: "Usually I don't work at home.", userSaved: "Ussualy I don't work at home" },
        { id: "l2_7", type: "translate", prompt: "Сейчас двигатель издаёт странный шум.", hint: "The engine is making a strange noise now.", answer: "The engine is making a strange noise now.", userSaved: "The enggine is making a strange noise now" }
      ]
    },
    {
      id: "lesson-3",
      number: 3,
      title: "Будущее время (will / going to) и Условия (If ...)",
      status: "current",
      score: "",
      feedback: "",
      rules: [
        {
          heading: "1. Простое будущее — WILL (обещание, прогноз, быстрое решение)",
          text: "Самая простая формула в английском! Для ВСЕХ лиц (I, he, we, the engine) ставим will + 1-я форма глагола (без -s, без -ing, без to!). Отрицание: won't (= will not). Вопрос: Will + кто + глагол?",
          examples: [
            { en: "I will send the report tomorrow.", ru: "Я отправлю отчёт завтра." },
            { en: "The engine will start after the reset.", ru: "Двигатель запустится после сброса." },
            { en: "I won't go to the site today.", ru: "Я не поеду на объект сегодня." },
            { en: "Will you replace the filter tomorrow?", ru: "Ты заменишь фильтр завтра?" }
          ]
        },
        {
          heading: "2. Планы на будущее — am / is / are + GOING TO (собираюсь сделать)",
          text: "Когда ты уже заранее решил и запланировал что-то сделать (как в русском «собираюсь»).",
          examples: [
            { en: "We are going to replace the sensor next week.", ru: "Мы собираемся заменить датчик на следующей неделе." },
            { en: "I am going to fly home on Friday.", ru: "Я собираюсь (планирую) лететь домой в пятницу." }
          ]
        },
        {
          heading: "3. Условные предложения (1st Conditional: «Если ..., то ...»)",
          text: "ЗОЛОТОЕ ПРАВИЛО: После слова IF (если) НИКОГДА не ставим will! После IF идёт обычное настоящее время (Present Simple, с -s для he/she/it), а во второй части — WILL + глагол! Это правило встречается в КАЖДОЙ инструкции Jenbacher.",
          examples: [
            { en: "If it rains tomorrow, I will stay at home.", ru: "Если завтра будет дождь, я останусь дома. (погода всегда с it!)" },
            { en: "If the oil pressure drops, the engine will stop.", ru: "Если давление масла упадёт, двигатель остановится." },
            { en: "If we find the problem, I will call you.", ru: "Если мы найдём проблему, я позвоню тебе." },
            { en: "If the temperature is too high, the warning will appear.", ru: "Если температура будет слишком высокой, появится предупреждение." }
          ]
        }
      ],
      vocab: [
        { en: "tomorrow", ru: "завтра" },
        { en: "next week", ru: "на следующей неделе" },
        { en: "drop (drops)", ru: "падать / снижаться (о давлении, температуре)" },
        { en: "stay at home", ru: "остаться дома" },
        { en: "send a report", ru: "отправить отчёт" },
        { en: "business trip", ru: "командировка" },
        { en: "call (someone)", ru: "позвонить (кому-то — без предлога to!)" },
        { en: "find a problem", ru: "найти проблему" }
      ],
      homework: [
        {
          id: "l3_1",
          type: "translate",
          prompt: "Если завтра будет дождь, я останусь дома.",
          hint: "If + it rains tomorrow, I will stay at home. (Проверяем ошибку из первой диагностики!)",
          answer: "If it rains tomorrow, I will stay at home."
        },
        {
          id: "l3_2",
          type: "translate",
          prompt: "Я отправлю сервисный отчёт завтра.",
          hint: "I will send the service report tomorrow.",
          answer: "I will send the service report tomorrow."
        },
        {
          id: "l3_3",
          type: "translate",
          prompt: "Если давление масла упадёт, двигатель остановится.",
          hint: "После If → Present Simple (the oil pressure drops), во второй части → will stop",
          answer: "If the oil pressure drops, the engine will stop."
        },
        {
          id: "l3_4",
          type: "translate",
          prompt: "Мы собираемся заменить датчик на следующей неделе.",
          hint: "План: We are going to replace the sensor next week.",
          answer: "We are going to replace the sensor next week."
        },
        {
          id: "l3_5",
          type: "translate",
          prompt: "Он не поедет в командировку на следующей неделе.",
          hint: "Отрицание будущего: He won't go on a business trip next week.",
          answer: "He won't go on a business trip next week."
        },
        {
          id: "l3_6",
          type: "translate",
          prompt: "[Закрепление Урока 2] Я обычно проверяю двигатель каждое утро.",
          hint: "usually + every morning → Present Simple, БЕЗ -ing! И проверь написание usually и engine.",
          answer: "I usually check the engine every morning."
        },
        {
          id: "l3_7",
          type: "translate",
          prompt: "[Закрепление Урока 2] Он обычно работает в Казахстане.",
          hint: "usually + he → не забудь -s к глаголу (БЕЗ is/-ing!).",
          answer: "He usually works in Kazakhstan."
        }
      ]
    }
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
    { id: "c20", ru: "Если давление масла упадёт, двигатель остановится.", en: "If the oil pressure drops, the engine will stop.", note: "После If — Present Simple (drops), во 2-й части — will stop" },
    { id: "c21", ru: "Я отправлю отчёт завтра.", en: "I will send the report tomorrow.", note: "Будущее: will + 1-я форма (send)" },
    { id: "c22", ru: "Мы собираемся заменить датчик на следующей неделе.", en: "We are going to replace the sensor next week.", note: "going to = собираемся (план)" },
    { id: "c23", ru: "Я сейчас в командировке.", en: "I am on a business trip right now.", note: "on a business trip = в командировке" },
    { id: "c24", ru: "Я не понял, не могли бы вы повторить?", en: "I didn't understand, could you repeat that?", note: "Полезная фраза для живого общения и звонков" },
    { id: "c25", ru: "Если завтра будет дождь, я останусь дома.", en: "If it rains tomorrow, I will stay at home.", note: "После if ставим Present Simple (it rains); дома = at home" },
    { id: "c26", ru: "У меня есть бронь в отеле.", en: "I have a reservation at the hotel.", note: "reservation = бронь (для путешествий)" },
    { id: "c27", ru: "Мне нужно перезапустить двигатель.", en: "I need to restart the engine.", note: "need to + V1 = мне нужно..." }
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
    "friday": "пятница"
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
      id: "read-4",
      title: "4. [Новое • Урок 3] Планы на завтра и диагностика J420",
      level: "A2",
      sentences: [
        { en: "Tomorrow I am going to visit a new power plant near Astana.", ru: "Завтра я собираюсь поехать на новую электростанцию рядом с Астаной." },
        { en: "The client has a Jenbacher J420 gas engine.", ru: "У клиента установлен газопоршневой двигатель Jenbacher J420." },
        { en: "Usually, the engine runs smoothly, but today it is making a strange noise.", ru: "Обычно двигатель работает плавно, но сегодня он издаёт странный шум." },
        { en: "When I arrive at the site, I will check the error log first.", ru: "Когда я приеду на объект, я сначала проверю журнал ошибок." },
        { en: "Then I will inspect the coolant temperature and the oil pressure.", ru: "Затем я проверю температуру охлаждающей жидкости и давление масла." },
        { en: "If the oil pressure drops, the engine will stop automatically.", ru: "Если давление масла упадёт, двигатель остановится автоматически." },
        { en: "If we find a broken sensor, we will replace it right away.", ru: "Если мы найдём сломанный датчик, мы сразу его заменим." },
        { en: "If the spare part is not in stock, we will order it from Austria.", ru: "Если запчасти нет на складе, мы закажем её из Австрии." },
        { en: "In the evening, I will write a service report and send it to the manager.", ru: "Вечером я напишу сервисный отчёт и отправлю его менеджеру." },
        { en: "If everything goes well, I will fly home on Friday!", ru: "Если всё пройдёт хорошо, я полечу домой в пятницу!" }
      ]
    },
    {
      id: "read-5",
      title: "5. Кино и вечер пятницы (Фильмы и английские субтитры)",
      level: "A1–A2",
      sentences: [
        { en: "Tonight I am going to watch a new movie at home.", ru: "Сегодня вечером я собираюсь посмотреть новый фильм дома." },
        { en: "Usually I watch movies in Russian, but today I am trying English with subtitles.", ru: "Обычно я смотрю фильмы на русском, но сегодня пробую на английском с субтитрами." },
        { en: "My friend likes comedies, and I prefer action movies or thrillers.", ru: "Моему другу нравятся комедии, а я предпочитаю боевики или триллеры." },
        { en: "If the movie is boring, we will choose another one.", ru: "Если фильм окажется скучным, мы выберем другой." },
        { en: "First, I will buy some snacks and make hot tea.", ru: "Сначала я куплю какие-нибудь закуски и сделаю горячий чай." },
        { en: "I really like the main actor in this film.", ru: "Мне очень нравится главный актёр в этом фильме." },
        { en: "Sometimes the actors speak very fast, so I pause and read the subtitles.", ru: "Иногда актёры говорят очень быстро, поэтому я ставлю на паузу и читаю субтитры." },
        { en: "If I hear a useful phrase, I will write it down in my flashcards.", ru: "Если я услышу полезную фразу, я запишу её в свои карточки." },
        { en: "Watching movies is a fun and easy way to practice English every week.", ru: "Смотреть фильмы — это весёлый и лёгкий способ практиковать английский каждую неделю." }
      ]
    },
    {
      id: "read-6",
      title: "6. Путешествие в горы на выходные (Погода и дорога)",
      level: "A1–A2",
      sentences: [
        { en: "Next weekend, we are going to rent a car and drive to the mountains.", ru: "На следующих выходных мы собираемся арендовать машину и поехать в горы." },
        { en: "Before the trip, I always check the weather forecast.", ru: "Перед поездкой я всегда проверяю прогноз погоды." },
        { en: "If it is sunny on Saturday, we will walk to the mountain lake and take photos.", ru: "Если в субботу будет солнечно, мы пойдём пешком к горному озеру и сделаем фотографии." },
        { en: "If it rains, we will stay at a warm cafe and drink hot coffee.", ru: "Если пойдёт дождь, мы останемся в тёплом кафе и выпьем горячего кофе." },
        { en: "I am going to take a warm jacket because evenings in the mountains are cold.", ru: "Я собираюсь взять тёплую куртку, потому что вечера в горах холодные." },
        { en: "We will leave the city early in the morning to avoid heavy traffic.", ru: "Мы выедем из города рано утром, чтобы избежать сильных пробок." },
        { en: "I will also download an offline map on my phone just in case.", ru: "Я также скачаю офлайн-карту на телефон на всякий случай." },
        { en: "If the road is good, we will arrive at the lake in two hours.", ru: "Если дорога будет хорошей, мы приедем к озеру через два часа." }
      ]
    },
    {
      id: "read-7",
      title: "7. Поиск квартиры в новом городе (Переезд за границу)",
      level: "A2",
      sentences: [
        { en: "In the future, I may move abroad, so I want to know how to rent an apartment.", ru: "В будущем я, возможно, перееду за границу, поэтому я хочу знать, как снять квартиру." },
        { en: "Tomorrow I am going to look at a nice one-bedroom apartment near the subway.", ru: "Завтра я собираюсь посмотреть хорошую двухкомнатную квартиру (1 спальня + гостиная) рядом с метро." },
        { en: "The neighborhood is quiet, and there is a big supermarket across the street.", ru: "Район тихий, а через дорогу есть большой супермаркет." },
        { en: "The apartment already has modern furniture, a clean kitchen, and a small balcony.", ru: "В квартире уже есть современная мебель, чистая кухня и небольшой балкон." },
        { en: "I will ask the landlord about the monthly price and the deposit.", ru: "Я спрошу арендодателя про ежемесячную цену и залог." },
        { en: "I will also ask: 'Are water and electricity included in the price?'", ru: "Я также спрошу: «Вода и электричество включены в цену?»" },
        { en: "If the price is fair and the landlord is friendly, I will sign the contract.", ru: "Если цена честная, а хозяин дружелюбный, я подпишу договор." },
        { en: "After that, I will get the keys and start a new chapter of my life!", ru: "После этого я получу ключи и начну новую главу своей жизни!" }
      ]
    }
  ],

  cheatsheet: [
    {
      badge: "Вчера / Прошлое",
      color: "#f59e0b",
      triggers: "yesterday (вчера), last week (на прошлой неделе)",
      formula: "Действие: V2 / didn't + V1 / Did ... V1?\nСостояние (кто/какой/где): was / were (БЕЗ did!)",
      exampleEn: "The sensor didn't work. The pressure was low.",
      exampleRu: "Датчик не работал. Давление было низким."
    },
    {
      badge: "Обычно / Регулярно",
      color: "#38bdf8",
      triggers: "usually (обычно), every day / morning (каждый день/утро), always (всегда)",
      formula: "Простой глагол БЕЗ -ing! Для he/she/it + окончание -s (checks, runs).\nОтрицание: don't / doesn't + V1",
      exampleEn: "I usually drink coffee. He checks oil every morning.",
      exampleRu: "Я обычно пью кофе. Он проверяет масло каждое утро."
    },
    {
      badge: "Прямо сейчас / Сегодня",
      color: "#10b981",
      triggers: "now (сейчас), right now (прямо сейчас), today (сегодня)",
      formula: "ОБЯЗАТЕЛЬНО: am / is / are + глагол-ing",
      exampleEn: "Today I am drinking tea. The engine is running now.",
      exampleRu: "Сегодня я пью чай. Двигатель сейчас работает."
    },
    {
      badge: "Будущее / Если...",
      color: "#a78bfa",
      triggers: "tomorrow (завтра), next week (на след. неделе), if (если)",
      formula: "Простое будущее: will / won't + V1\nПлан: am/is/are + going to + V1\nУсловие: If + НАСТОЯЩЕЕ (без will!), ... will + V1",
      exampleEn: "If the oil pressure drops, the engine will stop.",
      exampleRu: "Если давление масла упадёт, двигатель остановится."
    }
  ],

  drills: [
    {
      id: "d01",
      tag: "Обычно vs Сейчас",
      ru: "Я обычно пью кофе утром.",
      sentence: "I usually ___ coffee in the morning.",
      options: ["drink", "am drinking", "drinking"],
      correct: 0,
      explain: "Маяк «usually» (обычно) → регулярное действие → простой глагол drink, БЕЗ -ing!"
    },
    {
      id: "d02",
      tag: "Обычно vs Сейчас",
      ru: "Сегодня я пью чай (временно).",
      sentence: "Today I ___ tea.",
      options: ["drink", "am drinking", "drinking"],
      correct: 1,
      explain: "Маяк «today» (сегодня, временно) → am + drinking (без am нельзя!)."
    },
    {
      id: "d03",
      tag: "Обычно vs Сейчас",
      ru: "Он проверяет давление масла каждое утро.",
      sentence: "He ___ the oil pressure every morning.",
      options: ["is checking", "checks", "check"],
      correct: 1,
      explain: "Маяк «every morning» (каждое утро) → регулярно → БЕЗ -ing! Для «he» добавляем -s → checks."
    },
    {
      id: "d04",
      tag: "Обычно vs Сейчас",
      ru: "Прямо сейчас он проверяет журнал ошибок.",
      sentence: "Right now he ___ the error log.",
      options: ["checks", "is checking", "checked"],
      correct: 1,
      explain: "Маяк «Right now» (прямо сейчас) → is + checking."
    },
    {
      id: "d05",
      tag: "Обычно vs Сейчас",
      ru: "Двигатель обычно работает плавно.",
      sentence: "The engine usually ___ smoothly.",
      options: ["is running", "run", "runs"],
      correct: 2,
      explain: "Маяк «usually» + the engine (= it) → добавляем -s → runs."
    },
    {
      id: "d06",
      tag: "Обычно vs Сейчас",
      ru: "Мы ждём запчасть (прямо сейчас).",
      sentence: "We ___ for a spare part right now.",
      options: ["wait", "are waiting", "waiting"],
      correct: 1,
      explain: "Прямо сейчас → are + waiting."
    },
    {
      id: "d07",
      tag: "Обычно vs Сейчас",
      ru: "Двигатель сейчас работает?",
      sentence: "___ the engine running now?",
      options: ["Does", "Is", "Did"],
      correct: 1,
      explain: "Видишь «running» (-ing) и «now» → помощник только Is!"
    },
    {
      id: "d08",
      tag: "Прошлое (did vs was)",
      ru: "Датчик не работал вчера.",
      sentence: "The sensor ___ work yesterday.",
      options: ["wasn't", "didn't", "don't"],
      correct: 1,
      explain: "«work» — это ДЕЙСТВИЕ в прошлом → отрицание через didn't + 1-я форма."
    },
    {
      id: "d09",
      tag: "Прошлое (did vs was)",
      ru: "Давление масла было низким.",
      sentence: "The oil pressure ___ low.",
      options: ["was", "did", "were"],
      correct: 0,
      explain: "«низким» — это СОСТОЯНИЕ (нет действия), давление (ед. ч.) → was."
    },
    {
      id: "d10",
      tag: "Прошлое (did vs was)",
      ru: "Вчера я не пошёл на работу.",
      sentence: "Yesterday I didn't ___ to work.",
      options: ["went", "gone", "go"],
      correct: 2,
      explain: "После didn't глагол ВСЕГДА возвращается в 1-ю форму → go!"
    },
    {
      id: "d11",
      tag: "Прошлое (did vs was)",
      ru: "Я не устал вчера (не был уставшим).",
      sentence: "I ___ tired yesterday.",
      options: ["didn't", "wasn't", "am not"],
      correct: 1,
      explain: "«tired» (уставший) — состояние в прошлом → wasn't."
    },
    {
      id: "d12",
      tag: "Прошлое (did vs was)",
      ru: "Свечи зажигания были старыми.",
      sentence: "The spark plugs ___ old.",
      options: ["was", "were", "did"],
      correct: 1,
      explain: "«spark plugs» — множественное число → were."
    },
    {
      id: "d13",
      tag: "Будущее и Если (If)",
      ru: "Если завтра будет дождь, я останусь дома.",
      sentence: "If it ___ tomorrow, I will stay at home.",
      options: ["will rain", "rains", "was rain"],
      correct: 1,
      explain: "ЗОЛОТОЕ ПРАВИЛО: после «If» НЕ ставим will! Только настоящее время → it rains."
    },
    {
      id: "d14",
      tag: "Будущее и Если (If)",
      ru: "Если давление масла упадёт, двигатель остановится.",
      sentence: "If the oil pressure ___, the engine will stop.",
      options: ["drops", "will drop", "dropped"],
      correct: 0,
      explain: "После «If» — настоящее время (pressure = it → drops), а «will» — во второй части."
    },
    {
      id: "d15",
      tag: "Будущее и Если (If)",
      ru: "Я отправлю отчёт завтра.",
      sentence: "I ___ send the report tomorrow.",
      options: ["am", "will", "did"],
      correct: 1,
      explain: "Маяк «tomorrow» (завтра) + действие send → will send."
    },
    {
      id: "d16",
      tag: "Будущее и Если (If)",
      ru: "Мы собираемся заменить датчик на следующей неделе.",
      sentence: "We ___ replace the sensor next week.",
      options: ["going to", "are going to", "will going to"],
      correct: 1,
      explain: "План на будущее: am / is / are + going to → We are going to replace."
    },
    {
      id: "d17",
      tag: "Предлоги и правописание",
      ru: "Я обычно пью кофе утром.",
      sentence: "I usually drink coffee ___.",
      options: ["to morning", "in the morning", "at morning"],
      correct: 1,
      explain: "Устойчивая связка: «утром» = in the morning, «вечером» = in the evening."
    },
    {
      id: "d18",
      tag: "Предлоги и правописание",
      ru: "Обычно я не работаю дома.",
      sentence: "Usually I don't work ___.",
      options: ["in home", "at home", "to home"],
      correct: 1,
      explain: "Устойчивая связка: «дома» = at home, «на работе» = at work, «на объекте» = at the site."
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
      desc: "Бесплатный вход через Safari на iPhone (приложение AnkiMobile платное — его покупать не обязательно)."
    },
    {
      name: "asbplayer (YouTube с субтитрами)",
      url: "https://github.com/asbplayer/asbplayer",
      desc: "Open-source плеер и расширение Chrome для изучения английского по видео и фильмам."
    }
  ]
};
