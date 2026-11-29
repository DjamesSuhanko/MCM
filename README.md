# Manual do Corrida Musical

Site estático em HTML, CSS e JavaScript, com português, inglês e espanhol. Sem dependências externas ou servidor de aplicação.

## Prévia local

```sh
cd ~/Documents/MCM
python3 build.py
python3 -m http.server 8001 --bind 127.0.0.1 --directory dist
```

Abra http://localhost:8001. Após editar os arquivos fonte, execute novamente o build e atualize o navegador.

## Build

`python3 build.py` gera `dist/`, pronta para hospedagem estática. O build não publica nada. Para endereço de projeto do GitHub Pages, use `BASE_PATH='/nome-do-repositorio' python3 build.py`; em domínio próprio, deixe `BASE_PATH` vazio. Publique o conteúdo de `dist/` quando a publicação for configurada.

O idioma é preservado localmente quando o navegador permite. O diálogo TREINAR é uma demonstração do manual, sem captura de microfone. Fechar ou cancelar a afinação abre a tela simulada do jogo, com mapa sem imóveis, indicadores e partitura. NOVO TREINO explica a reinicialização do jogo e seus dados apagados/preservados; os botões da simulação apenas fecham o diálogo. TUTORIAL reproduz os cartões do aplicativo e apresenta o guia completo de seis passos, com rolagem independente e tradução nos três idiomas. TOUR apresenta as 40 mensagens em sequência com Anterior, Próximo e Concluir; não controla nem destaca a interface do jogo. BIBLIOTECA reproduz o catálogo Newbie e explica as três escalas menores; Ativar e Excluir são representações visuais dos controles do aplicativo. AJUSTES reproduz InstrumentSettingsDialog.qml: seleção entre os três perfis atualiza transposição, tessituras e frequências; a duração varia de 1000 a 10000 ms em passos de 250; o diagnóstico mostra o estado desligado, sem capturar áudio. Os ajustes da demonstração ficam apenas na memória da página. LOJA MUSICAL contém onze pacotes ilustrados, incluindo Cartoon Hall; os botões mostram as explicações de compra, download, informações, atualização e restauração. Carrinho e download mudam de estado apenas na memória da página, sem pagamentos, acesso à conta ou downloads reais. As outras seções mostram um aviso de conteúdo a desenvolver na próxima etapa.

## Recursos

- Fundo da página de entrada: cópia de `~/Downloads/mcm-bg.svg`.
- Fundo da tela do jogo: cópia de `~/Downloads/fundo-corrida-musical.svg`.
- Ícones e logo Musicool: cópias de `~/Documents/SaxyOphone/assets/`.
- Paleta: `HomeTheme.qml` do Corrida Musical.
- Musicool: https://play.google.com/store/apps/details?id=com.suhanko.musicool

Os projetos de referência foram apenas consultados; o site funciona de forma independente deles.

## Publicação no GitHub Pages

Repositório: https://github.com/DjamesSuhanko/MCM
Domínio: https://corridamusical.clavesol.com.br

O workflow `.github/workflows/pages.yml` gera e publica `dist/` a cada push em `main`. Também pode ser executado manualmente em Actions. O build de produção usa `BASE_PATH` vazio porque o domínio próprio serve o site na raiz.

DNS do subdomínio: registro CNAME `corridamusical` apontando para `djamessuhanko.github.io` (sem ponto entre Djames e Suhanko). A configuração de domínio do Pages é feita em Settings → Pages. Após o certificado ficar disponível, habilite Enforce HTTPS nessa tela.

## Tela simulada do jogo

`assets/game.css` e `assets/game.js` controlam a janela exibida ao fechar “Vamos afinar”. O botão de casa retorna ao menu inicial. Biblioteca e Configurações abrem as janelas existentes do manual; zoom, arraste do mapa e centralização funcionam localmente. Reiniciar, Seguir o músico, Partitura e simulador, Notas, Saldo e carteira, Tempo e Bússola abrem suas explicações na área branca, com rolagem independente. Rota abre uma janela instrutiva com origem, destino, números, sugestões locais e botões de seleção no mapa, Cancelar e Confirmar. Os botões de seleção no mapa abrem uma área branca com as instruções de busca, seleção e confirmação; Confirmar não calcula nem altera o percurso.

Os controles têm identificadores `data-game-action` e emitem o evento `mcm:game-action` no documento, com `detail.action`, para receber as próximas funcionalidades. Os elementos também têm `data-tour-target` compatível com os nomes usados pela interface de referência. A seleção dos controles ainda sem janela mostra confirmação breve na tela. Não há motor de navegação, captura de áudio nem movimentação por notas nesta simulação.

O músico e os ícones foram copiados dos assets do aplicativo. A partitura usa a fonte Bravura; sua licença SIL OFL está em `assets/fonts/OFL.txt`.

Os controles da janela Rota emitem `mcm:route-action`, com a ação e os valores dos campos, para a implementação das próximas etapas.

Seguir o músico usa quadrado verde e alvo dourado no estado ativo. Arrastar o mapa desativa o acompanhamento, com quadrado branco e alvo verde; o botão recentraliza e reativa o acompanhamento.

## Ubeer

O botão Ubeer abre uma reprodução de `UbeerDialog.qml`, com endereço e número, sugestões locais, estimativa, cartão do veículo e os botões Fechar e Solicitar corrida. Selecionar destino no mapa e Solicitar corrida abrem as explicações nos três idiomas. Estimar corrida fica disponível após preencher o destino e o número e mostra a orientação sobre a estimativa. Não são calculadas viagens nem cobradas moedas. Os controles emitem `mcm:ubeer-action` para as próximas etapas do manual.

## Minhas Propriedades

O botão abre a janela inspirada em `PropertiesDialog.qml`, com a explicação branca já visível e navegação entre 17 itens: seis básicos do catálogo de referência e onze casas de apresentação, incluindo Cartoon Hall. Nome, descrição, imagem, preço e informações financeiras acompanham o item. Os textos estão nos três idiomas.

Os dados são um retrato local do catálogo e dos manifestos dos pacotes consultados para criar o manual. Não há propriedades nem oportunidades adquiridas nesta simulação, por isso a construção fica indisponível; Vender e Limpar histórico apenas mostram as respectivas janelas instrutivas. Os controles emitem `mcm:property-action`.

O conjunto inicial de 16 imagens em `assets/properties/` foi convertido para WebP, com resolução máxima de 640 × 640 e transparência preservada. O conjunto passou de 28.899.369 para 1.146.722 bytes (redução de 96%). Os arquivos originais não foram alterados.

Cartoon Hall foi adicionado ao catálogo com imagem WebP otimizada de 81,118 para 61,398 bytes, preservando a transparência. A imagem original foi mantida intacta.
