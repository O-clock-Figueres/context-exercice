import logo from '../assets/logo.png';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header() {
  // on utilise le hook personnalisé pour accéder au contexte
  const { pseudo, error, login, logout } = useAuth();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    await login(email, password);
  };

  return (
    <header className="header">
      <img className="logo" src={logo} alt="logo O'Recipes" />
      {pseudo ? (
        <>
          <p className="welcome-message">Bienvenue, {pseudo} !</p>
          <button className="logout-btn" onClick={logout}>
            Déconnexion
          </button>
        </>
      ) : (
        <div className="login">
          {error && <p className="login-error">{error}</p>}
          <form className="form" onSubmit={handleSubmit}>
            <input type="text" name="email" placeholder="Email" />
            <input type="password" name="password" placeholder="Mot de passe" />
            <button type="submit" className="form-btn">
              OK
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
