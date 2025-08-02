import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Iframe from '../../components/iframe/iframe';
import { signOut } from "firebase/auth";
import { auth } from "../../components/firebase/firebase";

const Info: React.FC = () => {

const [userRole, setUserRole] = useState<string | undefined>(() => {
  return localStorage.getItem("userRole") || undefined;
});

const navigate = useNavigate()
const handleLogout = async () => {

  try {
    await signOut(auth);

    // Supprimer le rôle du localStorage
    localStorage.removeItem("userRole");

    // Optionnel : réinitialiser aussi en mémoire
    setUserRole(""); // si tu l'utilises dans un contexte ou un state global

    
    // Rediriger
    navigate("/");
  } catch (error) {
    console.error("Erreur lors de la déconnexion :", error);
  }
};


  // const handleLogout = async () => {
  //   try {
  //     await signOut(auth);
      
  //     window.location.href = "/";
  //   } catch (error) {
  //     console.error("Erreur lors de la déconnexion :", error);
  //   }
  // };
  return (
    <div className='w-3/4 h-full p-10'>
      <div className='flex items-center justify-between pb-10'>
        <h1 className='text-2xl font-bold'>Evaluation de l'éfficience</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Déconnexion
        </button>
      </div>
      <div className=''>
        <h2 className='text-white font-extrabold'>Evaluation de l'éfficience</h2>
        <Iframe width="100" height="100" title="Informations principales" src="https://lookerstudio.google.com/embed/reporting/de60ffc0-c61d-4171-a32c-c6d5ecb92b10/page/p_ezwgnvhktd" />
      </div>
    </div>
  );
};

export default Info;
