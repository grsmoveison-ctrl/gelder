import { useState } from "react";
import { signInAnonymously } from "firebase/auth";
import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "./firebase.js";

// IMPORTANDO AS IMAGENS ATUALIZADAS
import imagemEntrada from "./assets/entrada.png";
import leo from "./assets/leo.png";
import "./Login.css"; 

function up(s) { return String(s || "").toUpperCase(); }
function trim(s) { return String(s || "").trim(); }

function normalizeName(s) {
  return trim(s).toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function Login({ onLogin }) {
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function entrar(e) {
    e.preventDefault();
    setMsg("");
    const nomeTxt = trim(nome);
    const senhaTxt = trim(senha);

    if (!nomeTxt) return setMsg("DIGITE O NOME.");
    if (!senhaTxt) return setMsg("DIGITE A SENHA.");

    setLoading(true);
    try {
      await signInAnonymously(auth);
      const snap = await getDocs(collection(db, "vendedores"));
      const lista = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      const nomeKey = normalizeName(nomeTxt);
      const candidatos = lista.filter((v) => normalizeName(v.nome) === nomeKey);

      if (candidatos.length === 0) return setMsg("VENDEDOR NÃO ENCONTRADO.");

      const achou = candidatos.find((v) => {
        const pinBanco = trim(v.pin);
        return pinBanco === senhaTxt || Number(pinBanco) === Number(senhaTxt);
      });

      if (!achou) return setMsg("SENHA INVÁLIDA.");

      onLogin({ uid: achou.id, ...achou, nome: up(achou.nome) });
    } catch (err) {
      setMsg("ERRO NO LOGIN: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      {/* LADO ESQUERDO: APENAS A FOTO DE ENTRADA */}
      <div 
        className="login-visual" 
        style={{ backgroundImage: `url(${imagemEntrada})` }}
      >
        <div className="visual-overlay"></div>
        {/* Logomarca removida daqui conforme solicitado */}
      </div>

      {/* LADO DIREITO: FORMULÁRIO COM O LEO */}
      <div className="login-form-side">
        <div className="login-box">
          <div className="avatar-section">
            <div className="leo-circle">
              <img src={leo} alt="Leo" />
            </div>
            <h3>Bem-vindo!</h3>
            <p>Acesse o sistema GRS Móveis</p>
          </div>

          {msg && <div className="login-error-msg">{msg}</div>}

          <form onSubmit={entrar} className="modern-form">
            <div className="input-group">
              <label>Vendedor</label>
              <input
                value={nome}
                onChange={(e) => setNome(up(e.target.value))}
                placeholder="SEU NOME"
              />
            </div>

            <div className="input-group">
              <label>Senha / PIN</label>
              <div className="password-wrapper">
                <input
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="SUA SENHA"
                  type={mostrarSenha ? "text" : "password"}
                />
                <button 
                  type="button" 
                  className="btn-toggle-pass"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                >
                  {mostrarSenha ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-entrar" disabled={loading}>
              {loading ? "ENTRANDO..." : "ENTRAR"}
            </button>
          </form>
          
          <p className="footer-copyright">© 2026 GRS Móveis</p>
        </div>
      </div>
    </div>
  );
}