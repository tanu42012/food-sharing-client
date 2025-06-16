// import React, { createContext, useEffect, useState } from 'react';
// import app from '../firebase/firebase.config';
// export const AuthContext=createContext();
// import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

// // Initialize Firebase Authentication and get a reference to the service
//  const auth = getAuth(app);

// const AuthProvider = ({children}) => {
//     const [user, setUser]=useState(null);
//     const[loading,setLoading]=useState(true);
//     console.log(user);


//     const createUser=(email,password)=>{
//         return createUserWithEmailAndPassword(auth,email,password)

//     }
//     const logOut=()=>{
//         return signOut(auth);

//     }
//     const signIn=(email,password)=>{
//         return signInWithEmailAndPassword(auth,email,password);

//     }
//     useEffect(()=>{
//        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
//             setUser(currentUser);
//             setLoading(false);


//         })
//         return ()=>{
//             unsubscribe()

//         }

//     },[])

//     const authData={
//         user,
//         setUser,
//         createUser,
//         signIn,
//         logOut,
       
       


//     }
   
//     return <AuthContext value={authData}>{children}</AuthContext>
// };

// export default AuthProvider;
import React, { createContext, useEffect, useState } from 'react';
import app from '../firebase/firebase.config';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import axios from 'axios';

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    console.log(user);

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const logOut = () => {
        return signOut(auth);
    }

    const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
            if(currentUser?.email){
                const userData={email:currentUser.email};
                axios.post('https://food-website-server-two.vercel.app/jwt',userData,{
                    withCredentials:true
                })
                .then(res=>{
                    console.log('token after jwt',res.data)
                })
                .catch(error=>console.log(error))
            }
        });

        return () => {
            unsubscribe();
        }
    }, []);

    const authData = {
        user,
        setUser,
        createUser,
        signIn,
        logOut,
    }

    return (
        <AuthContext.Provider value={authData}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
