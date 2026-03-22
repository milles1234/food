"use client";

import Link from "next/link";

export function Appbar() {
  return (
    <div>
      {/* Navigation Button */}
      <Link href="/LoginModel">
        <button className="bg-black text-white px-9 py-2 rounded-full cursor-pointer hover:bg-gray-800 transition-all font-medium">
          Sign In
        </button>
      </Link>
    </div>
  );
}
