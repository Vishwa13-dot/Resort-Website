import resort from "../assets/about.jpg";
import {
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaParking,
  FaConciergeBell,
  FaDumbbell,
} from "react-icons/fa";

function Facilities() {
  const facilities = [
    {
      icon: <FaWifi size={35} />,
      title: "Free WiFi",
      desc: "High-speed internet access throughout the resort.",
    },
    {
      icon: <FaSwimmingPool size={35} />,
      title: "Swimming Pool",
      desc: "Outdoor pool with a relaxing atmosphere.",
    },
    {
      icon: <FaUtensils size={35} />,
      title: "Restaurant",
      desc: "Enjoy delicious meals prepared by our chefs.",
    },
    {
      icon: <FaParking size={35} />,
      title: "Free Parking",
      desc: "Safe and spacious parking for all guests.",
    },
    {
      icon: <FaConciergeBell size={35} />,
      title: "24/7 Room Service",
      desc: "Friendly staff available anytime during your stay.",
    },
    {
      icon: <FaDumbbell size={35} />,
      title: "Fitness Center",
      desc: "Modern gym with essential workout equipment.",
    },
  ];

  return (
    <section className="pt-28 pb-20 bg-emerald-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-emerald-700 font-semibold">
            Facilities
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Everything You Need
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Green Haven Resort provides modern facilities to make your stay
            comfortable, relaxing, and enjoyable.
          </p>
        </div>

        {/* Resort Image */}
        <img
          src={resort}
          alt="Resort"
          className="rounded-xl shadow-lg w-full h-[420px] object-cover mb-16"
        />

        {/* Facility Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {facilities.map((item, index) => (
            <div
              key={index}
              className="bg-green-100 rounded-xl p-8 shadow-md text-center"
            >
              <div className="flex justify-center text-emerald-700 mb-5">
                {item.icon}
              </div>

              <h2 className="text-xl font-semibold text-gray-800">
                {item.title}
              </h2>

              <p className="text-gray-600 mt-3 leading-7">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Facilities;