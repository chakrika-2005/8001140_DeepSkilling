import React from 'react';
import CalculateScore from './Components/CalculateScore';

// App component renders the CalculateScore component with sample student data
function App() {
  return (
    <div>
      <CalculateScore
        Name="John Smith"
        School="Springfield High School"
        Total={430}
        Goal={500}
      />
    </div>
  );
}

export default App;
