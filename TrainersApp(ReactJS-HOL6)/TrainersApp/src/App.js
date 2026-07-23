import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import TrainersList from './TrainersList';
import TrainerDetails from './TrainerDetails';

// App component sets up routing and the navigation menu
function App() {
  return (
    <BrowserRouter>
      <div>
        {/* Navigation menu */}
        <nav>
          <h1>Cognizant Academy - Trainers App</h1>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/trainers">Trainers List</Link>
            </li>
          </ul>
          <hr />
        </nav>

        {/* Route definitions */}
        <Routes>
          {/* / → Home component */}
          <Route path="/" element={<Home />} />

          {/* /trainers → TrainersList component */}
          <Route path="/trainers" element={<TrainersList />} />

          {/* /trainers/:id → TrainerDetails component */}
          <Route path="/trainers/:id" element={<TrainerDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
