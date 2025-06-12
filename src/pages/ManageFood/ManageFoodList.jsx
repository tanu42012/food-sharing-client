// import React, { useState } from 'react';
// import { NavLink } from 'react-router';
// import Swal from 'sweetalert2';


// const ManageFoodList = ({ food }) => {

//     const { foodName, foodImage, quantity, location, date, notes } = food;

//     const data = food;
//     const [myFood, setMyFood] = useState(data);


//     const handleDelete = (id) => {
//         console.log(id);
//         Swal.fire({
//             title: "Are you sure?",
//             text: "You won't be able to revert this!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonColor: "#3085d6",
//             cancelButtonColor: "#d33",
//             confirmButtonText: "Yes, delete it!"
//         }).then((result) => {
//             console.log(result.isConfirmed)
//             if (result.isConfirmed) {


//                 fetch(`http://localhost:3000/add-food/${food._id}`, {
//                     method: 'DELETE',
//                     headers:{
//                         "content-type":"application?json",

//                     },
//                 })
//                     .then(res => res.json())
//                     .then(data => {
//                         const remaining=myFood.filter(singleFood=>singleFood._id!==id);
//                         console.log(remaining);
//                      setMyFood(remaining);
//                         // console.log('after delete',data);
//                         if (data.deletedCount) {
//                             Swal.fire({
//                                 title: "Deleted!",
//                                 text: "Your food has been deleted.",
//                                 icon: "success"
//                             });

//                         }

//                     })

//             }
//         });


//     }





//     return (

//         <div className="card bg-base-100 w-96 shadow-sm ">
//             <figure>
//                 <img
//                     src={foodImage}
//                     alt="Shoes" />
//             </figure>
//             <div className="card-body">
//                 <h2 className="card-title">FoodName :
//                     {foodName}</h2>
//                 <h2 className="card-title">Quantity : {quantity}</h2>
//                 <h2 className="card-title">Location : {location}</h2>
//                 <h2 className="card-title">Expire Date : {date}</h2>
//                 <h2 className="card-title"> Notes : {notes}</h2>
//                 <div className="card-actions justify-end">
//                     <NavLink to={`/update/${food?._id}`} className="btn btn-primary  rounded-xl">Update</NavLink>
//                     <NavLink onClick={() => handleDelete(food._id)} className="btn btn-secondary  rounded-xl">Delete</NavLink>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ManageFoodList;
import React from 'react';
import { NavLink } from 'react-router-dom'; // ✅ Correct import
import Swal from 'sweetalert2';

const ManageFoodList = ({ food, onDelete }) => {
    const { _id, foodName, foodImage, quantity, location, date, notes } = food;

    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/add-food/${_id}`, {
                    method: 'DELETE',
                    headers: {
                        "Content-Type": "application/json",
                    },
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire("Deleted!", "Your food has been deleted.", "success");
                            onDelete(_id); // ✅ Call parent to update list
                        }
                    });
            }
        });
    };

    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <figure>
                <img src={foodImage} alt={foodName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Food Name: {foodName}</h2>
                <h2 className="card-title">Quantity: {quantity}</h2>
                <h2 className="card-title">Location: {location}</h2>
                <h2 className="card-title">Expire Date:{date}</h2>
                {/* <h2 className="card-title">Current Date:{new Date().toLocaleDateString()}</h2> */}
                <h2 className="card-title">Notes: {notes}</h2>
                <div className="card-actions justify-end">
                    <NavLink to={`/update/${_id}`} className="btn btn-primary rounded-xl">Update</NavLink>
                    <button onClick={handleDelete} className="btn btn-secondary rounded-xl">Delete</button>
                </div>
            </div>
        </div>
    );
};

export default ManageFoodList;