const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              ShopEase
            </h3>

            <p className="text-sm leading-7">
              Your trusted destination for quality products,
              modern fashion, and exceptional shopping experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-3">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>

              <li>
                <a href="/" className="hover:text-white transition">
                  Products
                </a>
              </li>

              <li>
                <a href="/" className="hover:text-white transition">
                  About
                </a>
              </li>

              <li>
                <a href="/" className="hover:text-white transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Customer Service
            </h4>

            <ul className="space-y-3">
              <li>Help Center</li>
              <li>Returns</li>
              <li>Shipping Info</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Stay Updated
            </h4>

            <p className="text-sm mb-4">
              Subscribe to receive new offers and updates.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-l-lg text-black outline-none"
              />

              <button className="bg-white text-black px-5 rounded-r-lg font-semibold hover:bg-gray-200 transition">
                Join
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} MerkatoStore. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;