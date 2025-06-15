import React, { use } from 'react';

const RequestFood = ({ myRequestPromise}) => {
    const foods=use(myRequestPromise);
    return (
        <div>
            <h2>request food :{foods.length}</h2>
        </div>
    );
};

export default RequestFood;