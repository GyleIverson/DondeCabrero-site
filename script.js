const translations = {
  en: {
    gateTitle: "What are you looking for?",
    gateBody: "Choose to go to the right site.",
    gateSell: "I sell goat milk",
    gateBuy: "I want goat milk",
    gateTitle: "¿Qué buscas?",
    gateBody: "Elige para ir al sitio correcto.",
    gateSell: "Vendo leche de cabra",
    gateBuy: "Quiero leche de cabra",
    title: "DondeCabrero App",
    pageTitle: "DondeCabrero App – Fresh, healthy goat milk near you",
    subtitle: "Wonderful, fresh, healthy milk.",
    heroPitch: "Fresh milk.<br>Healthy and good.",
    heroText: "Fresh goat milk is easy to digest, naturally gentle, and full of protein and calcium. Cabreros walk Guatemala City with milk that left the goat the same day. DondeCabrero shows you who is selling nearby so you can get it while it is still fresh.",
    ctaDownload: "Find fresh milk",
    installGuide: "How to add it to your home screen →",
    mapCaption: "This is what the map looks like. You can see the paths the milk sellers walk and the green goat heads that are selling right now.",
    howTitle: "Why fresh goat milk",
    forDrinkers: "Gentle and nourishing",
    forDrinkersText: "Many people find goat milk easier on the stomach than cow milk. Smaller fat particles make it naturally smooth. A simple cup is protein, calcium, and everyday nourishment.",
    forCabreros: "Fresh from the street",
    forCabrerosText: "Open the map and see cabreros who are selling right now. No long storage, no guessing. Fresh milk, close to you.",
    benefitsTitle: "What you get",
    benefits: [
      "Fresh milk from the same day",
      "Easier to digest for many people",
      "Protein and calcium in a simple cup",
      "See who is selling nearby, right now"
    ],
    testimonialsTitle: "Drinkers talking about the app",
    testimonial1: "“I couldn’t find fresh goat milk – now I have it every day – it’s so good.”",
    testimonial2: "“Now I can see when Josue or Luis are near me and I can get my tasty fresh goat milk”",
    testimonial3: "“My kids can’t handle cow milk – since finding fresh goat milk, they are growing like weeds.”",
    testimonial4: "“Tell your friends – the DondeCabrero App is great!”",
    footerNote: "Open the app and find fresh milk near you.",
    termsLink: "Terms of Use",
    privacyLink: "Privacy Policy",
    licensingLink: "Licensing",
    back: "← Back to DondeCabrero",
    installTitle: "How to install DondeCabrero on your phone",
    installIntro: "Add DondeCabrero to your home screen to use it like a normal app. No app store needed.",
    installNote: "Once installed, open it from the icon on your home screen.",
    faqTitle: "Frequently asked questions",
    faq1q: "How do I find fresh goat milk?",
    faq1a: "Open DondeCabrero, look at the map, and see which cabreros are selling right now and when they will pass near you.",
    faq2q: "Is it free for drinkers?",
    faq2a: "Yes. DondeCabrero is free for people looking for fresh goat milk.",
    faq3q: "Does it work all over Guatemala City?",
    faq3a: "Yes, it covers Guatemala City and nearby areas where cabreros are active."
  },
  es: {
    title: "DondeCabrero App",
    pageTitle: "DondeCabrero App – Leche de cabra fresca y saludable cerca de ti",
    subtitle: "Leche fresca, rica y saludable.",
    heroPitch: "Leche fresca.<br>Rica y saludable.",
    heroText: "La leche de cabra fresca es fácil de digerir, naturalmente suave y rica en proteína y calcio. Los cabreros recorren Ciudad de Guatemala con leche del mismo día. DondeCabrero te muestra quién está vendiendo cerca para que la consigas mientras sigue fresca.",
    ctaDownload: "Encontrar leche fresca",
    installGuide: "Cómo agregarla a tu pantalla de inicio →",
    mapCaption: "Así se ve el mapa. Puedes ver los caminos que caminan los cabreros y las cabecitas verdes de los que están vendiendo ahora.",
    howTitle: "Por qué leche de cabra fresca",
    forDrinkers: "Suave y nutritiva",
    forDrinkersText: "A muchas personas les cae mejor que la leche de vaca. Sus partículas de grasa son más pequeñas y por eso es naturalmente suave. Un vaso sencillo es proteína, calcio y alimento de todos los días.",
    forCabreros: "Fresca de la calle",
    forCabrerosText: "Abre el mapa y ve a los cabreros que están vendiendo ahora. Sin guarda larga, sin adivinar. Leche fresca, cerca de ti.",
    benefitsTitle: "Lo que recibes",
    benefits: [
      "Leche fresca del mismo día",
      "Más fácil de digerir para muchas personas",
      "Proteína y calcio en un vaso sencillo",
      "Ve quién está vendiendo cerca, ahora mismo"
    ],
    testimonialsTitle: "Bebedores hablando sobre la app",
    testimonial1: "“No podía encontrar leche de cabra fresca. Ahora la tengo todos los días. ¡Está tan rica!”",
    testimonial2: "“Ahora puedo ver cuándo Josué o Luis están cerca y puedo conseguir mi rica leche de cabra fresca”",
    testimonial3: "“Mis hijos no toleran la leche de vaca. Desde que encontré leche de cabra fresca, están creciendo como hierba”",
    testimonial4: "“¡Dile a tus amigos - la app DondeCabrero es genial!”",
    footerNote: "Abre la app y encuentra leche fresca cerca de ti.",
    termsLink: "Términos de Uso",
    privacyLink: "Política de Privacidad",
    licensingLink: "Licencia",
    back: "← Volver a DondeCabrero",
    installTitle: "Cómo instalar DondeCabrero en tu teléfono",
    installIntro: "Agrega DondeCabrero a tu pantalla de inicio para usarla como una app normal. No necesitas tienda de aplicaciones.",
    installNote: "Una vez instalada, ábrela desde el ícono en tu pantalla de inicio.",
    faqTitle: "Preguntas frecuentes",
    faq1q: "¿Cómo encuentro leche de cabra fresca?",
    faq1a: "Abre DondeCabrero, ve el mapa y mira qué cabreros están vendiendo ahora y cuándo pasarán cerca de ti.",
    faq2q: "¿Es gratis para los bebedores?",
    faq2a: "Sí. DondeCabrero es gratuita para quienes buscan leche de cabra fresca.",
    faq3q: "¿Funciona en toda Ciudad de Guatemala?",
    faq3a: "Sí, cubre Ciudad de Guatemala y zonas cercanas donde hay cabreros activos."
  }
};

let currentLang = localStorage.getItem('dondecabreo-lang') || 'es';

function setLang(lang) {
  window.setLanguage = setLang;
  currentLang = lang;
  localStorage.setItem('dondecabreo-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key] && !Array.isArray(translations[lang][key])) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  const list = document.getElementById('benefits-list');
  if (list) {
    list.innerHTML = '';
    translations[lang].benefits.forEach(b => {
      const li = document.createElement('li');
      li.textContent = b;
      list.appendChild(li);
    });
  }
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('a.cta[href*="dondecabrero.app"]').forEach(a => {
    const url = new URL(a.getAttribute('href'), window.location.origin);
    url.searchParams.set('lang', lang);
    a.href = url.toString();
  });
  if (typeof window.onLangChange === 'function') window.onLangChange(lang);
}

window.setLanguage = setLang;
document.addEventListener('DOMContentLoaded', () => {
  setLang(currentLang);
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  if (typeof window.onLangChange === 'function') window.onLangChange(currentLang);
});