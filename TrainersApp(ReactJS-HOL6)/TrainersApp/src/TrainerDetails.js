import React from 'react';
import { useParams, Link } from 'react-router-dom';
import TrainersMock from './TrainersMock';

// TrainerDetails component displays the full details of a single trainer
function TrainerDetails() {
  // Retrieve the id parameter from the URL
  const { id } = useParams();

  // Find the trainer in mock data whose TrainerId matches the URL id
  const trainer = TrainersMock.find(
    (t) => t.TrainerId === parseInt(id)
  );

  // If no trainer is found, show a message
  if (!trainer) {
    return (
      <div>
        <h2>Trainer not found</h2>
        <Link to="/trainers">Back to Trainers List</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Trainer Details</h2>
      <table border="1" cellPadding="8" cellSpacing="0">
        <tbody>
          <tr>
            <td><strong>Trainer ID</strong></td>
            <td>{trainer.TrainerId}</td>
          </tr>
          <tr>
            <td><strong>Name</strong></td>
            <td>{trainer.Name}</td>
          </tr>
          <tr>
            <td><strong>Email</strong></td>
            <td>{trainer.Email}</td>
          </tr>
          <tr>
            <td><strong>Phone</strong></td>
            <td>{trainer.Phone}</td>
          </tr>
          <tr>
            <td><strong>Technology</strong></td>
            <td>{trainer.Technology}</td>
          </tr>
          <tr>
            <td><strong>Skills</strong></td>
            <td>{trainer.Skills}</td>
          </tr>
        </tbody>
      </table>
      <br />
      <Link to="/trainers">Back to Trainers List</Link>
    </div>
  );
}

export default TrainerDetails;
