import heroImg from "./assets/Group.png";
import Furniture from "./assets/FurniShop.png";
import bars from "./assets/bars.svg";
import NewInStore from "./About";
import CheckIcon from "./Aside"
import Menu from "./Side"
import AllProducts from "./Crud";
import Testimonial from "./Footer"
import Imgx from "./Footer2"
const stats = [
  { number: "7", label: "Year Experience" },
  { number: "2", label: "Opened in the country" },
  { number: "10k+", label: "Furniture sold" },
  { number: "260+", label: "Variant Furniture" },
];

export default function App() {
  return (
    <>
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <header className="flex justify-between items-center px-6 lg:px-10 py-6 text-white">
        <img src={Furniture} alt="FurniShop" />
        <nav className="hidden lg:flex items-center gap-10 text-sm">
          <p>Home</p>
          <p>About</p>
          <p>Features</p>
          <p>Contact</p>
        </nav>
        <img className="lg:hidden w-6" src={bars} alt="Menu" />
      </header>
      <section className="flex-1 flex flex-col items-center justify-center text-white px-6 gap-6">
        <h1 className="text-3xl lg:text-5xl font-bold text-center leading-tight">
          Creative Home Simplify Your <br /> Furniture
        </h1>
        <p className="text-center text-sm lg:text-base max-w-xl opacity-90">
          Do i have consent to record this meeting gain locaion, root-and-branch,
          review, nor game plan who's the goto
        </p>
        <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg border border-white/30">
          Shop Now
        </button>
      </section>

      <section className="px-4 lg:px-10 pb-6 lg:pb-10">
        <div className="bg-[#1e6363] rounded-2xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center text-white py-6 px-4
                ${index % 2 === 0 ? "border-r border-white/30" : ""}
                ${index < 2 ? "border-b border-white/30 lg:border-b-0" : ""}
                ${index < 3 ? "lg:border-r lg:border-white/30" : ""}`}
            >
              <p className="text-3xl lg:text-4xl font-bold">{stat.number}</p>
              <p className="text-xs lg:text-sm mt-1 opacity-90">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
   <main>
    <CheckIcon/>
   </main>
   <aside>
   <NewInStore />
   </aside>
   <section>
    <Menu/>
   </section>
   <section>
   <AllProducts />
   </section>
   <footer>
    <Testimonial/>
   </footer>
   <footer>
    <Imgx/>
   </footer>
    </>
  );
}