import {
    createBrowserRouter,
    
  } from "react-router";
import RootLayout from "../pages/Home/Layouts/RootLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";
import AddFood from "../pages/Add Food/AddFood";
import ManageFood from "../pages/ManageFood/ManageFood";
import AvailableFood from "../pages/AvailableFood/AvailableFood";
import MyFood from "../pages/myFood/MyFood";
import PrivateRoute from "../provider/PrivateRoute";
import SingleFood from "../pages/AvailableFood/SingleFood";
import SingleFoodDetails from "../pages/AvailableFood/SingleFoodDetails";
import UpdateFood from "../pages/AvailableFood/UpdateFood";
import Loading from "../pages/AvailableFood/Loading";


  const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children:[
         
        {
            index: true,
            loader:()=>fetch('https://food-website-server-two.vercel.app/add-food'),
            Component:Home,
            hydrateFallbackElement:<Loading></Loading>
        },
        {
          path:'/addFood',
          element:
           <PrivateRoute>
            <AddFood></AddFood>

          // </PrivateRoute>,
        },
        {
          path:'/manageFood',
          element:
          <PrivateRoute>
            <ManageFood></ManageFood>
           </PrivateRoute>,
          loader:()=>fetch('https://food-website-server-two.vercel.app/add-food'),
          hydrateFallbackElement:<Loading></Loading>


        },
        {
          path:'/availableFood',
          Component:AvailableFood,
          loader:()=>fetch('https://food-website-server-two.vercel.app/add-food'),
          hydrateFallbackElement:<Loading></Loading>

        
        },
        {
          path:'/singleFood/:id',
          element:
           <PrivateRoute>
            <SingleFood></SingleFood>

           </PrivateRoute>,
          loader:()=>fetch("https://food-website-server-two.vercel.app/add-food"),
          hydrateFallbackElement:<Loading></Loading>

        },
        {
          path:'/singleFoodDetails/:id',
          element: <SingleFoodDetails></SingleFoodDetails>,
          loader:()=>fetch("https://food-website-server-two.vercel.app/add-food"),
          hydrateFallbackElement:<Loading></Loading>

        },
        {
          path:'/myFood',
         element: 
         <PrivateRoute>
          
          <MyFood></MyFood>
        </PrivateRoute>,
        loader:()=>fetch("https://food-website-server-two.vercel.app/request-food"),
        hydrateFallbackElement:<Loading></Loading>
      
        }
,
        {
            path:'/register',
            Component:Register,
        },
        {
            path:'/login',
            Component:Login,
        },
        {
          path:'/update/:id',
          element: <UpdateFood></UpdateFood>,
          loader:({params})=>fetch(`https://food-website-server-two.vercel.app/add-food/${params.id}`),
          hydrateFallbackElement:<Loading></Loading>




        }
      ]

    },
  ]);

export default router;