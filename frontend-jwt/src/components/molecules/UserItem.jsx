import React from 'react'

const UserItem = ({ user }) => {
    
  return (
      <div className='d-flex justify-content-between align-items-center p-3 border rounded bg-white shadow-sm'>
          <div className="">
              <h6 className="mb-1 fw-bold">{user.name}</h6>
              <small className='text-muted'>{user.email}</small>
          </div>
      
    </div>
  )
}

export default UserItem
