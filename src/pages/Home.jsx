import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg";
import { FaArrowRight, FaBed, FaUtensils, FaLeaf, FaShieldAlt, FaUsers, FaCheckCircle} from "react-icons/fa";
import about from "../assets/about.jpg";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left Side */}
            <div>

              <p className="uppercase tracking-[8px] text-emerald-700 font-semibold mb-5">
                Welcome To
              </p>

              <h1 className="text-6xl font-bold text-slate-900 leading-tight">
                Green Haven
                <br />
                Resort
              </h1>

              <div className="w-24 h-1 bg-emerald-700 my-8 rounded-full"></div>

              <p className="text-gray-600 text-lg leading-9">
                Escape into nature and enjoy peaceful surroundings,
                comfortable rooms, delicious food and unforgettable
                hospitality. Experience luxury with comfort in the
                heart of nature.
              </p>

              <Link
                to="/booking"
                className="inline-flex items-center gap-3 mt-10 bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                Book Now →
              </Link>

            </div>

            {/* Right Side */}

            <div>
              <img
                src={hero}
                alt="Resort"
                className="w-full h-[650px] object-cover rounded-3xl shadow-xl"
              />
            </div>

          </div>

        </div>
      </section>     

      <section className="pb-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition">
        <FaBed className="text-emerald-700 text-3xl mb-4" />

        <h3 className="text-xl font-semibold">
          Comfortable Rooms
        </h3>

        <p className="text-gray-600 mt-2">
          Well-furnished rooms designed for a relaxing stay.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition">
        <FaUtensils className="text-emerald-700 text-3xl mb-4" />

        <h3 className="text-xl font-semibold">
          Delicious Food
        </h3>

        <p className="text-gray-600 mt-2">
          Enjoy fresh meals prepared by experienced chefs.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition">
        <FaLeaf className="text-emerald-700 text-3xl mb-4" />

        <h3 className="text-xl font-semibold">
          Nature View
        </h3>

        <p className="text-gray-600 mt-2">
          Beautiful greenery and peaceful surroundings.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition">
        <FaShieldAlt className="text-emerald-700 text-3xl mb-4" />

        <h3 className="text-xl font-semibold">
          Best Hospitality
        </h3>

        <p className="text-gray-600 mt-2">
          Friendly staff dedicated to making your stay memorable.
        </p>
      </div>

    </div>

  </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Left Image */}
            <div>
                <img
                    src={about}
                    alt="About Resort"
                    className="w-full h-[500px] object-cover rounded-3xl shadow-lg"
                />
            </div>
            {/* Right Content */}
            <div>
                <p className="uppercase tracking-[6px] text-emerald-700 font-semibold">
                    About Us
                </p>
                <h2 className="text-5xl font-bold text-slate-900 mt-4 leading-tight">
                    A Perfect Getaway <br />
                    in the Lap of Nature
                </h2>
                <p className="mt-6 text-gray-600 leading-8 text-lg">
                    Green Haven Resort is surrounded by lush greenery,
                    peaceful mountains, and fresh air. We provide modern
                    amenities, spacious rooms, delicious cuisine, and warm
                    hospitality to make your stay comfortable and memorable.
                </p>
            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-10">
                <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                        <FaLeaf size={22} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">
                            Peaceful
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                            Beautiful natural surroundings.
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                        <FaUsers size={22} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">
                            Friendly Staff
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                            Dedicated team for your comfort.
                        </p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                        <FaCheckCircle size={22} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">
                            Quality Service
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">
                            Premium hospitality every day.
                        </p>
                    </div>
                </div>
            </div>
            </div>
            </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-emerald-700 uppercase font-semibold tracking-widest">
            Featured Rooms
          </p>
          <h2 className="text-4xl font-bold text-center mt-2 mb-12">
            Choose Your Stay
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900"
                alt="Standard Room"
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  Standard Room
                </h3>
                <p className="text-gray-600 mt-3">
                  Cozy room with modern amenities and free WiFi.
                </p>
                <p className="text-emerald-700 font-bold mt-4">
                  ₹2,500 / Night
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900"
                alt="Deluxe Room"
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  Deluxe Room
                </h3>
                <p className="text-gray-600 mt-3">
                  Spacious room with balcony and beautiful mountain view.
                </p>
                <p className="text-emerald-700 font-bold mt-4">
                  ₹4,000 / Night
                </p>
              </div>
            </div>
          </div>
          <div className="text-center mt-10">
            <Link
              to="/rooms"
              className="bg-emerald-700 text-white px-6 py-3 rounded-lg hover:bg-emerald-800"
            >
              View All Rooms
            </Link>
          </div>

        </div>
      </section>


      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
            <div className="bg-gray-100 rounded-2xl px-10 py-10 flex flex-col lg:flex-row justify-between items-center gap-6">
                <div>
                    <p className="text-emerald-700 uppercase tracking-widest font-semibold">
                        Booking
                    </p>
                    <h2 className="text-4xl font-bold mt-2">
                        Plan Your Perfect Stay
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Reserve your room today and enjoy a peaceful vacation at Green Haven Resort.
                    </p>
                </div>
                <Link
                    to="/booking"
                    className="bg-emerald-700 text-white px-7 py-3 rounded-lg flex items-center gap-2 hover:bg-emerald-800 transition"
                >
                    Book Now
                    <FaArrowRight />
                </Link>
            </div>
        </div>
      </section>
    </>
  );
}

export default Home;