import chairImg from "./assets/lui-peng-8NxTrV6i4WQ-unsplash 1.png";
import bedImg from "./assets/lui-peng-8NxTrV6i4WQ-unsplash.png";
import cupboardImg from "./assets/erik-mclean-Ij9nIghkI6k-unsplash.png";
import lightingImg from "./assets/sanibell-bv-g01h0WtY22s-unsplash.png";
const products = [
  { name: "Chair", image: chairImg },
  { name: "Bed", image: bedImg },
  { name: "Cupboard", image: cupboardImg },
  { name: "Lighting", image: lightingImg },
];

function ProductCard({ name, image }) {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      <img
        src={image}
        alt={name}
        className="h-44 w-full object-cover lg:h-56"
      />
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-semibold text-white drop-shadow">
        {name}
      </p>
    </div>
  );
}

export default function NewInStore() {
  return (
    <section className="bg-white px-6 py-12 lg:px-20 lg:py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        {/* Intro */}
        <div className="lg:w-1/3">
          {/* Mobile: title + subtitle side by side */}
          <div className="flex items-start justify-between gap-4 lg:flex-col lg:gap-4">
            <h2 className="text-xl font-bold text-gray-900 lg:text-3xl">
              New In Store Now
            </h2>
            <p className="max-w-[140px] text-right text-xs text-gray-600 lg:max-w-none lg:text-left lg:text-base">
              Get the latest items immediately with promo prices
            </p>
          </div>

          <a
            href="#"
            className="mt-6 hidden font-semibold text-gray-900 lg:inline-block"
          >
            Check All →
          </a>
        </div>

        {/* Product cards */}
        <div className="grid flex-1 grid-cols-2 gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}