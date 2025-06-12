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

import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import AvailableFoodCard from './AvailableFoodCard';

const AvailableFood = () => {
    const foods = useLoaderData();
    const [isTwoCol, setIsTwoCol] = useState(false);
    const [search,setSearch]=useState("");
    const[date,setDate]=useState("");
    const [foodData,setFoodData]=useState([]);

    console.log(search);
    console.log(foodData);
    useEffect(()=>{
        fetch(`http://localhost:3000/add-food?searchParams=${search}`)
        .then((res)=>res.json)
        .then((data)=>setFoodData(data))
    },[search]);
    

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
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <input type="text"
                onChange={(e)=>setSearch(e.target.value)}
                name='search'
                className="input  w-full" 
                
                placeholder='Search by Food'
               
               
                 />
            </fieldset>
            {/* <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <input type="text"
                onChange={(e)=>setDate(e.target.value)}
                name='date'
                className="input  w-full" 
                
                placeholder='Search by Date'
               
               
                 />
            </fieldset> */}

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