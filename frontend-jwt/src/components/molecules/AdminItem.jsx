import React from 'react'
import Button from '../atoms/Button'

const AdminItem = ({user, OnEdit, OnDelete}) => {
  return (
    <div className='d-flex justify-content-between align-items-center p-3 border rounded bg-white shadow-sm'>
          <div className="">
              <h6 className="mb-1 fw-bold">{user.name}</h6>
              <small className="text-muted">{user.email}</small>
          </div>
          <div className="">
              <Button variant='btn btn-warning' onClick={OnEdit}>Edit</Button>
              <Button variant='btn btn-danger' onClick={()=> OnDelete(user.id)}>Hapus</Button>
          </div>
    </div>
  )
}

export default AdminItem
