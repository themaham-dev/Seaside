
import { useState } from "react";
import { FaTimes, FaChevronDown } from "react-icons/fa";

const FilterModal = ({ show, setShow, onApply }) => {

  const [filterBy, setFilterBy] = useState("Basic");
  const [type, setType] = useState("Approved");

  const [openFilter, setOpenFilter] = useState(false);
  const [openType, setOpenType] = useState(false);


  if (!show) return null;



  const handleAdd = () => {

    onApply({
      filterBy,
      type,
    });

    setShow(false);

  };


  const plans = [
    "Basic",
    "Standard",
    "Premium"
  ];


  const types = [
    "Approved",
    "Pending"
  ];



  return (

    <div className="
      fixed
      inset-0
      bg-black/40
      flex
      items-center
      justify-center
      z-50
      p-3
    ">



      <div className="
        bg-white
        w-full
        max-w-[420px]
        rounded-2xl
        p-5
        shadow-xl
      ">


        {/* Header */}

        <div className="
          flex
          justify-between
          items-center
          mb-6
        ">

          <h2 className="
            text-xl
            md:text-2xl
            font-semibold
          ">
            Filter
          </h2>


          <button onClick={()=>setShow(false)}>

            <FaTimes className="text-gray-600"/>

          </button>


        </div>





        {/* Filter By */}

        <div className="mb-5">


          <label className="block font-semibold mb-2">
            Filter By
          </label>



          <div className="relative">


            <button

              onClick={()=>setOpenFilter(!openFilter)}

              className="
                w-full
                flex
                justify-between
                items-center
                border
                rounded-lg
                p-3
              "

            >

              {filterBy}

              <FaChevronDown/>

            </button>



            {
              openFilter && (

                <div className="
                  absolute
                  left-0
                  right-0
                  top-full
                  mt-1
                  bg-white
                  border
                  rounded-lg
                  shadow-lg
                  z-50
                ">


                  {
                    plans.map((item)=>(

                      <button

                        key={item}

                        onClick={()=>{

                          setFilterBy(item);
                          setOpenFilter(false);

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







        {/* Type */}


        <div className="mb-7">


          <label className="block font-semibold mb-2">

            Type

          </label>




          <div className="relative">


            <button

              onClick={()=>setOpenType(!openType)}

              className="
                w-full
                flex
                justify-between
                items-center
                border
                rounded-lg
                p-3
              "

            >

              {type}

              <FaChevronDown/>

            </button>





            {
              openType && (

                <div className="
                  absolute
                  left-0
                  right-0
                  top-full
                  mt-1
                  bg-white
                  border
                  rounded-lg
                  shadow-lg
                  z-50
                ">


                  {
                    types.map((item)=>(

                      <button

                        key={item}

                        onClick={()=>{

                          setType(item);
                          setOpenType(false);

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







        {/* Buttons */}


        <div className="
          flex
          flex-col-reverse
          sm:flex-row
          gap-3
          sm:justify-end
        ">


          <button

            onClick={()=>setShow(false)}

            className="
              w-full
              sm:w-auto
              px-6
              py-2
              border
              rounded-lg
            "

          >

            Cancel

          </button>




          <button

            onClick={handleAdd}

            className="
              w-full
              sm:w-auto
              px-6
              py-2
              bg-cyan-500
              text-white
              rounded-lg
            "

          >

            Add

          </button>



        </div>



      </div>


    </div>

  );
};


export default FilterModal;