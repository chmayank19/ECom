import React, { useEffect} from 'react'
import SideBar from '../SideBar'
import Breadcrum from '../../../Components/Breadcrum'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';

import $, { get } from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { getBrand, deleteBrand } from "../../../Redux/ActionCreators/BrandActionCreators"


export default function AdminBrand() {
    let dispatch = useDispatch()
    let BrandStateData = useSelector(state => state.BrandStateData)

    async function deleteRecord(id) {
        if (window.confirm("Are You Sure To Delete This item")) {
           dispatch(deleteBrand({id:id}))
            getAPIData()
        }
    }
    function getAPIData() {
        dispatch(getBrand())
        if (BrandStateData.length) {
            var time = setTimeout(() => {
                $(`#myTable`).DataTable()
            }, 3000)
            return time
        }
    }

    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
    }, [BrandStateData.length])

    return (
        <>
            <Breadcrum title="Admin" />
            <div className='container-fluid'>
                <div className='row my-3 '>
                    <div className='col-md-3'>
                        <SideBar />
                    </div>
                    <div className='col-md-9'>
                        <h5 className='w-100 text-light text-center p-2 bg-primary'>AdminBrand <Link to="/admin/brand/create"><i className='fa fa-plus float-end text-light'></i></Link></h5>
                        <div className="table-responsive">
                            <table id='myTable' className='table table-bodered table-striped table-hover'>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Pic</th>
                                        <th>Active</th>
                                        <th>Edit</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        BrandStateData.map(item => {
                                            return <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>
                                                    <Link to={`${process.env.REACT_APP_BACKEND_SERVER}${item.pic}`} target='_blank'>
                                                        <img src={`${process.env.REACT_APP_BACKEND_SERVER}${item.pic}`} height={80} width={80} alt='' />
                                                    </Link>
                                                </td>
                                                <td>{item.active ? "yes" : "No"}</td>
                                                <td><Link to={`/admin/brand/update/${item.id}`} className='btn btn-primary'><i className='fa fa-edit'></i></Link></td>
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
