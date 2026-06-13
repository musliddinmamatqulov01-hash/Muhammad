

import { useState } from "react";
import testimonialImg from "./assets/Rectangle 925.png";

const testimonials = [
  {
    name: "Josh Smith",
    role: "Manager of The New York Times",
    quote:
      "They are have a perfect touch for make something so professional, interest and useful for a lot of people.",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    name: "Jane Doe",
    role: "CEO of Design Co",
    quote:
      "Amazing quality furniture and excellent customer service. Highly recommended for everyone.",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  const prev = () =>
    setIndex(index === 0 ? testimonials.length - 1 : index - 1);
  const next = () =>
    setIndex(index === testimonials.length - 1 ? 0 : index + 1);

  return (
    <section className="bg-white px-6 py-16 lg:px-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Text */}
        <div className="order-1">
          <h2 className="text-3xl font-bold leading-snug text-gray-900 lg:text-4xl">
            What People Are Saying About Us
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <img
              src={current.avatar}
              alt={current.name}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="font-bold text-gray-900">{current.name}</p>
              <p className="text-sm text-gray-500">{current.role}</p>
            </div>
          </div>

          <p className="mt-6 italic leading-relaxed text-gray-600">
            "{current.quote}"
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gray-900 text-xl hover:bg-gray-100"
            >
              ←
            </button>
            <button
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1e6363] text-xl text-white hover:bg-[#174d4d]"
            >
              →
            </button>
          </div>
        </div>

        {/* Image — below text on mobile, right on desktop */}
        <img
          src={testimonialImg}
          alt="Customer living room"
          className="order-2 w-full rounded-2xl object-cover lg:order-2"
        />
      </div>
    </section>
  );
}
