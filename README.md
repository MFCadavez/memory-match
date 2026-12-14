# Memory Match — versão 2.0

Memory Match é um jogo da memória em que o objetivo é encontrar todos os pares de animais, procurando obter a melhor pontuação no menor tempo possível.

## Tema escolhido

Tema n.º 6 — Jogo simples (jogo da memória).
Projeto académico do curso de Técnico de Desenvolvimento de Software.

Autora: Mónica Cadavez Rodrigues.

## Tecnologias e ferramenta de IA

- HTML5: estrutura da página.
- CSS3: apresentação, animações e adaptação ao tamanho do ecrã.
- JavaScript puro: distribuição das cartas, jogadas, contadores, cronómetro e recordes.
- LocalStorage: armazenamento local dos melhores resultados por nível.
- ChatGPT (OpenAI): assistente de programação utilizado na geração da versão inicial, na evolução funcional e no apoio à documentação, a partir dos requisitos definidos pela estudante.

## Instalação e execução

Não é necessário instalar dependências, configurar um servidor ou ligar à Internet para executar os ficheiros locais.

1. Descarrega o ZIP do projeto e extrai todos os ficheiros para uma pasta. Em alternativa, no [repositório GitHub](https://github.com/MFCadavez/memory-match), utiliza Code > Download ZIP.
2. Abre a pasta que contém `index.html`.
3. Abre `index.html` com um navegador moderno, como Chrome, Edge ou Firefox.
4. Seleciona o nível de dificuldade e vira duas cartas para tentar encontrar um par.
5. Usa **Novo jogo** para reiniciar a partida no nível atual.

A versão publicada pode ser consultada em https://mfcadavez.github.io/memory-match/ (requer Internet para carregar a página). Para editar o projeto, abre a pasta no Visual Studio Code, guarda as alterações e atualiza a página no navegador.

## Funcionalidades implementadas

- Três níveis: Fácil (8 cartas, 4 pares), Médio (16 cartas, 8 pares; selecionado por defeito) e Difícil (24 cartas, 12 pares).
- Distribuição aleatória de cartas com emojis de animais através do algoritmo Fisher-Yates.
- Comparação de duas cartas, destaque dos pares encontrados e ocultação dos pares incorretos após um segundo.
- Contadores de tentativas, pares, tempo e pontuação.
- Cronómetro iniciado na primeira carta, parado na vitória e reposto ao reiniciar ou mudar de nível.
- Pontuação inicial de zero: +100 pontos por par, -20 por tentativa falhada, com mínimo de zero.
- Recorde independente para cada nível, guardado no LocalStorage quando a partida termina. Em caso de empate na pontuação, vence o menor tempo e, depois, o menor número de tentativas. Um resultado exatamente igual não substitui o recorde.
- Mensagem de vitória com nível, tempo, tentativas, pontuação e indicação de novo recorde.
- Reinício a qualquer momento, proteção contra cliques inválidos e tratamento de armazenamento indisponível ou corrompido.
- Interface responsiva, animação das cartas e suporte a navegação por teclado.

## Organização do código

| Ficheiro | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura da página, seletor de nível e indicadores |
| `style.css` | Estilos, animações e adaptação do tabuleiro |
| `script.js` | Lógica do jogo, tempo, pontuação e recordes |
| `README.md` | Documentação |
| `AI-LOG.md` | Diário de utilização da inteligência artificial |
| `.gitignore` | Exclusões do controlo de versões |

O array `animais` contém doze objetos, cada um com um símbolo e um nome. O objeto `niveis` associa cada nível ao seu nome e número de pares. `iniciarJogo()` seleciona os animais necessários, duplica o array e chama `baralhar()`. Fisher-Yates percorre o array do fim para o início e troca cada posição com outra posição aleatória entre zero e o índice atual.

`virarCarta()` valida cada seleção e inicia o cronómetro na primeira jogada. Uma tentativa é contabilizada quando a segunda carta é escolhida. `verificarPar()` compara os nomes dos animais, guardados nos atributos `data-animal`, e atualiza a pontuação. Quando são diferentes, bloqueia o tabuleiro e agenda a ocultação com `setTimeout()`. `iniciarJogo()` cancela a espera anterior com `clearTimeout()` e repõe o cronómetro e os contadores.

`iniciarCronometro()` usa `performance.now()` para registar o instante inicial e `setInterval()` para atualizar o tempo apresentado. `pararCronometro()` calcula o tempo final e cancela o intervalo, evitando temporizadores simultâneos. `formatarTempo()` converte segundos em minutos e segundos.

`carregarRecordes()` lê o JSON guardado em `memory-match-recordes-v2` e valida os dados de cada nível. `melhorResultado()` compara pontuação, tempo e tentativas, por esta ordem. `terminarJogo()` para o cronómetro, compara o resultado e guarda um novo recorde quando aplicável. `sincronizarRecordes()` relê os recordes guardados antes de iniciar e terminar uma partida, conciliando-os com os melhores resultados em memória para evitar a perda de recordes de outro separador em operações sequenciais. As operações de armazenamento estão protegidas por `try...catch` para que o jogo continue a funcionar se o navegador bloquear o LocalStorage.

## Testes funcionais sugeridos

| Teste | Resultado esperado |
| --- | --- |
| Abrir o jogo | Médio selecionado; 16 cartas escondidas; indicadores a zero |
| Selecionar cada nível | 8, 16 ou 24 cartas, com o número correto de pares |
| Aguardar antes de jogar | Cronómetro permanece em 00:00 |
| Virar a primeira carta | Cronómetro começa, sem contabilizar tentativa |
| Clicar duas vezes na mesma carta | Não é contabilizada uma tentativa |
| Virar duas cartas diferentes com pontuação zero | Uma tentativa; pontuação zero; cartas escondidas após um segundo |
| Encontrar um par | Mais 100 pontos; par fica visível |
| Falhar depois de acertar | Menos 20 pontos, sem valores negativos |
| Clicar numa terceira carta durante a espera | A terceira carta não é revelada |
| Clicar num par encontrado | O estado e os contadores não mudam |
| Reiniciar ou mudar de nível durante a espera | Novo tabuleiro, contadores a zero e sem interferência anterior |
| Concluir uma partida | Cronómetro para; mensagem com nível, tempo, tentativas e pontos |
| Obter um melhor resultado | Novo recorde para o nível correspondente |
| Atualizar a página | Recordes mantidos, se o armazenamento estiver disponível |
| Jogar um nível diferente | Os recordes dos outros níveis não são alterados |
| Abrir offline e reduzir a janela | O jogo funciona e o tabuleiro adapta-se |

Esta tabela descreve resultados esperados para validação, não resultados de testes realizados pela estudante.

## Limitações conhecidas — versão 2.0

- Os recordes são locais ao navegador, perfil e origem do site; não são sincronizados entre dispositivos nem entre a página local e o GitHub Pages.
- O comportamento do LocalStorage em endereços `file://` depende do navegador. Se estiver indisponível, os recordes mantêm-se apenas durante a sessão da página.
- A sincronização de recordes ocorre ao iniciar ou terminar uma partida; não há atualização em tempo real nem garantia de escrita atómica em conclusões exatamente simultâneas em separadores diferentes.
- O progresso de partidas incompletas não é guardado após atualizar ou fechar a página.
- A aparência dos emojis depende das fontes instaladas no dispositivo.
- Uma distribuição aleatória pode, por acaso, repetir uma disposição anterior.
- A versão online precisa de Internet para carregar; a cópia local funciona offline.

O projeto é autónomo e não utiliza bibliotecas, fontes remotas, imagens ou outros recursos externos.

## Revisão final e utilização da IA

Na revisão final da versão 2.0 foi corrigida a perda de recordes causada por estados desatualizados em dois separadores. O assistente repetiu os testes no Chromium, com os ficheiros integrados numa página, rede desativada e LocalStorage simulado. Foram validados os níveis, o cronómetro, a pontuação, a proteção de cliques, a mudança de nível durante a espera, a vitória, a persistência simulada, o armazenamento indisponível e corrompido, a largura do ecrã entre 320 e 1000 px sem deslocamento horizontal e os dois cenários de perda de recordes. A execução direta de ficheiros locais e a persistência real no navegador da estudante não foram verificadas nesse ambiente.

Consulta o [AI-LOG.md](AI-LOG.md) para conhecer as interações com a IA, a evolução do projeto e a correção realizada.
