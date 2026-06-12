
const categories = [
  {
    title: "Fashion",
    emoji: "👕",
    description: "Discover the latest trends.",
  },
  {
    title: "Electronics",
    emoji: "📱",
    description: "Find the technology you need.",
  },
  {
    title: "Accessories",
    emoji: "👜",
    description: "Complete your everyday style.",
  },
];

const Hero = () => {
  return (
    <section className="bg--gradient-to-r from-orange-50 via-white to-orange-50">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* BRAND (TOP LEFT) */}
        <div className="text-2xl font-extrabold text-orange-600 tracking-wide">
          MercatoStore
        </div>

        {/* NAVIGATION (TOP RIGHT) */}
        <div className="hidden md:flex gap-6 text-gray-600 font-medium items-center">

          <a href="#" className="hover:text-orange-500 transition">
            Home
          </a>

          <a href="#" className="hover:text-orange-500 transition">
            Products
          </a>

          <a href="#" className="hover:text-orange-500 transition">
            Cart
          </a>

          <a href="#" className="hover:text-orange-500 transition">
            Contact
          </a>

        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">

        {/* MAIN TEXT */}
        <div className="text-center max-w-4xl mx-auto">

          <p className="text-orange-600 font-semibold uppercase tracking-widest">
            Your Everyday Marketplace
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Everything You Need,
            <span className="block text-orange-500">
              All in One Place
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Shop quality products at the best prices.
            Fashion, electronics, and accessories all in one trusted platform.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition duration-300 hover:-translate-y-1">
              Shop Now
            </button>

            <button className="border border-orange-500 text-orange-500 px-8 py-3 rounded-full font-medium hover:bg-orange-500 hover:text-white transition duration-300">
              Explore Products
            </button>

          </div>
        </div>

        {/* CATEGORY CARDS */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {categories.map((category) => (
            <div
              key={category.title}
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >

              {/* ICON */}
              <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                {category.emoji}
              </div>

              {/* TITLE */}
              <h3 className="mt-5 text-2xl font-bold text-gray-900">
                {category.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-3 text-gray-600">
                {category.description}
              </p>

              {/* LINK */}
              <div className="mt-6 text-orange-500 font-semibold flex items-center gap-2">
                Explore
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Hero;