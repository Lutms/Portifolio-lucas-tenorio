import Link from "next/link";
import { PROJETOS } from "../data/conteudo";
import Projeto from "../components/Projeto";
export const metadata={title:"Home"};
export default function Home() {
 return <><section className="hero"><p className="rotulo">DESENVOLVIMENTO WEB · RECIFE, PE</p><h1>Do problema<br/>ao <span>código.</span></h1><p className="abertura">Desenvolvo aplicações web, integro serviços e trabalho com dados.</p><p>Estudo Sistemas para Internet, participo da residência tecnológica do Porto Digital e ensino programação. Começo pelo essencial e ajusto os projetos com o retorno de quem usa.</p><div className="acoes"><Link href="/projetos" className="botao">Conheça os projetos ↗</Link><Link href="/sobre">Sobre mim →</Link></div><ul className="tags" aria-label="Conhecimentos"><li>React</li><li>Node.js</li><li>Python</li><li>PostgreSQL</li><li>APIs REST</li></ul></section><section aria-labelledby="selecionados"><div className="titulo-secao"><h2 id="selecionados">Trabalhos selecionados</h2><span className="rotulo">01 — 02</span></div><div className="projetos-grid">{PROJETOS.map((p,i)=><Projeto key={p.id} projeto={p} indice={i}/>)}</div></section><section className="chamada"><p className="rotulo">CONTATO</p><h2>Vamos conversar?</h2><a href="mailto:lucas.tmsilva@ufpe.br">lucas.tmsilva@ufpe.br ↗</a></section></>;
}
