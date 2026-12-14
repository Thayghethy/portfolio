"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "@/app/componentes/header/imgs/logo.png";
import estilos from "@/app/componentes/header/styles.module.css";

const links = [
    { href: "/sobre", texto: "SOBRE MIM" },
    { href: "/servicos", texto: "SERVIÇOS" },
    { href: "/projetos", texto: "PROJETOS" },
    { href: "/contatos", texto: "CONTATOS" },
];

export default function Header() {
    const [menuAberto, setMenuAberto] = useState(false);
    const pathname = usePathname();

    // Fecha o menu ao trocar de página
    useEffect(() => {
        setMenuAberto(false);
    }, [pathname]);

    // Fecha o menu com a tecla Esc e trava a rolagem enquanto está aberto
    useEffect(() => {
        if (!menuAberto) return;
        const aoTeclar = (e) => e.key === "Escape" && setMenuAberto(false);
        document.addEventListener("keydown", aoTeclar);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", aoTeclar);
            document.body.style.overflow = "";
        };
    }, [menuAberto]);

    const ativo = (href) => pathname === href || pathname === `${href}/`;

    return (
        <header className={estilos.inicio}>
            <nav className={estilos.navbar} aria-label="Navegação principal">
                <Link href="/" className={estilos.logo} aria-label="Página inicial">
                    <Image src={Logo} alt="Logo Thayghethy" priority />
                </Link>

                <button
                    type="button"
                    className={`${estilos.menu_btn} ${menuAberto ? estilos.menu_btn_aberto : ""}`}
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                    aria-controls="menu-principal"
                    onClick={() => setMenuAberto((aberto) => !aberto)}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <ul
                    id="menu-principal"
                    className={`${estilos.nav_links} ${menuAberto ? estilos.aberto : ""}`}
                >
                    {links.map(({ href, texto }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className={ativo(href) ? estilos.ativo : undefined}
                                aria-current={ativo(href) ? "page" : undefined}
                            >
                                {texto}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
