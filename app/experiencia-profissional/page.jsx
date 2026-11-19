import Experiencias from "../../components/Experiencias";
import { PROFISSIONAL } from "../../data/conteudo";
export const metadata={title:"Experiência Profissional"};
export default function Pagina(){return <><p className="rotulo">TRAJETÓRIA</p><h1>Experiência Profissional<span>.</span></h1><Experiencias itens={PROFISSIONAL}/></>;}
