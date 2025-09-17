import React, { useEffect} from 'react'
import SideBar from '../SideBar'
import Breadcrum from '../../../Components/Breadcrum'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';

import $, { get } from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { getProduct, deleteProduct } from "../../../Redux/ActionCreators/ProductActionCreators"


export default function AdminProduct() {
    let dispatch = useDispatch()
    let ProductStateData = useSelector(state => state.ProductStateData)

    async function deleteRecord(id) {
        if (window.confirm("Are You Sure To Delete This item")) {
           dispatch(deleteProduct({id:id}))
            getAPIData()
        }
    }
    function getAPIData() {
        dispatch(getProduct())
        if (ProductStateData.length) {
            var time = setTimeout(() => {
                $(`#myTable`).DataTable()
            }, 3000)
            return time
        }
    }

    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
    }, [ProductStateData.length])

    return (
        <>
            <Breadcrum title="Admin" />
            <div className='container-fluid'>
                <div className='row my-3 '>
                    <div className='col-md-3'>
                        <SideBar />
                    </div>
                    <div className='col-md-9'>
                        <h5 className='w-100 text-light text-center p-2 bg-primary'>AdminProduct <Link to="/admin/product/create"><i className='fa fa-plus float-end text-light'>Add Product</i></Link></h5>
                        <div className="table-responsive">
                            <table id='myTable' className='table table-bodered table-striped table-hover'>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Main Category</th>
                                        <th>Sub Category</th>
                                        <th>Brand</th>
                                        <th>Color</th>
                                        <th>Size</th>
                                        <th>Base Price</th>
                                        <th>Discount</th>
                                        <th>Final Price</th>
                                        <th>Stock</th>
                                        <th>Stock Quantity</th>
                                        <th>Pic</th>
                                        <th>Active</th>
                                        <th>Edit</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        ProductStateData.map(item => {
                                            return <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>{item.maincategory}</td>
                                                <td>{item.subcategory}</td>
                                                <td>{item.brand}</td>
                                                <td>{item.color}</td>
                                                <td>{item.size}</td>
                                                <td>&#8377;{item.basePrice}</td>
                                                <td>{item.discount}%</td>
                                                <td>&#8377;{item.finalPrice}</td>
                                                <td>{item.stock?"Yes":"No"}</td>
                                                <td>{item.stockQuantity}</td>
                                                <td>
                                                   <div className="product-img-table">
                                                {
                                                item.pic.map((pic,map)=>{
                                                   return <Link to={`${process.env.REACT_APP_BACKEND_SERVER}${pic}`} target='_blank'>
                                                                <img src={`${process.env.REACT_APP_BACKEND_SERVER}${pic}`} className='m-1' height={80} width={80} alt='' />
                                                            </Link>
                                                })
                                                }
                                                   </div>
                                                </td>
                                                <td>{item.active ? "yes" : "No"}</td>
                                                <td><Link to={`/admin/product/update/${item.id}`} className='btn btn-primary'><i className='fa fa-edit'></i></Link></td>
                                                <td><button className='btn btn-danger' onClick={() => deleteRecord(item.id)}><i className='fa fa-trash'></i></button></td>
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
