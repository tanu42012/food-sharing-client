// import React from 'react';
// import Hero from './Shared/Hero';
// import ExtraSection from './Shared/ExtraSection';
// import { useLoaderData } from 'react-router';
// import FoodCard from './Shared/FoodCard';


// const Home = () => {
//     const foods= useLoaderData();
//     console.log(foods);

//     return (
//         <div>
//             <div>
//             <h2 className='text-5xl font-bold text-center mt-4 text-blue-600'>Our Favorite Food Sharing Sites</h2>
//             <div className="carousel w-full mt-2">
//                 <div id="item1" className="carousel-item w-full">
//                     <img
//                         src="https://images.pexels.com/photos/7220865/pexels-photo-7220865.jpeg"
//                         className='w-full h-120' />
//                 </div>
//                 <div id="item2" className="carousel-item w-full">
//                     <img
//                         src="https://images.pexels.com/photos/6603140/pexels-photo-6603140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//                         className="w-full h-120" />
//                 </div>
//                 <div id="item3" className="carousel-item w-full">
//                     <img
//                         src="https://images.pexels.com/photos/3756502/pexels-photo-3756502.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//                         className="w-full h-120" />
//                 </div>
//                 <div id="item4" className="carousel-item w-full">
//                     <img
//                         src="https://images.pexels.com/photos/3758005/pexels-photo-3758005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//                         className="w-full h-120" />
//                 </div>
//             </div>
//             <div className="flex w-full justify-center gap-2 py-2">
//                 <a href="#item1" className="btn btn-xs">1</a>
//                 <a href="#item2" className="btn btn-xs">2</a>
//                 <a href="#item3" className="btn btn-xs">3</a>
//                 <a href="#item4" className="btn btn-xs">4</a>
//             </div>
           

//         </div>
//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
//             {
//                 foods.slice(0,6).map(food=> <FoodCard key={food._id} food={food}></FoodCard>)
//             }

//         </div>
        
        
//         <div>
//         <Hero></Hero>
//         </div>
//         <div>
//         <ExtraSection></ExtraSection>
//         </div>
//         </div>
//     );
// };

// export default Home;

import React from 'react';
import Hero from './Shared/Hero';
import ExtraSection from './Shared/ExtraSection';
import { useLoaderData } from 'react-router';
import FoodCard from './Shared/FoodCard';

const Home = () => {
    const foods = useLoaderData();
    console.log(foods);

    // Sort by price descending and take top 6 most expensive items
    const topPricedFoods = [...foods]
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 6);

    return (
        <div>
            <div>
                <h2 className='text-5xl font-bold text-center mt-4 text-blue-600'>
                    Our Favorite Food Sharing Sites
                </h2>
                <div className="carousel w-full mt-2">
                    <div id="item1" className="carousel-item w-full">
                        <img
                            src="https://images.pexels.com/photos/7220865/pexels-photo-7220865.jpeg"
                            className='w-full h-120'
                            alt="carousel 1"
                        />
                    </div>
                    <div id="item2" className="carousel-item w-full">
                        <img
                            src="https://images.pexels.com/photos/6603140/pexels-photo-6603140.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                            className="w-full h-120"
                            alt="carousel 2"
                        />
                    </div>
                    <div id="item3" className="carousel-item w-full">
                        <img
                            src="https://images.pexels.com/photos/3756502/pexels-photo-3756502.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                            className="w-full h-120"
                            alt="carousel 3"
                        />
                    </div>
                    <div id="item4" className="carousel-item w-full">
                        <img
                            src="https://images.pexels.com/photos/3758005/pexels-photo-3758005.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                            className="w-full h-120"
                            alt="carousel 4"
                        />
                    </div>
                </div>
                <div className="flex w-full justify-center gap-2 py-2">
                    <a href="#item1" className="btn btn-xs">1</a>
                    <a href="#item2" className="btn btn-xs">2</a>
                    <a href="#item3" className="btn btn-xs">3</a>
                    <a href="#item4" className="btn btn-xs">4</a>
                </div>
            </div>

            {/* Top 6 most expensive foods */}
            <div className='text-4xl font-bold text-center mt-4'>
            <h2>Several Types of Foods Here</h2>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4 mt-4'>
                {
                    topPricedFoods.map(food => (
                        <FoodCard key={food._id} food={food} />
                    ))
                }
            </div>

            <div>
                <Hero />
            </div>
            <div>
                <ExtraSection />
            </div>
        </div>
    );
};

export default Home;