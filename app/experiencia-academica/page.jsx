import Experiencias from "../../components/Experiencias";
import { ACADEMICA } from "../../data/conteudo";
export const metadata={title:"Experiência Acadêmica"};
export default function Pagina(){return <><p className="rotulo">TRAJETÓRIA</p><h1>Experiência Acadêmica<span>.</span></h1><Experiencias itens={ACADEMICA}/></>;}
