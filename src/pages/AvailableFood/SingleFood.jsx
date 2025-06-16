import { useParams, NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

const SingleFood = () => {
    const { id } = useParams();
    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://food-website-server-two.vercel.app/add-food')
            .then(res => res.json())
            .then(data => {
                const matchedFood = data.find(food => food._id === id);
                setFood(matchedFood);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching food:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!food) return <p>Food not found</p>;

    const { foodName, foodImage, quantity, location, date, notes } = food;

    return (

        <div className="card bg-base-100 w-96 shadow-sm  mx-auto mt-6">
            <h2 className='text-2xl font-bold text-center mt-2' >Food Details</h2>
            <figure>
                <img
                    src={foodImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Food Name :
                    {foodName}</h2>
                <h2 className="card-title">Quantity : {quantity}</h2>
                <h2 className="card-title">Location : {location}</h2>
              

                <div className="card-actions justify-end">
                    <NavLink to={`/singleFoodDetails/${food._id}`} className="btn btn-primary">Request</NavLink>
                </div>
            </div>
        </div>
    );
};

export default SingleFood;