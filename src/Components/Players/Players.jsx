import React, { use, useState } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';
import selectedPlayers from '../selectedPlayers/selectedPlayers';

const Players = ({fetchPlayer}) => {
    const players = use(fetchPlayer);
    console.log(players)
    const [selectedType, setSelectedType] = useState("Available")
    
    return (
        <div className='container mx-auto'>
            <div className="flex justify-between items-center mt-2 mb-2">
                {selectedType === "Available"?<h2 className="font-bold text-2xl"> Available Players</h2> : <h2 className="font-bold text-2xl"> Selected Players(2/6)</h2>}
                <div className="">
                    <button  onClick={() => setSelectedType("Available")}
            className={`btn ${selectedType === "Available" ? " bg-[#139239]" : ""} rounded-r-none`}>Available</button>
                    <button  onClick={() => setSelectedType("Selected")}
            className={`btn ${selectedType === "Selected" ? " bg-[#139239]" : ""} rounded-r-none`}>Selected(0)</button>
                </div>
            </div>
            {selectedType === "Available"? <AvailablePlayers players = {players}></AvailablePlayers>: <selectedPlayers></selectedPlayers>}
        </div>
    );
};

export default Players;