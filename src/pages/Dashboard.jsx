
import Navbar from "../components/Navbar";
import Card from "../components/Card";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-cyan-300 px-3 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6">

      {/* Navbar */}
      <Navbar active="dashboard" />

      {/* Heading */}
      <div className="mt-5 mb-5">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white underline underline-offset-4">
          Dashboard
        </h1>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">

        <Card
          title="Total User"
          value="20"
        />

        <Card
          title="Active User"
          value="12"
        />

        <Card
          title="Block User"
          value="08"
        />

        <Card
          title="Total Companies"
          value="20"
        />

        <Card
          title="Approved Companies"
          value="10"
        />

        <Card
          title="Pending Companies"
          value="10"
        />

        <Card
          title="Total Vouchers"
          value="12"
        />

        <Card
          title="Approved Vouchers"
          value="15"
        />

        <Card
          title="Pending Vouchers"
          value="20"
        />

      </div>

    </div>
  );
};

export default Dashboard;