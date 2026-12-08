import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom'

function meuComponente() {
    const navigate = useNavigate();

    function irParaOutraPagina() {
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
        
    }
}

export default meuComponente;