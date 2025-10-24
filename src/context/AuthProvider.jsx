import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.init";

export default function AuthProvider({children}){
    const [user, setUser] = useState(null);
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
    // manage user state
    function manageUser(){
        return onAuthStateChanged(auth, (user) => {
            if(user){
                console.log('user is signed in');
                setUser(user);
            } else{
                console.log('user is signed out');
                setUser(null);
            }
        })
    }
    // handle Logout
    function logoutUser(){
        return signOut(auth);
    }
    useEffect(() => {
        const unsubscribe = manageUser();
        return () => unsubscribe();
    }, []);
    const AuthInfo = {
        user,
        setUser,
        createUser,
        updateUserProfile,
        loginUser,
        manageUser,
        logoutUser
    }
    return(
        <AuthContext value={AuthInfo}>
            {
                children
            }
        </AuthContext>
    )
}