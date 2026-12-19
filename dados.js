/*
  DADOS DO SITE — é aqui que se muda o que aparece no site (não é preciso mexer no resto).
  Guarde o ficheiro depois de alterar e recarregue a página (Ctrl+F5).
*/
window.SITE = {
  // Nome legal da empresa que opera a marca VELTON (aparece no rodapé e na política de privacidade).
  empresa: "Fenómeno Rítmico, Unipessoal, Lda.",

  // Contactos que aparecem no rodapé e que os formulários usam.
  // Deixe vazio ("") o que ainda não quiser mostrar.
  contactos: {
    email: "geral@velton.pt",
    telefone: "938 069 030",
    whatsapp: "",   // vazio = sem WhatsApp no site; para ligar, escrever só números com indicativo
    morada: "",   // vazio = a morada não aparece no site (retirada em 18/12/2026)
    nif: "517777290"   // NIF da empresa (identificação obrigatória num site de empresa)
  },

  // Redes sociais: só aparecem no rodapé quando tiverem o endereço completo.
  // Instagram: conta velton.pt (nome VELTON). Facebook: Página «Velton» (ainda sem nome de utilizador curto).
  redes: {
    instagram: "https://www.instagram.com/velton.pt/",
    facebook: "https://www.facebook.com/profile.php?id=61597445054399"
  },

  // Interruptores do site (true = aparece, false = fica escondido).
  // transporte: pôr false para esconder o serviço 03/T (menu, secção, formulário e textos) até estar confirmado com o IMT.
  // mostrarFotos: pôr false para esconder as fotografias de referência (recortes do PDF da marca) até haver fotos reais.
  servicos: { transporte: true },
  mostrarFotos: false,

  // Formulário de candidatura de motoristas (já existe na app de gestão).
  candidaturaUrl: "https://tvde-dlt2.onrender.com/questionario",

  // Carros à venda. Cada carro é um bloco { ... } separado por vírgula.
  // Campos: modelo, ano, km, combustivel, preco, detalhes, foto. Os que ficarem vazios não aparecem.
  // A marca é só de elétricos: a lista fica vazia até haver o primeiro carro, com fotografia real.
  // Exemplo (apagar as barras // para usar):
  // { modelo: "Marca Modelo", ano: 2022, km: "35 000", combustivel: "Elétrico", preco: "00 000 € (IVA incluído)", detalhes: "Bateria 00 kWh, estado da bateria 00 %. Origem: país.", foto: "imagens/nome-da-foto.jpg" },
  viaturas: [],

  // Acessórios para elétricos (wallbox, cabos, tapetes…). Cada produto é um bloco { ... } separado por vírgula.
  // Campos: nome, categoria, disponibilidade, entrega, garantia, detalhes, preco, foto. Os que ficarem vazios não aparecem.
  // Enquanto a lista estiver vazia, a secção «Acessórios para elétricos» não aparece no site.
  // Só pôr aqui o que a empresa tem em stock ou consegue entregar. Preço sempre com a indicação de IVA.
  // Exemplo (apagar as barras // para usar):
  // { nome: "Nome do produto", categoria: "Cabos", disponibilidade: "Em stock", entrega: "2 a 3 dias úteis", garantia: "3 anos", detalhes: "Uma frase curta com o essencial.", preco: "00,00 € (IVA incluído)", foto: "imagens/nome-da-foto.jpg" },
  produtos: []
};
