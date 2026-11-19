export async function buscarRepositorios(usuario, requisitar = fetch) {
 if (!/^[a-zA-Z0-9-]{1,39}$/.test(usuario)) throw new Error("Usuário do GitHub inválido.");
 const controle = new AbortController();
 const tempo = setTimeout(() => controle.abort(), 10000);
 try {
  const resposta = await requisitar(`https://api.github.com/users/${encodeURIComponent(usuario)}/repos?per_page=100&sort=updated`, {
   headers: { Accept: "application/vnd.github+json" }, signal: controle.signal
  });
  if (!resposta.ok) throw new Error(resposta.status===403 || resposta.status===429 ? "O limite de consultas do GitHub foi atingido. Tente novamente mais tarde." : "Não foi possível consultar o GitHub agora.");
  const dados = await resposta.json();
  if (!Array.isArray(dados)) throw new Error("O GitHub retornou um formato inesperado.");
  return dados.filter(r=>r && !r.fork && !r.archived && typeof r.name === "string" && /^https:\/\/github\.com\//.test(r.html_url || ""))
   .slice(0,8).map(r=>({id:r.id,nome:r.name,descricao:r.description || "",url:r.html_url,linguagem:r.language || "",atualizado:r.updated_at}));
 } catch (erro) {
  if (erro.name === "AbortError") throw new Error("O GitHub demorou para responder. Tente novamente.");
  throw erro;
 } finally { clearTimeout(tempo); }
}
