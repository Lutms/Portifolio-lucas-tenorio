import { PESSOA, PROJETOS } from "../../data/conteudo";
import Projeto from "../../components/Projeto";
import Repositorios from "../../components/Repositorios";
export const metadata={title:"Projetos Desenvolvidos"};
export default function Projetos(){return <><p className="rotulo">CÓDIGO & APLICAÇÃO</p><h1>Projetos Desenvolvidos<span>.</span></h1><p className="abertura">Projetos selecionados e repositórios consultados diretamente no GitHub.</p><div className="projetos-grid">{PROJETOS.map((p,i)=><Projeto key={p.id} projeto={p} indice={i}/>)}</div><Repositorios usuario={PESSOA.github}/></>;}
