import React from 'react'
import { Link } from 'react-router-dom'

export default function SideBar() {
    return (
        <div className="list-group">
            <Link to="/Admin" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-home fs-4'> </i>
                <span className='float-end'>Home</span>
            </Link>

            <Link to="/Admin/Maincategory" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-list fs-4'> </i>
                <span className='float-end'>Maincategory</span>
            </Link>

            <Link to="/Admin/Subcategory" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-list fs-4'> </i>
                <span className='float-end'>Subcategory</span>
            </Link>

            <Link to="/Admin/brand" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-list fs-4'> </i>
                <span className='float-end'>Brand</span>
            </Link>

            <Link to="/Admin/Product" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-list fs-4'> </i>
                <span className='float-end'>Product</span>
            </Link>

            <Link to="/Admin/Testimonial" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-star fs-4'> </i>
                <span className='float-end'>Testimonial</span>
            </Link>

            <Link to="/Admin/user" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-users fs-4'> </i>
                <span className='float-end'>User</span>
            </Link>

            <Link to="/Admin/Newslwtters" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-envelope fs-4'> </i>
                <span className='float-end'>Newslwtters</span>
            </Link>

            <Link to="/Admin/Contactus" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-phone fs-4'> </i>
                <span className='float-end'>Contactus</span>
            </Link>

            <Link to="/Admin/Checkouts" className="list-group-item list-group-item-action active mb-1" aria-current="true">
                <i className='fa fa-shopping-bag fs-4'> </i>
                <span className='float-end'>Checkouts</span>
            </Link>

        </div>
    )
}
