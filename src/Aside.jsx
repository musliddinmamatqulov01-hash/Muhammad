import aboutImg from "./assets/lui-peng-8NxTrV6i4WQ-unsplash 1.png";

const features = [
  {
    title: "Valuation Services",
    desc: "Sometimes features require a short description. This can be detailed description",
  },
  {
    title: "Development of Furniture Modelss",
    desc: "Sometimes features require a short description. This can be detailed description",
  },
];

function CheckIcon() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm text-white">
      ✓
    </span>
  );
}

export default function About() {
  return (
    <section className="bg-white px-6 py-12 lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="order-1 lg:order-2">
          <h2 className="text-2xl font-bold leading-snug text-gray-900 lg:text-4xl">
            We Create Your Home More Aestetic
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-gray-600 lg:text-base">
            Furnitre power is a software as services for multiperpose business
            management system,
          </p>

          <ul className="mt-8 flex flex-col gap-8">
            {features.map((item) => (
              <li key={item.title} className="flex gap-4">
                <CheckIcon />
                <div>
                  <p className="font-bold text-gray-900">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <img
          src={aboutImg}
          alt="Living room furniture"
          className="order-2 w-full rounded-2xl object-cover lg:order-1"
        />
      </div>
    </section>
  );
}