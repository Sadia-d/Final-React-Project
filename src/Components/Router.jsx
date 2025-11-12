import { createBrowserRouter } from "react-router";
import RootLAyout from "../LayOut/RootLAyout";
import Home from "./Home";

export const router = createBrowserRouter([
    {
        path:'/',
        element:<RootLAyout> </RootLAyout>,
        children:[
            {
                index:true,
                element:<Home></Home>,
                loader: () => fetch('/data.json')
            }
        ]
    }
])