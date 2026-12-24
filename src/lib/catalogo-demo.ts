// src/lib/catalogo-demo.ts
import type { Categoria, FiltrosProduto, Produto, ResultadoPaginado } from "@/tipos";
import { PRODUTOS_POR_PAGINA } from "@/lib/config";

export const CATEGORIAS_DEMO: Categoria[] = [
  { id: "casa", titulo: "Casa & Cozinha", descricao: "Móveis, eletrodomésticos e utilidades para o teu lar.", imagem: "/imagens/demo/casa-sofa.jpg" },
  { id: "moda", titulo: "Moda & Roupas", descricao: "Camisetas, hoodies, vestidos e calças para todos os estilos.", imagem: "/imagens/demo/moda-hoodie.jpg" },
  { id: "calcado", titulo: "Sapatilhas & Calçado", descricao: "Sapatilhas, ténis e calçado casual.", imagem: "/imagens/fundo-login-sapatilha.png" },
  { id: "telemoveis", titulo: "Telemóveis", descricao: "Smartphones modernos e acessórios.", imagem: "/imagens/catalogo/produto-004.jpg" },
  { id: "informatica", titulo: "Laptops & Informática", descricao: "Portáteis, periféricos e tecnologia.", imagem: "/imagens/catalogo/produto-028.jpg" },
  { id: "audio-video", titulo: "Áudio, TV & Gaming", descricao: "Colunas, televisores e consolas.", imagem: "/imagens/catalogo/produto-018.jpg" },
  { id: "construcao", titulo: "Construção & Tintas", descricao: "Tintas, ferramentas e materiais de construção.", imagem: "/imagens/demo/construcao-tintas.jpg" },
  { id: "automoveis", titulo: "Viaturas", descricao: "Carros, carrinhas e comerciais.", imagem: "/imagens/catalogo/produto-070.jpg" },
  { id: "acessorios", titulo: "Acessórios", descricao: "Relógios, bonés e pequenos extras.", imagem: "/imagens/catalogo/produto-048.jpg" },
];

const P = "/imagens/catalogo";

export const PRODUTOS_DEMO: Produto[] = [
  // Casa & Cozinha
  {
    id: "demo-casa-comoda", nome: "Cômoda Nórdica 4 Gavetas", preco: 18900, categoriaId: "casa", imagemPrincipal: "/imagens/demo/casa-comoda.jpg", emEstoque: true, destaque: true, selo: "Novo",
    descricao: "Cômoda em branco mate com pés em madeira clara e quatro gavetas espaçosas. Ideal para quartos e salas modernas.",
    detalhes: ["Cor: Branco mate com pés em madeira clara", "4 gavetas com corrediças metálicas", "Dimensões: 100 × 40 × 80 cm", "Garantia: 6 meses"],
  },
  {
    id: "demo-casa-sofa", nome: "Sofá Oslo 3 Lugares", preco: 42500, categoriaId: "casa", imagemPrincipal: "/imagens/demo/casa-sofa.jpg", emEstoque: true, destaque: true, selo: "Mais vendido",
    descricao: "Sofá confortável de três lugares em tecido bouclé areia, com estrutura reforçada e pés em madeira escura.",
    detalhes: ["Cor: Areia (bouclé)", "3 lugares · estrutura em madeira", "Pés em madeira escura", "Garantia: 6 meses"],
  },
  {
    id: "demo-casa-frigorifico", nome: "Frigorífico Combinado Inox 300L", preco: 54900, categoriaId: "casa", imagemPrincipal: `${P}/produto-003.jpg`, emEstoque: true,
    descricao: "Frigorífico combinado em cinza inox com congelador, 300 litros de capacidade e baixo consumo energético.",
    detalhes: ["Cor: Cinza inox", "Capacidade: 300 litros", "Congelador no topo", "Baixo consumo energético"],
  },
  {
    id: "demo-casa-airfryer", nome: "Fritadeira de Ar 3,5L", preco: 3450, categoriaId: "casa", imagemPrincipal: `${P}/produto-034.jpg`, emEstoque: true, destaque: true, selo: "Destaque",
    descricao: "Fritadeira sem óleo com cesto de 3,5 litros, grelha removível, temporizador e controlo de temperatura. Cor branca e preta.",
    detalhes: ["Cor: Branca e preta", "Capacidade: 3,5 litros", "Temporizador e controlo de temperatura", "Grelha removível"],
  },
  {
    id: "demo-casa-arca", nome: "Arca Congeladora 300L", preco: 42900, categoriaId: "casa", imagemPrincipal: `${P}/produto-014.jpg`, emEstoque: true,
    descricao: "Congelador horizontal em cinza com tampa de vidro, rodas, cesto removível e termostato ajustável.",
    detalhes: ["Cor: Cinza", "Capacidade: 300 litros", "Tampa de vidro com rodas", "Cesto removível"],
  },
  {
    id: "demo-casa-microondas", nome: "Micro-ondas Hisense 25L", preco: 8900, categoriaId: "casa", imagemPrincipal: `${P}/produto-020.jpg`, emEstoque: true,
    descricao: "Micro-ondas Hisense de 25 litros com 900W, oito programas de cozinha e descongelação automática. Acabamento preto espelhado.",
    detalhes: ["Cor: Preto espelhado", "Capacidade: 25 litros · 900W", "8 programas de cozinha", "Descongelação automática"],
  },

  // Moda & Roupas
  {
    id: "demo-moda-camiseta", nome: "Camiseta Essencial Algodão", preco: 1200, categoriaId: "moda", imagemPrincipal: "/imagens/demo/moda-camiseta.jpg", emEstoque: true, destaque: true, selo: "Novo",
    descricao: "Camiseta básica em algodão penteado 100%, corte regular e toque suave. Disponível em várias cores.",
    detalhes: ["Cor: Branco (outras cores disponíveis)", "100% algodão penteado", "Tamanhos: S, M, L, XL", "Corte regular"],
  },
  {
    id: "demo-moda-hoodie", nome: "Hoodie Oversize Preto", preco: 2800, categoriaId: "moda", imagemPrincipal: "/imagens/demo/moda-hoodie.jpg", emEstoque: true, destaque: true, selo: "Mais vendido",
    descricao: "Sweatshirt com capuz em algodão flanelado, corte oversize e bolso canguru. Cor preta.",
    detalhes: ["Cor: Preto", "Algodão flanelado", "Tamanhos: S, M, L, XL", "Corte oversize · bolso canguru"],
  },
  {
    id: "demo-moda-vestido", nome: "Vestido Midi Terracota", preco: 3400, categoriaId: "moda", imagemPrincipal: "/imagens/demo/moda-vestido.jpg", emEstoque: true,
    descricao: "Vestido midi fluido em tom terracota, com alças ajustáveis e tecido leve para dias quentes.",
    detalhes: ["Cor: Terracota", "Tecido leve e fluido", "Tamanhos: S, M, L", "Alças ajustáveis"],
  },
  {
    id: "demo-moda-calcas", nome: "Calças Jeans Slim", preco: 2300, categoriaId: "moda", imagemPrincipal: "/imagens/demo/moda-calcas.jpg", emEstoque: true,
    descricao: "Calças jeans de corte slim em denim de alta resistência com lavagem clássica azul médio.",
    detalhes: ["Cor: Azul médio", "Corte slim · denim resistente", "Tamanhos: 38–46", "Lavagem clássica"],
  },

  // Sapatilhas & Calçado
  {
    id: "demo-calcado-urbanas", nome: "Sapatilhas Urbanas Cinza", preco: 2950, categoriaId: "calcado", imagemPrincipal: `${P}/produto-010.jpg`, emEstoque: true, destaque: true, selo: "Mais vendido",
    descricao: "Sapatilhas versáteis para o dia a dia, em cinza com detalhe branco, amortecimento leve e sola antiderrapante.",
    detalhes: ["Cor: Cinza com detalhe branco", "Tamanhos: 38–44", "Sola antiderrapante", "Amortecimento leve"],
  },
  {
    id: "demo-calcado-retro", nome: "Ténis Retro Castanho", preco: 3200, categoriaId: "calcado", imagemPrincipal: `${P}/produto-011.jpg`, emEstoque: true,
    descricao: "Ténis de inspiração retro em tons castanho e bege, com camurça, malha respirável e entressola acolchoada.",
    detalhes: ["Cor: Castanho e bege", "Tamanhos: 38–45", "Camurça e malha respirável", "Entressola acolchoada"],
  },
  {
    id: "demo-calcado-corrida", nome: "Ténis Dunk Low Azul Marinho", preco: 5200, categoriaId: "calcado", imagemPrincipal: `${P}/produto-056.jpg`, emEstoque: true, destaque: true, selo: "Novo",
    descricao: "Cano baixo em azul-marinho e branco, cabedal premium, biqueira perfurada e sola de borracha antiderrapante.",
    detalhes: ["Cor: Azul-marinho e branco", "Tamanhos: 38–45", "Cano baixo · cabedal premium", "Sola de borracha"],
  },
  {
    id: "demo-calcado-basquete", nome: "Ténis Jordan 1 High Preto & Vermelho", preco: 6800, categoriaId: "calcado", imagemPrincipal: `${P}/produto-045.jpg`, emEstoque: true,
    descricao: "Ténis de cano alto em preto e vermelho, com suporte de tornozelo, cabedal premium e sola de borracha de alta aderência.",
    detalhes: ["Cor: Preto e vermelho", "Tamanhos: 39–46", "Cano alto com suporte de tornozelo", "Sola de borracha"],
  },
  {
    id: "demo-calcado-classico", nome: "Ténis Clássicos Verde & Branco", preco: 4800, categoriaId: "calcado", imagemPrincipal: `${P}/produto-046.jpg`, emEstoque: true, destaque: true, selo: "Destaque",
    descricao: "Silhueta clássica de cano alto em verde e branco, um ícone para qualquer visual.",
    detalhes: ["Cor: Verde e branco", "Tamanhos: 38–45", "Cano alto · cabedal resistente", "Sola de borracha"],
  },
  {
    id: "demo-calcado-pele", nome: "Sapatilhas em Pele Bege & Preto", preco: 3900, categoriaId: "calcado", imagemPrincipal: `${P}/produto-060.jpg`, emEstoque: true,
    descricao: "Sapatilhas de cano alto em pele bege e preto, com forro acolchoado e sola de borracha.",
    detalhes: ["Cor: Bege e preto", "Tamanhos: 38–45", "Pele premium · forro acolchoado", "Cano alto"],
  },
  {
    id: "demo-calcado-panda", nome: "Ténis Dunk Low Panda Preto & Branco", preco: 5200, categoriaId: "calcado", imagemPrincipal: `${P}/produto-019.jpg`, emEstoque: true,
    descricao: "Cano baixo em preto e branco, biqueira perfurada, cabedal premium e sola de borracha.",
    detalhes: ["Cor: Preto e branco", "Tamanhos: 36–45", "Biqueira perfurada", "Sola de borracha"],
  },
  {
    id: "demo-calcado-slides", nome: "Slides Adidas Adilette Azuis", preco: 1450, categoriaId: "calcado", imagemPrincipal: `${P}/produto-061.jpeg`, emEstoque: true,
    descricao: "Chinelos de praia em azul-marinho com três riscas brancas, palmilha macia e sola antiderrapante.",
    detalhes: ["Cor: Azul-marinho com riscas brancas", "Tamanhos: 38–45", "Palmilha macia", "Sola antiderrapante"],
  },

  // Telemóveis
  {
    id: "demo-tel-galaxy", nome: "Samsung Galaxy A07 128GB — Preto", preco: 12500, categoriaId: "telemoveis", imagemPrincipal: `${P}/produto-005.jpg`, emEstoque: true, destaque: true, selo: "Novo",
    descricao: "Samsung Galaxy A07 em preto com ecrã de 6,7 polegadas, 128GB de armazenamento, 4GB de RAM e bateria de 5000mAh.",
    detalhes: ["Cor: Preto", "Armazenamento: 128GB · 4GB RAM", "Ecrã 6,7\" · bateria 5000mAh", "Garantia: 12 meses"],
  },
  {
    id: "demo-tel-iphone", nome: "iPhone 17 Pro Max 256GB — Laranja Cósmico", preco: 105000, categoriaId: "telemoveis", imagemPrincipal: `${P}/produto-004.jpg`, emEstoque: true, destaque: true, selo: "Premium",
    descricao: "iPhone 17 Pro Max na cor Laranja Cósmico, com ecrã Super Retina XDR de 6,9 polegadas, chip A19 Pro, câmara tripla de 48MP e bateria de longa duração.",
    detalhes: ["Cor: Laranja Cósmico", "Armazenamento: 256GB", "Ecrã 6,9\" Super Retina XDR", "Câmara tripla 48MP · chip A19 Pro", "Garantia: 12 meses"],
  },
  {
    id: "demo-tel-android", nome: "Samsung Galaxy A26 5G 128GB — Preto", preco: 16900, categoriaId: "telemoveis", imagemPrincipal: `${P}/produto-025.jpg`, emEstoque: true,
    descricao: "Samsung Galaxy A26 5G em preto, com ecrã Super AMOLED de 6,7 polegadas, 128GB, câmara tripla de 50MP e bateria de 5000mAh.",
    detalhes: ["Cor: Preto", "Armazenamento: 128GB · 5G", "Ecrã Super AMOLED 6,7\"", "Câmara tripla 50MP"],
  },
  {
    id: "demo-tel-compact", nome: "iPhone 7 32GB — Seminovo", preco: 7900, categoriaId: "telemoveis", imagemPrincipal: `${P}/produto-009.jpg`, emEstoque: true,
    descricao: "iPhone 7 seminovo em bom estado, com 32GB, bateria verificada e garantia de 3 meses. Disponível em várias cores.",
    detalhes: ["Cores: Preto, prata, dourado ou vermelho", "Armazenamento: 32GB", "Bateria verificada", "Garantia: 3 meses"],
  },
  {
    id: "demo-tel-lote", nome: "Pacote 5 iPhones 128GB — Várias Cores", preco: 285000, categoriaId: "telemoveis", imagemPrincipal: `${P}/produto-036.jpg`, emEstoque: true, selo: "Revenda",
    descricao: "Lote de cinco iPhones de 128GB em cores variadas (azul, preto e prata), com caixa e acessórios. Ideal para revendedores.",
    detalhes: ["5 unidades · 128GB", "Cores variadas: azul, preto e prata", "Com caixa e acessórios", "Preço de revenda"],
  },

  // Laptops & Informática
  {
    id: "demo-info-laptop15", nome: "Portátil 15,6\" Prata 8GB/256GB", preco: 32900, categoriaId: "informatica", imagemPrincipal: `${P}/produto-028.jpg`, emEstoque: true, destaque: true,
    descricao: "Portátil de 15,6 polegadas em cor prata, com 8GB de RAM, SSD de 256GB, ecrã Full HD e teclado retroiluminado.",
    detalhes: ["Cor: Prata", "Ecrã: 15,6\" Full HD", "8GB RAM · SSD 256GB", "Teclado retroiluminado"],
  },
  {
    id: "demo-info-ultrabook", nome: "Ultrabook 14\" SSD 512GB", preco: 46900, categoriaId: "informatica", imagemPrincipal: `${P}/produto-030.jpg`, emEstoque: true, destaque: true, selo: "Destaque",
    descricao: "Ultrabook leve e elegante em cor prata, com SSD de 512GB, 8GB de RAM, ecrã Full HD e bateria até 10 horas.",
    detalhes: ["Cor: Prata", "SSD 512GB · 8GB RAM", "Ecrã 14\" Full HD", "Autonomia até 10 horas"],
  },
  {
    id: "demo-info-gaming", nome: "Portátil Lenovo ThinkPad i5 8GB/256GB", preco: 28500, categoriaId: "informatica", imagemPrincipal: `${P}/produto-022.jpg`, emEstoque: true,
    descricao: "Portátil empresarial Lenovo ThinkPad em cor preta, com processador Intel Core i5, 8GB de RAM e SSD de 256GB.",
    detalhes: ["Cor: Preta", "Intel Core i5 · 8GB RAM", "SSD 256GB · ecrã 14\"", "Ideal para trabalho e estudo"],
  },
  {
    id: "demo-info-escritorio", nome: "Portátil Escritório 14\" 4GB/128GB", preco: 21900, categoriaId: "informatica", imagemPrincipal: `${P}/produto-029.jpg`, emEstoque: true,
    descricao: "Portátil compacto em cor preta, com 4GB de RAM, disco de 128GB, Wi-Fi e câmara integrada. Ideal para estudo e escritório.",
    detalhes: ["Cor: Preta", "4GB RAM · disco 128GB", "Ecrã 14 polegadas", "Wi-Fi e câmara integrada"],
  },

  // Áudio, TV & Gaming
  {
    id: "demo-audio-party", nome: "Sistema de Som DJ 2×10\" com Luzes", preco: 19900, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-049.jpg`, emEstoque: true, destaque: true, selo: "Destaque",
    descricao: "Torre dupla com colunas de 10 polegadas, amplificador integrado, entradas USB/SD, microfone e efeitos de luz LED. Cor preta.",
    detalhes: ["Cor: Preta", "2 colunas de 10 polegadas", "Entradas USB, SD e microfone", "Efeitos de luz LED"],
  },
  {
    id: "demo-audio-coluna-rgb", nome: "Coluna Party RGB 2×8\" com Tripé", preco: 8900, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-016.jpg`, emEstoque: true, destaque: true,
    descricao: "Coluna Bluetooth com luzes RGB, som estéreo potente, entrada para microfone e tripé ajustável. Cor preta.",
    detalhes: ["Cor: Preta com luzes RGB", "Bluetooth · entrada para microfone", "Tripé ajustável incluído", "Bateria recarregável"],
  },
  {
    id: "demo-tv-55", nome: "Smart TV 55\" 4K UHD", preco: 36900, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-018.jpg`, emEstoque: true, destaque: true, selo: "Novo",
    descricao: "Smart TV 4K UHD de 55 polegadas com sistema Android TV, Wi-Fi e Bluetooth integrados.",
    detalhes: ["Ecrã: 55\" 4K UHD", "Android TV · Wi-Fi e Bluetooth", "Aplicações de streaming integradas", "Cor: Preta"],
  },
  {
    id: "demo-tv-43", nome: "Smart TV 43\" Full HD", preco: 22500, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-017.jpg`, emEstoque: true,
    descricao: "Smart TV de 43 polegadas Full HD com Wi-Fi integrado, aplicações de streaming e comandos por voz.",
    detalhes: ["Ecrã: 43\" Full HD", "Wi-Fi integrado", "Streaming e comandos por voz", "Cor: Preta"],
  },
  {
    id: "demo-audio-portatil", nome: "Coluna Portátil Bluetooth 40W", preco: 7900, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-023.jpg`, emEstoque: true,
    descricao: "Coluna portátil em cor preta com som de 40W, graves reforçados, alça de transporte e bateria recarregável.",
    detalhes: ["Cor: Preta", "Potência: 40W", "Bateria recarregável", "Bluetooth e entrada auxiliar"],
  },
  {
    id: "demo-audio-estacao", nome: "Mesa de Som DJ com Luzes", preco: 18900, categoriaId: "audio-video", imagemPrincipal: `${P}/produto-013.jpg`, emEstoque: true,
    descricao: "Mesa compacta de DJ com 4 canais, entradas para microfone, equalizador e efeitos de luz LED. Estrutura preta.",
    detalhes: ["Cor: Preta", "4 canais · equalizador", "Entradas para microfone", "Efeitos de luz LED"],
  },

  // Construção & Tintas
  {
    id: "demo-const-tinta-branca", nome: "Tinta Plastificante Branca 20L", preco: 5800, categoriaId: "construcao", imagemPrincipal: "/imagens/demo/construcao-tintas.jpg", emEstoque: true, destaque: true, selo: "Mais vendido",
    descricao: "Tinta plastificante de alta cobertura para interior e exterior, balde de 20 litros, cor branco.",
    detalhes: ["Cor: Branco", "Balde de 20 litros", "Interior e exterior", "Alta cobertura"],
  },
  {
    id: "demo-const-tinta-cor", nome: "Tinta de Exterior Coral 15L", preco: 6900, categoriaId: "construcao", imagemPrincipal: "/imagens/demo/construcao-tintas-cor.jpg", emEstoque: true,
    descricao: "Tinta acrílica para exterior resistente ao sol e à chuva, em cor coral vibrante, lata de 15 litros.",
    detalhes: ["Cor: Coral vibrante", "Lata de 15 litros", "Tinta acrílica para exterior", "Resistente ao sol e à chuva"],
  },
  {
    id: "demo-const-cimento", nome: "Cimento Portland 50kg", preco: 750, categoriaId: "construcao", imagemPrincipal: "/imagens/demo/construcao-cimento.jpg", emEstoque: true, destaque: true,
    descricao: "Cimento Portland de uso geral para betão, argamassas e rebocos. Saco de 50kg.",
    detalhes: ["Saco de 50kg", "Cimento Portland", "Uso geral em obras", "Betão, argamassa e rebocos"],
  },
  {
    id: "demo-const-ferramentas", nome: "Kit de Ferramentas 120 Peças", preco: 7800, categoriaId: "construcao", imagemPrincipal: "/imagens/demo/construcao-ferramentas.jpg", emEstoque: true, destaque: true,
    descricao: "Maleta completa com martelo, chaves, alicates, aparafusadoras e acessórios variados em aço cromado.",
    detalhes: ["120 peças", "Maleta de transporte incluída", "Martelo, chaves, alicates e aparafusadoras", "Aço cromado"],
  },

  // Viaturas
  {
    id: "demo-auto-mercedes", nome: "Mercedes-Benz Classe C 2018 — Branco", preco: 1450000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-070.jpg`, emEstoque: true, destaque: true, selo: "Verificado",
    descricao: "Sedan branco com interior em pele, caixa automática, motor 2.0 turbo, teto elétrico e manutenção em dia.",
    detalhes: ["Cor: Branco", "Ano: 2018 · 2.0 turbo", "Caixa automática · interior em pele", "Manutenção em dia"],
  },
  {
    id: "demo-auto-hilux", nome: "Pick-up 4×4 Cabine Dupla 2019 — Cinza", preco: 1850000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-067.jpg`, emEstoque: true, destaque: true,
    descricao: "Pick-up cinza com tração 4×4, cabine dupla, estribos laterais e proteção de caixa. Ideal para trabalho e aventura.",
    detalhes: ["Cor: Cinza", "Ano: 2019 · 4×4 diesel", "Cabine dupla", "Estribos e proteção de caixa"],
  },
  {
    id: "demo-auto-polo", nome: "Honda Fit 1.3 2010 — Azul", preco: 390000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-073.jpg`, emEstoque: true,
    descricao: "Hatchback azul, motor 1.3, caixa manual, ar condicionado, 5 lugares e baixo consumo de combustível.",
    detalhes: ["Cor: Azul", "Ano: 2010 · motor 1.3", "Caixa manual · 5 lugares", "Ar condicionado"],
  },
  {
    id: "demo-auto-suv", nome: "Nissan Murano SUV 2013 — Dourado", preco: 890000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-074.jpg`, emEstoque: true,
    descricao: "SUV dourado de 5 lugares, motor 3.5 V6, caixa automática, interior em pele e bagageira ampla.",
    detalhes: ["Cor: Dourado", "Ano: 2013 · motor 3.5 V6", "Caixa automática · interior em pele", "5 lugares"],
  },
  {
    id: "demo-auto-hiace", nome: "Toyota HiAce Comercial 2013 — Prata", preco: 980000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-076.png`, emEstoque: true,
    descricao: "Van comercial prata, motor diesel, 3 lugares à frente e caixa ampla para transporte de mercadoria.",
    detalhes: ["Cor: Prata", "Ano: 2013 · diesel", "3 lugares à frente", "Caixa ampla para carga"],
  },
  {
    id: "demo-auto-sedan", nome: "Lexus IS 250 2014 — Azul", preco: 780000, categoriaId: "automoveis", imagemPrincipal: `${P}/produto-041.jpg`, emEstoque: false,
    descricao: "Sedan desportivo azul, motor 2.5 V6, caixa automática, interior em pele e jantes de liga.",
    detalhes: ["Cor: Azul", "Ano: 2014 · motor 2.5 V6", "Caixa automática · interior em pele", "Jantes de liga"],
  },

  // Acessórios
  {
    id: "demo-acess-bones", nome: "Bonés LA — Pacote 3 Cores", preco: 1200, categoriaId: "acessorios", imagemPrincipal: `${P}/produto-048.jpg`, emEstoque: true,
    descricao: "Pacote com três bonés ajustáveis com logo LA em cores variadas, ideais para uso diário ou revenda.",
    detalhes: ["3 unidades", "Cores variadas", "Tamanho ajustável", "Logo LA bordado"],
  },
];

const normalizar = (texto: string) =>
  texto.toLocaleLowerCase("pt-MZ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();

const ALIASES_CATEGORIA: Record<string, string> = {};
const GRUPOS_CATEGORIA: Record<string, string[]> = {
  casa: ["casa", "lar", "eletrodomesticos", "eletrodomésticos", "cozinha", "moveis", "móveis", "decoração", "decoracao"],
  moda: ["roupa", "roupas", "moda", "vestuario", "vestuário", "vestir"],
  calcado: ["sapatilha", "sapatilhas", "tenis", "ténis", "calcado", "calçado", "sapato", "sapatos", "sandalia", "sandálias", "sneaker", "sneakers"],
  telemoveis: ["celular", "celulares", "telemovel", "telemóvel", "telemoveis", "telemóveis", "smartphone", "smartphones", "telefone", "telefones"],
  informatica: ["laptop", "laptops", "portatil", "portátil", "portateis", "portáteis", "computador", "computadores", "informatica", "informática", "pc"],
  "audio-video": ["som", "audio", "áudio", "coluna", "colunas", "tv", "televisao", "televisão", "televisor", "televisores", "consola", "consolas", "gaming", "auriculares", "musica", "música"],
  construcao: ["tinta", "tintas", "construcao", "construção", "material", "materiais", "obra", "obras"],
  automoveis: ["carro", "carros", "automovel", "automóvel", "automoveis", "automóveis", "viatura", "viaturas", "veiculo", "veículo", "veiculos", "veículos", "carrinha", "carrinhas"],
  acessorios: ["relogio", "relógio", "relogios", "relógios", "acessorio", "acessório", "acessorios", "acessórios", "bone", "boné", "bones", "bonés"],
};
for (const [categoria, palavras] of Object.entries(GRUPOS_CATEGORIA)) {
  for (const palavra of palavras) ALIASES_CATEGORIA[normalizar(palavra)] = categoria;
}

export function categoriaPorTermo(termo: string): string | null {
  return ALIASES_CATEGORIA[normalizar(termo)] ?? null;
}

export function termosDePesquisa(termo: string): string[] {
  const limpo = normalizar(termo);
  return [...new Set(limpo.split(/\s+/).filter(Boolean))];
}

function textoProduto(produto: Produto): string {
  const categoria = CATEGORIAS_DEMO.find((c) => c.id === produto.categoriaId);
  return normalizar(`${produto.nome} ${produto.descricao ?? ""} ${produto.detalhes?.join(" ") ?? ""} ${categoria?.titulo ?? ""} ${categoria?.descricao ?? ""} ${produto.categoriaId}`);
}

function pontuarProduto(produto: Produto, palavras: string[]): number {
  const nome = normalizar(produto.nome);
  const conteudo = textoProduto(produto);
  let pontos = 0;
  for (const palavra of palavras) {
    if (!palavra) continue;
    if (nome.includes(palavra)) pontos += 4;
    else if (conteudo.includes(palavra)) pontos += 2;
    const categoria = ALIASES_CATEGORIA[palavra];
    if (categoria && categoria === produto.categoriaId) pontos += 2;
  }
  return pontos;
}

export function correspondePesquisa(produto: Produto, termo: string): boolean {
  const palavras = termosDePesquisa(termo);
  return palavras.length > 0 && pontuarProduto(produto, palavras) > 0;
}

function ordenarProdutos(itens: Produto[], filtros?: FiltrosProduto): Produto[] {
  const lista = [...itens];
  if (filtros?.ordenar === "menor-preco") lista.sort((a, b) => a.preco - b.preco);
  if (filtros?.ordenar === "maior-preco") lista.sort((a, b) => b.preco - a.preco);
  return lista;
}

export function paginarDemo(itens: Produto[], filtros?: FiltrosProduto): ResultadoPaginado<Produto> {
  let lista = itens;
  if (filtros?.precoMin !== undefined) lista = lista.filter((p) => p.preco >= filtros.precoMin!);
  if (filtros?.precoMax !== undefined) lista = lista.filter((p) => p.preco <= filtros.precoMax!);
  lista = ordenarProdutos(lista, filtros);
  const total = lista.length;
  const pagina = Math.max(1, filtros?.pagina ?? 1);
  const totalPaginas = Math.max(1, Math.ceil(total / PRODUTOS_POR_PAGINA));
  const inicio = (pagina - 1) * PRODUTOS_POR_PAGINA;
  return { itens: lista.slice(inicio, inicio + PRODUTOS_POR_PAGINA), total, pagina, totalPaginas };
}

export function listarDemoPorCategoria(categoriaId: string, filtros?: FiltrosProduto): ResultadoPaginado<Produto> {
  const ids = new Set([categoriaId, ...CATEGORIAS_DEMO.filter((c) => c.categoriaPaiId === categoriaId).map((c) => c.id)]);
  return paginarDemo(PRODUTOS_DEMO.filter((p) => ids.has(p.categoriaId)), filtros);
}

export function pesquisarDemo(termo: string, filtros?: FiltrosProduto): ResultadoPaginado<Produto> {
  const palavras = termosDePesquisa(termo);
  if (!palavras.length) return { itens: [], total: 0, pagina: 1, totalPaginas: 1 };
  const avaliados = PRODUTOS_DEMO
    .map((produto, ordem) => ({ produto, ordem, pontos: pontuarProduto(produto, palavras) }))
    .filter((item) => item.pontos > 0)
    .sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem)
    .map((item) => item.produto);
  return paginarDemo(avaliados, filtros);
}
