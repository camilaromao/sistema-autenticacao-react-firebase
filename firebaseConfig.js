import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// configurações do firebase
const firebaseConfig = {
  apiKey: "AIzaSyD0STYYVtvCcxp49Yq3kTPk77pqFgvKSY0",
  authDomain: "autentificacao-aula.firebaseapp.com",
  projectId: "autentificacao-aula",
  storageBucket: "autentificacao-aula.firebasestorage.app",
  messagingSenderId: "369751350220",
  appId: "1:369751350220:web:8de44f6919a53717139b69"
};

// inicializar o firebase
const app = initializeApp(firebaseConfig);

// Inicializar a autentificação do firebase e criar uma referencia para gerenciarmos a autentificação (login, logout, estado do usuario)
export const auth = getAuth(app);