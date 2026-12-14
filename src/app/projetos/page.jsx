import Image from "next/image";
import estilos from "./style.module.css";
import Lupa from "../images/lupa.jpg";
import Cruz from "../images/cruz.png";
import Aviao from "../images/aviao.png";
import Cifrao from "../images/cifrao.png";

export const metadata = { title: "Projetos" };

const projetos = [
    {
        id: "smartflow",
        icone: Lupa,
        titulo: "Projeto SmartFlow",
        descricao:
            "Fui um dos desenvolvedores do projeto SmartFlow, um sistema empresarial para centralização de tutoriais e procedimentos internos, além de outras funcionalidades.",
        site: "https://thayghethy.github.io/SmartFlow",
        codigo: "https://github.com/Thayghethy/SmartFlow",
    },
    {
        id: "clinica",
        icone: Cruz,
        titulo: "Projeto para Clínica",
        descricao:
            "Projeto de landing page para uma clínica médica desenvolvida durante os estudos de HTML e CSS, aplicando conhecimentos sobre responsividade, HTML semântico e clean code.",
        site: "https://thayghethy.github.io/Cl-nica/",
        codigo: "https://github.com/Thayghethy/Cl-nica",
    },
    {
        id: "agencia",
        icone: Aviao,
        titulo: "Projeto Agência de Viagens",
        descricao:
            "Projeto de website para agência de viagens, desenvolvido durante os estudos de HTML e CSS, aplicando conhecimentos sobre formulários e Flexbox.",
        site: "https://thayghethy.github.io/Agencia-de-Viagens",
        codigo: "https://github.com/Thayghethy/Agencia-de-Viagens",
    },
    {
        id: "navbank",
        icone: Cifrao,
        titulo: "Projeto Internet Banking",
        descricao:
            "Projeto de internet banking feito por conta própria para treino de HTML, CSS e JavaScript.",
        site: "https://thayghethy.github.io/BancoNavBank",
        codigo: "https://github.com/Thayghethy/BancoNavBank",
    },
];

export default function Projetos() {
    return (
        <section className={estilos.section}>
            <div className={estilos.container}>
                <h1 className={estilos.titulo_projetos}>PROJETOS</h1>
                <ul className={estilos.projetos_conteudo}>
                    {projetos.map(({ id, icone, titulo, descricao, site, codigo }) => (
                        <li key={id} id={id} className={estilos.projetos}>
                            <div className={estilos.icone}>
                                <Image src={icone} alt="" width={72} height={72} />
                            </div>
                            <h2>{titulo}</h2>
                            <p>{descricao}</p>
                            <div className={estilos.links}>
                                <a className={estilos.link} href={site} target="_blank" rel="noopener noreferrer">
                                    Acesse o projeto
                                </a>
                                <a
                                    className={`${estilos.link} ${estilos.link_secundario}`}
                                    href={codigo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Acesse o código
                                </a>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
