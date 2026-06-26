import about from "../assets/about.jpg";

function About() {
  return (
    <section className="pt-28 pb-20 bg-emerald-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-emerald-700 font-semibold">
            About Us
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Welcome to Green Haven Resort
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Green Haven Resort offers a peaceful escape surrounded by beautiful
            natural scenery. We combine modern comfort with warm hospitality to
            make every stay relaxing and memorable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <img
            src={about}
            alt="About Resort"
            className="rounded-xl shadow-lg h-[450px] w-full object-cover"
          />

          <div>

            <h2 className="text-3xl font-bold text-gray-800 mb-5">
              Our Story
            </h2>

            <p className="text-gray-600 leading-8 mb-6">
              Located in the heart of nature, Green Haven Resort is designed for
              guests who seek comfort, peace, and quality service. Our spacious
              rooms, delicious cuisine, and modern facilities provide the
              perfect environment for family vacations, romantic getaways, and
              weekend trips.
            </p>

            <h2 className="text-3xl font-bold text-gray-800 mb-5">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-8">
              Our mission is to provide every guest with exceptional hospitality
              while creating unforgettable experiences through comfort,
              cleanliness, and personalized service.
            </p>

          </div>

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-green-100 rounded-xl p-8 shadow-md text-center">
              <h3 className="text-xl font-semibold mb-3">
                Comfortable Rooms
              </h3>

              <p className="text-gray-600">
                Spacious rooms with modern interiors and premium amenities.
              </p>
            </div>

            <div className="bg-green-100 rounded-xl p-8 shadow-md text-center">
              <h3 className="text-xl font-semibold mb-3">
                Scenic Location
              </h3>

              <p className="text-gray-600">
                Beautiful mountain views and peaceful surroundings for complete
                relaxation.
              </p>
            </div>

            <div className="bg-green-100 rounded-xl p-8 shadow-md text-center">
              <h3 className="text-xl font-semibold mb-3">
                Friendly Service
              </h3>

              <p className="text-gray-600">
                Dedicated staff committed to making your stay enjoyable and
                memorable.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;