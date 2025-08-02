import React, { useContext, useEffect, useState } from 'react'
import {auth} from "../../firebase/firebase";
import { onAuthStateChanged } from 'firebase/auth';

const authContext = React.createContext<unknown>(undefined);

export function useAuth() {
    return useContext(authContext);
}

export function authProvider({children}: {children: React.ReactNode}) {

    const [currentUser, setCurrentUser] = useState(null);
    const [userLoggedIn, setUserLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    // Function to handle user state changes
    function initializeUser(user: any) {

        if (user) {
            setCurrentUser({...user});
            setUserLoggedIn(true);
        } else {
            setCurrentUser(null);
            setUserLoggedIn(false);
        }
        setLoading(false);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, initializeUser);
        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        userLoggedIn,
        loading
    };
    return (
        <authContext.Provider value={value}>
            {!loading && children}
        </authContext.Provider>
    );
}
