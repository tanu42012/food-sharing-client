// import React from 'react';
// import { useLoaderData } from 'react-router';
// import ManageFoodList from './ManageFoodList';


// const ManageFood = () => {
//     const foods=useLoaderData();
//     console.log(foods);
//     return (
//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
//             {
//                 foods.map(food=><ManageFoodList key={food._id} food={food}></ManageFoodList>)
//             }
           
//         </div>
//     );
// };

// export default ManageFood;

import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom'; // ✅ Use 'react-router-dom'
import ManageFoodList from './ManageFoodList';

const ManageFood = () => {
    const loadedFoods = useLoaderData();
    const [foods, setFoods] = useState(loadedFoods); // ✅ Local state

    const handleDelete = (id) => {
        const remaining = foods.filter(food => food._id !== id);
        setFoods(remaining);
    };

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
            {
                foods.map(food =>
                    <ManageFoodList
                        key={food._id}
                        food={food}
                        onDelete={handleDelete}
                    />
                )
            }
        </div>
    );
};

export default ManageFood;