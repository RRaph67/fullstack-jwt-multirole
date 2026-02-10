import React from 'react'

const Input = ({value, placeholder, onChange, type='text'}) => {
  return (
      <input
          type={type}
          className='form-control mb-2 shadow-sm'
          onChange={onChange}
          placeholder={placeholder}
          value={value ?? ''}
      />
  )
}

export default Input


// import React from "react";

// const Input = ({ type = "text", placeholder, onChange, value }) => {
//   return (
//     <input
//       value={value ?? ""}
//       type={type}
//       placeholder={placeholder}
//       onChange={onChange}
//       className="form-control mb-2"
//     />
//   );
// };

// export default Input;
