import { createBrowserRouter, RouterProvider } from "react-router-dom";
import First from "./pages/first";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import Home from './pages/Home';
import SingleProduct from './pages/SingleProduct';
import  CartProvider  from "./Contexts/CartProvider";

const routes = createBrowserRouter(
  [
    {
      path: '/',
      element: <First />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "/about",
          element:<About />
        },
        {
          path: "/cart",
          element: <Cart />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/product/:id",
          element: <SingleProduct />
        },
        {
          path: "/login",
          element: <Login />
        }
      ]
    }
  ]
)


const App = () => {
  return (
    <CartProvider >
      <RouterProvider router={routes} />
    </CartProvider>
  );
}

export default App;
