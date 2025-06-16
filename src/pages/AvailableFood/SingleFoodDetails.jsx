// // import React, { use, useEffect, useState } from 'react';
// // import { NavLink, useParams } from 'react-router';
// // import { AuthContext } from '../../provider/AuthProvider';

// // const SingleFoodDetails = () => {
// //     const { user } = use(AuthContext);
// //     const { id } = useParams();
// //     const [food, setFood] = useState(null);
// //     const [loading, setLoading] = useState(true);

// //     useEffect(() => {
// //         fetch('https://food-website-server-two.vercel.app/add-food')
// //             .then(res => res.json())
// //             .then(data => {
// //                 const matchedFood = data.find(food => food._id === id);
// //                 setFood(matchedFood);
// //                 setLoading(false);
// //             })
// //             .catch(error => {
// //                 console.error("Error fetching food:", error);
// //                 setLoading(false);
// //             });
// //     }, [id]);

// //     if (loading) return <p>Loading...</p>;
// //     if (!food) return <p>Food not found</p>;
// //     const handleRequestFood = (e) => {
// //         e.preventDefault();
// //         const form = e.target;
// //         const formData = new FormData(form);
// //         const newRequestFood = Object.fromEntries(formData.entries());
// //         console.log(newRequestFood);

// //     };

// //     const { _id, foodName, foodImage, quantity, location, date, notes } = food;

// //     return (

// //         <div className="card bg-base-100 w-96 shadow-sm  mx-auto mt-6">
// //             <h2 className='text-2xl font-bold text-center mt-2' >Food Details</h2>
// //             <form onSubmit={handleRequestFood}>
// //                 <figure>
// //                     <img
// //                         src={foodImage}
// //                         alt="Shoes" />
// //                 </figure>
// //                 <div className="card-body">
// //                     <h2 className="card-title"> Food Id : {_id}</h2>
// //                     <h2 className="card-title">Food Name :
// //                         {foodName}</h2>
// //                     <h2 className="card-title">Quantity : {quantity}</h2>
// //                     <h2 className="card-title">Location : {location}</h2>
// //                     <h2 className="card-title">Expire Date : {date}</h2>
// //                     <h2 className="card-title">Current Date: {new Date().toLocaleDateString()}</h2>
// //                     {/* <h2 className="card-title"> Notes : {notes}</h2> */}
// //                     <h2 className="card-title"> User Email : {user?.email}</h2>
// //                     <h2 className="card-title"> User Name : {user?.displayName}</h2>

// //                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

// //                         <label className="label">Additional Notes


// //                         </label>
// //                         <input type="text" name='notes' className="input  w-full" placeholder="Additional Notes
// //     " />
// //                     </fieldset>
// //                     {/* 
// //                     <div className="card-actions justify-end">
// //                         <NavLink type='submit'  className="btn ">Request</NavLink>
// //                     </div> */}
// //                     <div className='mt-4'>
// //                         <input type="submit" className='btn w-full font-bold' value='Request' />
// //                     </div>
// //                 </div>


// //             </form>
// //         </div>
// //     );
// // };

// // export default SingleFoodDetails;

// import React, { use, useEffect, useState } from 'react';
// import { NavLink, useParams } from 'react-router';
// import { AuthContext } from '../../provider/AuthProvider';


// const SingleFoodDetails = () => {
//     const { user } = use(AuthContext);
//     const { id } = useParams();
//     const [food, setFood] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetch('https://food-website-server-two.vercel.app/add-food')
//             .then(res => res.json())
//             .then(data => {
//                 const matchedFood = data.find(food => food._id === id);
//                 setFood(matchedFood);
//                 setLoading(false);
//             })
//             .catch(error => {
//                 console.error("Error fetching food:", error);
//                 setLoading(false);
//             });
//     }, [id]);

//     if (loading) return <p>Loading...</p>;
//     if (!food) return <p>Food not found</p>;
    
//     const handleRequestFood = async (e) => {
//         e.preventDefault();
//         const form = e.target;
//         const formData = new FormData(form);
//         const newRequestFood = Object.fromEntries(formData.entries());
    
//         console.log(newRequestFood);
//         try {
//             const response = await fetch('https://food-website-server-two.vercel.app/request-food', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify(newRequestFood)
//             });
    
//             if (response.ok) {
//                 const result = await response.json();
//                 console.log('Request successful:', result);
//                 alert('Food request submitted successfully!');
//                 form.reset();
//             } else {
//                 console.error('Request failed:', response.status);
//                 alert('Failed to submit request');
//             }
//         } catch (error) {
//             console.error('Error submitting request:', error);
//             alert('Something went wrong');
//         }
    
//     };
    

   

//     const { _id, foodName, foodImage, quantity, location, date, notes } = food;

//     return (
//         <div className="card bg-base-100 w-96 shadow-sm mx-auto mt-6">
//             <h2 className='text-2xl font-bold text-center mt-2'>Food Details</h2>
//             <form onSubmit={handleRequestFood}>
//                 <figure>
//                     <img src={foodImage} alt="Food" />
//                 </figure>
//                 <div className="card-body">
//                     <h2 className="card-title">Food Id: {_id}</h2>
//                     <h2 className="card-title">Food Name: {foodName}</h2>
//                     <h2 className="card-title">Quantity: {quantity}</h2>
//                     <h2 className="card-title">Location: {location}</h2>
//                     <h2 className="card-title">Expire Date: {date}</h2>
//                     <h2 className="card-title">Current Date: {new Date().toLocaleDateString()}</h2>
//                     <h2 className="card-title">User Email: {user?.email}</h2>
//                     <h2 className="card-title">User Name: {user?.displayName}</h2>

//                     {/* Hidden Inputs */}
//                     <input type="hidden" name="_id" value={_id} />
//                     <input type="hidden" name="foodName" value={foodName} />
//                     <input type="hidden" name="foodImage" value={foodImage} />
//                     <input type="hidden" name="quantity" value={quantity} />
//                     <input type="hidden" name="location" value={location} />
//                     <input type="hidden" name="date" value={date} />
//                     <input type="hidden" name="userEmail" value={user?.email} />
//                     <input type="hidden" name="userName" value={user?.displayName} />
//                     <input type="hidden" name="requestDate" value={new Date().toLocaleDateString()} />

//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
//                         <label className="label">Additional Notes</label>
//                         <input type="text" name='notes' className="input w-full" placeholder="Additional Notes" />
//                     </fieldset>

//                     <div className='mt-4'>
//                         <input type="submit" className='btn w-full font-bold' value='Request' />
//                     </div>
//                 </div>
//             </form>
//         </div>
//     );
// };

// export default SingleFoodDetails;
import React, { use, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';

const SingleFoodDetails = () => {
    const { user } = use(AuthContext);
    const { id } = useParams();
    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isRequested, setIsRequested] = useState(false); // ✅ added

    useEffect(() => {
        fetch('https://food-website-server-two.vercel.app/add-food')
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
    
    const handleRequestFood = async (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newRequestFood = Object.fromEntries(formData.entries());

        console.log(newRequestFood);
        try {
            const response = await fetch('https://food-website-server-two.vercel.app/request-food', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newRequestFood)
            });

            if (response.ok) {
                const result = await response.json();
                console.log('Request successful:', result);
                alert('Food request submitted successfully!');
                form.reset();
                setIsRequested(true); // ✅ update button state
            } else {
                console.error('Request failed:', response.status);
                alert('Failed to submit request');
            }
        } catch (error) {
            console.error('Error submitting request:', error);
            alert('Something went wrong');
        }
    };

    const { _id, foodName, foodImage, quantity, location, date, notes } = food;

    return (
        <div className="card bg-base-100 w-96 shadow-sm mx-auto mt-6">
            <h2 className='text-2xl font-bold text-center mt-2'>Food Details</h2>
            <form onSubmit={handleRequestFood}>
                <figure>
                    <img src={foodImage} alt="Food" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Food Id: {_id}</h2>
                    <h2 className="card-title">Food Name: {foodName}</h2>
                    <h2 className="card-title">Quantity: {quantity}</h2>
                    <h2 className="card-title">Location: {location}</h2>
                    <h2 className="card-title">Expire Date: {date}</h2>
                    <h2 className="card-title">Current Date: {new Date().toLocaleDateString()}</h2>
                    <h2 className="card-title">User Email: {user?.email}</h2>
                    <h2 className="card-title">User Name: {user?.displayName}</h2>

                    {/* Hidden Inputs */}
                    <input type="hidden" name="_id" value={_id} />
                    <input type="hidden" name="foodName" value={foodName} />
                    <input type="hidden" name="foodImage" value={foodImage} />
                    <input type="hidden" name="quantity" value={quantity} />
                    <input type="hidden" name="location" value={location} />
                    <input type="hidden" name="date" value={date} />
                    <input type="hidden" name="userEmail" value={user?.email} />
                    <input type="hidden" name="userName" value={user?.displayName} />
                    <input type="hidden" name="requestDate" value={new Date().toLocaleDateString()} />

                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
                        <label className="label">Additional Notes</label>
                        <input type="text" name='notes' className="input w-full" placeholder="Additional Notes" />
                    </fieldset>

                    <div className='mt-4'>
                        <input
                            type="submit"
                            className={`btn w-full font-bold ${isRequested ? 'bg-green-500 text-black' : ''}`}
                            value={isRequested ? 'Requested' : 'Request'}
                            disabled={isRequested}
                        />
                    </div>
                </div>
            </form>
        </div>
    );
};

export default SingleFoodDetails;

