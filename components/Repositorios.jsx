"use client";
import { useEffect, useState } from "react";
import { buscarRepositorios } from "../lib/github";
export default function Repositorios({usuario}) {
 const [estado,setEstado]=useState({status:"carregando",repos:[],erro:""});
 const [tentativa,setTentativa]=useState(0);
 useEffect(()=>{
  let ativo=true;
  setEstado({status:"carregando",repos:[],erro:""});
  buscarRepositorios(usuario).then(repos=>{if(ativo)setEstado({status:"pronto",repos,erro:""});}).catch(erro=>{if(ativo)setEstado({status:"erro",repos:[],erro:erro.message || "Falha de conexão."});});
  return ()=>{ativo=false;};
 },[usuario,tentativa]);
 return <section className="secao" aria-labelledby="repos-titulo"><div className="titulo-secao"><h2 id="repos-titulo">No GitHub</h2><a href={`https://github.com/${usuario}`}>@{usuario} ↗</a></div><p className="suave">Consulta à API pública do GitHub ao abrir esta página. Até oito repositórios recentes, sem forks ou arquivados.</p><div aria-live="polite" aria-busy={estado.status==="carregando"}>{estado.status==="carregando" && <p role="status">Buscando repositórios…</p>}{estado.status==="erro" && <div className="aviso"><p>{estado.erro}</p><button className="botao secundario" type="button" onClick={()=>setTentativa(n=>n+1)}>Tentar novamente</button><a href={`https://github.com/${usuario}`}>Abrir perfil ↗</a></div>}{estado.status==="pronto" && (estado.repos.length ? <ul className="repos">{estado.repos.map(r=><li key={r.id}><a href={r.url}>{r.nome} ↗</a>{r.descricao && <p>{r.descricao}</p>}<small>{r.linguagem || "Sem linguagem informada"}{r.atualizado && !Number.isNaN(Date.parse(r.atualizado)) && <> · Atualizado em {new Intl.DateTimeFormat("pt-BR",{month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(r.atualizado))}</>}</small></li>)}</ul> : <p>Nenhum repositório público encontrado.</p>)}</div></section>;
}
