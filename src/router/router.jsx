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


  const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout,
      children:[
        {
            index: true,
            loader:()=>fetch('http://localhost:3000/add-food'),
            Component:Home,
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
          loader:()=>fetch('http://localhost:3000/add-food'),


        },
        {
          path:'/availableFood',
          Component:AvailableFood,
          loader:()=>fetch('http://localhost:3000/add-food'),

        
        },
        {
          path:'/singleFood/:id',
          element:
           <PrivateRoute>
            <SingleFood></SingleFood>

           </PrivateRoute>,
          loader:()=>fetch("http://localhost:3000/add-food"),

        },
        {
          path:'/singleFoodDetails/:id',
          element: <SingleFoodDetails></SingleFoodDetails>,
          loader:()=>fetch("http://localhost:3000/add-food"),

        },
        {
          path:'/myFood',
         element: 
         <PrivateRoute>
          
          <MyFood></MyFood>
        </PrivateRoute>,
        loader:()=>fetch("http://localhost:3000/request-food"),
      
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
          loader:({params})=>fetch(`http://localhost:3000/add-food/${params.id}`),




        }
      ]

    },
  ]);

export default router;