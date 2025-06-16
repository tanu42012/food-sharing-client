import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';


const UpdateFood = () => {
    const {_id,foodImage,foodName,location,date,quantity,notes}=useLoaderData();
    const food =useLoaderData();
    console.log(food);
    const handleUpdateFood=e=>{
        e.preventDefault();
        const form=e.target;
        const formData=new FormData(form);
        const updatedFood=Object.fromEntries(formData.entries());
        console.log(updatedFood);

        fetch(`https://food-website-server-two.vercel.app/add-food/${_id}`,{
            method:'PUT',
            headers:{
                'content-type':'application/json'

            },
            body: JSON.stringify(updatedFood)
        })
        .then(res=>res.json())
        .then(data=>{
            if(data.modifiedCount){
                Swal.fire('Food Updated Successfully')
            }
            // console.log(data);
        })
       
        
        


    }
    return (
        <div>
            <h2 className='text-4xl font-bold text-center mt-4'>Update Food Here</h2>
            <form onSubmit={handleUpdateFood} >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Food Name</label>
                        <input type="text" name='foodName'
                        defaultValue={foodName} 
                        className="input w-full" placeholder="Food Name" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Food Image

                        </label>
                        <input type="url" name='foodImage'
                      defaultValue={foodImage}
                         className="input  w-full" placeholder="Food Image
" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Food Quantity
                        </label>
                        <input type="text" name='quantity' 
                        defaultValue={quantity}
                        className="input  w-full" placeholder="Food Quantity" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Pickup Location
                        </label>
                        <input type="text" name='location' 
                        defaultValue={location}
                        className="input  w-full" placeholder="Pickup Location" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Expired Date
                        </label>
                        <input type="text" name='date' 
                        defaultValue={date}
                        className="input  w-full" placeholder="Expired Date" />
                    </fieldset>
                    <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">

                        <label className="label">Additional Notes


                        </label>
                        <input type="text" name='notes' 
                        defaultValue={notes}
                        className="input  w-full" placeholder="Additional Notes
" />
                    </fieldset>

                   



                </div>
                <div className='mt-4'>
                    <input type="submit" className='btn w-full font-bold' value='Update Food' />
                </div>
            </form>

        </div>
    );
};

export default UpdateFood;

