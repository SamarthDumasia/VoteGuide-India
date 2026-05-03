// VoteGuide India - Main Application Logic
let currentLang = 'en';

function t(obj) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[currentLang] || obj['en'] || '';
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  renderHowToVote();
  renderMyths();
  renderFAQ();
  renderChat();
  setupNav();
  setupPersonalization();
  setupScrollAnimations();
});

// ===== NAV =====
function setupNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Active nav on scroll
  const sections = document.querySelectorAll('.section, .hero');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + h) {
        document.querySelectorAll('.nav-links a').forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  });
}

// ===== LANGUAGE =====
function toggleLang() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  document.getElementById('langBtn').textContent = currentLang === 'en' ? '🇮🇳 हिंदी' : '🇮🇳 English';
  renderTimeline();
  renderHowToVote();
  renderMyths();
  renderFAQ();

  // Update static text
  document.querySelectorAll('[data-en]').forEach(el => {
    el.textContent = el.getAttribute('data-' + currentLang) || el.getAttribute('data-en');
  });

  // Update chat suggestions
  const sugContainer = document.getElementById('chatSuggestions');
  if (sugContainer) {
    sugContainer.innerHTML = ELECTION_DATA.chatResponses.suggestions[currentLang]
      .map(s => `<button class="suggestion-chip" onclick="sendSuggestion(this)">${s}</button>`).join('');
  }
}

// ===== TIMELINE =====
function renderTimeline() {
  const c = document.getElementById('timelineContainer');
  if (!c) return;
  c.innerHTML = ELECTION_DATA.timeline.map((item, i) => `
    <div class="timeline-item fade-in" onclick="toggleDetails(this)" style="transition-delay:${i*0.1}s">
      <div class="timeline-dot">${item.icon}</div>
      <div class="timeline-card">
        <h3>${item.icon} ${t(item.title)}</h3>
        <p>${t(item.desc)}</p>
        <div class="timeline-details" id="td-${item.id}">
          <ul>${t(item.details).map(d => `<li>${d}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `).join('');
  refreshAnimations();
}

function toggleDetails(el) {
  const details = el.querySelector('.timeline-details');
  details.classList.toggle('open');
}

// ===== HOW TO VOTE =====
function renderHowToVote() {
  const c = document.getElementById('stepperContainer');
  if (!c) return;
  c.innerHTML = ELECTION_DATA.howToVote.map((s, i) => `
    <div class="step-card fade-in" style="transition-delay:${i*0.08}s">
      <div class="step-number">${s.icon}</div>
      <div class="step-content">
        <h3>Step ${s.step}: ${t(s.title)}</h3>
        <p>${t(s.desc)}</p>
      </div>
    </div>
  `).join('');
  refreshAnimations();
}

// ===== MYTHS =====
function renderMyths() {
  const c = document.getElementById('mythsGrid');
  if (!c) return;
  c.innerHTML = ELECTION_DATA.myths.map((m, i) => `
    <div class="myth-card fade-in" style="transition-delay:${i*0.08}s">
      <div style="font-size:1.8rem;margin-bottom:0.8rem">${m.icon}</div>
      <div class="myth-label myth">❌ Myth</div>
      <h4>${t(m.myth)}</h4>
      <div class="myth-label fact" style="margin-top:1rem">✅ Fact</div>
      <p>${t(m.fact)}</p>
    </div>
  `).join('');
  refreshAnimations();
}

// ===== FAQ =====
function renderFAQ() {
  const c = document.getElementById('faqList');
  if (!c) return;
  c.innerHTML = ELECTION_DATA.faq.map(f => `
    <div class="faq-item">
      <div class="faq-question" onclick="this.parentElement.classList.toggle('open')">
        <span>${t(f.q)}</span>
        <span class="arrow">▼</span>
      </div>
      <div class="faq-answer"><p>${t(f.a)}</p></div>
    </div>
  `).join('');
}

// ===== CHATBOT =====
function renderChat() {
  const msgs = document.getElementById('chatMessages');
  if (!msgs) return;
  addBotMessage(t(ELECTION_DATA.chatResponses.greetings));
}

function addBotMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg bot';
  div.innerHTML = text.replace(/\n/g, '<br>');
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addUserMessage(text) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg user';
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addUserMessage(text);
  input.value = '';
  setTimeout(() => processQuery(text), 400);
}

function sendSuggestion(el) {
  const text = el.textContent;
  addUserMessage(text);
  setTimeout(() => processQuery(text), 400);
}

function processQuery(query) {
  const q = query.toLowerCase();

  // Check FAQ matches
  for (const f of ELECTION_DATA.faq) {
    const question = t(f.q).toLowerCase();
    const keywords = question.split(/\s+/);
    const matchCount = keywords.filter(k => k.length > 3 && q.includes(k)).length;
    if (matchCount >= 2 || q.includes('evm') && question.includes('evm') ||
        q.includes('vvpat') && question.includes('vvpat')) {
      addBotMessage(t(f.a));
      return;
    }
  }

  // Keyword-based responses
  if (q.includes('vote') && (q.includes('how') || q.includes('kaise') || q.includes('step'))) {
    const steps = ELECTION_DATA.howToVote.map(s => `${s.icon} <b>${t(s.title)}</b>`).join('<br>');
    addBotMessage(`Here's how to vote:<br><br>${steps}<br><br>Scroll to the "How to Vote" section for details! 👆`);
  } else if (q.includes('timeline') || q.includes('process') || q.includes('election') && q.includes('step')) {
    const stages = ELECTION_DATA.timeline.map(s => `${s.icon} ${t(s.title)}`).join('<br>');
    addBotMessage(`The election process has 6 stages:<br><br>${stages}<br><br>Click any stage in the timeline above for details!`);
  } else if (q.includes('eligible') || q.includes('can i vote') || q.includes('age') || q.includes('who can')) {
    addBotMessage('To be eligible to vote in India:<br><br>✅ You must be an Indian citizen<br>✅ You must be 18+ years old<br>✅ You must be registered in the electoral roll<br><br>Register at <b>nvsp.in</b> or through the Voter Helpline App.');
  } else if (q.includes('myth') || q.includes('fake') || q.includes('hack') || q.includes('tamper')) {
    addBotMessage('Great question! Check out our Myths vs Facts section below. EVMs are standalone machines with NO internet connectivity and use one-time programmable chips. They cannot be hacked or tampered with remotely. 🔒');
  } else if (q.includes('first time') || q.includes('new voter') || q.includes('pehli baar')) {
    addBotMessage('Welcome, first-time voter! 🎉<br><br>Here\'s your checklist:<br>1️⃣ Register at nvsp.in (Form 6)<br>2️⃣ Get your Voter ID (EPIC)<br>3️⃣ Find your polling booth<br>4️⃣ Carry valid ID on election day<br>5️⃣ Vote on EVM & verify on VVPAT<br><br>It\'s simple and your vote matters! 🗳️');
  } else if (q.includes('nota')) {
    addBotMessage('NOTA (None of the Above) is an option on the EVM allowing voters to reject all candidates. However, even if NOTA gets the most votes, the candidate with the highest valid votes still wins. NOTA is a form of protest, not a mechanism for re-election.');
  } else if (q.includes('register') || q.includes('enroll') || q.includes('sign up')) {
    addBotMessage('To register as a voter:<br><br>📱 Online: Visit <b>nvsp.in</b> → Click "New Voter Registration" → Fill Form 6<br>📲 App: Download "Voter Helpline" app<br>🏢 Offline: Visit your nearest Electoral Registration Office<br><br>Documents needed: Age proof, address proof, passport photo.');
  } else {
    addBotMessage("I understand you're asking about: \"" + query + "\". I can help with topics like:<br><br>🗳️ How to vote<br>📊 Election timeline<br>🔍 EVM & VVPAT<br>📝 Voter registration<br>❌ Election myths<br><br>Try asking one of these topics!");
  }
}

// ===== PERSONALIZATION =====
function setupPersonalization() {
  // handled inline via onclick
}

function selectPersona(type) {
  const result = document.getElementById('personaResult');
  const content = document.getElementById('personaContent');
  let html = '';

  if (type === 'first') {
    html = `<h3>🌟 ${currentLang==='hi'?'पहली बार मतदाता गाइड':'First-Time Voter Guide'}</h3><ul>
      <li>${currentLang==='hi'?'nvsp.in पर पंजीकरण करें':'Register at nvsp.in (Form 6)'}</li>
      <li>${currentLang==='hi'?'वोटर ID (EPIC) प्राप्त करें':'Get your Voter ID (EPIC card)'}</li>
      <li>${currentLang==='hi'?'अपना मतदान केंद्र खोजें':'Find your polling station on Voter Helpline App'}</li>
      <li>${currentLang==='hi'?'चुनाव के दिन ID साथ ले जाएं':'Carry valid photo ID on election day'}</li>
      <li>${currentLang==='hi'?'EVM पर बटन दबाकर वोट करें':'Press button next to your candidate on EVM'}</li>
      <li>${currentLang==='hi'?'VVPAT पर अपना वोट सत्यापित करें':'Verify your vote on VVPAT slip (7 seconds)'}</li></ul>`;
  } else if (type === 'noid') {
    html = `<h3>🪪 ${currentLang==='hi'?'वोटर ID नहीं है?':'No Voter ID? Here\'s What To Do'}</h3><ul>
      <li>${currentLang==='hi'?'nvsp.in पर फॉर्म 6 भरें':'Visit nvsp.in and fill Form 6 online'}</li>
      <li>${currentLang==='hi'?'आधार, पासपोर्ट फोटो अपलोड करें':'Upload Aadhaar, passport photo, and address proof'}</li>
      <li>${currentLang==='hi'?'BLO आपके घर आकर सत्यापन करेगा':'BLO (Booth Level Officer) will visit for verification'}</li>
      <li>${currentLang==='hi'?'15-30 दिन में EPIC मिलेगा':'EPIC card delivered in 15-30 days'}</li>
      <li>${currentLang==='hi'?'तब तक 12 अन्य ID से वोट कर सकते हैं':'Meanwhile, 12 other photo IDs are accepted for voting'}</li></ul>`;
  } else {
    html = `<h3>🧠 ${currentLang==='hi'?'अनुभवी मतदाता':'Experienced Voter Tips'}</h3><ul>
      <li>${currentLang==='hi'?'अपना विवरण nvsp.in पर अपडेट करें':'Update your details at nvsp.in if address changed'}</li>
      <li>${currentLang==='hi'?'VVPAT सत्यापन प्रक्रिया जानें':'Learn about the enhanced VVPAT verification process'}</li>
      <li>${currentLang==='hi'?'दूसरों को वोट करने के लिए प्रोत्साहित करें':'Encourage others to vote — spread awareness'}</li>
      <li>${currentLang==='hi'?'अपने उम्मीदवारों की जानकारी जांचें':'Check candidate affidavits on ECI website'}</li>
      <li>${currentLang==='hi'?'मतदान दिवस पर सवैतनिक अवकाश का उपयोग करें':'Use your paid holiday right on polling day'}</li></ul>`;
  }

  content.innerHTML = html;
  result.classList.add('show');
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
  refreshAnimations();
}

function refreshAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// Enter key for chat
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.activeElement?.id === 'chatInput') sendMessage();
});
