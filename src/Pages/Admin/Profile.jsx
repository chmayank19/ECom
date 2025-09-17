import React from 'react'
import { Link } from 'react-router-dom'

export default function profile({ title }) {
  return (
    <>
      <h5 className='text-center p-2 bg-primary text-light'>{title}</h5>

      <div className='row'>

        <div className='col md-6 mb-3'> 
        <img src='/assets/img/noUser.jpeg' className='w-100' height={440}/>
        </div>

        <div className='col md-6 mb-3'>
          <table className='table table-bordered table-striped table-hover'>
            <tbody>
              <tr>
                <th>Name:</th>
                <td>Mayank Chaudhary</td>
              </tr>
              <tr>
                <th>Username:</th>
                <td>mayankchaudhary</td>
              </tr>
              <tr>
                <th>E-mail:</th>
                <td>Chmayank@gmail.com</td>
              </tr>
              <tr>
                <th>Phone:</th>
                <td>+91 XXXXXXXXXX</td>
              </tr>
              <tr>
                <th>Role:</th>
                <td>Admin</td>
              </tr>
              <tr>
                <th colSpan={2}>Role:
                <Link to="update-profile" className='btn btn-primary w-100'>Update Profile</Link>
                </th>
              </tr>
            </tbody>
          </table>
        </div>
      </div>


    </>
  )
}
