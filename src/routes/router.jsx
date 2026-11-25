import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx'

import Home from '../pages/home/Home.jsx'
import ShopPage from '../pages/shop/ShopPage.jsx'
import CategoryPage from '../pages/category/CategoryPage.jsx'

import ErrorPage from '../componennts/ErrorPage.jsx'
import Login from '../componennts/Login.jsx'
import Register from '../componennts/Register.jsx'
import SingleProduct from '../pages/shop/productDetails/SingleProduct.jsx'
import PaymentSuccess from '../componennts/PaymentSuccess.jsx'

import DashboardLayout from '../pages/dashboard/DashboardLayout.jsx'
import PrivateRoute from './PrivateRoute.jsx'

import UserDMain from '../pages/dashboard/user/dashboard/UserDMain.jsx'
import UserOrders from '../pages/dashboard/user/orders/UserOrders.jsx'
import OrderDetail from '../pages/dashboard/user/orders/OrderDetail.jsx'
import UserPayments from '../pages/dashboard/user/payments/UserPayments.jsx'
import UserReviews from '../pages/dashboard/user/reviews/UserReviews.jsx'
import UserProfile from '../pages/dashboard/user/profile/UserProfile.jsx'

import AdminDMain from '../pages/dashboard/admin/dashboard/AdminDMain.jsx'
import ManageUsers from '../pages/dashboard/admin/users/ManageUsers.jsx'
import ManageOrders from '../pages/dashboard/admin/orders/ManageOrders.jsx'
import AddProduct from '../pages/dashboard/admin/addProduct/AddProduct.jsx'
import ManageProducts from '../pages/dashboard/admin/manageProduct/ManageProducts.jsx'
import { UpdateProduct } from '../pages/dashboard/admin/manageProduct/UpdateProduct.jsx'

import About from '../pages/about/About.jsx'
import Blog from '../pages/blog/Blog.jsx'
import PrivacyPolicy from '../pages/privacyPolicy/PrivacyPolicy.jsx'
import { FAQ } from '../pages/faq/FAQ.jsx'
import Pages from '../pages/Pages.jsx'
import Contact from '../componennts/Contact.jsx'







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