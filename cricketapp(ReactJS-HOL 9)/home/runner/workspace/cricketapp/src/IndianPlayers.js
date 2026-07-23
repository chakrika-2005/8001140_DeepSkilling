import React from 'react';

function IndianPlayers() {
  // Array of Indian team players
  var indianPlayers = [
    'Virat Kohli',
    'Rohit Sharma',
    'Shikhar Dhawan',
    'KL Rahul',
    'MS Dhoni',
    'Hardik Pandya',
    'Ravindra Jadeja',
    'Jasprit Bumrah',
    'Mohammed Shami',
    'Yuzvendra Chahal',
    'Shubman Gill'
  ];

  // ES6 Destructuring to separate Odd and Even Team Players
  var oddTeamPlayers = indianPlayers.filter((player, index) => index % 2 !== 0);
  var evenTeamPlayers = indianPlayers.filter((player, index) => index % 2 === 0);

  // Two arrays for T20 and Ranji Trophy players
  var T20Players = ['Virat Kohli', 'Rohit Sharma', 'KL Rahul', 'Hardik Pandya', 'Jasprit Bumrah'];
  var RanjiTrophyPlayers = ['Shikhar Dhawan', 'MS Dhoni', 'Ravindra Jadeja', 'Mohammed Shami', 'Yuzvendra Chahal', 'Shubman Gill'];

  // ES6 Spread Operator to merge the two arrays
  var mergedPlayers = [...T20Players, ...RanjiTrophyPlayers];

  return (
    <div>
      <h2>Indian Players</h2>

      <h3>Odd Team Players</h3>
      <ul>
        {oddTeamPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>

      <h3>Even Team Players</h3>
      <ul>
        {evenTeamPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>

      <h3>T20 Players</h3>
      <ul>
        {T20Players.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>

      <h3>Ranji Trophy Players</h3>
      <ul>
        {RanjiTrophyPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>

      <h3>Merged Players (T20 + Ranji Trophy)</h3>
      <ul>
        {mergedPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>
    </div>
  );
}

export default IndianPlayers;
