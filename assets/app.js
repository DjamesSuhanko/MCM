const translations = {
  'pt-BR': {
    shopTitle: "Loja Musical",
    shopIntro: "Estabelecimentos e repertórios para sua cidade musical",
    shopUpdated: "Catálogo atualizado.",
    shopPurchases: "Compras",
    shopRefresh: "Atualizar",
    shopRestore: "Restaurar",
    shopBuy: "Comprar pacote",
    shopDownload: "Baixar pacote",
    shopInfo: "Informações do pacote",
    shopAvailable: "Disponível para compra",
    shopDownloadAvailable: "Disponível para baixar",
    shopInstalled: "Instalado",
    shopVersion: "Versão",
    shopCatalog: "Catálogo de pacotes",
    shopDetails: "Informações da Loja Musical",
    shopNames: ["Sala de Concertos", "Salão de Festas", "Teatro", "Apresentação Privada", "Taverna", "Contos de Fada", "Forçcas Armadas", "Sala de Videogame", "Sombrero Hall", "Apófis", "Cartoon Hall"],
    shopInfoText: "Informações sobre o conteúdo do pacote, incluindo nomes de partituras",
    shopBuyText: "Ao comprar o pacote, ele se tornará disponível para download a qualquer momento que desejar.",
    shopDownloadText: "Após baixado, o conteúdo estará disponível offline. É seu para sempre e pode ser baixado novamente, caso troque de aparelho ou algo assim.",
    shopRefreshText: "Atualizar a lista verifica se entrou algum pacote novo ou alguma nova versão dos pacotes existentes.",
    shopRestoreHtml: "<p>O botão <strong>Restaurar</strong> serve para recuperar o direito de baixar os pacotes pagos que o jogador já comprou anteriormente, sem precisar pagar novamente.</p>\n<p>É útil principalmente quando o jogador:</p><ul><li>Desinstala e reinstala o aplicativo.</li><li>Troca de celular.</li><li>Apaga os dados do aplicativo.</li><li>Encontra algum problema no reconhecimento de uma compra anterior.</li></ul>\n<h3>O que acontece ao pressioná-lo?</h3><ol><li>O aplicativo consulta as compras associadas à conta Google Play.</li><li>Envia as informações das compras ao servidor para validação.</li><li>Libera o download dos pacotes cuja compra foi confirmada.</li><li>Apresenta uma mensagem informando quais compras foram restauradas.</li></ol>\n<p><strong>Restaurar não baixa nem instala automaticamente os pacotes.</strong> Apenas recupera a autorização para baixá-los.</p>\n<h3>Diferença entre os dois botões</h3><table><thead><tr><th scope=\"col\">Botão</th><th scope=\"col\">Função</th></tr></thead><tbody><tr><th scope=\"row\">Atualizar</th><td>Atualiza o catálogo de pacotes, preços e disponibilidades.</td></tr><tr><th scope=\"row\">Restaurar</th><td>Recupera e revalida as compras anteriores.</td></tr></tbody></table>",

    shareCopy: "Compartilhe o link do Corrida Musical com os amigos.",
    appsCopy: "Conheça os outros apps de Djames Suhanko",
    instrumentTitle: "Instrumento",
    instrumentNames: ["Violino em Dó", "Clarinete soprano em Si♭", "Saxofone alto em Mi♭ (até F♯6)"],
    instrumentTranspose: "Transposição",
    instrumentWritten: "Escrita",
    instrumentSounding: "Som real",
    instrumentRange: "Faixa",
    instrumentMicrophone: "Microfone",
    instrumentOff: "desligado",
    instrumentSemitones: "semitons",
    commandDuration: "Duração do comando (semibreve)",
    commandDurationHint: "Sustentação contínua em milissegundos",
    commandDecrease: "Diminuir duração do comando",
    commandIncrease: "Aumentar duração do comando",
    audioDiagnostic: "Mostrar diagnóstico de áudio",
    audioDiagnosticText: "Nenhuma amostra recebida\ndesativado",
    instrumentInfo: "A pauta mostra a tonalidade da rua. A transposição do instrumento é aplicada somente ao som esperado. O microfone reconhece a nota esperada da melodia e os comandos de direção.",
    instrumentOptions: "Configurações do instrumento",
    instrumentExplanation: "<p>A primeira vez que for tocar, é necessário escolher a categoria do seu instrumento. \"Violino em Dó\" serve para qualquer instrumento em Dó, inclusive clarinete em Dó, trompete em Dó, flauta transversal etc.</p>\n<p>\"Clarinete soprano em Si bemol\" serve para qualquer instrumento em Si bemol, inclusive trompete em Si bemol, clarone em Si bemol etc.</p>\n<p>\"Saxofone alto em Mi bemol\" serve para qualquer instrumento transpositor em Mi bemol.</p>\n<p>Ao escolher o instrumento, a descrição dos recursos relacionados são dispostos logo abaixo da caixa de seleção.</p>\n<h3>Duração do comando (semibreve)</h3><p>A duração do comando é o tempo de sustentação da nota para que escolha uma direção ao chegar em um cruzamento. 1000 ms é o suficiente, mas opte pelo que for mais adequado à sua velocidade de reprodução das notas da partitura de dois compassos.</p>\n<h3>Mostrar diagnóstico de áudio</h3><p>Essa opção permite ver a captura de áudio e sua frequência, caso seja necessário.</p>",

    libraryTitle: "Biblioteca de Melodias",
    librarySubtitle: "Conteúdo para treino musical",
    libraryActive: "BIBLIOTECA ATIVA",
    librarySelected: "Newbie - Harmônica",
    libraryInstalled: "3 pacotes instalados · Disponíveis offline",
    libraryCatalog: "Catálogo de bibliotecas",
    libraryVariations: "3 variações",
    libraryNatural: "Natural",
    libraryMelodic: "Melódica",
    libraryHarmonic: "Harmônica",
    libraryKeys: "24 tonalidades · 12 maiores + 12 menores",
    libraryActivate: "Ativar",
    libraryDelete: "Excluir",
    libraryInUse: "Em uso",
    libraryCatalogLabel: "Catálogo de bibliotecas do aplicativo",
    libraryDetailsLabel: "Sobre as bibliotecas de melodias",
    libraryExplanation: "<p>As bibliotecas de melodias são utilizadas nas partituras de ruas. No pacote <strong>Newbie</strong> existem 3 variações:</p>\n<p>Cada pacote contém 12 escalas maiores e suas respectivas menores, sendo:</p>\n<p><strong>Escala menor natural:</strong> Usa <strong>6ª menor</strong> e <strong>7ª menor</strong> (fórmula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7</em>). Em <strong>Lá menor (Am)</strong>, as notas são: <strong>Lá – Si – Dó – Ré – Mi – Fá – Sol</strong>. Tem sonoridade mais introspectiva e suave.</p>\n<p><strong>Escala menor harmônica:</strong> Eleva o <strong>7º grau</strong> em meio tom em relação à natural, ficando com <strong>6ª menor</strong> e <strong>7ª maior</strong> (fórmula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – 7</em>). Em <strong>Lá menor</strong>, fica: <strong>Lá – Si – Dó – Ré – Mi – Fá – Sol♯</strong>. Cria tensão forte rumo à tônica e um toque mais dramático ou oriental.</p>\n<p><strong>Escala menor melódica:</strong> Eleva o <strong>6º e o 7º graus</strong> em meio tom na subida, ficando com <strong>6ª maior</strong> e <strong>7ª maior</strong> (fórmula ascendente: <em>1 – 2 – ♭3 – 4 – 5 – 6 – 7</em>). Em <strong>Lá menor</strong>, na subida, fica: <strong>Lá – Si – Dó – Ré – Mi – Fá♯ – Sol♯</strong>. Na música clássica tradicional, costuma descer como a menor natural; no <strong>jazz</strong> e na música contemporânea, é muito usada tanto na subida quanto na descida para evitar o salto de 1 tom e meio entre a 6ª menor e a 7ª maior.</p>\n<p>Você pode trocar a qualquer momento através do menu Downloads da tela do jogo. Experimente as variações e veja a que te agrada mais.</p>",

    tourTitle: "Tour",
    tourExplanation: "O Tour mostrará toda a interface e suas funcionalidades de forma guiada. Aqui no site você lê mais detalhes, mas não tem a experiência interativa com os elementos visuais. É fundamental passear pelo Tour usando o Corrida Musical.",
    tourOf: "de",
    tourPrevious: "Anterior",
    tourExit: "Sair",
    tourNext: "Próximo",
    tourFinish: "Concluir",
    tourProgress: "Progresso das mensagens do Tour",
    tourMessage: "Mensagem do Tour",
    tourSteps: [["Treinar", "Entre no mapa após conferir a afinação em Lá 440 Hz. Se o jogo já estiver aberto, você retoma de onde parou."], ["Novo treino", "Recomece do zero: a confirmação apaga moedas, imóveis, construções, melhorias e histórico. Mapas e conteúdos instalados são preservados. Para repetir só o percurso, use Reiniciar no jogo."], ["Tutorial", "Consulte as instruções escritas para entender como tocar, escolher caminhos e construir seu patrimônio musical."], ["Tour Guiado", "Explore os recursos com os destaques na tela. Use Anterior e Próximo para navegar ou Sair para retornar à tela inicial."], ["Biblioteca", "Baixe e selecione uma biblioteca de melodias para treinar. Os conteúdos instalados funcionam offline; o repertório dos palcos é separado."], ["Ajustes", "Escolha violino em Dó, clarinete em Si♭ ou sax alto em Mi♭. A transposição é aplicada à escuta, preservando as notas escritas da partitura."], ["Compartilhar", "Convide outros músicos compartilhando o link do aplicativo pelo Android."], ["Meus Apps", "Conheça os outros aplicativos musicais do desenvolvedor na Google Play."], ["Visite ClaveSol", "Visite o site ClaveSol para conhecer mais conteúdos musicais."], ["Loja Musical", "Instale pacotes gratuitos ou compre pacotes pagos pela Google Play. Use Restaurar para recuperar compras. Após instalar, o conteúdo funciona offline; construir o estabelecimento usa moedas do jogo."], ["Idioma", "Escolha o idioma da interface. Os textos do aplicativo e deste tour acompanham sua seleção."], ["Seu treino", "Confira o destino e a distância percorrida no cabeçalho. A rodada começa no primeiro passo e termina ao alcançar o destino."], ["Reiniciar", "Volte à origem para repetir o percurso, mantendo seu patrimônio. Reiniciar antes da chegada abandona a rodada, sem recompensa pela conclusão."], ["Biblioteca de Melodias", "Troque a biblioteca usada no treino. A classificação da biblioteca no início da rodada define a recompensa musical por concluí-la."], ["Configurações", "Confira o estado do microfone e ajuste o reconhecimento e o tempo de sustentação dos comandos. Confira o instrumento selecionado antes de tocar."], ["Rota", "Escolha origem e destino por rua e número ou pelo mapa: pressione e segure a via e confirme. A numeração é aproximada. Trocar o percurso abandona a rodada em andamento."], ["Minhas Propriedades", "Cada chegada válida libera uma construção no endereço. Selecione o local, veja o preço e toque na imagem para comprar com moedas do jogo. Oportunidades não usadas ficam guardadas."], ["Ubeer", "Escolha um destino por endereço ou mapa e confira a estimativa: $1 por quadra. O carro segue pelo simulador e coleta árvores e praças próximas na superfície. A viagem abandona a rodada em andamento."], ["Tela inicial", "Volte aos cards da tela inicial sem destruir o jogo. Ao tocar em Treinar novamente, você retoma a mesma sessão."], ["Mapa e exploração", "Arraste para explorar livremente e use a pinça ou os botões de zoom. Explorar o mapa não desloca o músico nem altera a distância percorrida."], ["Tempo", "O cronômetro começa no primeiro passo e para na chegada. Use-o para acompanhar a duração de cada percurso."], ["Saldo, ganhos e custos", "Acompanhe o dinheiro disponível e os movimentos da rodada. Toque em Saldo para abrir a carteira e consultar entradas, saídas e histórico."], ["Bônus por notas", "Melhorias de instrumento liberam bônus a cada 32 notas corretas reconhecidas pelo microfone no treino. O progresso fica salvo; simulações e comandos de direção não contam."], ["Bússola", "A ponta vermelha indica a direção do destino. Use essa referência para se orientar enquanto escolhe seu caminho."], ["Modo Seguir", "Este botão centraliza o músico e retoma o acompanhamento automático depois de você arrastar o mapa."], ["Zoom", "Use + e − para ver melhor as ruas e construções ou ampliar a área explorada. A posição real do músico permanece a mesma."], ["Partitura e simulador", "Toque as notas escritas para caminhar. Os dois compassos se alternam: o anterior muda na primeira nota do seguinte. Ao tocar na pauta, o simulador executa a próxima nota com som de piano."], ["Comandos de direção", "Nos cruzamentos, sustente a nota do caminho desejado pelo tempo configurado. Os cards mostram as saídas disponíveis; tocar em um card simula a escolha."], ["Chegada e próxima rodada", "Na chegada, escolha uma construção ou feche a vitrine. Confira o resumo e escolha Treinar mais para voltar à origem, ou Explorar o mapa para visitar imóveis e usar serviços no destino."], ["Minha Casa", "A primeira casa de origem é gratuita. Outras origens permitem comprar casas próprias. Toque em uma casa para melhorá-la até o nível 6; cada endereço conserva sua evolução."], ["Construções e evoluções", "Um endereço recebe um tipo de construção. Evolua com itens do mesmo tipo, respeitando o limite por rodada, mesmo fora do destino atual. Quatro casas viram um prédio e rendem aluguéis nas rodadas seguintes."], ["Árvores e praças", "Árvores guardam até $3; quatro formam uma praça, que guarda até $15. Após rodadas válidas, surgem valores para colher. Aproxime-se até 25 m e mantenha pressionado para coletar."], ["Lojas de Instrumentos", "Lojas rendem aluguéis; cada quatro formam um shopping. Toque no estabelecimento para comprar melhorias globais do instrumento, com bônus de $2, $4 ou $8 a cada 32 notas válidas."], ["Escolas de Música", "Matricule até cinco alunos, um por escola a cada rodada concluída. Cada aluno rende $2 e a manutenção custa $1 por rodada. Dívidas suspendem a escola até a regularização."], ["Venda de propriedades", "Em Minhas Propriedades, abra a venda e escolha uma unidade. Confira o valor e confirme: você recebe 60% do preço original, arredondado para baixo. Casas de origem ficam fora da venda."], ["Igrejas", "Aproxime-se até 25 m de uma igreja e toque nela para viajar gratuitamente a outra igreja sua. O salto abandona a rodada em andamento e mantém suas casas de origem."], ["Apresentações musicais", "Aproxime-se de um palco instalado e construído, escolha a música e toque até o fim. Pagamentos seguem o limite de cada pacote por rodada concluída. O simulador permite praticar, sem remuneração."], ["Subterrâneo", "Construa uma tampa gratuita em Minhas Propriedades. A até 25 m, toque para alternar ambientes sem mover o músico. Explore as mesmas ruas com visual escuro e construções exclusivas de pacotes compatíveis."], ["Construir em cada ambiente", "Cada ambiente mostra seus próprios imóveis; a tampa funciona nos dois. Escolha construções compatíveis com o ambiente atual e um endereço livre: uma conquista na superfície também ocupa esse endereço no subterrâneo."], ["Tour concluído", "Tudo pronto para explorar e fazer música! Toque em Concluir para voltar à tela inicial. Escolha sua biblioteca, confira o instrumento e comece a treinar."]],

    howToTrain: "Como treinar",
    appSteps: "Passos do aplicativo",
    fullTutorial: "Tutorial completo",
    firstMap: "Ao abrir o programa pela primeira vez, você deve baixar o mapa, exatamente como se fosse um GPS offline, como os tradicionais que eram usados antes do Google Maps.",
    tutorialSteps: [["Prepare o treino", ["Escolha sua Biblioteca de Melodias e seu instrumento em Ajustes.", "A biblioteca de melodias está no botão de Download na tela do jogo. Sem elas não é possível jogar, pois são as escalas de tonalidades dispostas nas ruas.", "É importante escolher o instrumento conforme sua tonalidade. Se for um instrumento em Dó, ele já é padrão. Se for um instrumento transpositor em Si bemol ou Mi bemol, tem que escolhê-lo no menu de engrenagem.", "Feitos esses passos, vá no botão de rota e selecione sua origem e seu destino. Pode ser digitando o nome da rua (normalmente digitando apenas a letra \"R\" seguido pelo nome da rua). Abrirão alguns endereços abaixo da caixa de entrada. Após selecionar o endereço, selecione o número.", "A segunda opção é pegar o ponto de origem e/ou destino diretamente no mapa. Em rotas, tem essa opção. Depois de pegar o endereço, basta confirmar."]], ["Leia a partitura", ["Toque as notas escritas nos dois compassos. Cada compasso finalizado é substituído enquanto você toca o outro. No começo é um pouco estranho, mas logo você perceberá que é exatamente como se estivesse trocando de linha no pentagrama.", "Você não precisa fazer a duração da nota. Pode usar estacato, martelato, notas longas e até errar a duração. O treino é livre, mas o avanço só acontece se você acertar a nota. Ao acertar a nota, o personagem começa a caminhar, um passo por nota."]], ["Continue pelos compassos", ["As tonalidades estão ao lado dos nomes das ruas. Acima do pentagrama tem a rua e a tonalidade também. Quando mudar de rua e for outra tonalidade, o compasso em andamento continuará, então o próximo compasso já estará na tonalidade da rua."]], ["Escolha a direção", ["Nos cruzamentos, observe os cards e sustente a nota da direção desejada pelo tempo configurado em Ajustes. O padrão é 3s, mas 1s é o suficiente."]], ["Chegue ao destino", ["Continue lendo e escolhendo as ruas até alcançar o destino e concluir a rodada. A chegada a cada destino dá o direito de comprar uma conquista com dinheiro virtual do jogo. Em outros menus você verá como se ganha e como se perde seu dinheirinho virtual."]], ["Simulador", ["Se uma nota estiver muito alta e você ainda não consegue atingir, pode usar o simulador. Basta tocar no pentagrama e a nota tocará, então passará para a próxima."]]],
    tutorialCards: ["Escolha sua Biblioteca de Melodias e seu instrumento em Ajustes. No treino, selecione a rota e ligue o microfone.", "Toque as notas escritas nos dois compassos. Cada novo ataque correto reconhecido faz o personagem caminhar. A transposição do instrumento é aplicada na escuta.", "Ao tocar a primeira nota do compasso seguinte, o compasso anterior recebe novas notas. Continue alternando entre os dois lados.", "Nos cruzamentos, observe os cards e sustente a nota da direção desejada pelo tempo configurado em Ajustes.", "Continue lendo e escolhendo as ruas até alcançar o destino e concluir a rodada."],

    afterTuning:'Após afinar, a tela do jogo será carregada, com um endereço qualquer da cidade de São Paulo - SP - Brasil.',
    exploreMenus:'Navegue pelos menus para saber tudo sobre o jogo.',
    resetTitle:'Novo treino', cancel:'Cancelar', eraseStart:'Apagar e começar',
    resetWarning:'Todo o progresso será apagado: conquistas, propriedades, construções, moedas virtuais e histórico. Mapas e bibliotecas MusicXML baixadas serão preservados. Esta ação não pode ser desfeita.',
    resetIntro:'O botão <strong>NOVO TREINO</strong> não serve simplesmente para iniciar um novo percurso. Ele funciona como uma <strong>reinicialização do progresso do jogo</strong>.',
    resetConfirmation:'Ao clicar nele, aparece uma janela de confirmação. Somente ao pressionar <strong>Apagar e começar</strong> é que a reinicialização acontece.',
    erasedTitle:'O que é apagado:',
    erased:['Todas as propriedades e suas evoluções.','Conquistas e construções.','Saldo acumulado e histórico financeiro.','Melhorias dos instrumentos.','Histórico de rodadas e oportunidades de construção.','Nome do jogador.','Origem e destino configurados.'],
    preservedTitle:'O que é preservado:',
    preserved:['Mapas baixados.','Bibliotecas de melodias instaladas.','Pacotes de apresentações instalados.','Configurações do instrumento.','Preferências gerais do aplicativo.'],

    title:'Manual do Corrida Musical', help:'Como jogar?', menuLabel:'Menus do aplicativo',
    train:'TREINAR', new:'NOVO TREINO', tutorial:'TUTORIAL', tour:'TOUR', library:'BIBLIOTECA', settings:'AJUSTES', share:'COMPARTILHAR', apps:'MEUS APPS', website:'VISITE CLAVESOL', shop:'LOJA MUSICAL',
    cancelTuning:'Cancelar afinação', language:'Idioma', languages:['Português (Brasil)','Inglês','Espanhol'], tuning:'Vamos afinar', tuningPrompt:'Primeiro, vamos afinar. Toque o Lá de afinação (440 Hz).', musicoolPromo:'O melhor afinador é o Musicool. Grátis!', beforeTraining:'Antes de começar',
    explanation:'Ao clicar em treinar, o aplicativo solicita a afinação do instrumento para que o reconhecimento das notas sejam mais precisas. Se quiser praticidade na afinação, use o Musicool, que também é gratuito.', store:'Musicool na Google Play', close:'Fechar',
    helpCopy:'Explore os botões para conhecer o aplicativo. Comece por TREINAR para entender a afinação antes do treino.', pending:'Esta seção do manual será apresentada em uma próxima etapa.', description:'Manual do Corrida Musical: conheça os menus e aprenda a usar o aplicativo.'
  },
  en: {
    shopTitle: "Music Store",
    shopIntro: "Venues and repertoire for your musical city",
    shopUpdated: "Catalog up to date.",
    shopPurchases: "Purchases",
    shopRefresh: "Refresh",
    shopRestore: "Restore",
    shopBuy: "Buy pack",
    shopDownload: "Download pack",
    shopInfo: "Pack information",
    shopAvailable: "Available to purchase",
    shopDownloadAvailable: "Available to download",
    shopInstalled: "Installed",
    shopVersion: "Version",
    shopCatalog: "Pack catalog",
    shopDetails: "Music Store information",
    shopNames: ["Concert Hall", "Party Hall", "Theater", "Private Performance", "Tavern", "Fairy Tales", "Armed Forces", "Video Game Room", "Sombrero Hall", "Apophis", "Cartoon Hall"],
    shopInfoText: "Information about the pack’s content, including score titles",
    shopBuyText: "Once you buy the pack, it will be available to download whenever you want.",
    shopDownloadText: "Once downloaded, the content will be available offline. It is yours forever and can be downloaded again if you switch devices or need it for another reason.",
    shopRefreshText: "Refreshing the list checks whether a new pack or a new version of an existing pack has been added.",
    shopRestoreHtml: "<p>The <strong>Restore</strong> button recovers the right to download paid packs the player has already purchased, without paying again.</p>\n<p>It is especially useful when the player:</p><ul><li>Uninstalls and reinstalls the app.</li><li>Switches phones.</li><li>Clears the app’s data.</li><li>Has a problem with a previous purchase not being recognized.</li></ul>\n<h3>What happens when you press it?</h3><ol><li>The app checks the purchases associated with the Google Play account.</li><li>It sends the purchase information to the server for validation.</li><li>It enables downloads for packs whose purchases have been confirmed.</li><li>It displays a message showing which purchases were restored.</li></ol>\n<p><strong>Restore does not automatically download or install packs.</strong> It only recovers permission to download them.</p>\n<h3>The difference between the two buttons</h3><table><thead><tr><th scope=\"col\">Button</th><th scope=\"col\">Function</th></tr></thead><tbody><tr><th scope=\"row\">Refresh</th><td>Updates the pack catalog, prices and availability.</td></tr><tr><th scope=\"row\">Restore</th><td>Recovers and revalidates previous purchases.</td></tr></tbody></table>",

    shareCopy: "Share the Corrida Musical link with your friends.",
    appsCopy: "Discover the other apps by Djames Suhanko",
    instrumentTitle: "Instrument",
    instrumentNames: ["Violin in C", "Soprano clarinet in B♭", "Alto saxophone in E♭ (up to F♯6)"],
    instrumentTranspose: "Transposition",
    instrumentWritten: "Written",
    instrumentSounding: "Sounding",
    instrumentRange: "Range",
    instrumentMicrophone: "Microphone",
    instrumentOff: "off",
    instrumentSemitones: "semitones",
    commandDuration: "Command duration (whole note)",
    commandDurationHint: "Continuous sustain in milliseconds",
    commandDecrease: "Decrease command duration",
    commandIncrease: "Increase command duration",
    audioDiagnostic: "Show audio diagnostics",
    audioDiagnosticText: "No samples received\ndisabled",
    instrumentInfo: "The staff shows the street’s key. Instrument transposition is applied only to the expected sound. The microphone recognizes the expected melody note and direction commands.",
    instrumentOptions: "Instrument settings",
    instrumentExplanation: "<p>The first time you play, you need to choose your instrument category. \"Violin in C\" works for any instrument in C, including C clarinet, C trumpet, concert flute, etc.</p>\n<p>\"Soprano clarinet in B-flat\" works for any instrument in B-flat, including B-flat trumpet, B-flat bass clarinet, etc.</p>\n<p>\"Alto saxophone in E-flat\" works for any transposing instrument in E-flat.</p>\n<p>When you choose the instrument, the related feature descriptions appear just below the selection box.</p>\n<h3>Command duration (whole note)</h3><p>The command duration is how long you sustain a note to choose a direction when you reach an intersection. 1000 ms is enough, but choose the value that best suits your speed when playing the notes in the two-measure score.</p>\n<h3>Show audio diagnostics</h3><p>This option lets you view the audio capture and its frequency when needed.</p>",

    libraryTitle: "Melody Library",
    librarySubtitle: "Content for musical training",
    libraryActive: "ACTIVE LIBRARY",
    librarySelected: "Newbie - Harmonic",
    libraryInstalled: "3 packs installed · Available offline",
    libraryCatalog: "Library catalog",
    libraryVariations: "3 variations",
    libraryNatural: "Natural",
    libraryMelodic: "Melodic",
    libraryHarmonic: "Harmonic",
    libraryKeys: "24 keys · 12 major + 12 minor",
    libraryActivate: "Activate",
    libraryDelete: "Delete",
    libraryInUse: "In use",
    libraryCatalogLabel: "App library catalog",
    libraryDetailsLabel: "About melody libraries",
    libraryExplanation: "<p>Melody libraries are used in the street scores. The <strong>Newbie</strong> pack has 3 variations:</p>\n<p>Each pack contains 12 major scales and their relative minor scales, as follows:</p>\n<p><strong>Natural minor scale:</strong> Uses a <strong>minor 6th</strong> and a <strong>minor 7th</strong> (formula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7</em>). In <strong>A minor (Am)</strong>, the notes are: <strong>A – B – C – D – E – F – G</strong>. It has a more introspective, gentle sound.</p>\n<p><strong>Harmonic minor scale:</strong> Raises the <strong>7th degree</strong> by a semitone relative to natural minor, resulting in a <strong>minor 6th</strong> and a <strong>major 7th</strong> (formula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – 7</em>). In <strong>A minor</strong>, the notes are: <strong>A – B – C – D – E – F – G♯</strong>. It creates strong tension toward the tonic and a more dramatic or Eastern flavor.</p>\n<p><strong>Melodic minor scale:</strong> Raises the <strong>6th and 7th degrees</strong> by a semitone when ascending, resulting in a <strong>major 6th</strong> and a <strong>major 7th</strong> (ascending formula: <em>1 – 2 – ♭3 – 4 – 5 – 6 – 7</em>). In <strong>A minor</strong>, ascending, the notes are: <strong>A – B – C – D – E – F♯ – G♯</strong>. In traditional classical music, it usually descends as natural minor; in <strong>jazz</strong> and contemporary music, it is widely used both ascending and descending to avoid the one-and-a-half-tone leap between the minor 6th and major 7th.</p>\n<p>You can switch at any time through the Downloads menu on the game screen. Try the variations and see which one you like best.</p>",

    tourTitle: "Tour",
    tourExplanation: "The Tour will guide you through the entire interface and its features. Here on the website you can read more details, but you do not get the interactive experience with the visual elements. It is essential to take the Tour in Corrida Musical.",
    tourOf: "of",
    tourPrevious: "Previous",
    tourExit: "Exit",
    tourNext: "Next",
    tourFinish: "Finish",
    tourProgress: "Tour message progress",
    tourMessage: "Tour message",
    tourSteps: [["Train", "Enter the map after checking your tuning at A 440 Hz. If the game is already open, you resume where you left off."], ["New training", "Start over from scratch: confirming erases coins, properties, buildings, upgrades and history. Maps and installed content are preserved. To repeat only the route, use Restart in the game."], ["Tutorial", "Read the written instructions to understand how to play, choose routes and build your musical assets."], ["Guided Tour", "Explore the features with on-screen highlights. Use Previous and Next to navigate, or Exit to return to the home screen."], ["Library", "Download and select a melody library for training. Installed content works offline; the repertoire for stages is separate."], ["Settings", "Choose violin in C, clarinet in B♭ or alto saxophone in E♭. Transposition is applied to listening while preserving the written notes in the score."], ["Share", "Invite other musicians by sharing the app link through Android."], ["My Apps", "Discover the developer’s other music apps on Google Play."], ["Visit ClaveSol", "Visit the ClaveSol website to discover more music content."], ["Music Store", "Install free packs or purchase paid packs through Google Play. Use Restore to recover purchases. Once installed, content works offline; building the establishment uses in-game coins."], ["Language", "Choose the interface language. The text in the app and this tour follows your selection."], ["Your training", "Check the destination and distance traveled in the header. The round starts with the first step and ends when you reach your destination."], ["Restart", "Return to the starting point to repeat the route while keeping your assets. Restarting before arrival abandons the round, with no completion reward."], ["Melody Library", "Change the library used for training. The library’s classification at the start of the round determines the musical reward for completing it."], ["Configuration", "Check the microphone status and adjust recognition and the command sustain time. Check the selected instrument before playing."], ["Route", "Choose a starting point and destination by street and number or on the map: press and hold the street, then confirm. Street numbering is approximate. Changing the route abandons the round in progress."], ["My Properties", "Each valid arrival unlocks one construction opportunity at the address. Select the location, check the price and tap the image to purchase with in-game coins. Unused opportunities are saved."], ["Ubeer", "Choose a destination by address or on the map and check the estimate: $1 per block. The car follows the simulator and collects nearby trees and squares on the surface. The ride abandons the round in progress."], ["Home screen", "Return to the home screen cards without destroying the game. When you tap Train again, you resume the same session."], ["Map and exploration", "Drag to explore freely, and use pinch gestures or the zoom buttons. Exploring the map does not move the musician or change the distance traveled."], ["Time", "The timer starts with the first step and stops on arrival. Use it to track how long each route takes."], ["Balance, earnings and costs", "Track your available money and the round’s transactions. Tap Balance to open the wallet and view income, expenses and history."], ["Note bonuses", "Instrument upgrades unlock bonuses for every 32 correct notes recognized by the microphone during training. Progress is saved; simulations and direction commands do not count."], ["Compass", "The red tip points toward your destination. Use it to orient yourself while choosing your path."], ["Follow mode", "This button centers the musician and resumes automatic tracking after you drag the map."], ["Zoom", "Use + and − to see streets and buildings more clearly or expand the area you can explore. The musician’s actual position stays the same."], ["Score and simulator", "Play the written notes to walk. The two measures alternate: the previous one changes on the first note of the next. Tapping the staff makes the simulator play the next note with a piano sound."], ["Direction commands", "At intersections, sustain the note for your chosen path for the configured time. The cards show the available exits; tapping a card simulates the choice."], ["Arrival and next round", "On arrival, choose a building or close the showcase. Check the summary and choose Train more to return to the starting point, or Explore the map to visit properties and use services at your destination."], ["My Home", "The first starting home is free. Other starting points let you buy your own homes. Tap a home to upgrade it up to level 6; each address keeps its upgrades."], ["Buildings and upgrades", "An address holds one building type. Upgrade with items of the same type, respecting the per-round limit, even outside the current destination. Four houses become an apartment building and generate rent in subsequent rounds."], ["Trees and squares", "Trees store up to $3; four form a square, which stores up to $15. After valid rounds, amounts become available to collect. Get within 25 m and press and hold to collect."], ["Instrument Stores", "Stores generate rent; every four form a shopping mall. Tap the establishment to buy global instrument upgrades, with bonuses of $2, $4 or $8 for every 32 valid notes."], ["Music Schools", "Enroll up to five students, one per school for each completed round. Each student generates $2, and maintenance costs $1 per round. Debts suspend the school until they are settled."], ["Selling properties", "In My Properties, open the sale option and choose a unit. Check the value and confirm: you receive 60% of the original price, rounded down. Starting homes are excluded from sales."], ["Churches", "Get within 25 m of a church and tap it to travel free to another church you own. The jump abandons the round in progress and keeps your starting homes."], ["Musical performances", "Approach an installed and built stage, choose the music and play through to the end. Payments follow each pack’s limit per completed round. The simulator lets you practice without payment."], ["Underground", "Build a free manhole cover in My Properties. Within 25 m, tap it to switch environments without moving the musician. Explore the same streets with a dark appearance and buildings exclusive to compatible packs."], ["Building in each environment", "Each environment shows its own properties; the manhole cover works in both. Choose buildings compatible with the current environment and an available address: an achievement on the surface also occupies that address underground."], ["Tour complete", "You are ready to explore and make music! Tap Finish to return to the home screen. Choose your library, check your instrument and start training."]],

    howToTrain: "How to train",
    appSteps: "App steps",
    fullTutorial: "Complete tutorial",
    firstMap: "When you open the program for the first time, you need to download the map, just like an offline GPS, such as the traditional devices used before Google Maps.",
    tutorialSteps: [["Prepare your training", ["Choose your Melody Library and your instrument in Settings.", "The melody library is available through the Download button on the game screen. You cannot play without these libraries, because they contain the musical scales laid out along the streets.", "It is important to choose the instrument according to its key. A C instrument is already the default. For a transposing instrument in B-flat or E-flat, you must select it in the gear menu.", "Once you have completed these steps, open the route button and select your starting point and destination. You can type the street name (usually just the letter \"R\" followed by the street name). Some addresses will appear below the input box. After selecting the address, select the street number.", "The second option is to pick the starting point and/or destination directly on the map. This option is available under Routes. Once you have picked the address, simply confirm."]], ["Read the score", ["Play the notes written in the two measures. Each completed measure is replaced while you play the other. It feels a little unusual at first, but you will soon realize it is just like moving to the next line on the staff.", "You do not need to follow the written note durations. You can use staccato, martellato, long notes, and even get the duration wrong. Practice is free, but you only advance when you play the correct note. When you get it right, the character starts walking, one step per note."]], ["Continue through the measures", ["The keys are shown next to the street names. The street and key are also displayed above the staff. When you turn onto a street in a different key, the current measure continues; the next measure will use the new street’s key."]], ["Choose a direction", ["At intersections, look at the cards and sustain the note for your chosen direction for the time configured in Settings. The default is 3 seconds, but 1 second is enough."]], ["Reach your destination", ["Keep reading and choosing streets until you reach your destination and complete the round. Reaching each destination gives you the right to buy an achievement with the game’s virtual money. Other menus explain how you earn and lose your virtual money."]], ["Simulator", ["If a note is too high and you cannot reach it yet, you can use the simulator. Simply tap the staff and the note will play, then advance to the next one."]]],
    tutorialCards: ["Choose your Melody Library and your instrument in Settings. During training, select the route and turn on the microphone.", "Play the notes written in the two measures. Each recognized correct note attack makes the character walk. Instrument transposition is applied during listening.", "When you play the first note of the next measure, the previous measure receives new notes. Keep alternating between the two sides.", "At intersections, look at the cards and sustain the note for your chosen direction for the time configured in Settings.", "Keep reading and choosing streets until you reach your destination and complete the round."],

    afterTuning:'After tuning, the game screen will load with a random address in the city of São Paulo - SP - Brazil.',
    exploreMenus:'Explore the menus to learn everything about the game.',
    resetTitle:'New training', cancel:'Cancel', eraseStart:'Erase and start',
    resetWarning:'All progress will be erased: achievements, properties, buildings, virtual coins and history. Downloaded maps and MusicXML libraries will be preserved. This action cannot be undone.',
    resetIntro:'The <strong>NEW TRAINING</strong> button does more than start a new route. It <strong>resets your game progress</strong>.',
    resetConfirmation:'Tapping it opens a confirmation window. The reset only happens when you press <strong>Erase and start</strong>.',
    erasedTitle:'What is erased:',
    erased:['All properties and their upgrades.','Achievements and buildings.','Accumulated balance and financial history.','Instrument upgrades.','Round history and building opportunities.','Player name.','Configured starting point and destination.'],
    preservedTitle:'What is preserved:',
    preserved:['Downloaded maps.','Installed melody libraries.','Installed performance packs.','Instrument settings.','General app preferences.'],

    title:'Corrida Musical Manual', help:'How to play?', menuLabel:'Application menus',
    train:'TRAIN', new:'NEW TRAINING', tutorial:'TUTORIAL', tour:'TOUR', library:'LIBRARY', settings:'SETTINGS', share:'SHARE', apps:'MY APPS', website:'VISIT CLAVESOL', shop:'MUSIC STORE',
    cancelTuning:'Cancel tuning', language:'Language', languages:['Portuguese (Brazil)','English','Spanish'], tuning:"Let’s tune", tuningPrompt:'First, let’s tune. Play the tuning A (440 Hz).', musicoolPromo:'The best tuner is Musicool. Free!', beforeTraining:'Before you begin',
    explanation:'When you tap Train, the app asks you to tune your instrument so that notes can be recognized more accurately. For convenient tuning, use Musicool, which is also free.', store:'Musicool on Google Play', close:'Close',
    helpCopy:'Explore the buttons to learn about the app. Start with TRAIN to understand tuning before your practice session.', pending:'This section of the manual will be introduced in a later stage.', description:'Corrida Musical Manual: explore the menus and learn how to use the app.'
  },
  es: {
    shopTitle: "Tienda Musical",
    shopIntro: "Establecimientos y repertorios para tu ciudad musical",
    shopUpdated: "Catálogo actualizado.",
    shopPurchases: "Compras",
    shopRefresh: "Actualizar",
    shopRestore: "Restaurar",
    shopBuy: "Comprar paquete",
    shopDownload: "Descargar paquete",
    shopInfo: "Información del paquete",
    shopAvailable: "Disponible para comprar",
    shopDownloadAvailable: "Disponible para descargar",
    shopInstalled: "Instalado",
    shopVersion: "Versión",
    shopCatalog: "Catálogo de paquetes",
    shopDetails: "Información de la Tienda Musical",
    shopNames: ["Sala de Conciertos", "Salón de Fiestas", "Teatro", "Presentación Privada", "Taberna", "Cuentos de Hadas", "Fuerzas Armadas", "Sala de Videojuegos", "Sombrero Hall", "Apofis", "Cartoon Hall"],
    shopInfoText: "Información sobre el contenido del paquete, incluidos los nombres de las partituras",
    shopBuyText: "Al comprar el paquete, estará disponible para descargar cuando quieras.",
    shopDownloadText: "Una vez descargado, el contenido estará disponible sin conexión. Es tuyo para siempre y puedes volver a descargarlo si cambias de dispositivo o lo necesitas por otro motivo.",
    shopRefreshText: "Actualizar la lista comprueba si se ha añadido algún paquete nuevo o una nueva versión de los paquetes existentes.",
    shopRestoreHtml: "<p>El botón <strong>Restaurar</strong> permite recuperar el derecho a descargar los paquetes de pago que el jugador ya compró, sin tener que pagar de nuevo.</p>\n<p>Es especialmente útil cuando el jugador:</p><ul><li>Desinstala y reinstala la aplicación.</li><li>Cambia de móvil.</li><li>Borra los datos de la aplicación.</li><li>Tiene problemas con el reconocimiento de una compra anterior.</li></ul>\n<h3>¿Qué ocurre al pulsarlo?</h3><ol><li>La aplicación consulta las compras asociadas a la cuenta de Google Play.</li><li>Envía la información de las compras al servidor para su validación.</li><li>Habilita la descarga de los paquetes cuya compra se haya confirmado.</li><li>Muestra un mensaje indicando qué compras se han restaurado.</li></ol>\n<p><strong>Restaurar no descarga ni instala los paquetes automáticamente.</strong> Solo recupera la autorización para descargarlos.</p>\n<h3>Diferencia entre los dos botones</h3><table><thead><tr><th scope=\"col\">Botón</th><th scope=\"col\">Función</th></tr></thead><tbody><tr><th scope=\"row\">Actualizar</th><td>Actualiza el catálogo de paquetes, los precios y la disponibilidad.</td></tr><tr><th scope=\"row\">Restaurar</th><td>Recupera y vuelve a validar las compras anteriores.</td></tr></tbody></table>",

    shareCopy: "Comparte el enlace de Corrida Musical con tus amigos.",
    appsCopy: "Conoce las otras apps de Djames Suhanko",
    instrumentTitle: "Instrumento",
    instrumentNames: ["Violín en Do", "Clarinete soprano en Si♭", "Saxofón alto en Mi♭ (hasta Fa♯6)"],
    instrumentTranspose: "Transposición",
    instrumentWritten: "Escritura",
    instrumentSounding: "Sonido real",
    instrumentRange: "Rango",
    instrumentMicrophone: "Micrófono",
    instrumentOff: "apagado",
    instrumentSemitones: "semitonos",
    commandDuration: "Duración del comando (redonda)",
    commandDurationHint: "Sostenimiento continuo en milisegundos",
    commandDecrease: "Reducir duración del comando",
    commandIncrease: "Aumentar duración del comando",
    audioDiagnostic: "Mostrar diagnóstico de audio",
    audioDiagnosticText: "No se han recibido muestras\ndesactivado",
    instrumentInfo: "El pentagrama muestra la tonalidad de la calle. La transposición del instrumento solo se aplica al sonido esperado. El micrófono reconoce la nota esperada de la melodía y los comandos de dirección.",
    instrumentOptions: "Configuración del instrumento",
    instrumentExplanation: "<p>La primera vez que vayas a tocar, debes elegir la categoría de tu instrumento. \"Violín en Do\" sirve para cualquier instrumento en Do, incluidos el clarinete en Do, la trompeta en Do, la flauta travesera, etc.</p>\n<p>\"Clarinete soprano en Si bemol\" sirve para cualquier instrumento en Si bemol, incluidos la trompeta en Si bemol, el clarinete bajo en Si bemol, etc.</p>\n<p>\"Saxofón alto en Mi bemol\" sirve para cualquier instrumento transpositor en Mi bemol.</p>\n<p>Al elegir el instrumento, las descripciones de las funciones relacionadas aparecen justo debajo del cuadro de selección.</p>\n<h3>Duración del comando (redonda)</h3><p>La duración del comando es el tiempo que se mantiene la nota para elegir una dirección al llegar a un cruce. 1000 ms es suficiente, pero elige lo que mejor se adapte a tu velocidad al tocar las notas de la partitura de dos compases.</p>\n<h3>Mostrar diagnóstico de audio</h3><p>Esta opción permite ver la captura de audio y su frecuencia cuando sea necesario.</p>",

    libraryTitle: "Biblioteca de Melodías",
    librarySubtitle: "Contenido para entrenamiento musical",
    libraryActive: "BIBLIOTECA ACTIVA",
    librarySelected: "Newbie - Armónica",
    libraryInstalled: "3 paquetes instalados · Disponibles sin conexión",
    libraryCatalog: "Catálogo de bibliotecas",
    libraryVariations: "3 variaciones",
    libraryNatural: "Natural",
    libraryMelodic: "Melódica",
    libraryHarmonic: "Armónica",
    libraryKeys: "24 tonalidades · 12 mayores + 12 menores",
    libraryActivate: "Activar",
    libraryDelete: "Eliminar",
    libraryInUse: "En uso",
    libraryCatalogLabel: "Catálogo de bibliotecas de la aplicación",
    libraryDetailsLabel: "Sobre las bibliotecas de melodías",
    libraryExplanation: "<p>Las bibliotecas de melodías se utilizan en las partituras de las calles. El paquete <strong>Newbie</strong> tiene 3 variaciones:</p>\n<p>Cada paquete contiene 12 escalas mayores y sus respectivas menores relativas, que son:</p>\n<p><strong>Escala menor natural:</strong> Usa <strong>6ª menor</strong> y <strong>7ª menor</strong> (fórmula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7</em>). En <strong>La menor (Am)</strong>, las notas son: <strong>La – Si – Do – Re – Mi – Fa – Sol</strong>. Tiene una sonoridad más introspectiva y suave.</p>\n<p><strong>Escala menor armónica:</strong> Eleva el <strong>7º grado</strong> un semitono respecto a la natural, quedando con <strong>6ª menor</strong> y <strong>7ª mayor</strong> (fórmula: <em>1 – 2 – ♭3 – 4 – 5 – ♭6 – 7</em>). En <strong>La menor</strong>, queda: <strong>La – Si – Do – Re – Mi – Fa – Sol♯</strong>. Crea una fuerte tensión hacia la tónica y un toque más dramático u oriental.</p>\n<p><strong>Escala menor melódica:</strong> Eleva el <strong>6º y el 7º grados</strong> un semitono al ascender, quedando con <strong>6ª mayor</strong> y <strong>7ª mayor</strong> (fórmula ascendente: <em>1 – 2 – ♭3 – 4 – 5 – 6 – 7</em>). En <strong>La menor</strong>, al ascender, queda: <strong>La – Si – Do – Re – Mi – Fa♯ – Sol♯</strong>. En la música clásica tradicional, suele descender como la menor natural; en el <strong>jazz</strong> y la música contemporánea, se utiliza mucho tanto al ascender como al descender para evitar el salto de un tono y medio entre la 6ª menor y la 7ª mayor.</p>\n<p>Puedes cambiar en cualquier momento desde el menú Descargas de la pantalla del juego. Prueba las variaciones y descubre cuál te gusta más.</p>",

    tourTitle: "Recorrido",
    tourExplanation: "El recorrido te mostrará toda la interfaz y sus funciones de forma guiada. Aquí en el sitio puedes leer más detalles, pero no tendrás la experiencia interactiva con los elementos visuales. Es fundamental hacer el recorrido en Corrida Musical.",
    tourOf: "de",
    tourPrevious: "Anterior",
    tourExit: "Salir",
    tourNext: "Siguiente",
    tourFinish: "Finalizar",
    tourProgress: "Progreso de los mensajes del recorrido",
    tourMessage: "Mensaje del recorrido",
    tourSteps: [["Entrenar", "Entra en el mapa después de comprobar la afinación en La 440 Hz. Si el juego ya está abierto, retomas donde lo dejaste."], ["Nuevo entrenamiento", "Empieza de cero: la confirmación borra monedas, propiedades, construcciones, mejoras e historial. Se conservan los mapas y contenidos instalados. Para repetir solo la ruta, usa Reiniciar en el juego."], ["Tutorial", "Consulta las instrucciones escritas para entender cómo tocar, elegir caminos y construir tu patrimonio musical."], ["Recorrido guiado", "Explora las funciones con elementos destacados en pantalla. Usa Anterior y Siguiente para navegar, o Salir para volver a la pantalla de inicio."], ["Biblioteca", "Descarga y selecciona una biblioteca de melodías para entrenar. Los contenidos instalados funcionan sin conexión; el repertorio de los escenarios es independiente."], ["Ajustes", "Elige violín en Do, clarinete en Si♭ o saxofón alto en Mi♭. La transposición se aplica a la escucha, conservando las notas escritas de la partitura."], ["Compartir", "Invita a otros músicos compartiendo el enlace de la aplicación mediante Android."], ["Mis Apps", "Conoce las otras aplicaciones musicales del desarrollador en Google Play."], ["Visita ClaveSol", "Visita el sitio ClaveSol para descubrir más contenidos musicales."], ["Tienda Musical", "Instala paquetes gratuitos o compra paquetes de pago en Google Play. Usa Restaurar para recuperar compras. Una vez instalado, el contenido funciona sin conexión; construir el establecimiento utiliza monedas del juego."], ["Idioma", "Elige el idioma de la interfaz. Los textos de la aplicación y de este recorrido siguen tu selección."], ["Tu entrenamiento", "Consulta el destino y la distancia recorrida en el encabezado. La ronda empieza con el primer paso y termina al llegar al destino."], ["Reiniciar", "Vuelve al origen para repetir la ruta conservando tu patrimonio. Reiniciar antes de llegar abandona la ronda, sin recompensa por completarla."], ["Biblioteca de Melodías", "Cambia la biblioteca utilizada en el entrenamiento. La clasificación de la biblioteca al inicio de la ronda define la recompensa musical por completarla."], ["Configuración", "Comprueba el estado del micrófono y ajusta el reconocimiento y el tiempo de sostenimiento de los comandos. Revisa el instrumento seleccionado antes de tocar."], ["Ruta", "Elige origen y destino por calle y número o en el mapa: mantén pulsada la vía y confirma. La numeración es aproximada. Cambiar la ruta abandona la ronda en curso."], ["Mis Propiedades", "Cada llegada válida desbloquea una construcción en la dirección. Selecciona el lugar, consulta el precio y toca la imagen para comprar con monedas del juego. Las oportunidades no utilizadas quedan guardadas."], ["Ubeer", "Elige un destino por dirección o en el mapa y consulta la estimación: $1 por manzana. El coche sigue el simulador y recoge árboles y plazas cercanos en la superficie. El viaje abandona la ronda en curso."], ["Pantalla de inicio", "Vuelve a las tarjetas de la pantalla de inicio sin destruir el juego. Al pulsar Entrenar de nuevo, retomas la misma sesión."], ["Mapa y exploración", "Arrastra para explorar libremente y usa el gesto de pinza o los botones de zoom. Explorar el mapa no desplaza al músico ni cambia la distancia recorrida."], ["Tiempo", "El cronómetro empieza con el primer paso y se detiene al llegar. Úsalo para seguir la duración de cada ruta."], ["Saldo, ingresos y costes", "Consulta el dinero disponible y los movimientos de la ronda. Toca Saldo para abrir la cartera y consultar ingresos, gastos e historial."], ["Bonificaciones por notas", "Las mejoras del instrumento desbloquean bonificaciones por cada 32 notas correctas reconocidas por el micrófono durante el entrenamiento. El progreso queda guardado; las simulaciones y los comandos de dirección no cuentan."], ["Brújula", "La punta roja indica la dirección del destino. Usa esta referencia para orientarte al elegir el camino."], ["Modo Seguir", "Este botón centra al músico y retoma el seguimiento automático después de arrastrar el mapa."], ["Zoom", "Usa + y − para ver mejor las calles y construcciones o ampliar el área explorada. La posición real del músico permanece igual."], ["Partitura y simulador", "Toca las notas escritas para caminar. Los dos compases se alternan: el anterior cambia con la primera nota del siguiente. Al tocar el pentagrama, el simulador ejecuta la siguiente nota con sonido de piano."], ["Comandos de dirección", "En los cruces, mantén la nota del camino deseado durante el tiempo configurado. Las tarjetas muestran las salidas disponibles; tocar una tarjeta simula la elección."], ["Llegada y siguiente ronda", "Al llegar, elige una construcción o cierra el escaparate. Consulta el resumen y elige Entrenar más para volver al origen, o Explorar el mapa para visitar propiedades y usar servicios en el destino."], ["Mi Casa", "La primera casa de origen es gratuita. Otros orígenes permiten comprar casas propias. Toca una casa para mejorarla hasta el nivel 6; cada dirección conserva su evolución."], ["Construcciones y mejoras", "Una dirección admite un tipo de construcción. Mejora con elementos del mismo tipo, respetando el límite por ronda, incluso fuera del destino actual. Cuatro casas se convierten en un edificio y generan alquileres en las siguientes rondas."], ["Árboles y plazas", "Los árboles guardan hasta $3; cuatro forman una plaza, que guarda hasta $15. Tras rondas válidas, aparecen cantidades para recoger. Acércate a 25 m o menos y mantén pulsado para recoger."], ["Tiendas de Instrumentos", "Las tiendas generan alquileres; cada cuatro forman un centro comercial. Toca el establecimiento para comprar mejoras globales del instrumento, con bonificaciones de $2, $4 u $8 por cada 32 notas válidas."], ["Escuelas de Música", "Matricula hasta cinco alumnos, uno por escuela por cada ronda completada. Cada alumno genera $2 y el mantenimiento cuesta $1 por ronda. Las deudas suspenden la escuela hasta que se regularicen."], ["Venta de propiedades", "En Mis Propiedades, abre la venta y elige una unidad. Consulta el valor y confirma: recibes el 60% del precio original, redondeado hacia abajo. Las casas de origen quedan excluidas de la venta."], ["Iglesias", "Acércate a 25 m o menos de una iglesia y tócala para viajar gratis a otra iglesia tuya. El salto abandona la ronda en curso y conserva tus casas de origen."], ["Presentaciones musicales", "Acércate a un escenario instalado y construido, elige la música y toca hasta el final. Los pagos siguen el límite de cada paquete por ronda completada. El simulador permite practicar sin remuneración."], ["Subterráneo", "Construye una tapa de alcantarilla gratuita en Mis Propiedades. A 25 m o menos, tócala para cambiar de ambiente sin mover al músico. Explora las mismas calles con aspecto oscuro y construcciones exclusivas de paquetes compatibles."], ["Construir en cada ambiente", "Cada ambiente muestra sus propias propiedades; la tapa funciona en ambos. Elige construcciones compatibles con el ambiente actual y una dirección libre: un logro en la superficie también ocupa esa dirección en el subterráneo."], ["Recorrido completado", "¡Todo listo para explorar y hacer música! Pulsa Finalizar para volver a la pantalla de inicio. Elige tu biblioteca, comprueba el instrumento y empieza a entrenar."]],

    howToTrain: "Cómo entrenar",
    appSteps: "Pasos de la aplicación",
    fullTutorial: "Tutorial completo",
    firstMap: "Al abrir el programa por primera vez, debes descargar el mapa, exactamente como un GPS sin conexión, como los dispositivos tradicionales que se usaban antes de Google Maps.",
    tutorialSteps: [["Prepara el entrenamiento", ["Elige tu Biblioteca de Melodías y tu instrumento en Ajustes.", "La biblioteca de melodías se encuentra en el botón de Descarga de la pantalla del juego. Sin ellas no se puede jugar, ya que son las escalas de tonalidades distribuidas por las calles.", "Es importante elegir el instrumento según su tonalidad. Un instrumento en Do ya es la opción predeterminada. Si es un instrumento transpositor en Si bemol o Mi bemol, debes seleccionarlo en el menú del engranaje.", "Una vez completados estos pasos, ve al botón de ruta y selecciona el origen y el destino. Puedes escribir el nombre de la calle (normalmente basta con la letra \"R\" seguida del nombre de la calle). Aparecerán algunas direcciones debajo del campo de entrada. Tras seleccionar la dirección, selecciona el número.", "La segunda opción es elegir el punto de origen y/o destino directamente en el mapa. En Rutas está disponible esta opción. Después de elegir la dirección, solo tienes que confirmar."]], ["Lee la partitura", ["Toca las notas escritas en los dos compases. Cada compás terminado se sustituye mientras tocas el otro. Al principio resulta un poco extraño, pero pronto verás que es exactamente como cambiar de línea en el pentagrama.", "No necesitas respetar la duración de la nota. Puedes usar staccato, martellato, notas largas e incluso equivocarte en la duración. La práctica es libre, pero solo avanzas si aciertas la nota. Al acertar, el personaje empieza a caminar, un paso por nota."]], ["Continúa por los compases", ["Las tonalidades aparecen junto a los nombres de las calles. La calle y la tonalidad también se muestran encima del pentagrama. Al cambiar a una calle con otra tonalidad, el compás en curso continuará; el siguiente compás ya estará en la tonalidad de la nueva calle."]], ["Elige la dirección", ["En los cruces, observa las tarjetas y mantén la nota de la dirección deseada durante el tiempo configurado en Ajustes. El valor predeterminado es de 3 segundos, pero 1 segundo es suficiente."]], ["Llega al destino", ["Sigue leyendo y eligiendo las calles hasta alcanzar el destino y completar la ronda. Llegar a cada destino te da derecho a comprar un logro con dinero virtual del juego. En otros menús verás cómo se gana y cómo se pierde ese dinerito virtual."]], ["Simulador", ["Si una nota es demasiado aguda y todavía no puedes alcanzarla, puedes usar el simulador. Basta con tocar el pentagrama para que suene la nota y pase a la siguiente."]]],
    tutorialCards: ["Elige tu Biblioteca de Melodías y tu instrumento en Ajustes. En el entrenamiento, selecciona la ruta y activa el micrófono.", "Toca las notas escritas en los dos compases. Cada ataque correcto reconocido hace caminar al personaje. La transposición del instrumento se aplica durante la escucha.", "Al tocar la primera nota del siguiente compás, el compás anterior recibe notas nuevas. Continúa alternando entre ambos lados.", "En los cruces, observa las tarjetas y mantén la nota de la dirección deseada durante el tiempo configurado en Ajustes.", "Sigue leyendo y eligiendo las calles hasta alcanzar el destino y completar la ronda."],

    afterTuning:'Después de afinar, se cargará la pantalla del juego con una dirección cualquiera de la ciudad de São Paulo - SP - Brasil.',
    exploreMenus:'Explora los menús para saber todo sobre el juego.',
    resetTitle:'Nuevo entrenamiento', cancel:'Cancelar', eraseStart:'Borrar y empezar',
    resetWarning:'Se borrará todo el progreso: logros, propiedades, construcciones, monedas virtuales e historial. Se conservarán los mapas y las bibliotecas MusicXML descargadas. Esta acción no se puede deshacer.',
    resetIntro:'El botón <strong>NUEVO ENTRENAMIENTO</strong> no sirve simplemente para iniciar una nueva ruta. Funciona como un <strong>reinicio del progreso del juego</strong>.',
    resetConfirmation:'Al pulsarlo, aparece una ventana de confirmación. El reinicio solo ocurre al pulsar <strong>Borrar y empezar</strong>.',
    erasedTitle:'Lo que se borra:',
    erased:['Todas las propiedades y sus mejoras.','Logros y construcciones.','Saldo acumulado e historial financiero.','Mejoras de los instrumentos.','Historial de rondas y oportunidades de construcción.','Nombre del jugador.','Origen y destino configurados.'],
    preservedTitle:'Lo que se conserva:',
    preserved:['Mapas descargados.','Bibliotecas de melodías instaladas.','Paquetes de presentaciones instalados.','Configuración del instrumento.','Preferencias generales de la aplicación.'],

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
const reset = document.querySelector('#reset-dialog');
const tutorial = document.querySelector('#tutorial-dialog');
const library = document.querySelector('#library-dialog');
const shopDialog = document.querySelector('#shop-dialog');
const shopOwned = new Set();
const shopDownloaded = new Set();
let shopMessage = null;
const instrumentDialog = document.querySelector('#instrument-dialog');
const instrumentChoice = document.querySelector('#instrument-choice');
// Profile values match InstrumentProfiles.cpp in the reference app.
const instrumentProfiles = [
  { transpose: 0, low: 55, high: 100 },
  { transpose: -2, low: 52, high: 96 },
  { transpose: -9, low: 58, high: 90 }
];
const tour = document.querySelector('#tour-dialog');
let tourIndex = 0;
let activeLanguage = 'pt-BR';
let infoAction = 'help';
function updateInfo() {
  const t = translations[activeLanguage];
  document.querySelector('#info-title').textContent = t[infoAction];
  const copy = { help: t.helpCopy, share: t.shareCopy, apps: t.appsCopy };
  document.querySelector('#info-copy').textContent = copy[infoAction] ?? t.pending;
  document.querySelector('#info-app-link').hidden = infoAction !== 'apps';
}
function renderTutorial(t) {
  const details = t.tutorialSteps.map(([title, paragraphs], index) => {
    const section = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = `${index + 1}. ${title}`;
    section.append(heading);
    paragraphs.forEach((text, paragraphIndex) => {
      const paragraph = document.createElement('p');
      paragraph.className = 'explanation-copy';
      if (index === 0 && paragraphIndex === 0) {
        const bold = document.createElement('strong'); bold.textContent = text; paragraph.append(bold);
      } else paragraph.textContent = text;
      section.append(paragraph);
    });
    return section;
  });
  document.querySelector('[data-tutorial-details]').replaceChildren(...details);
  const cards = t.tutorialCards.map((text, index) => {
    const card = document.createElement('li');
    const number = document.createElement('span');
    number.className = 'step-number'; number.textContent = index + 1; number.setAttribute('aria-hidden', 'true');
    const copy = document.createElement('div');
    const heading = document.createElement('h3'); heading.textContent = t.tutorialSteps[index][0];
    const paragraph = document.createElement('p'); paragraph.textContent = text;
    copy.append(heading, paragraph); card.append(number, copy);
    return card;
  });
  document.querySelector('[data-tutorial-cards]').replaceChildren(...cards);
}
function renderTour() {
  const t = translations[activeLanguage];
  const [title, text] = t.tourSteps[tourIndex];
  document.querySelector('#tour-counter').textContent = `${tourIndex + 1} ${t.tourOf} ${t.tourSteps.length}`;
  const progress = document.querySelector('#tour-progress');
  progress.max = t.tourSteps.length;
  progress.value = tourIndex + 1;
  document.querySelector('#tour-message-title').textContent = title;
  document.querySelector('#tour-message-text').textContent = text;
  document.querySelector('#tour-previous').disabled = tourIndex === 0;
  document.querySelector('#tour-next').textContent = tourIndex === t.tourSteps.length - 1 ? t.tourFinish : t.tourNext;
  document.querySelector('.tour-message').scrollTop = 0;
}
function renderInstrument() {
  const t = translations[activeLanguage];
  const profile = instrumentProfiles[Number(instrumentChoice.value)];
  [...instrumentChoice.options].forEach((option, index) => { option.textContent = t.instrumentNames[index]; });
  const noteName = midi => `${['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'][midi % 12]}${Math.floor(midi / 12) - 1}`;
  const frequency = midi => (440 * 2 ** ((midi - 69) / 12)).toFixed(1);
  document.querySelector('#instrument-transpose').textContent = `${profile.transpose} ${t.instrumentSemitones}`;
  document.querySelector('#instrument-written').textContent = `${noteName(profile.low)}–${noteName(profile.high)}`;
  document.querySelector('#instrument-sounding').textContent = `${noteName(profile.low + profile.transpose)}–${noteName(profile.high + profile.transpose)}`;
  document.querySelector('#instrument-range').textContent = `${frequency(profile.low + profile.transpose)}–${frequency(profile.high + profile.transpose)} Hz · A4 = 440 Hz`;
}
function renderShop() {
  const t = translations[activeLanguage];
  document.querySelectorAll('.shop-package').forEach((card, index) => {
    const name = t.shopNames[index];
    const owned = shopOwned.has(index);
    const downloaded = shopDownloaded.has(index);
    card.querySelector('h3').textContent = name;
    card.querySelector('.shop-package-image').alt = name;
    const status = card.querySelector('.shop-package-status');
    status.textContent = downloaded ? t.shopInstalled : owned ? t.shopDownloadAvailable : t.shopAvailable;
    status.classList.toggle('is-owned', owned);
    const action = card.querySelector('[data-shop-action="acquire"]');
    action.setAttribute('aria-label', `${owned ? t.shopDownload : t.shopBuy}: ${name}`);
    action.title = `${owned ? t.shopDownload : t.shopBuy}: ${name}`;
    const icon = action.querySelector('img');
    icon.src = owned ? icon.dataset.downloadSrc : icon.dataset.cartSrc;
    const info = card.querySelector('[data-shop-action="info"]');
    info.setAttribute('aria-label', `${t.shopInfo}: ${name}`);
    info.title = `${t.shopInfo}: ${name}`;
  });
  if (!shopMessage) return;
  const { type, index } = shopMessage;
  const heading = document.querySelector('#shop-explanation-title');
  const copy = document.querySelector('#shop-explanation-copy');
  heading.textContent = type === 'restore' ? t.shopRestore : type === 'refresh' ? t.shopRefresh : t.shopNames[index];
  if (type === 'restore') copy.innerHTML = t.shopRestoreHtml;
  else {
    const paragraph = document.createElement('p');
    paragraph.textContent = {info:t.shopInfoText, buy:t.shopBuyText, download:t.shopDownloadText, refresh:t.shopRefreshText}[type];
    copy.replaceChildren(paragraph);
  }
}
function showShopMessage(type, index) {
  shopMessage = { type, index };
  shopDialog.classList.add('has-explanation');
  document.querySelector('.shop-explanation').hidden = false;
  renderShop();
  document.querySelector('.shop-explanation>div').scrollTop = 0;
  document.querySelector('#shop-explanation-title').focus({preventScroll:true});
}
function setLanguage(code) {
  activeLanguage = Object.hasOwn(translations, code) ? code : 'pt-BR';
  const t = translations[activeLanguage];
  document.documentElement.lang = activeLanguage;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.description;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
  // Rich text comes only from the fixed translations authored in this file.
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-list]').forEach(el => {
    el.replaceChildren(...t[el.dataset.i18nList].map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t[el.dataset.i18nAria]); });
  [...language.options].forEach((option, index) => { option.textContent = t.languages[index]; });
  renderTutorial(t);
  renderInstrument();
  renderShop();
  renderTour();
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
  else if (button.dataset.action === 'new') reset.showModal();
  else if (button.dataset.action === 'tutorial') tutorial.showModal();
  else if (button.dataset.action === 'library') library.showModal();
  else if (button.dataset.action === 'settings') instrumentDialog.showModal();
  else if (button.dataset.action === 'shop') {
    shopMessage = null;
    shopDialog.classList.remove('has-explanation');
    document.querySelector('.shop-explanation').hidden = true;
    renderShop();
    shopDialog.showModal();
  }
  else if (button.dataset.action === 'tour') { tourIndex = 0; renderTour(); tour.showModal(); }
  else { infoAction = button.dataset.action; updateInfo(); info.showModal(); }
}));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));

document.querySelector('#tour-previous').addEventListener('click', () => {
  if (tourIndex > 0) { tourIndex -= 1; renderTour(); }
});
document.querySelector('#tour-next').addEventListener('click', () => {
  if (tourIndex === translations[activeLanguage].tourSteps.length - 1) tour.close();
  else { tourIndex += 1; renderTour(); }
});

instrumentChoice.addEventListener('change', renderInstrument);
const commandDuration = document.querySelector('#command-duration');
function setCommandDuration(value) {
  const numeric = Number(value);
  commandDuration.value = Math.min(10000, Math.max(1000, Number.isFinite(numeric) ? numeric : 3000));
}
commandDuration.addEventListener('change', () => setCommandDuration(commandDuration.value));
document.querySelector('#command-decrease').addEventListener('click', () => setCommandDuration(Number(commandDuration.value) - 250));
document.querySelector('#command-increase').addEventListener('click', () => setCommandDuration(Number(commandDuration.value) + 250));
document.querySelector('#audio-diagnostic').addEventListener('change', event => {
  document.querySelector('#audio-diagnostic-details').hidden = !event.target.checked;
});

// Local manual interactions only: no billing, account access or pack downloads.
shopDialog.addEventListener('click', event => {
  const button = event.target.closest('[data-shop-action]');
  if (!button) return;
  const action = button.dataset.shopAction;
  if (action === 'refresh' || action === 'restore') { showShopMessage(action); return; }
  const index = Number(button.closest('.shop-package').dataset.packageIndex);
  if (action === 'info') showShopMessage('info', index);
  else if (shopOwned.has(index)) { shopDownloaded.add(index); showShopMessage('download', index); }
  else { shopOwned.add(index); showShopMessage('buy', index); }
});
