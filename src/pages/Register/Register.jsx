import React, { use } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from '../../provider/AuthProvider';

import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config';
import Swal from 'sweetalert2';

const Register = () => {
    const {createUser,setUser}=use(AuthContext);
    const navigate=useNavigate();
    const provider=new GoogleAuthProvider()
    const handleGoogleSignIn=()=>{
        console.log('google sing click')
        signInWithPopup(auth,provider)
        .then(result=>{
         
            // console.log(result.user);
            // alert("User Login successfully")
            Swal.fire('User Login successfully')
            setUser(result.user);


        })
        .catch(error=>{
            console.log(error);

        })
    }



    const handleRegister=(e)=>{

        e.preventDefault();
        console.log(e.target);
        const form=e.target;
        const name=form.name.value;
        const email=form.email.value;
        const photo=form.photo.value;
        const password=form.password.value;
        console.log(name,email,photo,password);
        createUser(email,password)
        .then(result=>{
            const user=result.user;
            // console.log(user);
            // alert("Login sucessfully");
             Swal.fire("User Login successfully")
            navigate(`${location.state?location.state : "/"}`)
            setUser(user);


        })
        .catch((error)=>{
            console.log(error);

        })




    }
    return (
        <div>
        <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className="text-4xl font-bold text-center">Register now!</h1>
            <div className="card-body">
                <form onSubmit={handleRegister} className="fieldset">
                    <label className="label">Name</label>
                    <input type="text" name='name'
                    required
                     className="input" placeholder="Your Name" />
                    <label className="label">Email</label>
                    <input type="text"  name='email'
                    required
                    
                    className="input" placeholder="Email" />
                    <label className="label">Photo URL</label>
                    <input type="text" 
                      required
                    name='photo' className="input" placeholder="Photo URL" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input"
                     pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                      required
                      title="password must have one lower case,one upper case,one degit and 8 character or longer."
                    placeholder="Password" />
                    <div><a className="link link-hover">Forgot password?</a></div>
                    <button type='submit' className="btn btn-neutral mt-4">Register</button>
                </form>
                <p>Already Have an Account? Please <Link className='text-blue-600 underline' to='/login'>Login</Link></p>
            </div>
            <NavLink to='/' className='btn text-xl' onClick={handleGoogleSignIn}  ><FcGoogle />Sign In With Google</NavLink >
            
        </div>
    </div>
    );
};

export default Register;