
import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import AvailableFoodCard from './AvailableFoodCard'; // (Assuming you have this component)

const AvailableFood = () => {
    const initialFoods = useLoaderData(); // initial data load
    const [isTwoCol, setIsTwoCol] = useState(false);
    const [search, setSearch] = useState("");
    const [foodData, setFoodData] = useState(initialFoods); // initialize with loader data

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

        // call API only if search has value, else reset to initial data
        if (search.trim() === "") {
            setFoodData(initialFoods);
        } else {
            fetchData();
        }
    }, [search, initialFoods]);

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

            {/* Search Field */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-4">
                <input
                    type="text"
                    onChange={(e) => setSearch(e.target.value)}
                    name='search'
                    className="input w-full"
                    placeholder='Search by Food'
                />
            </fieldset>

            {/* Grid */}
            <div className={`grid gap-4 px-4 mt-4 ${isTwoCol ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {foodData.map(food => (
                    <AvailableFoodCard key={food._id} food={food} />
                ))}
            </div>
        </div>
    );
};

export default AvailableFood;
