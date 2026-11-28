import type { Testlet } from "./types";

/**
 * Bank expansion v1.1 (approved 2026-11-28, item A5): 12 additional Reading testlets,
 * 2 more per CEFR level so each level has 4. Original texts written for INTER.
 * Difficulty = level centre + offset (expert-set; to be recalibrated with data, item A4).
 */
export const READING_EXT: Testlet[] = [
  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: "R-A1-03",
    skill: "reading",
    level: "A1",
    title: "New English class",
    context: "Read the notice and answer the questions.",
    passage:
      "ENGLISH FOR WORK — BEGINNERS\n\nClasses start on Monday, March 3.\nDays: Monday and Wednesday\nTime: 6:00 p.m. to 7:30 p.m.\nPlace: Room 4, second floor\n\nBring a notebook and a pen. The book is free. For more information, write to the teacher, Ms. Reyes, at the front desk.",
    questions: [
      { id: "R-A1-03-1", prompt: "How many days a week is the class?", options: ["Two", "One", "Three", "Five"], answer: 0, offset: -0.3 },
      { id: "R-A1-03-2", prompt: "What do students need to bring?", options: ["A book", "A notebook and a pen", "A computer", "Money for the book"], answer: 1 },
      { id: "R-A1-03-3", prompt: "Where can students get more information?", options: ["In Room 4", "On the website", "At the front desk", "On the second floor"], answer: 2, offset: 0.2 },
    ],
  },
  {
    id: "R-A1-04",
    skill: "reading",
    level: "A1",
    title: "Supermarket offer",
    context: "Read the advertisement and answer the questions.",
    passage:
      "FRESH MARKET — THIS WEEK ONLY\n\nBananas: RD$40 a kilo\nRice (5 lb): RD$210\nOrange juice: buy one, get one free\n\nOpen every day from 7:00 a.m. to 10:00 p.m.\nFree delivery for orders over RD$1,500.",
    questions: [
      { id: "R-A1-04-1", prompt: "What is free with orange juice?", options: ["Bananas", "Delivery", "Rice", "Another orange juice"], answer: 3, offset: -0.2 },
      { id: "R-A1-04-2", prompt: "When does the supermarket close?", options: ["At 10:00 p.m.", "At 7:00 a.m.", "At 7:00 p.m.", "It never closes"], answer: 0 },
      { id: "R-A1-04-3", prompt: "Who gets free delivery?", options: ["Everyone", "People who spend more than RD$1,500", "People who buy rice", "People who come in the morning"], answer: 1, offset: 0.3 },
    ],
  },
  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: "R-A2-03",
    skill: "reading",
    level: "A2",
    title: "Apartment for rent",
    context: "Read the advertisement and answer the questions.",
    passage:
      "APARTMENT FOR RENT — SANTIAGO, LOS JARDINES\n\nTwo bedrooms, one bathroom, small balcony. The kitchen is new and the building has a parking space and a 24-hour security guard. It is ten minutes from the university by bus.\n\nRent: RD$28,000 a month, electricity not included. No pets, please. Available from June 1. To visit, call Mr. Peña after 5 p.m. on weekdays.",
    questions: [
      { id: "R-A2-03-1", prompt: "What does the rent NOT include?", options: ["Parking", "Security", "Electricity", "The balcony"], answer: 2, offset: -0.2 },
      { id: "R-A2-03-2", prompt: "Who would probably NOT be able to rent this apartment?", options: ["A student", "A couple with a car", "Someone who works at the university", "A family with a dog"], answer: 3, offset: 0.2 },
      { id: "R-A2-03-3", prompt: "When can you call Mr. Peña?", options: ["On weekday evenings", "On Saturday morning", "Any time", "Before 5 p.m."], answer: 0 },
    ],
  },
  {
    id: "R-A2-04",
    skill: "reading",
    level: "A2",
    title: "New ID cards",
    context: "Read the message from Human Resources and answer the questions.",
    passage:
      "Hello everyone,\n\nFrom next month, all employees need a new ID card to enter the building. The old cards will stop working on July 1. To get your new card, please go to the Human Resources office on the ground floor between 9 a.m. and 12 p.m. Bring your old card and a document with your photo. It takes about ten minutes. If you work at night, you can ask your supervisor for a special appointment.\n\nThank you,\nHuman Resources",
    questions: [
      { id: "R-A2-04-1", prompt: "Why do employees need a new card?", options: ["They lost the old one", "The old cards will not work after July 1", "They changed offices", "The photos are old"], answer: 1 },
      { id: "R-A2-04-2", prompt: "What must employees take to the office?", options: ["Only a photo", "A letter from their supervisor", "Their old card and a photo document", "Ten minutes of free time"], answer: 2, offset: -0.2 },
      { id: "R-A2-04-3", prompt: "What can night workers do?", options: ["Keep their old card", "Go to the office at night", "Send their documents by email", "Ask for a special appointment"], answer: 3, offset: 0.3 },
    ],
  },
  // ───────────────────────────── B1 ─────────────────────────────
  {
    id: "R-B1-03",
    skill: "reading",
    level: "B1",
    title: "Better online meetings",
    context: "Read the article and answer the questions.",
    passage:
      "Online meetings have become part of everyday work, but many people find them more tiring than face-to-face conversations. One reason is that we look at our own image on the screen for long periods, which makes us more self-conscious. Another is that small delays in the connection make it harder to know when to speak.\n\nCommunication coach Laura Méndez suggests a few simple changes. \"Hide your own video after checking it at the start,\" she says. \"Agree on a short agenda, and give each person a clear moment to speak. And if a meeting has no clear purpose, it should probably be an email.\"",
    questions: [
      { id: "R-B1-03-1", prompt: "According to the article, why are online meetings tiring?", options: ["People watch themselves and connections cause delays", "They are always longer", "The equipment is uncomfortable", "People cannot hear well"], answer: 0 },
      { id: "R-B1-03-2", prompt: "What does Laura Méndez suggest about your own video?", options: ["Keep it on all the time", "Check it and then hide it", "Never turn it on", "Make it larger"], answer: 1, offset: -0.2 },
      { id: "R-B1-03-3", prompt: "What does she mean by the last sentence?", options: ["Emails are better than meetings", "Every meeting needs an email first", "Meetings without a goal are unnecessary", "Agendas should be sent by email"], answer: 2, offset: 0.3 },
    ],
  },
  {
    id: "R-B1-04",
    skill: "reading",
    level: "B1",
    title: "A hotel's reply",
    context: "Read the reply to a guest's complaint and answer the questions.",
    passage:
      "Dear Mr. Lawson,\n\nThank you for taking the time to write to us about your stay last weekend. I am sorry that the air conditioning in your room did not work properly on your first night, and that you had to wait so long for a technician.\n\nWe have checked the system in all the rooms on your floor, and we are also training our night staff to deal with these situations more quickly. As a gesture of apology, we would like to offer you a free night on your next visit. Please use the code below when you book.\n\nKind regards,\nPatricia Gómez\nGuest Relations Manager",
    questions: [
      { id: "R-B1-04-1", prompt: "What was the guest's complaint about?", options: ["The noise at night", "The price of the room", "The staff at reception", "The air conditioning and the slow response"], answer: 3, offset: -0.2 },
      { id: "R-B1-04-2", prompt: "What has the hotel done since the complaint?", options: ["Checked the system on that floor and trained night staff", "Changed all the air conditioners in the hotel", "Given the guest his money back", "Moved the guest to another floor"], answer: 0 },
      { id: "R-B1-04-3", prompt: "What is the purpose of the code?", options: ["To enter the room", "To get a free night on a future stay", "To contact the manager", "To complain online"], answer: 1, offset: 0.2 },
    ],
  },
  // ───────────────────────────── B2 ─────────────────────────────
  {
    id: "R-B2-03",
    skill: "reading",
    level: "B2",
    title: "Cooler cities",
    context: "Read the article and answer the questions.",
    passage:
      "On a summer afternoon, a street lined with concrete and asphalt can be several degrees hotter than a nearby park. This \"urban heat island\" effect is becoming a serious concern for Caribbean cities, where rising temperatures already put pressure on electricity grids and public health.\n\nPlanting trees is the most popular response, and with good reason: shade and evaporation can cool a street noticeably. However, urban planners warn that trees alone are not a complete solution. Without changes to building materials — such as lighter-coloured roofs that reflect sunlight — and better protection for existing green areas, new trees may simply compensate for the ones lost to construction elsewhere.",
    questions: [
      { id: "R-B2-03-1", prompt: "What is the \"urban heat island\" effect?", options: ["Islands being hotter than continents", "Parks becoming warmer in summer", "Built-up areas being hotter than green areas", "Electricity grids producing heat"], answer: 2, offset: -0.2 },
      { id: "R-B2-03-2", prompt: "Why do planners say trees are \"not a complete solution\"?", options: ["Trees need too much water", "Trees make streets darker", "People prefer air conditioning", "Other measures are also needed, or the benefit may be cancelled out"], answer: 3 },
      { id: "R-B2-03-3", prompt: "Lighter-coloured roofs are mentioned as an example of…", options: ["a change in building materials", "a way to protect parks", "a cause of the heat island effect", "a cheaper alternative to trees"], answer: 0, offset: 0.2 },
    ],
  },
  {
    id: "R-B2-04",
    skill: "reading",
    level: "B2",
    title: "Chatbots in customer service",
    context: "Read the report extract and answer the questions.",
    passage:
      "Since introducing a chatbot on its website, the bank has seen the number of calls to its contact centre fall by almost a third. Most of the questions now handled automatically are routine ones: opening hours, card activation, account balances.\n\nCustomer satisfaction, however, tells a more complicated story. Scores improved for simple requests but dropped sharply when customers had a problem that did not fit a standard category, such as a disputed charge. In those cases, many users reported being sent in circles before reaching a human agent. The report recommends that the chatbot recognise frustration earlier and transfer the conversation, rather than trying to solve every problem itself.",
    questions: [
      { id: "R-B2-04-1", prompt: "What kind of requests does the chatbot handle well?", options: ["Complex complaints", "Routine questions", "Disputed charges", "Requests from new customers"], answer: 1, offset: -0.2 },
      { id: "R-B2-04-2", prompt: "Why does the writer say satisfaction \"tells a more complicated story\"?", options: ["Customers did not answer the survey", "Calls increased after the chatbot", "Satisfaction rose in some cases and fell in others", "Satisfaction was difficult to measure"], answer: 2 },
      { id: "R-B2-04-3", prompt: "What does the report recommend?", options: ["Removing the chatbot", "Adding more standard categories", "Hiring fewer agents", "Passing difficult cases to a person sooner"], answer: 3, offset: 0.3 },
    ],
  },
  // ───────────────────────────── C1 ─────────────────────────────
  {
    id: "R-C1-03",
    skill: "reading",
    level: "C1",
    title: "Speaking with an accent",
    context: "Read the essay extract and answer the questions.",
    passage:
      "Adult learners of English often describe their accent as something to be eliminated, as though intelligibility and native-likeness were the same thing. They are not. Research on international communication suggests that listeners struggle far more with misplaced word stress or unclear sentence rhythm than with the vowel colour that marks a speaker's origin.\n\nThis matters because the pursuit of a \"perfect\" accent consumes time that could be spent on features that genuinely affect understanding, and because it quietly reinforces the idea that some speakers are more legitimate than others. A professional who presents fluently in a clearly Dominican English is not communicating less effectively than one who sounds like a news presenter — and may, in many international settings, be easier to follow.",
    questions: [
      { id: "R-C1-03-1", prompt: "What distinction does the writer make in the first paragraph?", options: ["Between being understood and sounding native", "Between learners and teachers", "Between vowels and consonants", "Between British and American English"], answer: 0, offset: -0.2 },
      { id: "R-C1-03-2", prompt: "According to the research mentioned, what causes most difficulty for listeners?", options: ["Regional vowel sounds", "Stress and rhythm problems", "Speaking too slowly", "Using formal vocabulary"], answer: 1 },
      { id: "R-C1-03-3", prompt: "What is the writer's attitude towards the \"perfect accent\" goal?", options: ["Supportive, as it builds confidence", "Neutral, as it depends on the learner", "Critical, as it is costly and reinforces bias", "Enthusiastic, as it helps in international settings"], answer: 2, offset: 0.3 },
    ],
  },
  {
    id: "R-C1-04",
    skill: "reading",
    level: "C1",
    title: "After the storm",
    context: "Read the opinion piece and answer the questions.",
    passage:
      "Every hurricane season produces the same ritual: emergency funds are released, roofs are replaced and bridges are repaired, and within a year the conversation moves on. What rarely follows is the less visible work of asking why the same communities suffer the most damage storm after storm.\n\nRebuilding exactly what was there before has an obvious appeal — it is fast, familiar and politically uncontroversial. But it also locks in the vulnerabilities that turned a natural hazard into a disaster: homes on unstable slopes, drainage designed for a climate that no longer exists, supply routes with no alternative. \"Building back better\" has become a slogan; making it a budget line, with standards that are actually enforced, remains the harder task.",
    questions: [
      { id: "R-C1-04-1", prompt: "What \"ritual\" does the writer describe?", options: ["Preparing for storms in advance", "Moving communities to safer areas", "Holding public debates after storms", "Repairing damage and then losing interest"], answer: 3, offset: -0.2 },
      { id: "R-C1-04-2", prompt: "Why does the writer criticise rebuilding \"exactly what was there before\"?", options: ["It preserves the conditions that caused the damage", "It is too slow and expensive", "It is unpopular with politicians", "It ignores international aid"], answer: 0 },
      { id: "R-C1-04-3", prompt: "What does the final sentence imply?", options: ["The slogan is unnecessary", "Good intentions must become funded, enforced policy", "Standards are already enforced", "Budgets should be reduced"], answer: 1, offset: 0.3 },
    ],
  },
  // ───────────────────────────── C2 ─────────────────────────────
  {
    id: "R-C2-03",
    skill: "reading",
    level: "C2",
    title: "On nostalgia",
    context: "Read the extract and answer the questions.",
    passage:
      "Nostalgia was once classified as a disease — a debilitating longing for home diagnosed among soldiers and emigrants. Its modern rehabilitation as a benign, even therapeutic, emotion owes much to research showing that recalling cherished memories can bolster a sense of continuity and meaning. Yet the clinical history is worth remembering, for nostalgia has never been merely private.\n\nCollective nostalgia is a potent political resource precisely because it is selective: it offers a past purged of its inconveniences, against which the present can only appear diminished. The difficulty is not that such longing is false — the warmth it evokes may be entirely genuine — but that it substitutes a mood for an argument. To ask \"better for whom?\" is to break the spell, which is perhaps why the question is so seldom welcomed.",
    questions: [
      { id: "R-C2-03-1", prompt: "Why does the writer say the clinical history is \"worth remembering\"?", options: ["Nostalgia is still a recognised illness", "Soldiers continue to suffer from it", "It reminds us that nostalgia has effects beyond the individual", "Modern research has been disproved"], answer: 2, offset: -0.1 },
      { id: "R-C2-03-2", prompt: "According to the writer, what makes collective nostalgia politically powerful?", options: ["Its historical accuracy", "Its basis in scientific research", "Its popularity among emigrants", "Its selective, idealised version of the past"], answer: 3 },
      { id: "R-C2-03-3", prompt: "What is meant by \"it substitutes a mood for an argument\"?", options: ["It replaces reasoning with feeling", "It makes debates more emotional but more honest", "It encourages people to argue", "It shows that feelings are always false"], answer: 0, offset: 0.3 },
    ],
  },
  {
    id: "R-C2-04",
    skill: "reading",
    level: "C2",
    title: "The limits of merit",
    context: "Read the extract and answer the questions.",
    passage:
      "Few principles command such broad assent as the idea that positions should be awarded on merit. Its appeal lies in its apparent fairness: who could object to rewarding effort and ability? The objection, when it comes, is not to merit as such but to the confidence with which we believe we can measure it. Talent is real, but the conditions under which it becomes visible — a quiet place to study, a teacher who notices, a network that opens doors — are distributed with conspicuous unevenness.\n\nA system that ignores this does not abolish privilege; it launders it, converting inherited advantage into apparently earned distinction. The successful, persuaded that their position reflects their worth alone, may then feel entitled to it in a way that the beneficiaries of openly inherited rank never quite could.",
    questions: [
      { id: "R-C2-04-1", prompt: "What does the writer object to?", options: ["The concept of rewarding merit", "Overconfidence in our ability to measure merit fairly", "Rewarding effort over talent", "The existence of talent"], answer: 1, offset: -0.2 },
      { id: "R-C2-04-2", prompt: "\"It launders it\" suggests that such a system…", options: ["eliminates inherited advantages", "punishes the privileged", "makes inherited advantage look legitimately earned", "exposes hidden privileges"], answer: 2 },
      { id: "R-C2-04-3", prompt: "What paradox is suggested in the final sentence?", options: ["Those who inherit rank feel more entitled than those who earn it", "Merit-based systems produce less success", "Inherited rank is fairer than merit", "A belief in merit can make the successful feel more entitled than openly privileged groups"], answer: 3, offset: 0.3 },
    ],
  },
];
