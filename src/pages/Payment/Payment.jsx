import React, { useState } from "react";

const Payment = () => {

  const [showMap, setShowMap] = useState(false);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>

      <h1>Payment Page</h1>

      <div
        style={{
          maxWidth: "400px",
          margin: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "15px"
        }}
      >

        <input type="text" placeholder="Enter Name" />
        <input type="text" placeholder="Card Number" />
        <input type="text" placeholder="Expiry Date" />
        <input type="text" placeholder="CVV" />

        <button onClick={() => setShowMap(true)}>
          Proceed Payment
        </button>

      </div>

      {showMap && (
        <div style={{ marginTop: "30px" }}>

          <h2>Order Delivery Route</h2>

          <p>
            From: Kannan Bakery <br />
            To: JC College Mysore <br />
            Approx Distance: 3 - 5 KM
          </p>

          <iframe
            src="https://www.google.com/maps?q=Kannan+Bakery+Mysore+to+JC+College+Mysore&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Delivery Route"
          ></iframe>

        </div>
      )}

    </div>
  );
};

export default Payment;