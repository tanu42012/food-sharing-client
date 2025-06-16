export const myRequestPromise=(email,accessToken)=>{
    return fetch(`https://food-website-server-two.vercel.app/request-food-email?email=${email}`,{
       
        headers:{
            authorization:`Bearer ${accessToken}`
        }
        
    }).then(res=>res.json());
}