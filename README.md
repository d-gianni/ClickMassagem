# Click Massagem

![Click Massagem](assets/logo-click-massagem.png)

Um site gratuito para aprender técnicas de massagem. Toque em um grupo muscular do boneco e veja as manobras daquela região, cada uma com o tipo de massagem e um passo a passo ilustrado com o caminho das mãos.

## O que tem no site

- **Mapa do corpo** de frente e de costas, dividido em 17 grupos musculares usados por massoterapeutas. O grupo acende ao passar o mouse e abre ao clicar.
- **174 manobras**, cada uma com o tipo (Sueca, Relaxante, Terapêutica, Esportiva, Tailandesa ou Shiatsu) e a pressão recomendada, de 1 a 5.
- **Passo a passo animado** de cada manobra. Um quadro mostra, em foto, qual parte da mão ou do braço usar. Depois, um desenho por passo sinaliza o movimento sobre o corpo com setas, círculos, pontilhados e a área de contato, com uma legenda dos símbolos. A página traz também onde você fica na maca, como saber que está certo, o que evitar, o ritmo e a pressão. Os desenhos podem ser pausados e ficam parados para quem prefere menos movimento.
- **Equipamentos**: uma vitrine no estilo loja, com macas, óleos, cremes, pedras, ventosas e acessórios, filtros por categoria e botões que levam ao produto em lojas como Mercado Livre e Amazon, por links de afiliado.
- **Corpo 3D**: um boneco 3D com 207 músculos (e 12 fáscias e tendões) que gira, aproxima e abre em camadas. Tocar em um músculo mostra origem, inserção, função e como trabalhar na massagem. Há busca, filtro por região e opção de esconder músculos para ver os de baixo.
- **Mapa Muscular**: um boneco clicável por grupo muscular. Cada grupo abre ilustrações anatômicas com os nomes em português (toque para ampliar) e a lista dos músculos, com a direção das fibras e como isso orienta a massagem. Há também a opção de ver o corpo inteiro, de frente e de costas, lado a lado.
- **Cursos**: sequências completas em cards. O primeiro é o curso **Massagem Relaxante**, uma sequência básica completa, com cada passo ligado à sua manobra. Por enquanto, o curso e as manobras dele aparecem com cadeado e o aviso "em breve".

## Como publicar no GitHub Pages

1. Faça o merge do pull request na branch `main`.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Source: Deploy from a branch**.
4. Em **Branch**, escolha `main` e a pasta `/ (root)`, e clique em **Save**.
5. Depois de alguns minutos, o site fica disponível em <https://d-gianni.github.io/ClickMassagem/>.

Não há etapa de build: o GitHub Pages serve os arquivos exatamente como estão.

## Como ver no computador

Abra o arquivo `index.html` no navegador com um duplo clique.

Se preferir um servidor local, rode na pasta do projeto:

```bash
python3 -m http.server 8000
```

e abra <http://localhost:8000>. A página Corpo 3D só funciona assim ou no site publicado, porque o navegador não carrega o modelo 3D com o arquivo aberto por duplo clique.

## Estrutura

| Arquivo | O que é |
| --- | --- |
| `index.html` | As páginas do site (HTML, CSS e JavaScript), sem dependências. Usa as fontes EB Garamond (textos e títulos) e Hanken Grotesk (rótulos e botões) do Google Fonts. |
| `assets/logo-click-massagem.png` | Logo com o fundo verde da marca. |
| `assets/logo-click-massagem-branca.png` | Logo branca com fundo transparente, para usar sobre fundos coloridos. |
| `assets/logo-click-massagem-escrita.png` | Logo em uma linha, em taupe com fundo transparente, usada no cabeçalho. |
| `assets/cursos/*.webp` | Capas dos cursos, no formato 16:9 (1280×720 px). |
| `assets/receitas/*.webp` | Fotos dos cards das duas receitas principais (óleo e creme), 1200×600 px. |
| `assets/produtos/*.webp` | Fotos dos produtos da página Equipamentos, quadradas (800×800 px). Sem foto, o card mostra um desenho. |
| `assets/mapa/*.webp` | Ilustrações anatômicas do Mapa Muscular, com os nomes em português. Autoria da Click Massagem. |
| `assets/passos/manobras.js` | Os passos das 174 manobras: textos e caminho das mãos (`PASSOS`). |
| `assets/passos/desenhos.js` | O motor dos desenhos: setas e formas de cada movimento, legenda, fotos com a parte da mão destacada e cenas de alongamento. |
| `assets/passos/mao-foto.webp` e `braco-foto.webp` | Fotos da mão e do braço usadas no quadro "O que você usa". |
| `assets/passos/*.webp` (demais) | O corpo usado nos desenhos, feito a partir das ilustrações da Click Massagem, sem os nomes. |
| `assets/corpo3d/musculos.js` | Os textos do Corpo 3D: nome, latim, região, camada, origem, inserção, função e dica de cada músculo. |
| `assets/corpo3d/corpo3d.js` | O visor do boneco (giro, camadas, clique, busca). |
| `assets/corpo3d/modelo.glb` | As malhas 3D, uma por músculo. Licença própria: veja `assets/corpo3d/LICENCA.txt`. |
| `assets/corpo3d/three.min.js` | Biblioteca three.js 0.188 (MIT), só com as partes usadas. |
| `.nojekyll` | Faz o GitHub Pages publicar os arquivos sem processá-los. |

## Como editar o conteúdo

O passo a passo fica em `assets/passos/manobras.js`, na lista `PASSOS`. Cada manobra é `[nome, opções, [passos]]`, na mesma ordem de `G`. Em cada passo, `t` é o título, `n` a explicação, `k` o tipo de movimento, `h` a parte da mão ou do braço e `p` os pontos do caminho sobre a ilustração. O nome da manobra precisa ser igual ao de `G`.

Ao mudar `manobras.js` ou `desenhos.js`, troque também o código depois de `?v=` na linha que carrega o arquivo, no `index.html`. Assim o navegador busca a versão nova em vez de usar a que guardou.

O restante do conteúdo fica no bloco `<script>` do `index.html`:

- `TYPES`: tipos de manobra, com cor e descrição.
- `G`: grupos musculares. Cada manobra é uma lista `[nome, tipo, descrição, pressão]`.
- `K`: para cada manobra, a mão usada, o tipo de movimento e a posição do cliente.
- `APO` e `SEQ`: as manobras e a sequência do curso Massagem Relaxante.
- `IMG`, `GIMG` e `AN`: o Mapa Muscular. `IMG` lista as ilustrações, `GIMG` diz quais ilustrações aparecem em cada grupo e `AN` traz os músculos de cada grupo com a direção das fibras e a dica de massagem.
- `CURSOS`: os cards da página Cursos (nome, tipo, descrição, capa e desenho). `breve:1` bloqueia o curso e as manobras dele; para liberar, tire o `breve` e também o cadeado do menu lateral, no HTML.
- `PRODUTOS` e `ECAT`: a página Equipamentos. `ECAT` lista as categorias dos filtros e `PRODUTOS` traz cada card (veja abaixo).

As páginas usam rotas pelo endereço: `#inicio`, `#grupo-<id>`, `#m-<grupo>-<número>`, `#mapa`, `#mapa-<grupo>`, `#mapa-corpo`, `#cursos`, `#curso-relaxante` (o antigo `#sequencia` continua funcionando), `#receitas`, `#receita-<id>`, `#equipamentos`, `#equipamento-<id>` (abre a loja já no card do produto), `#corpo-3d` e `#corpo-3d-<id>` (abre o boneco já no músculo).

### Como pôr um produto em Equipamentos

Copie um item da lista `PRODUTOS` e troque os campos:

```js
{id:'maca-portatil',n:'Maca portátil dobrável',cat:'macas',pic:'maca',selo:'Essencial',
 d:'Texto curto sobre o produto.',
 f:['Destaque 1','Destaque 2'],
 img:['assets/produtos/maca-portatil.webp','Descrição da foto'],
 lojas:[['Mercado Livre','https://seu-link-de-afiliado'],['Amazon','https://seu-link-de-afiliado']]},
```

- `id`: sem espaços nem acentos; vira o endereço `#equipamento-<id>`.
- `cat`: uma das categorias de `ECAT` (`macas`, `oleos`, `pedras`, `acess`).
- `selo` (opcional): texto do selo verde no canto da foto.
- `img` (opcional): foto quadrada. Sem ela, o card usa o desenho de `pic` (`maca`, `cadeira`, `oleo`, `creme`, `pedras`, `ventosas`, `rolo`, `lencol`).
- `lojas`: um botão por loja, na ordem da lista. Lojas conhecidas (Mercado Livre, Amazon, Shopee, Magalu, Americanas, Netshoes, AliExpress, Shein) ganham o "no/na" certo no botão.

Não coloque preço no card: ele muda na loja, e a Amazon não permite mostrar preço copiado. O aviso de afiliado (com a frase exigida pela Amazon) fica numa linha pequena no fim da página Equipamentos.

### Como mudar os textos do Corpo 3D

Edite a linha do músculo em `assets/corpo3d/musculos.js` (a ordem dos campos está no começo do arquivo) e troque o número depois de `?v=` na linha que carrega o arquivo no `index.html`. Não mude os `id` nem a ordem das peças: eles ligam o texto à malha do modelo. O crédito no fim da página é exigido pela licença do modelo; não o retire.

## Cores

O visual segue o estilo da Bodha: fundo creme, texto em taupe, caixas retas com linhas finas, botões contornados e um único creme de fundo em todo o site (painéis de imagem só com uma linha fina), com a logo em uma linha, no mesmo tom de taupe. A página de cada manobra segue o formato de página de produto: desenho grande à esquerda e, à direita, nome, dados, botão para o passo a passo e seções que abrem e fecham.

| Uso | Cor |
| --- | --- |
| Texto | `#584D4D` |
| Fundo único (página, cabeçalho, painéis e desenhos) | `#FEFCF4` |
| Areia | `#D7C1A9` |
| Logo | `#6D5D5B` |
| Rodapé (faixa areia) | `#D7C1A9` |
| Verde da marca (selo Receita Principal) | `#779B74` |
| Destaque (terracota) | `#EA8A5E` |

## Aviso

O conteúdo é educativo e não substitui a avaliação de um profissional de saúde. Em caso de trombose, fratura recente, osteoporose grave, câncer sem liberação médica, febre ou pele lesionada, não aplique técnicas profundas.
