import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import avatarImg from "../assets/avatar.png"
import { useLogoutUserMutation } from '../redux/features/auth/authApi'
import { logout } from '../redux/features/auth/authSlice'
import CartModal from '../pages/shop/CartModal'


const Navbar = () => {

    const products = useSelector((state) => state.cart.products)
    const { user } = useSelector((state) => state.auth)


    const dispatch = useDispatch()
    const navigate = useNavigate()


    // local States
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [isDropDrownOpen, setIsDropDrownOpen] = useState(false)
    const [isPagesDropdownOpen, setIsPagesDropdownOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [searchText, setSearchText] = useState("")



    // handle cart toggle
    const handleCartToggle = () => {
        setIsCartOpen(!isCartOpen)
    }

    // dropdown navigation

    const handleDropDownToogle = () => {
        setIsDropDrownOpen(!isDropDrownOpen)
    }

 const PagesDropdownMenu = [
  { label: "Pages", path: "/pages" },
  { label: "About Us", path: "/pages/aboutUs" },
  { label: "FAQ", path: "/pages/faq" },
  { label: "Blog", path: "/pages/blog" },
  { label: "Privacy Policy", path: "/pages/privacyPolicy" }
];
    const userDropdownMenu = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Profile", path: "/dashboard/profile" },
        { label: "Payments", path: "/dashboard/payments" },
        { label: "Orders", path: "/dashboard/orders" },
    ]

    const adminDropdownMenu = [
        { label: "Dashboard", path: "/dashboard/admin" },
        { label: "Manage Items", path: "/dashboard/manage-products" },
        { label: "All Orders", path: "/dashboard/manage-orders" },
        { label: "Add Product", path: "/dashboard/add-products" },
    ]

    //    role base dropdown show
    const dropdownMenues = user?.role === "admin" ? [...adminDropdownMenu] : [...userDropdownMenu]

    // Handle Search
    const handleSearch = (e) => {
        e.preventDefault()

        if (!searchText.trim()) return

        navigate(`/search?q=${encodeURIComponent(searchText.trim())}`)

        setSearchText("")
        setIsSearchOpen(false)
    }

    // logout Mutation
    const [logoutUser] = useLogoutUserMutation();

    const handleLogout = async () => {
        try {
            await logoutUser().unwrap()
            dispatch(logout())
            alert("Logged Out Successfully!")
            navigate("/")
        } catch (error) {
            console.log("Error logging out", error)
        }
    }
    return (
        <header className='fixed-nav-bar w-nav shadow-lg bg-yellow-100/2 rounded-sm'>
            <nav>
                <ul className='nav__links'>
                    <li className='link'><NavLink className={({ isActive, isPending }) =>
                        isActive ? "active" : ""
                    } to="/">Home</NavLink></li>

                    <li className='link'><NavLink className={({ isActive, isPending }) =>
                        isActive ? "active" : ""
                    } to="/shop">Shop</NavLink></li>
                    <li className="link relative">
                        <button
                            onClick={() => setIsPagesDropdownOpen(!isPagesDropdownOpen)}
                            className="flex items-center gap-1"
                        >
                            Pages
                            <i className="ri-arrow-down-s-line"></i>
                        </button>

                        {isPagesDropdownOpen && (
                            <ul className="absolute left-0 top-full mt-2 w-48 bg-white shadow-lg rounded-md z-50">

                                {PagesDropdownMenu.map((item, index) => (
                                    <li key={index}>
                                        <NavLink
                                            to={item.path}
                                            onClick={() => setIsPagesDropdownOpen(false)}
                                            className={({ isActive }) =>
                                                `block px-4 py-2 hover:bg-gray-100 ${isActive ? "text-primary font-medium" : ""
                                                }`
                                            }
                                        >
                                            {item.label}
                                        </NavLink>
                                    </li>
                                ))}

                            </ul>
                        )}
                    </li>
                    <li className='link'><NavLink className={({ isActive, isPending }) =>
                        isActive ? "active" : ""
                    } to="/contact">Contact</NavLink></li>
                </ul>
                <div className='nav__logo'>
                    <Link to='/'>Lebaba<span className="text-primary">.</span></Link>
                </div>
                <div className='nav__icons relative'>
                    <span><Link to='/search'><i className='ri-search-line'></i></Link></span>
                    <span>
                        <button
                            type="button"
                            onClick={handleCartToggle}
                            className='hover:text-primary'>
                            <i className='ri-shopping-bag-line'></i>
                            <sup className='text-sm inline-block px-1.5 text-white size-5 rounded-full bg-primary text-center'>
                                {products.length}
                            </sup>
                        </button>
                    </span>

                    <span>
                        {
                            user ? <>
                                <img
                                    onClick={handleDropDownToogle}
                                    src={user?.profileImage || avatarImg} alt="" className='size-6 rounded-full cursor-pointer' />

                                {
                                    isDropDrownOpen && (
                                        <div
                                            className='absolute right-0 mt-1 p-4 w-48 bg-white border-gray-200 rounded-lg shadow-lg z-50'>
                                            <ul className='font-medium space-y-4 p-2'>
                                                {
                                                    dropdownMenues.map((menu, index) => (
                                                        <li key={index}>
                                                            <Link
                                                                className='dropdown-items'
                                                                onClick={() => handleDropDownToogle(false)}
                                                                to={menu.path}>
                                                                {menu.label}
                                                            </Link>
                                                        </li>
                                                    ))
                                                }
                                                <li>
                                                    <Link
                                                        className='dropdown-items'
                                                        onClick={handleLogout}>Logout</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    )
                                }

                            </> : <Link to="/login">
                                <i className="ri-user-line  rounded-full cursor-pointer"></i>
                            </Link>
                        }

                    </span>
                </div>

            </nav>


            {/* Search Input Section */}
            {isSearchOpen && (

                <div className='absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 p-5 z-40'>

                    <form
                        onSubmit={handleSearch}
                        className='max-w-2xl mx-auto flex items-center gap-3'
                    >

                        <input
                            type="search"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder="Search your favorite products..."
                            className='flex-1 border border-gray-300 rounded-md px-4 py-3 outline-none focus:border-primary'
                            autoFocus
                        />

                        <button
                            type="submit"
                            className='bg-primary text-white px-6 py-3 rounded-md hover:opacity-90'
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsSearchOpen(false)}
                            className='text-xl hover:text-primary'
                        >
                            <i className="ri-close-line"></i>
                        </button>

                    </form>

                </div>

            )}


            {/* cart model */}
            {
                isCartOpen && <CartModal products={products} isOpen={isCartOpen} onClose={handleCartToggle} />
            }
        </header>
    )
}

export default Navbar