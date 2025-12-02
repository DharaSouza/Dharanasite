import Image from "next/image"; 

import "../sobre/page.css";

export default function Home() { 
  return ( 
     <main>
     <nav className="menu1">
<img src="./logo.png" alt="logo"width={120} height={100}/>
        <ul>
          <li>
            <a href="/">Início</a>
          </li>
          <li className="menuss">
             <a href="/sobre" className="active" style={{ borderBottom: '3px solid #2f855a', paddingBottom: '4px' }}>Sobre a empresa</a>
          
          </li>
          <li>
            <a href="/sensores">Sensores</a>
          </li>
           <li>
              <a href="/nosso"> Nosso Aplicativo
              </a>
            </li>
        </ul>
      </nav>

      <nav className="menu66">
        <li><b>SOBRE A EMPRESA</b></li>
      </nav>

      <section className="cabecalho">
        <div className="caixa-texto">
          <p>
            Plataforma intuitiva que facilita a vida do agricultor, oferecendo
            recursos tecnológicos para controlar todo o ciclo produtivo, do
            plantio à colheita.
          </p>
        </div>
      </section>

      <section className="pessoas">
        <div className="pessoa">
          <Image src="/pessoa1.png" alt="Pessoa 1" width={200} height={200} />
          <p className="texto1">
            Responsável pela documentação criativa do projeto, trazendo
            inovação, organização e uma visão ampla para a formulação da
            estratégia e diferenciação.
          </p>
        </div>

        <div className="pessoa">
          <Image src="/pessoa2.png" alt="Pessoa 2" width={200} height={200} />
          <p className="texto2">
            Responsável pelo desenvolvimento criativo do projeto, com uma
            solução prática e funcional que atenda às necessidades do agricultor
            de forma eficaz.
          </p>
        </div>

        <div className="pessoa">
          <Image src="/pessoa3.png" alt="Pessoa 3" width={200} height={200} />
          <p className="texto3">
            Com visão analítica e foco nas soluções práticas, contribui para o
            desenvolvimento técnico e estruturado do projeto, sempre buscando os
            melhores resultados.
          </p>
        </div>

        <div className="pessoa">
          <Image src="/pessoa4.png" alt="Pessoa 4" width={200} height={200} />
          <p className="texto4">
            Cuida da comunicação e da identidade do grupo, trazendo organização
            e profissionalismo na forma de apresentar nossas ideias e conquistas.
          </p>
        </div>
      </section>

      <section className="sobre-nos">
        <h2>Sobre Nós</h2>
        <p>
          A Deltacode nasceu em 2025, por um grupo de estudantes do SENAI com um
          forte desejo de inovação, na qual o nosso objetivo é inovar e trazer
          facilidade e praticidade aos seus usuários com os produtos, juntos de
          recursos como sensores, IoT e aplicações móveis.
        </p>
        <p>
          Juntos, criamos a Sement-IA, uma plataforma voltada ao monitoramento
          de plantações, pois o nosso valor sempre será priorizar a praticidade
          e reduzir tempo com coisas supérfluas.
        </p>
      </section>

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
    </main>

  ); 

} 

 

 