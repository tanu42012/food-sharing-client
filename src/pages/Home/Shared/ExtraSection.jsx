import React from 'react';

const ExtraSection = () => {
    return (
        <div
            className="hero min-h-screen"
            style={{
                backgroundImage:
                    "url(https://images.pexels.com/photos/5591206/pexels-photo-5591206.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)",
            }}
        >
            <div className="hero-overlay"></div>
            <div className="hero-content text-neutral-content text-center">
                <div className="max-w-md mb-12">
                    <h1 className="mb-15 text-5xl font-bold">Food Enjoy</h1>
                    <p className="mb-15 text-md">
                    Food-related enjoyment encompasses the pleasure experienced through eating, which involves sensory experiences, emotional connections, and cultural associations. It's more than just satisfying hunger; it's a multi-sensory journey that can evoke joy, comfort, nostalgia, excitement, and even love. 
                    </p>
                    
                </div>
            </div>
        </div>
    );
};

export default ExtraSection;