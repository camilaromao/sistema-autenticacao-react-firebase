import { auth } from "./firebaseConfig";
import { GoogleAuthProvider, GithubAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, sendSignInLinkToEmail } from "firebase/auth";
import { useState } from "react";


// logar pelo google //
function Login() {
    const loginGoogle = async () => {
        const provider = new GoogleAuthProvider();

        try {
            const result = await signInWithPopup(auth, provider);
            console.log("Usuário logado:", result.user);
        } catch (error) {
            console.error("Erro ao logar:", error);
        }
    };

    // logar pelo github //
     const loginGithub = async () => {
        const provider = new GithubAuthProvider();

        try {
            const result = await signInWithPopup(auth, provider);
            console.log("Usuário logado:", result.user);
        } catch (error) {
            console.error("Erro ao logar:", error);
        }
    };

    // logar pelo email e senha //
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

         const loginEmailSenha = async () => {
            
            if (!email || !senha) {
                alert("Por favor, preencha seu email e a senha.");
                return;
            }

            try {
            const result = await signInWithEmailAndPassword(auth, email, senha);
            console.log("Usuário logado com sucesso:", result.user);
        } catch (error) {
            console.log("Erro ao logar:", error);
            alert("Email ou senha inválidos!");
        }
    
    };


    // Usuário se cadastrar //
const [isCadastro, setIsCadastro] = useState(false);

const cadastrarUsuario = async () => {
  if (!email || !senha) {
    alert("Preencha o e-mail e a senha.");
    return;
  }

  try {
    const result = await createUserWithEmailAndPassword(auth, email, senha);
    console.log("Conta criada com sucesso:", result.user);
  } catch (error) {
    console.error("Erro ao cadastrar:", error.code);
    if (error.code === "auth/weak-password") {
      alert("A senha deve ter pelo menos 6 caracteres.");
    } else if (error.code === "auth/email-already-in-use") {
      alert("Este e-mail já está cadastrado.");
    } else {
      alert("Erro ao criar conta.");
    }
  }
};

// usuário esqueceu a senha
const esqueceuSenha = async () => {
  if (!email) {
    alert("Digite seu e-mail no campo acima para redefinir a senha, depois clique novamente em esqueci a senha para receber o link no seu email e resetar sua senha.");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Email de redefinição enviado! Verifique sua caixa de entrada e spam.");
  } catch (error) {
    console.error("Erro ao enviar email:", error.code);
    if (error.code === "auth/invalid-email") {
      alert("Digite um email válido.");
    }  else {
      alert("Erro ao tentar enviar o email de recuperação.");
    }
  }
};

    // Usuário logar sem senha //
const entrarSemSenha = async () => {
  if (!email) {
    alert("Digite seu email no campo acima para receber o link de acesso. Depois clique novamente no botão, entrar sem senha, para receber o link");
    return;
  }

const configuracaoLink = {
    // Pega automaticamente o endereço atual do seu site (ex: http://localhost:5173)
    url: window.location.href,
    handleCodeInApp: true,
};

  try {
    await sendSignInLinkToEmail(auth, email, configuracaoLink);
    window.localStorage.seItem('emailParaLogin', email);
    alert("Link de acesso enviado para o seu email!")
  } catch (error) {
    console.error("Erro ao enviar o link:", error.code);
    alert("Erro ao enviar o link sem senha.")
  }
};

 return (
  <div className="inicio">
   <h2>{isCadastro ? "Criar Conta" : "Login"}</h2>
   <p>{isCadastro
    ? "Preencha seus dados para criar uma conta."
    : "Use seu e-mail e senha, ou continue com suas redes sociais."}</p>

    <form id="formDados">
        <div className="formEmail">
          <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={email} placeholder="Digite seu Email" onChange={(e) => setEmail(e.target.value)}/>
        </div>

        <div className="formSenha">
          <label htmlFor="password">Senha</label>
        <input type="password" id="password" name="password" placeholder="Digite sua Senha" onChange={(e) => setSenha(e.target.value)}/> 

{!isCadastro && (
  <a href="#reset" id="resetSenha" onClick={esqueceuSenha}>
    Esqueci a senha
  </a>
)}
        </div>
    
    <div>

  {/* Muda o texto e a função chamada ao clicar */}
  <button
    type="button"
    id="logar"
    onClick={isCadastro ? cadastrarUsuario : loginEmailSenha}
  >
    {isCadastro ? "Cadastrar" : "Entrar"}
  </button>

{!isCadastro && (
   <button
    type="button"
    id="logar"
    onClick={entrarSemSenha}
  >Entrar sem senha
  </button>
  )}

    {/* Alterna entre ir para Cadastro ou voltar para Login */}
  <p>
    {isCadastro ? "Já tem uma conta? - " : "Não tenho conta - "}
    <a
      href="#alternar"
      onClick={(e) => {
        e.preventDefault(); // Evita a página recarregar
        setIsCadastro(!isCadastro);
      }}
    >
      {isCadastro ? "Entrar" : "Cadastre-se"}
    </a>
  </p>

</div>

</form>

 {/* Tudo que está dentro deste bloco só aparece na tela de Login */}
      {!isCadastro && (
        <>
          <p>Continue com</p>

          <section className="botoes">
            <button type="button" onClick={loginGoogle}>
              <i className="bi bi-google"></i> Entrar com Google
            </button>

            <button type="button" onClick={loginGithub}>
              <i className="bi bi-github"></i> Entrar com GitHub
            </button>
          </section>
        </>
      )}

  </div>

);

}

export default Login;