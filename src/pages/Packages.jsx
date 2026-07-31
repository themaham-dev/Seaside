// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import PackageCard from "../components/PackageCard";
// import EditPackageModal from "../components/EditPackageModal";

// const Packages = () => {
//   const [showEdit, setShowEdit] = useState(false);

//   return (
//     <div className="min-h-screen bg-cyan-300 p-6">

//       <Navbar active="packages" />

//       {/* Heading */}
//       <h1 className="text-4xl text-white underline underline-offset-8 mt-6 mb-16">
//         Packages
//       </h1>

//       {/* Package Cards */}
//       <div className="flex justify-center gap-14">

//         <PackageCard
//           title="Basic Plan"
//           price="£30 + vat"
//           features={[
//             "Unlimited Support",
//             "5GB Server Space",
//             "2 Users per Project",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//         <PackageCard
//           title="Standard Plan"
//           price="£70 + vat"
//           features={[
//             "Unlimited Support",
//             "10GB Server Space",
//             "5 Users per Project",
//             "Email Integration",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//         <PackageCard
//           title="Premium Plan"
//           price="£150 + vat"
//           features={[
//             "Unlimited Support",
//             "25GB Server Space",
//             "10 Users per Project",
//             "Email Integration",
//             "Unlimited Download",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//       </div>

//       {/* Edit Modal */}
//       <EditPackageModal
//         show={showEdit}
//         setShow={setShowEdit}
//       />

//     </div>
//   );
// };

// export default Packages;




// import { useState } from "react";
// import Navbar from "../components/Navbar";
// import PackageCard from "../components/PackageCard";
// import EditPackageModal from "../components/EditPackageModal";

// const Packages = () => {
//   const [showEdit, setShowEdit] = useState(false);

//   return (
//     <div className="min-h-screen bg-cyan-300 p-6">

//       <Navbar active="packages" />

//       {/* Heading */}
//       <h1 className="text-4xl text-white underline underline-offset-8 mt-6 mb-16">
//         Packages
//       </h1>

//       {/* Package Cards */}
//       <div className="flex justify-center gap-14">

//         <PackageCard
//           title="Basic Plan"
//           price="£30 + vat"
//           features={[
//             "Unlimited Support",
//             "5GB Server Space",
//             "2 Users per Project",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//         <PackageCard
//           title="Standard Plan"
//           price="£70 + vat"
//           features={[
//             "Unlimited Support",
//             "10GB Server Space",
//             "5 Users per Project",
//             "Email Integration",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//         <PackageCard
//           title="Premium Plan"
//           price="£150 + vat"
//           features={[
//             "Unlimited Support",
//             "25GB Server Space",
//             "10 Users per Project",
//             "Email Integration",
//             "Unlimited Download",
//           ]}
//           onEdit={() => setShowEdit(true)}
//         />

//       </div>

//       {/* Edit Modal */}
//       <EditPackageModal
//         show={showEdit}
//         setShow={setShowEdit}
//       />

//     </div>
//   );
// };

// export default Packages;










import { useState } from "react";
import Navbar from "../components/Navbar";
import PackageCard from "../components/PackageCard";
import EditPackageModal from "../components/EditPackageModal";

const Packages = () => {
  const [showEdit, setShowEdit] = useState(false);

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">

      <Navbar active="packages" />

      {/* Heading */}

      <h1
        className="
          text-2xl
          sm:text-3xl
          md:text-4xl
          text-white
          underline
          underline-offset-8
          mt-6
          mb-14
        "
      >
        Packages
      </h1>

      {/* Cards */}

    <div
  className="
    mt-25
    grid
    grid-cols-1
    md:grid-cols-2
    xl:grid-cols-3
    gap-y-16
    gap-x-8
    md:gap-x-10
    justify-items-center
  "
>

        <PackageCard
          title="Basic Plan"
          price="£30 + vat"
          features={[
            "Unlimited Support",
            "5GB Server Space",
            "2 Users per Project",
          ]}
          onEdit={() => setShowEdit(true)}
        />

        <PackageCard
          title="Standard Plan"
          price="£70 + vat"
          features={[
            "Unlimited Support",
            "10GB Server Space",
            "5 Users per Project",
            "Email Integration",
          ]}
          onEdit={() => setShowEdit(true)}
        />

        <PackageCard
          title="Premium Plan"
          price="£150 + vat"
          features={[
            "Unlimited Support",
            "25GB Server Space",
            "10 Users per Project",
            "Email Integration",
            "Unlimited Download",
          ]}
          onEdit={() => setShowEdit(true)}
        />

      </div>

      <EditPackageModal
        show={showEdit}
        setShow={setShowEdit}
      />

    </div>
  );
};

export default Packages;