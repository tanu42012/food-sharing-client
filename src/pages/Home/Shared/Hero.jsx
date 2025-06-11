import React from 'react';

const Hero = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <img
                    src="https://images.pexels.com/photos/20475945/pexels-photo-20475945/free-photo-of-people-on-dinner-during-ramadan.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    className="max-w-sm rounded-lg shadow-2xl"
                />
                <div>
                    <h1 className="text-5xl font-bold">Food Description!</h1>
                    <p className="py-6  text-2xl">
                    A website that facilitates food sharing, such as Foodgawker, Yummly, or Foodsharing.de, connects individuals and businesses with surplus food, allowing them to redistribute it to those in need or share it within a community. These platforms often use online databases or apps to list surplus food, enabling users to request and pick it up. This approach helps reduce food waste and promotes sustainable food practices. 
                    </p>
                    
                </div>
            </div>
        </div>

    );
};

export default Hero;