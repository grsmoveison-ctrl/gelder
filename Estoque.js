import React from "react";

const up = (s) => String(s || "").toUpperCase();

function Estoque({ nome, onBack }) {
  // Exemplo de dados (substitua pela sua lógica de busca do banco)
  const produtos = [
    { id: 1, nome: "Sofá Retrátil 3 Lugares", qtd: 5, preco: "R$ 2.400" },
    { id: 2, nome: "Mesa de Jantar Premium", qtd: 2, preco: "R$ 1.800" },
  ];

  return (
    <div className="app-container">
      <header className="main-app-bar">
        <button className="btn-voltar-minimal" onClick={onBack}>
          ← Voltar ao Menu
        </button>
        <h2 className="page-title">ESTOQUE</h2>
        <div className="user-badge mobile-hide">
           <p>VENDEDOR: <strong>{up(nome)}</strong></p>
        </div>
      </header>

      <main className="app-content">
        <div className="content-card">
          <div className="content-header">
            <h3>Produtos em Linha</h3>
            <div className="search-bar">
              <input type="text" placeholder="Buscar produto..." />
            </div>
          </div>

          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>PRODUTO</th>
                  <th>ESTOQUE</th>
                  <th>PREÇO</th>
                  <th className="text-center">AÇÕES</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="product-info">
                        <span className="product-name">{p.nome}</span>
                        <span className="product-id">ID: #{p.id}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`stock-badge ${p.qtd > 0 ? 'in-stock' : 'out-stock'}`}>
                        {p.qtd} unidades
                      </span>
                    </td>
                    <td><strong>{p.preco}</strong></td>
                    <td className="text-center">
                      <button className="btn-action">Ver detalhes</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Estoque;
