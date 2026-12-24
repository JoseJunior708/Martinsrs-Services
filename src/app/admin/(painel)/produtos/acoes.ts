"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { obterSQL } from "@/lib/neon";
import { exigirAdmin } from "@/lib/admin";
import { esquemaProduto, validarArquivoImagem } from "@/lib/validacao";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
async function fazerUploadImagem(supabase: Awaited<ReturnType<typeof criarClienteServidor>>, arquivo: File): Promise<string | null> {
  if (!arquivo || arquivo.size === 0) return null;
  const erroValidacao = validarArquivoImagem(arquivo); if (erroValidacao) throw new Error(erroValidacao);
  const extensao = arquivo.name.split(".").pop(); const nomeArquivo = `${crypto.randomUUID()}.${extensao}`;
  const { error } = await supabase.storage.from("produtos").upload(nomeArquivo, arquivo);
  if (error) throw new Error(`Não foi possível enviar a imagem: ${error.message}`);
  return supabase.storage.from("produtos").getPublicUrl(nomeArquivo).data.publicUrl;
}
function validarCampos(formData: FormData) {
  const resultado = esquemaProduto.safeParse({ nome: formData.get("nome"), preco: formData.get("preco"), categoriaId: formData.get("categoriaId") || null, descricao: formData.get("descricao") || null, emEstoque: formData.get("emEstoque") === "on" });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos"); return resultado.data;
}
export async function criarProduto(formData: FormData) {
  await exigirAdmin(); const supabase = await criarClienteServidor(); const campos = validarCampos(formData); const imagem = await fazerUploadImagem(supabase, formData.get("imagem") as File); const sql = obterSQL();
  await sql`insert into produtos(nome,preco,categoria_id,imagem_principal,em_estoque,descricao) values(${campos.nome},${campos.preco},${campos.categoriaId},${imagem},${campos.emEstoque},${campos.descricao})`;
  revalidatePath("/admin"); revalidatePath("/"); redirect("/admin");
}
export async function atualizarProduto(id: string, formData: FormData) {
  await exigirAdmin(); const supabase = await criarClienteServidor(); const campos = validarCampos(formData); const imagem = await fazerUploadImagem(supabase, formData.get("imagem") as File); const sql = obterSQL();
  if (imagem) await sql`update produtos set nome=${campos.nome},preco=${campos.preco},categoria_id=${campos.categoriaId},imagem_principal=${imagem},em_estoque=${campos.emEstoque},descricao=${campos.descricao} where id=${id}`;
  else await sql`update produtos set nome=${campos.nome},preco=${campos.preco},categoria_id=${campos.categoriaId},em_estoque=${campos.emEstoque},descricao=${campos.descricao} where id=${id}`;
  revalidatePath("/admin"); revalidatePath("/"); redirect("/admin");
}
export async function apagarProduto(id: string) { await exigirAdmin(); const sql = obterSQL(); await sql`delete from produtos where id=${id}`; revalidatePath("/admin"); revalidatePath("/"); }
