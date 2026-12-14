import Image from "next/image";
import estilos from "./page.module.css";
import Local from "@/app/images/local.png";
import Email from "@/app/images/email.png";
import Telefone from "@/app/images/telefone.png";
import Linkedin from "@/app/images/linkedin-preto.png";
import Instagram from "@/app/images/instagram-preto.png";
import Facebook from "@/app/images/facebook-preto.png";
import WhatsApp from "@/app/images/whatsapp-preto.png";

export const metadata = { title: "Contatos" };

const contatos = [
    { icone: Local, rotulo: "Localização", texto: "Curitiba - PR" },
    { icone: Email, rotulo: "E-mail", texto: "thayghethy@outlook.com", href: "mailto:thayghethy@outlook.com" },
    { icone: Telefone, rotulo: "Telefone", texto: "(46) 93300-4862", href: "tel:+5546933004862" },
];

const redes = [
    {
        icone: Linkedin,
        nome: "LinkedIn",
        texto: "/in/thayghethy-souza-22428120a",
        href: "https://www.linkedin.com/in/thayghethy-souza-22428120a/",
    },
    {
        icone: Instagram,
        nome: "Instagram",
        texto: "@thayghethy_souza",
        href: "https://www.instagram.com/thayghethy_souza/",
    },
    {
        icone: Facebook,
        nome: "Facebook",
        texto: "/thayghethy.souzadossantos.5",
        href: "https://www.facebook.com/thayghethy.souzadossantos.5",
    },
    { icone: WhatsApp, nome: "WhatsApp", texto: "(46) 93300-4862", href: "https://wa.link/m18529" },
];

export default function Contatos() {
    return (
        <section className={estilos.contato}>
            <div className={estilos.container}>
                <h1 className={estilos.titulo}>CONTATOS</h1>

                <ul className={estilos.contato1}>
                    {contatos.map(({ icone, rotulo, texto, href }) => (
                        <li key={rotulo} className={estilos.cartao}>
                            <Image src={icone} alt="" width={64} height={64} />
                            <span className={estilos.rotulo}>{rotulo}</span>
                            {href ? (
                                <a href={href} className={estilos.link}>
                                    {texto}
                                </a>
                            ) : (
                                <p>{texto}</p>
                            )}
                        </li>
                    ))}
                </ul>

                <div className={estilos.contato2}>
                    <h2>Redes Sociais</h2>
                    <ul className={estilos.redes}>
                        {redes.map(({ icone, nome, texto, href }) => (
                            <li key={nome}>
                                <a href={href} className={estilos.rede} target="_blank" rel="noopener noreferrer">
                                    <Image src={icone} alt="" width={40} height={40} className={estilos.logo} />
                                    <span>
                                        <strong>{nome}</strong>
                                        <span className={estilos.usuario}>{texto}</span>
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
