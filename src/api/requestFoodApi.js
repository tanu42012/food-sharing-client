export const myRequestPromise=email=>{
    return fetch(`http://localhost:3000/request-food-email?email=${email}`,{
        credentials:'include'
    }).then(res=>res.json());
}