import React from 'react';
import { NavLink } from 'react-router';

const FoodCard = ({food}) => {
    const { foodName,foodImage,quantity,location,date,notes}=food;
    return (
        <div className="card card-side bg-base-100 shadow-sm">
            <figure>
                <img sizes='20px'
                    src={foodImage}
                    alt="Movie" />
            </figure>
            <div className="card-body py-6">
                <h2 className="card-title">Name : {foodName}</h2>
                <p className='font-bold'>Quantity : {quantity}</p>
                <div className="card-actions justify-end">
                    <NavLink to='/availableFood' className="btn btn-primary rounded-xl">Show All</NavLink>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;