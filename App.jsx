
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import Login from './Login';
import Logout from './Logout';
import { auth } from './firebaseConfig';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css'

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <h2>Carregando...</h2>;
  }

  return (
    <>
      <h1>Autenticação com Firebase</h1>
      <p>Bem vindo, a plataforma!</p>
      {user ? <Logout user={user} /> : <Login />}
      
    </>
  );
}

export default App;
