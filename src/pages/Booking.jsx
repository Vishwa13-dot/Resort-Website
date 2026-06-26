import bookingImage from "../assets/hero.jpg";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const BookingSchema = Yup.object({
  name: Yup.string()
    .min(3, "Enter at least 3 characters")
    .required("Full Name is required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number")
    .required("Phone Number is required"),

  room: Yup.string().required("Please select a room"),

  checkIn: Yup.string().required("Select Check-In date"),

  checkOut: Yup.string().required("Select Check-Out date"),
});

function Booking() {
  return (
    <section className="pt-28 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="uppercase tracking-widest text-emerald-700 font-semibold">
            Booking
          </p>

          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Book Your Stay
          </h1>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Fill in the details below to reserve your room at Green Haven Resort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div>
            <img
              src={bookingImage}
              alt="Booking"
              className="rounded-xl shadow-lg w-full h-[650px] object-cover"
            />
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-lg p-8">

            <Formik
              initialValues={{
                name: "",
                email: "",
                phone: "",
                room: "",
                checkIn: "",
                checkOut: "",
              }}
              validationSchema={BookingSchema}
              onSubmit={(values, { resetForm }) => {
                alert("Booking Submitted Successfully!");
                console.log(values);
                resetForm();
              }}
            >
              <Form className="space-y-5">

                <div>
                  <label className="font-medium text-gray-700">
                    Full Name
                  </label>

                  <Field
                    type="text"
                    name="name"
                    placeholder="Enter Full Name"
                    className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                  />

                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label className="font-medium text-gray-700">
                    Email
                  </label>

                  <Field
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                  />

                  <ErrorMessage
                    name="email"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label className="font-medium text-gray-700">
                    Phone Number
                  </label>

                  <Field
                    type="text"
                    name="phone"
                    placeholder="Enter Phone Number"
                    className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                  />

                  <ErrorMessage
                    name="phone"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div>
                  <label className="font-medium text-gray-700">
                    Room Type
                  </label>

                  <Field
                    as="select"
                    name="room"
                    className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                  >
                    <option value="">Select Room</option>
                    <option value="Standard Room">Standard Room</option>
                    <option value="Deluxe Room">Deluxe Room</option>
                    <option value="Suite Room">Suite Room</option>
                  </Field>

                  <ErrorMessage
                    name="room"
                    component="p"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">

                  <div>
                    <label className="font-medium text-gray-700">
                      Check-In
                    </label>

                    <Field
                      type="date"
                      name="checkIn"
                      className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                    />

                    <ErrorMessage
                      name="checkIn"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="font-medium text-gray-700">
                      Check-Out
                    </label>

                    <Field
                      type="date"
                      name="checkOut"
                      className="w-full mt-2 border rounded-lg px-4 py-3 outline-none focus:border-emerald-700"
                    />

                    <ErrorMessage
                      name="checkOut"
                      component="p"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 text-white py-3 rounded-lg hover:bg-emerald-800 transition"
                >
                  Confirm Booking
                </button>

              </Form>
            </Formik>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Booking;