//used to react components
import React from "react";

const PredictFood = () => {
// when click button function run
  const checkFood = async () => {
//to connect backend and front end
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        orders: 280,
        rating: 4.7,
      }),
    });

    const data = await response.json();

    alert(data.prediction);
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>

      <h1>Popular Food Prediction</h1>

      {/* Food Prediction Cards */}

      <div
        style={{
          border: "1px solid lightgray",
          padding: "20px",
          margin: "20px auto",
          width: "350px",
          borderRadius: "10px"
        }}
      >
        <h2>Chicken Salad</h2>
        <p>Ordered by 10 Members</p>
      </div>

      <div
        style={{
          border: "1px solid lightgray",
          padding: "20px",
          margin: "20px auto",
          width: "350px",
          borderRadius: "10px"
        }}
      >
        <h2>Clover Salad</h2>
        <p>Ordered by 5 Members</p>
      </div>

      <div
        style={{
          border: "1px solid lightgray",
          padding: "20px",
          margin: "20px auto",
          width: "350px",
          borderRadius: "10px"
        }}
      >
        <h2>Greek Salad</h2>
        <p>Ordered by 8 Members</p>
      </div>

      <div
        style={{
          border: "1px solid lightgray",
          padding: "20px",
          margin: "20px auto",
          width: "350px",
          borderRadius: "10px"
        }}
      >
        <h2>Veg Salad</h2>
        <p>Ordered by 6 Members</p>
      </div>

      {/* Prediction Button */}

      <button
        onClick={checkFood}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Predict Food
      </button>

    </div>
  );
};

export default PredictFood;