import React from "react";
import { FaFlag, FaUser, FaUserAlt } from "react-icons/fa";

const AvailablePlayers = ({ players }) => {
  console.log(players, "players");
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => {
          console.log(player);
          return (
            <div className="card bg-base-100 w-96 shadow-sm">
              <figure>
                <img src={player.playerImage} alt={player.name} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">
                  <FaUserAlt />
                  {player.name}
                </h2>
                <div className="flex justify-between items-center">
                  <FaFlag />
                  <p className="ml-2"> {player.country}</p>
                  <button className="btn">{player.type}</button>
                </div>
                <div className="divider"></div>
                <p>Rating - {player.rating}</p>
                <div className="flex justify-between items-center">
                  <p>{player.batStyle}</p>
                  <p className="text-right">{player.bowlingStyle}</p>
                </div>
                <div className="card-actions justify-end">
                  <p>Price: {player.price}</p>
                  <button className="btn">Choose Player</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvailablePlayers;
