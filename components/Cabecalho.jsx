"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FotoPerfil from "./FotoPerfil";
import { PESSOA } from "../data/conteudo";
const links = [["/", "Home"], ["/sobre", "Sobre"], ["/experiencia-academica", "Experiência Acadêmica"], ["/experiencia-profissional", "Experiência Profissional"], ["/projetos", "Projetos Desenvolvidos"]];
export default function Cabecalho() {
 const atual = usePathname();
 return <header className="lateral"><Link href="/" className="marca" aria-label="Lucas Tenorio — início">LT<span>.</span></Link><div className="perfil"><FotoPerfil/><div><p className="rotulo">PORTFÓLIO / LUTMS</p><p className="nome"><Link href="/">Lucas<br/>{" "}Tenorio<span>.</span></Link></p><p className="funcao">{PESSOA.funcao}</p><p className="local">{PESSOA.local}</p></div></div><nav aria-label="Páginas do portfólio">{links.map(([href,label],i)=><Link href={href} key={href} aria-current={atual===href ? "page" : undefined}><span className="indice">0{i+1}</span><span>{label}</span><span className="seta" aria-hidden="true">↗</span></Link>)}</nav><div className="redes"><a href={`https://github.com/${PESSOA.github}`}>GitHub ↗</a><a href={PESSOA.linkedin}>LinkedIn ↗</a><a href={`mailto:${PESSOA.email}`}>Contato por e-mail ↗</a></div></header>;
}
