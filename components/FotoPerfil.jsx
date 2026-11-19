import Image from "next/image";
export default function FotoPerfil() {
 return <Image className="foto-perfil" src="/assets/images/lucas-tenorio.webp" alt="Lucas Tenorio Moreira Silva" width={768} height={768} sizes="(max-width: 760px) 80px, 176px" priority />;
}
