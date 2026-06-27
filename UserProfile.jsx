import React, { useState } from "react"

function UserProfile() {
  const players = {
    virat: {
      name: "Virat Kohli",
      role: "Batsman",
      country: "India",
    },
    rohit: {
      name: "Rohit Sharma",
      role: "Batsman",
      country: "India",
    },
    dhoni: {
      name: "MS Dhoni",
      role: "Wicketkeeper Batsman",
      country: "India",
    },
  };

  const [player, setPlayer] = useState(players.virat)

  return (
    <div className="container">
      <h2>User Profile Card</h2>

      <div className="card">
        <h3>Name: {player.name}</h3>
        <p><strong>Role:</strong> {player.role}</p>
        <p><strong>Country:</strong> {player.country}</p>
      </div>

      <div className="buttons">
        <button onClick={() => setPlayer(players.virat)}>
          Virat Kohli
        </button>

        <button onClick={() => setPlayer(players.rohit)}>
          Rohit Sharma
        </button>

        <button onClick={() => setPlayer(players.dhoni)}>
          MS Dhoni
        </button>
      </div>
    </div>
  )
}

export default UserProfile