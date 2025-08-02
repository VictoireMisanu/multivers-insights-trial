import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../components/firebase/firebase'; // Adjust the import path as necessary
import { LuLoader } from 'react-icons/lu';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export const UsersList: React.FC = () => {

  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersCollection = collection(db, 'users');
        const querySnapshot = await getDocs(usersCollection);
        
        const usersData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as User));
        
        setUsers(usersData);
      } catch (error: any) {
        console.error('Error fetching users:', error);
        setError('Une erreur est survenue lors du chargement des utilisateurs.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LuLoader className="animate-spin w-8 h-8 text-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        {error}
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-4 text-gray-700 font-semibold">
        {users.length} utilisateur{users.length > 1 ? "s" : ""} trouvé{users.length > 1 ? "s" : ""}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-50">
            <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black tracking-wider">
                    Prénom
                </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-black tracking-wider">
                Nom
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-black tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-black tracking-wider">
                Rôle
              </th>
              {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date de création
              </th> */}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{user.name.split(' ')[0]}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{user.name.split(' ')[1]}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`p-2 inline-flex text-sm leading-5 font-semibold rounded-full 
                    ${user.role === 'superadmin' ? 'bg-purple-100 text-purple-800' : 
                      user.role === 'admin' ? 'bg-blue-100 text-blue-800' : 
                      'bg-green-100 text-green-800'}`}>
                    {user.role}
                  </span>
                </td>
                {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(user.createdAt).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </td> */}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersList;