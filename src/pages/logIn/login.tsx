import { signInWithEmailAndPassword } from "firebase/auth";
import { Mail } from "lucide-react";
import React, { useState } from "react";
import { FaLock } from "react-icons/fa";
import { LuLoader } from "react-icons/lu";
import { auth, db } from "../../components/firebase/firebase";
import { Link, useNavigate } from "react-router-dom";
import { handleError } from "../../components/utils/errorHandler";
import { doc, getDoc } from 'firebase/firestore';


interface LoginProps {
  setUserRole: React.Dispatch<React.SetStateAction<string | undefined>>;
}

export const Login: React.FC<LoginProps> = ({setUserRole}) => {
  const [isLoading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }
    
    setLoading(true);
    setErrorMessage("");
    
    try {
      if (!navigator.onLine) {
        throw new Error("Vous n'êtes pas connecté à Internet. Veuillez vérifier votre connexion.");
      }
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Get user role from Firestore
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      const userData = userDoc.data();
      
      // Clear form
      setEmail("");
      setPassword("");
      if (userData && userData.role) {
        setUserRole(userData.role);

      if (userData && userData.role) {
        setUserRole(userData.role);
        localStorage.setItem('userRole', userData.role);
      }
        // Navigate based on role
        switch (userData.role) {
          case 'superadmin':
            navigate('/form');
            break;
          case 'admin':
            navigate('/form');
            break;
          case 'user':
            navigate('/stat');
            break;
          default:
            setErrorMessage("Rôle utilisateur non valide");
            break;
        }
      } else {
        setErrorMessage("Impossible de récupérer les informations de l'utilisateur.");
      }
      
    } catch (error: any) {
      const message = handleError(error);
      setErrorMessage(message);
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-16 p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md">
        <div className="w-full h-auto flex justify-center items-center gap-10 flex-col py-16">
          <h1 className="text-3xl font-bold text-gray-900">Connexion</h1>

          {errorMessage && (
            <div className="w-3/4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="w-full flex flex-col items-center gap-8 px-10">
            <div className="w-3/4 flex items-center border-b-2 border-gray-300 focus-within:border-blue-500">
              <Mail className="text-gray-500 mr-2" />
              <input
                type="email"
                placeholder="Adresse e-mail"
                className="flex-grow p-2 outline-none bg-transparent"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
            </div>

            <div className="w-3/4 flex items-center border-b-2 border-gray-300 focus-within:border-blue-500">
              <FaLock className="text-gray-500 mr-2" />
              <input
                type="password"
                placeholder="Mot de passe"
                className="flex-grow p-2 outline-none bg-transparent"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className={`w-3/4 mt-4 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? (
                <LuLoader className="animate-spin w-5 h-5 mx-auto" />
              ) : (
                "Se connecter"
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="w-full h-16 flex items-center justify-center">
        <p className="text-darkGray text-sm">© 2025 By<Link to={`https://www.multivers.tech/`} className="hover:text-blue-800 hover:underline"> Multivers Technologies</Link>. Tous droits réservés.</p> 
      </div>
    </div>
  );
};

export default Login;

function setUserRole(role: any) {
    throw new Error("Function not implemented.");
}
