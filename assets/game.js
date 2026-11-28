/* Game-screen scaffold for the manual. Reference application assets remain untouched. */
const gameText = {
  'pt-BR': {
    propertySubtitle: "Construa e gerencie suas conquistas",
    propertyCatalogItem: "ITEM DO CATÁLOGO",
    propertyFinancial: "Informações financeiras",
    propertyConstruction: "Construção",
    propertyBalance: "Seu saldo",
    propertyBalanceValue: "0 dinheiros",
    propertyLocation: "Endereço e oportunidades",
    propertyOpportunities: "Oportunidades de construção",
    propertyOpportunityHint: "Cada rodada concluída permite uma construção ou uma evolução. Evoluções podem ser feitas em propriedades já existentes, sem precisar chegar novamente ao endereço.",
    propertyFinishRoute: "Conclua um percurso para obter uma oportunidade de construção.",
    propertyNoOpportunity: "Sem oportunidade de construção neste endereço",
    propertyUndergroundOnly: "Disponível somente no subterrâneo",
    propertySurfaceOnly: "Disponível somente na superfície",
    propertyBuild: "Construir propriedade",
    propertyBuy: "Comprar",
    propertySell: "Vender propriedade",
    propertyClearHistory: "Limpar histórico de propriedades",
    propertyPrevious: "Anterior",
    propertyNext: "Próximo",
    propertyClearTitle: "Limpar propriedades?",
    propertyClearText: "Apagar todos os elementos conquistados e as inserções pendentes? O nome do jogador será mantido.",
    propertyClear: "Limpar",
    propertyNoSales: "Nenhuma propriedade disponível para venda.",
    propertyExplanation: "Aqui estarão disponíveis os itens para suas conquistas. Quando casas de apresentação ou outros itens forem comprados na loja da tela inicial (com dinheiro de verdade em benefício do desenvolvedor) e forem baixados, eles aparecerão aqui nessa lista também.\n\nNessa tela estão dispostos todos os itens disponíveis no momento em que o Manual do Corrida Musical foi desenvolvido. Navegue pelos botões e confira o conteúdo.\n\nDica: Para saber as partituras disponíveis por casa de apresentação, use o botão de Info da tela da loja, onde você adquiriu (ou adquirirá) seu pacote.",

    ubeerSubtitle: "Sua carona pela cidade musical",
    ubeerDeparture: "PARTIDA · sua posição atual",
    ubeerDepartureStreet: "R das Giestas",
    ubeerWhere: "Para onde vamos?",
    ubeerDestinationPlaceholder: "Endereço",
    ubeerDestinationStreet: "Ubeer: nome da rua de destino",
    ubeerDestinationNumber: "Ubeer: número do destino",
    ubeerEstimate: "Estimar corrida",
    ubeerRide: "Ubeer • passeio",
    ubeerPrice: "$1 por quadra",
    ubeerBalance: "Saldo: $0",
    ubeerNotice: "A corrida usa moedas virtuais, encerra o treino atual e coleta árvores e praças próximas.",
    ubeerRequest: "Solicitar corrida",
    ubeerMapExplanation: "Você pode digitar o endereço e número ou selecionar o destino no mapa, da mesma forma que é feito na rota de origem/destino.\n\nO custo é de 1 dinheiro por quadra, mas há uma estratégia para não pagar:\nSe colocar assets de árvores em suas conquistas quadra após quadra entre um trajeto, da próxima vez que passar por esse trajeto, a coleta será automática se estiver usando Ubeer. Cada árvore acumula até 3 dinheiros e cada praça acumula até 15 dinheiros. Dá pra andar de Ubeer de graça!\n\nAs notas serão tocadas no modo simulador, porém não gera ganhos.",
    ubeerRequestExplanation: "Quando um destino for escolhido, o valor da corrida aparecerá. Se aceitar a corrida, então o carro buscará o músico e o conduzirá até seu destino.\n\nSe desistir da corrida, basta clicar em Fechar.\n\nDica: No subterrâneo o Ubeer traz outra surpresa.",

    routeMapExplanation: "Se você digitar um endereço, uma lista de possibilidades se abrirá enquanto digita. As ruas normalmente são abreviadas com R sem a utilização de \".\" (ponto). Para avenida, use \"Av\", para Marechal use \"Mal\" etc.\n\nComo não é uma boa ideia colocar um destino muito longo, a melhor opção pode ser selecionar uma região no mapa. Ao clicar em \"Selecionar origem no mapa\", você poderá arrastar o mapa para achar uma região de interesse. Segure sobre o local desejado e aparecerá um ponto vermelho, então confirme na caixa aberta na tela.\n\nSó é permitido 1 conquista por quadra, exceto seja uma conquista evolutiva, como casa de aluguel (que evolui para prédio), loja musical (que evolui para shopping musical), árvores (que evolui para praça) etc.\n\nEsse recurso serve tanto para origem quanto para destino.\n\nA rota só é alterada ao confirmar no botão do canto inferior direito.",
    gameFollowExplanation: "Para seguir o músico, o alvo deve estar marcado. Se estiver desabilitado, o músico não será seguido. Esse recurso é utilizado para recentralizar o mapa, para quando se está navegando pelo mapa para ver as conquistas ou para procurar um endereço.",
    gameScoreExplanation: "A área da partitura é a que o músico deve tocar em seu instrumento. As notas serão reconhecidas e o músico andará pelo mapa, conforme as notas evoluem. A nota tocada corretamente fica verde, para orientar o músico em que posição ele está na partitura reconhecida pelo app Corrida Musical.\n\nA partitura pode ser tocada em qualquer velocidade, o importante é acertar a nota. Se o instrumento estiver desafinado ou a embocadura, ou a posição dos dedos no violino estiverem fora da região de frequência da nota, a nota poderá não ser reconhecida, pois a tolerância não é alta demais.\n\nRepare também que ao lado da rua, sobre a partitura, estará dizendo qual é a tonalidade da rua. Isso é importante porque Fá sustenido menor tem elevação na escala, podendo ser terceira, sexta e sétima. Então, não suponha que está tocando Lá Maior quando ver a armadura de clave com 3 sustenidos!\n\nSe alguma nota estiver alta demais para você tocar ou se não souber qual é a nota, toque na tela do celular para pular para a próxima nota. Porém, as notas executadas pelo simulador não serão contabilizadas nos ganhos!",
    gameNotesExplanation: "Quando chegar a um destino, você pode optar por inserir uma loja de instrumentos musicais. Assim, você poderá fazer upgrade do seu instrumento e passar a ganhar por caminhar nas ruas. Cada evolução lhe permitirá ganhar mais dinheiro.",
    gameWalletExplanation: "Essa caixa mostrará sempre seu saldo atual, ganhos e custos. Fique de olho para não esgotar seus recursos!",
    gameTimeExplanation: "Essa janela mostra o tempo decorrido da origem até o destino. Não se afobe, siga seu ritmo.",
    gameCompassExplanation: "A parte vermelha da bússola aponta sempre para o seu destino. Mas a bússola serve também para te orientar quando chegar em cruzamentos, pois nem sempre as palavras \"direita\" e \"esquerda\" serão óbvias. Repare que quando chegar em cruzamentos, a mensagem pode indicar \"sentido sul\", \"sentido leste\" etc. Daí basta olhar para a bússola para saber qual é a direção a seguir.",

    gameClose: "Fechar",
    gameRestartExplanation: "Esse botão reinicia o jogo a qualquer momento ou ao término de uma rota, para repetí-la. Se deseja mudar a rota para a próxima rodada, clique no botão de rotas, entre o botão de engrenagem e o botão de loja.",
    routeOrigin: "Origem",
    routeDestination: "Destino",
    routeStreetName: "Nome da rua",
    routeNumber: "Número",
    routeStreetPlaceholder: "Digite pelo menos duas letras",
    routeNumberPlaceholder: "Nº",
    routeOriginStreet: "Origem: nome da rua",
    routeDestinationStreet: "Destino: nome da rua",
    routeOriginNumber: "Origem: número do imóvel",
    routeDestinationNumber: "Destino: número do imóvel",
    routeOriginMap: "Selecionar origem no mapa",
    routeDestinationMap: "Selecionar destino no mapa",
    routeHint: "Busca offline. Combine endereços e pontos aproximados no mapa. A rota só será alterada ao confirmar abaixo.",
    routeCancel: "Cancelar",
    routeConfirm: "Confirmar",
    routeReference: "São Paulo · SP · Brasil",
    routeChooseStreet: "Selecione a rua",
    routeNoResults: "Nenhuma rua encontrada. Tente outra parte do nome.",
    routeMinQuery: "Digite pelo menos duas letras.",
    routeOriginMapFeedback: "Seleção de origem no mapa acionada.",
    routeDestinationMapFeedback: "Seleção de destino no mapa acionada.",
    routeConfirmed: "Rota confirmada nesta simulação.",
    routeSuggestions: "Sugestões de ruas",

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
    propertySubtitle: "Build and manage your achievements",
    propertyCatalogItem: "CATALOG ITEM",
    propertyFinancial: "Financial information",
    propertyConstruction: "Construction",
    propertyBalance: "Your balance",
    propertyBalanceValue: "0 coins",
    propertyLocation: "Address and opportunities",
    propertyOpportunities: "Construction opportunities",
    propertyOpportunityHint: "Each completed round allows one construction or upgrade. You can upgrade existing properties without having to reach that address again.",
    propertyFinishRoute: "Complete a route to earn a construction opportunity.",
    propertyNoOpportunity: "No construction opportunity at this address",
    propertyUndergroundOnly: "Available only underground",
    propertySurfaceOnly: "Available only on the surface",
    propertyBuild: "Build property",
    propertyBuy: "Buy",
    propertySell: "Sell property",
    propertyClearHistory: "Clear property history",
    propertyPrevious: "Previous",
    propertyNext: "Next",
    propertyClearTitle: "Clear properties?",
    propertyClearText: "Delete all earned items and pending placements? The player name will be kept.",
    propertyClear: "Clear",
    propertyNoSales: "No properties available for sale.",
    propertyExplanation: "The items for your achievements will be available here. When performance venues or other items are purchased in the home screen store (with real money to support the developer) and downloaded, they will also appear in this list.\n\nThis screen includes all items available when the Corrida Musical Manual was developed. Use the buttons to browse and explore the content.\n\nTip: To find out which scores are available for each performance venue, use the Info button in the store where you purchased (or will purchase) your pack.",

    ubeerSubtitle: "Your ride through the musical city",
    ubeerDeparture: "DEPARTURE · your current position",
    ubeerDepartureStreet: "R das Giestas",
    ubeerWhere: "Where are we going?",
    ubeerDestinationPlaceholder: "Address",
    ubeerDestinationStreet: "Ubeer: destination street name",
    ubeerDestinationNumber: "Ubeer: destination street number",
    ubeerEstimate: "Estimate ride",
    ubeerRide: "Ubeer • ride",
    ubeerPrice: "$1 per block",
    ubeerBalance: "Balance: $0",
    ubeerNotice: "The ride uses virtual coins, ends the current training session and collects nearby trees and squares.",
    ubeerRequest: "Request ride",
    ubeerMapExplanation: "You can enter the address and street number or select the destination on the map, just as you do for the starting point/destination route.\n\nThe cost is 1 coin per block, but there is a strategy to avoid paying:\nIf you place tree assets in your achievements block after block along a route, the next time you travel that route, collection will be automatic if you are using Ubeer. Each tree stores up to 3 coins and each square stores up to 15 coins. You can ride Ubeer for free!\n\nThe notes will be played in simulator mode, but they do not generate earnings.",
    ubeerRequestExplanation: "Once a destination has been chosen, the ride price will appear. If you accept the ride, the car will pick up the musician and take them to their destination.\n\nIf you change your mind about the ride, simply tap Close.\n\nTip: Underground, Ubeer has another surprise.",

    routeMapExplanation: "If you type an address, a list of possibilities appears as you type. Street names are usually abbreviated with R without a \".\" (period). For avenida (avenue), use \"Av\"; for Marechal (Marshal), use \"Mal\", and so on.\n\nSince choosing a destination that is too far away is not a good idea, selecting an area on the map may be the best option. When you tap \"Select starting point on the map\", you can drag the map to find an area of interest. Press and hold the desired location and a red point will appear; then confirm in the box that opens on the screen.\n\nOnly 1 achievement is allowed per block, except for upgradable achievements, such as a rental house (which becomes an apartment building), an instrument store (which becomes a music shopping mall), trees (which become a square), etc.\n\nThis feature works for both the starting point and the destination.\n\nThe route only changes when you confirm with the button in the bottom-right corner.",
    gameFollowExplanation: "To follow the musician, the target must be selected. When it is disabled, the musician will not be followed. Use this feature to recenter the map after exploring it to view achievements or look for an address.",
    gameScoreExplanation: "The score area shows what the musician should play on their instrument. Notes are recognized and the musician walks across the map as the notes progress. A correctly played note turns green to show the musician their position in the score recognized by Corrida Musical.\n\nYou can play the score at any speed; what matters is playing the right note. If the instrument is out of tune, or if the embouchure or finger position on the violin puts the sound outside the note’s frequency range, the note may not be recognized, because the tolerance is not overly broad.\n\nAlso notice that the street’s key is shown next to the street name above the score. This matters because F-sharp minor has raised scale degrees, which may be the third, sixth and seventh. So do not assume you are playing A major when you see a key signature with 3 sharps!\n\nIf a note is too high for you to play or you do not know which note it is, tap your phone’s screen to skip to the next note. However, notes played by the simulator do not count toward your earnings!",
    gameNotesExplanation: "When you reach a destination, you can choose to add an instrument store. You can then upgrade your instrument and start earning money by walking along the streets. Each upgrade lets you earn more money.",
    gameWalletExplanation: "This box always shows your current balance, earnings and costs. Keep an eye on it so you do not run out of resources!",
    gameTimeExplanation: "This window shows the time elapsed from the starting point to the destination. Do not rush; go at your own pace.",
    gameCompassExplanation: "The red part of the compass always points toward your destination. The compass also helps you orient yourself at intersections, because \"right\" and \"left\" will not always be obvious. At intersections, a message may indicate \"southbound\", \"eastbound\", and so on. Just look at the compass to know which direction to follow.",

    gameClose: "Close",
    gameRestartExplanation: "This button restarts the game at any time or at the end of a route so you can repeat it. If you want to change the route for the next round, tap the route button between the gear and store buttons.",
    routeOrigin: "Starting point",
    routeDestination: "Destination",
    routeStreetName: "Street name",
    routeNumber: "Number",
    routeStreetPlaceholder: "Enter at least two letters",
    routeNumberPlaceholder: "No.",
    routeOriginStreet: "Starting point: street name",
    routeDestinationStreet: "Destination: street name",
    routeOriginNumber: "Starting point: street number",
    routeDestinationNumber: "Destination: street number",
    routeOriginMap: "Select starting point on the map",
    routeDestinationMap: "Select destination on the map",
    routeHint: "Offline search. Combine addresses and approximate points on the map. The route will only change when you confirm below.",
    routeCancel: "Cancel",
    routeConfirm: "Confirm",
    routeReference: "São Paulo · SP · Brazil",
    routeChooseStreet: "Select a street",
    routeNoResults: "No streets found. Try another part of the name.",
    routeMinQuery: "Enter at least two letters.",
    routeOriginMapFeedback: "Starting point selection on the map selected.",
    routeDestinationMapFeedback: "Destination selection on the map selected.",
    routeConfirmed: "Route confirmed in this simulation.",
    routeSuggestions: "Street suggestions",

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
    propertySubtitle: "Construye y gestiona tus logros",
    propertyCatalogItem: "ELEMENTO DEL CATÁLOGO",
    propertyFinancial: "Información financiera",
    propertyConstruction: "Construcción",
    propertyBalance: "Tu saldo",
    propertyBalanceValue: "0 monedas",
    propertyLocation: "Dirección y oportunidades",
    propertyOpportunities: "Oportunidades de construcción",
    propertyOpportunityHint: "Cada ronda completada permite una construcción o una mejora. Puedes mejorar propiedades existentes sin tener que llegar de nuevo a esa dirección.",
    propertyFinishRoute: "Completa una ruta para obtener una oportunidad de construcción.",
    propertyNoOpportunity: "No hay oportunidad de construcción en esta dirección",
    propertyUndergroundOnly: "Disponible solo en el subterráneo",
    propertySurfaceOnly: "Disponible solo en la superficie",
    propertyBuild: "Construir propiedad",
    propertyBuy: "Comprar",
    propertySell: "Vender propiedad",
    propertyClearHistory: "Borrar historial de propiedades",
    propertyPrevious: "Anterior",
    propertyNext: "Siguiente",
    propertyClearTitle: "¿Borrar propiedades?",
    propertyClearText: "¿Borrar todos los elementos conquistados y las inserciones pendientes? Se conservará el nombre del jugador.",
    propertyClear: "Borrar",
    propertyNoSales: "No hay propiedades disponibles para vender.",
    propertyExplanation: "Aquí estarán disponibles los elementos para tus logros. Cuando compres salas de presentaciones u otros elementos en la tienda de la pantalla de inicio (con dinero real para apoyar al desarrollador) y los descargues, también aparecerán en esta lista.\n\nEsta pantalla incluye todos los elementos disponibles cuando se desarrolló el Manual de Corrida Musical. Usa los botones para navegar y conocer el contenido.\n\nConsejo: Para saber qué partituras están disponibles en cada sala de presentaciones, usa el botón Info de la tienda donde compraste (o comprarás) tu paquete.",

    ubeerSubtitle: "Tu viaje por la ciudad musical",
    ubeerDeparture: "SALIDA · tu posición actual",
    ubeerDepartureStreet: "R das Giestas",
    ubeerWhere: "¿Adónde vamos?",
    ubeerDestinationPlaceholder: "Dirección",
    ubeerDestinationStreet: "Ubeer: nombre de la calle de destino",
    ubeerDestinationNumber: "Ubeer: número del destino",
    ubeerEstimate: "Estimar viaje",
    ubeerRide: "Ubeer • paseo",
    ubeerPrice: "$1 por manzana",
    ubeerBalance: "Saldo: $0",
    ubeerNotice: "El viaje utiliza monedas virtuales, termina el entrenamiento actual y recoge árboles y plazas cercanos.",
    ubeerRequest: "Solicitar viaje",
    ubeerMapExplanation: "Puedes escribir la dirección y el número o seleccionar el destino en el mapa, de la misma forma que en la ruta de origen/destino.\n\nEl coste es de 1 moneda por manzana, pero hay una estrategia para no pagar:\nSi colocas elementos de árboles en tus logros manzana tras manzana a lo largo de un trayecto, la próxima vez que pases por él, la recogida será automática si estás usando Ubeer. Cada árbol acumula hasta 3 monedas y cada plaza hasta 15 monedas. ¡Puedes viajar en Ubeer gratis!\n\nLas notas se tocarán en modo simulador, pero no generarán ingresos.",
    ubeerRequestExplanation: "Cuando hayas elegido un destino, aparecerá el precio del viaje. Si aceptas el viaje, el coche recogerá al músico y lo llevará hasta su destino.\n\nSi decides no hacer el viaje, basta con pulsar Cerrar.\n\nConsejo: En el subterráneo, Ubeer trae otra sorpresa.",

    routeMapExplanation: "Si escribes una dirección, aparecerá una lista de posibilidades mientras escribes. Las calles suelen abreviarse con R sin usar \".\" (punto). Para avenida, usa \"Av\"; para Marechal (Mariscal), usa \"Mal\", etc.\n\nComo no es buena idea elegir un destino demasiado lejano, la mejor opción puede ser seleccionar una zona en el mapa. Al pulsar \"Seleccionar origen en el mapa\", podrás arrastrar el mapa para encontrar una zona de interés. Mantén pulsado el lugar deseado y aparecerá un punto rojo; después confirma en el cuadro que se abre en pantalla.\n\nSolo se permite 1 logro por manzana, salvo que sea un logro que pueda evolucionar, como una casa de alquiler (que se convierte en un edificio), una tienda de instrumentos (que se convierte en un centro comercial musical), árboles (que se convierten en una plaza), etc.\n\nEsta función sirve tanto para el origen como para el destino.\n\nLa ruta solo cambia al confirmar con el botón de la esquina inferior derecha.",
    gameFollowExplanation: "Para seguir al músico, la diana debe estar marcada. Si está desactivada, no se seguirá al músico. Esta función sirve para volver a centrar el mapa después de explorarlo para ver los logros o buscar una dirección.",
    gameScoreExplanation: "El área de la partitura muestra lo que el músico debe tocar con su instrumento. Las notas se reconocerán y el músico caminará por el mapa a medida que avancen. La nota tocada correctamente se vuelve verde para indicar al músico en qué posición está dentro de la partitura reconocida por Corrida Musical.\n\nLa partitura se puede tocar a cualquier velocidad; lo importante es acertar la nota. Si el instrumento está desafinado, o si la embocadura o la posición de los dedos en el violín quedan fuera del rango de frecuencia de la nota, es posible que no se reconozca, porque la tolerancia no es demasiado amplia.\n\nObserva también que, junto al nombre de la calle, encima de la partitura, se indica la tonalidad de la calle. Esto es importante porque Fa sostenido menor tiene grados elevados en la escala, que pueden ser la tercera, la sexta y la séptima. Por eso, ¡no supongas que estás tocando La mayor cuando veas una armadura de clave con 3 sostenidos!\n\nSi alguna nota es demasiado aguda para que puedas tocarla o no sabes qué nota es, toca la pantalla del móvil para pasar a la siguiente nota. Sin embargo, ¡las notas ejecutadas por el simulador no se contabilizarán en los ingresos!",
    gameNotesExplanation: "Al llegar a un destino, puedes optar por añadir una tienda de instrumentos musicales. Así podrás mejorar tu instrumento y empezar a ganar dinero al caminar por las calles. Cada mejora te permitirá ganar más dinero.",
    gameWalletExplanation: "Este cuadro siempre mostrará tu saldo actual, ingresos y costes. ¡Vigílalo para no agotar tus recursos!",
    gameTimeExplanation: "Esta ventana muestra el tiempo transcurrido desde el origen hasta el destino. No te apresures; sigue tu ritmo.",
    gameCompassExplanation: "La parte roja de la brújula siempre apunta hacia tu destino. La brújula también sirve para orientarte al llegar a los cruces, porque \"derecha\" e \"izquierda\" no siempre serán evidentes. Al llegar a los cruces, el mensaje puede indicar \"hacia el sur\", \"hacia el este\", etc. Basta con mirar la brújula para saber qué dirección seguir.",

    gameClose: "Cerrar",
    gameRestartExplanation: "Este botón reinicia el juego en cualquier momento o al terminar una ruta para repetirla. Si quieres cambiar la ruta de la siguiente ronda, pulsa el botón de rutas situado entre el engranaje y la tienda.",
    routeOrigin: "Origen",
    routeDestination: "Destino",
    routeStreetName: "Nombre de la calle",
    routeNumber: "Número",
    routeStreetPlaceholder: "Escribe al menos dos letras",
    routeNumberPlaceholder: "N.º",
    routeOriginStreet: "Origen: nombre de la calle",
    routeDestinationStreet: "Destino: nombre de la calle",
    routeOriginNumber: "Origen: número del inmueble",
    routeDestinationNumber: "Destino: número del inmueble",
    routeOriginMap: "Seleccionar origen en el mapa",
    routeDestinationMap: "Seleccionar destino en el mapa",
    routeHint: "Búsqueda sin conexión. Combina direcciones y puntos aproximados en el mapa. La ruta solo cambiará al confirmar abajo.",
    routeCancel: "Cancelar",
    routeConfirm: "Confirmar",
    routeReference: "São Paulo · SP · Brasil",
    routeChooseStreet: "Selecciona la calle",
    routeNoResults: "No se ha encontrado ninguna calle. Prueba otra parte del nombre.",
    routeMinQuery: "Escribe al menos dos letras.",
    routeOriginMapFeedback: "Se ha activado la selección del origen en el mapa.",
    routeDestinationMapFeedback: "Se ha activado la selección del destino en el mapa.",
    routeConfirmed: "Ruta confirmada en esta simulación.",
    routeSuggestions: "Sugerencias de calles",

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
const routeDialog = document.querySelector('#route-dialog');
const ubeerDialog = document.querySelector('#ubeer-dialog');
const propertiesDialog = document.querySelector('#properties-dialog');
const propertyCatalog = JSON.parse(document.querySelector('#property-catalog-data').textContent);
const propertyNotice = document.querySelector('#property-notice-dialog');
let propertyIndex = 0;
let propertyNoticeKind = null;
let ubeerExplanationKey = null;
let ubeerExplanationTitleKey = null;
const routeStreets = ['R das Giestas','R das Baunilhas','R das Balsâmicas','R Pitinga','Av das Harmonias','Alameda dos Acordes'];
let routeMessageKey = null;
let gameExplanationKey = null;
let gameExplanationTitleKey = null;
let routeExplanationTitleKey = null;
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
  document.querySelectorAll('[data-game-i18n]').forEach(el => { el.textContent = t[el.dataset.gameI18n]; });
  document.querySelectorAll('[data-game-label]').forEach(el => {
    el.setAttribute('aria-label', t[el.dataset.gameLabel]);
    if (el.tagName === 'BUTTON') el.title = t[el.dataset.gameLabel];
  });
  document.querySelectorAll('[data-game-placeholder]').forEach(el => { el.placeholder = t[el.dataset.gamePlaceholder]; });
  if (gameExplanationKey) {
    document.querySelector('#game-explanation-copy').textContent = t[gameExplanationKey];
    document.querySelector('#game-explanation-title').textContent = t[gameExplanationTitleKey];
  }
  if (routeExplanationTitleKey) {
    document.querySelector('#route-explanation-title').textContent = t[routeExplanationTitleKey];
    document.querySelector('#route-explanation-copy').textContent = t.routeMapExplanation;
  }
  if (ubeerExplanationKey) {
    document.querySelector('#ubeer-explanation-title').textContent = t[ubeerExplanationTitleKey];
    document.querySelector('#ubeer-explanation-copy').textContent = t[ubeerExplanationKey];
  }
  if (routeMessageKey) document.querySelector('#route-status').textContent = t[routeMessageKey];
  renderProperties();
  if (propertyNoticeKind) renderPropertyNotice();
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
  const explanations = {
    restart:['gameRestartExplanation','gameRestart'],
    follow:['gameFollowExplanation','gameFollow'],
    score:['gameScoreExplanation','gameScore'],
    notes:['gameNotesExplanation','gameNotes'],
    balance:['gameWalletExplanation','gameWallet'],
    time:['gameTimeExplanation','gameTime'],
    compass:['gameCompassExplanation','gameCompass']
  };
  if (explanations[action]) showGameExplanation(...explanations[action]);
  if (action === 'route' || action === 'destination') {
    clearRouteSearch();
    setRouteMessage(null);
    updateRouteValidation();
    routeDialog.showModal();
  }
  // Reuse manual windows that already exist; return to the game when they close.
  if (action === 'library') document.querySelector('#library-dialog').showModal();
  if (action === 'settings') document.querySelector('#instrument-dialog').showModal();
  if (action === 'properties') {
    propertiesDialog.classList.add('has-properties-explanation');
    document.querySelector('.properties-explanation').hidden = false;
    renderProperties();
    document.querySelector('.properties-explanation>div').scrollTop = 0;
    propertiesDialog.showModal();
  }
  if (action === 'ubeer') {
    document.querySelector('#ubeer-suggestions').hidden = true;
    document.querySelector('#ubeer-search-status').hidden = true;
    updateUbeerEstimate();
    ubeerDialog.showModal();
  }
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

function showGameExplanation(key, titleKey) {
  gameExplanationKey = key;
  gameExplanationTitleKey = titleKey;
  game.classList.add('has-game-explanation');
  document.querySelector('.game-explanation').hidden = false;
  feedback.hidden = true;
  renderGameText();
  document.querySelector('.game-explanation>div').scrollTop = 0;
  document.querySelector('#game-explanation-title').focus({preventScroll:true});
}
function hideGameExplanation() {
  gameExplanationKey = null;
  game.classList.remove('has-game-explanation');
  document.querySelector('.game-explanation').hidden = true;
}
document.querySelector('[data-game-explanation-close]').addEventListener('click', hideGameExplanation);
game.addEventListener('close', hideGameExplanation);
function setRouteMessage(key) {
  routeMessageKey = key;
  const status = document.querySelector('#route-status');
  status.hidden = !key;
  status.textContent = key ? currentText()[key] : '';
}
function updateRouteValidation() {
  document.querySelector('#route-confirm').disabled = !['origin','destination'].every(field => {
    const street = document.querySelector(`#route-${field}-street`).value.trim();
    const number = Number(document.querySelector(`#route-${field}-number`).value);
    return street.length > 0 && Number.isInteger(number) && number >= 1 && number <= 999999;
  });
}
function clearRouteSearch() {
  routeDialog.querySelectorAll('.route-suggestions').forEach(el => { el.replaceChildren(); el.hidden = true; });
  routeDialog.querySelectorAll('.route-search-status').forEach(el => { el.textContent = ''; el.hidden = true; });
}
const normalizeStreet = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
routeDialog.querySelectorAll('[data-route-street]').forEach(input => input.addEventListener('input', () => {
  const field = input.dataset.routeStreet;
  const list = document.querySelector(`#route-${field}-suggestions`);
  const status = document.querySelector(`#route-${field}-search-status`);
  const query = normalizeStreet(input.value);
  const matches = query.length >= 2 ? routeStreets.filter(street => normalizeStreet(street).includes(query)) : [];
  list.replaceChildren(...matches.map(street => {
    const button = document.createElement('button');
    button.type = 'button';
    const name = document.createElement('strong'); name.textContent = street;
    const reference = document.createElement('small'); reference.textContent = currentText().routeReference;
    button.append(name, reference);
    button.addEventListener('click', () => {
      input.value = street;
      list.hidden = true; status.hidden = true;
      document.querySelector(`#route-${field}-number`).focus();
      updateRouteValidation();
      document.dispatchEvent(new CustomEvent('mcm:route-action', {detail:{action:'select-street',field,street}}));
    });
    return button;
  }));
  list.hidden = matches.length === 0;
  status.hidden = false;
  status.textContent = currentText()[query.length < 2 ? 'routeMinQuery' : matches.length ? 'routeChooseStreet' : 'routeNoResults'];
  setRouteMessage(null);
  updateRouteValidation();
}));
routeDialog.querySelectorAll('[data-route-number]').forEach(input => input.addEventListener('input', updateRouteValidation));
routeDialog.addEventListener('click', event => {
  const button = event.target.closest('[data-route-action]');
  if (!button) return;
  const action = button.dataset.routeAction;
  const endpoints = Object.fromEntries(['origin','destination'].map(field => [field, {
    street:document.querySelector(`#route-${field}-street`).value.trim(),
    number:Number(document.querySelector(`#route-${field}-number`).value)
  }]));
  document.dispatchEvent(new CustomEvent('mcm:route-action', {detail:{action,...endpoints}}));
  if (action === 'origin-map' || action === 'destination-map') {
    setRouteMessage(null);
    showRouteExplanation(action === 'origin-map' ? 'routeOriginMap' : 'routeDestinationMap');
  }
  if (action === 'cancel') routeDialog.close();
  if (action === 'confirm' && !button.disabled) {
    routeDialog.close();
    feedback.hidden = false;
    feedback.textContent = currentText().routeConfirmed;
  }
});
updateRouteValidation();

function showRouteExplanation(titleKey) {
  routeExplanationTitleKey = titleKey;
  routeDialog.classList.add('has-route-explanation');
  document.querySelector('.route-explanation').hidden = false;
  renderGameText();
  document.querySelector('.route-explanation>div').scrollTop = 0;
  document.querySelector('#route-explanation-title').focus({preventScroll:true});
}
function hideRouteExplanation() {
  routeExplanationTitleKey = null;
  routeDialog.classList.remove('has-route-explanation');
  document.querySelector('.route-explanation').hidden = true;
}
document.querySelector('[data-route-explanation-close]').addEventListener('click', hideRouteExplanation);
routeDialog.addEventListener('close', hideRouteExplanation);

function showUbeerExplanation(key, titleKey) {
  ubeerExplanationKey = key;
  ubeerExplanationTitleKey = titleKey;
  ubeerDialog.classList.add('has-ubeer-explanation');
  document.querySelector('.ubeer-explanation').hidden = false;
  renderGameText();
  document.querySelector('.ubeer-explanation>div').scrollTop = 0;
  document.querySelector('#ubeer-explanation-title').focus({preventScroll:true});
}
function hideUbeerExplanation() {
  ubeerExplanationKey = null;
  ubeerExplanationTitleKey = null;
  ubeerDialog.classList.remove('has-ubeer-explanation');
  document.querySelector('.ubeer-explanation').hidden = true;
}
function updateUbeerEstimate() {
  const street = document.querySelector('#ubeer-destination-street').value.trim();
  const number = Number(document.querySelector('#ubeer-destination-number').value);
  document.querySelector('#ubeer-estimate').disabled = !(street.length > 0 && Number.isInteger(number) && number >= 1 && number <= 999999);
}
document.querySelector('[data-ubeer-explanation-close]').addEventListener('click', hideUbeerExplanation);
ubeerDialog.addEventListener('close', hideUbeerExplanation);
ubeerDialog.addEventListener('click', event => {
  const button = event.target.closest('[data-ubeer-action]');
  if (!button) return;
  const action = button.dataset.ubeerAction;
  document.dispatchEvent(new CustomEvent('mcm:ubeer-action', {detail:{
    action,
    street:document.querySelector('#ubeer-destination-street').value.trim(),
    number:Number(document.querySelector('#ubeer-destination-number').value)
  }}));
  if (action === 'destination-map') showUbeerExplanation('ubeerMapExplanation', 'routeDestinationMap');
  if (action === 'request-ride') showUbeerExplanation('ubeerRequestExplanation', 'ubeerRequest');
  if (action === 'estimate') showUbeerExplanation('ubeerRequestExplanation', 'ubeerEstimate');
});
document.querySelector('#ubeer-destination-street').addEventListener('input', event => {
  const input = event.target;
  const query = normalizeStreet(input.value);
  const list = document.querySelector('#ubeer-suggestions');
  const status = document.querySelector('#ubeer-search-status');
  const matches = query.length >= 2 ? routeStreets.filter(street => normalizeStreet(street).includes(query)) : [];
  list.replaceChildren(...matches.map(street => {
    const button = document.createElement('button');
    button.type = 'button';
    const name = document.createElement('strong'); name.textContent = street;
    const reference = document.createElement('small'); reference.textContent = currentText().routeReference;
    button.append(name, reference);
    button.addEventListener('click', () => {
      input.value = street; list.hidden = true; status.hidden = true;
      document.querySelector('#ubeer-destination-number').focus();
      updateUbeerEstimate();
      document.dispatchEvent(new CustomEvent('mcm:ubeer-action', {detail:{action:'select-street',street}}));
    });
    return button;
  }));
  list.hidden = matches.length === 0;
  status.hidden = false;
  status.textContent = currentText()[query.length < 2 ? 'routeMinQuery' : matches.length ? 'routeChooseStreet' : 'routeNoResults'];
  updateUbeerEstimate();
});
document.querySelector('#ubeer-destination-number').addEventListener('input', updateUbeerEstimate);
updateUbeerEstimate();

function renderProperties() {
  const t = currentText();
  const item = propertyCatalog[propertyIndex];
  const copy = item.translations[document.documentElement.lang] || item.translations['pt-BR'];
  document.querySelector('#property-name').textContent = copy.name;
  document.querySelector('#property-description').textContent = copy.description;
  const image = document.querySelector('#property-image');
  if (image.getAttribute('src') !== item.image) image.src = item.image;
  image.alt = copy.name;
  document.querySelector('#property-purchase-image').setAttribute('aria-label', `${t.propertyBuy} ${copy.name}`);
  document.querySelector('#property-economics').replaceChildren(...copy.economics.map(row => {
    const entry = document.createElement('div'); entry.className = 'property-financial-row';
    const label = document.createElement('dt'); label.textContent = row.label;
    const value = document.createElement('dd'); value.textContent = `$${row.value}${row.suffix ? ' ' + row.suffix : ''}`;
    entry.append(label, value); return entry;
  }));
  document.querySelector('#property-price').textContent = `$${item.price}`;
  const notice = document.querySelector('#property-feature-notice');
  notice.textContent = copy.notice; notice.hidden = !copy.notice;
  document.querySelector('#property-restriction').textContent = item.environment === 'underground' ? t.propertyUndergroundOnly : t.propertyNoOpportunity;
  document.querySelector('#property-counter').textContent = `${propertyIndex + 1} / ${propertyCatalog.length}`;
  document.querySelector('#property-previous').disabled = propertyIndex === 0;
  document.querySelector('#property-next').disabled = propertyIndex === propertyCatalog.length - 1;
}
function renderPropertyNotice() {
  const t = currentText();
  const clearing = propertyNoticeKind === 'clear';
  document.querySelector('#property-notice-title').textContent = clearing ? t.propertyClearTitle : t.propertySell;
  document.querySelector('#property-notice-copy').textContent = clearing ? t.propertyClearText : t.propertyNoSales;
  document.querySelector('#property-clear-confirmation').hidden = !clearing;
  document.querySelector('#property-notice-close').hidden = clearing;
}
propertiesDialog.addEventListener('click', event => {
  const button = event.target.closest('[data-property-action]');
  if (!button) return;
  const action = button.dataset.propertyAction;
  document.dispatchEvent(new CustomEvent('mcm:property-action', {detail:{action,itemId:propertyCatalog[propertyIndex].id}}));
  if (action === 'previous' && propertyIndex > 0) propertyIndex -= 1;
  if (action === 'next' && propertyIndex < propertyCatalog.length - 1) propertyIndex += 1;
  if (action === 'previous' || action === 'next') {
    renderProperties();
    document.querySelector('.properties-scroll').scrollTop = 0;
  }
  if (action === 'sell' || action === 'clear') {
    propertyNoticeKind = action;
    renderPropertyNotice();
    propertyNotice.showModal();
  }
});
propertyNotice.addEventListener('close', () => { propertyNoticeKind = null; });
document.querySelector('[data-properties-explanation-close]').addEventListener('click', () => {
  propertiesDialog.classList.remove('has-properties-explanation');
  document.querySelector('.properties-explanation').hidden = true;
});
