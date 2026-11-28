import type { Testlet } from "./types";

/**
 * Bank expansion v1.1 (approved 2026-11-28, item A5): 12 additional Listening testlets,
 * 2 more per CEFR level so each level has 4. Scripts written for INTER; rendered with
 * speech synthesis until studio recordings are approved (item A6).
 */
export const LISTENING_EXT: Testlet[] = [
  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: "L-A1-03",
    skill: "listening",
    level: "A1",
    title: "Where is the office?",
    context: "Listen to a conversation in an office building. Answer the questions.",
    script: [
      { speaker: "Visitor", voice: "f", text: "Excuse me. Where is the Human Resources office, please?" },
      { speaker: "Guard", voice: "m", text: "It's on the third floor. Take the elevator on your left." },
      { speaker: "Visitor", voice: "f", text: "Thank you. Is it room three hundred?" },
      { speaker: "Guard", voice: "m", text: "No, it's room three fifteen. Next to the kitchen." },
    ],
    questions: [
      { id: "L-A1-03-1", prompt: "Where does the woman want to go?", options: ["The Human Resources office", "The kitchen", "The elevator", "The first floor"], answer: 0, offset: -0.3 },
      { id: "L-A1-03-2", prompt: "Which floor is the office on?", options: ["First", "Third", "Second", "Fifth"], answer: 1 },
      { id: "L-A1-03-3", prompt: "What is the room number?", options: ["300", "350", "315", "513"], answer: 2, offset: 0.2 },
    ],
  },
  {
    id: "L-A1-04",
    skill: "listening",
    level: "A1",
    title: "At the café",
    context: "Listen to a customer ordering. Answer the questions.",
    script: [
      { speaker: "Waiter", voice: "m", text: "Good morning. What would you like?" },
      { speaker: "Customer", voice: "f", text: "A coffee with milk, please. And a ham sandwich." },
      { speaker: "Waiter", voice: "m", text: "Sorry, we don't have ham today. We have cheese or chicken." },
      { speaker: "Customer", voice: "f", text: "Chicken, please. How much is it?" },
      { speaker: "Waiter", voice: "m", text: "That's two hundred and fifty pesos." },
    ],
    questions: [
      { id: "L-A1-04-1", prompt: "What drink does the woman order?", options: ["Tea", "Juice", "Water", "Coffee with milk"], answer: 3, offset: -0.3 },
      { id: "L-A1-04-2", prompt: "What sandwich does she get?", options: ["Chicken", "Ham", "Cheese", "Egg"], answer: 0 },
      { id: "L-A1-04-3", prompt: "How much does she pay?", options: ["150 pesos", "250 pesos", "200 pesos", "350 pesos"], answer: 1, offset: 0.2 },
    ],
  },
  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: "L-A2-03",
    skill: "listening",
    level: "A2",
    title: "Doctor's appointment",
    context: "Listen to a phone call to a medical centre. Answer the questions.",
    script: [
      { speaker: "Receptionist", voice: "f", text: "Good morning, Central Medical Centre. How can I help you?" },
      { speaker: "Patient", voice: "m", text: "Hello. I'd like to make an appointment with Dr. Santos, please. I've had a bad cough for a week." },
      { speaker: "Receptionist", voice: "f", text: "Dr. Santos is on holiday until next Monday. Dr. Lima can see you tomorrow at nine thirty." },
      { speaker: "Patient", voice: "m", text: "Tomorrow is fine. Do I need to bring anything?" },
      { speaker: "Receptionist", voice: "f", text: "Just your ID and your insurance card. Please arrive fifteen minutes early." },
    ],
    questions: [
      { id: "L-A2-03-1", prompt: "Why does the man call?", options: ["He broke his arm", "He needs a certificate", "He has a cough", "He wants to cancel"], answer: 2, offset: -0.2 },
      { id: "L-A2-03-2", prompt: "Who will he see?", options: ["Dr. Santos tomorrow", "Dr. Santos on Monday", "Dr. Lima on Monday", "Dr. Lima tomorrow"], answer: 3 },
      { id: "L-A2-03-3", prompt: "What time should he arrive?", options: ["At 9:15", "At 9:00", "At 9:30", "At 9:45"], answer: 0, offset: 0.3 },
    ],
  },
  {
    id: "L-A2-04",
    skill: "listening",
    level: "A2",
    title: "Hotel check-in",
    context: "Listen to a guest checking in. Answer the questions.",
    script: [
      { speaker: "Receptionist", voice: "m", text: "Welcome to Hotel Costa Azul. Do you have a reservation?" },
      { speaker: "Guest", voice: "f", text: "Yes, for three nights. The name is Clark." },
      { speaker: "Receptionist", voice: "m", text: "Here it is. Room five oh two, with a sea view. Breakfast is from seven to ten in the restaurant next to the pool." },
      { speaker: "Guest", voice: "f", text: "Great. And is the Wi-Fi free?" },
      { speaker: "Receptionist", voice: "m", text: "Yes, the password is on your key card. Check-out is at twelve." },
    ],
    questions: [
      { id: "L-A2-04-1", prompt: "How long is the guest staying?", options: ["One night", "Three nights", "Two nights", "A week"], answer: 1, offset: -0.2 },
      { id: "L-A2-04-2", prompt: "Where is breakfast served?", options: ["In the room", "On the beach", "In the restaurant near the pool", "In the lobby"], answer: 2 },
      { id: "L-A2-04-3", prompt: "Where can she find the Wi-Fi password?", options: ["At reception", "In the restaurant", "On the website", "On the key card"], answer: 3, offset: 0.2 },
    ],
  },
  // ───────────────────────────── B1 ─────────────────────────────
  {
    id: "L-B1-03",
    skill: "listening",
    level: "B1",
    title: "Job interview",
    context: "Listen to part of a job interview. Answer the questions.",
    script: [
      { speaker: "Interviewer", voice: "f", text: "So, tell me why you're interested in this position." },
      { speaker: "Candidate", voice: "m", text: "Well, I've worked in sales for four years, mostly by phone. I enjoy it, but I'd like a role where I can meet clients in person and build longer relationships." },
      { speaker: "Interviewer", voice: "f", text: "This job involves quite a lot of travel. Is that a problem?" },
      { speaker: "Candidate", voice: "m", text: "Not at all. My children are older now, so it's much easier for me than it was a few years ago." },
    ],
    questions: [
      { id: "L-B1-03-1", prompt: "What is the candidate's current experience?", options: ["Four years in phone sales", "Four years travelling for work", "Two years as a manager", "Four years in customer service in person"], answer: 0, offset: -0.2 },
      { id: "L-B1-03-2", prompt: "Why does he want this job?", options: ["Better salary", "To work with clients face to face", "To stop travelling", "To work from home"], answer: 1 },
      { id: "L-B1-03-3", prompt: "Why is travelling not a problem for him now?", options: ["He likes hotels", "He has no family", "His children are older", "The company pays extra"], answer: 2, offset: 0.2 },
    ],
  },
  {
    id: "L-B1-04",
    skill: "listening",
    level: "B1",
    title: "Airport announcement",
    context: "Listen to an announcement at an airport. Answer the questions.",
    script: [
      {
        speaker: "Announcer",
        voice: "f",
        text: "Attention passengers on flight two-four-seven to New York. Due to bad weather in New York, this flight is delayed by approximately two hours. The new departure time is four fifteen p.m. Passengers will receive a meal voucher at the information desk next to gate twelve. Please keep your boarding pass, as it will be needed to collect the voucher. We apologise for the inconvenience.",
      },
    ],
    questions: [
      { id: "L-B1-04-1", prompt: "Why is the flight delayed?", options: ["A technical problem", "A late crew", "Too many passengers", "Bad weather at the destination"], answer: 3, offset: -0.2 },
      { id: "L-B1-04-2", prompt: "What will passengers get at the information desk?", options: ["A meal voucher", "A new ticket", "A hotel room", "Their luggage"], answer: 0 },
      { id: "L-B1-04-3", prompt: "What do passengers need to get it?", options: ["Their passport", "Their boarding pass", "A receipt", "Nothing"], answer: 1, offset: 0.3 },
    ],
  },
  // ───────────────────────────── B2 ─────────────────────────────
  {
    id: "L-B2-03",
    skill: "listening",
    level: "B2",
    title: "Podcast: changing habits",
    context: "Listen to part of a podcast. Answer the questions.",
    script: [
      {
        speaker: "Host",
        voice: "m",
        text: "Most of us have tried to build a new habit by relying on motivation — and most of us have watched that motivation disappear by the second week. Researchers who study behaviour suggest a different approach: instead of trying to feel more motivated, make the new behaviour easier and attach it to something you already do every day.",
      },
      {
        speaker: "Host",
        voice: "m",
        text: "For example, if you want to practise English vocabulary, don't promise yourself an hour every evening. Decide that you'll review five words while your coffee is brewing. It sounds almost too small to matter, but small, consistent actions are far more likely to survive a busy week than ambitious plans.",
      },
    ],
    questions: [
      { id: "L-B2-03-1", prompt: "What is the problem with relying on motivation?", options: ["It is too expensive", "It makes habits too easy", "It usually fades quickly", "It only works in the evening"], answer: 2, offset: -0.2 },
      { id: "L-B2-03-2", prompt: "What do researchers recommend?", options: ["Setting more ambitious goals", "Studying for an hour every evening", "Rewarding yourself with coffee", "Linking a small new behaviour to an existing routine"], answer: 3 },
      { id: "L-B2-03-3", prompt: "Why does the host say the example \"sounds almost too small to matter\"?", options: ["To anticipate doubts before explaining why it works", "To admit the idea is useless", "To suggest people should do more", "To criticise the researchers"], answer: 0, offset: 0.3 },
    ],
  },
  {
    id: "L-B2-04",
    skill: "listening",
    level: "B2",
    title: "Budget meeting",
    context: "Listen to two colleagues discussing a budget. Answer the questions.",
    script: [
      { speaker: "Andrés", voice: "m", text: "We're about fifteen percent over budget on the training programme. I think we'll have to cancel the second group." },
      { speaker: "Elena", voice: "f", text: "I'd rather not do that. The second group is the customer service team, and they're the ones who deal with international clients every day." },
      { speaker: "Andrés", voice: "m", text: "Fair point. What would you suggest instead?" },
      { speaker: "Elena", voice: "f", text: "We could move some of the sessions online. The venue is the biggest cost, and the content works just as well remotely. That alone should cover most of the difference." },
    ],
    questions: [
      { id: "L-B2-04-1", prompt: "What does Andrés initially propose?", options: ["Increasing the budget", "Cancelling one group", "Moving sessions online", "Hiring a new trainer"], answer: 1, offset: -0.2 },
      { id: "L-B2-04-2", prompt: "Why does Elena disagree?", options: ["She organised the venue", "The group has already paid", "That group is the most important for client contact", "She thinks the budget is wrong"], answer: 2 },
      { id: "L-B2-04-3", prompt: "How does Elena expect to save money?", options: ["By reducing the content", "By shortening every session", "By combining both groups", "By cutting the venue costs"], answer: 3, offset: 0.2 },
    ],
  },
  // ───────────────────────────── C1 ─────────────────────────────
  {
    id: "L-C1-03",
    skill: "listening",
    level: "C1",
    title: "Lecture: cruise tourism",
    context: "Listen to part of a lecture. Answer the questions.",
    script: [
      {
        speaker: "Lecturer",
        voice: "f",
        text: "Cruise tourism is often presented as an unambiguous gain for port cities: thousands of visitors arrive in a single morning, and the headline figures look impressive. But if we follow the money more carefully, the picture becomes less flattering. A large share of passenger spending happens on board, and onshore spending tends to concentrate in a handful of businesses close to the terminal.",
      },
      {
        speaker: "Lecturer",
        voice: "f",
        text: "None of this means ports should turn cruise lines away. It means the benefits are not automatic. Cities that have done well tend to negotiate actively — on port fees, on local sourcing of supplies, on excursions run by local operators — rather than treating every arrival as a favour they should be grateful for.",
      },
    ],
    questions: [
      { id: "L-C1-03-1", prompt: "What does the lecturer suggest about the headline figures?", options: ["They hide where the money actually goes", "They are accurate and complete", "They underestimate visitor numbers", "They are deliberately false"], answer: 0, offset: -0.2 },
      { id: "L-C1-03-2", prompt: "What is her overall position on cruise tourism?", options: ["Ports should reject it", "Its benefits depend on how cities manage it", "It always benefits local businesses", "It is less important than air travel"], answer: 1 },
      { id: "L-C1-03-3", prompt: "What do successful cities have in common?", options: ["They lower their port fees", "They build bigger terminals", "They negotiate terms actively with cruise lines", "They limit the number of ships"], answer: 2, offset: 0.3 },
    ],
  },
  {
    id: "L-C1-04",
    skill: "listening",
    level: "C1",
    title: "Interview: designing for hurricanes",
    context: "Listen to part of an interview with an architect. Answer the questions.",
    script: [
      { speaker: "Interviewer", voice: "m", text: "Is it realistic to design homes that can survive a major hurricane without becoming unaffordable?" },
      {
        speaker: "Architect",
        voice: "f",
        text: "More realistic than people assume. The most expensive failures usually start with something small — a roof that isn't properly anchored, or windows that give way and let the wind pressurise the house from inside. Fixing those details adds relatively little to the cost of construction.",
      },
      { speaker: "Interviewer", voice: "m", text: "So why isn't it standard practice?" },
      {
        speaker: "Architect",
        voice: "f",
        text: "Partly because the person paying for construction isn't always the person who'll live with the consequences, and partly because inspections are inconsistent. The knowledge exists; the incentives to apply it are what's missing.",
      },
    ],
    questions: [
      { id: "L-C1-04-1", prompt: "According to the architect, where do costly failures often begin?", options: ["In the foundations", "In poor-quality materials", "In the design phase", "In small construction details"], answer: 3, offset: -0.2 },
      { id: "L-C1-04-2", prompt: "What does she say about the cost of fixing these details?", options: ["It is relatively low", "It is prohibitive", "It doubles the price of a house", "It is paid by insurance"], answer: 0 },
      { id: "L-C1-04-3", prompt: "What does she identify as the main obstacle?", options: ["A lack of technical knowledge", "Missing incentives and inconsistent inspections", "Resistance from homeowners", "A shortage of architects"], answer: 1, offset: 0.3 },
    ],
  },
  // ───────────────────────────── C2 ─────────────────────────────
  {
    id: "L-C2-03",
    skill: "listening",
    level: "C2",
    title: "Talk: language and thought",
    context: "Listen to part of a talk. Answer the questions.",
    script: [
      {
        speaker: "Speaker",
        voice: "m",
        text: "The idea that the language we speak determines what we are able to think has enjoyed a long and somewhat disreputable career. In its strong form — that speakers of a language without a word for something cannot conceive of it — it has been thoroughly discredited. And yet the weaker claim has proved remarkably resilient.",
      },
      {
        speaker: "Speaker",
        voice: "m",
        text: "Languages do not imprison thought, but they do make certain distinctions habitual. If your grammar obliges you to mark whether you witnessed an event or merely heard about it, you will attend to the source of your information in a way that speakers of other languages need not. The influence, in other words, lies less in what we can think than in what we routinely notice.",
      },
    ],
    questions: [
      { id: "L-C2-03-1", prompt: "How does the speaker evaluate the \"strong form\" of the idea?", options: ["As largely confirmed", "As untested", "As discredited", "As the most useful version"], answer: 2, offset: -0.2 },
      { id: "L-C2-03-2", prompt: "What is the point of the grammar example?", options: ["Some languages are more precise than others", "Speakers cannot report events they did not see", "Grammar prevents certain thoughts", "Grammar can make speakers habitually attend to certain information"], answer: 3 },
      { id: "L-C2-03-3", prompt: "Which statement best summarises the speaker's conclusion?", options: ["Language shapes what we tend to notice rather than what we can think", "Language limits what we can think", "Language and thought are unrelated", "Only vocabulary influences thought"], answer: 0, offset: 0.3 },
    ],
  },
  {
    id: "L-C2-04",
    skill: "listening",
    level: "C2",
    title: "Debate: AI in the classroom",
    context: "Listen to part of a debate. Answer the questions.",
    script: [
      {
        speaker: "Speaker A",
        voice: "f",
        text: "My concern isn't that students will use these tools to cheat — they always found ways to do that. It's that the effort we're allowing them to skip is precisely the effort through which understanding is formed. A draft that writes itself teaches you nothing about how to think through a problem.",
      },
      {
        speaker: "Speaker B",
        voice: "m",
        text: "I'd accept that, but with a caveat. The same argument was made about calculators, and what actually happened is that we stopped assessing arithmetic and started assessing reasoning. The question isn't whether to permit the tools, but whether we're willing to redesign assessment around what they can't do — and that, frankly, is a much less comfortable conversation for institutions.",
      },
    ],
    questions: [
      { id: "L-C2-04-1", prompt: "What is Speaker A's main concern?", options: ["Students will cheat more often", "Students may skip the effort that builds understanding", "Teachers will lose their jobs", "The tools are inaccurate"], answer: 1, offset: -0.2 },
      { id: "L-C2-04-2", prompt: "Why does Speaker B mention calculators?", options: ["To show that new tools should be banned", "To prove that calculators harmed learning", "To argue that assessment adapted to a new tool before", "To change the subject"], answer: 2 },
      { id: "L-C2-04-3", prompt: "Why does Speaker B call the conversation \"less comfortable\" for institutions?", options: ["It is too technical", "Students disagree with it", "It costs nothing", "It requires them to change how they assess"], answer: 3, offset: 0.3 },
    ],
  },
];
