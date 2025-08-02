import { Mail } from "lucide-react";
import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { LuLoader } from "react-icons/lu";
import { auth, db } from '../../components/firebase/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { handleError } from "../../components/utils/errorHandler";

export const CreateAccountForm: React.FC = () => {
  const [isLoading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [role, setRole] = useState<string>("user");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !name || !role) {
      setErrorMessage("Veuillez remplir tous les champs.");
      return;
    }
    
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    
    try {
      if (!navigator.onLine) {
        throw new Error("Vous n'êtes pas connecté à Internet. Veuillez vérifier votre connexion.");
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      await setDoc(doc(db, 'users', user.uid), {
        name,
        email,
        role,
        createdAt: new Date().toISOString()
      });
      
      setSuccessMessage("Inscription réussie !");
      
      // Clear form
      setEmail("");
      setPassword("");
      setName("");
      setRole("user");
      
    } catch (error: any) {
      const message = handleError(error);
      setErrorMessage(message);
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-auto flex justify-center items-center gap-10 flex-col bg-gray-100/50 py-16 shadow-md rounded-lg">
      <h1 className="text-3xl font-bold">Créer un compte</h1>

      {errorMessage && (
        <div className="w-3/4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errorMessage}
        </div>
      )}

      {successMessage && (
        <div className="w-3/4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleRegister} className="w-full flex flex-col items-center gap-8 px-10">
        <div className="w-3/4 flex items-center border-b-2 border-gray-300 focus-within:border-blue-500">
          <FaUser className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Nom et prénom"
            className="flex-grow p-2 outline-none bg-transparent"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
          />
        </div>
        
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
          <FaUser className="text-gray-500 mr-2" />
          <select
            className="flex-grow p-2 outline-none bg-transparent"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            disabled={isLoading}
          >
            <option value="user">Utilisateur</option>
            <option value="admin">Administrateur</option>
            <option value="superadmin">Super Administrateur</option>
          </select>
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
            minLength={6}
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
            "Créer un compte"
          )}
        </button>
      </form>
    </div>
  );
};

export default CreateAccountForm;