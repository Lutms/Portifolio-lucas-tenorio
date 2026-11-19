import Image from "next/image";

export default function Projeto({projeto, indice=0}) {
 return <article className="projeto" id={projeto.id}>
  <div className="projeto-topo"><span className="rotulo">PROJETO / {String(indice+1).padStart(2,"0")}</span><span aria-hidden="true">↗</span></div>
  {projeto.imagem && <figure className="projeto-imagem">
   <a href={projeto.imagem.src} target="_blank" rel="noreferrer" aria-label="Abrir a captura da área do funcionário em tamanho maior (abre em nova aba).">
    <Image src={projeto.imagem.src} alt={projeto.imagem.alt} width={projeto.imagem.largura} height={projeto.imagem.altura} sizes="(max-width: 760px) calc(100vw - 2.6rem), (max-width: 1100px) calc(100vw - 336px), 42vw" />
   </a>
   <figcaption>{projeto.imagem.legenda}</figcaption>
  </figure>}
  <h2>{projeto.titulo}</h2>
  <p>{projeto.texto}</p>
  {projeto.suaParte && <p><strong>Minha participação:</strong> {projeto.suaParte}</p>}
  <p className="stack">{projeto.tecnologias}</p>
  {projeto.url && <a href={projeto.url}>Acessar projeto ↗</a>}
 </article>;
}
