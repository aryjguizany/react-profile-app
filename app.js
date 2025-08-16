// src/App.js
import React, { Component } from "react";
import profileImg from "./react_user_profile_card.png"; // Import the image from src

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Aryj Guizany",
        bio: "I am a web developer learning React!",
        imgSrc: profileImg, // Use the imported variable here
        profession: "Frontend Developer",
      },
      shows: false, // Boolean to toggle profile visibility
      timeSinceMount: 0, // Time since the component mounted
    };
  }

  componentDidMount() {
    // Start a timer that updates every second
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear the timer when the component is unmounted
    clearInterval(this.interval);
  }

  toggleShow = () => {
    // Toggle the visibility of the profile
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div>
            <img src={person.imgSrc} alt="Profile" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p>{person.profession}</p>
          </div>
        )}

        <p>Time since mount: {timeSinceMount} seconds</p>
      </div>
    );
  }
}

export default App;
