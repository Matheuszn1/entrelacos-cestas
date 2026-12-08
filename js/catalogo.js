/* =====================================================================
   CATÁLOGO ENTRELAÇOS — edite somente este arquivo para mudar o site
   =====================================================================

   COMO EDITAR UMA CESTA
   ---------------------
   Cada cesta é um bloco { ... } dentro da lista CESTAS. Os campos são:

     nome       → nome que aparece no site
     categoria  → uma das chaves de CATEGORIAS (ex.: "cafe", "romanticas")
     preco      → valor em reais, com PONTO no lugar da vírgula (89.90)
                  use null para mostrar "Sob consulta"
     itens      → lista do que vem na cesta, cada item entre aspas
     foto       → caminho da foto. Coloque a imagem na pasta img/cestas/
                  com o mesmo nome escrito aqui. Se a foto não existir,
                  o site mostra um espaço "foto em breve".
     disponivel → true (disponível) ou false (aparece como "Indisponível")
     selo       → opcional: uma etiqueta curta, ex.: "Mais pedida", "Novidade"

   Para ADICIONAR uma cesta: copie um bloco inteiro (da { até a },),
   cole logo abaixo e troque os dados.
   Para REMOVER: apague o bloco inteiro.
   A ordem dos blocos é a ordem em que aparecem no site.

   Dica de foto: formato vertical (4:5), por volta de 1000px de largura, .jpg
   ===================================================================== */

const LOJA = {
  nome: "Entrelaços",
  instagram: "entrelacos_cestass",
  cidade: "Lages · SC",
  anoCatalogo: 2026,

  // WhatsApp para encomendas: 55 + DDD + número, só números.
  // Exemplo: "5549999998888"
  // Enquanto estiver vazio, os botões "Encomendar" abrem o Direct do Instagram.
  whatsapp: "554932256007",

  // Fotos de destaque (opcionais). Basta colocar os arquivos nesses caminhos.
  fotoCapa: "img/capa.jpg",   // fundo da primeira tela do site
  fotoSobre: "img/sobre.jpg", // foto da seção "Quem somos"
};

// Filtros que aparecem acima do catálogo. A chave (à esquerda) é o que vai
// no campo "categoria" de cada cesta; o texto (à direita) é o que aparece.
const CATEGORIAS = {
  cafe: "Café da manhã",
  romanticas: "Românticas",
  celebracao: "Celebração",
  flores: "Cachepôs e flores",
  mimos: "Guloseimas e mimos",
};

const CESTAS = [
  // ---------------- CAFÉ DA MANHÃ ----------------
  {
    nome: "Café da manhã",
    categoria: "cafe",
    preco: 243.0,
    itens: ["Cesta de madeira", "Pães", "Waffles", "Bolo caseiro", "Frios", "Achocolatado", "Suco", "Sachê de café", "Salgadinho", "Club Social", "Torradinhas", "Bolinhos Bauducco", "Geleias", "Chocolate", "Iogurte", "Frutas"],
    foto: "img/cestas/cafe-da-manha.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Mini café da manhã",
    categoria: "cafe",
    preco: 145.0,
    itens: ["Cesta de madeira", "Pães", "Waffle", "Bolinho caseiro", "Achocolatado", "Suco", "Sachê de café", "Club Social", "Torradinhas", "Geleias", "Iogurte", "Frutas"],
    foto: "img/cestas/mini-cafe-da-manha.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Café aniversário",
    categoria: "cafe",
    preco: 163.0,
    itens: ["Cesta de madeira", "Salgadinhos de festa", "Waffles", "Sachê de café", "Uvas", "Morangos", "Brigadeiros", "Brigadeiros de ninho"],
    foto: "img/cestas/cafe-aniversario.jpg",
    disponivel: true,
    selo: "",
  },

  // ---------------- ROMÂNTICAS ----------------
  {
    nome: "Eu te amo",
    categoria: "romanticas",
    preco: 150.0,
    itens: ["Balão de coração", "Salgadinho", "Achocolatado", "Bis", "Chocolate", "Bolinho Bauducco", "Torradinhas", "Trento", "Bombom"],
    foto: "img/cestas/eu-te-amo.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Amor em taças",
    categoria: "romanticas",
    preco: 198.0,
    itens: ["Vinho", "Taças", "Torradinhas", "Chocolate", "Bolinho", "Bombom", "Salgadinho", "Trento"],
    foto: "img/cestas/amor-em-tacas.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Cesta Romântica 1",
    categoria: "romanticas",
    preco: 159.0,
    itens: ["Cesta de madeira decorada", "Balão de coração", "Pelúcia “Amo você”", "Caixa Ferrero Rocher"],
    foto: "img/cestas/romantica-1.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Cesta Romântica 2",
    categoria: "romanticas",
    preco: 195.0,
    itens: ["Cesta de madeira decorada", "Balão de coração", "Ferrero Rocher", "Mini espumante", "Chocolate", "Bolacha com chocolate", "Chaveiro de urso", "Alfajor", "Bombom"],
    foto: "img/cestas/romantica-2.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Amor em cesta",
    categoria: "romanticas",
    preco: 92.0,
    itens: ["Cesta de coração", "Bombons", "Chaveiro de urso", "Kinder Bueno"],
    foto: "img/cestas/amor-em-cesta.jpg",
    disponivel: true,
    selo: "",
  },

  // ---------------- CELEBRAÇÃO ----------------
  {
    nome: "Elegance Celebration",
    categoria: "celebracao",
    preco: 298.0,
    itens: ["Cesta decorada", "Espumante (vinícola RS)", "Ferrero Collection", "Amandita", "KitKat cereal", "Bis", "KitKats", "Barra Milka", "Nutella", "Chaveiro de ursinho"],
    foto: "img/cestas/elegance-celebration.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Celebração 1",
    categoria: "celebracao",
    preco: 176.0,
    itens: ["Cesta", "Espumante (vinícola RS)", "Ferrero Rocher", "Amendoim", "Bolinho"],
    foto: "img/cestas/celebracao-1.jpg",
    disponivel: false,
    selo: "",
  },
  {
    nome: "Celebração 2",
    categoria: "celebracao",
    preco: 172.0,
    itens: ["Cesta", "Espumante (vinícola RS)", "Ferrero Rocher", "Chaveiro de ursinho", "Torradinhas"],
    foto: "img/cestas/celebracao-2.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Brilho e brinde",
    categoria: "celebracao",
    preco: 92.0,
    itens: ["Cesta de madeira decorada", "Balão de coração", "Mini espumante", "Fini", "Bombom", "Chaveiro de urso", "Torrone"],
    foto: "img/cestas/brilho-e-brinde.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Mini Luxo",
    categoria: "celebracao",
    preco: 69.0,
    itens: ["Mini espumante", "Bombom", "Trento", "Bolinho Bauducco"],
    foto: "img/cestas/mini-luxo.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Cesta beer",
    categoria: "celebracao",
    preco: 62.0,
    itens: ["Cesta em madeira", "Cervejas", "Trento"],
    foto: "img/cestas/cesta-beer.jpg",
    disponivel: true,
    selo: "",
  },

  // ---------------- CACHEPÔS E FLORES ----------------
  {
    nome: "Cachepô",
    categoria: "flores",
    preco: 145.0,
    itens: ["Cachepô", "Balões", "Amandita", "Kinder Bueno", "Cereal KitKat", "KitKat", "Bombons"],
    foto: "img/cestas/cachepo.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Mini cachepô",
    categoria: "flores",
    preco: 95.0,
    itens: ["Amendoim", "Nutella", "Bis", "Trento", "Sachê de café", "Bombom", "Balão de coração"],
    foto: "img/cestas/mini-cachepo.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Amor em flores",
    categoria: "flores",
    preco: 140.0,
    itens: ["Cachepô", "Flores", "Torradinhas", "Suco integral", "Alfajor", "Balão de coração"],
    foto: "img/cestas/amor-em-flores.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Mini amor em flores",
    categoria: "flores",
    preco: 98.0,
    itens: ["Cachepô", "Flores", "Ferrero Rocher", "Caneca", "Drip coffee"],
    foto: "img/cestas/mini-amor-em-flores.jpg",
    disponivel: true,
    selo: "",
  },

  // ---------------- GULOSEIMAS E MIMOS ----------------
  {
    nome: "Guloseimas",
    categoria: "mimos",
    preco: 145.0,
    itens: ["Salgadinho", "Achocolatado", "Coca-Cola", "Pacote de balas", "Cookies", "Chocolate", "Bolinho Bauducco", "Trento", "Torrone", "Bombom"],
    foto: "img/cestas/guloseimas.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Mini guloseimas",
    categoria: "mimos",
    preco: 90.0,
    itens: ["Salgadinho", "Club Social", "Chocolate", "Bis", "Suco", "Bombom", "Trento", "Bolinho Bauducco"],
    foto: "img/cestas/mini-guloseimas.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Guloseimas personalizada",
    categoria: "mimos",
    preco: 158.0,
    itens: ["Cesta de madeira personalizada com nome", "Salgadinho", "Achocolatado", "Chocolate", "Bis", "Bolinho", "Bala Fini", "Torradinhas", "Bombom", "Trento"],
    foto: "img/cestas/guloseimas-personalizada.jpg",
    disponivel: true,
    selo: "Com nome",
  },
  {
    nome: "Canecas",
    categoria: "mimos",
    preco: 89.9,
    itens: ["Caneca", "Ursinho", "Bala Fini", "Torrone", "Bombom", "Balão de coração"],
    foto: "img/cestas/canecas.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Doce surpresa",
    categoria: "mimos",
    preco: 88.0,
    itens: ["Balão de coração", "Caixa Ferrero Collection"],
    foto: "img/cestas/doce-surpresa.jpg",
    disponivel: true,
    selo: "",
  },
  {
    nome: "Pequeno encanto",
    categoria: "mimos",
    preco: 62.0,
    itens: ["Mini Coca-Cola", "Bolinho Bauducco", "KitKat", "Bombom"],
    foto: "img/cestas/pequeno-encanto.jpg",
    disponivel: true,
    selo: "",
  },
];

// Itens extras que podem ser somados a qualquer cesta.
// "obs" é opcional (aparece em letra pequena embaixo do nome).
const ADICIONAIS = [
  { nome: "Balão coração", preco: 12.0, obs: "Verificar cores disponíveis", foto: "img/adicionais/balao-coracao.jpg" },
  { nome: "Bubble encapsulado", preco: 20.0, obs: "", foto: "img/adicionais/bubble-encapsulado.jpg" },
  { nome: "Chaveiro urso", preco: 12.0, obs: "", foto: "img/adicionais/chaveiro-urso.jpg" },
  { nome: "Bubble com balões", preco: 25.0, obs: "Escolha a cor do seu balão", foto: "img/adicionais/bubble-com-baloes.jpg" },
];
