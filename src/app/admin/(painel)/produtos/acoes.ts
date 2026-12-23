"use server";
import { criarClienteServidor } from "@/lib/supabase/servidor";
import { esquemaProduto, validarArquivoImagem } from "@/lib/validacao";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function fazerUploadImagem(supabase: Awaited<ReturnType<typeof criarClienteServidor>>, arquivo: File): Promise<string | null> {
  if (!arquivo || arquivo.size === 0) return null;
  const erroValidacao = validarArquivoImagem(arquivo);
  if (erroValidacao) throw new Error(erroValidacao);

  const extensao = arquivo.name.split(".").pop();
  const nomeArquivo = `${crypto.randomUUID()}.${extensao}`;
  const { error } = await supabase.storage.from("produtos").upload(nomeArquivo, arquivo);
  if (error) {
    console.error("Erro no upload da imagem:", error.message);
    return null;
  }
  const { data } = supabase.storage.from("produtos").getPublicUrl(nomeArquivo);
  return data.publicUrl;
}

function extrairEValidarCamposProduto(formData: FormData) {
  const resultado = esquemaProduto.safeParse({
    nome: formData.get("nome"),
    preco: formData.get("preco"),
    categoriaId: formData.get("categoriaId") || null,
    descricao: formData.get("descricao") || null,
    emEstoque: formData.get("emEstoque") === "on",
  });
  if (!resultado.success) throw new Error(resultado.error.issues[0]?.message ?? "Dados inválidos");
  return resultado.data;
}

export async function criarProduto(formData: FormData) {
  const supabase = await criarClienteServidor();
  const campos = extrairEValidarCamposProduto(formData);
  const urlImagem = await fazerUploadImagem(supabase, formData.get("imagem") as File);

  const { error } = await supabase.from("produtos").insert({
    nome: campos.nome, preco: campos.preco, categoria_id: campos.categoriaId,
    imagem_principal: urlImagem, em_estoque: campos.emEstoque, descricao: campos.descricao,
  });
  if (error) throw new Error(`Erro ao criar produto: ${error.message}`);

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function atualizarProduto(id: string, formData: FormData) {
  const supabase = await criarClienteServidor();
  const campos = extrairEValidarCamposProduto(formData);
  const urlNovaImagem = await fazerUploadImagem(supabase, formData.get("imagem") as File);

  const dadosParaAtualizar: Record<string, unknown> = {
    nome: campos.nome, preco: campos.preco, categoria_id: campos.categoriaId,
    em_estoque: campos.emEstoque, descricao: campos.descricao,
  };
  if (urlNovaImagem) dadosParaAtualizar.imagem_principal = urlNovaImagem;

  const { error } = await supabase.from("produtos").update(dadosParaAtualizar).eq("id", id);
  if (error) throw new Error(`Erro ao atualizar produto: ${error.message}`);

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function apagarProduto(id: string) {
  const supabase = await criarClienteServidor();
  const { error } = await supabase.from("produtos").delete().eq("id", id);
  if (error) throw new Error(`Erro ao apagar produto: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath("/");
}
