import smartwatch from "../assets/smartwatch.jpg";
import earphod from "../assets/earphod.jpg";
import laptop from "../assets/laptop.png";
import smartphone from "../assets/smartphone.jpg";
import smarttv from "../assets/smarttv.jpg";



const products = [
  {
    id: 1,
    name: "Smart Watch",
    price: "5000 ETB",
     image: smartwatch,
  },
  {
    id: 2,
    name: "Premium Earphods",
    price: "9000 ETB",
    image: earphod,
  },
  {
    id: 3,
    name: "Laptop",
    price: "5000 ETB",
    image: laptop,
  },
  {
    id: 4,
    name: "Smart Phone",
    price: "30000 ETB",
    image: smartphone,
  },
  {
    id: 5,
    name: "Smart TV",
    price: "95000 ETB",
    image: smarttv,
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured Products
          </h2>

          <p className="text-gray-600 mt-4">
            Discover our best-selling products loved by customers.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-lg">
                  {product.name}
                </h3>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold">
                    {product.price}
                  </span>

                  <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;