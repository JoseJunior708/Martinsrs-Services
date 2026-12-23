import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const SUPABASE_URL = "https://gxophkqzsbousqbhlqlf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4b3Boa3F6c2JvdXNxYmhscWxmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODYzNzA1MDUsImV4cCI6MjEwMTk0NjUwNX0.Nvrcsk8PEKk_7aGk9KH8WqLXP2iKF9Ymfwmt19ECM2g";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const IMG_DIR = path.join(process.cwd(), "src", "img");

interface UploadResult {
  fileName: string;
  publicUrl: string | null;
  error: string | null;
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
    return { fileName, publicUrl: null, error: error.message };
  }

  const { data: urlData } = supabase.storage.from("produtos").getPublicUrl(data.path);
  return { fileName, publicUrl: urlData.publicUrl, error: null };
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
  if (name.includes("eletron") || name.includes("smartphone") || name.includes("celular") || name.includes("fone") || name.includes("notebook") || name.includes("computador")) {
    return "eletronica";
  }
  if (name.includes("casa") || name.includes("cozinha") || name.includes("liquidificador") || name.includes("panela") || name.includes("fogao") || name.includes("geladeira")) {
    return "casa";
  }
  if (name.includes("moda") || name.includes("tenis") || name.includes("sapato") || name.includes("camisa") || name.includes("calca") || name.includes("jaqueta") || name.includes("vestido")) {
    return "moda";
  }
  if (name.includes("construcao") || name.includes("ferramenta") || name.includes("furadeira") || name.includes("chave") || name.includes("martelo") || name.includes("serra")) {
    return "construcao";
  }
  return "eletronica";
}

async function main() {
  console.log("📁 Lendo arquivos de src/img...");
  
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
      console.log(`   ✅ URL: ${result.publicUrl}`);
    }
    
    await new Promise(r => setTimeout(r, 100));
  }

  console.log("\n📊 Resumo do upload:");
  const sucessos = uploadResults.filter(r => !r.error);
  const falhas = uploadResults.filter(r => r.error);
  console.log(`   ✅ Sucessos: ${sucessos.length}`);
  console.log(`   ❌ Falhas: ${falhas.length}`);

  console.log("\n🔗 URLs das imagens carregadas:");
  sucessos.forEach(r => console.log(`   ${r.fileName}: ${r.publicUrl}`));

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

  console.log("\n📂 Imagens por categoria:");
  Object.entries(imagensPorCategoria).forEach(([cat, imgs]) => {
    console.log(`   ${cat}: ${imgs.length} imagens`);
  });

  console.log("\n🎬 Vídeos por categoria:");
  Object.entries(videosPorCategoria).forEach(([cat, vids]) => {
    console.log(`   ${cat}: ${vids.length} vídeos`);
  });

  console.log("\n✨ Upload concluído! Agora você pode criar produtos no admin usando essas URLs.");
}

main().catch(console.error);