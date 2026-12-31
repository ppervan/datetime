import type { IdeaText } from './types'

/**
 * English versions of the ideas in ideas.hr.ts, matched by id. Only the texts are here: lengths,
 * place, season and the rest are shared. Steps, questions and `needs` must match one for one.
 */
export const IDEAS_EN: Record<string, IdeaText> = {
  // ── Igre ──────────────────────────────────────────────
  'dvije-istine-i-laz': {
    title: 'Two truths and a lie',
    summary: 'Think you know each other well? Each of you makes three claims about yourself, and one of them is made up.',
    needs: [],
    steps: [
      { text: 'Each of you thinks up three claims: two true and one false. Choose things you haven’t talked about yet.' },
      { text: 'Take turns saying your claims and guessing which one is the lie. Every truth comes with the full story.' },
      { text: 'Final round: the claims are no longer about you, but about your relationship.' },
    ],
  },
  'karte-s-ulogom': {
    title: 'Cards with stakes',
    summary: 'Briscola, rummy or whatever you already know. Win a round and you win something real too.',
    needs: ['a deck of cards', 'slips of paper and a pen'],
    steps: [
      { text: 'Agree on a game and write six small prizes on slips of paper: coffee in bed, a shoulder massage, choosing the film.' },
      { text: 'Play. Whoever wins a round draws a slip.' },
      { text: 'Count your winnings and agree when each one will be cashed in.' },
    ],
  },
  'lov-na-blago': {
    title: 'Treasure hunt at home',
    summary: 'You each hide five clues for the other. Something small and personal waits at the end.',
    needs: ['paper and a pen', 'a little something to hide'],
    steps: [
      { text: 'Go to separate rooms. Write five clues that only the other person could understand.' },
      { text: 'Hide the clues so that each one leads to the next. Put a small gift or a message at the end.' },
      { text: 'First hunt. Whoever hid the clues may only help with “warm” and “cold”.' },
      { text: 'Swap roles.' },
    ],
  },
  'kucne-olimpijske-igre': {
    title: 'Home Olympics',
    summary: 'Five silly events and one title of household champion.',
    needs: ['socks', 'paper', 'cards or dice'],
    steps: [
      { text: 'Agree on five events: sock basketball, paper plane flying, building a card tower, drawing with your eyes closed, standing on one leg.' },
      { text: 'The first three events. Keep the score somewhere you can both see it.' },
      { text: 'Half-time: a drink, some snacks and a discussion of the questionable refereeing.' },
      { text: 'The last two events are worth double points.' },
      { text: 'Medal ceremony. The winning side chooses the anthem.' },
    ],
  },
  'bingo-u-setnji': {
    title: 'Walking bingo',
    summary: 'Walk down a familiar street as if for the first time. The first to get three in a row chooses where you stop.',
    needs: ['two sheets of paper and pens'],
    steps: [
      { text: 'Each of you draws a three-by-three grid and fills in nine things you might see: a dog in a coat, someone singing, a red bicycle.' },
      { text: 'Swap sheets and set off. Only things you both see count.' },
      { text: 'Three in a row? The winning side chooses where you stop for a drink or a slice of cake.' },
    ],
  },
  'tko-se-prvi-nasmije': {
    title: 'First to laugh loses',
    summary: 'Look each other in the eye and stay serious. It sounds easy until someone raises an eyebrow.',
    needs: [],
    steps: [
      { text: 'Sit face to face and agree on a prize for the winner.' },
      { text: 'First rounds: just eye contact, no words and no touching.' },
      { text: 'Next rounds: funny faces, whispering and bad jokes are allowed.' },
      { text: 'The deciding round, and then the prize is claimed.' },
    ],
  },
  'pantomima-za-dvoje': {
    title: 'Charades for two',
    summary: 'Films, people you know and moments you’ve shared, all without a single word.',
    needs: ['slips of paper and a pen', 'a bowl'],
    steps: [
      { text: 'Each of you writes down ten things: films, people you both know and moments you’ve lived through together. Everything goes into the bowl.' },
      { text: 'One acts, the other guesses. You have one minute for each.' },
      { text: 'Final round: act out each other in a typical situation.' },
    ],
  },
  'kviz-o-nama': {
    title: 'The quiz about us',
    summary: 'You are both the hosts and the contestants, and every question comes from your own life.',
    needs: ['paper and pens', 'snacks'],
    steps: [
      { text: 'Each of you prepares ten questions: dates, favourite things, lines somebody once said.' },
      { text: 'First half of the quiz. A point for a correct answer, and another for a good story to go with it.' },
      { text: 'Swap roles.' },
      { text: 'The final: you both write down an answer to the same question at the same time. You only score if the answers match.' },
    ],
  },
  'slagalica-bez-slike': {
    title: 'Jigsaw without the picture',
    summary: 'Hide the box and work blind. The first correct guess at the picture wins.',
    needs: ['a jigsaw of 300 to 500 pieces', 'music or a podcast'],
    steps: [
      { text: 'Tip out the pieces, hide the box and write down your first guesses about the picture.' },
      { text: 'Put the edge together as a team.' },
      { text: 'Split up the colours and each work on your own part. You may change your guess once.' },
      { text: 'Join the parts and look at the box. If you haven’t finished, leave it on the table for tomorrow.' },
    ],
  },
  'potraga-po-gradu': {
    title: 'City quest',
    summary: 'Riddles lead to places that mean something only to the two of you.',
    needs: ['paper and pens', 'comfortable shoes'],
    steps: [
      { text: 'Each of you chooses three places nearby and writes a riddle for each.' },
      { text: 'Swap your first riddles and set off. At every place, tell the story of why you chose it.' },
      { text: 'Carry on taking turns until you’ve solved every riddle or got hungry.' },
      { text: 'The last stop is a drink or something sweet. The side that needed more help pays.' },
    ],
  },
  'dvoboj-na-neutralnom-terenu': {
    title: 'Duel on neutral ground',
    summary: 'Bowling, pool, darts or mini golf. The worse you are, the more fun it is.',
    needs: ['a booking, if you need one'],
    steps: [
      { text: 'Choose a game that neither of you is better at. Agree on the stakes on the way.' },
      { text: 'A warm-up round that doesn’t count.' },
      { text: 'The main event. Before each important shot, the other side may try to distract you once.' },
      { text: 'Settle the bet and agree on a rematch.' },
    ],
  },
  'kucna-tombola': {
    title: 'Tombola with homemade prizes',
    summary: 'You draw the cards yourselves, and the top prize could be breakfast in bed.',
    needs: ['paper and pens', 'a bowl', 'beans or buttons for markers'],
    steps: [
      { text: 'Each of you draws three cards with fifteen numbers from 1 to 50. Write the numbers on slips of paper too, and put them in the bowl.' },
      { text: 'Agree on prizes for a line and for a full card: a massage, choosing the film, a day off from washing up.' },
      { text: 'Take turns drawing. For each number, make up a rhyme or name a year that means something to you.' },
      { text: 'Hand out the prizes and use at least one of them straight away.' },
    ],
  },

  // ── Razgovor ──────────────────────────────────────────
  'pitanja-koja-preskacemo': {
    title: 'The questions we skip',
    summary: 'Not “how was work”, but the things we rarely ask. Phones in the other room, except this one.',
    needs: [],
    steps: [
      { text: 'Sit so that you can see each other. Agree that any question can be skipped without explaining why.' },
      {
        text: 'Take turns reading the questions. You both answer.',
        prompts: [
          'What made you laugh today?',
          'When do you feel most at ease with me?',
          'Which of my qualities do other people rarely notice?',
          'What have you been missing lately?',
          'Which of our habits is your favourite?',
          'What do you wish I’d ask you about more often?',
          'What are you afraid of right now, but rarely mention?',
          'Which perfectly ordinary day of ours do you remember most fondly?',
          'What should we stop putting off?',
          'How can you tell most easily that I love you?',
        ],
      },
      { text: 'Say which answer surprised you.' },
    ],
    tip: 'If a question opens up a big subject, stay with it. The list can wait.',
  },
  'jedno-prica-drugo-slusa': {
    title: 'One talks, the other listens',
    summary: 'A simple exercise in which nobody interrupts, gives advice or fixes anything.',
    needs: [],
    steps: [
      { text: 'One of you talks about whatever is on their mind right now. The other just listens.' },
      { text: 'The listener repeats what they heard in their own words. No advice.' },
      { text: 'Swap roles.' },
      { text: 'Another summary, and then the question: “Do you need anything from me?”' },
    ],
  },
  'sto-bi-bilo-kad-bi': {
    title: 'What if',
    summary: 'Light questions with no right answers, for evenings when you’re not in the mood for serious topics.',
    needs: [],
    steps: [
      {
        text: 'Take turns reading the questions. First guess what the other person will say, then hear the real answer.',
        prompts: [
          'You can live in any city in the world for a year. Which one do you choose?',
          'You’re opening a little place of your own. What do you serve, and who’s in the kitchen?',
          'They’re making a film about you two. Who plays you, and what genre is it?',
          'One day a week, nobody works any more. What do the two of you do with it?',
          'You can learn one skill overnight. Which one?',
          'You’re given a house on an island, but with no internet. How long do you last?',
          'Dinner with anyone from history. Who’s coming, and what do you cook?',
          'You swap jobs for a week. Who copes better?',
          'You’re writing a book together. What’s the first sentence?',
        ],
      },
      { text: 'Each of you makes up one more question to finish with.' },
    ],
  },
  'razgovor-u-hodu': {
    title: 'Walk and talk',
    summary: 'Some things are easier to say when you’re both looking straight ahead.',
    needs: ['comfortable shoes'],
    steps: [
      { text: 'No topic for the first part of the walk. Just fall into step with each other.' },
      {
        text: 'Start on the questions. Each one takes as long as it takes, and you don’t have to get through them all.',
        prompts: [
          'What’s going well for us at the moment?',
          'What tires you most, and how can I make it easier?',
          'What are you looking forward to in the next month?',
          'Which decision should we make together?',
          'What would you like our next free weekend to look like?',
          'What do you know about yourself today that wasn’t clear to you five years ago?',
        ],
      },
      { text: 'On the way back, each of you names one thing you’re grateful for.' },
    ],
  },
  'vecera-u-tri-pitanja': {
    title: 'Dinner in three courses of questions',
    summary: 'Something light with the starter, something important with the main course, something sweet with dessert.',
    needs: ['dinner, takeaway is fine', 'a candle'],
    steps: [
      { text: 'Lay the table as if you were expecting guests. The guests are you.' },
      {
        text: 'Starter: light questions about childhood and first impressions.',
        prompts: [
          'Which dish takes you straight back to your childhood?',
          'What caught your eye first when we met?',
          'Who made you laugh the most when you were a child?',
        ],
      },
      {
        text: 'Main course: questions about what matters to you now.',
        prompts: [
          'Which of this year’s achievements is your favourite?',
          'What does a good home mean to you?',
          'What do you hope will be the same five years from now?',
        ],
      },
      {
        text: 'Dessert: each of you names three things you love about the other, and be very specific.',
        prompts: [
          'Which three little things I do are your favourites?',
        ],
      },
    ],
  },
  'deset-malih-hvala': {
    title: 'Ten little thank-yous',
    summary: 'Not for the big things, but for the coffee you made, the bins you took out and the message in the middle of the day.',
    needs: [],
    steps: [
      { text: 'In silence, each of you thinks back over the little things of the past week.' },
      { text: 'Take turns saying “thank you for…”. The other simply accepts it, without playing it down.' },
      { text: 'Say which thank-you surprised you and which one you needed most.' },
    ],
  },
  'kad-smo-bili-mali': {
    title: 'When we were little',
    summary: 'Get to know each other as children. There are bound to be stories you haven’t heard yet.',
    needs: [],
    steps: [
      { text: 'Each of you describes the room or the garden where you spent the most time, down to the smallest detail.' },
      {
        text: 'Read the questions and take turns answering. Follow-up questions are welcome.',
        prompts: [
          'What was your favourite toy, and where did it end up?',
          'Which smell takes you straight back to your childhood?',
          'What did grown-ups most often tell you off for?',
          'What was your best summer like?',
          'What were you afraid of then that makes you laugh now?',
          'Who told the best stories in your family?',
          'Which rule from home do you still follow today?',
          'What would your ten-year-old self say about your life today?',
        ],
      },
      { text: 'Choose one game or custom from your childhood to bring back next week.' },
    ],
  },
  'novac-bez-nervoze': {
    title: 'Money without the nerves',
    summary: 'The subject everyone avoids, with a cup of tea and no calculator for the first half hour.',
    needs: ['tea or coffee', 'paper and a pen'],
    steps: [
      { text: 'Make something warm to drink and agree on a rule: today nobody complains about past spending.' },
      {
        text: 'Answer the questions. You’re interested in what money means to you, not in how much of it there is.',
        prompts: [
          'How did your family talk about money?',
          'What do you never regret spending money on?',
          'Which expense annoys you every single time?',
          'How much in savings makes you feel safe?',
          'How much can something cost before we need to discuss it?',
          'What could we start saving for this month?',
        ],
      },
      { text: 'Write down one shared goal, an amount and a date.' },
      { text: 'To finish, decide how you’ll celebrate when you get there.' },
    ],
  },
  'razgovor-koji-odgadamo': {
    title: 'The talk we keep putting off',
    summary: 'One subject, clear rules and an ending you can count on.',
    needs: ['paper and pens'],
    steps: [
      { text: 'Each of you writes down a subject that’s hard to bring up. Choose one, and only one.' },
      { text: 'One of you says how they feel and what they need. The other listens to the end.' },
      { text: 'Swap roles.' },
      { text: 'Agree on one small step for the coming week, and say what was good about this conversation.' },
    ],
    tip: 'If the conversation heats up, take a break. Some subjects are easier to open with a professional, and that’s fine.',
  },
  'vecer-bez-ekrana': {
    title: 'An evening without screens',
    summary: 'Turn off everything that glows, except the candles. This phone may stay, for the questions.',
    needs: ['candles', 'something to drink', 'a blanket'],
    steps: [
      { text: 'Switch off the TV, the computers and the other phone. Light the candles and get the drinks ready.' },
      { text: 'Settle in without a plan. Talk about your day, but slowly this time.' },
      {
        text: 'Open the questions and stay with the ones that draw you in.',
        prompts: [
          'What does your ideal day without a single obligation look like?',
          'Which decision that we made together turned out best?',
          'What about me still surprises you?',
          'Which of our conversations do you still remember after all this time?',
          'What could we do more often that costs nothing?',
          'Which song, book or film says the most about you?',
          'What would you like to learn from me?',
        ],
      },
      { text: 'Say what you liked about tonight and when you’ll do it again.' },
    ],
    tip: 'Don’t leave candles unattended, and put them out before you go to sleep.',
  },
  'voznja-bez-radija': {
    title: 'A drive without the radio',
    summary: 'Back roads, no satnav and no music. A car is a surprisingly good place to talk.',
    needs: ['a car', 'something to nibble on'],
    steps: [
      { text: 'Choose a direction, not a destination, and set off.' },
      {
        text: 'Whoever is in the passenger seat reads the questions. You both answer.',
        prompts: [
          'Which of our trips is your favourite?',
          'Which place from your life would you like to show me?',
          'Where would we live if work didn’t matter?',
          'What happened to us on a trip that makes us laugh now?',
        ],
      },
      { text: 'Stop where the view is good and stretch your legs.' },
      {
        text: 'On the way back, swap seats if you both drive, and carry on with the questions.',
        prompts: [
          'Which holiday habit should we bring home with us?',
          'Where could we go as soon as next month?',
        ],
      },
    ],
    tip: 'Whoever is driving watches the road. The phone stays with the passenger.',
  },
  'godina-iza-nas': {
    title: 'The year behind us',
    summary: 'Before any new resolutions, look back at everything you’ve been through together. It’s more than you think.',
    needs: ['a calendar or photos from the past year'],
    steps: [
      { text: 'Go through the year month by month and say the first thing that comes to mind for each.' },
      {
        text: 'Open the questions and both answer.',
        prompts: [
          'What was your favourite moment of the past year?',
          'Which word describes our year best?',
          'What was hard for us, but we managed anyway?',
          'Which day made us laugh the most?',
          'What from the past year do you want to say goodbye to?',
          'Who would you like us to see more of in the new year?',
          'What do you hope will be different a year from now?',
        ],
      },
      { text: 'Each of you says one “thank you” and one “sorry” for the past year.' },
      { text: 'Raise a glass to what’s ahead.' },
    ],
  },
  'termosica-i-duga-setnja': {
    title: 'A flask and a long walk',
    summary: 'Cold air, hot tea and questions worth slowing down for.',
    needs: ['a flask of tea', 'warm clothes and shoes'],
    steps: [
      { text: 'Make the tea, wrap up well and choose a route you love.' },
      {
        text: 'Walk and open the questions. Silence is allowed between them too.',
        prompts: [
          'Which of our winters do you remember best?',
          'What gives you strength when the days are short?',
          'What have you been thinking about most lately?',
          'How can I help you rest this winter?',
          'What could we learn together by spring?',
          'When did you last feel really good, for no particular reason?',
        ],
      },
      { text: 'Stop, pour the tea and tell each other a winter memory.' },
      { text: 'On the way back, agree on what you’ll do once you’ve warmed up.' },
    ],
  },

  // ── Dodir ─────────────────────────────────────────────
  'masaza-saka': {
    title: 'Hand massage',
    summary: 'Hands work all day and rarely get a rest. Some cream and a little peace is all you need.',
    needs: ['hand cream'],
    steps: [
      { text: 'Warm the cream between your palms. Take the other person’s hand and simply hold it for a few breaths.' },
      { text: 'Slowly circle your thumbs over the palm, then gently pull each finger from base to tip.' },
      { text: 'The other hand, in the same order.' },
      { text: 'Swap roles.' },
    ],
  },
  'dugi-zagrljaj': {
    title: 'An unhurried hug',
    summary: 'The simplest idea on the list. No plan, no talking, no looking at the clock.',
    needs: ['a blanket', 'quiet music'],
    steps: [
      { text: 'Dim the lights, put on some quiet music and get comfortable under the blanket.' },
      { text: 'Hold each other and try to breathe in time. You don’t have to say anything.' },
      { text: 'Each of you says one sentence about how you feel now.' },
    ],
  },
  'karta-dodira': {
    title: 'A map of touch',
    summary: 'One of you closes their eyes while the other explores which touch feels good. You’ll learn something new even after ten years.',
    needs: ['something soft: a scarf, a feather, a brush'],
    steps: [
      { text: 'Agree on the limits. “Stop” always means stop, no explanation needed.' },
      { text: 'One of you gets comfortable and closes their eyes. The other tries lighter and firmer touches on the arms, neck and back.' },
      { text: 'Whoever has their eyes closed rates each touch from one to five.' },
      { text: 'Swap roles.' },
    ],
  },
  'masaza-leda': {
    title: 'Back massage',
    summary: 'You don’t need any training, just warm oil, a warm room and slow movements.',
    needs: ['massage oil or body cream', 'a large towel'],
    steps: [
      { text: 'Warm up the room, spread out the towel and warm the oil between your palms.' },
      { text: 'With long, slow strokes, glide from the lower back up to the shoulders and down again.' },
      { text: 'Use your thumbs beside the spine and around the shoulder blades. Ask: harder or softer?' },
      { text: 'Finish with a few light strokes, cover the back with the towel and swap roles.' },
    ],
    tip: 'Don’t press on the spine itself. If anything hurts, stop.',
  },
  'kucni-spa': {
    title: 'Spa at home',
    summary: 'A bath, a scrub and a massage without leaving home. Phones stay outside the door.',
    needs: ['towels', 'oil or cream', 'candles', 'salt or a scrub'],
    steps: [
      { text: 'Set the scene: candles, music, towels on the radiator, water or tea within reach.' },
      { text: 'A warm bath or a long shower. Wash each other’s hair.' },
      { text: 'A foot scrub and foot massage. First one of you, then the other.' },
      { text: 'A slow shoulder and back massage. First one of you, then the other.' },
      { text: 'Wrap yourselves in towels and stay lying down.' },
    ],
  },
  'od-glave-do-pete': {
    title: 'From head to toe',
    summary: 'The long massage there’s never time for. Only one of you receives today, and the other next time.',
    needs: ['massage oil or body cream', 'towels', 'a blanket'],
    steps: [
      { text: 'Toss a coin to see who receives today. Warm up the room and get the oil ready.' },
      { text: 'Scalp, temples and neck. With your fingertips, unhurried.' },
      { text: 'Shoulders, back and arms with long strokes.' },
      { text: 'Legs and feet. Keep the parts you’re not working on covered with the blanket.' },
      { text: 'Rest your palms on the back and stay like that for a few breaths. Put a date in the calendar for swapping roles.' },
    ],
  },
  'slova-na-ledima': {
    title: 'Letters on your back',
    summary: 'Write a message on the other’s back with your finger and let them guess it. A childhood game that still relaxes.',
    needs: [],
    steps: [
      { text: 'Sit one behind the other. Start with single letters.' },
      { text: 'Move on to words, and then to short messages. Write slowly.' },
      { text: 'Swap roles.' },
      { text: 'To finish, each of you writes one message and doesn’t reveal it if the other can’t guess.' },
    ],
  },
  'ramena-nakon-posla': {
    title: 'Shoulders after work',
    summary: 'A chair, two hands and a few minutes. No oil and no preparation.',
    needs: ['a chair'],
    steps: [
      { text: 'One of you sits and relaxes their shoulders while the other stands behind. Take a few breaths together.' },
      { text: 'With your whole palms, slowly knead the muscles between the neck and the shoulders.' },
      { text: 'Gently circle your thumbs along the top of the shoulder blades and ask where it feels best.' },
      { text: 'Swap places.' },
    ],
    tip: 'Don’t touch the front of the neck, and let the person sitting decide how firm the pressure is.',
  },
  'ruke-u-kosi': {
    title: 'Hands in your hair',
    summary: 'The scalp massage you normally only get at the hairdresser’s, and never for long enough.',
    needs: ['a pillow', 'a hairbrush, if you like'],
    steps: [
      { text: 'One of you lies down or sits on the floor, with their head on the pillow or in the other’s lap.' },
      { text: 'With your fingertips, circle slowly from the forehead to the back of the head.' },
      { text: 'Press the temples lightly, then run your fingers through the hair.' },
      { text: 'Swap roles.' },
    ],
  },
  'topla-kupka-za-stopala': {
    title: 'Warm foot bath',
    summary: 'A bowl of warm water, a soft towel and someone to look after your tired feet.',
    needs: ['a washing-up bowl', 'a towel', 'cream', 'salt, if you like'],
    steps: [
      { text: 'Fill the bowl with warm water, check the temperature and get the towel ready.' },
      { text: 'One of you soaks their feet while the other brings a drink and keeps you company.' },
      { text: 'Dry the feet and massage them with cream: the sole with your thumbs, then each toe and the heel.' },
      { text: 'Change the water and swap roles.' },
    ],
    tip: 'Firm pressure tickles less than a light touch.',
  },
  'klupa-za-dvoje': {
    title: 'A bench for two',
    summary: 'One bench, one scarf and a hand in someone else’s pocket. That’s all it takes.',
    needs: ['a large scarf or a blanket', 'a warm drink to go'],
    steps: [
      { text: 'Find a bench with a good view and wrap yourselves in the same scarf.' },
      { text: 'Lean on each other and watch the people or the landscape. You don’t have to talk.' },
      { text: 'Hold hands and think back to the first time you did.' },
    ],
  },
  'glava-u-krilu': {
    title: 'Head in lap, book in hand',
    summary: 'One reads aloud while the other lies down and listens. Fingers in the hair are a given.',
    needs: ['a book or some short stories', 'a blanket'],
    steps: [
      { text: 'Spread the blanket in the park, on the beach or in the living room and choose what to read.' },
      { text: 'One of you leans back and reads, the other rests their head in the reader’s lap and listens.' },
      { text: 'Swap roles and carry on where you stopped.' },
      { text: 'Put the book down and stay there a little longer.' },
    ],
  },
  'jedne-rukavice-za-dvoje': {
    title: 'One pair of gloves for two',
    summary: 'You each wear one. The free hands keep warm together, in the same pocket.',
    needs: ['one pair of gloves', 'a coat with a big pocket'],
    steps: [
      { text: 'Share out the gloves, put your free hands together in one pocket and set off.' },
      { text: 'Walk in step. Send each other secret signals with your hands in the pocket and guess what they mean.' },
      { text: 'Change sides, so that your other hands get warm too.' },
      { text: 'Before you go indoors, hug and stay like that for at least ten breaths.' },
    ],
  },
  'odmrzavanje': {
    title: 'Defrosting',
    summary: 'For coming in from the cold: socks off the radiator, a blanket and someone to warm your fingers.',
    needs: ['a blanket', 'thick socks', 'a warm drink'],
    steps: [
      { text: 'Put the socks and the blanket on the radiator and the kettle on for tea.' },
      { text: 'Take the other’s hands in yours and slowly rub them, finger by finger. Then swap.' },
      { text: 'Do the same with the feet, then pull on the warm socks.' },
      { text: 'Wrap yourselves in the same blanket and drink your tea.' },
    ],
  },

  // ── Kretanje ──────────────────────────────────────────
  'ples-u-kuhinji': {
    title: 'Dancing in the kitchen',
    summary: 'Five songs, socks on and nobody watching. No choreography required.',
    needs: ['music'],
    steps: [
      { text: 'Each of you picks a few songs. Put them in turn on one list.' },
      { text: 'The fast songs. One leads and the other copies, then the other way round.' },
      { text: 'The slow songs. Hold each other close and just sway.' },
    ],
  },
  'istezanje-u-paru': {
    title: 'Stretching in pairs',
    summary: 'For backs that have spent all day at a desk. You are each other’s support and counterweight.',
    needs: ['a mat or a blanket'],
    steps: [
      { text: 'Sit back to back and breathe together. Slowly twist to the left and to the right.' },
      { text: 'Face to face, feet against feet. Hold hands and take turns leaning back.' },
      { text: 'Stand up, hold each other’s forearms and lower into a squat together. Repeat a few times.' },
      { text: 'Lie down side by side and relax.' },
    ],
    tip: 'Stretch until it feels good, not until it hurts.',
  },
  'trening-za-dvoje': {
    title: 'A workout for two',
    summary: 'Exercises you can’t do alone. Counting out loud is compulsory.',
    needs: ['sports clothes', 'water'],
    steps: [
      { text: 'Warm-up: running on the spot, arm circles, mirroring each other’s moves.' },
      { text: 'Three rounds: squats holding hands, press-ups with a high five, sit-ups with feet against feet.' },
      { text: 'The challenge: a timed plank. The first to drop makes the coffee tomorrow.' },
      { text: 'Stretch together.' },
    ],
  },
  'bicikl-bez-cilja': {
    title: 'A bike ride to nowhere',
    summary: 'A different one of you decides at every big junction. The only rule: don’t come back the same way.',
    needs: ['two bicycles', 'helmets', 'water'],
    steps: [
      { text: 'Check the tyres and brakes, take some water and set off.' },
      { text: 'Ride and take turns choosing the direction.' },
      { text: 'Stop at the first place you both like.' },
      { text: 'Ride home a different way.' },
    ],
  },
  'uspon-na-zalazak': {
    title: 'Climb to the sunset',
    summary: 'The nearest hill, viewpoint or riverbank and a flask of something warm.',
    needs: ['a flask', 'a warmer layer', 'a torch for the way back'],
    steps: [
      { text: 'Check when the sun sets and leave early enough to get there first.' },
      { text: 'Walk at a pace that lets you both talk.' },
      { text: 'Sit down, pour the tea and watch until the colours fade.' },
      { text: 'Come down slowly, with the torch.' },
    ],
  },
  'stube-umjesto-dizala': {
    title: 'The neighbourhood steps',
    summary: 'The shortest workout with the best view. Find the longest flight of steps nearby.',
    needs: ['comfortable shoes'],
    steps: [
      { text: 'Walk briskly to the nearest long flight of steps.' },
      { text: 'Climb together. On each climb the other one chooses how: sideways, every second step, holding hands.' },
      { text: 'At the top, catch your breath and the view, then slowly head back.' },
    ],
  },
  'joga-za-dvoje': {
    title: 'Slow yoga for two',
    summary: 'It doesn’t matter how flexible you are, only whether you breathe in the same rhythm.',
    needs: ['two mats or blankets', 'quiet music'],
    steps: [
      { text: 'Sit cross-legged, back to back, and match your breathing.' },
      { text: 'Familiar poses side by side: cat and cow, downward dog, child’s pose.' },
      { text: 'Poses in pairs: tree with palms together, forward bend holding hands, warrior side by side.' },
      { text: 'Lie on your backs, hold hands and be still.' },
    ],
    tip: 'If you haven’t done yoga before, put on a beginner’s video and follow it together.',
  },
  'plesna-skola-kod-kuce': {
    title: 'Dance school in the living room',
    summary: 'Salsa, waltz or bachata. You’ll have one basic step down by tonight.',
    needs: ['a beginner’s video', 'a clear floor'],
    steps: [
      { text: 'Move the coffee table, choose a dance and find a video for beginners.' },
      { text: 'Each of you practises the basic step alone, until you stop counting out loud.' },
      { text: 'Now together, slowly and without music, then to a slow song.' },
      { text: 'Add a turn and film the final performance, just for yourselves.' },
    ],
  },
  'pospremanje-kao-sport': {
    title: 'Tidying up as a sport',
    summary: 'It’s waiting for you anyway. With loud music and a reward at the end, it goes twice as fast.',
    needs: ['loud music', 'cleaning supplies', 'a reward for the end'],
    steps: [
      { text: 'Make a list of jobs, take turns drawing them and agree on the reward.' },
      { text: 'First half: a room each, with a compulsory dance between jobs.' },
      { text: 'A water break and a tour of each other’s work, with marks.' },
      { text: 'Second half: together, tackle the job nobody likes.' },
      { text: 'A shower, the reward and a clean home to enjoy.' },
    ],
  },
  'najduza-izmjena': {
    title: 'The longest rally',
    summary: 'Badminton, table tennis or tennis, but you play together, not against each other.',
    needs: ['rackets and a ball or shuttlecock', 'water'],
    steps: [
      { text: 'Find a court, a table in the park or a patch of grass and warm up.' },
      { text: 'The aim is as many shots as possible without dropping it. Count out loud and beat your own record.' },
      { text: 'Make it harder: your weaker hand, a spin after each shot or one leg.' },
      { text: 'Write down the record and the date. Next time you have to beat it.' },
    ],
  },
  'veslanje-u-dvoje': {
    title: 'Paddling for two',
    summary: 'A kayak, a rowing boat or a pedalo. You’ll soon find out who’s really steering.',
    needs: ['a boat to hire', 'life jackets', 'water and sun protection'],
    steps: [
      { text: 'Check the forecast, hire a boat and put on your life jackets.' },
      { text: 'Find a shared rhythm close to the shore.' },
      { text: 'Choose a point on the shore and head for it. Halfway there, swap who sets the pace.' },
      { text: 'Come back without hurrying and treat yourselves to something on the shore.' },
    ],
    tip: 'Stay close to the shore, and don’t go out if wind or thunderstorms are forecast.',
  },
  'klizanje-za-ruke': {
    title: 'Skating hand in hand',
    summary: 'The only sport where holding hands is also a safety measure.',
    needs: ['an ice rink', 'skates, hired ones are fine', 'gloves'],
    steps: [
      { text: 'Check the rink’s opening hours, hire skates and lace them up well.' },
      { text: 'A few laps along the barrier, until your legs understand what’s going on.' },
      { text: 'Skate together. Take turns leading and try to catch the rhythm of the music.' },
      { text: 'Take off your skates and treat yourselves to something warm.' },
    ],
    tip: 'Wear gloves and skate only on a proper rink, never on a frozen lake.',
  },
  'zimska-suma': {
    title: 'The winter forest',
    summary: 'With or without snow, the forest is never as quiet as in winter. Start early, because darkness comes quickly.',
    needs: ['waterproof shoes', 'a warm drink', 'a torch'],
    steps: [
      { text: 'Choose a marked trail you know and check when it gets dark.' },
      { text: 'Walk briskly until you’re warm, then slow down.' },
      { text: 'Five minutes of complete silence. Who can hear more sounds? Look for animal tracks too.' },
      { text: 'Drink something warm and go back the way you came.' },
    ],
    tip: 'Tell someone where you’re going, and turn back if the trail is icy.',
  },

  // ── Kuhinja ───────────────────────────────────────────
  'topla-cokolada': {
    title: 'Hot chocolate worth paying for',
    summary: 'The real thing, thick and made from chocolate. Each cup gets a secret spice.',
    needs: ['dark chocolate', 'milk', 'spices of your choice'],
    steps: [
      { text: 'Slowly heat the milk and melt the chopped chocolate in it. Take turns stirring.' },
      { text: 'Each of you adds a secret spice to the other’s cup: cinnamon, chilli, orange zest, a pinch of salt.' },
      { text: 'Drink slowly and guess what’s inside.' },
    ],
  },
  'slijepa-degustacija': {
    title: 'Tasting with your eyes closed',
    summary: 'Five bites from your own kitchen are far more interesting when you can’t see them.',
    needs: ['a blindfold', 'five foods each'],
    steps: [
      { text: 'Each of you secretly prepares five small bites. Make at least one of them unusual.' },
      { text: 'One puts on the blindfold and the other feeds them. Guess the texture first, then the flavour.' },
      { text: 'Swap roles.' },
    ],
    tip: 'Before you start, check for allergies and for anything one of you really doesn’t want to try.',
  },
  'palacinke-dvoboj': {
    title: 'Pancake duel',
    summary: 'One batter, two secret fillings and some very biased judging.',
    needs: ['flour, eggs and milk', 'whatever you can find for a filling'],
    steps: [
      { text: 'Whisk the batter together and leave it to rest.' },
      { text: 'While you wait, each of you invents a filling in your own corner of the kitchen.' },
      { text: 'Take turns frying. Tossing them in the air earns extra points.' },
      { text: 'Taste, score and announce the winner.' },
    ],
  },
  'piknik-iz-hladnjaka': {
    title: 'Picnic from the fridge',
    summary: 'No trip to the shop. You take what you have.',
    needs: ['a blanket', 'containers with lids', 'whatever’s in the fridge'],
    steps: [
      { text: 'Open the fridge and each put together two things for the picnic.' },
      { text: 'Take everything to the nearest park, waterfront or garden.' },
      { text: 'Eat slowly and give every dish a name, as in an expensive restaurant.' },
      { text: 'Lie back on the blanket and look at the sky.' },
    ],
  },
  'tjestenina-od-nule': {
    title: 'Pasta from scratch',
    summary: 'Flour, eggs and four hands. A bottle can stand in for the rolling pin.',
    needs: ['200 g flour', '2 eggs', 'a rolling pin', 'ingredients for a sauce'],
    steps: [
      { text: 'Make a well in the flour on a board, crack in the eggs and knead until the dough is smooth.' },
      { text: 'The dough rests. You make the sauce and open something to drink.' },
      { text: 'Roll it out as thin as you can and cut it into noodles. Uneven ones are the best.' },
      { text: 'Boil for two to three minutes, toss with the sauce and sit down to eat.' },
    ],
  },
  'trznica-pa-stednjak': {
    title: 'Straight from the market to the pot',
    summary: 'Twenty euros, no list and no recipe. You cook whatever catches your eye at the stalls.',
    needs: ['20 euros', 'a cloth bag'],
    steps: [
      { text: 'At the market, each of you gets ten euros and shops alone. Don’t reveal what you’ve bought.' },
      { text: 'At home, put everything on the table and invent a dish from what you have.' },
      { text: 'Cook together. One chops, the other stirs, then swap.' },
      { text: 'Eat, and write down the recipe under a name you’ll remember.' },
    ],
  },
  'najbolji-sendvic': {
    title: 'The best sandwich in the world',
    summary: 'You make each other a made-to-measure sandwich, with no questions and no help.',
    needs: ['good bread', 'everything you have in the fridge'],
    steps: [
      { text: 'Put all the ingredients on the table. Each of you plans a sandwich for the other in your head.' },
      { text: 'Build them at the same time, back to back.' },
      { text: 'Present your creation with a name and a short story, then swap plates.' },
    ],
  },
  'okus-po-tudem-izboru': {
    title: 'A flavour of someone else’s choosing',
    summary: 'Ice cream, cake or roast chestnuts, depending on the season. You order for each other.',
    needs: ['some change'],
    steps: [
      { text: 'Walk to your favourite café, ice cream shop or stall.' },
      { text: 'Order each other a flavour they would never normally choose.' },
      { text: 'Taste it with your eyes closed, guess what it is and give it a score.' },
      { text: 'Take the long way back.' },
    ],
  },
  'kucni-bar': {
    title: 'The home bar',
    summary: 'With or without alcohol, but always with a garnish and a name.',
    needs: ['juices, fruit and spices', 'ice', 'nice glasses'],
    steps: [
      { text: 'Turn the worktop into a bar. Slice the fruit and get the ice ready.' },
      { text: 'One of you is behind the bar, the other describes how they feel. The drink has to match the description.' },
      { text: 'Swap roles.' },
      { text: 'Raise a glass, name your drinks and write down the winning recipe.' },
    ],
  },
  'kolac-iz-biljeznice': {
    title: 'Cake from an old notebook',
    summary: 'Call someone in the family and ask for a recipe that comes with a story.',
    needs: ['a family recipe', 'ingredients', 'a cake tin'],
    steps: [
      { text: 'Call someone who knows the recipe and write it down exactly as they dictate it, even the “flour until it feels right”.' },
      { text: 'Make it together. One reads, the other measures, then swap.' },
      { text: 'While it bakes, tidy up and remember the cakes of your childhood.' },
      { text: 'Taste it while it’s warm and send a photo to the person who gave you the recipe.' },
    ],
  },
  'pizza-pola-pola': {
    title: 'Half-and-half pizza',
    summary: 'One pizza, two halves and a border you may only cross with permission.',
    needs: ['flour, yeast and olive oil', 'tomatoes and cheese', 'toppings of your choice'],
    steps: [
      { text: 'Make the dough. Take turns kneading until it’s smooth.' },
      { text: 'While the dough rises, prepare the sauce and toppings or watch an episode of a series.' },
      { text: 'Stretch out the dough and each decorate your own half. Make one slice a present for the other.' },
      { text: 'Bake in the hottest oven you can manage and eat with your hands.' },
    ],
  },
  'rostilj-u-dvoje': {
    title: 'Barbecue just for two',
    summary: 'No crowd, no ten kinds of meat and no hurry. Vegetables and cheese are just as welcome.',
    needs: ['a barbecue', 'food to grill', 'bread and salad', 'water to put out the fire'],
    steps: [
      { text: 'Prepare the food: a marinade, some skewers, a salad.' },
      { text: 'Light the fire where it’s allowed and wait for the embers over a drink.' },
      { text: 'Take turns grilling, a little at a time, and eat straight away.' },
      { text: 'Put the embers out completely and stay outside until it gets dark.' },
    ],
    tip: 'In summer, check whether open fires are banned.',
  },
  'juha-s-pogledom': {
    title: 'Soup with a view',
    summary: 'You cook it at home and eat it out in the cold, from a flask. It never tastes better.',
    needs: ['whatever vegetables you have', 'a flask', 'two mugs and some bread'],
    steps: [
      { text: 'Chop the vegetables you have and make a thick soup. Take turns choosing the seasoning.' },
      { text: 'Pour it into the flask, take the bread and wrap up warm.' },
      { text: 'Carry it to a bench or a viewpoint nearby.' },
      { text: 'Drink it from the mugs while it’s steaming, and raise a toast to winter.' },
    ],
  },
  'kuhano-vino-ili-jabuka': {
    title: 'Mulled wine or hot apple',
    summary: 'Cloves, cinnamon and orange. The smell is half the pleasure, with or without alcohol.',
    needs: ['wine or apple juice', 'an orange', 'cinnamon and cloves', 'honey or sugar'],
    steps: [
      { text: 'Slice the orange and smell the spices with your eyes closed. Guess which is which.' },
      { text: 'Heat everything slowly, but don’t let it boil. Taste and add what’s missing.' },
      { text: 'Pour it into your favourite mugs, turn off the big light and sit by the window.' },
    ],
  },
  'bozicni-kolacici': {
    title: 'Biscuits in two shifts',
    summary: 'Gingerbread, Linzer biscuits or vanilla crescents. One kneads, the other decorates, and you eat the broken ones at once.',
    needs: ['ingredients for biscuits', 'cutters, or a glass to cut with', 'icing sugar for decorating'],
    steps: [
      { text: 'Put on some holiday music, choose a recipe and make the dough.' },
      { text: 'Roll it out and cut the biscuits. Each of you also makes one shape that represents the other.' },
      { text: 'Bake in batches. One watches the oven, the other makes the icing.' },
      { text: 'Decorate them and fill two boxes: one for you and one for neighbours or friends.' },
    ],
  },

  // ── Stvaranje ─────────────────────────────────────────
  'portret-bez-gledanja': {
    title: 'Portrait without looking at the paper',
    summary: 'You look only at the face opposite while your hand does its own thing. The result always deserves a frame.',
    needs: ['paper', 'pencils or felt-tip pens'],
    steps: [
      { text: 'Sit facing each other. Draw at the same time, without lifting your pencil and without looking at the paper.' },
      { text: 'Show each other the drawings. Then one more round, this time with the other hand.' },
      { text: 'Sign them, give them titles and hang the best one on the fridge.' },
    ],
  },
  'nasa-playlista': {
    title: 'The soundtrack of our film',
    summary: 'Make a playlist that tells your story, from the first song to the closing credits.',
    needs: ['a music app', 'a speaker or headphones'],
    steps: [
      { text: 'Agree on the chapters: before you met, the beginning, the first trip, today.' },
      { text: 'For each chapter, you both suggest a song and explain why.' },
      { text: 'Listen to the most important songs and give the playlist a name.' },
    ],
  },
  'slika-u-cetiri-ruke': {
    title: 'A painting by four hands',
    summary: 'One canvas, two people and a change of places every few minutes.',
    needs: ['a canvas or a large sheet of paper', 'paints and brushes', 'old newspapers'],
    steps: [
      { text: 'Cover the table with newspaper and choose just four colours.' },
      { text: 'Each of you starts from your own side. When you get bored, swap places and continue what the other began.' },
      { text: 'Join the two halves into one picture.' },
      { text: 'Think of a title and decide where it will hang.' },
    ],
  },
  'fotografski-zadatak': {
    title: 'Five shots',
    summary: 'The same tasks, two phones and two completely different views of the same place.',
    needs: ['two phones or cameras'],
    steps: [
      { text: 'Agree on five tasks: something red, a reflection, a stranger from behind, something tiny, the two of you without faces.' },
      { text: 'Walk and take photos. Don’t show each other what you’ve taken.' },
      { text: 'Sit down, compare your shots and choose five to have printed.' },
    ],
  },
  'novi-kutak': {
    title: 'A new corner at home',
    summary: 'Turn a neglected corner into the place where you’ll drink your morning coffee together.',
    needs: ['a willingness to move furniture'],
    steps: [
      { text: 'Choose a corner and each draw your own idea for it.' },
      { text: 'Empty it completely. Put aside anything you don’t need straight away.' },
      { text: 'Put it back together from things you already have: a lamp, a plant, a picture, a blanket.' },
      { text: 'Sit in it with a drink and try it out.' },
    ],
  },
  'prica-recenicu-po-recenicu': {
    title: 'A story, one sentence at a time',
    summary: 'One begins, the other continues. Nobody knows where it’s going, and that’s the point.',
    needs: ['paper and a pen, or a phone to record with'],
    steps: [
      { text: 'Agree on a main character, a place and one object that has to appear.' },
      { text: 'Take turns telling the story, one sentence each. Write it down or record it.' },
      { text: 'Read the story from the beginning and think of a title.' },
    ],
  },
  'strip-o-nasem-danu': {
    title: 'A comic about our day',
    summary: 'Four boxes, stick figures and today’s events. Talent would only get in the way.',
    needs: ['paper', 'pencils or felt-tip pens'],
    steps: [
      { text: 'Each of you divides a sheet into four boxes and draws your day, without words.' },
      { text: 'Swap sheets and write the dialogue in the other’s comic.' },
      { text: 'Read them aloud in the characters’ voices.' },
    ],
  },
  'slika-od-lisca': {
    title: 'A picture of leaves and pebbles',
    summary: 'An open-air gallery that the first gust of wind will carry away. So take a photo of it.',
    needs: ['a bag for collecting'],
    steps: [
      { text: 'Walk and collect what’s already on the ground: leaves, pine cones, pebbles, twigs.' },
      { text: 'Find a flat spot and make a picture or a pattern together.' },
      { text: 'Photograph it from above, give it a title and leave it for whoever passes by.' },
    ],
    tip: 'Don’t pick protected plants, and leave the place clean.',
  },
  'mali-vrt-na-prozoru': {
    title: 'A little garden on the windowsill',
    summary: 'Basil, mint and chives in jars you would otherwise throw away.',
    needs: ['seedlings or seeds', 'potting soil', 'jars or plant pots', 'pebbles'],
    steps: [
      { text: 'Cover the table, wash the containers and put pebbles in the bottom.' },
      { text: 'Plant the herbs. Each of you chooses at least one plant to look after.' },
      { text: 'Decorate the pots and write names on them. Proper names, not “basil”.' },
      { text: 'Find them a bright spot and agree who waters when.' },
    ],
  },
  'posudica-za-kljuceve': {
    title: 'A bowl for the keys',
    summary: 'Made of air-dry clay. It will stand by the door and remind you of this evening.',
    needs: ['air-dry clay', 'a bowl of water', 'an old tablecloth'],
    steps: [
      { text: 'Cover the table and warm the clay in your hands. First make something completely pointless.' },
      { text: 'Shape the bowl together. One holds and turns it, the other shapes, then swap.' },
      { text: 'Press in your initials, the date or your fingerprints.' },
      { text: 'Leave it to dry according to the instructions and choose the colours for next time.' },
    ],
    tip: 'This kind of clay isn’t suitable for food or drink.',
  },
  'kratki-film-o-nama': {
    title: 'A short film about us',
    summary: 'Three minutes, two roles and one phone. The premiere is the same evening.',
    needs: ['a phone', 'a video editing app', 'props'],
    steps: [
      { text: 'Choose a genre and write five scenes. The more serious the genre, the funnier the film.' },
      { text: 'Shoot scene by scene, with no more than three takes each.' },
      { text: 'Edit it together and add music.' },
      { text: 'A gala premiere with popcorn and a speech by the directing duo.' },
    ],
  },
  'ukrasi-iz-prirode': {
    title: 'Decorations nobody else has',
    summary: 'Pine cones, paper and thread. Ten years from now, these will be the first ones out of the box.',
    needs: ['paper and scissors', 'thread', 'pine cones, twigs or old buttons'],
    steps: [
      { text: 'Search your home and collect everything that can be hung up: pine cones, buttons, ribbons, old cards.' },
      { text: 'Each of you makes three decorations. One of them should show something that happened to you in the past year.' },
      { text: 'Write the year and your initials on the back.' },
      { text: 'Hang them up ceremonially, with a short story about each.' },
    ],
  },
  'grad-u-svjetlima': {
    title: 'City in lights',
    summary: 'It gets dark early in winter, which is ideal for photographing shop windows, reflections and shadows.',
    needs: ['a phone or a camera', 'gloves'],
    steps: [
      { text: 'Go out at dusk and agree on three subjects: a reflection, a silhouette and moving light.' },
      { text: 'Take photos. Rest your phone against a wall or a bench to keep the picture sharp.' },
      { text: 'Take each other’s portrait using only the light of a shop window or a street lamp.' },
      { text: 'Somewhere warm, choose the best one and make it the wallpaper on both phones.' },
    ],
  },

  // ── Izlazak ───────────────────────────────────────────
  'krug-oko-kvarta': {
    title: 'Once around the block',
    summary: 'A short walk after dinner. The phones stay at home and one of you takes the key.',
    needs: [],
    steps: [
      { text: 'Set off in a direction you don’t usually take.' },
      { text: 'Pick out windows and make up who lives behind them.' },
      { text: 'Walk the last street in silence, holding hands.' },
    ],
  },
  'novcic-odlucuje': {
    title: 'The coin decides',
    summary: 'Toss a coin at every junction. Heads is left, tails is right.',
    needs: ['a coin', 'comfortable shoes'],
    steps: [
      { text: 'Toss the coin at your front door and set off.' },
      { text: 'At every junction the coin decides again. You each have one veto.' },
      { text: 'Wherever you end up, take a photo of the two of you and find the shortest way home.' },
    ],
  },
  'kava-na-novom-mjestu': {
    title: 'Coffee where you’ve never been',
    summary: 'The rule is simple: neither of you has ever sat there before.',
    needs: [],
    steps: [
      { text: 'Each of you suggests one unfamiliar place. Rock, paper, scissors decides.' },
      { text: 'The way there. Guess what it looks like inside.' },
      { text: 'Order each other a drink without consulting.' },
      { text: 'On the way back, give the place a score and decide whether you’ll return.' },
    ],
  },
  'turisti-u-svom-gradu': {
    title: 'Tourists in your own city',
    summary: 'The museum you always walk past, the viewpoint only visitors go to and a postcard to finish.',
    needs: ['a camera or a phone'],
    steps: [
      { text: 'Look up what guidebooks recommend to visitors to your city and choose two things.' },
      { text: 'The first sight. One of you plays the guide, and the facts may be invented.' },
      { text: 'The second sight. Swap roles.' },
      { text: 'Buy a postcard and write it to each other.' },
    ],
  },
  'prvi-spoj-ponovno': {
    title: 'The first date, again',
    summary: 'The same place, or as close to it as possible. Meet there instead of leaving home together.',
    needs: ['clothes that make you feel good'],
    steps: [
      { text: 'Agree on a place and a time, and arrive separately.' },
      { text: 'Pretend you’ve only just met. Ask questions as if you didn’t know the answers.' },
      { text: 'Step out of your roles and compare: who remembers what from the real first date?' },
      { text: 'Walk home together.' },
    ],
  },
  'kafic-na-vasoj-adresi': {
    title: 'A café at your address',
    summary: 'For half an hour, your balcony, window or kitchen corner is the best place in town.',
    needs: ['two cups', 'a tablecloth or napkins', 'something sweet'],
    steps: [
      { text: 'Set a table for two and write a short menu with made-up prices.' },
      { text: 'One of you serves, the other is a guest with far too many questions about the menu.' },
      { text: 'Sit down together and comment on the people passing by, or on the imaginary guests at the next table.' },
      { text: 'Leave a tip: a kiss or a promise to wash the cups.' },
    ],
  },
  'putovanje-iz-naslonjaca': {
    title: 'Armchair travel',
    summary: 'A finger on the map, eyes closed and an evening in a country you’ve never been to.',
    needs: ['a map or a globe, on a screen is fine', 'the internet'],
    steps: [
      { text: 'Close your eyes and choose a country with your finger. One second try is allowed.' },
      { text: 'Put on music from that country and make something people eat or drink there.' },
      { text: 'Stroll through the capital using maps and photos online. Choose where you’d stay.' },
      { text: 'Learn three words of the language and use them to say good night.' },
    ],
  },
  'kampiranje-u-dnevnoj-sobi': {
    title: 'Camping in the living room',
    summary: 'A tent made of blankets, some fairy lights and stories. No mosquitoes, and a bathroom nearby.',
    needs: ['blankets and sheets', 'pillows', 'battery-powered lights', 'snacks'],
    steps: [
      { text: 'Build a tent big enough for two out of chairs, blankets and clothes pegs.' },
      { text: 'Furnish it with pillows and lights and bring in the food supplies.' },
      { text: 'Tell stories by torchlight or play forest sounds.' },
      { text: 'Turn off the lights and decide whether you’re sleeping there.' },
    ],
    tip: 'Use only battery-powered lights in the tent, never candles.',
  },
  'kino-u-dnevnoj-sobi': {
    title: 'Cinema in the living room',
    summary: 'With tickets, popcorn and a ban on phones, just like a real cinema.',
    needs: ['a film', 'popcorn', 'paper for the tickets'],
    steps: [
      { text: 'Each of you suggests two films the other hasn’t seen. A draw decides.' },
      { text: 'Make the tickets, pop the popcorn and darken the room.' },
      { text: 'The film, with no pausing and no phones.' },
      { text: 'The discussion after the screening: best scene, worst decision and a score.' },
    ],
  },
  'knjiga-za-tebe': {
    title: 'A book for you',
    summary: 'In a bookshop or a library, you choose a book for each other. No advice and no peeking.',
    needs: ['a library card or an agreed budget'],
    steps: [
      { text: 'Walk to a bookshop or a library and agree on the rules and the budget.' },
      { text: 'Split up and look for a book the other might love but would never choose for themselves.' },
      { text: 'Sit down for a coffee, swap books and explain your choice.' },
      { text: 'Read each other the first page.' },
    ],
  },
  'do-zadnje-stanice': {
    title: 'To the last stop',
    summary: 'Get on a tram, a bus or a train and don’t get off until it goes no further.',
    needs: ['tickets', 'comfortable shoes'],
    steps: [
      { text: 'Choose a line you’ve never taken all the way and check when the last one runs back.' },
      { text: 'The ride. Guess what the last stop looks like.' },
      { text: 'Explore the area: one street, one bakery or café and one photo.' },
      { text: 'The journey back, and a decision about the next line.' },
    ],
  },
  'advent-bez-guzve': {
    title: 'Advent without the crowds',
    summary: 'On a weekday and earlier than everyone else. Whatever you order, you share.',
    needs: ['an agreed budget', 'warm clothes'],
    steps: [
      { text: 'Check what’s open and agree how much you’ll spend. Go before the biggest crowds.' },
      { text: 'Walk around the whole place without buying anything, and each choose a stall.' },
      { text: 'Order one thing from each stall and share it.' },
      { text: 'Split up for a little while and buy each other a small gift for five euros at most.' },
      { text: 'Exchange the gifts under the prettiest lights.' },
    ],
  },
  'lov-na-lampice': {
    title: 'Hunting for the best lights',
    summary: 'A walk around the neighbourhood where you are the jury and every window and balcony competes.',
    needs: ['warm clothes', 'a phone for notes'],
    steps: [
      { text: 'Make up three categories, for example: most elegant, craziest and most effort.' },
      { text: 'Walk down streets you don’t usually take and note down the candidates.' },
      { text: 'Deliberate and announce the winners. If you dare, leave them a card in the letterbox.' },
      { text: 'Back home, judge how your own window is doing.' },
    ],
  },
  'kupanje-usred-zime': {
    title: 'Swimming in the middle of winter',
    summary: 'Thermal baths or an indoor pool while it’s freezing outside. A holiday that lasts a few hours.',
    needs: ['swimwear', 'towels and flip-flops', 'tickets'],
    steps: [
      { text: 'Pack together and set off. When you get there, the phones stay in the locker.' },
      { text: 'Warm water, no timed laps and no plan.' },
      { text: 'Rest on the loungers, drink some water and go back in once more.' },
      { text: 'Dry your hair well and treat yourselves to a warm meal.' },
    ],
  },

  // ── Uspomene i planovi ────────────────────────────────
  'pet-fotografija': {
    title: 'Five photos',
    summary: 'You each choose five photos of the two of you from your phone and tell each other what they don’t show.',
    needs: ['phones with photos on them'],
    steps: [
      { text: 'Each of you picks five photos. Skip the ones everybody already knows.' },
      { text: 'Take turns showing them. What happened a minute before, and what a minute after?' },
      { text: 'Choose one to print and frame.' },
    ],
  },
  'dvije-verzije': {
    title: 'Two versions of the same story',
    summary: 'How you met, according to one witness and then the other.',
    needs: [],
    steps: [
      { text: 'One of you tells your version, from the first glance to the first kiss. The other doesn’t correct anything.' },
      { text: 'Now the other version.' },
      { text: 'Find three places where the stories differ and agree on the official version.' },
    ],
  },
  'pismo-za-godinu-dana': {
    title: 'A letter for a year from now',
    summary: 'Write each other a letter, seal the envelope and open it on the same date next year.',
    needs: ['paper', 'envelopes', 'pens'],
    steps: [
      { text: 'Sit on opposite sides of the room and write. How are you today, what do you love, what are you hoping for?' },
      { text: 'Seal the envelopes and write the opening date on them.' },
      { text: 'Find them a safe place and put a reminder in the calendar.' },
    ],
  },
  'lista-za-iducu-godinu': {
    title: 'Twelve wishes for twelve months',
    summary: 'One shared wish for each month. Make at least half of them entirely doable.',
    needs: ['paper and a pen', 'a calendar'],
    steps: [
      { text: 'Each of you writes ten wishes: places, flavours, skills, small projects at home.' },
      { text: 'Read them aloud. Anything that’s on both lists goes straight in.' },
      { text: 'Spread twelve wishes across the months.' },
      { text: 'For the first one, agree on a date and a first step right away.' },
    ],
  },
  'kutija-uspomena': {
    title: 'Memory box',
    summary: 'Tickets, receipts, pebbles and notes finally get a place of their own.',
    needs: ['a box', 'paper and a pen', 'the little things you’ve kept'],
    steps: [
      { text: 'Go through drawers, pockets and bags and collect everything that reminds you of something you shared.' },
      { text: 'Write one sentence for each item: when, where and why you kept it.' },
      { text: 'Decorate the box and put everything inside.' },
      { text: 'Agree on what the next item will be.' },
    ],
  },
  'nas-mali-rjecnik': {
    title: 'Our little dictionary',
    summary: 'Words, nicknames and jokes that only you two understand. It’s time somebody wrote them down.',
    needs: ['a notebook or a phone'],
    steps: [
      { text: 'List all your private expressions and nicknames, in any order.' },
      { text: 'Write a definition and an origin for each, as in a real dictionary.' },
      { text: 'Make up one new word for something only the two of you do.' },
    ],
  },
  'novi-obicaj': {
    title: 'Our new tradition',
    summary: 'The first Friday of the month, breakfast for dinner or a yearly portrait. Invent a tradition that’s yours alone.',
    needs: [],
    steps: [
      { text: 'Think back to the customs in your families. Which do you love, and which don’t you want to continue?' },
      { text: 'Each of you suggests three new traditions: a weekly, a monthly and a yearly one.' },
      { text: 'Choose one, give it a name and put the first date in the calendar right away.' },
    ],
  },
  'nasa-vremenska-crta': {
    title: 'Our timeline',
    summary: 'A long piece of paper and your whole story, with its ups, downs and house moves.',
    needs: ['a roll of paper or sheets taped together', 'felt-tip pens'],
    steps: [
      { text: 'Draw a line from the day you met to today.' },
      { text: 'Each of you adds the events that mattered to you in your own colour, without consulting.' },
      { text: 'Compare. What did only one of you write down, and why?' },
      { text: 'Extend the line into the future and add three events you’re wishing for.' },
    ],
  },
  'karta-nasih-mjesta': {
    title: 'A map of our places',
    summary: 'Mark everywhere you’ve been together, even the petrol station where the car broke down.',
    needs: ['a map of Croatia, Europe or the world', 'pins or stickers'],
    steps: [
      { text: 'Spread out the map and choose the colours: been there, want to go back, want to go.' },
      { text: 'Go through your old photos and mark every place you’ve been.' },
      { text: 'Write a sentence about each of the five most important ones.' },
      { text: 'Mark three places for the future and hang up the map.' },
    ],
  },
  'od-jednom-cemo-do-datuma': {
    title: 'From “one day” to a date',
    summary: 'Take the trip you’re always talking about and turn it into a plan on a single page.',
    needs: ['paper and a pen', 'a calendar', 'the internet'],
    steps: [
      { text: 'Each of you describes your perfect morning on that trip. Only then talk about the place.' },
      { text: 'Choose a destination and a rough date that suits you both.' },
      { text: 'Check the transport, the accommodation and the total cost. Agree how much you’ll put aside each month.' },
      { text: 'Write down the first three steps and divide up who does what.' },
    ],
  },
  'natrag-na-nase-mjesto': {
    title: 'Back to our place',
    summary: 'Your first shared address, a bench or a beach. Go back and see what’s changed.',
    needs: ['an old photo from that place, if you have one'],
    steps: [
      { text: 'Choose a place that once meant a lot to you. On the way, remember how you lived back then.' },
      { text: 'Walk around it slowly. What has stayed the same, and what’s gone?' },
      { text: 'Recreate the old photo in the same pose.' },
      { text: 'Sit down nearby and say what you’d tell the couple you were then.' },
    ],
  },
  'blagdani-po-nasem': {
    title: 'The holidays, our way',
    summary: 'Two families, two ways of celebrating and the question of what you want to keep.',
    needs: ['paper and a pen'],
    steps: [
      { text: 'Each of you describes the holidays of your childhood: the smells, the food, the arguments around the tree.' },
      { text: 'Make three lists: we keep, we change, we skip.' },
      { text: 'Agree on one day, or at least one evening, just for the two of you.' },
    ],
  },
  'staklenka-lijepih-trenutaka': {
    title: 'A jar of good moments',
    summary: 'One slip of paper every week. You open the jar next winter and read them aloud.',
    needs: ['an empty jar', 'slips of paper and a pen'],
    steps: [
      { text: 'Wash the jar and decorate it. Write the opening date on the lid.' },
      { text: 'Each of you writes the first two slips: something good from the past week and something you appreciate about the other.' },
      { text: 'Put it where you’ll both see it and agree which day of the week is slip day.' },
    ],
  },
}
