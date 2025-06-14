import React from 'react';
import { useLoaderData } from 'react-router';
import SingleFood from './SingleFood';

const MyFood = () => {
    const requestFood=useLoaderData();
  
    console.log(requestFood);
    return (
        <div>
            <div>
                <h2 className='text-3xl font-bold text-center mt-6 mb-4'>My All Food Request Here</h2>
            </div>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 mt-6 mx-auto justify-center text-center gap-4 px-12'>
            {
               requestFood.map(food=><SingleFood key={food._id} food={food}></SingleFood>)
            }

        </div>
        </div>
    );
};

export default MyFood;