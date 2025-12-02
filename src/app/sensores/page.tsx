import Image from 'next/image';
import "../sensores/page.css";


export default function Home() {
  return (
    <>
       <nav className="menu1">
<img src="./logo.png" alt="logo"width={12} height={1}/>
        <ul className="menu">
          <li>
          <a href="/">Início</a>
          </li>
          <li >
            <a href="/sobre">
              Sobre a empresa
            </a>
          </li>
          <li>
            <a href="home" className="active" style={{ borderBottom: '3px solid #2f855a', paddingBottom: '4px' }}>Sensores</a>
          </li>
           <li>
              <a href="/nosso"> Nosso Aplicativo
              </a>
            </li>
        </ul>
      </nav>


      <main className="content">
        <section className="introducao">
          <h1> <b> SENSORES </b></h1>
        </section>
          <p className='introd'> Na agricultura moderna, informação é a chave para decisões assertivas. Pensando nisso,
                        a Sement-IA desenvolveu uma linha de sensores inteligentes capazes de monitorar o solo e
                        o ambiente em tempo real, oferecendobr
                         dados precisos que ajudam o produtor a alcançar
                        máxima produtividade com sustentabilidade.</p><br />
      </main>
       <main className="body2">
                <section className="panel-sensores" aria-labelledby="sensores-title">
                    <div className="panel-inner">

                        <div className="cards2">

                            <h2 id="sensores-title" className="panel-title"> <b>NOSSOS SENSORES</b> </h2> <br />
                           
                            <article className="card" aria-labelledby="ph-title">
                                <h3 id="ph-title"> <b>PH do Solo </b></h3>
                                <p>
                                   O sensor de pH mede o nível de acidez ou alcalinidade do solo, uma informação fundamental para o desenvolvimento saudável das plantas. Cada cultura possui um pH ideal, e manter o solo nesse equilíbrio garante melhor absorção de nutrientes.</p>
                            </article>

                            <article className="card" aria-labelledby="npk-title">
                                <h3 id="npk-title"><b>NPK </b></h3>
                                <p>
                                    O sensor de NPK é um equipamento utilizado para medir diretamente no solo os níveis de Nitrogênio (N), Fósforo (P) e Potássio (K) – três nutrientes essenciais para o crescimento saudável das plantas. </p>
                            </article>

                            <article className="card" aria-labelledby="temp-title">
                                <h3 id="temp-title"> <b>Temperatura</b></h3>
                                <p>
                                   O sensor de temperatura é responsável por medir a variação térmica do ambiente ou do solo onde a plantação está localizada. A temperatura influencia diretamente o crescimento, a germinação e o desenvolvimento das culturas, por isso seu monitoramento é essencial. </p>
                            </article>

                            <article className="card" aria-labelledby="umid-title">
                                <h3 id="umid-title"> <b>Umidade </b></h3>
                                <p>
                                   O sensor de umidade do solo mede a quantidade de água presente na terra, ajudando o agricultor a entender se as plantas estão recebendo a irrigação adequada. Esse monitoramento é fundamental para evitar tanto a falta quanto o excesso de água.</p>
                            </article>
                        </div>

                    </div>
                    <br />
                    <br />
                   
                </section>
            </main>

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
    </>
  );
}