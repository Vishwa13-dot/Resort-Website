function Pricing() {
  const pricing = [
    {
      room: "Standard Room",
      price: "₹2,500 / Night",
      facility: "Free WiFi, Air Conditioning",
    },
    {
      room: "Deluxe Room",
      price: "₹4,000 / Night",
      facility: "Balcony, Breakfast, Mountain View",
    },
    {
      room: "Suite Room",
      price: "₹6,500 / Night",
      facility: "Living Area, Premium Service, Breakfast",
    },
  ];

  return (
    <section className="pt-28 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-emerald-700 font-semibold">
            Pricing
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Room Pricing
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Choose a room that suits your comfort and budget. Every booking
            includes quality service and a peaceful stay.
          </p>
        </div>

        {/* Pricing Table */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="w-full text-left">

            <thead className="bg-emerald-700 text-white">
              <tr>
                <th className="px-6 py-4">Room Type</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Facilities</th>
              </tr>
            </thead>

            <tbody>
              {pricing.map((item, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-6 py-5 font-semibold text-gray-800">
                    {item.room}
                  </td>

                  <td className="px-6 py-5 text-emerald-700 font-bold">
                    {item.price}
                  </td>

                  <td className="px-6 py-5 text-gray-600">
                    {item.facility}
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* Extra Notes */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">

          <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Booking Information
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li>✔ Free cancellation within 24 hours.</li>
              <li>✔ Check-In: 2:00 PM</li>
              <li>✔ Check-Out: 11:00 AM</li>
            </ul>
          </div>

          <div className="bg-white shadow-md rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              Included With Your Stay
            </h2>

            <ul className="space-y-2 text-gray-600">
              <li>✔ Complimentary WiFi</li>
              <li>✔ Free Parking</li>
              <li>✔ 24/7 Room Service</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Pricing;