import React, { use, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';

const SingleFoodDetails = () => {
    const {user}=use(AuthContext);
     const { id } = useParams();
        const [food, setFood] = useState(null);
        const [loading, setLoading] = useState(true);
    
        useEffect(() => {
            fetch('http://localhost:3000/add-food')
                .then(res => res.json())
                .then(data => {
                    const matchedFood = data.find(food => food._id === id);
                    setFood(matchedFood);
                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching food:", error);
                    setLoading(false);
                });
        }, [id]);
    
        if (loading) return <p>Loading...</p>;
        if (!food) return <p>Food not found</p>;
    
        const { _id,foodName, foodImage, quantity, location, date, notes } = food;
    
        return (
    
            <div className="card bg-base-100 w-96 shadow-sm  mx-auto mt-6">
                <h2 className='text-2xl font-bold text-center mt-2' >Food Details</h2>
                <figure>
                    <img
                        src={foodImage}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                <h2 className="card-title"> Food Id : {_id}</h2>
                    <h2 className="card-title">Food Name :
                         {foodName}</h2>
                    <h2 className="card-title">Quantity : {quantity}</h2>
                    <h2 className="card-title">Location : {location}</h2>
                    <h2 className="card-title">Expire Date : {date}</h2>
                     <h2 className="card-title">Current Date: {new Date().toLocaleDateString()}</h2>
                    {/* <h2 className="card-title"> Notes : {notes}</h2> */}
                    <h2 className="card-title"> User Email : {user?.email}</h2>
                    <h2 className="card-title"> User Name : {user?.displayName}</h2>
                    
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
    
                        <label className="label">Additional Notes
    
    
                        </label>
                        <input type="text" name='notes' className="input  w-full" placeholder="Additional Notes
    " />
                    </fieldset>
    
                    <div className="card-actions justify-end">
                        <NavLink  className="btn ">Request</NavLink>
                    </div>
                </div>
            </div>
        );
};

export default SingleFoodDetails;