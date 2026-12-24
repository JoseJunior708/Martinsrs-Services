export type ItemCatalogoVisual = {
  id: string;
  nome: string;
  categoria: string;
  imagem: string;
  preco: number;
  descricao: string;
};

const P = "/imagens/catalogo";

type LinhaCatalogo = [nome: string, categoria: string, preco: number, descricao: string];

const LINHAS: LinhaCatalogo[] = [
  // Telemóveis
  ["iPhone 17 Pro Max 256GB — Laranja Cósmico", "telemoveis", 105000, "Cor Laranja Cósmico, ecrã Super Retina XDR de 6,9\", chip A19 Pro, câmara tripla de 48MP, 256GB e bateria de longa duração."],
  ["Samsung Galaxy A07 128GB — Preto", "telemoveis", 12500, "Cor preta, ecrã de 6,7\", 128GB de armazenamento, 4GB de RAM, câmara dupla e bateria de 5000mAh."],
  ["iPhone 16 128GB — Várias Cores", "telemoveis", 68000, "Disponível em preto, azul, verde, rosa e branco; ecrã Super Retina XDR 6,1\", chip A18, câmara dupla 48MP e 128GB."],
  ["iPhone 16 Pro 128GB — Titânio Preto", "telemoveis", 82000, "Cor Titânio Preto, ecrã ProMotion 6,3\", chip A18 Pro, câmara tripla 48MP e 128GB de armazenamento."],
  ["iPhone 15 128GB — Azul", "telemoveis", 58000, "Cor azul, ecrã Super Retina XDR 6,1\", chip A16 Bionic, câmara dupla 48MP, USB-C e 128GB."],
  ["iPhone 7 32GB — Seminovo", "telemoveis", 7900, "Cores variadas (preto, prata, dourado e vermelho), 32GB, bateria verificada e garantia de 3 meses."],
  ["Samsung Galaxy A26 5G 128GB", "telemoveis", 16900, "Cor preta, ecrã Super AMOLED 6,7\", 128GB, 5G, câmara tripla 50MP e bateria de 5000mAh."],
  ["Samsung Galaxy A26 5G 256GB", "telemoveis", 19900, "Cor preta, ecrã Super AMOLED 6,7\", 256GB, 5G, câmara tripla 50MP e carregamento rápido."],
  ["Samsung Galaxy S23 FE 128GB", "telemoveis", 42900, "Cores preto e cinza, ecrã Dynamic AMOLED 120Hz, câmara tripla 50MP, 128GB e resistência IP68."],
  ["Samsung Galaxy S21 Ultra 5G 256GB", "telemoveis", 38900, "Cor preta, ecrã Dynamic AMOLED 120Hz, câmara 108MP, 256GB, 12GB de RAM e compatível com S-Pen."],
  ["Pacote 5 iPhones 128GB — Várias Cores", "telemoveis", 285000, "Lote de cinco iPhones 128GB em cores variadas (azul, preto e prata), com caixa e acessórios; ideal para revenda."],
  ["iPhone 16 128GB — Branco", "telemoveis", 68000, "Cor branca, ecrã Super Retina XDR 6,1\", chip A18, câmara dupla 48MP, USB-C e 128GB de armazenamento."],

  // Eletrónica
  ["PlayStation 4 Slim 500GB", "eletronica", 32000, "Consola PlayStation 4 em caixa azul original, com comando sem fios, 500GB e saída Full HD. Cor preta."],
  ["PlayStation 5 Slim com Comando", "eletronica", 42500, "Consola PS5 com leitor de discos, SSD 1TB, comando DualSense branco e cabo HDMI; cor branca."],
  ["Portátil Lenovo ThinkPad i5 8GB/256GB", "eletronica", 28500, "Cor preta, processador Intel Core i5, 8GB de RAM, SSD 256GB, ecrã de 14\" e bateria para trabalho diário."],
  ["Portátil 15,6\" Prata 8GB/256GB", "eletronica", 32900, "Cor prata, ecrã Full HD de 15,6 polegadas, 8GB de RAM, SSD 256GB e teclado retroiluminado."],
  ["Portátil Escritório 14\" 4GB/128GB", "eletronica", 21900, "Cor preta, ecrã de 14 polegadas, 4GB de RAM, disco 128GB, Wi-Fi e câmara integrada; ideal para estudo e escritório."],
  ["Ultrabook 14\" SSD 512GB", "eletronica", 46900, "Cor prata, SSD 512GB, 8GB de RAM, ecrã Full HD e bateria até 10 horas; leve e elegante."],

  // Casa & Cozinha
  ["Kit Eletrodomésticos de Cozinha", "casa", 6500, "Liquidificadora, misturadora e máquina de sanduíches em inox e preto; copos resistentes e várias velocidades."],
  ["Frigorífico Combinado Inox 300L", "casa", 54900, "Cor cinza inox, 300 litros, congelador no topo, prateleiras ajustáveis e baixo consumo energético."],
  ["Arca Congeladora 300L — Cinza", "casa", 42900, "Congelador horizontal de 300 litros com tampa de vidro, rodas, cesto removível e termostato ajustável."],
  ["Micro-ondas Hisense 25L", "casa", 8900, "25 litros, 900W, 8 programas de cozinha, descongelação automática e acabamento preto espelhado."],
  ["Tomadas e Interruptores Elétricos", "casa", 450, "Linha branca e colorida de tomadas, interruptores e fichas de parede; instalação simples e acabamento moderno."],
  ["Fritadeira de Ar Sokany 3,5L", "casa", 3450, "Fritadeira sem óleo com cesto de 3,5 litros, grelha removível, temporizador e controlo de temperatura; cor branca e preta."],
  ["Ar Condicionado Split 12.000 BTU", "casa", 28500, "Sistema split 12.000 BTU, modo frio/quente, baixo consumo, controlo remoto e instalação na cidade de Maputo; cor branca."],

  // Áudio, TV & Gaming
  ["Microfones JBL PartyBox Wireless (2 un.)", "audio-video", 6900, "Dois microfones sem fios com recetor, som JBL Pro, autonomia até 20 horas e estojo de carga. Cor preta."],
  ["Mesa de Som DJ com Luzes", "audio-video", 18900, "Mesa compacta com 4 canais, entradas para microfone, equalizador e efeitos de luz LED; estrutura preta em MDF."],
  ["Projetor Epson Full HD", "audio-video", 18500, "Projetor de vídeo Full HD com entradas HDMI e USB, comando sem fios e lâmpada de alta luminosidade; cor branca."],
  ["Coluna Party RGB 2×8\" com Tripé", "audio-video", 8900, "Coluna Bluetooth com luzes RGB rosa, som estéreo potente, entrada para microfone e tripé ajustável; cor preta."],
  ["Smart TV 43\" Full HD", "audio-video", 22500, "Ecrã de 43 polegadas Full HD, Wi-Fi integrado, aplicações de streaming e comandos por voz; acabamento preto."],
  ["Smart TV 55\" 4K UHD", "audio-video", 36900, "Ecrã de 55 polegadas 4K UHD, sistema Android TV, Wi-Fi e Bluetooth integrados; acabamento preto."],
  ["Coluna Portátil Bluetooth 40W", "audio-video", 7900, "Cor preta, som potente com graves reforçados, alça de transporte, bateria recarregável e entrada auxiliar."],
  ["Coluna JBL Boombox 3 — 80W", "audio-video", 12900, "Som Massive Sound 80W, resistente à água IPX7, bateria de 24 horas e alça acolchoada; cor preta."],
  ["Sistema de Som DJ 2×10\" com Luzes", "audio-video", 19900, "Torre dupla com colunas de 10 polegadas, amplificador integrado, entradas USB/SD, microfone e efeitos de luz LED; cor preta."],
  ["Coluna Party RGB com Tripé — Rosa Neon", "audio-video", 8900, "Coluna Bluetooth com aro de luz RGB rosa, som estéreo, entrada para microfone e tripé incluído; cor preta."],

  // Sapatilhas & Calçado
  ["Sapatilhas Urbanas Cinza", "calcado", 2950, "Cor cinza com detalhe branco, cabedal sintético resistente, solado de borracha e costura reforçada; tamanhos 38–44."],
  ["Ténis Retro Castanho", "calcado", 3200, "Tons castanho e bege em camurça e malha respirável, entressola acolchoada e sola antiderrapante; tamanhos 38–45."],
  ["Ténis Dunk Low Panda Preto & Branco", "calcado", 5200, "Cano baixo em preto e branco, biqueira perfurada, cabedal premium e sola de borracha; tamanhos 36–45."],
  ["Ténis Dunk High Bege & Verde", "calcado", 5600, "Cano alto em bege e verde-oliva com detalhe branco, sola de borracha e boa aderência; tamanhos 38–45."],
  ["Sapatilhas Dunk Pretas", "calcado", 4900, "Cabedal preto com detalhe branco, cano médio, sola de borracha e palmilha acolchoada; tamanhos 38–45."],
  ["Mocassins Azuis em Pele", "calcado", 3200, "Cor azul-marinho, pele premium, forro bege acolchoado e sola flexível; tamanhos 39–45."],
  ["Ténis Jordan 1 High Preto & Vermelho", "calcado", 6800, "Cano alto em preto e vermelho, cabedal premium, logótipo bordado e sola de borracha; tamanhos 39–46."],
  ["Ténis Clássicos Verde & Branco", "calcado", 4800, "Cano alto em verde e branco, cabedal resistente, biqueira perfurada e sola de borracha; tamanhos 38–45."],
  ["Ténis Dunk Low Panda (em Caixa)", "calcado", 5200, "Cano baixo preto e branco em cabedal, biqueira perfurada, sola de borracha; inclui caixa original; tamanhos 36–45."],
  ["Sapatilhas Pretas Air Max", "calcado", 4600, "Cabedal preto, entressola com amortecimento visível, sola robusta e detalhe refletor; tamanhos 38–45."],
  ["Ténis Dunk Low Azul Marinho & Branco", "calcado", 5200, "Cano baixo em azul-marinho e branco, cabedal premium, biqueira perfurada e sola de borracha; tamanhos 38–45."],
  ["Ténis Dunk Low Castanho & Bege", "calcado", 5200, "Cano baixo em tons castanho e bege, cabedal premium, detalhe branco e sola de borracha; tamanhos 38–45."],
  ["Ténis Dunk Low Azul & Branco (em Uso)", "calcado", 5200, "Cano baixo azul-marinho e branco, cabedal macio, biqueira perfurada e sola de borracha; tamanhos 38–45."],
  ["Ténis Dunk Low Triple Black", "calcado", 4900, "Preto total, cabedal fosco, biqueira perfurada, palmilha acolchoada e sola de borracha preta; tamanhos 36–45."],
  ["Sapatilhas em Pele Bege & Preto", "calcado", 3900, "Cano alto em pele bege e preto com detalhe Nike, forro acolchoado e sola de borracha; tamanhos 38–45."],
  ["Slides Adidas Adilette Azuis", "calcado", 1450, "Cor azul-marinho com três riscas brancas, palmilha macia e sola antiderrapante; tamanhos 38–45."],
  ["Ténis Jordan 1 Low Verde & Bege", "calcado", 5900, "Cano baixo em verde-oliva e bege, cabedal premium, detalhe branco e sola de borracha; tamanhos 38–45."],
  ["Ténis Jordan 1 High Cinza Escuro", "calcado", 6200, "Cano alto em cinza-escuro e preto, cabedal premium e sola de borracha com boa aderência; tamanhos 39–45."],
  ["Ténis High Top Bege & Preto", "calcado", 5800, "Cano alto em bege e preto, cabedal resistente, detalhe branco e sola de borracha; tamanhos 38–45."],

  // Acessórios
  ["Bonés LA — Pacote 3 Cores", "acessorios", 1200, "Três bonés ajustáveis com logo LA em cores variadas (preto, verde, azul, vermelho, laranja ou cinza)."],
  ["Bonés Coloridos — Pacote 3 un.", "acessorios", 1200, "Três bonés ajustáveis em cores variadas (preto, bege, verde, azul, laranja ou cinza)."],

  // Viaturas
  ["Volkswagen Passat 2.0 TDI 2012 — Azul", "automoveis", 620000, "Sedan azul-metálico, caixa automática DSG, bancos em pele, ar condicionado e manutenção em dia."],
  ["Toyota Vitz 2008 — Preto", "automoveis", 320000, "Hatchback preto, motor 1.0, caixa manual, ar condicionado, vidros elétricos e baixo consumo."],
  ["Lexus IS 250 2014 — Azul", "automoveis", 780000, "Sedan desportivo azul, motor 2.5 V6, caixa automática, interior em pele e jantes de liga."],
  ["Honda Fit 2012 — Azul Claro", "automoveis", 450000, "Hatchback azul-claro, 5 lugares, caixa manual, ar condicionado, vidros elétricos e boa economia de combustível."],
  ["Toyota Vitz 2011 — Branco", "automoveis", 390000, "Hatchback branco, motor 1.0, caixa manual, ar condicionado e rádio Bluetooth; em bom estado geral."],
  ["Lexus RX 350 SUV — Preto", "automoveis", 950000, "SUV preto, tração às quatro rodas, interior em pele, teto elétrico, câmara de marcha-atrás e jantes 19\"."],
  ["Honda Jazz 2013 — Prata", "automoveis", 480000, "Hatchback prata, caixa automática, ar condicionado, 5 lugares, vidros elétricos e baixa quilometragem."],
  ["Honda Vezel 2017 — Preto", "automoveis", 890000, "SUV compacto preto, motor híbrido, caixa automática, câmara de marcha-atrás e bancos em pele."],
  ["Acura TL 2007 — Prata", "automoveis", 520000, "Sedan prata, motor 3.2 V6, caixa automática, interior em pele, ar condicionado e jantes de liga."],
  ["Toyota Yaris Sedan 2016 — Azul", "automoveis", 620000, "Sedan azul, motor 1.5, caixa automática, ar condicionado, ecrã multimédia e baixo consumo."],
  ["Pick-up 4×4 Cabine Dupla 2019 — Cinza", "automoveis", 1850000, "Pick-up cinza com tração 4×4, cabine dupla, estribos laterais, proteção de caixa e manutenção em dia."],
  ["Toyota Mark X 2012 — Vermelho", "automoveis", 750000, "Sedan vermelho, motor 2.5 V6, caixa automática, bancos em pele, jantes desportivas e bom estado geral."],
  ["Toyota Dyna 2008 — Branco", "automoveis", 520000, "Camião ligeiro branco de caixa aberta, motor diesel, caixa manual e ideal para transporte de carga."],
  ["Mercedes-Benz Classe C 2018 — Branco", "automoveis", 1450000, "Sedan branco, motor 2.0 turbo, caixa automática, interior em pele, teto elétrico e manutenção em dia."],
  ["Ford Ranger 4×4 2018 — Laranja", "automoveis", 1650000, "Pick-up laranja com tração 4×4, cabine dupla, estribos, barras de tejadilho e motor diesel potente."],
  ["Ford Everest SUV 2018 — Azul", "automoveis", 1450000, "SUV azul de 7 lugares, tração 4×4, motor diesel, interior em pele, ecrã multimédia e câmara de marcha-atrás."],
  ["Honda Fit 2010 — Azul", "automoveis", 390000, "Hatchback azul, motor 1.3, caixa manual, ar condicionado, 5 lugares e baixo consumo de combustível."],
  ["Nissan Murano SUV 2013 — Dourado", "automoveis", 890000, "SUV dourado de 5 lugares, motor 3.5 V6, caixa automática, interior em pele e bagageira ampla."],
  ["Toyota Ractis 2012 — Vermelho", "automoveis", 480000, "Hatchback vermelho espaçoso, motor 1.3, caixa automática, ar condicionado e bons consumos."],
  ["Toyota HiAce Comercial 2013 — Prata", "automoveis", 980000, "Van comercial prata, motor diesel, 3 lugares à frente e caixa ampla para mercadoria; em bom estado."],
];

// Índice (1-based) da linha correspondente a cada fotografia produto-001 .. produto-076
const ORDEM_FOTOS: number[] = [
  13, 19, 20, 1, 2, 3, 4, 5, 6, 36, 37, 26,
  27, 21, 28, 29, 30, 31, 38, 22, 39, 15, 32, 33,
  7, 8, 9, 16, 17, 18, 40, 41, 23, 24, 10, 11,
  12, 57, 58, 14, 59, 60, 61, 62, 42, 43, 63, 55,
  34, 35, 25, 64, 65, 44, 45, 46, 47, 48, 49, 50,
  51, 56, 52, 53, 54, 66, 67, 68, 69, 70, 71, 72,
  73, 74, 75, 76,
];

const extensaoFoto = (numero: number) => (numero >= 54 && numero <= 65 ? "jpeg" : numero === 76 ? "png" : "jpg");

export const CATALOGO_VISUAL: ItemCatalogoVisual[] = ORDEM_FOTOS.map((indiceLinha, posicao) => {
  const [nome, categoria, preco, descricao] = LINHAS[indiceLinha - 1];
  const numero = posicao + 1;
  return {
    id: `foto-${String(numero).padStart(3, "0")}`,
    nome,
    categoria,
    imagem: `${P}/produto-${String(numero).padStart(3, "0")}.${extensaoFoto(numero)}`,
    preco,
    descricao,
  };
});
