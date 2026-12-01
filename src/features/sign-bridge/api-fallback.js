/**
 * Frontend-only MapleAPI fallback & placeholder navigation handler for SignBridge.
 * Used when shared/api-client.js is not yet present in the team repository.
 */
(function (global) {
  'use strict';

  const REFERENCE_SIGNS = [
    { title: 'Excuse me', token: 'EXCUSE-ME', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Excuse-me-1.jpg' },
    { title: 'Good Morning', token: 'GOOD-MORNING', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Good-Morning-1.jpg' },
    { title: 'Goodbye', token: 'GOODBYE', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Goodbye-1.jpg' },
    { title: 'Hello', token: 'HELLO', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Hello-1.jpg' },
    { title: 'Help', token: 'HELP', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Help-1.jpg' },
    { title: 'How are you', token: 'HOW-ARE-YOU', file: 'Worksheets_Sign-Language_Everyday-Phrases-_How-are-you-1.jpg' },
    { title: 'I love you', token: 'I-LOVE-YOU', file: 'Worksheets_Sign-Language_Everyday-Phrases-_I-love-you-1.jpg' },
    { title: "I'm sorry", token: 'SORRY', file: 'Worksheets_Sign-Language_Everyday-Phrases-_I_m-sorry-1.jpg' },
    { title: 'No', token: 'NO', file: 'Worksheets_Sign-Language_Everyday-Phrases-_No-1.jpg' },
    { title: 'Please', token: 'PLEASE', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Please-1.jpg' },
    { title: 'Thank you', token: 'THANK-YOU', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Thank-you-1.jpg' },
    { title: 'What is your name', token: 'NAME', file: 'Worksheets_Sign-Language_Everyday-Phrases-_What-is-your-name-1.jpg' },
    { title: 'Where is the Bathroom', token: 'BATHROOM', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Where-is-the-Bathroom-1.jpg' },
    { title: 'Yes', token: 'YES', file: 'Worksheets_Sign-Language_Everyday-Phrases-_Yes-1.jpg' },
    { title: 'See you later', token: 'SEE-YOU-LATER', file: 'Worksheets_Sign-Language_Everyday-Phrases_See-you-later-1.jpg' },
    { title: 'ASL Number 3', token: 'THREE', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Color-the-hand-shape-for-the-number-3.-1.jpg' },
    { title: 'ASL Letter A', token: 'A', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Color-the-hand-sign-for-the-letter-A.-1.jpg' },
    { title: 'Match Handshape to Letter', token: 'ALPHABET', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Draw-a-line-from-the-ASL-hand-shape-to-the-correct-letter.-1.jpg' },
    { title: 'Favorite Word in ASL', token: 'WORD', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Draw-yourself-signing-your-favorite-word-in-ASL.-1.jpg' },
    { title: 'Missing Letters A-E', token: 'LETTERS', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Fill-in-the-missing-ASL-letters-A-__-C-__-E.-1.jpg' },
    { title: 'Numbers 1\u20135', token: 'NUMBERS', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Learn-and-sign-the-numbers-1\u20135-in-ASL.-1.jpg' },
    { title: 'Match Number Sign', token: 'COUNT', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Match-the-ASL-number-sign-to-the-correct-digit.-1.jpg' },
    { title: 'Everyday Signs Match', token: 'EVERYDAY', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Match-the-everyday-signs-please-sorry-yes-and-no.-1.jpg' },
    { title: 'Practice Goodbye', token: 'GOODBYE', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Practice-signing-goodbye-using-the-correct-hand-shape.-1.jpg' },
    { title: 'Trace Thank You', token: 'THANK-YOU', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Trace-and-learn-the-ASL-sign-for-thank-you.-1.jpg' },
    { title: 'ASL Alphabet A\u2013Z', token: 'A-Z', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Trace-and-sign-the-ASL-alphabet-A\u2013Z.-1.jpg' },
    { title: 'Sign Your Name', token: 'NAME', file: 'Worksheets_Sign-Language_Introduction-to-ASL_Trace-and-sign-your-name-in-ASL.-1.jpg' },
    { title: 'Match Letter Signs', token: 'MATCH', file: 'Worksheets_Sign-Language_Match-the-ASL-letter-signs-to-their-corresponding-letters.-1.jpg' },
  ];

  function jsonResponse(payload, status = 200) {
    return {
      ok: status >= 200 && status < 300,
      status,
      async json() {
        return payload;
      },
      async text() {
        return JSON.stringify(payload);
      },
    };
  }

  function formatTokens(tokens) {
    return (tokens || [])
      .map((t) => String(t).replace(/[-_]+/g, ' ').trim())
      .filter(Boolean);
  }

  function buildSimulatedSentence(body) {
    const words = formatTokens(body.signTokens);
    const joined = words.join(' ');
    const isExam = body.mode === 'exam';

    if (isExam) {
      const lower = joined.toLowerCase();
      let sentence = words.length
        ? `In ${body.subject || 'this topic'}, ${joined.toLowerCase()} explains the core concept for "${body.questionTitle || 'this question'}".`
        : 'Please add sign tokens to form an exam answer.';
      if (lower.includes('photosynthesis')) {
        sentence = 'Photosynthesis is the process by which green plants use sunlight, water, and carbon dioxide inside chloroplasts to produce glucose and oxygen.';
      }
      return {
        sentence,
        teacherReply: 'Simulated AI Proctor (Frontend Only): Academic sentence formatted from your sign tokens.',
      };
    }

    const sentence = words.length
      ? words.join(' ').replace(/^\w/, (c) => c.toUpperCase()) + '.'
      : 'Show or click signs to build a sentence.';
    return {
      sentence,
      teacherReply: 'Simulated AI Teacher (Frontend Only): Great sign sequence! Keep practicing.',
      nextSuggestions: ['PLEASE', 'THANK-YOU', 'HELP'],
    };
  }

  if (typeof global.MapleAPI === 'undefined') {
    global.MapleAPI = {
      isSimulated: true,
      async request(url, options = {}) {
        const body = options.body ? JSON.parse(options.body) : {};

        if (url === '/api/signbridge/reference-signs') {
          return jsonResponse({
            simulated: true,
            signs: REFERENCE_SIGNS.map((s) => ({
              title: s.title,
              token: s.token,
              url: `reference-signs/${s.file}`,
            })),
          });
        }

        if (url === '/api/signbridge/vision-sign') {
          const gesture = body.detectedGesture || 'Open Palm / Hello';
          return jsonResponse({
            simulated: true,
            recognizedSign: gesture,
            confidence: 'Simulated (Frontend)',
            aiTeacherResponse: `[Simulated AI] Detected "${gesture}". Great hand positioning! Backend vision API is not connected yet.`,
            meaning: `Frontend-only simulation for ${gesture}.`,
          });
        }

        if (url === '/api/signbridge/signs-to-sentence') {
          return jsonResponse(buildSimulatedSentence(body));
        }

        if (url === '/api/signbridge/doubt') {
          return jsonResponse({
            simulated: true,
            answer: `[Simulated AI] Great question! "${body.question || 'Your doubt'}" — connect the backend AI endpoint for live neural responses.`,
          });
        }

        // Let signbridge.js built-in local fallbacks handle lesson/pdf/quiz/visual-studio
        return jsonResponse({ simulated: true, message: 'Backend endpoint unavailable in frontend-only mode.' }, 503);
      },

      async post(url, body = {}) {
        if (url === '/api/signbridge/classroom/create') {
          return {
            simulated: true,
            code: 'SB-DEMO',
            title: body.title || 'Simulated Classroom (Frontend Only)',
          };
        }
        if (url === '/api/signbridge/classroom/join') {
          return {
            simulated: true,
            code: (body.code || 'SB-DEMO').toUpperCase(),
            title: 'Simulated Classroom (Frontend Only)',
          };
        }
        if (url.startsWith('/api/signbridge/classroom/')) {
          return { simulated: true, ok: true };
        }
        const res = await this.request(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        return res.json();
      },
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-placeholder-nav]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const label = el.getAttribute('data-placeholder-nav') || 'This module';
        if (global.SignBridge && typeof global.SignBridge.showToast === 'function') {
          global.SignBridge.showToast(`${label} is not integrated yet (Sign-Bridge frontend preview).`, 'info');
        } else {
          alert(`${label} is not integrated yet in this branch.`);
        }
      });
    });
  });
})(window);
