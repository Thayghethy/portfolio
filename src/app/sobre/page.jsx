import Image from "next/image";
import Foto from "@/app/images/thayghethy.png";
import estilos from "./styles.module.css";

export const metadata = { title: "Sobre mim" };

export default function Sobre() {
    return (
        <section className={estilos.sobre}>
            <div className={estilos.container}>
                <h1 className={estilos.sobre_titulo}>SOBRE MIM</h1>
                <div className={estilos.sobre_grid}>
                    <Image
                        src={Foto}
                        alt="Foto de Thayghethy Souza"
                        className={estilos.foto}
                        sizes="(max-width: 900px) 260px, 360px"
                        placeholder="blur"
                    />
                    <div className={estilos.sobre_conteudo}>
                        <p>
                            Sou Desenvolvedor Fullstack Júnior, com habilidades em HTML, CSS, JavaScript,
                            React, Node.js, Express e Java. Tenho experiência em liderança e administração de
                            equipes, além de um forte conhecimento em algoritmos e lógica de programação.
                        </p>
                        <p>
                            Atualmente, estou cursando Análise e Desenvolvimento de Sistemas e Técnico em
                            Telecomunicações, buscando sempre aprimorar minhas habilidades e acompanhar as
                            tendências do mercado.
                        </p>
                        <p>
                            Destaco minha participação no desenvolvimento do SmartFlow, um sistema web
                            empresarial que otimiza a busca por tutoriais e procedimentos internos,
                            contribuindo para maior eficiência organizacional. Estou sempre aberto a novos
                            desafios e oportunidades que me permitam evoluir profissionalmente e agregar valor
                            por meio da tecnologia.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
