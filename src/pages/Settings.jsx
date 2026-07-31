import Navbar from "../components/Navbar";

const Settings = () => {
  return (
    <div className="min-h-screen bg-cyan-300 p-6">
      <Navbar active="settings" />
      <h1 className="text-3xl text-white mt-6">Settings</h1>
    </div>
  );
};

export default Settings;
