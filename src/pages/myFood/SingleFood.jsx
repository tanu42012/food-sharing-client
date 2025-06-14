import React from 'react';

const SingleFood = ({ food }) => {
    console.log(food);
    const { location, date, foodImage, requestDate, userName } = food;
    return (
        <div className="card bg-base-100 w-96 shadow-sm ">
            <figure>
                <img
                    src={foodImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Donar Name : {userName}</h2>
                     
                <h2 className="card-title">Pickup Location :   {location}</h2>
                   

                <h2 className="card-title">Request Date :  {requestDate}</h2>
                <h2 className="card-title">Expire Date : {date}</h2>

                {/* <div className="card-actions justify-end">
                <NavLink to={`/singleFood/${food._id}`} className="btn btn-primary  rounded-xl">Details</NavLink>
            </div> */}
            </div>
        </div>
    );
};

export default SingleFood;