import React from 'react';
import { NavLink } from 'react-router';

const FoodCard = ({food}) => {
    const { foodName,foodImage,quantity,location,date,notes}=food;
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
                       <div className="card-actions justify-end">
                           <NavLink to='/availableFood' className="btn btn-primary  rounded-xl">Show All</NavLink>
                       </div>
                   </div>
               </div>
    );
};

export default FoodCard;