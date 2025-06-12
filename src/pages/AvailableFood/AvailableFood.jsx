// import React from 'react';
// import { useLoaderData } from 'react-router';
// import AvailableFoodCard from './AvailableFoodCard';




//     const AvailableFood = () => {
//         const foods = useLoaderData();
//         console.log(foods);
       

        

//    return (
//             <div>
                


                
//                 <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>

//                     {
//                         foods.map(food => <AvailableFoodCard key={food._id} food={food}></AvailableFoodCard>)
//                     }
//                 </div>
//             </div>
//         );
//     };

//     export default AvailableFood;

import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import AvailableFoodCard from './AvailableFoodCard';

const AvailableFood = () => {
    const foods = useLoaderData();
    const [isTwoCol, setIsTwoCol] = useState(false);

    console.log(foods);

    return (
        <div>
            {/* Toggle Button */}
            <div className="flex justify-center px-4 mt-4">
                <button 
                    className="bg-blue-800 text-white px-4 py-2 rounded-xl"
                    onClick={() => setIsTwoCol(!isTwoCol)}
                >
                    Switch to {isTwoCol ? '3' : '2'} Columns
                </button>
            </div>

            {/* Grid */}
            <div className={`grid gap-4 px-4 mt-4 ${isTwoCol ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {
                    foods.map(food => (
                        <AvailableFoodCard key={food._id} food={food} />
                    ))
                }
            </div>
        </div>
    );
};

export default AvailableFood;