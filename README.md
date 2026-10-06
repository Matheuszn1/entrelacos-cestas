# Entrelaços · Cestas e Presentes

Site da **Entrelaços** ([@entrelacos_cestass](https://www.instagram.com/entrelacos_cestass/)), de Lages - SC.
Visual inspirado no catálogo 2026: papel kraft, letra cursiva, molduras marrons e fita rosé.

Site estático (HTML + CSS + JavaScript puro), sem instalação nem build. Para ver no computador, basta abrir o `index.html` no navegador.

## Estrutura

```
index.html          → página (textos de "Quem somos", "Como pedir" etc.)
css/style.css       → visual (cores, fontes, espaçamentos)
js/catalogo.js      → ✏️ CATÁLOGO: cestas, preços, itens, fotos, WhatsApp
js/main.js          → monta o catálogo na tela (não precisa mexer)
img/cestas/         → fotos das cestas
img/adicionais/     → fotos dos adicionais (balão, bubble, chaveiro…)
img/capa.jpg        → (opcional) foto de fundo da primeira tela
img/sobre.jpg       → (opcional) foto da seção "Quem somos"
```

## Editar o catálogo

Tudo fica em **`js/catalogo.js`**. Cada cesta é um bloco assim:

```js
{
  nome: "Café da manhã",
  categoria: "cafe",
  preco: 243.0,                 // use ponto: 89.90
  itens: ["Cesta de madeira", "Pães", "Waffles"],
  foto: "img/cestas/cafe-da-manha.jpg",
  disponivel: true,             // false = aparece como "Indisponível"
  selo: "",                     // opcional: "Mais pedida", "Novidade"…
},
```

- **Adicionar uma cesta:** copie um bloco inteiro, cole abaixo e troque os dados.
- **Remover:** apague o bloco.
- **Ordem:** a ordem no arquivo é a ordem no site.
- **Categorias (filtros):** ficam na lista `CATEGORIAS`, no mesmo arquivo.
- **Preço "sob consulta":** use `preco: null`.

O catálogo, as fotos e os preços vieram do catálogo 2026 do Canva.

## Trocar ou adicionar fotos

1. Salve a foto em `img/cestas/` (ou `img/adicionais/`) com **o mesmo nome** que está no campo `foto` da cesta (ex.: `cafe-da-manha.jpg`). Para trocar uma foto, basta substituir o arquivo.
2. Prefira fotos **verticais (4:5)**, com uns 1000px de largura e em `.jpg`. Fotos menores deixam o site mais rápido.
3. Se a foto não existir, o site mostra um espaço "foto em breve".

`img/capa.jpg` é o fundo da primeira tela e `img/sobre.jpg` é a foto do "Quem somos". Se apagar essas duas, o site volta a usar o fundo kraft com o selo da marca.

## WhatsApp

O número fica em `js/catalogo.js`:

```js
whatsapp: "554932256007",   // 55 + DDD + número, só números
```

Cada botão **Encomendar** abre o WhatsApp com uma mensagem pronta, por exemplo:
*"Olá! Vim pelo site e gostaria de encomendar a cesta "Café da manhã" (R$ 243,00)."*
Se o campo ficar vazio, os botões passam a abrir o Direct do Instagram.

## Site no ar (GitHub Pages)

O site é publicado pelo GitHub Pages a partir da branch `main`:
**https://matheuszn1.github.io/entrelacos-cestas/**

Cada alteração enviada (commit/push) atualiza o site sozinha em 1 ou 2 minutos.
A configuração fica em **Settings → Pages** no repositório.
