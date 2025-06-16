

import React, { useEffect, useState } from 'react';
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
                const res = await fetch(`https://food-website-server-two.vercel.app/add-food?searchParams=${search}`);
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
    

    // Sort foodData by date ascending
    const sortedFoodData = [...foodData].sort((a, b) => new Date(a.date) - new Date(b.date));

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
                "grid-cols-1",
                "sm:grid-cols-2",
                isTwoCol ? "md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2" : "lg:grid-cols-3 xl:grid-cols-3"
            )}>
                {sortedFoodData.map(food => (
                    <AvailableFoodCard key={food._id} food={food} />
                ))}
            </div>
        </div>
    );
};

export default AvailableFood;



