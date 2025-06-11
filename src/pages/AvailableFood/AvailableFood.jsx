import React from 'react';
import { useLoaderData } from 'react-router';
import AvailableFoodCard from './AvailableFoodCard';

const AvailableFood = () => {
    const foods=useLoaderData();
    console.log(foods);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
            
            {
                foods.map(food=><AvailableFoodCard key={food._id} food={food}></AvailableFoodCard>)
            }
        </div>
    );
};

export default AvailableFood;