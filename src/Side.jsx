import kitchenImg from "./assets/just.png";

export default function Menu() {
  return (
    <section className="bg-white px-6 py-12 lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl font-bold leading-snug text-gray-900 lg:text-4xl">
            The Best Furniture Manufacturer Of Your Choice
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-gray-600 lg:text-base">
            Furnitre power is a software as services for multipurpose business
            management system, especially for them who are running two or more
            business exploree the future Furnitre power is a software as
            services
          </p>
        </div>

        <img
          src={kitchenImg}
          alt="Modern kitchen furniture"
          className="w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}