import React, { useEffect} from 'react'
import SideBar from '../SideBar'
import Breadcrum from '../../../Components/Breadcrum'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';

import $, { get } from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css'
import { getTestimonial, deleteTestimonial } from "../../../Redux/ActionCreators/TestimonialActionCreators"


export default function AdminTestimonial() {
    let dispatch = useDispatch()
    let TestimonialStateData = useSelector(state => state.TestimonialStateData)

    async function deleteRecord(id) {
        if (window.confirm("Are You Sure To Delete This item")) {
           dispatch(deleteTestimonial({id:id}))
            getAPIData()
        }
    }
    function getAPIData() {
        dispatch(getTestimonial())
        if (TestimonialStateData.length) {
            var time = setTimeout(() => {
                $(`#myTable`).DataTable()
            }, 3000)
            return time
        }
    }

    useEffect(() => {
        let time = getAPIData()
        return () => clearTimeout(time)
    }, [TestimonialStateData.length])

    return (
        <>
            <Breadcrum title="Admin" />
            <div className='container-fluid'>
                <div className='row my-3 '>
                    <div className='col-md-3'>
                        <SideBar />
                    </div>
                    <div className='col-md-9'>
                        <h5 className='w-100 text-light text-center p-2 bg-primary'>AdminTestimonial <Link to="/admin/testimonial/create"><i className='fa fa-plus float-end text-light'></i></Link></h5>
                        <div className="table-responsive">
                            <table id='myTable' className='table table-bodered table-striped table-hover'>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Name</th>
                                        <th>Pic</th>
                                        <th>Message</th>
                                        <th>Active</th>
                                        <th>Edit</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        TestimonialStateData.map(item => {
                                            return <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.name}</td>
                                                <td>
                                                    <Link to={`${process.env.REACT_APP_BACKEND_SERVER}${item.pic}`} target='_blank'>
                                                        <img src={`${process.env.REACT_APP_BACKEND_SERVER}${item.pic}`} height={80} width={80} alt='' />
                                                    </Link>
                                                </td>
                                                <td>
                                                    <div className='testimonial-message'>
                                                        {item.message}
                                                    </div>
                                                </td>
                                                <td>{item.active ? "yes" : "No"}</td>
                                                <td><Link to={`/admin/testimonial/update/${item.id}`} className='btn btn-primary'><i className='fa fa-edit'></i></Link></td>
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
