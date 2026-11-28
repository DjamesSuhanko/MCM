/* Game-screen scaffold for the manual. Reference application assets remain untouched. */
const gameText = {
  'pt-BR': {
    gameScreen:'Tela do jogo', gameTitle:'CORRIDA MUSICAL', gameControls:'Controles do jogo',
    gameDestination:'Destino · R das Giestas, próximo ao nº 69 (aproximado)',
    gameStreet:'Rua atual · R das Giestas · Fá sustenido menor',
    gameMap:'Mapa de São Paulo', gameRestart:'Reiniciar', gameLibrary:'Biblioteca de Melodias', gameSettings:'Configurações',
    gameRoute:'Rota', gameProperties:'Minhas propriedades', gameUbeer:'Ubeer', gameHome:'Tela inicial', gameTime:'Tempo',
    gameBalance:'Saldo', gameIncome:'Ganhos', gameCosts:'Custos', gameWallet:'Saldo e carteira', gameNotes:'Notas', gameCompass:'Bússola',
    gameFollow:'Seguir o músico', gameZoomIn:'Aproximar mapa', gameZoomOut:'Afastar mapa', gameMusician:'Músico',
    gameScore:'Partitura e simulador', gameDistance:'Distância até o destino', gameEast:'L', gameWest:'O',
    feedback:'Botão acionado:'
  },
  en: {
    gameScreen:'Game screen', gameTitle:'CORRIDA MUSICAL', gameControls:'Game controls',
    gameDestination:'Destination · R das Giestas, near no. 69 (approximate)',
    gameStreet:'Current street · R das Giestas · F-sharp minor',
    gameMap:'Map of São Paulo', gameRestart:'Restart', gameLibrary:'Melody Library', gameSettings:'Settings',
    gameRoute:'Route', gameProperties:'My properties', gameUbeer:'Ubeer', gameHome:'Home screen', gameTime:'Time',
    gameBalance:'Balance', gameIncome:'Earnings', gameCosts:'Costs', gameWallet:'Balance and wallet', gameNotes:'Notes', gameCompass:'Compass',
    gameFollow:'Follow the musician', gameZoomIn:'Zoom in', gameZoomOut:'Zoom out', gameMusician:'Musician',
    gameScore:'Score and simulator', gameDistance:'Distance to destination', gameEast:'E', gameWest:'W',
    feedback:'Button selected:'
  },
  es: {
    gameScreen:'Pantalla del juego', gameTitle:'CORRIDA MUSICAL', gameControls:'Controles del juego',
    gameDestination:'Destino · R das Giestas, cerca del n.º 69 (aproximado)',
    gameStreet:'Calle actual · R das Giestas · Fa sostenido menor',
    gameMap:'Mapa de São Paulo', gameRestart:'Reiniciar', gameLibrary:'Biblioteca de Melodías', gameSettings:'Configuración',
    gameRoute:'Ruta', gameProperties:'Mis propiedades', gameUbeer:'Ubeer', gameHome:'Pantalla de inicio', gameTime:'Tiempo',
    gameBalance:'Saldo', gameIncome:'Ingresos', gameCosts:'Costes', gameWallet:'Saldo y cartera', gameNotes:'Notas', gameCompass:'Brújula',
    gameFollow:'Seguir al músico', gameZoomIn:'Acercar mapa', gameZoomOut:'Alejar mapa', gameMusician:'Músico',
    gameScore:'Partitura y simulador', gameDistance:'Distancia al destino', gameEast:'E', gameWest:'O',
    feedback:'Botón seleccionado:'
  }
};
const game = document.querySelector('#game-dialog');
const tuningDialog = document.querySelector('#training-dialog');
const gameMap = document.querySelector('#game-map');
const gameLayer = document.querySelector('.game-map-layer');
const feedback = document.querySelector('#game-feedback');
const follow = document.querySelector('.game-follow');
let mapScale = 1;
let mapX = 0;
let mapY = 0;
let pointer = null;
let lastAction = null;
const actionKeys = {
  restart:'gameRestart', library:'gameLibrary', settings:'gameSettings', route:'gameRoute', properties:'gameProperties', ubeer:'gameUbeer',
  home:'gameHome', time:'gameTime', balance:'gameWallet', notes:'gameNotes', compass:'gameCompass', follow:'gameFollow',
  'zoom-in':'gameZoomIn', 'zoom-out':'gameZoomOut', musician:'gameMusician', score:'gameScore', distance:'gameDistance', destination:'gameRoute'
};
function currentText() { return gameText[document.documentElement.lang] || gameText['pt-BR']; }
function renderGameText() {
  const t = currentText();
  game.querySelectorAll('[data-game-i18n]').forEach(el => { el.textContent = t[el.dataset.gameI18n]; });
  document.querySelectorAll('[data-game-label]').forEach(el => {
    el.setAttribute('aria-label', t[el.dataset.gameLabel]);
    if (el.tagName === 'BUTTON') el.title = t[el.dataset.gameLabel];
  });
  if (lastAction) feedback.textContent = `${t.feedback} ${t[actionKeys[lastAction]]}`;
}
function updateMap() {
  gameLayer.style.setProperty('--map-scale', mapScale);
  gameLayer.style.setProperty('--map-x', `${mapX}px`);
  gameLayer.style.setProperty('--map-y', `${mapY}px`);
}
function centerMap() {
  mapX = 0; mapY = 0;
  follow.setAttribute('aria-pressed', 'true');
  updateMap();
}
function resetMap() {
  mapScale = 1;
  centerMap();
}
function selectGameAction(action) {
  lastAction = action;
  feedback.hidden = false;
  renderGameText();
  game.querySelectorAll('.game-tool').forEach(el => { el.classList.toggle('is-selected', el.dataset.gameAction === action); });
  // Stable hook for the next manual/tutorial features; does not call into the real game.
  document.dispatchEvent(new CustomEvent('mcm:game-action', {detail:{action}}));
}
// Every close button in the tuning dialog continues to the game preview.
tuningDialog.addEventListener('close', () => {
  if (!game.open) {
    renderGameText();
    feedback.hidden = true;
    game.showModal();
  }
});
game.addEventListener('click', event => {
  const button = event.target.closest('[data-game-action]');
  if (!button || !game.contains(button)) return;
  const action = button.dataset.gameAction;
  selectGameAction(action);
  if (action === 'home') { game.close(); return; }
  if (action === 'zoom-in' || action === 'zoom-out') {
    mapScale = Math.min(2.5, Math.max(.8, mapScale * (action === 'zoom-in' ? 1.25 : .8)));
    updateMap();
  }
  if (action === 'follow') centerMap();
  if (action === 'restart') resetMap();
  // Reuse manual windows that already exist; return to the game when they close.
  if (action === 'library') document.querySelector('#library-dialog').showModal();
  if (action === 'settings') document.querySelector('#instrument-dialog').showModal();
});
gameMap.addEventListener('pointerdown', event => {
  if (event.target.closest('button') || !event.isPrimary || event.button !== 0) return;
  pointer = {id:event.pointerId, x:event.clientX, y:event.clientY, startX:mapX, startY:mapY};
  gameMap.setPointerCapture(event.pointerId);
});
gameMap.addEventListener('pointermove', event => {
  if (!pointer || event.pointerId !== pointer.id) return;
  const deltaX = event.clientX - pointer.x;
  const deltaY = event.clientY - pointer.y;
  if (Math.abs(deltaX) + Math.abs(deltaY) < 4) return;
  gameMap.classList.add('is-dragging');
  mapX = Math.max(-gameMap.clientWidth * .18, Math.min(gameMap.clientWidth * .18, pointer.startX + deltaX));
  mapY = Math.max(-gameMap.clientHeight * .18, Math.min(gameMap.clientHeight * .18, pointer.startY + deltaY));
  follow.setAttribute('aria-pressed', 'false');
  updateMap();
});
function endDrag(event) {
  if (pointer?.id !== event.pointerId) return;
  pointer = null;
  gameMap.classList.remove('is-dragging');
}
gameMap.addEventListener('pointerup', endDrag);
gameMap.addEventListener('pointercancel', endDrag);
gameMap.addEventListener('lostpointercapture', endDrag);
document.querySelector('#language').addEventListener('change', renderGameText);
renderGameText();
