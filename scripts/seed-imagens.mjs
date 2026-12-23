import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origem = path.join(raiz, "img");
const destino = path.join(raiz, "public", "img");
const permitidas = new Set([".jpg", ".jpeg", ".png", ".webp"]);

if (!fs.existsSync(origem)) throw new Error(`Pasta não encontrada: ${origem}`);
fs.mkdirSync(destino, { recursive: true });
const imagens = fs.readdirSync(origem).filter((nome) => permitidas.has(path.extname(nome).toLowerCase()));
for (const nome of imagens) fs.copyFileSync(path.join(origem, nome), path.join(destino, nome));
console.log(`${imagens.length} imagens copiadas para public/img. Seed local pronto para demonstração.`);
