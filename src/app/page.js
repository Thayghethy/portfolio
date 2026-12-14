import styles from "./page.module.css";
import Image from "next/image";
import Instagram from "./componentes/images/instagram-branco.png";
import Facebook from "./componentes/images/facebook-branco.png";
import WhatsApp from "./componentes/images/whatsapp-branco.png";
import Linkedin from "./componentes/images/linkedin-branco.png";

const redes = [
    { href: "https://www.instagram.com/thayghethy_souza/", icone: Instagram, nome: "Instagram" },
    { href: "https://www.facebook.com/thayghethy.souzadossantos.5", icone: Facebook, nome: "Facebook" },
    { href: "https://wa.link/m18529", icone: WhatsApp, nome: "WhatsApp" },
    { href: "https://www.linkedin.com/in/thayghethy-souza-22428120a/", icone: Linkedin, nome: "LinkedIn" },
];

export default function Home() {
    return (
        <section className={styles.banner}>
            <div className={styles.apresentacao}>
                <div className={styles.apresentacao_texto}>
                    <p className={styles.saudacao}>Olá, me chamo</p>
                    <h1>Thayghethy Souza</h1>
                    <p className={styles.cargo}>Programador FullStack Jr.</p>
                </div>
                <div className={styles.botoes}>
                    <a href="/Curriculo_Thayghethy.pdf" target="_blank" rel="noopener noreferrer">
                        Currículo
                    </a>
                </div>
                <ul className={styles.redes_sociais}>
                    {redes.map(({ href, icone, nome }) => (
                        <li key={nome}>
                            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={nome}>
                                <Image src={icone} alt="" width={44} height={44} />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
