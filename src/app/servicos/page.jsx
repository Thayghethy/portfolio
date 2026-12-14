import estilos from "./style.module.css";

export const metadata = { title: "Serviços" };

const servicos = [
    {
        titulo: "Desenvolvimento FullStack",
        descricao:
            "Criação de aplicações web responsivas e dinâmicas utilizando tecnologias como HTML, CSS, JavaScript e React.",
    },
    {
        titulo: "Frontend Moderno e Interativo",
        descricao:
            "Desenvolvimento de interfaces intuitivas e otimizadas para experiência do usuário, utilizando React para criar componentes reutilizáveis e performáticos.",
    },
    {
        titulo: "Backend e Lógica de Negócio",
        descricao:
            "Implementação de APIs e sistemas backend eficientes para processar dados e garantir segurança e escalabilidade.",
    },
    {
        titulo: "Otimização e Performance",
        descricao:
            "Melhoria no desempenho de aplicações web, reduzindo tempo de carregamento e otimizando código para maior eficiência.",
    },
    {
        titulo: "Gestão de Projetos e Liderança",
        descricao:
            "Experiência na administração de equipes e projetos, garantindo entregas dentro do prazo e com qualidade.",
    },
    {
        titulo: "Consultoria e Manutenção de Sistemas",
        descricao:
            "Aprimoramento de sistemas já existentes, correção de bugs e implementação de novas funcionalidades.",
    },
];

export default function Servicos() {
    return (
        <section className={estilos.section}>
            <div className={estilos.container}>
                <h1 className={estilos.servicos_titulo}>SERVIÇOS</h1>
                <ol className={estilos.conteudo_servicos}>
                    {servicos.map(({ titulo, descricao }, i) => (
                        <li key={titulo} className={estilos.servico}>
                            <span className={estilos.numero} aria-hidden="true">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h2>{titulo}</h2>
                            <p>{descricao}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
