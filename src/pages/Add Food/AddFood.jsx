// import React from 'react';
// import Swal from 'sweetalert2';

// const AddFood = () => {
//     const handleAddFood =(e)=>{
//         e.preventDefault();
//         const form=e.target;
//         const formData=new FormData(form);
//         const newFood=Object.fromEntries(formData.entries());
//         console.log(newFood);

//         fetch('https://food-website-server-two.vercel.app/add-food',{
//             method:'POST',
//             headers:{
//                 'content-type': 'application/json'
//             },
//             body:JSON.stringify(newFood)

//         })
//         .then(res=>res.json())
//         .then(data=>{
//             if(data.insertedId){
//                 Swal.fire('Food Added Successfully');
//             }
//             // console.log('after adding food', data);
//         })

//     }
//     return (
//         <div>
//             <h2 className='text-4xl font-bold text-center mt-4'>Add Food Here</h2>
//             <form onSubmit={handleAddFood} >
//                 <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Food Name</label>
//                         <input type="text" name='foodName' className="input w-full" placeholder="Food Name" />
//                     </fieldset>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Food Image

//                         </label>
//                         <input type="url" name='foodImage' className="input  w-full" placeholder="Food Image
// " />
//                     </fieldset>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Food Quantity
//                         </label>
//                         <input type="text" name='quantity' className="input  w-full" placeholder="Food Quantity" />
//                     </fieldset>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Pickup Location
//                         </label>
//                         <input type="text" name='location' className="input  w-full" placeholder="Pickup Location" />
//                     </fieldset>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Expired Date
//                         </label>
//                         <input type="text" name='date' className="input  w-full" placeholder="Expired Date" />
//                     </fieldset>
//                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

//                         <label className="label">Additional Notes


//                         </label>
//                         <input type="text" name='notes' className="input  w-full" placeholder="Additional Notes
// " />
//                     </fieldset>

                   



//                 </div>
//                 <div className='mt-4'>
//                     <input type="submit" className='btn w-full font-bold' value='Add Food' />
//                 </div>
//             </form>

//         </div>
//     );
// };

// export default AddFood;

import React, { use } from 'react';
import Swal from 'sweetalert2';

import { AuthContext } from '../../provider/AuthProvider';
import Loading from '../AvailableFood/Loading';
import { useMutation } from '@tanstack/react-query';

const AddFood = () => {
    const {loading}=use(AuthContext);
    if(loading){
        return <Loading></Loading>
    }

    // Define the mutation function
    const addFood = async (newFood) => {
        const res = await fetch('https://food-website-server-two.vercel.app/add-food', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(newFood)
        });
        return res.json();
    };

    // Setup useMutation
    const { mutate, isLoading, isError, error, isSuccess } = useMutation({
        mutationFn: addFood,
        onSuccess: (data) => {
            if (data.insertedId) {
                Swal.fire('Food Added Successfully');
            }
        },
        onError: (error) => {
            Swal.fire('Failed to add food');
            console.error(error);
        }
    });

    const handleAddFood = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newFood = Object.fromEntries(formData.entries());
        console.log(newFood);

        mutate(newFood);  // 🔥 Call mutation
        form.reset();     // Optional: reset form after submit
    };

    return (
        <div>
            <h2 className='text-4xl font-bold text-center mt-4'>Add Food Here</h2>
            <form onSubmit={handleAddFood} >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Food Name</label>
                        <input type="text" name='foodName' className="input w-full" placeholder="Food Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Food Image</label>
                        <input type="url" name='foodImage' className="input w-full" placeholder="Food Image" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Food Quantity</label>
                        <input type="text" name='quantity' className="input w-full" placeholder="Food Quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Pickup Location</label>
                        <input type="text" name='location' className="input w-full" placeholder="Pickup Location" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Expired Date</label>
                        <input type="text" name='date' className="input w-full" placeholder="Expired Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                        <label className="label">Additional Notes</label>
                        <input type="text" name='notes' className="input w-full" placeholder="Additional Notes" />
                    </fieldset>
                </div>

                <div className='mt-4'>
                    <input type="submit" className='btn w-full font-bold' value={isLoading ? 'Adding...' : 'Add Food'} />
                </div>

                {isError && <p className="text-red-500 mt-2">Error: {error.message}</p>}
                {isSuccess && <p className="text-green-500 mt-2">Food added successfully!</p>}
            </form>
        </div>
    );
};

export default AddFood;
