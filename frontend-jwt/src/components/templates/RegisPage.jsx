import React from "react";
import RegisFull from "../organisms/RegisFull";

const RegisPage = () => {
  return (
    <div className="px-5 py-5">
      <div className="shadow rounded bg-white">
        <div className="row align-items-center">
          {/* Kolom kiri: form */}
          <div className="col-md-6 px-5 py-5">
            <RegisFull />
          </div>
          {/* Kolom kanan: gambar */}
          <div className="col text-center">
            <img
              src="https://i.pinimg.com/736x/6b/db/13/6bdb1360533e30d6c975c905834cac62.jpg"
              alt="Register Illustration"
              className="img-fluid rounded shadow"
              style={{ width: "200%", height: "650px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisPage;

// import React from "react";
// import RegisFull from "../organisms/RegisFull";

// const RegisPage = () => {
//   return (
//     <div className="px-5 py-5">
//       <div className="shadow rounded bg-white">
//         <div className="row align-items-center">
//           <div className="col-md-6 px-5 py-5">
//             <RegisFull />
//           </div>

//           <div className="col text-center">
//             <img
//               src="https://i.pinimg.com/736x/6b/db/13/6bdb1360533e30d6c975c905834cac62.jpg"
//               alt="Register Illustration"
//               className="img-fluid rounded shadow"
//               style={{ width: "200%", height: "650px", objectFit: "cover" }}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RegisPage;

