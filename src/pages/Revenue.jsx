import Navbar from "../components/Navbar";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";

const revenue = [
  {
    company: "Wade Warren",
    email: "michelle.rivera@example.com",
    date: "10/28/12",
    amount: "£450",
  },
  {
    company: "Esther Howard",
    email: "felicia.reid@example.com",
    date: "8/21/15",
    amount: "£360",
  },
  {
    company: "Brooklyn Simmons",
    email: "sara.cruz@example.com",
    date: "10/11/16",
    amount: "£500",
  },
  {
    company: "Jenny Wilson",
    email: "jackson.graham@example.com",
    date: "8/15/17",
    amount: "£150",
  },
];

const Revenue = () => {
  const total = revenue.reduce(
    (sum, item) => sum + Number(item.amount.replace("£", "")),
    0
  );

  return (
    <div className="min-h-screen bg-cyan-300 p-3 sm:p-5 md:p-6">

      <Navbar active="revenue" />

      {/* Heading + Search */}

      <div
        className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-start
          md:items-center
          gap-4
          mt-6
          mb-6
        "
      >

        <h1
          className="
            text-2xl
            sm:text-3xl
            text-white
            underline
            underline-offset-8
          "
        >
          Revenue
        </h1>

        <div className="relative w-full md:w-72">

     <input
  type="text"
  placeholder="Search..."
  className="
    w-full
    bg-white
    rounded-xl
    py-3
    pl-4
    pr-16
    outline-none
  "
/>

<button
  className="
    absolute
    right-2
    top-1/2
    -translate-y-1/2
    w-10
    h-10
    rounded-xl
    bg-cyan-400
    flex
    items-center
    justify-center
  "
>
  <HiOutlineAdjustmentsHorizontal className="text-black text-lg" />
</button>

        </div>

      </div>

      {/* Table */}

      <div
        className="
          bg-white
          rounded-3xl
          p-4
          sm:p-6
          md:p-8
          shadow
          overflow-x-auto
        "
      >

        <table className="w-full min-w-[700px]">

          <thead>

            <tr className="border-b border-dashed">

              <th className="text-left pb-5 whitespace-nowrap">
                Company Name
              </th>

              <th className="text-left pb-5 whitespace-nowrap">
                Company Email
              </th>

              <th className="text-center pb-5 whitespace-nowrap">
                Date
              </th>

              <th className="text-right pb-5 whitespace-nowrap">
                Amount Received
              </th>

            </tr>

          </thead>

          <tbody>

            {revenue.map((item, index) => (

              <tr
                key={index}
                className="border-b border-dashed border-gray-400"
              >
<td
  className="py-5 whitespace-nowrap"
  style={{ color: "#3DDED0" }}
>
  {item.company}
</td>

                <td className="whitespace-nowrap">
                  {item.email}
                </td>

                <td className="text-center whitespace-nowrap">
                  {item.date}
                </td>

                <td className="text-right font-medium whitespace-nowrap">
                  {item.amount}
                </td>

              </tr>

            ))}

            <tr>

              <td colSpan="3"></td>

              <td
                className="
                  text-right
                  font-bold
                  text-xl
                  sm:text-2xl
                  pt-6
                "
              >
                £{total}
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Revenue;