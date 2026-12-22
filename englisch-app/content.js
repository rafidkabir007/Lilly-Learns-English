/*
  INHALTE DER APP
  ----------------
  Aufbau: Situation -> Einheiten (lessons) -> Sätze (items) + ein kleiner Dialog.

  Neue Sätze ergänzen:
    - In "items" eine Zeile anhängen: { en: "Englisch", de: "Deutsch", pic: "Emoji" }
    - key: true  -> der Satz steht zusätzlich im Spickzettel.
    - Neue Sätze immer ANS ENDE einer Einheit setzen, sonst verrutscht der Lernfortschritt.
  Dialog:
    - { them: "...", de: "..." }  sagt die andere Person.
    - { you: "...", wrong: ["..."] }  ist ihre Antwort. "you" und "wrong" müssen
      Sätze sein, die irgendwo in "items" stehen.
  Danach im Terminal im Ordner der App:   node tools/build-audio.mjs
  (erzeugt den Ton für alles Neue). Ohne diesen Schritt spricht ersatzweise
  die Stimme des Handys.
*/
window.CONTENT = [
  {
    id: "s01", title: "Erste Worte", pic: "👋",
    lessons: [
      {
        id: "s01a", title: "Höflich antworten", scene: "Jemand bietet dir einen Tee an.",
        items: [
          { en: "Yes, please.", de: "Ja, bitte.", pic: "👍", key: true },
          { en: "No, thank you.", de: "Nein, danke.", pic: "✋", key: true },
          { en: "Thank you.", de: "Danke.", pic: "🙏", key: true },
          { en: "Could I have a tea, please?", de: "Könnte ich bitte einen Tee haben?", pic: "🍵", key: true },
          { en: "That would be great.", de: "Das wäre super.", pic: "🤩" }
        ],
        dialog: [
          { them: "Hello! Would you like some tea?", de: "Hallo! Möchtest du einen Tee?" },
          { you: "Yes, please.", wrong: ["Good morning!"] },
          { them: "Here you are.", de: "Bitte schön." },
          { you: "Thank you.", wrong: ["Excuse me."] }
        ]
      },
      {
        id: "s01b", title: "Entschuldigung", scene: "Du begegnest morgens jemandem im Hotel.",
        items: [
          { en: "Excuse me.", de: "Entschuldigung. (wenn du jemanden ansprichst)", pic: "🙋", key: true },
          { en: "Sorry!", de: "Tut mir leid!", pic: "😔" },
          { en: "No problem.", de: "Kein Problem.", pic: "😊" },
          { en: "You're welcome.", de: "Gern geschehen.", pic: "🤗" },
          { en: "Good morning!", de: "Guten Morgen!", pic: "🌅" }
        ],
        dialog: [
          { them: "Good morning!", de: "Guten Morgen!" },
          { you: "Good morning!", wrong: ["Sorry!"] },
          { them: "Thank you for your help yesterday.", de: "Danke für deine Hilfe gestern." },
          { you: "You're welcome.", wrong: ["Excuse me."] }
        ]
      },
      {
        id: "s01c", title: "Ich verstehe nicht", scene: "Jemand spricht sehr schnell mit dir.",
        items: [
          { en: "I don't understand.", de: "Ich verstehe nicht.", pic: "🤷", key: true },
          { en: "Can you speak slowly, please?", de: "Können Sie bitte langsam sprechen?", pic: "🐢", key: true },
          { en: "Can you say that again, please?", de: "Können Sie das bitte noch einmal sagen?", pic: "🔁", key: true },
          { en: "I speak a little English.", de: "Ich spreche ein bisschen Englisch.", pic: "🤏", key: true },
          { en: "Do you speak German?", de: "Sprechen Sie Deutsch?", pic: "🇩🇪" }
        ],
        dialog: [
          { them: "Welcome! Your room is on the second floor and breakfast is from seven to ten.", de: "Willkommen! Ihr Zimmer ist im zweiten Stock und Frühstück gibt es von sieben bis zehn." },
          { you: "Can you speak slowly, please?", wrong: ["You're welcome."] },
          { them: "Of course. Your room is on the second floor.", de: "Natürlich. Ihr Zimmer ist im zweiten Stock." },
          { you: "Thank you.", wrong: ["Good morning!"] }
        ]
      }
    ]
  },
  {
    id: "s02", title: "Sich vorstellen", pic: "🤝",
    lessons: [
      {
        id: "s02a", title: "Wer ich bin", scene: "Du lernst jemanden kennen.",
        items: [
          { en: "What's your name?", de: "Wie heißt du?", pic: "🏷️" },
          { en: "My name is Anna.", de: "Ich heiße Anna. (Sag hier deinen Namen.)", pic: "🙋‍♀️", key: true },
          { en: "Nice to meet you.", de: "Schön, dich kennenzulernen.", pic: "🤝", key: true },
          { en: "I'm from Germany.", de: "Ich komme aus Deutschland.", pic: "🇩🇪", key: true },
          { en: "Where are you from?", de: "Woher kommst du?", pic: "🌍" }
        ],
        dialog: [
          { them: "Hello! What's your name?", de: "Hallo! Wie heißt du?" },
          { you: "My name is Anna.", wrong: ["I'm from Germany."] },
          { them: "Nice to meet you, Anna. Where are you from?", de: "Schön, dich kennenzulernen, Anna. Woher kommst du?" },
          { you: "I'm from Germany.", wrong: ["What's your name?"] }
        ]
      },
      {
        id: "s02b", title: "Wie geht's?", scene: "Jemand fragt, wie es dir geht.",
        items: [
          { en: "How are you?", de: "Wie geht es dir?", pic: "🙂" },
          { en: "I'm fine, thank you.", de: "Mir geht es gut, danke.", pic: "😀", key: true },
          { en: "And you?", de: "Und dir?", pic: "👉" },
          { en: "I'm a little tired.", de: "Ich bin ein bisschen müde.", pic: "😴" },
          { en: "This is my first time here.", de: "Ich bin zum ersten Mal hier.", pic: "✨", key: true }
        ],
        dialog: [
          { them: "How are you?", de: "Wie geht es dir?" },
          { you: "I'm fine, thank you.", wrong: ["What's your name?"] },
          { them: "Is this your first time in Bangladesh?", de: "Bist du zum ersten Mal in Bangladesch?" },
          { you: "This is my first time here.", wrong: ["And you?"] }
        ]
      },
      {
        id: "s02c", title: "Bei der Familie", scene: "Du bist bei einer Familie zu Besuch.",
        items: [
          { en: "I'm visiting family.", de: "Ich besuche Familie.", pic: "👨‍👩‍👧", key: true },
          { en: "Thank you for having me.", de: "Danke für die Einladung.", pic: "🏡", key: true },
          { en: "It's beautiful here.", de: "Es ist schön hier.", pic: "🌴" },
          { en: "I like it very much.", de: "Es gefällt mir sehr.", pic: "❤️", key: true },
          { en: "See you tomorrow!", de: "Bis morgen!", pic: "🌙" }
        ],
        dialog: [
          { them: "Welcome to our home!", de: "Willkommen bei uns zu Hause!" },
          { you: "Thank you for having me.", wrong: ["See you tomorrow!"] },
          { them: "How do you like Bangladesh?", de: "Wie gefällt dir Bangladesch?" },
          { you: "I like it very much.", wrong: ["I'm visiting family."] }
        ]
      }
    ]
  },
  {
    id: "s03", title: "Am Flughafen", pic: "🛫",
    lessons: [
      {
        id: "s03a", title: "Check-in", scene: "Du stehst am Check-in-Schalter.",
        items: [
          { en: "Where is the check-in?", de: "Wo ist der Check-in?", pic: "🛫", key: true },
          { en: "Here is my passport.", de: "Hier ist mein Reisepass.", pic: "🛂", key: true },
          { en: "Here is my ticket.", de: "Hier ist mein Ticket.", pic: "🎫" },
          { en: "I have one suitcase.", de: "Ich habe einen Koffer.", pic: "🧳" },
          { en: "A window seat, please.", de: "Einen Fensterplatz, bitte.", pic: "🪟" }
        ],
        dialog: [
          { them: "Good morning. Your passport, please.", de: "Guten Morgen. Ihren Reisepass, bitte." },
          { you: "Here is my passport.", wrong: ["A window seat, please."] },
          { them: "Do you have any bags?", de: "Haben Sie Gepäck?" },
          { you: "I have one suitcase.", wrong: ["Where is the check-in?"] }
        ]
      },
      {
        id: "s03b", title: "Zum Gate", scene: "Du suchst dein Gate.",
        items: [
          { en: "Where is gate twelve?", de: "Wo ist Gate zwölf?", pic: "🚪", key: true },
          { en: "Is the flight on time?", de: "Ist der Flug pünktlich?", pic: "🕐" },
          { en: "Where is the toilet?", de: "Wo ist die Toilette?", pic: "🚻", key: true },
          { en: "Where is my connecting flight?", de: "Wo ist mein Anschlussflug?", pic: "🔀", key: true },
          { en: "I have to hurry.", de: "Ich muss mich beeilen.", pic: "🏃" }
        ],
        dialog: [
          { them: "Hello. Can I help you?", de: "Hallo. Kann ich Ihnen helfen?" },
          { you: "Where is gate twelve?", wrong: ["I have to hurry."] },
          { them: "Gate twelve is on the left.", de: "Gate zwölf ist links." },
          { you: "Thank you.", wrong: ["Sorry!"] }
        ]
      },
      {
        id: "s03c", title: "Gepäck", scene: "Dein Koffer kommt nicht an.",
        items: [
          { en: "Where is the baggage claim?", de: "Wo ist die Gepäckausgabe?", pic: "🛄", key: true },
          { en: "My suitcase is missing.", de: "Mein Koffer fehlt.", pic: "😟", key: true },
          { en: "It is a black suitcase.", de: "Es ist ein schwarzer Koffer.", pic: "⬛" },
          { en: "Here is my phone number.", de: "Hier ist meine Telefonnummer.", pic: "📱" },
          { en: "Where is the exit?", de: "Wo ist der Ausgang?", pic: "🚶‍♀️", key: true }
        ],
        dialog: [
          { them: "Hello. Can I help you?", de: "Hallo. Kann ich Ihnen helfen?" },
          { you: "My suitcase is missing.", wrong: ["Where is the exit?"] },
          { them: "What does it look like?", de: "Wie sieht er aus?" },
          { you: "It is a black suitcase.", wrong: ["Here is my phone number."] }
        ]
      }
    ]
  },
  {
    id: "s04", title: "Im Flugzeug", pic: "✈️",
    lessons: [
      {
        id: "s04a", title: "Mein Platz", scene: "Du steigst ins Flugzeug ein.",
        items: [
          { en: "Where is my seat?", de: "Wo ist mein Platz?", pic: "💺", key: true },
          { en: "I think this is my seat.", de: "Ich glaube, das ist mein Platz.", pic: "👆" },
          { en: "Can I get past, please?", de: "Darf ich bitte vorbei?", pic: "↔️", key: true },
          { en: "Can you help me with my bag?", de: "Können Sie mir mit meiner Tasche helfen?", pic: "🎒" },
          { en: "Can we change seats?", de: "Können wir die Plätze tauschen?", pic: "🔄" }
        ],
        dialog: [
          { them: "Welcome on board. Can I help you?", de: "Willkommen an Bord. Kann ich Ihnen helfen?" },
          { you: "Where is my seat?", wrong: ["Can we change seats?"] },
          { them: "Row twenty, on the right.", de: "Reihe zwanzig, auf der rechten Seite." },
          { you: "Thank you.", wrong: ["Sorry!"] }
        ]
      },
      {
        id: "s04b", title: "Kaffee bestellen", scene: "Der Getränkewagen kommt.",
        items: [
          { en: "A coffee, please.", de: "Einen Kaffee, bitte.", pic: "☕", key: true },
          { en: "Water, please.", de: "Wasser, bitte.", pic: "💧", key: true },
          { en: "With milk, please.", de: "Mit Milch, bitte.", pic: "🥛" },
          { en: "Chicken or vegetarian?", de: "Hähnchen oder vegetarisch? (Das wirst du gefragt.)", pic: "🍗" },
          { en: "The vegetarian meal, please.", de: "Das vegetarische Essen, bitte.", pic: "🥗" }
        ],
        dialog: [
          { them: "Would you like something to drink?", de: "Möchten Sie etwas trinken?" },
          { you: "A coffee, please.", wrong: ["Where is my seat?"] },
          { them: "Milk and sugar?", de: "Milch und Zucker?" },
          { you: "With milk, please.", wrong: ["Can we change seats?"] },
          { them: "Chicken or vegetarian?", de: "Hähnchen oder vegetarisch?" },
          { you: "The vegetarian meal, please.", wrong: ["Water, please."] }
        ]
      },
      {
        id: "s04c", title: "Etwas brauchen", scene: "Dir ist kalt im Flugzeug.",
        items: [
          { en: "Can I have a blanket, please?", de: "Kann ich bitte eine Decke haben?", pic: "🛏️", key: true },
          { en: "I'm cold.", de: "Mir ist kalt.", pic: "🥶" },
          { en: "I don't feel well.", de: "Mir geht es nicht gut.", pic: "🤢", key: true },
          { en: "When do we land?", de: "Wann landen wir?", pic: "🛬" },
          { en: "Can I have some water, please?", de: "Kann ich bitte etwas Wasser haben?", pic: "🚰", key: true }
        ],
        dialog: [
          { them: "Is everything all right?", de: "Ist alles in Ordnung?" },
          { you: "I'm cold.", wrong: ["When do we land?"] },
          { them: "Can I bring you something?", de: "Kann ich Ihnen etwas bringen?" },
          { you: "Can I have a blanket, please?", wrong: ["I think this is my seat."] }
        ]
      }
    ]
  },
  {
    id: "s05", title: "Passkontrolle und Ankunft", pic: "🛂",
    lessons: [
      {
        id: "s05a", title: "Am Schalter", scene: "Du stehst an der Passkontrolle.",
        items: [
          { en: "What is the purpose of your visit?", de: "Was ist der Grund Ihrer Reise? (Das wirst du gefragt.)", pic: "❓" },
          { en: "I'm here on holiday.", de: "Ich mache hier Urlaub.", pic: "🏖️", key: true },
          { en: "How long will you stay?", de: "Wie lange bleiben Sie? (Das wirst du gefragt.)", pic: "📅" },
          { en: "Two weeks.", de: "Zwei Wochen.", pic: "✌️", key: true },
          { en: "Where will you stay?", de: "Wo werden Sie wohnen? (Das wirst du gefragt.)", pic: "🏠" }
        ],
        dialog: [
          { them: "What is the purpose of your visit?", de: "Was ist der Grund Ihrer Reise?" },
          { you: "I'm here on holiday.", wrong: ["Two weeks."] },
          { them: "How long will you stay?", de: "Wie lange bleiben Sie?" },
          { you: "Two weeks.", wrong: ["I'm here on holiday."] }
        ]
      },
      {
        id: "s05b", title: "Papiere", scene: "Der Beamte fragt nach deiner Unterkunft.",
        items: [
          { en: "I need a visa.", de: "Ich brauche ein Visum.", pic: "📄", key: true },
          { en: "Here is my return ticket.", de: "Hier ist mein Rückflugticket.", pic: "🎟️" },
          { en: "I'm staying with family.", de: "Ich wohne bei Familie.", pic: "👨‍👩‍👧", key: true },
          { en: "Here is the address.", de: "Hier ist die Adresse.", pic: "📍", key: true },
          { en: "Where do I pay?", de: "Wo bezahle ich?", pic: "💳" }
        ],
        dialog: [
          { them: "Where will you stay?", de: "Wo werden Sie wohnen?" },
          { you: "I'm staying with family.", wrong: ["Where do I pay?"] },
          { them: "Do you have the address?", de: "Haben Sie die Adresse?" },
          { you: "Here is the address.", wrong: ["I need a visa."] }
        ]
      },
      {
        id: "s05c", title: "Geld und Handy", scene: "Du bist gerade angekommen.",
        items: [
          { en: "Where can I change money?", de: "Wo kann ich Geld wechseln?", pic: "💱", key: true },
          { en: "Is there an ATM?", de: "Gibt es einen Geldautomaten?", pic: "🏧" },
          { en: "I need a SIM card.", de: "Ich brauche eine SIM-Karte.", pic: "📶" },
          { en: "Is there Wi-Fi here?", de: "Gibt es hier WLAN?", pic: "📡" },
          { en: "Someone is picking me up.", de: "Jemand holt mich ab.", pic: "🚗", key: true }
        ],
        dialog: [
          { them: "Hello. Can I help you?", de: "Hallo. Kann ich Ihnen helfen?" },
          { you: "Where can I change money?", wrong: ["Someone is picking me up."] },
          { them: "Right over there. Do you need a taxi?", de: "Gleich da drüben. Brauchen Sie ein Taxi?" },
          { you: "Someone is picking me up.", wrong: ["Is there Wi-Fi here?"] }
        ]
      }
    ]
  },
  {
    id: "s06", title: "Unterwegs", pic: "🧭",
    lessons: [
      {
        id: "s06a", title: "Nach dem Weg fragen", scene: "Du suchst den Markt.",
        items: [
          { en: "How do I get to the market?", de: "Wie komme ich zum Markt?", pic: "🧭", key: true },
          { en: "Is it far?", de: "Ist es weit?", pic: "📏", key: true },
          { en: "Turn left.", de: "Links abbiegen.", pic: "⬅️" },
          { en: "Turn right.", de: "Rechts abbiegen.", pic: "➡️" },
          { en: "Go straight ahead.", de: "Geradeaus gehen.", pic: "⬆️" }
        ],
        dialog: [
          { them: "Hello. Can I help you?", de: "Hallo. Kann ich Ihnen helfen?" },
          { you: "How do I get to the market?", wrong: ["Turn right."] },
          { them: "Go straight ahead and then turn left.", de: "Gehen Sie geradeaus und dann links." },
          { you: "Is it far?", wrong: ["Go straight ahead."] },
          { them: "No, only five minutes.", de: "Nein, nur fünf Minuten." },
          { you: "Thank you.", wrong: ["Sorry!"] }
        ]
      },
      {
        id: "s06b", title: "Taxi und Rikscha", scene: "Du steigst in ein Taxi.",
        items: [
          { en: "To this address, please.", de: "Zu dieser Adresse, bitte.", pic: "📍", key: true },
          { en: "How much is it to the airport?", de: "Wie viel kostet es zum Flughafen?", pic: "💰", key: true },
          { en: "That is too much.", de: "Das ist zu viel.", pic: "🙅", key: true },
          { en: "Please stop here.", de: "Bitte halten Sie hier.", pic: "🛑", key: true },
          { en: "Please use the meter.", de: "Bitte mit Taxameter.", pic: "🚕" }
        ],
        dialog: [
          { them: "Hello! Where do you want to go?", de: "Hallo! Wohin möchten Sie?" },
          { you: "To this address, please.", wrong: ["Please stop here."] },
          { them: "We are here. This is the address.", de: "Wir sind da. Das ist die Adresse." },
          { you: "Please stop here.", wrong: ["How much is it to the airport?"] }
        ]
      },
      {
        id: "s06c", title: "Bus und Zug", scene: "Du willst mit dem Bus in die Stadt.",
        items: [
          { en: "One ticket, please.", de: "Ein Ticket, bitte.", pic: "🎫", key: true },
          { en: "Does this bus go to the city centre?", de: "Fährt dieser Bus ins Stadtzentrum?", pic: "🚌" },
          { en: "When does the train leave?", de: "Wann fährt der Zug ab?", pic: "🚆" },
          { en: "Where do I get off?", de: "Wo muss ich aussteigen?", pic: "🚏" },
          { en: "I'm lost.", de: "Ich habe mich verlaufen.", pic: "🗺️", key: true }
        ],
        dialog: [
          { them: "Good morning. Can I help you?", de: "Guten Morgen. Kann ich Ihnen helfen?" },
          { you: "Does this bus go to the city centre?", wrong: ["When does the train leave?"] },
          { them: "Yes, it does.", de: "Ja, das tut er." },
          { you: "One ticket, please.", wrong: ["I'm lost."] }
        ]
      }
    ]
  },
  {
    id: "s07", title: "Im Hotel", pic: "🏨",
    lessons: [
      {
        id: "s07a", title: "Ankommen", scene: "Du kommst abends im Hotel an.",
        items: [
          { en: "I have a reservation.", de: "Ich habe eine Reservierung.", pic: "📋", key: true },
          { en: "A room for two nights, please.", de: "Ein Zimmer für zwei Nächte, bitte.", pic: "🛏️" },
          { en: "Can I have the key, please?", de: "Kann ich bitte den Schlüssel haben?", pic: "🔑" },
          { en: "What time is breakfast?", de: "Wann gibt es Frühstück?", pic: "🍳", key: true },
          { en: "What is the Wi-Fi password?", de: "Wie ist das WLAN-Passwort?", pic: "📶", key: true }
        ],
        dialog: [
          { them: "Good evening. Welcome!", de: "Guten Abend. Willkommen!" },
          { you: "I have a reservation.", wrong: ["What time is breakfast?"] },
          { them: "Here is your key. You have room two hundred and four.", de: "Hier ist Ihr Schlüssel. Sie haben Zimmer 204." },
          { you: "What time is breakfast?", wrong: ["I have a reservation."] }
        ]
      },
      {
        id: "s07b", title: "Im Zimmer", scene: "In deinem Zimmer ist es zu warm.",
        items: [
          { en: "The air conditioning doesn't work.", de: "Die Klimaanlage funktioniert nicht.", pic: "❄️", key: true },
          { en: "There is no hot water.", de: "Es gibt kein warmes Wasser.", pic: "🚿" },
          { en: "Can I have a towel, please?", de: "Kann ich bitte ein Handtuch haben?", pic: "🧖" },
          { en: "The room is too loud.", de: "Das Zimmer ist zu laut.", pic: "🔊" },
          { en: "Can I have another room?", de: "Kann ich ein anderes Zimmer haben?", pic: "🚪" }
        ],
        dialog: [
          { them: "Reception. How can I help you?", de: "Rezeption. Wie kann ich Ihnen helfen?" },
          { you: "The air conditioning doesn't work.", wrong: ["Can I have a towel, please?"] },
          { them: "I'm sorry. I will send someone.", de: "Das tut mir leid. Ich schicke jemanden." },
          { you: "Thank you.", wrong: ["Good morning!"] }
        ]
      },
      {
        id: "s07c", title: "Abreisen", scene: "Du reist aus dem Hotel ab.",
        items: [
          { en: "I'd like to check out.", de: "Ich möchte auschecken.", pic: "🧾", key: true },
          { en: "Can I pay by card?", de: "Kann ich mit Karte bezahlen?", pic: "💳", key: true },
          { en: "Can I leave my bags here?", de: "Kann ich mein Gepäck hier lassen?", pic: "🧳" },
          { en: "Can you call a taxi, please?", de: "Können Sie bitte ein Taxi rufen?", pic: "🚕", key: true },
          { en: "Everything was great.", de: "Alles war super.", pic: "🌟" }
        ],
        dialog: [
          { them: "Good morning. How can I help you?", de: "Guten Morgen. Wie kann ich Ihnen helfen?" },
          { you: "I'd like to check out.", wrong: ["Everything was great."] },
          { them: "Of course. How would you like to pay?", de: "Natürlich. Wie möchten Sie bezahlen?" },
          { you: "Can I pay by card?", wrong: ["Can I leave my bags here?"] },
          { them: "Yes, of course. How was your stay?", de: "Ja, natürlich. Wie war Ihr Aufenthalt?" },
          { you: "Everything was great.", wrong: ["Can you call a taxi, please?"] }
        ]
      }
    ]
  },
  {
    id: "s08", title: "Essen und Trinken", pic: "🍛",
    lessons: [
      {
        id: "s08a", title: "Bestellen", scene: "Du gehst abends ins Restaurant.",
        items: [
          { en: "A table for two, please.", de: "Einen Tisch für zwei, bitte.", pic: "🍽️", key: true },
          { en: "The menu, please.", de: "Die Speisekarte, bitte.", pic: "📖" },
          { en: "I'd like the chicken curry.", de: "Ich hätte gern das Hähnchen-Curry.", pic: "🍛", key: true },
          { en: "A cup of tea, please.", de: "Eine Tasse Tee, bitte.", pic: "🍵", key: true },
          { en: "What do you recommend?", de: "Was empfehlen Sie?", pic: "💡" }
        ],
        dialog: [
          { them: "Good evening. How many people?", de: "Guten Abend. Wie viele Personen?" },
          { you: "A table for two, please.", wrong: ["A cup of tea, please."] },
          { them: "What would you like to eat?", de: "Was möchten Sie essen?" },
          { you: "I'd like the chicken curry.", wrong: ["A table for two, please."] }
        ]
      },
      {
        id: "s08b", title: "Nicht zu scharf", scene: "Du bestellst und das Essen ist oft scharf.",
        items: [
          { en: "Not too spicy, please.", de: "Nicht zu scharf, bitte.", pic: "🌶️", key: true },
          { en: "I'm vegetarian.", de: "Ich bin Vegetarierin.", pic: "🥦" },
          { en: "I'm allergic to nuts.", de: "Ich bin allergisch gegen Nüsse.", pic: "🥜" },
          { en: "Without ice, please.", de: "Ohne Eis, bitte.", pic: "🧊", key: true },
          { en: "A bottle of water, please.", de: "Eine Flasche Wasser, bitte.", pic: "💧", key: true }
        ],
        dialog: [
          { them: "Would you like it spicy?", de: "Möchten Sie es scharf?" },
          { you: "Not too spicy, please.", wrong: ["I'm allergic to nuts."] },
          { them: "And what would you like to drink?", de: "Und was möchten Sie trinken?" },
          { you: "A bottle of water, please.", wrong: ["I'm vegetarian."] }
        ]
      },
      {
        id: "s08c", title: "Loben und zahlen", scene: "Du isst bei einer Familie. Es gibt immer Nachschlag.",
        items: [
          { en: "It's delicious!", de: "Es ist köstlich!", pic: "😋", key: true },
          { en: "I'm full, thank you.", de: "Ich bin satt, danke.", pic: "🙌", key: true },
          { en: "A little more, please.", de: "Noch ein bisschen, bitte.", pic: "🍚" },
          { en: "The bill, please.", de: "Die Rechnung, bitte.", pic: "🧾", key: true },
          { en: "Keep the change.", de: "Stimmt so.", pic: "🪙" }
        ],
        dialog: [
          { them: "Do you like the food?", de: "Schmeckt dir das Essen?" },
          { you: "It's delicious!", wrong: ["The bill, please."] },
          { them: "Would you like some more rice?", de: "Möchtest du noch etwas Reis?" },
          { you: "I'm full, thank you.", wrong: ["Keep the change."] }
        ]
      }
    ]
  },
  {
    id: "s09", title: "Einkaufen, Zahlen, Uhrzeit", pic: "🛍️",
    lessons: [
      {
        id: "s09a", title: "Zahlen und Preise", scene: "Du kaufst Mangos auf dem Markt.",
        items: [
          { en: "Two, please.", de: "Zwei, bitte.", pic: "🥭" },
          { en: "Half a kilo, please.", de: "Ein halbes Kilo, bitte.", pic: "⚖️" },
          { en: "Fifteen or fifty?", de: "Fünfzehn oder fünfzig? (klingt fast gleich, ruhig nachfragen)", pic: "🔢", key: true },
          { en: "Two hundred and fifty taka.", de: "Zweihundertfünfzig Taka.", pic: "💵" },
          { en: "One thousand five hundred.", de: "Tausendfünfhundert.", pic: "💰" }
        ],
        dialog: [
          { them: "Fresh mangoes! How many would you like?", de: "Frische Mangos! Wie viele möchten Sie?" },
          { you: "Two, please.", wrong: ["One thousand five hundred."] },
          { them: "That is fifty taka.", de: "Das macht fünfzig Taka." },
          { you: "Fifteen or fifty?", wrong: ["Half a kilo, please."] },
          { them: "Fifty. Five, zero.", de: "Fünfzig. Fünf, null." },
          { you: "Thank you.", wrong: ["Sorry!"] }
        ]
      },
      {
        id: "s09b", title: "Was kostet das?", scene: "Du siehst ein schönes Tuch auf dem Markt.",
        items: [
          { en: "How much is this?", de: "Wie viel kostet das?", pic: "🏷️", key: true },
          { en: "That's too expensive.", de: "Das ist zu teuer.", pic: "💸", key: true },
          { en: "Can you make it cheaper?", de: "Geht es etwas günstiger?", pic: "📉", key: true },
          { en: "I'll take it.", de: "Ich nehme es.", pic: "🛍️", key: true },
          { en: "I'm just looking, thank you.", de: "Ich schaue nur, danke.", pic: "👀", key: true }
        ],
        dialog: [
          { them: "Hello! Can I help you?", de: "Hallo! Kann ich Ihnen helfen?" },
          { you: "How much is this?", wrong: ["Good morning!"] },
          { them: "Two thousand taka.", de: "Zweitausend Taka." },
          { you: "Can you make it cheaper?", wrong: ["How much is this?"] },
          { them: "Okay. One thousand five hundred, for you.", de: "Okay. Tausendfünfhundert, für Sie." },
          { you: "I'll take it.", wrong: ["How much is this?"] }
        ]
      },
      {
        id: "s09c", title: "Uhrzeit", scene: "Ihr verabredet euch zum Abendessen.",
        items: [
          { en: "What time is it?", de: "Wie spät ist es?", pic: "⌚", key: true },
          { en: "It's three o'clock.", de: "Es ist drei Uhr.", pic: "🕒" },
          { en: "At half past seven.", de: "Um halb acht.", pic: "🕢" },
          { en: "Today or tomorrow?", de: "Heute oder morgen?", pic: "📆" },
          { en: "What time does it open?", de: "Wann öffnet es?", pic: "🏪" }
        ],
        dialog: [
          { them: "Excuse me, what time is it?", de: "Entschuldigung, wie spät ist es?" },
          { you: "It's three o'clock.", wrong: ["Today or tomorrow?"] },
          { them: "We have dinner tomorrow. What time?", de: "Wir essen morgen zu Abend. Um wie viel Uhr?" },
          { you: "At half past seven.", wrong: ["What time does it open?"] }
        ]
      }
    ]
  },
  {
    id: "s10", title: "Hilfe holen", pic: "🆘",
    lessons: [
      {
        id: "s10a", title: "Hilfe!", scene: "Dir geht es unterwegs nicht gut.",
        items: [
          { en: "Can you help me, please?", de: "Können Sie mir bitte helfen?", pic: "🆘", key: true },
          { en: "I need a doctor.", de: "Ich brauche einen Arzt.", pic: "👩‍⚕️", key: true },
          { en: "Where is the pharmacy?", de: "Wo ist die Apotheke?", pic: "💊", key: true },
          { en: "Please call the police.", de: "Bitte rufen Sie die Polizei.", pic: "🚓", key: true },
          { en: "It's an emergency.", de: "Es ist ein Notfall.", pic: "🚨", key: true }
        ],
        dialog: [
          { them: "Are you okay?", de: "Geht es Ihnen gut?" },
          { you: "Can you help me, please?", wrong: ["No problem."] },
          { them: "Of course. What do you need?", de: "Natürlich. Was brauchen Sie?" },
          { you: "I need a doctor.", wrong: ["Please call the police."] }
        ]
      },
      {
        id: "s10b", title: "In der Apotheke", scene: "Du hast Bauchschmerzen und gehst in die Apotheke.",
        items: [
          { en: "I have a headache.", de: "Ich habe Kopfschmerzen.", pic: "🤕", key: true },
          { en: "I have a stomach ache.", de: "Ich habe Bauchschmerzen.", pic: "😣", key: true },
          { en: "I have a fever.", de: "Ich habe Fieber.", pic: "🤒", key: true },
          { en: "I need medicine.", de: "Ich brauche ein Medikament.", pic: "💊" },
          { en: "It hurts here.", de: "Es tut hier weh.", pic: "👇", key: true }
        ],
        dialog: [
          { them: "Hello. How can I help you?", de: "Hallo. Wie kann ich Ihnen helfen?" },
          { you: "I have a stomach ache.", wrong: ["I have a headache."] },
          { them: "Where does it hurt?", de: "Wo tut es weh?" },
          { you: "It hurts here.", wrong: ["I have a fever."] }
        ]
      },
      {
        id: "s10c", title: "Etwas verloren", scene: "Deine Tasche ist weg.",
        items: [
          { en: "I lost my phone.", de: "Ich habe mein Handy verloren.", pic: "📱", key: true },
          { en: "I lost my passport.", de: "Ich habe meinen Reisepass verloren.", pic: "🛂", key: true },
          { en: "My bag was stolen.", de: "Meine Tasche wurde gestohlen.", pic: "👜", key: true },
          { en: "I need to call the German embassy.", de: "Ich muss die deutsche Botschaft anrufen.", pic: "🏛️", key: true },
          { en: "Can I use your phone?", de: "Kann ich Ihr Telefon benutzen?", pic: "📞", key: true }
        ],
        dialog: [
          { them: "What happened?", de: "Was ist passiert?" },
          { you: "My bag was stolen.", wrong: ["Everything was great."] },
          { them: "Oh no, I'm sorry. How can I help?", de: "Oh nein, das tut mir leid. Wie kann ich helfen?" },
          { you: "Can I use your phone?", wrong: ["I lost my phone."] }
        ]
      }
    ]
  }
];
