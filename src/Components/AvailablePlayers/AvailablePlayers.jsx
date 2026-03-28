import React from "react";
import { FaFlag, FaUser, FaUserAlt } from "react-icons/fa";

const AvailablePlayers = ({ players }) => {
  console.log(players, "players");
  return (
    <div className="container mx-auto">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            <FaUserAlt />
            Card Title
          </h2>
          <div className="flex justify-between items-center">
            <FaFlag/>
            <p className="ml-2"> Country</p> 
            <button className="btn">All Rounder</button>
          </div>
          <div className="divider"></div>
          <p>Rating</p>
          <div className="flex justify-between items-center">
            <p>Bating Type</p>
            <p className="text-right">Bowling Type</p>
          </div>
          <div className="card-actions justify-end">
            <p>Price</p>
            <button className="btn">Choose Player</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayers;
