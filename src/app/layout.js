import localFont from "next/font/local";
import "./globals.css";
import Header from "@/app/componentes/header";
import Footer from "@/app/componentes/footer";

const montserrat = localFont({
  src: "../../public/fonts/Montserrat.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata = {
  title: {
    default: "Portfólio Thayghethy",
    template: "%s | Thayghethy Souza",
  },
  description:
    "Portfólio de Thayghethy Souza, Programador FullStack Jr. Projetos, serviços e contatos.",
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body>
        <Header />
        <main className="conteudo">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
