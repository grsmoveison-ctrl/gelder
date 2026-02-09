import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc, query, orderBy } from "firebase/firestore";
import "./App.css"; 

import logoImg from "./assets/logomarca.png";
import avatarImg from "./assets/leo.png";

const up = (s) => String(s || "").toUpperCase();
const brl = (v) => (v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function CadastroProdutos({ onBack }) {
  const [produtos, setProdutos] = useState([]);
  const [idEdicao, setIdEdicao] = useState(null);
  const [descricao, setDescricao] = useState("");
  const [marca, setMarca] = useState("");
  const [estoque, setEstoque] = useState("");
  const [precoCusto, setPrecoCusto] = useState("");
  const [precoVenda, setPrecoVenda] = useState("");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    const q = query(collection(db, "produtos"), orderBy("descricao"));
    const unsub = onSnapshot(q, (snap) => {
      setProdutos(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const handleSalvar = async (e) => {
    e.preventDefault();
    const dados = {
      descricao: up(descricao), marca: up(marca),
      estoque: Number(estoque) || 0,
      preco_custo: Number(precoCusto) || 0,
      preco_venda: Number(precoVenda) || 0,
    };
    try {
      if (idEdicao) { await updateDoc(doc(db, "produtos", idEdicao), dados); setIdEdicao(null); }
      else { await addDoc(collection(db, "produtos"), dados); }
      limpar();
    } catch (err) { console.error(err); }
  };

  const limpar = () => {
    setDescricao(""); setMarca(""); setEstoque(""); setPrecoCusto(""); setPrecoVenda(""); setIdEdicao(null);
  };

  const editar = (p) => {
    setIdEdicao(p.id); setDescricao(p.descricao); setMarca(p.marca);
    setEstoque(p.estoque); setPrecoCusto(p.preco_custo || ""); setPrecoVenda(p.preco_venda);
    window.scrollTo(0,0);
  };

  const filtrados = produtos.filter(p => up(`${p.descricao} ${p.marca}`).includes(up(busca)));

  return (
    <div className="layout-root">
      <header className="top-nav">
        <div className="nav-side"><button className="btn-voltar-premium" onClick={onBack}>❮ VOLTAR</button></div>
        <div className="nav-center"><img src={logoImg} alt="Logo" style={{ height: "50px" }} /></div>
        <div className="nav-side"></div>
      </header>

      <div className="main-grid">
        <aside className="form-container">
          <form className="card-form-tall" onSubmit={handleSalvar}>
            <h2 style={{fontWeight:900, marginBottom:20, fontSize:18, borderLeft:'4px solid #10b981', paddingLeft:10}}>
                {idEdicao ? "EDITAR PRODUTO" : "NOVO PRODUTO"}
            </h2>
            <div className="field"><label>DESCRIÇÃO</label><input value={descricao} onChange={e => setDescricao(e.target.value)} required /></div>
            <div className="field"><label>MARCA</label><input value={marca} onChange={e => setMarca(e.target.value)} /></div>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="field"><label>QTD ESTOQUE</label><input type="number" value={estoque} onChange={e => setEstoque(e.target.value)} /></div>
              <div className="field"><label>PREÇO CUSTO</label><input type="number" step="0.01" value={precoCusto} onChange={e => setPrecoCusto(e.target.value)} /></div>
            </div>
            
            <div className="field"><label>PREÇO VENDA</label><input type="number" step="0.01" value={precoVenda} onChange={e => setPrecoVenda(e.target.value)} /></div>
            
            <button type="submit" style={{ width: "100%", background: "#10b981", color: "white", padding: "15px", borderRadius: "10px", border: "none", fontWeight: "bold", cursor: "pointer" }}>
              {idEdicao ? "ATUALIZAR DADOS" : "SALVAR PRODUTO"}
            </button>
            {idEdicao && <button type="button" onClick={limpar} style={{ width: "100%", marginTop: "10px", background: "#f1f5f9", border: "none", padding: "10px", borderRadius: "10px" }}>CANCELAR</button>}
          </form>
        </aside>

        <main style={{background:'white', borderRadius:20, boxShadow:'0 10px 25px rgba(0,0,0,0.05)', overflow:'hidden'}}>
          <div style={{ padding: "15px" }}>
            <input className="search-input-main" placeholder="Buscar produto..." value={busca} onChange={e => setBusca(e.target.value)} />
          </div>
          
          <div className="linha-mestra cabecalho-mestre">
            <div>PRODUTO</div>
            <div className="coluna-central">QTD</div>
            <div className="col-custo">CUSTO</div>
            <div>VENDA</div>
            <div className="col-total">TOTAL</div>
            <div className="coluna-central">AÇÕES</div>
          </div>

          <div style={{ maxHeight: "65vh", overflowY: "auto" }}>
            {filtrados.map(p => (
              <div key={p.id} className="linha-mestra">
                <div style={{ overflow: "hidden" }}>
                  <div style={{ fontWeight: "700", fontSize: "13px" }}>{up(p.descricao)}</div>
                  <div style={{ fontSize: "10px", color: "#94a3b8" }}>{up(p.marca)}</div>
                </div>
                <div className="coluna-central"><span className="badge-gray">{p.estoque}</span></div>
                <div className="col-custo" style={{ color: "#64748b" }}>{brl(p.preco_custo)}</div>
                <div style={{ fontWeight: "800", color: "#10b981" }}>{brl(p.preco_venda)}</div>
                <div className="col-total" style={{ fontWeight: "800", color: "#1e293b" }}>{brl((p.estoque || 0) * (p.preco_custo || 0))}</div>
                <div className="coluna-central" style={{ gap: "5px" }}>
                  <button className="botao-acao-mini" onClick={() => editar(p)}>✏️</button>
                  <button className="botao-acao-mini" onClick={() => { if(window.confirm("Excluir?")) deleteDoc(doc(db, "produtos", p.id)) }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}