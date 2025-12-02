import Image from "next/image";
import Link from "next/link"; // Import Link component from Next.js

export default function Home() {
  return (
    <div>
      <section>
        <nav className="menu1">
          <Image src="/logo.png" alt="logo" width={120} height={100} />
          <ul className="menu">
            <li>
              <Link href="/" className="active" style={{ borderBottom: '3px solid #2f855a', paddingBottom: '4px' }}>Início</Link> 
            </li>
            <li>
              <Link href="/sobre">Sobre a Empresa</Link>
            </li>
            <li>
              <Link href="/sensores"> Sensores
              </Link>
            </li>
             <li>
              <Link href="/aplicativo"> Nosso Aplicativo
              </Link>
            </li>
          </ul>
        </nav>

        <main className="content">
          <section className="intro">
            <h1>Sement-IA</h1>
            <h3>Plantando ideias, colhendo futuro</h3>
          </section>
        </main>

        <main>
          <h1 className="mn1">O QUE É A SEMENT-IA</h1>
          <p className="mn2">
            A Sement-IA é uma plataforma digital inteligente que auxilia pequenos e médios produtores rurais a planejar, monitorar e gerenciar suas plantações com o apoio de tecnologia avançada e inteligência artificial. Ela promove um cultivo mais eficiente, sustentável e organizado, oferecendo ao agricultor maior controle, previsibilidade e segurança em todo o ciclo produtivo.
          </p>
        </main>
        <br />
        <br />
        <br />
      </section>
<div>
      <section className="aplicativo" >
        <p className="app">
          O SITE <br /> Sement-IA oferece ao agricultor um acompanhamento completo do plantio, com monitoramento em tempo real, controle de todo o ciclo produtivo, alertas sobre riscos como clima, pragas e falta de água, além de registros automáticos e relatórios simples para decisões rápidas. Acesso remoto de qualquer dispositivo garante mais liberdade, controle e segurança para o produtor.
        </p>
        <Image src="/computadorr.png" alt="Imagem do aplicativo" className="img2" width={500} height={300} />
      </section>
      <br />
      <br />
       <section className="app2">
        <Image src="/alvoo.png" alt="Imagem do aplicativo" className="icone" width={200} height={100} />
        <p className="texto">
          <br />
          NOSSA MISSÃO <br />
Facilitar a vida do agricultor através de uma plataforma intuitiva, oferecendo tecnologias acessíveis para acompanhar todo o ciclo da lavoura, do plantio à colheita.
        </p>
      </section>
      <br />
      <br />
       <section className="app3">
        <Image src="/visaoo.png" alt="Imagem do aplicativo" className="icone1" width={100} height={100} />
        <p className="texto1">
          <br />
         NOSSA VISÃO <br />
Ajudar agricultores e fazendeiros a alcançarem mais qualidade, produtividade e sustentabilidade, usando dados e inteligência artificial como aliados no campo. </p>
      </section>
      <br />
      <br />
           <section className="app4">
        <Image src="/plantaa.png" alt="Imagem do aplicativo" className="icone2" width={100} height={100} />
        <p className="texto2">
          <br />
         NOSSOS VALORES <br />
Nossos valores são guiados pelo foco no usuário, oferecendo monitoramento inteligente e acessível, sempre com praticidade e simplicidade. Atuamos com transparência e responsabilidade, incentivando a sustentabilidade e o uso consciente dos recursos naturais.</p>
</section>
      <br />
      <br />
      <br />
      <br />
            <section className="app5">
        <p className="texto3">
         PORQUE USAR A SEMENT-IA <br />
         A Sement-IA é essencial para o produtor porque reduz custos, aumenta o rendimento das lavouras e ajuda a evitar perdas causadas pelo clima. Ela facilita o trabalho diário, organizando todas as informações agrícolas em um só lugar e moderniza o campo com uma tecnologia simples, acessível e eficiente.
      </p>
      </section>
      <br />
      <br />
      <div>
               <footer >
        <div className="Contato">
          <p><b>Entre em contato conosco</b></p>
          <p>📷 @DeltacodeDev</p>
          <p>📧 sementia.equipe@gmail.com</p>
        </div>

        <div className="emp">
          <p><b>Empresa</b></p>
          <p> Sobre nós</p>
      
        </div>

        <div className="direito">
          <p>Todos os direitos reservados &copy; Sement-IA 2025</p>
        </div>
      </footer>
      </div>
      </div>
</div>
   
  );
}
