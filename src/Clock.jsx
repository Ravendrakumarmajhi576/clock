import React, { useState, useEffect } from "react";
import "./App.css";

function Clock() {
  const [time, setTime] = useState(new Date());
  const [color, setColor] = useState("#00ff7f");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);


  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return {
      hours: hours.toString().padStart(2, "0"),
      minutes: minutes.toString().padStart(2, "0"),
      seconds: seconds.toString().padStart(2, "0"),
      ampm,
    };
  };

  const { hours, minutes, seconds, ampm } = formatTime(time);

  return (
    
      


      <div className="clock-container">
        <div
          className="digital-clock"
          style={{ color: color, textShadow: `0 0 0px ${color}, 0 0 0px ${color}, 0 0 0px ${color}` }}>


          <p className="showtext"> {hours}:{minutes}:{seconds} <span className="ampm">{ampm}</span>  </p>

        </div>

        <select
          className="select-color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="#00ff7f">Green</option>
          <option value="#1E90FF">Blue</option>
          <option value="#FF4500">Orange</option>
          <option value="#FF1493">Pink</option>
          <option value="#FFD700">Yellow</option>
          <option value="#FFFFFF">White</option>
        </select>

        <div className="time-display">
          <p className="currenttime">Current Time: {hours}:{minutes}:{seconds} {ampm}</p>
        </div>
      </div>



      

    
  );
}

export default Clock;
