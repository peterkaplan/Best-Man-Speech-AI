import type { FaqInput } from './schema'

/**
 * FAQ content, shared between the rendered <FaqSection> and the FAQPage
 * JSON-LD so the two can never disagree — Google treats visible-content
 * mismatch as a structured-data violation.
 *
 * Note on expectations: Google retired FAQ rich results entirely in May 2026,
 * so this markup will never produce a SERP accordion for anyone. It stays
 * because the value was never the rich result — it is passage-level
 * extraction by AI search surfaces, plus answering real pre-conversion
 * questions on the page itself.
 */

export const homeFaqs: FaqInput[] = [
  {
    question: 'Is Best Man Speech AI free?',
    answer:
      'Yes. The speech generator is currently free — it was previously $4.99. You get one personalized speech, a PDF download, and our highest-quality AI model at no cost.',
  },
  {
    question: 'Do I need to create an account?',
    answer:
      'No. There is no signup, no login, and no email required. Answer the questions and your speech is generated straight away.',
  },
  {
    question: 'How long does it take?',
    answer:
      'About five minutes. There are seven core questions, plus an optional bonus round if you want to add more detail. The speech itself is written in under a minute.',
  },
  {
    question: 'Will the speech actually sound like me?',
    answer:
      'The questions ask for your own stories — how you met the groom, what he is like, the moments that stuck with you. The AI writes around those specifics rather than producing generic filler, so the result reflects your relationship. Treat it as a strong first draft and adjust any phrasing that does not sound like how you talk.',
  },
  {
    question: 'Can I edit the speech afterwards?',
    answer:
      'Yes, and you should. Download the PDF, read it out loud, and change anything that feels off. A speech you have made your own will always land better than one you read cold.',
  },
]

export const tipsFaqs: FaqInput[] = [
  {
    question: 'How long should a best man speech be?',
    answer:
      'Three to five minutes, which is roughly 500 to 750 words spoken at a comfortable pace. Under three minutes feels thin; past five, you can feel the room drift. Time yourself out loud rather than guessing from the page — most people read faster silently than they speak.',
  },
  {
    question: 'How do I start a best man speech?',
    answer:
      'Introduce yourself in one line, then get to a story fast. "For those who don\'t know me, I\'m Tom, and I\'ve been Jack\'s best friend since we were eleven" does the job. Skip the throat-clearing about how nervous you are — it lowers the room\'s confidence in you before you have said anything.',
  },
  {
    question: 'What should I avoid in a best man speech?',
    answer:
      'Anything the grandparents should not hear, ex-partners, inside jokes only three people understand, and roasting that never turns into warmth. Also avoid reading from your phone — printed notes look far better and will not die mid-speech.',
  },
  {
    question: 'When does the best man speech happen?',
    answer:
      'Usually during the reception, after the meal, and typically after the father of the bride and the groom have spoken. Confirm the running order with whoever is coordinating the day so you are not caught off guard.',
  },
  {
    question: 'Should I memorize my speech or read it?',
    answer:
      'Neither extreme. Memorizing word for word means one blank moment derails you; reading every line means no eye contact. Know your opening and closing cold, keep bullet notes for the middle, and let the delivery breathe.',
  },
]

export const twoGroomsFaqs: FaqInput[] = [
  {
    question: 'Who gives the best man speech at a wedding with two grooms?',
    answer:
      'Whatever the couple decides. Some two-groom weddings have a best man for each groom, some have one shared best person, and some skip the role entirely in favour of a friend or sibling speaking. Ask the couple early rather than assuming the traditional structure applies.',
  },
  {
    question: 'How do I address both grooms in the speech?',
    answer:
      'Give both of them real presence. If you only know one groom well, say so honestly and then spend genuine time on what you have seen in the relationship — how the other groom changed your friend, a moment you noticed between them. What lands badly is a speech that treats one groom as a guest at his own wedding.',
  },
  {
    question: 'Does the traditional best man speech structure still work?',
    answer:
      'Yes. Introduction, a story about the groom you know, a turn toward the couple, and a toast works regardless of who is marrying whom. The structure is sound — it is the assumptions baked into the stock jokes that need dropping.',
  },
  {
    question: 'What should I avoid at a same-sex wedding?',
    answer:
      'Bride jokes and "ball and chain" material obviously do not apply, but the subtler trap is making the couple\'s sexuality the theme of the speech. They are getting married, not being congratulated for who they are. Treat it the way you would any wedding: talk about the people.',
  },
]

export const howToFaqs: FaqInput[] = [
  {
    question: 'How far in advance should I write my best man speech?',
    answer:
      'Start three to four weeks out. Draft it early, then leave it alone for a few days before editing — the weak lines are much easier to spot when the writing is not fresh. Rehearsing needs about a week of casual practice, not a panicked night before.',
  },
  {
    question: 'How many jokes should a best man speech have?',
    answer:
      'Fewer than you think. Two or three that genuinely land beat eight that half-work. A best man speech is not a stand-up set — the humour exists to earn the sincerity at the end, not to replace it.',
  },
  {
    question: 'What if I am not funny?',
    answer:
      'Then do not perform funny. Specific, warm, well-told stories work on any audience, and a heartfelt speech delivered well is remembered more fondly than a joke-dense one delivered nervously. Play to sincerity and the laughs you do get will be real ones.',
  },
  {
    question: 'What should the best man speech end with?',
    answer:
      'A toast, always. Turn from the groom to the couple, say something you actually believe about them, then raise your glass and name them clearly so the room knows to join. Keep the final line short — that is the sentence people carry out of the room.',
  },
  {
    question: 'Can I use an AI-generated best man speech as-is?',
    answer:
      'You can, but it works better as a first draft. Our generator builds the speech from your own answers, so the stories are yours — but read it out loud and swap any phrasing that does not sound like how you actually talk. The gap between "good speech" and "his speech" is usually a handful of words.',
  },
]

export const generatorFaqs: FaqInput[] = [
  {
    question: 'Is the best man speech generator free?',
    answer:
      'Yes. It was previously $4.99 and is currently free. You get a full personalized speech, a PDF download, and our highest-quality model at no cost — no card, no trial, no paywall at the end.',
  },
  {
    question: 'Do I need an account to generate a speech?',
    answer:
      'No. There is no signup, no login, and no email required. Answer the seven questions and the speech is generated straight away in the browser.',
  },
  {
    question: 'How long does the generator take?',
    answer:
      'About five minutes end to end. Seven core questions, plus an optional bonus round if you want to add more detail. The speech itself is written in under a minute once you submit.',
  },
  {
    question: 'How long is the speech it generates?',
    answer:
      'Between 500 and 750 words, which is three to five minutes spoken at a comfortable pace — the standard length for a best man speech. Running long is the most common mistake best men make, so the generator holds the length for you.',
  },
  {
    question: 'Will the generated speech sound generic?',
    answer:
      'It is written from your answers rather than a template, so the stories, names, and details are yours. That said, read it out loud before the day and swap any phrasing that does not sound like how you actually talk — the gap between "a good speech" and "your speech" is usually a handful of words.',
  },
  {
    question: 'Can I edit the speech after it is generated?',
    answer:
      'Yes, and you should. Download the PDF, read it aloud, and change anything that feels off. Treat the output as a strong first draft rather than a finished script.',
  },
  {
    question: 'Do you store my answers or my speech?',
    answer:
      'No. We do not store the content of speeches or the personal details entered into the form. See our privacy policy for the full detail on what is and is not retained.',
  },
  {
    question: 'Is this better than asking ChatGPT to write a best man speech?',
    answer:
      'It uses the same class of model, but it asks you the questions a speechwriter would ask before writing anything. A blank chatbot prompt has no specifics to work with, so it returns the average of every best man speech ever written. The structured interview is the difference, along with enforced length, running order, and a proper toast at the end.',
  },
]

export const brotherFaqs: FaqInput[] = [
  {
    question: 'What should a brother say in a best man speech?',
    answer:
      'Say the thing only a brother is allowed to say. Everyone else in the room met him as a finished adult — you watched him become one. One specific memory from before he was the man standing there, what changed in him when he met his partner, and a toast. That progression is the whole speech, and no friend can give it.',
  },
  {
    question: 'Should a brother be the best man?',
    answer:
      'It is common and entirely traditional, though there is no rule. Some grooms pick a brother, some pick a friend and give the brother a reading or a separate toast. If you have been asked, the sibling relationship is an advantage — you have more material and more licence than anyone else speaking that day.',
  },
  {
    question: 'How long should a brother\'s best man speech be?',
    answer:
      'Three to five minutes, same as any best man speech — roughly 500 to 750 words. Being family is not a licence to run long. If anything the risk is higher, because you have decades of material and every story feels essential to you and to nobody else.',
  },
  {
    question: 'What if I am the younger brother?',
    answer:
      'Lean into it rather than apologising for it. Looking up to someone is a genuinely moving angle, and "I spent fifteen years copying everything he did" is a stronger opening than any joke. Younger-brother speeches often land harder precisely because the admiration is real and the room can hear it.',
  },
  {
    question: 'Should I mention our parents in the speech?',
    answer:
      'Briefly, and near the end. One line acknowledging them — thanking them, or noting what they would be seeing right now — costs ten seconds and means an enormous amount. Keep it short. This is your brother\'s wedding, not a family retrospective, and a long tribute to your parents pulls focus from the couple.',
  },
  {
    question: 'How do I get through it without crying?',
    answer:
      'Assume you will wobble and plan for it. Put the most emotional sentence in the middle rather than the final line, so a crack in your voice does not derail the toast. Rehearse that specific line out loud until it stops catching. And if you do go, pause, breathe, and carry on — the room is on your side, and nobody has ever thought less of a brother for it.',
  },
]

export const bestFriendFaqs: FaqInput[] = [
  {
    question: 'What do you say in a best man speech for your best friend?',
    answer:
      'Pick one era of the friendship rather than summarising all of it. A best friend speech fails when it becomes a highlights reel — five thin stories that each need two minutes of setup. Choose the period when he became recognisably himself, tell one story from it properly, say what you noticed change when he met his partner, and toast them. One story told well beats a decade told quickly.',
  },
  {
    question: 'How do I choose which story to tell about my best friend?',
    answer:
      'Use two filters. First, can a stranger follow it in three sentences of setup? If it needs more, it is an inside joke wearing a story\'s clothes. Second, does it show a trait rather than an incident? "The time he got us lost" is an anecdote; "he has never once admitted he was lost" is a trait, and a trait can carry both the joke and the sincere turn later.',
  },
  {
    question: 'Can I use inside jokes in a best man speech?',
    answer:
      'One, maybe, and only if you translate it. An inside joke that lands for six people and confuses ninety is the single most common way a best friend speech dies — the six laugh, everyone else waits, and the room cools. If a reference genuinely matters, explain it in a line so the whole room is in on it, or cut it.',
  },
  {
    question: 'How personal should a best friend\'s best man speech get?',
    answer:
      'Personal in what you say, not in what you reveal. Saying plainly what his friendship has meant to you is the strongest material you have and almost nobody uses it. Disclosing something he has told you privately, or anything involving an ex, is not personal — it is a betrayal with an audience. The test is whether he would be glad it was said out loud tomorrow.',
  },
  {
    question: 'What if my best friend and I have drifted apart?',
    answer:
      'Say so, lightly, and make it the point. Friendships that survive distance are more interesting than ones that never faced it — "we went four years barely speaking and picked up mid-sentence" is a better line than any pretence of constant closeness. What you must not do is fake a familiarity the room can tell you no longer have.',
  },
  {
    question: 'How do I say something sincere without it getting awkward?',
    answer:
      'Be specific and keep it short. Awkwardness comes from vagueness held too long — "he\'s just a really great guy" leaves the room nowhere to go. Name one concrete thing he did for you, in one sentence, then move to the couple. Sincerity that arrives, lands, and moves on never feels uncomfortable; sincerity that lingers does.',
  },
]

export const cousinFaqs: FaqInput[] = [
  {
    question: 'Is it normal for a cousin to be the best man?',
    answer:
      'Yes, and it is more common than people assume. Cousins who grew up in and out of the same houses often have a longer shared history than any school or work friend. There is no traditional rule reserving the role for a brother or a friend — the groom picks whoever he wants standing next to him.',
  },
  {
    question: 'What should a cousin say in a best man speech?',
    answer:
      'Lead with the shared childhood, because that is what you have and nobody else in the room does in quite the same way. Family holidays, the summers, the wedding you both got dragged to as kids — that material is warm, safe with every generation present, and instantly establishes why you are the one holding the microphone.',
  },
  {
    question: 'What if I am not that close to my cousin?',
    answer:
      'Do two things. Interview two or three people who see him weekly — his partner, a housemate, a work friend — and build the middle of the speech from what they give you. Then keep it shorter than you think you should; three honest minutes from someone who knows him well enough is far better than five padded ones. Never fake closeness, because a room can hear it instantly.',
  },
  {
    question: 'How much family history should I include?',
    answer:
      'Less than half the room can follow. Roughly half the guests are not related to you, and family lore has a steep entry price — every name you mention that a stranger does not recognise costs you attention. Use one childhood story that needs no family tree to understand, and skip the rest.',
  },
  {
    question: 'Should I mention the wider family in the speech?',
    answer:
      'One line, near the end, if it fits naturally. Acknowledging the aunts, uncles and grandparents who watched you both grow up is a genuinely lovely beat at a wedding where much of the room shares that history. Keep it to a sentence — a roll call of relatives turns the toast into a family meeting.',
  },
  {
    question: 'How long should a cousin\'s best man speech be?',
    answer:
      'Three to five minutes, the same as any best man speech, and closer to three if you are not especially close. Length is not how you demonstrate that you took the role seriously — specificity is. A tight three-minute speech with one real story lands better than five minutes of general warmth.',
  },
]

export const funnyFaqs: FaqInput[] = [
  {
    question: 'How do you make a best man speech funny without being offensive?',
    answer:
      'Joke about things he chose, not things he cannot change. His terrible parallel parking, his refusal to use a recipe, the jacket he has worn since 2014 — all chosen, all fair game. His appearance, his family, his job security, his ex-partners are not. The reliable version of this rule: mock his decisions, never his circumstances.',
  },
  {
    question: 'What jokes should you never make in a best man speech?',
    answer:
      'Anything about ex-partners, anything about the couple\'s sex life, "ball and chain" or "last day of freedom" material, jokes at the bride or other groom\'s expense, and the fake-telegrams or read-out-his-texts routine. The marriage jokes in particular are both tired and quietly insulting to the couple, since the premise is that the groom has just made a mistake.',
  },
  {
    question: 'Is it better to be funny or heartfelt in a best man speech?',
    answer:
      'Heartfelt, with jokes on the way there. The speeches people remember are sincere ones with two or three real laughs, not joke-dense ones with a sincere sentence bolted on. Humour buys you the room\'s attention; the sincerity is what you spend it on. If you have to choose one, choose the one that makes his mother cry.',
  },
  {
    question: 'How do I know if a joke will actually land?',
    answer:
      'Say it out loud to one person who was not there for the original event. If you have to explain any part of it, it will not survive a room of a hundred and twenty. Watch for the specific failure mode where they smile politely rather than laugh — that means the joke is fond rather than funny, which is fine in the middle of a speech but cannot carry your opening.',
  },
  {
    question: 'Should I open a best man speech with a joke?',
    answer:
      'Open with a line, not a gag. Name yourself and your relationship to him in one sentence, then move straight into a story that happens to be funny. A cold-open joke has no goodwill behind it yet, so it has to be excellent to work — whereas a story earns its laugh from detail, and detail is much easier to write than punchlines.',
  },
  {
    question: 'What do I do if a joke gets no laugh?',
    answer:
      'Keep going at the same pace and do not acknowledge it. The pause where a best man waits for a laugh that is not coming is far more uncomfortable than the missed joke itself, and apologising for it hands the room a reason to feel awkward on your behalf. Move to the next line as though it went exactly as planned — most people will not notice.',
  },
]

export const shortSpeechFaqs: FaqInput[] = [
  {
    question: 'Is a two-minute best man speech too short?',
    answer:
      'No. Two minutes of one well-told story with a proper toast is a good speech, and a great deal better than five minutes of padding. The room has usually sat through two speeches before yours, and nobody in the history of weddings has complained that the best man finished early.',
  },
  {
    question: 'How many words is a two-minute best man speech?',
    answer:
      'Around 250 to 300 words. Spoken delivery runs at roughly 130 words a minute once you account for pauses and laughs, which is slower than most people read aloud when practising. If your draft is 500 words you are writing a four-minute speech, whatever the page looks like.',
  },
  {
    question: 'What should I cut first from a best man speech?',
    answer:
      'In this order: the thank-yous that are not yours to give, the apology for being nervous, the second story, every adjective doing the work a detail should do, and any joke needing more than two sentences of setup. That list alone usually takes a five-minute draft to under three without touching anything anyone came to hear.',
  },
  {
    question: 'Does a short best man speech still need a toast?',
    answer:
      'Always. The toast is the one structurally required part — it is the reason the room is holding glasses. Cut a story, cut the jokes, cut the preamble, but turn to the couple, say one thing you believe about them, and name them both clearly at the end.',
  },
  {
    question: 'Will people think I did not put in effort if my speech is short?',
    answer:
      'The opposite, generally. Length reads as under-preparation, not over-preparation — a rambling speech looks like a first draft delivered live, while a tight one is obviously the product of cutting. Specificity is what signals effort. One vivid, clearly-chosen story proves you thought about it far more convincingly than four minutes of general warmth.',
  },
]

export const bachelorFaqs: FaqInput[] = [
  {
    question: 'How is a bachelor party speech different from a wedding speech?',
    answer:
      'It is shorter, looser, and the audience is entirely people who know the groom. You can lean harder into the roast because there are no grandparents in the room — but it still needs a sincere turn at the end. The wedding speech is a performance; this one is a toast among friends.',
  },
  {
    question: 'How long should a bachelor party toast be?',
    answer:
      'One to two minutes. People are standing, drinking, and half-listening. Get in, land one story, toast, get out.',
  },
  {
    question: 'How rude is too rude?',
    answer:
      'The test is whether the groom would be happy for this story to be repeated tomorrow. Roast his terrible dancing, his cooking, his refusal to admit he is lost — not anything involving an ex, anything genuinely humiliating, or anything he has told you in confidence.',
  },
  {
    question: 'When should I give the bachelor party speech?',
    answer:
      'Early in the evening, while everyone is still coherent. Dinner is usually the natural moment. Waiting until late means half the group has wandered off and the other half will not remember it.',
  },
]
