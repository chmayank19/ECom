import React, { useEffect, useState } from 'react'
import SideBar from '../SideBar'
import Breadcrum from '../../../Components/Breadcrum'
import { Link, useNavigate, useParams } from 'react-router-dom'

import FormValidator from '../../../validators/Formvalidator'
import ImageValidator from '../../../validators/ImageValidator'
import { useDispatch, useSelector } from 'react-redux'
import { getTestimonial, updateTestimonial } from '../../../Redux/ActionCreators/TestimonialActionCreators'

export default function AdminUpdateTestimonial() {
    let { id } = useParams()

    let [data, setData] = useState({
        name: "",
        message:"",
        pic: "",
        active: true
    });
    let [errorMessage, setErrorMessage] = useState({
        name: "",
        message:"",
        pic: ""
    });

    let [show, setShow] = useState(false)
    let navigate = useNavigate()
    let TestimonialStateData = useSelector(state => state.TestimonialStateData)
    let dispatch = useDispatch()


    function getInputData(e) {
        var name = e.target.name
        var value = e.target.files && e.target.files.length ? "testimonial/" + e.target.files[0].name : e.target.value

        setErrorMessage((old) => {
            return {
                ...old,
                [name]: e.target.files ? ImageValidator(e) : FormValidator(e)
            }
        })
        setData((old) => {
            return {
                ...old,
                [name]: name === "active" ? (value === "1" ? true : false) : value,
            }
        })
    }



    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            let item = TestimonialStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
            if (item) {
                setShow(true)
                setErrorMessage((old) => {
                    return {
                        ...old,
                        "name": 'Main Category with this name already exist'
                    }
                })
                return
            }
            dispatch(updateTestimonial({ ...data }))
            navigate("/admin/testimonial")
        }
    }

    useEffect(() => {
        dispatch(getTestimonial())
        if (TestimonialStateData.length) {
            setData(TestimonialStateData.find(x => x.id === id))
        }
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
                        <h5 className='w-100 text-light text-center p-2 bg-primary'>AdminTestimonial
                            <Link to="/admin/testimonial"><i className='fa fa-arrow-left float-end text-light'></i></Link>
                        </h5>
                        <form onSubmit={postData}>
                            <div className='mb-3'>
                                <label>Name*</label>
                                <input type='text' name='name' value={data.name} onChange={getInputData} placeholder='Testimonial Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.name ? <p className='text-danger'>Name Field Is Mendatory* </p> : null}
                            </div>
                            <div className="mb-3">
                                <lable>Message*</lable>
                                <textarea name='message'value={data.message} onChange={getInputData} className={`form-control border-3 ${show && errorMessage.message ? 'border-danger' : 'border-primary'}`} placeholder='Message' rows={5}></textarea>
                                {show && errorMessage.message ? <p className='text-danger'>Message Field Is Mendatory* </p> : null}

                            </div>
                            <div className="row">
                                <div className='col-md-6 mb-3'>
                                    <label>Pic</label>
                                    <input type='file' name='pic' onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.pic ? <p className='text-danger'>pic Field Is Mendatory* </p> : null}
                                </div>
                                <div className='col-md-6 mb-3 '>
                                    <label>Active</label>
                                    <select name='active' value={data.active ? "1" : "0"} className='form-select border-3 border-primary' onChange={getInputData}>
                                        <option value='1'>YES</option>
                                        <option value='0'>NO</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mb-3">
                                <button type='submit' className='btn btn-primary w-100'>Update</button>

                            </div>
                        </form>

                    </div>
                </div>
            </div>

        </>
    )
}
