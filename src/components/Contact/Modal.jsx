import React, { useState } from "react";

// Main Modal component
export function Modal({ onClose }) {
  const [step, setStep] = useState(1);

  // Step handling
  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-transparent bg-opacity-40 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-[62px] shadow-lg flex flex-col items-end
          w-full 
          p-10 md:p-[40px_80px_80px_80px]
          gap-8
          sm:max-w-[700px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-10 right-10 text-gray-600 hover:text-gray-800 text-3xl"
          onClick={onClose}
        >
          ×
        </button>

        {/* Step 1: Book an Appointment */}
        {step === 1 && (
          <div className="w-full">
            <h2
              className="text-center text-3xl font-bold text-[#CDA7A6] mb-6 tracking-wider font-['Cinzel']"
              style={{ letterSpacing: "0.1em" }}
            >
              BOOK AN APPOINTMENT
            </h2>
            <p className="text-center text-lg mb-8 text-gray-700 font-['Poppins']">
              Fill out the form below to request your appointment
            </p>
            <div className="flex justify-center">
              <button
                className="bg-[#7A9586] text-white font-semibold rounded-full px-8 py-3 text-lg mt-10 hover:bg-opacity-90 transition-colors"
                onClick={handleNext}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Select Nearest Location */}
        {step === 2 && <LocationStep onBack={handleBack} onNext={handleNext} />}

        {/* Step 3: Appointment Form */}
        {step === 3 && (
          <AppointmentForm onBack={handleBack} onClose={onClose} />
        )}
      </div>
    </div>
  );
}

// Appointment Form Component
function AppointmentForm({ onBack, onClose }) {
  return (
    <div className="w-full max-w-[1000px] flex flex-col items-center gap-6">
      <h2 className="text-center text-3xl font-bold text-[#CDA7A6] mb-2 tracking-wider font-['Cinzel']">
        APPOINTMENT DETAILS
      </h2>

      <form className="w-full flex flex-col gap-4 items-center">
        <div className="w-full space-y-6">
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            required
            className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
          />
          <input
            type="email"
            placeholder="Email"
            required
            className="w-full border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
          />

          <div className="w-full flex flex-col md:flex-row gap-4">
            <select
              required
              className="flex-1 border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
              defaultValue=""
            >
              <option value="" disabled>
                Select Services
              </option>
              <option>Haircut</option>
              <option>Coloring</option>
              <option>Spa</option>
            </select>

            <select
              required
              className="flex-1 border rounded-full px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[#7A9586]"
              defaultValue=""
            >
              <option value="" disabled>
                Preferred time
              </option>
              <option>10:00 AM</option>
              <option>12:00 PM</option>
              <option>2:00 PM</option>
            </select>
          </div>

          <div className="w-full flex gap-8 justify-center mt-2">
            <label className="flex items-center gap-2">
              <input type="radio" name="serviceType" value="home" />
              Home Services
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="serviceType" value="salon" />
              Salon Service
            </label>
          </div>
        </div>

        <div className="flex gap-4 mt-8 w-full justify-end">
          <button
            type="button"
            className="bg-gray-200 text-gray-700 rounded-full px-6 py-2 font-semibold hover:bg-gray-300"
            onClick={onBack}
          >
            Back
          </button>
          <button
            type="submit"
            className="bg-[#7A9586] text-white rounded-full px-8 py-3 font-semibold hover:bg-opacity-90 transition"
          >
            CONFIRM APPOINTMENT
          </button>
        </div>
      </form>
    </div>
  );
}

// Location selection step (updated)
function LocationStep({ onBack, onNext }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="w-full flex flex-col items-center gap-8">
      <h2
        className="text-center text-3xl font-bold text-[#CDA7A6] mb-2 tracking-wider font-['Cinzel']"
        style={{ letterSpacing: "0.1em" }}
      >
        SELECT YOUR NEAREST LOCATION
      </h2>
      <p className="text-center text-lg mb-4 text-gray-700 font-['Poppins']">
        Choose the Vave Salon branch closer to you
      </p>
      <div className="flex flex-col md:flex-row gap-6 w-full justify-center ">
        {/* Madhapur */}
        <button
          className={`flex-1 flex flex-col items-center border-2 rounded-3xl p-8 transition
            ${
              selected === "madhapur"
                ? "border-[#7A9586] bg-[#6B867D] hover:bg-[#6B867D]"
                : "border-[#e5e5e5] bg-white "
            }
            hover:border-[#7A9586]
          `}
          onClick={() => setSelected("madhapur")}
        >
          <div className="mb-4 ">
            <span className="inline-block bg-[#e9f0ed] p-3 rounded-full">
              <svg width="24" height="24" fill="#7A9586" viewBox="0 0 24 24">
                <path d="M12 22s8-7.582 8-12A8 8 0 0 0 4 10c0 4.418 8 12 8 12zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
            </span>
          </div>
          <span className="font-bold text-lg text-[#CDA7A6] mb-2 font-['Cinzel']">
            MADHAPUR HYDERABAD
          </span>
          <span className="text-base text-gray-700 font-['Poppins']">
            Salon & Home Service
          </span>
        </button>
        {/* Gachibowli */}
        <button
          className={`flex-1 flex flex-col items-center border-2 rounded-3xl p-8 transition
            ${
              selected === "gachibowli"
                ? "border-[#7A9586] bg-[#6B867D] hover:bg-[#6B867D]"
                : "border-[#e5e5e5] bg-white"
            }
            hover:border-[#7A9586]
          `}
          onClick={() => setSelected("gachibowli")}
        >
          <div className="mb-4">
            <span className="inline-block bg-[#e9f0ed] p-3 rounded-full">
              <svg width="24" height="24" fill="#7A9586" viewBox="0 0 24 24">
                <path d="M12 22s8-7.582 8-12A8 8 0 0 0 4 10c0 4.418 8 12 8 12zm0-9a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
            </span>
          </div>
          <span className="font-bold text-lg text-[#CDA7A6] mb-2 font-['Cinzel']">
            GACHIBOWLI HYDERABAD
          </span>
          <span className="text-base text-gray-700 font-['Poppins']">
            Salon Service only
          </span>
        </button>
      </div>

      <div className="flex gap-4 mt-8">
        <button
          className="bg-gray-200 text-gray-700 rounded-full px-6 py-2 font-semibold hover:bg-gray-300"
          onClick={onBack}
        >
          Back
        </button>
        <button
          className={`bg-[#7A9586] text-white rounded-full px-8 py-3 font-semibold transition-colors
            ${
              selected ? "hover:bg-opacity-90" : "opacity-50 cursor-not-allowed"
            }`}
          disabled={!selected}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}
