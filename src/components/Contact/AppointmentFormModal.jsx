// import React from "react";

// export default function AppointmentFormModal({ onClose }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
//       <div
//         className="
//           w-full max-w-[880px] 
//           px-6 py-10 
//           sm:px-10 md:px-20 md:py-16 
//           bg-white rounded-[62px] 
//           flex flex-col items-end gap-6
//           relative
//         "
//         style={{
//           maxHeight: "90vh",
//           overflowY: "auto",
//         }}
//       >
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-2xl font-bold"
//         >
//           ×
//         </button>

//         {/* Form Content */}
//         <div className="w-full flex flex-col items-center gap-6">
//           <h2 className="text-center text-3xl font-bold text-[#CDA7A6] mb-2 tracking-wider font-['Cinzel']">
//             APPOINTMENT FORM
//           </h2>
//           <form className="w-full flex flex-col gap-4 items-center">
//             <input
//               type="text"
//               placeholder="Full Name"
//               required
//               className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
//             />
//             <input
//               type="tel"
//               placeholder="Phone Number"
//               required
//               className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               required
//               className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
//             />
//             <div className="w-full flex flex-col md:flex-row gap-4">
//               <select
//                 required
//                 className="flex-1 border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
//                 defaultValue=""
//               >
//                 <option value="" disabled>
//                   Select Services
//                 </option>
//                 <option>Haircut</option>
//                 <option>Coloring</option>
//                 <option>Spa</option>
//                 {/* Add more options as needed */}
//               </select>
//               <select
//                 required
//                 className="flex-1 border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
//                 defaultValue=""
//               >
//                 <option value="" disabled>
//                   Preferred time
//                 </option>
//                 <option>10:00 AM</option>
//                 <option>12:00 PM</option>
//                 <option>2:00 PM</option>
//                 {/* Add more options as needed */}
//               </select>
//             </div>
//             <div className="w-full flex gap-8 justify-center mt-2">
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="serviceType" value="home" />
//                 Home Services
//               </label>
//               <label className="flex items-center gap-2">
//                 <input type="radio" name="serviceType" value="salon" />
//                 Salon Service
//               </label>
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-[#7A9586] text-white rounded-full px-8 py-3 font-semibold text-lg mt-4 hover:bg-opacity-90 transition"
//             >
//               CONFIRM APPOINTMENT
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
