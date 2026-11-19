import Cabecalho from "../components/Cabecalho";
import { PESSOA } from "../data/conteudo";
import "./globals.css";
export const metadata = {
 title:{default:"Lucas Tenorio | Portfólio",template:"%s | Lucas Tenorio"},
 description:"Portfólio de Lucas Tenorio Moreira Silva: desenvolvimento web, projetos, formação e experiência profissional.",
 icons:{icon:"/assets/icons/favicon.svg"}
};
export default function Layout({children}) {
 return <html lang="pt-BR"><body><a className="pular" href="#conteudo">Pular para o conteúdo</a><div className="pagina"><Cabecalho/><div className="principal"><main id="conteudo" tabIndex={-1}>{children}</main><footer><span>{PESSOA.nome}</span><a href={`mailto:${PESSOA.email}`}>{PESSOA.email} ↗</a></footer></div></div></body></html>;
}
