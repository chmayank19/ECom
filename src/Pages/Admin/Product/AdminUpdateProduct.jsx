import React, { useEffect, useRef, useState } from 'react'
import SideBar from '../SideBar'
import Breadcrum from '../../../Components/Breadcrum'
import { Link, useNavigate, useParams } from 'react-router-dom'

import FormValidator from '../../../validators/Formvalidator'
import ImageValidator from '../../../validators/ImageValidator'
import { useDispatch, useSelector } from 'react-redux'
import { getProduct, updateProduct } from '../../../Redux/ActionCreators/ProductActionCreators'

import { getMainCategory } from '../../../Redux/ActionCreators/MainCategoryActionCreators'
import { getSubcategory } from '../../../Redux/ActionCreators/SubcategoryActionCreators'
import { getBrand } from '../../../Redux/ActionCreators/BrandActionCreators'

let rte

export default function AdminUpdateProduct() {
    let refdiv = useRef(null)
    let { id } = useParams()

    let [data, setData] = useState({
        name: "",
        maincategory: "",
        subcategory: "",
        brand: "",
        color: "",
        size: "",
        basePrice: "",
        discount: 0,
        finalPrice: "",
        stock: true,
        stockQuantity: "",
        description: "",
        pic: [],
        active: true
    });
    let [errorMessage, setErrorMessage] = useState({
        name: "",
        color: "",
        size: "",
        basePrice: "",
        stockQuantity: "",
        description: "",
        discount: "",
        pic: ""
    });

    let [show, setShow] = useState(false)
    let navigate = useNavigate()
    let ProductStateData = useSelector(state => state.ProductStateData)
    let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
    let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let dispatch = useDispatch()


    function getInputData(e) {
        var name = e.target.name
        var value = e.target.files && e.target.files.length ? Array.from(e.target.files).map(x => "product/" + x.name) : e.target.value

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
        
        let bp = parseInt(data.basePrice)
        let d = parseInt(data.discount)
        let fp = parseInt(bp - bp * d / 100)
        let stockQuantity = parseInt(data.stockQuantity)

        let error = Object.values(errorMessage).find(x => x !== "")
        if (error)
            setShow(true)
        else {
            let item = ProductStateData.find(x => x.id !== id && x.name.toLowerCase() === data.name.toLowerCase())
            if (item) {
                setShow(true)
                setErrorMessage((old) => {
                    return {
                        ...old,
                        "name": 'Product with this name already exist'
                    }
                })
                return
            }
            dispatch(updateProduct({ 
                ...data,
                basePrice: bp,
                discount: d,
                finalPrice: fp,
                stockQuantity: stockQuantity,
                maincategory: data.maincategory ? data.maincategory : MaincategoryStateData[0].name,
                subcategory: data.subcategory ? data.subcategory : SubcategoryStateData[0].name,
                brand: data.brand ? data.brand : BrandStateData[0].name,
                description: rte.getHTMLCode()
             }))
            
            navigate("/admin/product")
        }
    }

    useEffect(() => {
        dispatch(getMainCategory())
    }, [MaincategoryStateData.length])

    useEffect(() => {
        dispatch(getSubcategory())
    }, [SubcategoryStateData.length])

    useEffect(() => {
        dispatch(getBrand())
    }, [BrandStateData.length])


    useEffect(() => {
        dispatch(getProduct())
        if (ProductStateData.length) {
            let item = ProductStateData.find(x => x.id === id)
            setData({...item})
            rte = new window.RichTextEditor(refdiv.current);
            rte.setHTMLCode(item.description);
        }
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
                        <h5 className='w-100 text-light text-center p-2 bg-primary'>Update Admin Product
                            <Link to="/admin/product"><i className='fa fa-arrow-left float-end text-light'></i></Link>
                        </h5>
                        <form onSubmit={postData}>
                        <div className='mb-3'>
                                <label>Name*</label>
                                <input type='text' name='name' value={data.name} onChange={getInputData} placeholder='Product Name' className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>


                            <div className="row">
                                <div className="col-md-3 mb-3">
                                    <label>Main Category*</label>
                                    <select name='maincategory' value={data.maincategory}  onChange={getInputData} className='form-select border-3 border-primary'>
                                        {MaincategoryStateData && MaincategoryStateData.filter(x => x.active).map((item) => {
                                            return <option key={item.id}>{item.name}</option>
                                        })}
                                    </select>
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label>SubCategory*</label>
                                    <select name='subcategory' value={data.subcategory}  onChange={getInputData} className='form-select border-3 border-primary'>
                                        {SubcategoryStateData && SubcategoryStateData.filter(x => x.active).map((item) => {
                                            return <option key={item.id}>{item.name}</option>
                                        })}
                                    </select>
                                </div><div className="col-md-3 mb-3">
                                    <label>Brand*</label>
                                    <select name='brand'  value={data.brand}  onChange={getInputData} className='form-select border-3 border-primary'>
                                        {BrandStateData && BrandStateData.filter(x => x.active).map((item) => {
                                            return <option key={item.id}>{item.name}</option>
                                        })}
                                    </select>
                                </div><div className="col-md-3 mb-3">
                                    <label >Stock*</label>
                                    <select name='stock' value={data.stock}  onChange={getInputData} className='form-select border-3 border-primary'>
                                        <option value='1'>YES</option>
                                        <option value='0'>NO</option>
                                    </select>
                                </div>
                            </div>

                            <div className="row">
                                <div className='col-md-6 mb-3'>
                                    <label>Base Price*</label>
                                    <input type='number' value={data.basePrice}  name='basePrice' onChange={getInputData} placeholder='Product Base Price' className={`form-control border-3 ${show && errorMessage.basePrice ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.basePrice ? <p className='text-danger'>{errorMessage.basePrice} </p> : null}
                                </div>

                                <div className='col-md-6 mb-3'>
                                    <label>Discount*</label>
                                    <input type='number' value={data.discount}  name='discount'  onChange={getInputData} placeholder='Discount on Product' className={`form-control border-3 ${show && errorMessage.discount ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.discount ? <p className='text-danger'>{errorMessage.discount} </p> : null}
                                </div>
                            </div>

                            <div className="row">
                                <div className='col-md-6 mb-3'>
                                    <label>Color*</label>
                                    <input type='text' name='color' value={data.color}  onChange={getInputData} placeholder='Product Color' className={`form-control border-3 ${show && errorMessage.color ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.color ? <p className='text-danger'>{errorMessage.color} </p> : null}
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <label>Size*</label>
                                    <input type='text' name='size' value={data.size}  onChange={getInputData} placeholder=' Product Size' className={`form-control border-3 ${show && errorMessage.size ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.size ? <p className='text-danger'>{errorMessage.size} </p> : null}
                                </div>
                            </div>

                            <div className="mb-3">
                                <lable>Description</lable>
                                <div className='form-control border-3 border-primary'>
                                    <textarea name='description'   ref={refdiv} onChange={getInputData} placeholder='Description' rows={5}></textarea>
                                </div>
                            </div>

                            <div className="row">

                                <div className='col-md-4 mb-3'>
                                    <label>StockQuantity*</label>
                                    <input type='number' name='stockQuantity' value={data.stockQuantity}  onChange={getInputData} placeholder=' Product Stock Quantity' className={`form-control border-3 ${show && errorMessage.stockQuantity ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.stockQuantity ? <p className='text-danger'>{errorMessage.stockQuantity} </p> : null}
                                </div>
                                <div className='col-md-4 mb-3'>
                                    <label>Pic*</label>
                                    <input type='file' name='pic' multiple onChange={getInputData} className={`form-control border-3 ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                    {show && errorMessage.pic ? <p className='text-danger'>{errorMessage.pic} </p> : null}
                                </div>
                                <div className='col-md-4 mb-3 '>
                                    <label>Active</label>
                                    <select name='active' value={data.active? "1" : "0"}  className='form-select border-3 border-primary' onChange={getInputData}>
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
