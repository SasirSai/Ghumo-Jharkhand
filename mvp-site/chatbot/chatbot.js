let knowledgeBase = [];

fetch("chatbot/jharkhand_faqs.json")
  .then(res => res.json())
  .then(data => knowledgeBase = data);

function detectLanguage(text) {
  return /[\u0900-\u097F]/.test(text) ? "hi" : "en";
}

function findBestMatch(userMsg) {
  const lang = detectLanguage(userMsg);
  userMsg = userMsg.toLowerCase();

  let bestAnswer = null;
  let highestScore = 0;

  for (const entry of knowledgeBase) {
    const q = lang === "hi" ? entry.question_hi.toLowerCase() : entry.question_en.toLowerCase();
    const a = lang === "hi" ? entry.answer_hi : entry.answer_en;

    let score = similarity(userMsg, q);
    if (score > highestScore) {
      highestScore = score;
      bestAnswer = a;
    }
  }

  return highestScore > 0.3 ? bestAnswer : 
    (lang === "hi" ? "माफ़ करें, मुझे इसका उत्तर नहीं पता। कृपया किसी अन्य प्रश्न का प्रयास करें।" :
                      "Sorry, I don't know that yet. Try asking about places, food, or transport.");
}

function similarity(str1, str2) {
  let words1 = str1.split(" ");
  let words2 = str2.split(" ");
  let matches = words1.filter(word => words2.includes(word)).length;
  return matches / Math.max(words1.length, words2.length);
}

function botReply(userMsg) {
  const reply = findBestMatch(userMsg);
  addMessage("Bot", reply);
}
