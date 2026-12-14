
// A config web do Firebase é pública por natureza: quem protege os dados são as
// regras do Firestore (firestore.rules) e o App Check. Nunca coloque aqui chaves
// secretas (OpenAI, Gemini API key, service account etc.).
export const commonEnvironment = {
  firebaseConfig: {
    apiKey: 'AIzaSyCmzlOSHvaxXpg1hVzQ60NkXB0Cucbtm8I',
    authDomain: 'upenem-769de.firebaseapp.com',
    projectId: 'upenem-769de',
    storageBucket: 'upenem-769de.appspot.com',
    messagingSenderId: '311110440555',
    appId: '1:311110440555:web:23ed95ad4ccfa7d7a7032e',
    measurementId: 'G-DNYF4D8PLL',
  },
  // Modelo do Gemini usado pelo Firebase AI Logic (gratuito no plano Spark).
  // Alternativa mais leve e com limites maiores: 'gemini-3.5-flash-lite'.
  geminiModel: 'gemini-3.8-flash',
  appCheck: {
    // Chave de SITE do reCAPTCHA (pública). Preencha depois de registrar o app no App Check.
    recaptchaSiteKey: '6LcH-UYuAAAAAGXCVDwlemCEzFZ2QIt0IWjXVpc4',
    // 'enterprise' = Google Cloud Fraud Defense (antigo reCAPTCHA Enterprise), cota gratuita mensal.
    // O reCAPTCHA clássico ('v3') foi descontinuado no App Check.
    provider: 'enterprise' as 'v3' | 'enterprise',
  },
};
