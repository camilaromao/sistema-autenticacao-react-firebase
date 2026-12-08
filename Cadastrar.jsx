import { auth } from "./firebaseConfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

function Cadastrar() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
          
    const cadastrarUsuario = async () => {
                 if (!email || !senha) {
                  alert("Preencha o e-mail e a senha.");

                     return;
                 } try {
                 const result = await createUserWithEmailAndPassword(auth, email, senha);

                 console.log("Usuário cadastrado com sucesso:", result.user);
             } catch (error) {
                 console.error("Erro ao cadastrar:", error.code);
                 if (error.code === "auth/weak-password") {
                  alert("A senha deve ter pelo menos 6 caracteres.");
                 } else if (error.code === "auth/email-already-in-use") {
                   alert("Este email já está cadastrado.");
                 } else {
                  alert("Erro ao criar conta.");
                 }
                 
             }
         
         };

    return(
     <>
      <form id="formDados">
        <div className="formEmail">
          <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={email} placeholder="Digite seu Email" onChange={(e) => setEmail(e.target.value)}/>
        </div>

        <div className="formSenha">
          <label htmlFor="password">Senha</label>
        <input type="password" id="password" name="password" placeholder="Digite sua Senha" onChange={(e) => setSenha(e.target.value)}/>  
        </div>

    
         <a href="#cadastro" onClick={cadastrarUsuario}>Cadastrar</a>
    
    </form>
     </>
    )
};

export default Cadastrar;