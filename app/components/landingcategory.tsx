import React from "react";
import Image from "next/image";
import Biryani from "../assets/Biryani.avif";
import Pizza from "../assets/Pizza.avif";
import Burger from "../assets/Burger.avif";
import Cake from "../assets/Cake.avif";
import Chinese from "../assets/Chinese.avif";
import Shawarma from "../assets/Shawarma.avif";
import Pastry from "../assets/Pastry.avif";
import PavBhaji from "../assets/Pav Bhaji.avif";
import Pasta from "../assets/Pasta.avif";
import CholeBhature from "../assets/Chole Bhature.avif";
import Coffee from "../assets/Coffee.avif";
import Dosa from "../assets/Dosa.avif";
import Noodles from "../assets/Noodles.avif";
import Momo from "../assets/Momo.avif";
import Samosa from "../assets/Samosa.avif";
import Rolls from "../assets/Rolls.avif";
import Desserts from "../assets/Desserts.avif";

const categories = [
  { name: "Biryani", img: Biryani },
  { name: "Pizza", img: Pizza },
  { name: "Burger", img: Burger },
  { name: "Cake", img: Cake },
  { name: "Chinese", img: Chinese },
  { name: "Shawarma", img: Shawarma },
  { name: "Pastry", img: Pastry },
  { name: "Pav Bhaji", img: PavBhaji },
  { name: "Pasta", img: Pasta },
  { name: "Chole Bhature", img: CholeBhature },
  { name: "Coffee", img: Coffee },
  { name: "Dosa", img: Dosa },
  { name: "Noodles", img: Noodles },
  { name: "Momo", img: Momo },
  { name: "Samosa", img: Samosa },
  { name: "Rolls", img: Rolls },
  { name: "Desserts", img: Desserts },
];

const LandingCategory = () => {
  return (
    <div className="mt-12 px-12 py-10 bg-[#f2f2f2]">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-10 text-gray-900">
        Order our best food options
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-y-10 gap-x-6">
        {categories.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center cursor-pointer group"
          >
            {/* Image */}
            <div className="w-24 h-24 flex items-center justify-center">
              <Image
                src={item.img}
                alt={item.name}
                width={100}
                height={100}
                className="object-contain group-hover:scale-110 transition duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingCategory;
