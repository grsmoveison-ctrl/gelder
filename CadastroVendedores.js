import React, { useEffect, useMemo, useState } from "react";
import { collection, addDoc, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import { db } from "./firebase.js";
import "./CadastroProdutos.css"; // Usando o mesmo CSS para manter o padrão

import logoImg from "./assets/logomarca.png";
import avatarImg from "./assets/leo.png";

const up = (s) => String(s || "").toUpperCase();
const onlyDigits = (s) => String(s || "").replace(/\D/g, "");

export default function CadastroVendedores({ onBack }) {
  const [vendedores, setVendedores] = useState([]);
  const [busca, setBusca] = useState("");

  const [editId, setEditId] = useState(null);
  const [nome, setNome] = useState("");
  const [pin, setPin] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cidade, setCidade] = useState("");

  useEffect(() => {
    const q = query(collection(db, "vendedores"), orderBy("nome"));
    const unsub = onSnapshot(q, (snap) => {
      setVendedores(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const filtrados = useMemo(() => {
    return vendedores.filter((v) => 
      !busca || up(`${v.nome} ${v.cidade} ${v.telefone}`).includes(up(busca))
    );
  }, [vendedores, busca]);

  function limpar() {
    setEditId(null);
    setNome("");
    setPin("");
    setTelefone("");
    setCidade("");
  }

  async function salvar() {
    if (!nome) return alert("NOME OBRIGATÓRIO");
    if (!pin) return alert("PIN OBRIGATÓRIO");

    const payload = {
      nome: up(nome),
      pin: String(pin),
      telefone: onlyDigits(telefone),
      cidade: up(cidade),
    };

    if (editId) {
      await updateDoc(doc(db, "vendedores", editId), payload);
    } else {
      await addDoc(collection(db, "vendedores"), payload);
    }
    limpar();
  }

  return (
    <div className="layout-root">
      <header className="top-nav">
        <div className="nav-side">
          <button className="btn-voltar-premium" onClick={onBack}>
            <div className="icon-circle">❮</div> <span>VOLTAR</span>
          </button>
        </div>
        <div className="nav-center">
          <img src={logoImg} alt="Logo" style={{ height: "80px", width: "auto" }} />
        </div>
        <div className="nav-side" style={{ justifyContent: "flex-end" }}>
          <img src={avatarImg} alt="Avatar" style={{ width: "70px", height: "70px", borderRadius: "50%", border: "4px solid #10b981" }} />
        </div>
      </header>

      <div className="main-grid">
        <aside className="form-container">
          <div className="card-form-tall">
            <h2 className="section-title">{editId ? "Editar Vendedor" : "Novo Vendedor"}</h2>
            
            <div className="field">
              <label>Nome Completo</label>
              <input value={nome} onChange={e => setNome(up(e.target.value))} placeholder="NOME DO VENDEDOR" />
            </div>

            <div className="field">
              <label>Senha (PIN de Acesso)</label>
              <input type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="EX: 1234" />
            </div>

            <div className="field">
              <label>Telefone / WhatsApp</label>
              <input value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="(00) 00000-0000" />
            </div>

            <div className="field">
              <label>Cidade</label>
              <input value={cidade} onChange={e => setCidade(up(e.target.value))} placeholder="CIDADE DO VENDEDOR" />
            </div>

            <div className="button-group-vertical">
              <button className="btn-salvar-master" onClick={salvar}>
                {editId ? "✔ ATUALIZAR" : "✔ SALVAR "}
              </button>
              {editId && (
                <button className="btn-cancelar-master" onClick={limpar}>
                  ✖ CANCELAR EDIÇÃO
                </button>
              )}
            </div>
          </div>
        </aside>

        <main className="list-container">
          <div className="list-controls">
            <input className="search-input-main" placeholder="🔎 Pesquisar vendedor, cidade ou telefone..." value={busca} onChange={(e) => setBusca(e.target.value)} />
            <div className="stats-header">
              <div className="stat-pill">Vendedores Ativos: <strong>{vendedores.length}</strong></div>
            </div>
          </div>

          <div className="scroll-area-main">
            <div className="table-header">
              <div className="col-prod">VENDEDOR</div>
              <div className="col-qty" style={{ width: "150px" }}>CIDADE</div>
              <div className="col-actions">AÇÕES</div>
            </div>
            {filtrados.map((v) => (
              <div key={v.id} className="table-row">
                <div className="col-prod">
                  <span className="p-name">{v.nome}</span>
                  <span className="p-sub">TEL: {v.telefone}</span>
                </div>
                <div className="col-qty" style={{ width: "150px", fontSize: "12px", color: "#64748b" }}>
                  {v.cidade}
                </div>
                <div className="col-actions">
                  <button className="btn-edit-tool" onClick={() => {
                    setEditId(v.id);
                    setNome(v.nome);
                    setPin(v.pin);
                    setTelefone(v.telefone);
                    setCidade(v.cidade);
                  }}>✏️</button>
                  <button className="btn-del-tool" onClick={async () => {
                    if(window.confirm(`Excluir ${v.nome}?`)) await deleteDoc(doc(db, "vendedores", v.id));
                  }}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}