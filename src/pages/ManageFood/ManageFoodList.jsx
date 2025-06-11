import React from 'react';
import { NavLink } from 'react-router';

const ManageFoodList = ({food}) => {
    
    const { foodName, foodImage, quantity, location, date, notes } = food;
    return (
       
        <div className="card bg-base-100 w-96 shadow-sm ">
            <figure>
                <img
                    src={foodImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">FoodName :
                    {foodName}</h2>
                <h2 className="card-title">Quantity : {quantity}</h2>
                <h2 className="card-title">Location : {location}</h2>
                <h2 className="card-title">Expire Date : {date}</h2>
                <h2 className="card-title"> Notes : {notes}</h2>
                <div className="card-actions justify-end">
                    <NavLink  className="btn   rounded-xl">Update</NavLink>
                    <NavLink  className="btn   rounded-xl">Delete</NavLink>
                </div>
            </div>
        </div>
    );
};

export default ManageFoodList;
