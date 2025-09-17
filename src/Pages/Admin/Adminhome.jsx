import React from 'react'
import Breadcrum from '../../Components/Breadcrum'
import SideBar from './SideBar'
import Profile from './Profile'

export default function Adminhome() {
  return (
    <>
        <Breadcrum title="Admin"/>
        <div className='container-fluid'>
        <div className='row my-3 '>
        <div className='col-md-3'>
            <SideBar/>
        </div>
        <div className='col-md-9'>
         <Profile title="Admin Profile"/>
        </div>
        </div>    
        </div>

    </>
  )
}
