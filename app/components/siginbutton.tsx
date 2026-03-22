"use client";

import { signIn } from "next-auth/react";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginModel() {
  const router = useRouter();

  return (
    // Backdrop: Covers the whole screen
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
      {/* Sidebar: Slides in from the right */}
      <div className="bg-white w-full max-w-[500px] h-screen p-10 relative shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Close Button: Using router.back() to close the "page" */}
        <button
          onClick={() => router.back()}
          className="absolute top-8 left-8 hover:text-orange-500 transition-colors"
        >
          <X size={28} strokeWidth={1.5} />
        </button>

        <div className="mt-20 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-[#282c3f]">Login</h1>
            <p className="mt-2 text-sm text-gray-600">
              or{" "}
              <span className="text-[#fc8019] font-medium cursor-pointer">
                create an account
              </span>
            </p>
            <div className="w-8 h-[2px] bg-black mt-4"></div>
          </div>

          {/* Swiggy Style Image */}
          <img
            src="https://res.cloudinary.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/Image-login_btpq7r"
            alt="Login icon"
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Input with the specific Swiggy border-box feel */}
        <div className="mt-10">
          <div className="border border-gray-300 p-5 focus-within:shadow-md transition-shadow">
            <input
              type="tel"
              placeholder="Phone number"
              className="w-full outline-none text-lg font-light text-gray-700 placeholder:text-gray-400"
            />
          </div>

          <button
            onClick={() => signIn("google")}
            className="w-full bg-[#fc8019] text-white py-4 mt-5 font-bold text-sm tracking-wide hover:shadow-lg transition-all uppercase"
          >
            Login with Google
          </button>

          <p className="text-[11px] text-[#686b78] mt-3 font-medium">
            By clicking on Login, I accept the{" "}
            <span className="text-[#282c3f] font-bold cursor-pointer">
              Terms & Conditions & Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
