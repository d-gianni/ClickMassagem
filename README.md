# Click Massagem

![Click Massagem](assets/logo-click-massagem.png)

Um site gratuito para aprender técnicas de massagem. Toque em um grupo muscular do boneco e veja as manobras daquela região, cada uma com o tipo de massagem e um passo a passo ilustrado com o caminho das mãos.

## O que tem no site

- **Mapa do corpo** de frente e de costas, dividido em 17 grupos musculares usados por massoterapeutas. O grupo acende ao passar o mouse e abre ao clicar.
- **174 manobras**, cada uma com o tipo (Sueca, Relaxante, Terapêutica, Esportiva, Tailandesa ou Shiatsu) e a pressão recomendada, de 1 a 5.
- **Passo a passo em 6 etapas** para cada manobra: posição do cliente, aquecimento, posição das mãos, caminho do movimento (desenho com setas numeradas), ajuste da pressão e finalização.
- **Mapa Muscular**: um boneco clicável por grupo muscular. Cada grupo abre um desenho detalhado dos músculos com a direção das fibras, o que é profundo, onde há tendão ou fáscia e como isso orienta a massagem.
- **Cursos**: sequências completas em cards. O primeiro é o curso **Massagem Relaxante**, a sequência básica da apostila de Carlos Gusmão (páginas 24 a 28), com cada passo ligado à sua manobra.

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

e abra <http://localhost:8000>.

## Estrutura

| Arquivo | O que é |
| --- | --- |
| `index.html` | O site completo em um único arquivo (HTML, CSS e JavaScript), sem dependências. Usa as fontes Sora e Figtree do Google Fonts. |
| `assets/logo-click-massagem.png` | Logo com o fundo verde da marca. |
| `assets/logo-click-massagem-branca.png` | Logo branca com fundo transparente, para usar sobre fundos coloridos. |
| `.nojekyll` | Faz o GitHub Pages publicar os arquivos sem processá-los. |

## Como editar o conteúdo

Todo o conteúdo fica no bloco `<script>` do `index.html`:

- `TYPES`: tipos de manobra, com cor e descrição.
- `G`: grupos musculares. Cada manobra é uma lista `[nome, tipo, descrição, pressão]`.
- `K`: para cada manobra, a mão usada, o tipo de movimento e a posição do cliente.
- `MV`: o desenho do caminho de cada manobra (traços numerados sobre as pranchas anatômicas).
- `APO` e `SEQ`: as manobras e a sequência da apostila.
- `AN`: os desenhos do Mapa Muscular. Cada grupo tem um ou mais painéis, e cada músculo tem contorno, direção das fibras, texto sobre as fibras e dica de massagem.
- `CURSOS`: os cards da página Cursos (nome, tipo, descrição, fonte e desenho).

As páginas usam rotas pelo endereço: `#inicio`, `#grupo-<id>`, `#m-<grupo>-<número>`, `#mapa`, `#mapa-<grupo>`, `#cursos` e `#curso-relaxante` (o antigo `#sequencia` continua funcionando).

## Cores

| Uso | Cor |
| --- | --- |
| Verde da marca (topo) | `#779B74` |
| Fundo da página | `#F4F8F2` |
| Verde claro (faixas e desenhos) | `#E5EFE1` |
| Texto | `#1F3326` |
| Destaque (terracota) | `#EA8A5E` |

## Créditos e aviso

As manobras marcadas como **Apostila** e o curso Massagem Relaxante foram adaptados da apostila de massagem de Carlos Gusmão (páginas 24 a 28).

O conteúdo é educativo e não substitui a avaliação de um profissional de saúde. Em caso de trombose, fratura recente, osteoporose grave, câncer sem liberação médica, febre ou pele lesionada, não aplique técnicas profundas.
