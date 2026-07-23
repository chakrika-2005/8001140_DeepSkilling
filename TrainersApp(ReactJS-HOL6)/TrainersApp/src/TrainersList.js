import React from 'react';
import { Link } from 'react-router-dom';
import TrainersMock from './TrainersMock';

// TrainersList component displays all trainer names as clickable links
function TrainersList() {
  return (
    <div>
      <h2>Trainers List</h2>
      <ul>
        {TrainersMock.map((trainer) => (
          <li key={trainer.TrainerId}>
            {/* Each trainer name links to the TrainerDetails page with their ID */}
            <Link to={`/trainers/${trainer.TrainerId}`}>
              {trainer.Name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TrainersList;
