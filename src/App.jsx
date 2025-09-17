import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturesPage from './Pages/FeaturesPage'
import TestimonialPage from './Pages/TestimonialPage'
import ContactUsPage from './Pages/ContactUsPage'
import Adminhome from './Pages/Admin/Adminhome'


import AdminMainCategory from './Pages/Admin/Maincategory/AdminMainCategory'
import AdminCreateMainCategory from './Pages/Admin/Maincategory/AdminCreateMainCategory'
import AdminUpdateMainCategory from './Pages/Admin/Maincategory/AdminUpdateMainCategory'

import AdminSubCategory from './Pages/Admin/Subcategory/AdminSubCategory'
import AdminCreateSubCategory from './Pages/Admin/Subcategory/AdminCreateSubCategory'
import AdminUpdateSubCategory from './Pages/Admin/Subcategory/AdminUpdateSubCategory'

import AdminBrand from './Pages/Admin/Brand/AdminBrand'
import AdminCreateBrand from './Pages/Admin/Brand/AdminCreateBrand'
import AdminUpdateBrand from './Pages/Admin/Brand/AdminUpdateBrand'

import AdminProduct from './Pages/Admin/Product/AdminProduct'
import AdminCreateProduct from './Pages/Admin/Product/AdminCreateProduct'
import AdminUpdateProduct from './Pages/Admin/Product/AdminUpdateProduct'

import AdminTestimonial from './Pages/Admin/Testimonial/AdminTestimonial'
import AdminCreateTestimonial from './Pages/Admin/Testimonial/AdminCreateTestimonial'
import AdminUpdateTestimonial from './Pages/Admin/Testimonial/AdminUpdateTestimonial'


export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path='' element={<HomePage />} />
                <Route path='/about' element={<AboutPage />} />
                <Route path='/shop' element={<ShopPage />} />
                <Route path='/features' element={<FeaturesPage />} />
                <Route path='/testimonials' element={<TestimonialPage />} />
                <Route path='/contactus' element={<ContactUsPage />} />

                {/* AdminRoutes */}
                <Route path='/admin' element={<Adminhome />} />

                <Route path='/admin/maincategory' element={<AdminMainCategory />} />
                <Route path='/admin/maincategory/create' element={<AdminCreateMainCategory />} />
                <Route path='/admin/maincategory/update/:id' element={<AdminUpdateMainCategory />} />

                <Route path='/admin/subcategory' element={<AdminSubCategory />} />
                <Route path='/admin/subcategory/create' element={<AdminCreateSubCategory />} />
                <Route path='/admin/subcategory/update/:id' element={<AdminUpdateSubCategory />} />

                {/* BrandRoutes  */}

                <Route path='/admin/brand' element={<AdminBrand />} />
                <Route path='/admin/brand/create' element={<AdminCreateBrand />} />
                <Route path='/admin/brand/update/:id' element={<AdminUpdateBrand />} />

                {/* Product Routes  */}

                <Route path='/admin/product' element={<AdminProduct />} />
                <Route path='/admin/product/create' element={<AdminCreateProduct />} />
                <Route path='/admin/product/update/:id' element={<AdminUpdateProduct />} />

                {/* Testimonial Routes  */}

                <Route path='/admin/testimonial' element={<AdminTestimonial />} />
                <Route path='/admin/testimonial/create' element={<AdminCreateTestimonial />} />
                <Route path='/admin/testimonial/update/:id' element={<AdminUpdateTestimonial />} />

            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
