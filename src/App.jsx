
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Paraki Recife</h1>
        <p className="slogan">O jeito inteligente de estacionar.</p>
      </header>
      <main className="app-main">
        <section className="info-section">
          <h2>Isenção da Zona Azul</h2>
          <p className="exemption-message">
            Atenção! A cobrança da Zona Azul está isenta a partir das 00h de sexta-feira até as 05h de segunda-feira.
            Aproveite seu estacionamento sem preocupações durante este período!
          </p>
        </section>
        <section className="contact-section">
          <h2>Entre em Contato</h2>
          <p>Para mais informações, entre em contato conosco.</p>
        </section>
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 Paraki Recife. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;


