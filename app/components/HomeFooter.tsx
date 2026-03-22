import React from "react";
import { Linkedin, Instagram, Facebook, Twitter, Ghost } from "lucide-react";

const Footer: React.FC = () => {
  const companyLinks = [
    "About Us",
    "Swiggy Corporate",
    "Careers",
    "Team",
    "Swiggy One",
    "Swiggy Instamart",
    "Swiggy Dineout",
  ];

  const contactLinks = ["Help & Support", "Partner With Us", "Ride With Us"];
  const legalLinks = ["Terms & Conditions", "Cookie Policy", "Privacy Policy"];
  const cities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
  ];
  const lifeLinks = ["Explore With Swiggy", "Swiggy News", "Snackables"];

  return (
    <footer className="bg-white text-[#02060c] py-12 px-8 font-sans border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo and Copyright */}
        <div className="col-span-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl font-black text-[#fc8019]">Swiggy</span>
          </div>
          <p className="text-gray-500 text-sm">© 2025 Swiggy Limited</p>
        </div>

        {/* Company Column */}
        <div>
          <h3 className="font-bold text-lg mb-4">Company</h3>
          <ul className="space-y-3">
            {companyLinks.map((link) => (
              <li
                key={link}
                className="text-gray-600 hover:text-black cursor-pointer transition-colors"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Legal Column */}
        <div>
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-4">Contact us</h3>
            <ul className="space-y-3">
              {contactLinks.map((link) => (
                <li
                  key={link}
                  className="text-gray-600 hover:text-black cursor-pointer"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li
                  key={link}
                  className="text-gray-600 hover:text-black cursor-pointer"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Available In Column */}
        <div>
          <h3 className="font-bold text-lg mb-4">Available in:</h3>
          <ul className="space-y-3 mb-4">
            {cities.map((city) => (
              <li
                key={city}
                className="text-gray-600 hover:text-black cursor-pointer"
              >
                {city}
              </li>
            ))}
          </ul>
        </div>

        {/* Life at Swiggy & Socials */}
        <div>
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-4">Life at Swiggy</h3>
            <ul className="space-y-3">
              {lifeLinks.map((link) => (
                <li
                  key={link}
                  className="text-gray-600 hover:text-black cursor-pointer"
                >
                  {link}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4">Social Links</h3>
            <div className="flex gap-4">
              <Linkedin className="w-5 h-5 cursor-pointer hover:text-[#fc8019]" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-[#fc8019]" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-[#fc8019]" />
              <Ghost className="w-5 h-5 cursor-pointer hover:text-[#fc8019]" />{" "}
              {/* Placeholder for Pinterest */}
              <Twitter className="w-5 h-5 cursor-pointer hover:text-[#fc8019]" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
