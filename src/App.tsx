import { RouterProvider, createBrowserRouter } from "react-router-dom";

import Home from "./ui/Home";

import Menu from "./features/menu/Menu";
import { loader as menuLoader } from "./features/menu/Menu.loader";
import Cart from "./features/cart/Cart";
import Order from "./features/order/Order";
import { loader as orderLoader } from "./features/order/Order.loader";
import CreateOrder from "./features/order/CreateOrder";
import { action as createOrderAction } from "./features/order/CreateOrder.action";
import { loader as createOrderLoader } from "./features/order/CreateOrder.loader";
import { action as updateOrderAction } from "./features/order/UpdateOrder.action";
import AppLayout from "./ui/AppLayout";
import Error from "./ui/Error";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,

    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: menuLoader,
        errorElement: <Error />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: createOrderAction,
        loader: createOrderLoader,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: orderLoader,
        errorElement: <Error />,
        action: updateOrderAction,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
