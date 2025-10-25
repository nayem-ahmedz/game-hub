import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

export default function AuthProvider({children}){
    const [currentUser, setCurrentUser] = useState(null);
    console.log(currentUser);
    const [loading, setLoading] = useState(true);
    // functions for create user and update name, photoUrl
    function createUser(email, password){
        return createUserWithEmailAndPassword(auth, email, password);
    }
    function updateUserProfile(user, data){
        return updateProfile(user, data);
    }
    // function for login
    function loginUser(email, password){
        return signInWithEmailAndPassword(auth, email, password);
    }
    // manage user state / observer
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth,  (user) => {
            if(user){
                setCurrentUser(user);
                setLoading(false);
            } else{
                setCurrentUser(null);
                setLoading(false);
            }
        });
        return () => unsubscribe();
    }, []);
    // handle Logout
    function logoutUser(){
        return signOut(auth);
    }
    const AuthInfo = {
        currentUser,
        createUser,
        updateUserProfile,
        loginUser,
        logoutUser,
        loading
    }
    return(
        <AuthContext value={AuthInfo}>
            {
                children
            }
        </AuthContext>
    )
}