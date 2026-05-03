// VoteGuide India - Election Data & Knowledge Base
const ELECTION_DATA = {
  timeline: [
    {
      id: 'announcement',
      icon: '📢',
      title: { en: 'Election Announcement', hi: 'चुनाव घोषणा' },
      desc: {
        en: 'The Election Commission of India announces the election schedule, including dates for nominations, campaigning, and polling.',
        hi: 'भारत निर्वाचन आयोग चुनाव कार्यक्रम की घोषणा करता है, जिसमें नामांकन, प्रचार और मतदान की तिथियां शामिल होती हैं।'
      },
      details: {
        en: [
          'ECI holds a press conference to announce dates',
          'Model Code of Conduct comes into effect immediately',
          'All political parties must follow strict guidelines',
          'Government cannot announce new schemes or policies',
          'Election schedule includes multiple phases for large states'
        ],
        hi: [
          'ECI तारीखों की घोषणा के लिए प्रेस कॉन्फ्रेंस करता है',
          'आदर्श आचार संहिता तुरंत लागू हो जाती है',
          'सभी राजनीतिक दलों को सख्त दिशानिर्देशों का पालन करना होता है',
          'सरकार नई योजनाओं या नीतियों की घोषणा नहीं कर सकती',
          'बड़े राज्यों के लिए चुनाव कार्यक्रम में कई चरण शामिल होते हैं'
        ]
      }
    },
    {
      id: 'notification',
      icon: '📋',
      title: { en: 'Notification & Nominations', hi: 'अधिसूचना और नामांकन' },
      desc: {
        en: 'Formal election notification is issued. Candidates file nominations, which are then scrutinized by the Returning Officer.',
        hi: 'औपचारिक चुनाव अधिसूचना जारी की जाती है। उम्मीदवार नामांकन दाखिल करते हैं, जिसकी जांच रिटर्निंग ऑफिसर द्वारा की जाती है।'
      },
      details: {
        en: [
          'Gazette notification is published for each constituency',
          'Candidates file nomination papers with required documents',
          'Security deposit must be paid (₹25,000 for general, ₹12,500 for SC/ST)',
          'Scrutiny of nominations by Returning Officer',
          'Last date for withdrawal of candidature',
          'Final list of contesting candidates published'
        ],
        hi: [
          'प्रत्येक निर्वाचन क्षेत्र के लिए राजपत्र अधिसूचना प्रकाशित',
          'उम्मीदवार आवश्यक दस्तावेजों के साथ नामांकन पत्र दाखिल करते हैं',
          'जमानत राशि जमा करनी होती है (सामान्य ₹25,000, SC/ST ₹12,500)',
          'रिटर्निंग ऑफिसर द्वारा नामांकन की जांच',
          'उम्मीदवारी वापस लेने की अंतिम तिथि',
          'प्रतिस्पर्धी उम्मीदवारों की अंतिम सूची प्रकाशित'
        ]
      }
    },
    {
      id: 'campaigning',
      icon: '🎤',
      title: { en: 'Campaigning', hi: 'चुनाव प्रचार' },
      desc: {
        en: 'Political parties and candidates campaign to win votes. The Model Code of Conduct regulates campaign activities.',
        hi: 'राजनीतिक दल और उम्मीदवार वोट जीतने के लिए प्रचार करते हैं। आदर्श आचार संहिता प्रचार गतिविधियों को नियंत्रित करती है।'
      },
      details: {
        en: [
          'Rallies, roadshows, and public meetings are organized',
          'Door-to-door canvassing by party workers',
          'Media advertisements (TV, print, social media)',
          'Campaigning must stop 48 hours before polling ("silence period")',
          'No use of government resources for campaigning',
          'Expenditure limits enforced by ECI'
        ],
        hi: [
          'रैलियां, रोड शो और सार्वजनिक सभाएं आयोजित की जाती हैं',
          'पार्टी कार्यकर्ताओं द्वारा घर-घर प्रचार',
          'मीडिया विज्ञापन (टीवी, प्रिंट, सोशल मीडिया)',
          'मतदान से 48 घंटे पहले प्रचार बंद करना होता है ("मौन अवधि")',
          'प्रचार के लिए सरकारी संसाधनों का उपयोग नहीं',
          'ECI द्वारा खर्च सीमा लागू'
        ]
      }
    },
    {
      id: 'polling',
      icon: '🗳️',
      title: { en: 'Polling Day', hi: 'मतदान दिवस' },
      desc: {
        en: 'Voters cast their votes using Electronic Voting Machines (EVMs) at designated polling stations.',
        hi: 'मतदाता निर्धारित मतदान केंद्रों पर इलेक्ट्रॉनिक वोटिंग मशीन (EVM) का उपयोग करके अपना वोट डालते हैं।'
      },
      details: {
        en: [
          'Polling stations open from 7 AM to 6 PM (may vary)',
          'Voter identity verified using Voter ID or approved documents',
          'Indelible ink applied on left index finger',
          'Vote cast on EVM by pressing button next to candidate',
          'VVPAT slip shows your vote for 7 seconds for verification',
          'Anyone in queue by 6 PM is allowed to vote',
          'Paid holiday for all employees on polling day'
        ],
        hi: [
          'मतदान केंद्र सुबह 7 बजे से शाम 6 बजे तक खुले रहते हैं',
          'वोटर ID या अनुमोदित दस्तावेजों से पहचान सत्यापित',
          'बाएं तर्जनी पर अमिट स्याही लगाई जाती है',
          'उम्मीदवार के बगल में बटन दबाकर EVM पर वोट',
          'VVPAT पर्ची 7 सेकंड तक आपका वोट दिखाती है',
          'शाम 6 बजे तक कतार में खड़े सभी को वोट देने दिया जाता है',
          'मतदान दिवस पर सभी कर्मचारियों को सवैतनिक अवकाश'
        ]
      }
    },
    {
      id: 'counting',
      icon: '📊',
      title: { en: 'Counting & Results', hi: 'मतगणना और परिणाम' },
      desc: {
        en: 'Votes are counted under strict supervision. The candidate with the most votes in each constituency wins (First-Past-The-Post).',
        hi: 'कड़ी निगरानी में वोटों की गिनती होती है। प्रत्येक निर्वाचन क्षेत्र में सबसे अधिक वोट पाने वाला उम्मीदवार जीतता है।'
      },
      details: {
        en: [
          'Counting happens at designated centers under CCTV',
          'EVMs are opened and votes tallied round by round',
          'Postal ballots counted first',
          'Results declared constituency by constituency',
          'VVPAT verification of random 5 machines per constituency',
          'Results published on ECI website in real-time',
          'India uses First-Past-The-Post: highest votes wins'
        ],
        hi: [
          'गिनती CCTV के तहत निर्धारित केंद्रों पर होती है',
          'EVM खोले जाते हैं और राउंड दर राउंड वोट गिने जाते हैं',
          'पहले डाक मतपत्रों की गिनती होती है',
          'निर्वाचन क्षेत्रवार परिणाम घोषित',
          'प्रति निर्वाचन क्षेत्र 5 यादृच्छिक मशीनों का VVPAT सत्यापन',
          'ECI वेबसाइट पर रीयल-टाइम में परिणाम प्रकाशित',
          'भारत फर्स्ट-पास्ट-द-पोस्ट: सबसे अधिक वोट जीतता है'
        ]
      }
    },
    {
      id: 'formation',
      icon: '🏛️',
      title: { en: 'Government Formation', hi: 'सरकार गठन' },
      desc: {
        en: 'The party or alliance with majority seats is invited to form the government. The leader is sworn in as PM/CM.',
        hi: 'बहुमत सीटों वाली पार्टी या गठबंधन को सरकार बनाने के लिए आमंत्रित किया जाता है। नेता PM/CM के रूप में शपथ लेते हैं।'
      },
      details: {
        en: [
          'Party/alliance needs 50%+ seats for majority (272 in Lok Sabha)',
          'President/Governor invites majority party to form government',
          'If no clear majority, largest party may try coalition',
          'PM/CM and Council of Ministers sworn in',
          'New government must prove majority on the floor of the House',
          'Government serves for 5-year term unless dissolved earlier'
        ],
        hi: [
          'बहुमत के लिए 50%+ सीटें चाहिए (लोकसभा में 272)',
          'राष्ट्रपति/राज्यपाल बहुमत दल को सरकार बनाने का आमंत्रण देते हैं',
          'स्पष्ट बहुमत न होने पर सबसे बड़ी पार्टी गठबंधन बना सकती है',
          'PM/CM और मंत्रिपरिषद शपथ लेते हैं',
          'नई सरकार को सदन में बहुमत साबित करना होता है',
          'सरकार 5 साल का कार्यकाल पूरा करती है'
        ]
      }
    }
  ],

  howToVote: [
    {
      step: 1,
      icon: '🔍',
      title: { en: 'Check Your Voter ID', hi: 'अपना वोटर ID जांचें' },
      desc: {
        en: 'Ensure you have a valid EPIC (Electors Photo Identity Card). You can check your name on the electoral roll at nvsp.in.',
        hi: 'सुनिश्चित करें कि आपके पास वैध EPIC है। आप nvsp.in पर मतदाता सूची में अपना नाम जांच सकते हैं।'
      }
    },
    {
      step: 2,
      icon: '📍',
      title: { en: 'Find Your Polling Booth', hi: 'अपना मतदान केंद्र खोजें' },
      desc: {
        en: 'Locate your assigned polling station using the Voter Helpline App or by visiting the ECI website. Your booth is based on your registered address.',
        hi: 'वोटर हेल्पलाइन ऐप या ECI वेबसाइट पर अपना मतदान केंद्र खोजें। आपका बूथ आपके पंजीकृत पते पर आधारित है।'
      }
    },
    {
      step: 3,
      icon: '🏫',
      title: { en: 'Visit Polling Station', hi: 'मतदान केंद्र जाएं' },
      desc: {
        en: 'Go to your polling booth on election day. Carry your Voter ID or any approved photo ID. Join the queue and wait for your turn.',
        hi: 'चुनाव के दिन अपने मतदान केंद्र जाएं। अपना वोटर ID या कोई अनुमोदित फोटो ID साथ ले जाएं।'
      }
    },
    {
      step: 4,
      icon: '✅',
      title: { en: 'Identity Verification', hi: 'पहचान सत्यापन' },
      desc: {
        en: 'The polling officer verifies your identity, checks your name in the electoral roll, and applies indelible ink on your left index finger.',
        hi: 'मतदान अधिकारी आपकी पहचान सत्यापित करता है, मतदाता सूची में नाम जांचता है, और बाएं तर्जनी पर अमिट स्याही लगाता है।'
      }
    },
    {
      step: 5,
      icon: '🗳️',
      title: { en: 'Cast Your Vote on EVM', hi: 'EVM पर वोट डालें' },
      desc: {
        en: 'Enter the voting compartment. Press the blue button next to your chosen candidate\'s name and symbol on the EVM. You\'ll hear a beep.',
        hi: 'मतदान कक्ष में प्रवेश करें। EVM पर अपने चुने हुए उम्मीदवार के नाम और चिन्ह के बगल में नीला बटन दबाएं।'
      }
    },
    {
      step: 6,
      icon: '🧾',
      title: { en: 'Verify via VVPAT', hi: 'VVPAT से सत्यापित करें' },
      desc: {
        en: 'After pressing the button, a VVPAT slip displays your vote for 7 seconds. Verify that the correct candidate name and symbol appear.',
        hi: 'बटन दबाने के बाद, VVPAT पर्ची 7 सेकंड के लिए आपका वोट दिखाती है। सत्यापित करें कि सही उम्मीदवार का नाम दिखा।'
      }
    }
  ],

  myths: [
    {
      myth: { en: 'EVMs can be hacked or tampered with', hi: 'EVM को हैक या छेड़छाड़ किया जा सकता है' },
      fact: { en: 'EVMs are standalone machines with no Wi-Fi, Bluetooth, or internet connectivity. They use one-time programmable chips that cannot be reprogrammed. Multiple layers of security, including sealing and VVPAT verification, make tampering virtually impossible.', hi: 'EVM स्टैंडअलोन मशीनें हैं जिनमें कोई Wi-Fi, Bluetooth या इंटरनेट कनेक्टिविटी नहीं है। ये वन-टाइम प्रोग्रामेबल चिप्स का उपयोग करती हैं।' },
      icon: '🔒'
    },
    {
      myth: { en: 'My vote can be traced back to me', hi: 'मेरा वोट मेरे तक ट्रेस किया जा सकता है' },
      fact: { en: 'The Indian voting system ensures complete secrecy. The EVM does not store any voter information alongside votes. There is absolutely no way to link a vote to a specific voter.', hi: 'भारतीय मतदान प्रणाली पूर्ण गोपनीयता सुनिश्चित करती है। EVM वोटों के साथ कोई मतदाता जानकारी संग्रहीत नहीं करता।' },
      icon: '🕵️'
    },
    {
      myth: { en: 'NOTA vote means re-election if it wins', hi: 'NOTA अधिक आने पर पुन: चुनाव होता है' },
      fact: { en: 'Even if NOTA gets the highest votes, the candidate with the most valid votes (excluding NOTA) wins. NOTA is a way to express dissent, not to trigger re-election.', hi: 'भले ही NOTA को सबसे अधिक वोट मिलें, सबसे अधिक वैध वोट वाला उम्मीदवार (NOTA छोड़कर) जीतता है।' },
      icon: '❌'
    },
    {
      myth: { en: 'You need only Voter ID to vote', hi: 'वोट करने के लिए सिर्फ वोटर ID चाहिए' },
      fact: { en: 'While Voter ID (EPIC) is the primary document, ECI accepts 12 other photo IDs including Aadhaar, Passport, Driving License, PAN Card, etc.', hi: 'वोटर ID (EPIC) प्राथमिक दस्तावेज है, लेकिन ECI आधार, पासपोर्ट, ड्राइविंग लाइसेंस, PAN कार्ड सहित 12 अन्य फोटो ID भी स्वीकार करता है।' },
      icon: '🪪'
    },
    {
      myth: { en: 'One person can vote multiple times', hi: 'एक व्यक्ति कई बार वोट कर सकता है' },
      fact: { en: 'Indelible ink on the finger, biometric verification, and strict electoral roll checks make duplicate voting nearly impossible. Attempting to vote twice is a criminal offense.', hi: 'उंगली पर अमिट स्याही, बायोमेट्रिक सत्यापन, और सख्त मतदाता सूची जांच से दोहरा मतदान लगभग असंभव है।' },
      icon: '☝️'
    },
    {
      myth: { en: 'Booth capturing still happens regularly', hi: 'बूथ कैप्चरिंग अभी भी नियमित होती है' },
      fact: { en: 'Modern EVMs have a feature that limits voting to 5 per minute. CCTV surveillance, paramilitary forces, and micro-observers make booth capturing extremely rare today.', hi: 'आधुनिक EVM में प्रति मिनट 5 वोट की सीमा है। CCTV निगरानी और अर्धसैनिक बल बूथ कैप्चरिंग को अत्यंत दुर्लभ बनाते हैं।' },
      icon: '📹'
    }
  ],

  faq: [
    { q: { en: 'Who can vote in Indian elections?', hi: 'भारतीय चुनावों में कौन वोट कर सकता है?' }, a: { en: 'Any Indian citizen who is 18 years or older on the qualifying date and is registered in the electoral roll can vote.', hi: '18 वर्ष या उससे अधिक आयु का कोई भी भारतीय नागरिक जो मतदाता सूची में पंजीकृत है, वोट कर सकता है।' } },
    { q: { en: 'What is EVM?', hi: 'EVM क्या है?' }, a: { en: 'Electronic Voting Machine (EVM) is a portable device used for recording votes. It has two units: Control Unit (with polling officer) and Ballot Unit (in voting compartment). It runs on battery and has no network connectivity.', hi: 'इलेक्ट्रॉनिक वोटिंग मशीन (EVM) वोट रिकॉर्ड करने के लिए एक पोर्टेबल उपकरण है।' } },
    { q: { en: 'What is VVPAT?', hi: 'VVPAT क्या है?' }, a: { en: 'Voter Verified Paper Audit Trail (VVPAT) is a machine attached to EVM that prints a paper slip showing the candidate you voted for. The slip is visible for 7 seconds before dropping into a sealed box.', hi: 'VVPAT EVM से जुड़ी एक मशीन है जो आपके वोट का प्रिंट दिखाती है।' } },
    { q: { en: 'What happens after voting?', hi: 'वोटिंग के बाद क्या होता है?' }, a: { en: 'After polling, EVMs are sealed and stored in strongrooms under 24/7 security. On counting day, EVMs are opened and votes tallied. Results are declared and the majority party forms the government.', hi: 'मतदान के बाद, EVM को सील करके स्ट्रांगरूम में 24/7 सुरक्षा में रखा जाता है।' } },
    { q: { en: 'How do I register to vote?', hi: 'वोट के लिए पंजीकरण कैसे करें?' }, a: { en: 'Visit nvsp.in or download the Voter Helpline App. Fill Form 6 with your details and documents. You can also visit your nearest Electoral Registration Office.', hi: 'nvsp.in पर जाएं या वोटर हेल्पलाइन ऐप डाउनलोड करें। फॉर्म 6 भरें।' } },
    { q: { en: 'What is the Model Code of Conduct?', hi: 'आदर्श आचार संहिता क्या है?' }, a: { en: 'It is a set of guidelines issued by ECI that comes into force from the date of election announcement. It regulates the conduct of political parties, candidates, and the government to ensure free and fair elections.', hi: 'यह ECI द्वारा जारी दिशानिर्देशों का एक सेट है जो चुनाव घोषणा की तारीख से लागू होता है।' } }
  ],

  chatResponses: {
    greetings: {
      en: "Welcome to VoteGuide India! 🇮🇳 I'm here to help you understand elections. What would you like to know?",
      hi: "VoteGuide India में आपका स्वागत है! 🇮🇳 मैं चुनावों को समझने में आपकी मदद के लिए यहां हूं।"
    },
    suggestions: {
      en: ['How do I vote?', 'What is EVM?', 'Election timeline', 'Am I eligible to vote?', 'What is VVPAT?', 'Myths about elections'],
      hi: ['मैं वोट कैसे करूं?', 'EVM क्या है?', 'चुनाव समयरेखा', 'क्या मैं वोट दे सकता हूं?', 'VVPAT क्या है?', 'चुनावों के मिथक']
    }
  }
};
