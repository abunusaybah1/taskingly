import React from "react";

const auth = () => {
  return (
    <div className="flex w-full items-center justify-center min-h-screen bg-blue-200">
      <form action="" className="w-full flex flex-col bg-white p-12 rounded shadow gap-4  max-w-lg">
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default auth;
