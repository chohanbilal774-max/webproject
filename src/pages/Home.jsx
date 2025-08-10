import React from "react";
import Card from "react-bootstrap/Card"; // Bootstrap Card import
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap CSS import

const Home = () => {
  const StoreCard = [
    {
      id: 1,
      productName: "Wireless Bluetooth Headphones",
      price: 2999,
      description:
        "High-quality sound with noise cancellation and 20 hours battery life."
    },
    {
      id: 2,
      productName: "Smart Fitness Watch",
      price: 4999,
      description:
        "Track your heart rate, steps, and sleep with a stylish fitness watch."
    },
    {
      id: 3,
      productName: "Gaming Mouse RGB",
      price: 1999,
      description:
        "Ergonomic design, RGB lights, and ultra-fast response for gaming."
    },
    {
      id: 4,
      productName: "4K Ultra HD TV",
      price: 59999,
      description:
        "Crystal clear 4K resolution with HDR support and smart features."
    },
    {
      id: 5,
      productName: "Portable Bluetooth Speaker",
      price: 2499,
      description:
        "Compact size with powerful sound and waterproof design."
    }
  ];

  return (
    <div className="d-flex flex-wrap gap-3 p-3">
      {StoreCard.map((item) => (

     

        
     
        <Card key={item.id} style={{ width: "18rem" }}>
          <Card.Body>
            <Card.Title>{item.productName}</Card.Title>
            <Card.Text>Price: Rs {item.price}</Card.Text>
          </Card.Body>
        </Card>
      ))}
    </div>

  );
};

export default Home;
