import React, { useState } from "react";
// Importação dos seus componentes originais
import Login from "./Login";
import Estoque from "./Estoque";
import CadastroProdutos from "./CadastroProdutos";
import CadastroVendedores from "./CadastroVendedores";

// Assets e CSS
import logomarca from "./assets/logomarca.png";
import "./App.css";

// Função utilitária
const up = (s) => String(s || "").toUpperCase();

// Componente de Card para o Menu
const MenuCard = ({ icon, title, desc, onClick, disabled, highlight }) => (
  <div 
    className={`menu-card ${disabled ? 'disabled' : ''} ${highlight ? 'highlight' : ''}`} 
    onClick={!disabled ? onClick : null}
  >
    <div className="card-icon-wrapper">{icon}</div>
    <div className="card-info">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
    {!disabled && <span className="card-arrow">→</span>}
  </div>
);

function App() {
  const [vendedor, setVendedor] = useState(null);
  const [tela, setTela] = useState("menu");

  // Se não estiver logado, mostra tela de Login
  if (!vendedor) return <Login onLogin={setVendedor} />;

  // --- NAVEGAÇÃO ENTRE TELAS ---
  
  if (tela === "estoque") {
    return <Estoque nome={vendedor?.nome} onBack={() => setTela("menu")} />;
  }

  if (tela === "cadastro_produtos") {
    return <CadastroProdutos onBack={() => setTela("cadastro_menu")} />;
  }

  if (tela === "cadastro_vendedores") {
    return <CadastroVendedores onBack={() => setTela("cadastro_menu")} />;
  }

  // Sub-menu de Cadastros
  if (tela === "cadastro_menu") {
    return (
      <div className="app-container">
        <header className="main-app-bar">
          <button className="btn-voltar-minimal" onClick={() => setTela("menu")}>← Voltar</button>
          <h2 className="page-title">MENU DE CADASTROS</h2>
        </header>
        <main className="app-content">
          <div className="menu-grid">
            <MenuCard 
              icon="📦" title="PRODUTOS" desc="Gerenciar itens do catálogo" 
              onClick={() => setTela("cadastro_produtos")} 
            />
            <MenuCard 
              icon="🧑‍💼" title="VENDEDORES" desc="Equipe e acessos" 
              onClick={() => setTela("cadastro_vendedores")} 
            />
          </div>
        </main>
      </div>
    );
  }

  // --- TELA PRINCIPAL (HOME) ---
  return (
    <div className="app-container">
      <header className="main-app-bar">
        <div className="logo-container">
          <img src={logomarca} alt="GRS MÓVEIS" className="app-logo-top" />
        </div>
        <div className="user-badge">
          <span className="badge-dot"></span>
          <p className="user-name">VENDEDOR: <strong>{up(vendedor?.nome)}</strong></p>
        </div>
      </header>

      <main className="app-content">
        <div className="welcome-banner">
          <h1>Olá, {vendedor?.nome?.split(' ')[0]}!</h1>
          <p>Selecione uma opção abaixo para gerenciar o sistema.</p>
        </div>

        <div className="menu-grid">
          <MenuCard 
            icon="📦" 
            title="ESTOQUE" 
            desc="Consultar e conferir produtos" 
            onClick={() => setTela("estoque")} 
            highlight 
          />

          <MenuCard 
            icon="📋" 
            title="CADASTROS" 
            desc="Produtos e Vendedores" 
            onClick={() => setTela("cadastro_menu")} 
          />

          <MenuCard 
            icon="🧾" 
            title="MEUS PEDIDOS" 
            desc="Módulo em desenvolvimento" 
            disabled 
          />

          <MenuCard 
            icon="➕" 
            title="NOVO PEDIDO" 
            desc="Módulo em desenvolvimento" 
            disabled 
          />
        </div>
      </main>
      
      <footer className="app-footer">
        <small>SISTEMA GRS • v2.0</small>
      </footer>
    </div>
  );
}

export default App;
