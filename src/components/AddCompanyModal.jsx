// import { FaPlus, FaTimes } from "react-icons/fa";

// const AddCompanyModal = ({ show, setShow }) => {
//   if (!show) return null;

//   return (
//     <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

//         <div className="bg-white w-[700px] rounded-2xl p-4 relative">

//         {/* Close Button */}

//         <button
//           onClick={() => setShow(false)}
//           className="absolute top-5 right-5 text-gray-500 hover:text-black"
//         >
//           <FaTimes size={20} />
//         </button>

//         <h1 className="text-4xl font-bold text-center mb-7">
//           Add Company
//         </h1>

//         {/* Upload Box */}

//         <div className="flex justify-center mb-10">

//           <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center">

//             <button className="w-10 h-10 rounded-full bg-orange-400 text-white flex items-center justify-center text-2xl">
//               <FaPlus />
//             </button>

//           </div>

//         </div>

//         {/* Form */}

//         <div className="grid grid-cols-2 gap-6">

//           <div>
//             <label className="font-semibold block mb-2">
//               Business Name
//             </label>

//             <input
//               type="text"
//               placeholder="Enter title"
//               className="w-full border rounded-xl p-4 outline-none"
//             />
//           </div>

//           <div>
//             <label className="font-semibold block mb-2">
//               Contact Name
//             </label>

//             <input
//               type="text"
//               placeholder="Enter Contact Name"
//               className="w-full border rounded-xl p-4 outline-none"
//             />
//           </div>

//           <div>
//             <label className="font-semibold block mb-2">
//               Phone Number
//             </label>

//             <input
//               type="text"
//               placeholder="Enter Phone Number"
//               className="w-full border rounded-xl p-4 outline-none"
//             />
//           </div>

//           <div>
//             <label className="font-semibold block mb-2">
//               Email Address
//             </label>

//             <input
//               type="email"
//               placeholder="Enter Email Address"
//               className="w-full border rounded-xl p-4 outline-none"
//             />
//           </div>

//           <div>
//             <label className="font-semibold block mb-2">
//               Location
//             </label>

//             <input
//               type="text"
//               placeholder="4140 Parker Rd. Allentown, New..."
//               className="w-full border rounded-xl p-4 outline-none"
//             />
//           </div>

//           <div>
//             <label className="font-semibold block mb-2">
//               Payment Type
//             </label>

//             <select className="w-full border rounded-xl p-4 outline-none">
//               <option>Basic</option>
//               <option>Standard</option>
//               <option>Premium</option>
//             </select>
//           </div>

//         </div>

//         {/* Button */}

//         <div className="flex justify-center mt-10">

//           <button className="bg-orange-400 hover:bg-orange-500 text-white px-12 py-4 rounded-full font-semibold">
//             Add Company
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default AddCompanyModal;
















import { useState } from "react";
import { FaPlus, FaTimes, FaChevronDown } from "react-icons/fa";


const AddCompanyModal = ({ show, setShow }) => {


  const [payment, setPayment] = useState("Basic");
  const [openPayment, setOpenPayment] = useState(false);



  if (!show) return null;



  const paymentOptions = [
    "Basic",
    "Standard",
    "Premium"
  ];



  return (

    <div className="
      fixed
      inset-0
      bg-black/40
      flex
      justify-center
      items-center
      z-50
      p-3
    ">



      <div className="
        bg-white
        w-full
        max-w-[700px]
        max-h-[95vh]
        overflow-y-auto
        rounded-2xl
        p-4
        md:p-6
        relative
      ">




        {/* Close Button */}


        <button

          onClick={() => setShow(false)}

          className="
            absolute
            top-4
            right-4
            text-gray-500
            hover:text-black
          "

        >

          <FaTimes size={20}/>

        </button>







        <h1 className="
          text-2xl
          md:text-4xl
          font-bold
          text-center
          mb-6
          md:mb-7
        ">

          Add Company

        </h1>







        {/* Upload Box */}


        <div className="
          flex
          justify-center
          mb-8
          md:mb-10
        ">


          <div className="
            w-24
            h-24
            bg-gray-100
            rounded-xl
            flex
            items-center
            justify-center
          ">


            <button className="
              w-10
              h-10
              rounded-full
              bg-orange-400
              text-white
              flex
              items-center
              justify-center
              text-2xl
            ">

              <FaPlus />

            </button>


          </div>


        </div>








        {/* Form */}


        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-5
          md:gap-6
        ">



          <InputField
            label="Business Name"
            placeholder="Enter title"
          />


          <InputField
            label="Contact Name"
            placeholder="Enter Contact Name"
          />


          <InputField
            label="Phone Number"
            placeholder="Enter Phone Number"
          />


          <InputField
            label="Email Address"
            placeholder="Enter Email Address"
          />


          <InputField
            label="Location"
            placeholder="4140 Parker Rd. Allentown, New..."
          />






          {/* Payment Dropdown */}


          <div>


            <label className="
              font-semibold
              block
              mb-2
            ">

              Payment Type

            </label>




            <div className="relative">


              <button

                onClick={() => setOpenPayment(!openPayment)}

                className="
                  w-full
                  border
                  rounded-xl
                  p-4
                  flex
                  justify-between
                  items-center
                  text-left
                "

              >

                {payment}

                <FaChevronDown/>

              </button>





              {
                openPayment && (

                  <div className="
                    absolute
                    left-0
                    right-0
                    top-full
                    mt-1
                    bg-white
                    border
                    rounded-xl
                    shadow-lg
                    z-50
                  ">


                    {
                      paymentOptions.map((item)=>(


                        <button

                          key={item}

                          onClick={()=>{

                            setPayment(item);
                            setOpenPayment(false);

                          }}

                          className="
                            w-full
                            text-left
                            px-4
                            py-3
                            hover:bg-gray-100
                          "

                        >

                          {item}

                        </button>


                      ))
                    }



                  </div>


                )
              }



            </div>



          </div>




        </div>








        {/* Button */}


        <div className="
          flex
          justify-center
          mt-8
          md:mt-10
        ">


          <button

            className="
              bg-orange-400
              hover:bg-orange-500
              text-white
              px-10
              md:px-12
              py-3
              md:py-4
              rounded-full
              font-semibold
              w-full
              sm:w-auto
            "

          >

            Add Company

          </button>



        </div>




      </div>


    </div>

  );

};





const InputField = ({label, placeholder}) => {

  return (

    <div>

      <label className="
        font-semibold
        block
        mb-2
      ">

        {label}

      </label>



      <input

        type="text"

        placeholder={placeholder}

        className="
          w-full
          border
          rounded-xl
          p-4
          outline-none
        "

      />


    </div>

  );

};



export default AddCompanyModal;