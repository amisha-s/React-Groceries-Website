import React from "react";

const Footer = () => {
  return (
  
    <footer className="bg-gray-100 py-14 px-6 md:px-16 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Logo Section */}
        <div>
          <h2 className="text-3xl font-bold">
            Gr<span className="text-orange-500">o</span>cify
          </h2>

          <p className="text-gray-500 mt-6 text-sm leading-6">
            Bred for a high content of beneficial substances.
            <br />
            Our products are all fresh and healthy.
          </p>

          <p className="text-gray-500 text-sm mt-8">
            2025 © All Right Reserved
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-xl mb-6">Company</h3>

          <ul className="space-y-4 text-gray-600">
            <li>
              <a href="#" className="hover:text-orange-500">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                FAQ's
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-semibold text-xl mb-6">Support</h3>

          <ul className="space-y-4 text-gray-600">
            <li>
              <a href="#" className="hover:text-orange-500">
                Support center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Feedback
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-orange-500">
                Contact us
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-xl mb-6">Stay Connected</h3>

          <p className="text-gray-500 text-sm mb-6">
            Questions or Feedback?
            <br />
            we'd love to hear from you.
          </p>

          <div className="flex max-w-xs">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-l-md outline-none text-sm"
            />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 rounded-r-md transition">
              ❯
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};


export default Footer;
