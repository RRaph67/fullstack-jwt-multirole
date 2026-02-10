import React from "react";

const Button = ({
  variant = "primary",
  type = "submit",
  onClick,
  children,
}) => {
  return (
    <button className={`btn btn-${variant} me-2`} type={type} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;

// import React from "react";

// const Button = ({
//   variant = "primary",
//   type = "button",
//   onClick,
//   children,
// }) => {
//   return (
//     <button className={`btn btn-${variant} me-2`} type={type} onClick={onClick}>
//       {children}
//     </button>
//   );
// };

// export default Button;
