import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const caminhoEnv = path.join(process.cwd(), ".env.local");
if (fs.existsSync(caminhoEnv)) {
  for (const linha of fs.readFileSync(caminhoEnv, "utf8").split(/\r?\n/)) {
    const correspondencia = linha.match(/^\s*(?:export\s+)?([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!correspondencia || process.env[correspondencia[1]]) continue;
    const valor = correspondencia[2].replace(/^(["'])(.*)\1$/, "$2").replace(/\s+#.*$/, "");
    process.env[correspondencia[1]] = valor;
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_SERVICE_ROLE_KEY || SUPABASE_SERVICE_ROLE_KEY === "your_service_role_key_here") {
  console.error("❌ SUPABASE_SERVICE_ROLE_KEY não configurado no .env");
  console.log("   Obtenha a chave em: https://supabase.com/dashboard/project/gxophkqzsbousqbhlqlf/settings/api");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const IMG_DIR = path.join(process.cwd(), "img");

interface UploadResult {
  fileName: string;
  publicUrl: string | null;
  error: string | null;
  path: string | null;
}

async function uploadFile(filePath: string, fileName: string): Promise<UploadResult> {
  const fileBuffer = fs.readFileSync(filePath);
  const fileExt = path.extname(fileName).toLowerCase();
  const uniqueName = `${crypto.randomUUID()}${fileExt}`;

  const { data, error } = await supabase.storage
    .from("produtos")
    .upload(uniqueName, fileBuffer, {
      contentType: getContentType(fileExt),
      upsert: false,
    });

  if (error) {
    return { fileName, publicUrl: null, error: error.message, path: null };
  }

  const { data: urlData } = supabase.storage.from("produtos").getPublicUrl(data.path);
  return { fileName, publicUrl: urlData.publicUrl, error: null, path: data.path };
}

function getContentType(ext: string): string {
  const types: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".mp4": "video/mp4",
  };
  return types[ext] || "application/octet-stream";
}

function categorizeFile(fileName: string): string {
  const name = fileName.toLowerCase();
  if (name.includes("eletron") || name.includes("smartphone") || name.includes("celular") || name.includes("fone") || name.includes("notebook") || name.includes("computador") || name.includes("tablet")) {
    return "eletronica";
  }
  if (name.includes("casa") || name.includes("cozinha") || name.includes("liquidificador") || name.includes("panela") || name.includes("fogao") || name.includes("geladeira") || name.includes("microondas") || name.includes("batedeira")) {
    return "casa";
  }
  if (name.includes("moda") || name.includes("tenis") || name.includes("sapato") || name.includes("camisa") || name.includes("calca") || name.includes("jaqueta") || name.includes("vestido") || name.includes("blusa") || name.includes("shorts") || name.includes("bolsa")) {
    return "moda";
  }
  if (name.includes("construcao") || name.includes("ferramenta") || name.includes("furadeira") || name.includes("chave") || name.includes("martelo") || name.includes("serra") || name.includes("parafusadeira") || name.includes("lixadeira")) {
    return "construcao";
  }
  return "eletronica";
}

async function createCategories(imagensPorCategoria: Record<string, string[]>) {
  console.log("\n📦 Criando/atualizando categorias...");
  
  const categorias = [
    { id: "eletronica", titulo: "Eletrónica", descricao: "Telemóveis, computadores, tablets e acessórios" },
    { id: "casa", titulo: "Casa & Cozinha", descricao: "Eletrodomésticos, utensílios e decoração" },
    { id: "moda", titulo: "Moda", descricao: "Roupa, calçado, bolsas e acessórios" },
    { id: "construcao", titulo: "Construção & Ferramentas", descricao: "Ferramentas elétricas, manuais e materiais" },
  ];

  for (const cat of categorias) {
    const imagens = imagensPorCategoria[cat.id] || [];
    const imagemPrincipal = imagens[0] || null;
    
    const { error } = await supabase
      .from("categorias")
      .upsert({
        id: cat.id,
        titulo: cat.titulo,
        descricao: cat.descricao,
        imagem: imagemPrincipal,
      }, { onConflict: "id" });

    if (error) {
      console.error(`   ❌ Erro ao criar categoria ${cat.titulo}: ${error.message}`);
    } else {
      console.log(`   ✅ Categoria: ${cat.titulo} ${imagemPrincipal ? `(imagem: ${imagemPrincipal.substring(0, 60)}...)` : "(sem imagem)"}`);
    }
  }
}

async function createProducts(imagensPorCategoria: Record<string, string[]>, videosPorCategoria: Record<string, string[]>) {
  console.log("\n🛍️  Criando produtos...");
  
  const produtosPorCategoria: Record<string, Array<{
    nome: string;
    preco: number;
    descricao: string;
    imagemIndex: number;
    videoIndex?: number;
  }>> = {
    eletronica: [
      { nome: "Smartphone Android 128GB", preco: 12500, descricao: "Smartphone com tela de 6.5\", 128GB armazenamento, 6GB RAM, câmera tripla 48MP", imagemIndex: 0 },
      { nome: "Fones de Ouvido Bluetooth", preco: 1800, descricao: "Fones sem fio com cancelamento de ruído, bateria 30h", imagemIndex: 1 },
      { nome: "Tablet 10\" 64GB", preco: 8500, descricao: "Tablet Android com tela 10 polegadas, 64GB, 4GB RAM", imagemIndex: 2 },
      { nome: "Smartwatch Fitness", preco: 3200, descricao: "Monitor cardíaco, GPS, notificações, resistente à água 50m", imagemIndex: 3 },
      { nome: "Carregador Portátil 20000mAh", preco: 1200, descricao: "Power bank de alta capacidade com 3 saídas USB", imagemIndex: 4 },
    ],
    casa: [
      { nome: "Liquidificador Industrial 2L", preco: 3200, descricao: "Liquidificador de alta potência 1200W, jarra 2 litros inox", imagemIndex: 0 },
      { nome: "Conjunto de Panelas Inox (5 peças)", preco: 4500, descricao: "Panelas fundo triplo, compatíveis com indução, tampas de vidro", imagemIndex: 1 },
      { nome: "Fritadeira Elétrica 5.5L", preco: 2800, descricao: "Air fryer digital, 10 programas, cesta antiaderente removível", imagemIndex: 2 },
      { nome: "Batedeira Planetária 800W", preco: 3500, descricao: "Batedeira 10 velocidades, tigela 4.5L, acessórios inclusos", imagemIndex: 3 },
      { nome: "Aspirador Robô Inteligente", preco: 6800, descricao: "Mapeamento a laser, app WiFi, recarga automática, 150min autonomia", imagemIndex: 4 },
    ],
    moda: [
      { nome: "Tênis Desportivo Unissexo", preco: 2200, descricao: "Tênis leve, amortecimento EVA, solado antiderrapante, tamanhos 36-44", imagemIndex: 0 },
      { nome: "Jaqueta Corta-Vento Impermeável", preco: 1950, descricao: "Jaqueta 100% poliéster, capuz removível, bolsos com zíper, cores variadas", imagemIndex: 1 },
      { nome: "Mochila Escolar Reforçada", preco: 1500, descricao: "Mochila 30L, compartimento notebook 15.6\", alças acolchoadas, tecido impermeável", imagemIndex: 2 },
      { nome: "Relógio Analógico Casual", preco: 2400, descricao: "Relógio quartzo, caixa inox 42mm, pulseira couro genuíno, resistente 50m", imagemIndex: 3 },
      { nome: "Óculos de Sol Polarizados", preco: 1100, descricao: "Lentes polarizadas UV400, armação acetato, estojo e flanela inclusos", imagemIndex: 4 },
    ],
    construcao: [
      { nome: "Furadeira Elétrica 750W", preco: 3800, descricao: "Furadeira de impacto 750W, mandril 13mm, velocidade variável, maleta", imagemIndex: 0 },
      { nome: "Kit de Chaves de Fenda (32 peças)", preco: 950, descricao: "Chaves Phillips, fenda, Torx, pontas magnéticas, estojo organizador", imagemIndex: 1 },
      { nome: "Parafusadeira/Furadeira 18V Li-ion", preco: 4200, descricao: "2 baterias 2.0Ah, carregador rápido, 25+1 torque, luz LED, maleta", imagemIndex: 2 },
      { nome: "Serra Circular 1400W", preco: 3600, descricao: "Serra 185mm, corte 62mm a 90°, guia paralela, coletor pó, maleta", imagemIndex: 3 },
      { nome: "Nível a Laser 360° Verde", preco: 2800, descricao: "Laser verde 3x360°, autonivelante, alcance 30m, base magnética, maleta", imagemIndex: 4 },
    ],
  };

  for (const [categoriaId, produtos] of Object.entries(produtosPorCategoria)) {
    const imagens = imagensPorCategoria[categoriaId] || [];
    const videos = videosPorCategoria[categoriaId] || [];
    
    for (let i = 0; i < produtos.length; i++) {
      const prod = produtos[i];
      const imagemIdx = prod.imagemIndex % imagens.length;
      const videoIdx = prod.videoIndex !== undefined ? prod.videoIndex % videos.length : 0;
      
      const imagemPrincipal = imagens[imagemIdx] || null;
      const videoUrl = videos.length > 0 ? videos[videoIdx] : null;
      
      const { error } = await supabase
        .from("produtos")
        .insert({
          nome: prod.nome,
          preco: prod.preco,
          categoria_id: categoriaId,
          imagem_principal: imagemPrincipal,
          video_url: videoUrl,
          em_estoque: true,
          descricao: prod.descricao,
        });

      if (error) {
        if (error.code === "23505") {
          console.log(`   ⏭️  Produto já existe: ${prod.nome}`);
        } else {
          console.error(`   ❌ Erro ao criar ${prod.nome}: ${error.message}`);
        }
      } else {
        console.log(`   ✅ ${prod.nome} - ${imagemPrincipal ? "com imagem" : "sem imagem"} ${videoUrl ? "+ vídeo" : ""}`);
      }
    }
  }
}

async function createAdminUsers() {
  console.log("\n👤 Criando usuários admin...");
  
  const adminEmails = [
    "josevillas708@gmail.com",
    "martindaryagostinhobanze@gmail.com",
  ];

  for (const email of adminEmails) {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      email_confirm: true,
      user_metadata: { role: "admin" },
    });

    if (error) {
      if (error.message.includes("already registered")) {
        console.log(`   ⏭️  Usuário já existe: ${email}`);
        const { data: updateData, error: updateError } = await supabase.auth.admin.updateUserById(
          (await supabase.auth.admin.listUsers()).data.users.find(u => u.email === email)?.id || "",
          { user_metadata: { role: "admin" } }
        );
        if (updateError) {
          console.error(`   ❌ Erro ao atualizar role: ${updateError.message}`);
        } else {
          console.log(`   ✅ Role admin atualizada para: ${email}`);
        }
      } else {
        console.error(`   ❌ Erro ao criar ${email}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ Usuário admin criado: ${email}`);
    }
  }
}

async function main() {
  console.log("🚀 Iniciando configuração completa do MARTINRS...");
  console.log(`📁 Diretório de imagens: ${IMG_DIR}`);
  
  const files = fs.readdirSync(IMG_DIR)
    .filter(f => !f.endsWith(".docx") && !f.startsWith("."))
    .filter(f => {
      const ext = path.extname(f).toLowerCase();
      return [".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp4"].includes(ext);
    });

  console.log(`Encontrados ${files.length} arquivos de mídia`);

  const uploadResults: UploadResult[] = [];
  
  for (const file of files) {
    const filePath = path.join(IMG_DIR, file);
    console.log(`⬆️  Enviando: ${file}...`);
    const result = await uploadFile(filePath, file);
    uploadResults.push(result);
    
    if (result.error) {
      console.error(`   ❌ Erro: ${result.error}`);
    } else {
      console.log(`   ✅ ${result.publicUrl}`);
    }
    
    await new Promise(r => setTimeout(r, 50));
  }

  const sucessos = uploadResults.filter(r => !r.error);
  console.log(`\n📊 Upload: ${sucessos.length}/${files.length} sucessos`);

  const imagensPorCategoria: Record<string, string[]> = {};
  const videosPorCategoria: Record<string, string[]> = {};
  
  sucessos.forEach(r => {
    const cat = categorizeFile(r.fileName);
    const ext = path.extname(r.fileName).toLowerCase();
    if (ext === ".mp4") {
      if (!videosPorCategoria[cat]) videosPorCategoria[cat] = [];
      videosPorCategoria[cat].push(r.publicUrl!);
    } else {
      if (!imagensPorCategoria[cat]) imagensPorCategoria[cat] = [];
      imagensPorCategoria[cat].push(r.publicUrl!);
    }
  });

  await createCategories(imagensPorCategoria);
  await createProducts(imagensPorCategoria, videosPorCategoria);
  await createAdminUsers();

  console.log("\n🎉 Configuração concluída!");
  console.log("\n📋 Próximos passos:");
  console.log("   1. Acesse /admin/login com os emails configurados");
  console.log("   2. Defina senhas para os usuários no Supabase Dashboard > Authentication > Users");
  console.log("   3. Verifique os produtos em /admin");
  console.log("   4. O site público em / já mostrará os produtos");
}

main().catch(console.error);
