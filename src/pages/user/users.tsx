import React, { useState } from 'react'
import { CreateAccountForm } from './form'
import { ArrowLeftIcon, PlusIcon } from 'lucide-react'
import UsersList from './usersList'
import { signOut } from "firebase/auth";
import { auth } from "../../components/firebase/firebase";

const Users = () => {
  const [showForm, setShowForm] = useState(false)

  const handleLogout = async () => {
  try {
    await signOut(auth);

    window.location.href = "/";
  } catch (error) {
    console.error("Erreur lors de la déconnexion :", error);
  }
};

  return (
    <div className='w-3/4 flex gap-10 h-screen'>
      {!showForm && (
        <div id='userList' className='h-full flex flex-col w-full p-6 bg-simpleGray'>
          <div className='flex items-center justify-between px-5 pb-5 border-b-[1px] border-darkGray'>
            <h1 className='text-xl font-semibold'>Liste des utilisateurs</h1>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Déconnexion
            </button>
          </div>
          <div id='addUser' className='w-full flex items-center pr-6 justify-end mt-5'>
              <button
                title='Ajouter un utilisateur'
                onClick={() => setShowForm(true)}
                className='w-10 flex items-center justify-evenly gap-2 bg-primaryBlue text-white px-2 py-2  rounded-lg hover:bg-none hover:bg-simpleGray hover:text-primaryBlue hover:border-[3px] hover:border-primaryBlue hover:shadow-md hover:shadow-black/50 transition-all duration-200'
              >
                <PlusIcon className='w-7 h-7' />
              </button>
            </div>
          {/* <table className='mt-4 w-full text-left border-collapse'>
            <thead>
              <tr>
                <th className='border-b p-2'>N°</th>
                <th className='border-b p-2'>Prénom</th>
                <th className='border-b p-2'>Nom</th>
                <th className='border-b p-2'>Adresse mail</th>
                <th className='border-b p-2'>Rôle</th>
              </tr>
            </thead>
            <tbody>
              {fakeUsers.map(user => (
                <tr key={user.numero}>
                  <td className='border-b p-2'>{user.numero}</td>
                  <td className='border-b p-2'>{user.name.split(' ')[0]}</td>
                  <td className='border-b p-2'>{user.name.split(' ')[1]}</td>
                  <td className='border-b p-2'>{user.email}</td>
                  <td className='border-b p-2'>{user.privilege}</td>
                </tr>
              ))}
            </tbody>
          </table> */}
          <div className='w-full h-full overflow-y-auto'>
            <UsersList/>
          </div>
        </div>
      )}

      {showForm && (
        <div id='form' className='flex flex-col w-full h-screen p-6 bg-white'>
          <button id='back' onClick={() => setShowForm(false)} className='w-10 h-10 flex items-center justify-center text-primaryBlue rounded-full bg-simpleGray hover:border-[3px] border-primaryBlue hover:shadow-md hover:shadow-black/50 transition-all duration-200'>
            <ArrowLeftIcon className='w-full '/>
          </button>
          
          <div id='form' className='h-full flex justify-center items-center'>
            <CreateAccountForm />
          </div>
        </div>
      )}
    </div>
  )
}

export default Users