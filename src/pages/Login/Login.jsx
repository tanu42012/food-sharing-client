import React, { use } from 'react';
import { FcGoogle } from "react-icons/fc";
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';

import Swal from 'sweetalert2';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config';

const Login = () => {
    const{signIn,setUser}=use(AuthContext);
    const navigate=useNavigate();
    const location=useLocation();
    console.log(location);

    const provider=new GoogleAuthProvider()
    const handleGoogleSignIn=()=>{
        console.log('google sing click')
        signInWithPopup(auth,provider)
        .then(result=>{
            console.log(result.user);
            // alert("User Login successfully")
            Swal.fire("User Login successfully")
            // if(loading){
            //     return <Loading></Loading>
            // }
           
            setUser(result.user);
            navigate(`${location.state?location.state :"/"}`)


        })
        .catch(error=>{
            console.log(error);

        })
    }

    const handleLogin=(e)=>{
        e.preventDefault();
        const form=e.target;
        const email=form.email.value;
        const password=form.password.value;
        console.log(email,password)
        signIn(email,password)
        .then(result=>{
            const user=result.user;
            
                           
            // alert("Login sucessfully");
            Swal.fire("User Login successfully")
            navigate(`${location.state?location.state : "/"}`)
            
            console.log(user)
            
        })
        .catch((error)=>{
            const errorMessage=error.message;
            alert(errorMessage)
        })
    }

    return (
        <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className="text-4xl font-bold text-center">Login now!</h1>
            <div className="card-body">
                <form onSubmit={handleLogin}  className="fieldset">
                    <label className="label">Email</label>
                    <input type="email"
                        name='email'
                        className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" className="input"
                        name='password'
                        placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
                <p>New to This Site? Please <Link className='text-blue-600 underline' to='/register'>Register</Link></p>
            </div>
            <NavLink to='/' className='btn text-xl' onClick={handleGoogleSignIn}  ><FcGoogle />Sign In With Google</NavLink>
        </div>
   
    );
};

export default Login;