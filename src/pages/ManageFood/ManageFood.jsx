import React from 'react';
import { useLoaderData } from 'react-router';
import ManageFoodList from './ManageFoodList';


const ManageFood = () => {
    const foods=useLoaderData();
    console.log(foods);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
            {
                foods.map(food=><ManageFoodList key={food._id} food={food}></ManageFoodList>)
            }
           
        </div>
    );
};

export default ManageFood;