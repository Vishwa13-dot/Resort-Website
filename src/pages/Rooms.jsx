import room1 from "../assets/room1.jpg";
import room2 from "../assets/room2.jpg";
import room3 from "../assets/room3.jpg";
import { Link } from "react-router-dom";

function Rooms() {
  const rooms = [
    {
      id: 1,
      image: room1,
      name: "Standard Room",
      price: "₹2,500 / Night",
      facility: "Free WiFi • Queen Bed • Air Conditioning",
      description:
        "A comfortable room perfect for couples or solo travelers with all essential amenities.",
    },
    {
      id: 2,
      image: room2,
      name: "Deluxe Room",
      price: "₹4,000 / Night",
      facility: "Balcony • Mountain View • Breakfast",
      description:
        "Enjoy extra space, a private balcony, and beautiful mountain views during your stay.",
    },
    {
      id: 3,
      image: room3,
      name: "Suite Room",
      price: "₹6,500 / Night",
      facility: "Living Area • Breakfast • Premium Service",
      description:
        "Experience luxury with a spacious suite designed for families and premium comfort.",
    },
  ];

  return (
    <section className="pt-28 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-emerald-700 font-semibold">
            Rooms
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Our Comfortable Rooms
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Choose the room that best suits your needs and enjoy a peaceful stay
            with modern facilities and beautiful surroundings.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-gray-800">
                  {room.name}
                </h2>

                <p className="text-emerald-700 font-semibold mt-2">
                  {room.price}
                </p>

                <p className="text-gray-600 mt-4 leading-7">
                  {room.description}
                </p>

                <p className="mt-4 text-sm text-gray-500">
                  {room.facility}
                </p>

                <Link
                  to="/booking"
                  className="inline-block mt-6 bg-emerald-700 text-white px-6 py-3 rounded-lg hover:bg-emerald-800 transition"
                >
                  Book Now
                </Link>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Rooms;