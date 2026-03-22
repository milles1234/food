"use client";

import React from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import Link from "next/link";
import veggies from "../../assets/Veggies.avif";
import sushi from "../../assets/Sushi.avif";
import foodCard from "../../assets/card1.avif";
import groceryCard from "../../assets/card2.avif";
import dineoutCard from "../../assets/card3.avif";

import LandingCategory from "../../components/landingcategory";
import LoginMoadel from "@/app/components/siginbutton";
import Footer from "@/app/components/HomeFooter";
import { Appbar } from "@/app/components/appbar";

const Landing = () => {
  return (
    <div className="bg-primary text-white min-h-screen relative overflow-hidden">
      {/* LEFT IMAGE */}
      <Image
        src={veggies}
        alt="veggies"
        className="absolute left-0 top-20 w-72 md:w-96 -translate-x-10"
      />

      {/* RIGHT IMAGE */}
      <Image
        src={sushi}
        alt="sushi"
        className="absolute right-0 top-20 w-72 md:w-96 translate-x-10"
      />

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-16 py-6 relative z-10">
        <div className="text-2xl font-bold">Swiggy</div>

        <div className="flex items-center gap-6">
          <p className="cursor-pointer">Swiggy Corporate</p>
          <p className="cursor-pointer">Partner with us</p>

          <button className="border border-white px-5 py-2 rounded-full cursor-pointer">
            Get the App
          </button>
          <Appbar />
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="flex flex-col items-center text-center mt-20 relative z-10">
        <h1 className="text-5xl font-bold max-w-3xl leading-tight">
          Order food & groceries. Discover best restaurants. Swiggy it!
        </h1>

        {/* SEARCH */}
        <div className="flex gap-4 mt-10 w-full max-w-2xl">
          <input
            className="flex-1 px-4 py-3 rounded-full text-black bg-white"
            placeholder="Enter your delivery location"
          />
          <input
            className="flex-1 px-4 py-3 rounded-full text-black bg-white"
            placeholder="Search for restaurant, item or more"
          />
        </div>
      </div>

      {/* CARDS */}
      <div className="flex justify-center gap-6 mt-16 relative z-10">
        {[foodCard, groceryCard, dineoutCard].map((img, i) => (
          <div
            key={i}
            className="hover:scale-105 transition duration-300 cursor-pointer"
          >
            <Image
              src={img}
              alt="card"
              width={260}
              height={160}
              className="rounded-3xl shadow-lg"
            />
          </div>
        ))}
      </div>

      {/* CATEGORY SECTION */}
      <LandingCategory />
      <Footer />
    </div>
  );
};

export default Landing;
