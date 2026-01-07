import React from "react";

const Start = () => {
  return (
    <div className="flex items-center justify-center px-[80px] py-[50px] bg-black/95">
      <div
        className="
          w-[90%]
          p-[80px]
          text-white
          bg-cover bg-center
        "
        style={{
          backgroundImage: "url('/public/Background Images.png')",
        }}
      >
        <div className="flex items-center justify-between gap-10">
          {/* text */}
          <div className="leading-[35px] max-w-[700px]">
            <h1 className="text-3xl font-bold mb-2">
              Start your free trial today!
            </h1>
            <p className="text-gray-400">
              This is a clear and concise call to action that encourages users to
              sign up for a free.
            </p>
          </div>

          {/* button */}
          <button
            className="
              px-6 py-4
              bg-red-600 text-white
              rounded-md
              hover:bg-white hover:text-red-600
              transition
              whitespace-nowrap
              hover:cursor-pointer
            "
          >
            Start a Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Start;