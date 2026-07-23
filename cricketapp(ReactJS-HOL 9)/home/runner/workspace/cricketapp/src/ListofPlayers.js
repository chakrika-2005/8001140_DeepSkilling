import React from 'react';

function ListofPlayers() {
  var players = [
    { name: 'Virat Kohli', score: 85 },
    { name: 'Rohit Sharma', score: 92 },
    { name: 'Shikhar Dhawan', score: 65 },
    { name: 'KL Rahul', score: 55 },
    { name: 'MS Dhoni', score: 78 },
    { name: 'Hardik Pandya', score: 60 },
    { name: 'Ravindra Jadeja', score: 45 },
    { name: 'Jasprit Bumrah', score: 30 },
    { name: 'Mohammed Shami', score: 25 },
    { name: 'Yuzvendra Chahal', score: 68 },
    { name: 'Shubman Gill', score: 80 }
  ];

  // ES6 arrow function to filter players with score below 70
  var filteredPlayers = players.filter(player => player.score < 70);

  return (
    <div>
      <h2>List of Players</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Players with Score Below 70</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {filteredPlayers.map((player, index) => (
            <tr key={index}>
              <td>{player.name}</td>
              <td>{player.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListofPlayers;
