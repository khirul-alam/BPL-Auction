import React, { use } from 'react';
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';

const Players = ({fetchPlayer}) => {
    const players = use(fetchPlayer);
    console.log(players)
    return (
        <div>
            <AvailablePlayers players = {players}></AvailablePlayers>
        </div>
    );
};

export default Players;