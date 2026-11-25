import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import Home from '../pages/home/Home.jsx';
import ShopPage from '../pages/shop/ShopPage';
import CategoryPage from '../pages/category/CategoryPage';
import ErrorPage from '../componennts/ErrorPage';
import Login from '../componennts/Login';
import Register from '../componennts/Register';
import SingleProduct from '../pages/shop/productDetails/SingleProduct';
import PaymentSuccess from '../componennts/PaymentSuccess';
import DashboardLayout from '../pages/dashboard/DashboardLayout';
import PrivateRoute from './PrivateRoute';
import UserDMain from '../pages/dashboard/user/dashboard/UserDMain';
import UserOrders from '../pages/dashboard/user/orders/UserOrders.jsx';
import OrderDetail from '../pages/dashboard/user/orders/OrderDetail';
import UserPayments from '../pages/dashboard/user/payments/UserPayments';
import UserReviews from '../pages/dashboard/user/reviews/UserReviews';
import UserProfile from '../pages/dashboard/user/profile/UserProfile';
import AdminDMain from '../pages/dashboard/admin/dashboard/AdminDMain';
import ManageUsers from '../pages/dashboard/admin/users/ManageUsers'
import ManageOrders from '../pages/dashboard/admin/orders/ManageOrders';
import AddProduct from '../pages/dashboard/admin/addProduct/AddProduct';
import ManageProducts from '../pages/dashboard/admin/manageProduct/ManageProducts';
import { UpdateProduct } from '../pages/dashboard/admin/manageProduct/UpdateProduct';
import About from '../pages/about/About';
import Blog from '../pages/blog/Blog';
import PrivacyPolicy from '../pages/privacyPolicy/PrivacyPolicy.jsx';
import { FAQ } from '../pages/faq/FAQ.jsx';
import Pages from '../pages/Pages';
import Contact from '../componennts/Contact';







const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,

    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/shop',
        element: <ShopPage />
      },
    
{
  path: '/pages',
  element: <Pages/>
},
{
  path: '/pages/aboutUs',
  element: <About />
},
{
  path: '/pages/faq',
  element: <FAQ/>
},
{
  path: '/pages/blog',
  element: <Blog/>
},

{
  path: '/pages/privacyPolicy',
  element: <PrivacyPolicy/>
},
{
    path: "/contact",
    element: <Contact/>
},

      {
        path: "/shop/:id",
        element: <SingleProduct />
      },
      {
        path: '/categories/:categoryName',
        element: <CategoryPage />

      },
      {
        path: '/success',
        element: <PaymentSuccess />
      },
      {
        path: "/orders/:orderId",
        element: <OrderDetail />
      }
    ]
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/dashboard",  // parents
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [

      // user routes
      {
        path: "",
        element: <UserDMain />
      },
      {
        path: "orders",  //relative path
        element: <UserOrders />
      },

      // relative routes
      {
        path: "payments", //relative path
        element: <UserPayments />
      },
      {
        path: "profile",
        element: <UserProfile />
      },
      {
        path: "reviews",
        element: <UserReviews />
      },

      // admin routes
      {
        path: "admin",
        element: <PrivateRoute role="admin"><AdminDMain /></PrivateRoute>

      },
      {
        path: "add-products",
        element: <PrivateRoute role="admin"><AddProduct /></PrivateRoute>
      },
      {
        path: "manage-products",
        element: <PrivateRoute role="admin"><ManageProducts /></PrivateRoute>
      },
      {
        path: "update-product/:id",
        element: <PrivateRoute role="admin"><UpdateProduct /></PrivateRoute>
      },
      {
        path: "manage-orders",
        element: <PrivateRoute role="admin"><ManageOrders /></PrivateRoute>
      },
      {
        path: "users",
        element: <PrivateRoute role="admin"><ManageUsers /></PrivateRoute>
      },
    ]
  }
]);

export default router