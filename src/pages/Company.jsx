// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import CompanyCard from "../components/CompanyCard";
// import FilterModal from "../components/FilterModal";
// import AddCompanyModal from "../components/AddCompanyModal";

// import { FaSearch, FaFilter, FaPlus } from "react-icons/fa";

// import company1 from "../assets/companies/company1.jpg";
// import company2 from "../assets/companies/company2.jpg";
// import company3 from "../assets/companies/company3.jpg";
// import company4 from "../assets/companies/company4.jpg";
// import company5 from "../assets/companies/company5.jpg";

// const companies = [
//   {
//     id: 1,
//     image: company1,
//     name: "Wintheiser LLC",
//     email: "kate452@hotmail.com",
//   },
//   {
//     id: 2,
//     image: company2,
//     name: "Barone LLC",
//     email: "barone@gmail.com",
//   },
//   {
//     id: 3,
//     image: company3,
//     name: "Acme Solutions",
//     email: "acme@gmail.com",
//   },
//   {
//     id: 4,
//     image: company4,
//     name: "Tech Nova",
//     email: "technova@gmail.com",
//   },
//   {
//     id: 5,
//     image: company5,
//     name: "Vision Hub",
//     email: "vision@gmail.com",
//   },
// ];


// const Company = () => {
//   const [search, setSearch] = useState("");

//   const [tab, setTab] = useState("Approved");

//   const [plan, setPlan] = useState("Basic");

//   const [showFilter, setShowFilter] = useState(false);

//   const [showAddModal, setShowAddModal] = useState(false);


//   const filteredCompanies = companies.filter((company) => {
//     return (
//       company.name.toLowerCase().includes(search.toLowerCase()) ||
//       company.email.toLowerCase().includes(search.toLowerCase())
//     );
//   });
  

//   return (
//     <div className="min-h-screen bg-cyan-300 p-6">

//       <Navbar active="company" />

//       {/* Heading */}

//       <div className="flex justify-between items-center mt-6 mb-6">

//         <h1 className="text-3xl font-semibold text-white underline underline-offset-8">
//           Companies
//         </h1>


//      <button
//   onClick={() => setShowAddModal(true)}
//   className="flex items-center gap-2 bg-orange-400 text-white px-5 py-3 rounded-xl hover:bg-orange-500"
// >
//   <FaPlus />
//   Add Company
// </button>

//       </div>

//       {/* White Container */}

//       <div className="bg-cyan rounded-3xl shadow-lg p-6">

//         {/* Tabs + Search */}

//         <div className="flex justify-between items-center mb-8">

//           <div className="flex gap-6">

//             {/* Approved Tabs */}

//             <div className="flex bg-white border rounded-xl p-1">

//               <button
//                 onClick={() => setTab("Approved")}
//                 className={`px-5 py-2 rounded-lg transition ${
//                   tab === "Approved"
//                     ? "bg-gray-300"
//                     : "bg-white"
//                 }`}
//               >
//                 Approved Companies
//               </button>

//               <button
//                 onClick={() => setTab("Disapproved")}
//                 className={`px-5 py-2 rounded-lg transition ${
//                   tab === "Disapproved"
//                     ? "bg-gray-300"
//                     : "bg-white"
//                 }`}
//               >
//                 Pending Companies
//               </button>

//             </div>

//             {/* Plan Tabs */}

//             <div className="flex bg-white border rounded-xl p-1 ml-66">

//               {["Basic", "Standard", "Premium"].map((item) => (

//                 <button
//                   key={item}
//                   onClick={() => setPlan(item)}
//                   className={`px-5 py-2 rounded-lg transition ${
//                     plan === item
//                       ? "bg-cyan-300"
//                       : "bg-white"
//                   }`}
//                 >
//                   {item}
//                 </button>

//               ))}

//             </div>

//           </div>

//           {/* Search */}

//           <div className="relative">

//             <input
//               type="text"
//               placeholder="Search..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-80 bg-white border rounded-xl py-3 pl-4 pr-14 outline-none"
//             />

//             <button
//               onClick={() => setShowFilter(true)}
//               className="absolute right-1 top-1 bg-cyan-500 text-white p-3 rounded-lg"
//             >
//               <FaFilter />
//             </button>

//           </div>

//         </div>

//                 {/* Company Cards */}

//         <div className="grid grid-cols-5 gap-5">

//           {filteredCompanies.map((company) => (

//             <CompanyCard
//               key={company.id}
//               image={company.image}
              
//               name={company.name}
//               email={company.email}
//               status={tab}
//               plan={plan}
//             />

//           ))}

//         </div>

//       </div>

//       {/* Filter Modal */}

//       <FilterModal
//         show={showFilter}
//         setShow={setShowFilter}
//         onApply={(data) => {
//           if (
//             data.status === "Approved" ||
//             data.status === "Disapproved"
//           ) {
//             setTab(data.status);
//           }

//           if (
//             data.plan === "Basic" ||
//             data.plan === "Standard" ||
//             data.plan === "Premium"
//           ) {
//             setPlan(data.plan);
//           }
//         }}
//       />


//       <AddCompanyModal
//       show={showAddModal}
//       setShow={setShowAddModal}
// />



//     </div>



//   );
// };

// export default Company;








import { useState } from "react";
import Navbar from "../components/Navbar";
import CompanyCard from "../components/CompanyCard";
import FilterModal from "../components/FilterModal";
import AddCompanyModal from "../components/AddCompanyModal";

import { FaFilter, FaPlus } from "react-icons/fa";

import company1 from "../assets/companies/company1.jpg";
import company2 from "../assets/companies/company2.jpg";
import company3 from "../assets/companies/company3.jpg";
import company4 from "../assets/companies/company4.jpg";
import company5 from "../assets/companies/company5.jpg";


const companies = [
  {
    id: 1,
    image: company1,
    name: "Wintheiser LLC",
    email: "kate452@hotmail.com",
  },
  {
    id: 2,
    image: company2,
    name: "Barone LLC",
    email: "barone@gmail.com",
  },
  {
    id: 3,
    image: company3,
    name: "Acme Solutions",
    email: "acme@gmail.com",
  },
  {
    id: 4,
    image: company4,
    name: "Tech Nova",
    email: "technova@gmail.com",
  },
  {
    id: 5,
    image: company5,
    name: "Vision Hub",
    email: "vision@gmail.com",
  },
];


const Company = () => {

  const [search, setSearch] = useState("");

  const [tab, setTab] = useState("Approved");

  const [plan, setPlan] = useState("Basic");

  const [showFilter, setShowFilter] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);



  const filteredCompanies = companies.filter((company) => {

    return (
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.email.toLowerCase().includes(search.toLowerCase())
    );

  });



  return (

    <div className="min-h-screen bg-cyan-300 p-3 md:p-6">


      <Navbar active="company" />



      {/* Heading */}

      <div className="
        flex 
        flex-col 
        gap-4
        mt-6 
        mb-6
        md:flex-row 
        md:justify-between 
        md:items-center
      ">


        <h1 className="
          text-2xl 
          md:text-3xl 
          font-semibold 
          text-white 
          underline 
          underline-offset-8
        ">
          Companies
        </h1>



        <button
          onClick={() => setShowAddModal(true)}
          className="
            flex 
            items-center 
            justify-center
            gap-2 
            bg-orange-400 
            text-white 
            px-5 
            py-3 
            rounded-xl 
            hover:bg-orange-500
            w-full
            md:w-auto
          "
        >

          <FaPlus />

          Add Company

        </button>


      </div>





      {/* White Container */}

      <div className="
        bg-cyan 
        rounded-3xl 
        shadow-lg 
        p-3
        md:p-6
      ">




        {/* Tabs + Search */}

        <div className="
          flex
          flex-col
          gap-5
          mb-8
          md:flex-row
          md:justify-between
          md:items-center
        ">




          {/* Tabs */}

          <div className="
            flex
            flex-col
            gap-4
            md:flex-row
            overflow-x-auto
          ">



            {/* Approved Tabs */}

            <div className="
              flex 
              bg-white 
              border 
              rounded-xl 
              p-1
              min-w-max
            ">


              <button

                onClick={() => setTab("Approved")}

                className={`px-4 md:px-5 py-2 rounded-lg transition ${
                  tab === "Approved"
                    ? "bg-gray-300"
                    : "bg-white"
                }`}

              >

                Approved Companies

              </button>




              <button

                onClick={() => setTab("Disapproved")}

                className={`px-4 md:px-5 py-2 rounded-lg transition ${
                  tab === "Disapproved"
                    ? "bg-gray-300"
                    : "bg-white"
                }`}

              >

                Pending Companies

              </button>


            </div>






            {/* Plan Tabs */}


            <div className="
              flex 
              bg-white 
              border 
              rounded-xl 
              p-1
              min-w-max
              md:ml-6
            ">



              {["Basic", "Standard", "Premium"].map((item) => (


                <button

                  key={item}

                  onClick={() => setPlan(item)}

                  className={`px-4 md:px-5 py-2 rounded-lg transition ${
                    plan === item
                      ? "bg-cyan-300"
                      : "bg-white"
                  }`}

                >

                  {item}

                </button>


              ))}



            </div>



          </div>






          {/* Search */}


          <div className="
            relative
            w-full
            md:w-80
          ">


            <input

              type="text"

              placeholder="Search..."

              value={search}

              onChange={(e)=>setSearch(e.target.value)}

              className="
                w-full
                bg-white 
                border 
                rounded-xl 
                py-3 
                pl-4 
                pr-14 
                outline-none
              "

            />



            <button

              onClick={() => setShowFilter(true)}

              className="
                absolute 
                right-1 
                top-1 
                bg-cyan-500 
                text-white 
                p-3 
                rounded-lg
              "

            >

              <FaFilter />

            </button>



          </div>



        </div>







        {/* Company Cards */}


        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-5
          gap-5
        ">


          {filteredCompanies.map((company)=>(


            <CompanyCard

              key={company.id}

              image={company.image}

              name={company.name}

              email={company.email}

              status={tab}

              plan={plan}

            />


          ))}



        </div>




      </div>






      {/* Filter Modal */}


      <FilterModal

        show={showFilter}

        setShow={setShowFilter}

        onApply={(data)=>{


          if(
            data.status === "Approved" ||
            data.status === "Disapproved"
          ){

            setTab(data.status);

          }



          if(
            data.plan === "Basic" ||
            data.plan === "Standard" ||
            data.plan === "Premium"
          ){

            setPlan(data.plan);

          }


        }}

      />






      <AddCompanyModal

        show={showAddModal}

        setShow={setShowAddModal}

      />



    </div>

  );

};


export default Company;