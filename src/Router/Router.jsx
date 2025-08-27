import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../Pages/Home/Home/Home";
import Login from "../Pages/Authentication/Login/Login";
import Register from "../Pages/Authentication/Register/Register";
import CoverageArea from "../Pages/CoverageArea/CoverageArea";
import AddParcel from "../Pages/AddParcel/AddParcel";
import PrivateRoute from "../Routes/PrivateRoute";
import AuthLayout from "../layouts/AuthLayout";
import DashBoardLayout from "../layouts/DashBoardLayout";
import MyParcels from "../Pages/Dashoboard/MyParcels/MyParcels";
import Payment from "../Pages/Dashoboard/Payment/Payment";
import PaymentHistory from "../Pages/Dashoboard/PaymentHistory/PaymentHistory";
import BeARider from "../Pages/Dashoboard/Be A Rider/BeARider";
import PendingRiders from "../Pages/Dashoboard/PendingRider/PendingRiders";
import ActiveRiders from "../Pages/ActiveRider/ActiveRiders";
import MakeAdmin from "../Pages/Dashoboard/MakeAdmin/MakeAdmin";
import AdminRoute from "../Routes/AdminRoutes";
import Forbidden from "../Pages/Forbidden/Forbidden";
import AssignRider from "../Pages/Dashoboard/AssignRider/AssignRider";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "coverage",
        Component: CoverageArea,
        loader: () => fetch("/warehouses.json"),
      },
      {
        path: "add-parcel",
        element: (
          <PrivateRoute>
            <AddParcel></AddParcel>
          </PrivateRoute>
        ),
        loader: () => fetch("/warehouses.json"),
      }, 
       {
        path: 'forbidden',
        Component: Forbidden
      },
      {
        path: "be-a-rider",
        Component: BeARider,
        loader: () => fetch("/warehouses.json"),
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashBoardLayout></DashBoardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        path: "my-parcels",
        Component: MyParcels,
      },
      {
        path: "payment/:id",
        Component: Payment,
      },
      {
        path: "payment-history",
        Component: PaymentHistory,
      },
      {
        path: "pending-riders",
        Component: PendingRiders,
      },
      {
        path: "active-riders",
        Component: ActiveRiders,
      },
      {
        path:'make-admin',
        element:<AdminRoute>
          <MakeAdmin></MakeAdmin>
        </AdminRoute>
      },
      {
        path:'assign-rider',
        element:<AdminRoute>
          <AssignRider></AssignRider>
        </AdminRoute>
      }
    ],
  },
]);
