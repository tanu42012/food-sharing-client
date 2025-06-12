
// import React, { useEffect, useState } from 'react';
// import { useLoaderData } from 'react-router-dom';
// import AvailableFoodCard from './AvailableFoodCard'; // (Assuming you have this component)

// const AvailableFood = () => {
//     const initialFoods = useLoaderData(); // initial data load
//     const [isTwoCol, setIsTwoCol] = useState(false);
//     const [search, setSearch] = useState("");
//     const [foodData, setFoodData] = useState(initialFoods); // initialize with loader data

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const res = await fetch(`http://localhost:3000/add-food?searchParams=${search}`);
//                 const data = await res.json();
//                 setFoodData(data);
//             } catch (error) {
//                 console.error("Error fetching food data:", error);
//             }
//         };

//         // call API only if search has value, else reset to initial data
//         if (search.trim() === "") {
//             setFoodData(initialFoods);
//         } else {
//             fetchData();
//         }
//     }, [search, initialFoods]);

//     return (
//         <div>
//             {/* Toggle Button */}
//             <div className="flex justify-center px-4 mt-4">
//                 <button 
//                     className="bg-blue-800 text-white px-4 py-2 rounded-xl"
//                     onClick={() => setIsTwoCol(!isTwoCol)}
//                 >
//                     Switch to {isTwoCol ? '3' : '2'} Columns
//                 </button>
//             </div>

//             {/* Search Field */}
//             <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
//                 <input
//                     type="text"
//                     onChange={(e) => setSearch(e.target.value)}
//                     name='search'
//                     className="input w-full"
//                     placeholder='Search by Food'
//                 />
//             </fieldset>

//             {/* Grid */}
//             <div className={`grid gap-4 px-4 mt-4 ${isTwoCol ? 'grid-cols-2' : 'grid-cols-3'}`}>
//                 {foodData.map(food => (
//                     <AvailableFoodCard key={food._id} food={food} />
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default AvailableFood;
import React, { use, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import clsx from 'clsx';
import AvailableFoodCard from './AvailableFoodCard';


const AvailableFood = () => {

    const initialFoods = useLoaderData();
    const [isTwoCol, setIsTwoCol] = useState(false);
    const [search, setSearch] = useState("");
    const [foodData, setFoodData] = useState(initialFoods);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`http://localhost:3000/add-food?searchParams=${search}`);
                const data = await res.json();
                setFoodData(data);
            } catch (error) {
                console.error("Error fetching food data:", error);
            }
        };

        if (search.trim() === "") {
            setFoodData(initialFoods);
        } else {
            fetchData();
        }
    }, [search, initialFoods]);

    return (
        <div className="px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 max-w-[1440px] mx-auto">
            {/* Toggle Button */}
            <div className="flex justify-center mt-4">
                <button
                    className="bg-blue-800 text-white px-4 py-2 rounded-xl"
                    onClick={() => setIsTwoCol(!isTwoCol)}
                >
                    Switch to {isTwoCol ? '3' : '2'} Columns
                </button>
            </div>

            {/* Search Field */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-4">
                <input
                    type="text"
                    onChange={(e) => setSearch(e.target.value)}
                    name='search'
                    className="input w-full"
                    placeholder='Search by Food'
                />
            </fieldset>

            {/* Responsive Grid */}
            <div className={clsx(
                "grid gap-4 mt-4",
                "grid-cols-1", // default mobile-first
                "sm:grid-cols-2", // small devices
                isTwoCol ? "md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2" : "md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3"
            )}>
                {foodData.map(food => (
                    <AvailableFoodCard key={food._id} food={food} />
                ))}
            </div>
        </div>
    );
};

export default AvailableFood;
