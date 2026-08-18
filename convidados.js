// Base de Dados dos Convidados e Mesas para o Protocolo
const dadosMesasIniciais = [
  {
    mesa: "Mesa Prosperidade",
    convidados: [
      { id: 1, nome: "António Chambal", acompanhantes: "-", acomodado: false },
      { id: 2, nome: "Arménio Magane", acompanhantes: "-", acomodado: false },
      { id: 3, nome: "Pedro Fernando", acompanhantes: "-", acomodado: false },
      { id: 4, nome: "Vânia Boque", acompanhantes: "Pinto", acomodado: false },
      { id: 5, nome: "Issufa Diawara", acompanhantes: "Parceiro", acomodado: false },
      { id: 6, nome: "Ilidio Cossa", acompanhantes: "Parceiro", acomodado: false },
      { id: 7, nome: "José", acompanhantes: "Parceiro", acomodado: false },
      { id: 8, nome: "Alexandre Cobre", acompanhantes: "-", acomodado: false },
      { id: 9, nome: "", acompanhantes: "-", acomodado: false },
      { id: 10, nome: "", acompanhantes: "-", acomodado: false },
      { id: 11, nome: "", acompanhantes: "-", acomodado: false },
      { id: 12, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Lealdade",
    convidados: [
      { id: 13, nome: "Taynara Guirrugo", acompanhantes: "-", acomodado: false },
      { id: 14, nome: "Lusvânia da Bata", acompanhantes: "-", acomodado: false },
      { id: 15, nome: "Ana Cossa", acompanhantes: "-", acomodado: false },
      { id: 16, nome: "Neidy Gove", acompanhantes: "-", acomodado: false },
      { id: 17, nome: "Brenton Gove", acompanhantes: "-", acomodado: false },
      { id: 18, nome: "Eugénio Gurrugo", acompanhantes: "-", acomodado: false },
      { id: 19, nome: "Samuel Bila", acompanhantes: "-", acomodado: false },
      { id: 20, nome: "Carlos Bulafo", acompanhantes: "-", acomodado: false },
      { id: 21, nome: "Ciara Chissingue", acompanhantes: "-", acomodado: false },
      { id: 22, nome: "Vera Banze", acompanhantes: "-", acomodado: false },
      { id: 23, nome: "Alice", acompanhantes: "-", acomodado: false },
      { id: 24, nome: "Malony", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Fé",
    convidados: [
      { id: 25, nome: "Pr Boane", acompanhantes: "Rufina Boane", acomodado: false },
      { id: 26, nome: "Ir. Clésio", acompanhantes: "Parceiro", acomodado: false },
      { id: 27, nome: "Pr. Gerson", acompanhantes: "Parceiro", acomodado: false },
      { id: 28, nome: "Carlos Zimba AP. Olhos de Fogo", acompanhantes: "Cristina Zimba", acomodado: false },
      { id: 29, nome: "Pb. Francisco", acompanhantes: "Parceiro", acomodado: false },
      { id: 30, nome: "Pr. Onésio Machava", acompanhantes: "-", acomodado: false },
      { id: 31, nome: "Amélia Queface", acompanhantes: "-", acomodado: false },
      { id: 32, nome: "", acompanhantes: "-", acomodado: false },
      { id: 33, nome: "", acompanhantes: "-", acomodado: false },
      { id: 34, nome: "", acompanhantes: "-", acomodado: false },
      { id: 35, nome: "", acompanhantes: "-", acomodado: false },
      { id: 36, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Confiança",
    convidados: [
      { id: 37, nome: "Allan Antonio", acompanhantes: "Parceiro", acomodado: false },
      { id: 38, nome: "Clara", acompanhantes: "Valter", acomodado: false },
      { id: 39, nome: "Alexandre", acompanhantes: "Parceiro", acomodado: false },
      { id: 40, nome: "Joaquim Machava", acompanhantes: "Neusa Sengo", acomodado: false },
      { id: 41, nome: "Rassula Saiete", acompanhantes: "-", acomodado: false },
      { id: 42, nome: "Mario Mussadouro", acompanhantes: "-", acomodado: false },
      { id: 43, nome: "", acompanhantes: "Antonio Chiote", acomodado: false },
      { id: 44, nome: "", acompanhantes: "Marcos Mussadouro", acomodado: false },
      { id: 45, nome: "", acompanhantes: "-", acomodado: false },
      { id: 46, nome: "", acompanhantes: "-", acomodado: false },
      { id: 47, nome: "", acompanhantes: "-", acomodado: false },
      { id: 48, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Alegria",
    convidados: [
      { id: 49, nome: "Minésia", acompanhantes: "-", acomodado: false },
      { id: 50, nome: "Eva", acompanhantes: "-", acomodado: false },
      { id: 51, nome: "Leopoldina", acompanhantes: "-", acomodado: false },
      { id: 52, nome: "Celeste", acompanhantes: "-", acomodado: false },
      { id: 53, nome: "Kaylanne", acompanhantes: "-", acomodado: false },
      { id: 54, nome: "Santos", acompanhantes: "Parceiro", acomodado: false },
      { id: 55, nome: "Gloria", acompanhantes: "-", acomodado: false },
      { id: 56, nome: "Krevel", acompanhantes: "-", acomodado: false },
      { id: 57, nome: "Cindel Mayara", acompanhantes: "-", acomodado: false },
      { id: 58, nome: "Nélio", acompanhantes: "-", acomodado: false },
      { id: 59, nome: "Nikal", acompanhantes: "-", acomodado: false },
      { id: 60, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Aliança",
    convidados: [
      { id: 61, nome: "Rodrigues Gove", acompanhantes: "-", acomodado: false },
      { id: 62, nome: "Mano Bilder", acompanhantes: "-", acomodado: false },
      { id: 63, nome: "Mano Vloide", acompanhantes: "-", acomodado: false },
      { id: 64, nome: "Mano Magno", acompanhantes: "-", acomodado: false },
      { id: 65, nome: "Yura", acompanhantes: "-", acomodado: false },
      { id: 66, nome: "juju", acompanhantes: "-", acomodado: false },
      { id: 67, nome: "Winny", acompanhantes: "-", acomodado: false },
      { id: 68, nome: "Kailanny", acompanhantes: "-", acomodado: false },
      { id: 69, nome: "Ilda Matlombe", acompanhantes: "-", acomodado: false },
      { id: 70, nome: "Marta Gove", acompanhantes: "-", acomodado: false },
      { id: 71, nome: "Ana Sive", acompanhantes: "-", acomodado: false },
      { id: 72, nome: "Fátima Daniel Benzane", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Verdade",
    convidados: [
      { id: 73, nome: "Marcelino Gove", acompanhantes: "Elisa Gove", acomodado: false },
      { id: 74, nome: "Isaias Gove", acompanhantes: "Parceiro", acomodado: false },
      { id: 75, nome: "Delfina Gove", acompanhantes: "-", acomodado: false },
      { id: 76, nome: "Esperança Gove", acompanhantes: "-", acomodado: false },
      { id: 77, nome: "Tia Nera", acompanhantes: "-", acomodado: false },
      { id: 78, nome: "Tio Carlos", acompanhantes: "Filiane", acomodado: false },
      { id: 79, nome: "Vovó Jaime", acompanhantes: "-", acomodado: false },
      { id: 80, nome: "Tio Silvestre", acompanhantes: "Parceiro", acomodado: false },
      { id: 81, nome: "", acompanhantes: "-", acomodado: false },
      { id: 82, nome: "", acompanhantes: "-", acomodado: false },
      { id: 83, nome: "", acompanhantes: "-", acomodado: false },
      { id: 84, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Companheirismo",
    convidados: [
      { id: 85, nome: "Tio Mário", acompanhantes: "Tia Regina", acomodado: false },
      { id: 86, nome: "Tia Artimiza", acompanhantes: "Parceiro", acomodado: false },
      { id: 87, nome: "Tia Adelaide", acompanhantes: "-", acomodado: false },
      { id: 88, nome: "Tia Percina", acompanhantes: "-", acomodado: false },
      { id: 89, nome: "Ana Macuvele", acompanhantes: "-", acomodado: false },
      { id: 90, nome: "Amélia Matlombe", acompanhantes: "-", acomodado: false },
      { id: 91, nome: "Ester", acompanhantes: "Parceiro", acomodado: false },
      { id: 92, nome: "Paito", acompanhantes: "-", acomodado: false },
      { id: 93, nome: "Alberto Macuvele", acompanhantes: "-", acomodado: false },
      { id: 94, nome: "Tia Regina", acompanhantes: "-", acomodado: false },
      { id: 95, nome: "", acompanhantes: "-", acomodado: false },
      { id: 96, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Harmonia",
    convidados: [
      { id: 97, nome: "Benilda", acompanhantes: "Parceiro", acomodado: false },
      { id: 98, nome: "Mafalda", acompanhantes: "Parceiro", acomodado: false },
      { id: 99, nome: "Quinéldio", acompanhantes: "-", acomodado: false },
      { id: 100, nome: "Neusa", acompanhantes: "Parceiro", acomodado: false },
      { id: 101, nome: "Aidinha", acompanhantes: "-", acomodado: false },
      { id: 102, nome: "Mércia", acompanhantes: "-", acomodado: false },
      { id: 103, nome: "Basílio", acompanhantes: "-", acomodado: false },
      { id: 104, nome: "Horácio", acompanhantes: "-", acomodado: false },
      { id: 105, nome: "Marito", acompanhantes: "-", acomodado: false },
      { id: 106, nome: "", acompanhantes: "-", acomodado: false },
      { id: 107, nome: "", acompanhantes: "-", acomodado: false },
      { id: 108, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa União",
    convidados: [
      { id: 109, nome: "avô Atanásio Monambo", acompanhantes: "avó Argentina", acomodado: false },
      { id: 110, nome: "Orlando Monambo", acompanhantes: "Parceiro", acomodado: false },
      { id: 111, nome: "Jossias Monambo", acompanhantes: "-", acomodado: false },
      { id: 112, nome: "Berta Monambo", acompanhantes: "Parceiro", acomodado: false },
      { id: 113, nome: "Laurinda Monambo", acompanhantes: "Parceiro", acomodado: false },
      { id: 114, nome: "Lurdes Jajane", acompanhantes: "-", acomodado: false },
      { id: 115, nome: "Guilhermina Machatine", acompanhantes: "-", acomodado: false },
      { id: 116, nome: "Mariazinha", acompanhantes: "-", acomodado: false },
      { id: 117, nome: "", acompanhantes: "-", acomodado: false },
      { id: 118, nome: "", acompanhantes: "-", acomodado: false },
      { id: 119, nome: "", acompanhantes: "-", acomodado: false },
      { id: 120, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Paz",
    convidados: [
      { id: 121, nome: "Elvino Monambo", acompanhantes: "Parceiro", acomodado: false },
      { id: 122, nome: "Lúcia Monambo", acompanhantes: "-", acomodado: false },
      { id: 123, nome: "Noémia Monambo", acompanhantes: "-", acomodado: false },
      { id: 124, nome: "David Monambo", acompanhantes: "-", acomodado: false },
      { id: 125, nome: "Atanásio Monambo", acompanhantes: "Parceiro", acomodado: false },
      { id: 126, nome: "Flora Monambo", acompanhantes: "Fernando", acomodado: false },
      { id: 127, nome: "Esménia Monambo", acompanhantes: "-", acomodado: false },
      { id: 128, nome: "Inicia Monambo", acompanhantes: "Daniel", acomodado: false },
      { id: 129, nome: "", acompanhantes: "-", acomodado: false },
      { id: 130, nome: "", acompanhantes: "-", acomodado: false },
      { id: 131, nome: "", acompanhantes: "-", acomodado: false },
      { id: 132, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Graça",
    convidados: [
      { id: 133, nome: "Felda Amendoim", acompanhantes: "Parceiro", acomodado: false },
      { id: 134, nome: "Ercídio Nhabangue", acompanhantes: "Parceiro", acomodado: false },
      { id: 135, nome: "Miguel", acompanhantes: "Parceiro", acomodado: false },
      { id: 136, nome: "Zacarias", acompanhantes: "Parceiro", acomodado: false },
      { id: 137, nome: "Anália Chemane", acompanhantes: "Parceiro", acomodado: false },
      { id: 138, nome: "", acompanhantes: "-", acomodado: false },
      { id: 139, nome: "", acompanhantes: "-", acomodado: false },
      { id: 140, nome: "", acompanhantes: "-", acomodado: false },
      { id: 141, nome: "", acompanhantes: "-", acomodado: false },
      { id: 142, nome: "", acompanhantes: "-", acomodado: false },
      { id: 143, nome: "", acompanhantes: "-", acomodado: false },
      { id: 144, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Paciência",
    convidados: [
      { id: 145, nome: "Padrinhos", acompanhantes: "-", acomodado: false },
      { id: 146, nome: "", acompanhantes: "-", acomodado: false },
      { id: 147, nome: "", acompanhantes: "-", acomodado: false },
      { id: 148, nome: "", acompanhantes: "-", acomodado: false },
      { id: 149, nome: "", acompanhantes: "-", acomodado: false },
      { id: 150, nome: "", acompanhantes: "-", acomodado: false },
      { id: 151, nome: "", acompanhantes: "-", acomodado: false },
      { id: 152, nome: "", acompanhantes: "-", acomodado: false },
      { id: 153, nome: "", acompanhantes: "-", acomodado: false },
      { id: 154, nome: "", acompanhantes: "-", acomodado: false },
      { id: 155, nome: "", acompanhantes: "-", acomodado: false },
      { id: 156, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Bondade",
    convidados: [
      { id: 157, nome: "Convidados Gove", acompanhantes: "-", acomodado: false },
      { id: 158, nome: "", acompanhantes: "-", acomodado: false },
      { id: 159, nome: "", acompanhantes: "-", acomodado: false },
      { id: 160, nome: "", acompanhantes: "-", acomodado: false },
      { id: 161, nome: "", acompanhantes: "-", acomodado: false },
      { id: 162, nome: "", acompanhantes: "-", acomodado: false },
      { id: 163, nome: "", acompanhantes: "-", acomodado: false },
      { id: 164, nome: "", acompanhantes: "-", acomodado: false },
      { id: 165, nome: "", acompanhantes: "-", acomodado: false },
      { id: 166, nome: "", acompanhantes: "-", acomodado: false },
      { id: 167, nome: "", acompanhantes: "-", acomodado: false },
      { id: 168, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Esperança",
    convidados: [
      { id: 169, nome: "Caroline Chissingue", acompanhantes: "Armando", acomodado: false },
      { id: 170, nome: "Júnior Chissingue", acompanhantes: "-", acomodado: false },
      { id: 171, nome: "Cilpha Coveiro", acompanhantes: "-", acomodado: false },
      { id: 172, nome: "Divachne Coveiro", acompanhantes: "-", acomodado: false },
      { id: 173, nome: "Inicia Monjane", acompanhantes: "-", acomodado: false },
      { id: 174, nome: "Nayomi Isabel", acompanhantes: "-", acomodado: false },
      { id: 175, nome: "Laerson Maússe", acompanhantes: "-", acomodado: false },
      { id: 176, nome: "Dilma Machele", acompanhantes: "-", acomodado: false },
      { id: 177, nome: "Ivan Nhambe", acompanhantes: "-", acomodado: false },
      { id: 178, nome: "Nicha Monambo", acompanhantes: "-", acomodado: false },
      { id: 179, nome: "", acompanhantes: "-", acomodado: false },
      { id: 180, nome: "", acompanhantes: "-", acomodado: false }
    ]
  },
  {
    mesa: "Mesa Felicidade",
    convidados: [
      { id: 181, nome: "Jaime Zandamela", acompanhantes: "-", acomodado: false },
      { id: 182, nome: "Osvaldo Miguel", acompanhantes: "-", acomodado: false },
      { id: 183, nome: "Hermínio Chemane", acompanhantes: "-", acomodado: false },
      { id: 184, nome: "André Chemane", acompanhantes: "-", acomodado: false },
      { id: 185, nome: "Tomás Venâncio", acompanhantes: "-", acomodado: false },
      { id: 186, nome: "Aires", acompanhantes: "Parceiro", acomodado: false },
      { id: 187, nome: "", acompanhantes: "-", acomodado: false },
      { id: 188, nome: "", acompanhantes: "-", acomodado: false },
      { id: 189, nome: "", acompanhantes: "-", acomodado: false },
      { id: 190, nome: "", acompanhantes: "-", acomodado: false },
      { id: 191, nome: "", acompanhantes: "-", acomodado: false },
      { id: 192, nome: "", acompanhantes: "-", acomodado: false }
    ]
  }
];
window.dadosMesasIniciais = dadosMesasIniciais;