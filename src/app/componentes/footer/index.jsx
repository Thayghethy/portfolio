import estilos from "@/app/componentes/footer/style.module.css";

export default function Footer() {
    return (
        <footer className={estilos.rodape}>
            <p>
                <span>© 2025 Thayghethy Souza</span>
                <span className={estilos.separador} aria-hidden="true"> - </span>
                <span>CNPJ 59.821.778/0001-04</span>
                <span className={estilos.separador} aria-hidden="true"> - </span>
                <span>Todos os direitos reservados</span>
            </p>
        </footer>
    );
}
