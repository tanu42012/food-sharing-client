


const SingleFood = ({ food }) => {
    // const requestPromise=use(myRequestPromise);
    
    console.log(food);
    const { location,
        userEmail, date, foodImage, requestDate, userName } = food;
    return (
        <div className="card bg-base-100 w-96 shadow-sm ">
            <figure>
                <img
                    src={foodImage}
                    alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">Donar Name : {userName}</h2>
                <h2 className="card-title">User Email : { userEmail}</h2>
                     
                <h2 className="card-title">Pickup Location :   {location}</h2>
                   

                <h2 className="card-title">Request Date :  {requestDate}</h2>
                <h2 className="card-title">Expire Date : {date}</h2>

                
            </div>
        </div>
    );
};

export default SingleFood;