import Image from "next/image";
import estilos from "./style.module.css";
import Codigo from "../images/codigo.svg";
import Cruz from "../images/cruz.png";
import Aviao from "../images/aviao.png";
import Cifrao from "../images/cifrao.png";
import Som from "../images/som.svg";
import Hamburguer from "../images/hamburguer.svg";

export const metadata = { title: "Projetos" };

const projetos = [
    {
        id: "jrburger",
        icone: Hamburguer,
        titulo: "JR Burger Delivery",
        descricao:
            "Sistema de delivery para hamburgueria: cardápio com filtros, carrinho, finalização do pedido e acompanhamento do status em tempo real.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        observacao: "Demonstração com dados fictícios",
        site: "https://thayghethy.github.io/JR-burger/",
        codigo: "https://github.com/Thayghethy/JR-burger",
    },
    {
        id: "nelussom",
        icone: Som,
        titulo: "Nelu's Som Automotivo",
        descricao:
            "Site institucional para uma loja de som automotivo de Colombo/PR, com carrossel de fotos, vídeos dos projetos, mapa, redes sociais e marcas parceiras.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        site: "https://thayghethy.github.io/NelusSom/",
        codigo: "https://github.com/Thayghethy/NelusSom",
    },
    {
        id: "ths",
        icone: Codigo,
        titulo: "THS Software",
        descricao:
            "Site institucional da THS Software, empresa de desenvolvimento de sites e web apps, com apresentação dos serviços, portfólio de projetos e pedido de orçamento direto pelo WhatsApp.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        site: "https://thayghethy.github.io/THS-Software/",
        codigo: "https://github.com/Thayghethy/THS-Software",
    },
    {
        id: "clinica",
        icone: Cruz,
        titulo: "Projeto para Clínica",
        descricao:
            "Site para uma clínica médica, com página inicial e de especialidades, desenvolvido durante os estudos de HTML e CSS, aplicando conhecimentos sobre responsividade, HTML semântico e clean code.",
        tecnologias: ["HTML", "CSS"],
        site: "https://thayghethy.github.io/Cl-nica/",
        codigo: "https://github.com/Thayghethy/Cl-nica",
    },
    {
        id: "agencia",
        icone: Aviao,
        titulo: "Projeto Agência de Viagens",
        descricao:
            "Projeto de website para agência de viagens, desenvolvido durante os estudos de HTML e CSS, aplicando conhecimentos sobre formulários e Flexbox.",
        tecnologias: ["HTML", "CSS"],
        site: "https://thayghethy.github.io/Agencia-de-Viagens",
        codigo: "https://github.com/Thayghethy/Agencia-de-Viagens",
    },
    {
        id: "navbank",
        icone: Cifrao,
        titulo: "Projeto Internet Banking",
        descricao:
            "Projeto de internet banking feito por conta própria para treino de HTML, CSS e JavaScript, com login, saque e extrato.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        observacao: "Login de teste: Rodrigo / 1234",
        site: "https://thayghethy.github.io/BancoNavBank",
        codigo: "https://github.com/Thayghethy/BancoNavBank",
    },
];

export default function Projetos() {
    return (
        <section className={estilos.section}>
            <div className={estilos.container}>
                <h1 className={estilos.titulo_projetos}>PROJETOS</h1>

                <article className={estilos.destaque} id="juliloja" aria-labelledby="juliloja-titulo">
                    <div className={estilos.destaque_texto}>
                        <span className={estilos.selo}>★ Projeto em destaque</span>
                        <h2 id="juliloja-titulo">JuliLoja</h2>
                        <p>
                            E-commerce de roupas femininas e infantis, publicado em produção com domínio próprio.
                            Um projeto real, com a loja para os clientes e um painel administrativo completo para a
                            gestão do negócio.
                        </p>
                        <ul className={estilos.recursos}>
                            <li>Checkout integrado para finalizar compras online</li>
                            <li>Painel admin para cadastro de produtos</li>
                            <li>Controle de estoque</li>
                            <li>Controle financeiro</li>
                        </ul>
                        <a
                            className={estilos.destaque_link}
                            href="https://juliloja.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visitar juliloja.com <span aria-hidden="true">→</span>
                        </a>
                    </div>
                    <a
                        className={estilos.destaque_visual}
                        href="https://juliloja.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={-1}
                        aria-hidden="true"
                    >
                        <div className={estilos.janela}>
                            <div className={estilos.janela_barra}>
                                <span />
                                <span />
                                <span />
                                <div className={estilos.janela_url}>juliloja.com</div>
                            </div>
                            <div className={estilos.janela_conteudo}>
                                <span className={estilos.janela_marca}>JuliLoja</span>
                                <span className={estilos.janela_sub}>Moda feminina e infantil</span>
                            </div>
                        </div>
                    </a>
                </article>

                <h2 className={estilos.subtitulo}>Outros projetos</h2>
                <ul className={estilos.projetos_conteudo}>
                    {projetos.map(({ id, icone, titulo, descricao, tecnologias, observacao, site, codigo }) => (
                        <li key={id} id={id} className={estilos.projetos}>
                            <div className={estilos.icone}>
                                <Image src={icone} alt="" width={72} height={72} />
                            </div>
                            <h2>{titulo}</h2>
                            <p>{descricao}</p>
                            <ul className={estilos.tags} aria-label="Tecnologias">
                                {tecnologias.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ul>
                            {observacao && <small className={estilos.observacao}>{observacao}</small>}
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
