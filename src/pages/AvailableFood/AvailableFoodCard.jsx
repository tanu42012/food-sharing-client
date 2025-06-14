// import React from 'react';
// import { NavLink } from 'react-router';


// const AvailableFoodCard = ({ food }) => {
//     const { foodName, foodImage, quantity, location, date, notes }
//      = food;


     
//     return (
       
//         <div className="card bg-base-100 w-96 shadow-sm ">
//             <figure>
//                 <img
//                     src={foodImage}
//                     alt="Shoes" />
//             </figure>
//             <div className="card-body">
//                 <h2 className="card-title">Food Name :
//                     {foodName}</h2>
//                 <h2 className="card-title">Quantity : {quantity}</h2>
//                 <h2 className="card-title">Expire Date : {date}</h2>
                
//                 <div className="card-actions justify-end">
//                     <NavLink to={`/singleFood/${food._id}`} className="btn btn-primary  rounded-xl">Details</NavLink>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AvailableFoodCard;
import React from 'react';
import { NavLink } from 'react-router';
import Swal from 'sweetalert2';

const AvailableFoodCard = ({ food, onDelete }) => {
    const { _id, foodName, foodImage, quantity, location, date, notes } = food;

    const handleDeleteClick = () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                onDelete(_id);  // Call parent delete function
            }
        });
    };

    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img src={foodImage} alt="Food" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Food Name: {foodName}</h2>
                <h2 className="card-title">Quantity: {quantity}</h2>
                <h2 className="card-title">Expire Date: {date}</h2>

                <div className="card-actions justify-end">
                    <NavLink to={`/singleFood/${_id}`} className="btn btn-primary rounded-xl">Details</NavLink>
                   
                </div>
            </div>
        </div>
    );
};

export default AvailableFoodCard;


