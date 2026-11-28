const translations = {
  'pt-BR': {
    title:'Manual do Corrida Musical', help:'Como jogar?', menuLabel:'Menus do aplicativo',
    train:'TREINAR', new:'NOVO TREINO', tutorial:'TUTORIAL', tour:'TOUR', library:'BIBLIOTECA', settings:'AJUSTES', share:'COMPARTILHAR', apps:'MEUS APPS', website:'VISITE CLAVESOL', shop:'LOJA MUSICAL',
    cancelTuning:'Cancelar afinação', language:'Idioma', languages:['Português (Brasil)','Inglês','Espanhol'], tuning:'Vamos afinar', tuningPrompt:'Primeiro, vamos afinar. Toque o Lá de afinação (440 Hz).', musicoolPromo:'O melhor afinador é o Musicool. Grátis!', beforeTraining:'Antes de começar',
    explanation:'Ao clicar em treinar, o aplicativo solicita a afinação do instrumento para que o reconhecimento das notas sejam mais precisas. Se quiser praticidade na afinação, use o Musicool, que também é gratuito.', store:'Musicool na Google Play', close:'Fechar',
    helpCopy:'Explore os botões para conhecer o aplicativo. Comece por TREINAR para entender a afinação antes do treino.', pending:'Esta seção do manual será apresentada em uma próxima etapa.', description:'Manual do Corrida Musical: conheça os menus e aprenda a usar o aplicativo.'
  },
  en: {
    title:'Corrida Musical Manual', help:'How to play?', menuLabel:'Application menus',
    train:'TRAIN', new:'NEW TRAINING', tutorial:'TUTORIAL', tour:'TOUR', library:'LIBRARY', settings:'SETTINGS', share:'SHARE', apps:'MY APPS', website:'VISIT CLAVESOL', shop:'MUSIC STORE',
    cancelTuning:'Cancel tuning', language:'Language', languages:['Portuguese (Brazil)','English','Spanish'], tuning:"Let’s tune", tuningPrompt:'First, let’s tune. Play the tuning A (440 Hz).', musicoolPromo:'The best tuner is Musicool. Free!', beforeTraining:'Before you begin',
    explanation:'When you tap Train, the app asks you to tune your instrument so that notes can be recognized more accurately. For convenient tuning, use Musicool, which is also free.', store:'Musicool on Google Play', close:'Close',
    helpCopy:'Explore the buttons to learn about the app. Start with TRAIN to understand tuning before your practice session.', pending:'This section of the manual will be introduced in a later stage.', description:'Corrida Musical Manual: explore the menus and learn how to use the app.'
  },
  es: {
    title:'Manual de Corrida Musical', help:'¿Cómo jugar?', menuLabel:'Menús de la aplicación',
    train:'ENTRENAR', new:'NUEVO ENTRENAMIENTO', tutorial:'TUTORIAL', tour:'RECORRIDO', library:'BIBLIOTECA', settings:'AJUSTES', share:'COMPARTIR', apps:'MIS APPS', website:'VISITA CLAVESOL', shop:'TIENDA MUSICAL',
    cancelTuning:'Cancelar afinación', language:'Idioma', languages:['Portugués (Brasil)','Inglés','Español'], tuning:'Vamos a afinar', tuningPrompt:'Primero, vamos a afinar. Toca el La de afinación (440 Hz).', musicoolPromo:'El mejor afinador es Musicool. ¡Gratis!', beforeTraining:'Antes de empezar',
    explanation:'Al pulsar Entrenar, la aplicación te pide que afines el instrumento para reconocer las notas con mayor precisión. Para afinar de forma práctica, usa Musicool, que también es gratuito.', store:'Musicool en Google Play', close:'Cerrar',
    helpCopy:'Explora los botones para conocer la aplicación. Empieza por ENTRENAR para entender la afinación antes de practicar.', pending:'Esta sección del manual se presentará en una próxima etapa.', description:'Manual de Corrida Musical: conoce los menús y aprende a usar la aplicación.'
  }
};
const language = document.querySelector('#language');
const training = document.querySelector('#training-dialog');
const info = document.querySelector('#info-dialog');
let activeLanguage = 'pt-BR';
let infoAction = 'help';
function updateInfo() {
  const t = translations[activeLanguage];
  document.querySelector('#info-title').textContent = t[infoAction];
  document.querySelector('#info-copy').textContent = infoAction === 'help' ? t.helpCopy : t.pending;
}
function setLanguage(code) {
  activeLanguage = Object.hasOwn(translations, code) ? code : 'pt-BR';
  const t = translations[activeLanguage];
  document.documentElement.lang = activeLanguage;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  [...language.options].forEach((option, index) => { option.textContent = t.languages[index]; });
  language.value = activeLanguage;
  updateInfo();
  try { localStorage.setItem('mcm-language', activeLanguage); } catch { /* Language selection works without storage. */ }
}
let savedLanguage;
try { savedLanguage = localStorage.getItem('mcm-language'); } catch { /* Default to Portuguese. */ }
setLanguage(savedLanguage || 'pt-BR');
language.addEventListener('change', () => setLanguage(language.value));
document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
  if (button.dataset.action === 'train') training.showModal();
  else { infoAction = button.dataset.action; updateInfo(); info.showModal(); }
}));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
