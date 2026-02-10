import React from 'react'
import RegisForm from '../molecules/RegisForm'

const RegisFull = () => {
    const handleFinish = () => {
        alert('Sukses Register')
    }
  return (
    <div
      style={{ maxWidth: "auto", width: "100%" }}
    >
      <h1 className='fw-bold text-primary'>Welcome Back</h1>
      <p className='text-secondary'>Register your account</p>
      <RegisForm onFinish={handleFinish}></RegisForm>
      <p className='mt-3'>
        Already have an account?<a href="/login" className='fw-medium text-decoration-none'> Login</a>
      </p>
    </div>
  );
}

export default RegisFull

// import React from 'react'
// import RegisForm from '../molecules/RegisForm'

// const RegisFull = () => {
//     const handleFinish = () => {
//         alert('Sukses Register')
//     }
//   return (
//     <div style={{maxWidth:'auto', width:'100%'}}>
//           <h1 className="fw-bold text-primary">Welcome Back</h1>
//           <p className="text-secondary">Register your account</p>
//           <RegisForm onFinish={handleFinish}></RegisForm>
//           <p className="mt-3">Already have an account? <a href="/login" className='text-primary fw-medium text-decoration-none'>Login</a></p>
//     </div>
//   )
// }

// export default RegisFull


