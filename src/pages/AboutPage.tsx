export function AboutPage() {
  return (
    <div className="about-container">
      <h1 className="about-title">Sobre o Product Manager</h1>
      
      <div className="about-section">
        <h2>O que é o Product Manager?</h2>
        <p>
          O Product Manager é uma aplicação web desenvolvida para facilitar o 
          gerenciamento de produtos em um catálogo. Com uma interface intuitiva, 
          você pode criar, editar, excluir e visualizar produtos de forma simples 
          e eficiente.
        </p>
      </div>

      <div className="about-section">
        <h2>Funcionalidades</h2>
        <p>
          • Listagem de produtos em formato de tabela<br />
          • Criação de novos produtos<br />
          • Edição de produtos existentes<br />
          • Exclusão de produtos com confirmação<br />
          • Interface responsiva e amigável
        </p>
      </div>

      <div className="about-section">
        <h2>Tecnologias Utilizadas</h2>
        <p>
          Esta aplicação foi desenvolvida utilizando React com TypeScript, 
          proporcionando uma experiência de desenvolvimento robusta e com 
          tipagem estática. O projeto foi configurado com Vite para um 
          desenvolvimento rápido e eficiente.
        </p>
      </div>

      <div className="about-section">
        <h2>Testes</h2>
        <p>
          A aplicação inclui testes E2E (End-to-End) implementados com Cypress, 
          garantindo a qualidade e可靠性 (confiabilidade) das funcionalidades 
          principais do sistema.
        </p>
      </div>
    </div>
  );
}

