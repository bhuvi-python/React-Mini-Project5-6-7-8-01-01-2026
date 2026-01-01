import React, { Component } from "react";

class Timer extends Component {
  constructor(props) {
    super(props);

    // Initial state
    this.state = {
      currentTime: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {
    // Start timer
    this.timerID = setInterval(() => {
      this.setState({
        currentTime: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Clear timer to avoid memory leak
    clearInterval(this.timerID);
  }

  render() {
    return (
      <div>
        <h2>Current Time</h2>
        <p>{this.state.currentTime}</p>
      </div>
    );
  }
}

export default Timer;
