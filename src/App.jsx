// src/App.jsx
import React from "react";
import MainPage from "./front/exa/mainpage";  
import WeatherDisplay from "./front/exa/WeatherDisplay";  
function App() {
  return (
    <div>
      <MainPage />  {/* This will show your main page */}
      <WeatherDisplay />
    </div>
  );
}

export default App;
