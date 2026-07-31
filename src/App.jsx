// import { Routes, Route } from "react-router-dom";

// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Users from "./pages/Users";
// import Company from "./pages/Company";
// import Vouchers from "./pages/Vouchers";
// import Packages from "./pages/Packages";
// import Revenue from "./pages/Revenue";
// import PropertyDetails from "./pages/PropertyDetails";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Login />} />
//       <Route path="/dashboard" element={<Dashboard />} />
//       <Route path="/users" element={<Users />} />
//       <Route path="/company" element={<Company />} />
//       <Route path="/vouchers" element={<Vouchers />} />
//       <Route path="/packages" element={<Packages />} />
//       <Route path="/revenue" element={<Revenue />} />

//       {/* Property Details */}
//       <Route
//         path="/property-details"
//         element={<PropertyDetails />}
//       />
//     </Routes>
//   );
// }

// export default App;







import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import ActiveUsers from "./pages/ActiveUsers";
import BlockUsers from "./pages/BlockUsers";
import Company from "./pages/Company";
import Vouchers from "./pages/Vouchers";
import Packages from "./pages/Packages";
import Revenue from "./pages/Revenue";
import PropertyDetails from "./pages/PropertyDetails";
import VoucherDetails from "./pages/VoucherDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/users" element={<Users />} />
      <Route path="/active-users" element={<ActiveUsers />} />
      <Route path="/block-users" element={<BlockUsers />} />

      <Route path="/company" element={<Company />} />
      <Route path="/vouchers" element={<Vouchers />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/revenue" element={<Revenue />} />
<Route path="/voucher/:id" element={<VoucherDetails />} />
      <Route path="/property-details" element={<PropertyDetails />} />
    </Routes>
  );
}

export default App;