

import { useLoaderData } from 'react-router';
import SingleFood from './SingleFood';
import { myRequestPromise } from '../../api/requestFoodApi';
import { use } from 'react';
import { AuthContext } from '../../provider/AuthProvider';
import RequestFood from './RequestFood';



const MyFood = () => {
    const requestFood=useLoaderData();
    const {user}=use(AuthContext);
    console.log('token in context', user.accessToken);
    
  
    console.log(requestFood);
    return (
        <div>
            <div>
                <h2 className='text-3xl font-bold text-center mt-6 mb-4'>My All Food Request Here</h2>
            </div>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 mt-6 mx-auto justify-center text-center gap-6 px-6'>
            {
               requestFood.map(food=><SingleFood
                myRequestPromise={myRequestPromise(user.email,user.accessToken)}
                
                 key={food._id} food={food}></SingleFood>)
            }

        </div>
        {/* <div>
            <RequestFood
             myRequestPromise={ myRequestPromise(user.email,user.accessToken)}
             ></RequestFood>
        </div> */}
        

        </div>
    );
};

export default MyFood;