import React from 'react';

class CountPeople extends React.Component {
  constructor(props) {
    super(props);
    // Initialize state with entry and exit counts
    this.state = {
      entrycount: 0,
      exitcount: 0
    };
  }

  // Increment entry count by 1
  UpdateEntry() {
    this.setState({ entrycount: this.state.entrycount + 1 });
  }

  // Increment exit count by 1
  UpdateExit() {
    this.setState({ exitcount: this.state.exitcount + 1 });
  }

  render() {
    return (
      <div>
        <h1>People Counter</h1>
        <p>Entry Count: {this.state.entrycount}</p>
        <p>Exit Count: {this.state.exitcount}</p>
        <button onClick={() => this.UpdateEntry()}>Login</button>
        <button onClick={() => this.UpdateExit()}>Exit</button>
      </div>
    );
  }
}

export default CountPeople;
