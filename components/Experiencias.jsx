export default function Experiencias({itens}) {
 return <div className="experiencias">{itens.map(i=><article className="experiencia" key={`${i.cargo}-${i.onde}`}><p className="periodo">{i.periodo}</p><div><h2>{i.cargo}</h2><p className="onde">{i.onde}</p>{i.texto && <p>{i.texto}</p>}</div></article>)}</div>;
}
