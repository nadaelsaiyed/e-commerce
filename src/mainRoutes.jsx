import { Routes, Route } from "react-router-dom";
import Home from "./components/home/componentPages/home"
import About from "./components/about/about"
import Contact from "./components/contact/contact"
import NavBar from "./components/navbar/navbar";
import Footer from "./components/footer/footer";
import ProductDetails from "./components/home/componentPages/productDetail";
import Product from "./components/home/componentPages/product";
import { useNavigate } from "react-router-dom"
import { useEffect } from "react";
function MainRoutes (){
    const navigate = useNavigate()
    useEffect(() => {
        let isLoggedIn = localStorage.getItem("isLoggedIn")
        if (isLoggedIn !== "true") {
            navigate("/login")
        }
    }, [navigate])
    return (
        <>
            <NavBar />
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/product" element={<Product />} />
                <Route path="/ProductDetails/:id" element={<ProductDetails />} />
            </Routes>
            <Footer />
        </>
      );
}
export default MainRoutes