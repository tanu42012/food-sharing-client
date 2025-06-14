import React from 'react';
import { NavLink } from 'react-router';


const AvailableFoodCard = ({ food }) => {
    const { foodName, foodImage, quantity, location, date, notes }
     = food;


     
    return (
       
        <div className="card bg-base-100 w-96 shadow-sm ">
            <figure>
                <img
                    src={foodImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Food Name :
                    {foodName}</h2>
                <h2 className="card-title">Quantity : {quantity}</h2>
                <h2 className="card-title">Expire Date : {date}</h2>
                
                <div className="card-actions justify-end">
                    <NavLink to={`/singleFood/${food._id}`} className="btn btn-primary  rounded-xl">Details</NavLink>
                </div>
            </div>
        </div>
    );
};

export default AvailableFoodCard;
// import React from 'react';
// import AvailableFoodCard from './AvailableFoodCard';

// const AvailableFoodList = ({ foods }) => {

//     // Sort the foods by date (ascending)
//     const sortedFoods = [...foods].sort((a, b) => new Date(a.date) - new Date(b.date));

//     return (
//         <div className="flex flex-wrap gap-4">
//             {sortedFoods.map(food => (
//                 <AvailableFoodCard key={food._id} food={food} />
//             ))}
//         </div>
//     );
// };

// export default AvailableFoodList;
