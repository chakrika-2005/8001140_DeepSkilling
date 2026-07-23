import React from 'react';
import '../Stylesheets/mystyle.css';

// CalculateScore is a function component that accepts student details as props
// and calculates the average score as a percentage
function CalculateScore(props) {

  // Calculate average score: (Total marks obtained / Goal marks) * 100
  const averageScore = (props.Total / props.Goal) * 100;

  return (
    <div className="container">
      <h1>Student Management Portal</h1>
      <h2>Score Calculator</h2>

      <table className="score-table">
        <tbody>
          <tr>
            <td className="label">Student Name</td>
            <td className="value">{props.Name}</td>
          </tr>
          <tr>
            <td className="label">School</td>
            <td className="value">{props.School}</td>
          </tr>
          <tr>
            <td className="label">Total Marks Obtained</td>
            <td className="value">{props.Total}</td>
          </tr>
          <tr>
            <td className="label">Goal (Maximum Marks)</td>
            <td className="value">{props.Goal}</td>
          </tr>
          <tr>
            <td className="label">Average Score</td>
            <td className="value average">{averageScore.toFixed(2)}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default CalculateScore;
