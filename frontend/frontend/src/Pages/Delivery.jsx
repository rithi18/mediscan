import { useEffect, useState } from "react";
import "./Delivery.css";

export default function Delivery() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // 🔥 DEMO DATA (later replace with backend)
    const sampleOrders = [
  {
    name: "Metformin",
    date: "07/04/2026",
    time: "10:30 AM",
    address: "Chennai",
    status: "Out for Delivery",
    eta: "1:00 PM",
    phone: "9876543210",
  },
  {
    name: "Atenolol",
    date: "07/04/2026",
    time: "11:00 AM",
    address: "Coimbatore",
    status: "Packed",
    eta: "3:00 PM",
    phone: "9876543211",
  },
  {
    name: "Cough Syrup",
    date: "07/04/2026",
    time: "9:45 AM",
    address: "Madurai",
    status: "Delivered",
    eta: "Delivered",
    phone: "9876543212",
  },

  /* 🔥 ADDITIONAL 12+ */

  {
    name: "Glimepiride",
    date: "07/04/2026",
    time: "10:10 AM",
    address: "Salem",
    status: "Out for Delivery",
    eta: "12:30 PM",
    phone: "9876543213",
  },
  {
    name: "Losartan",
    date: "07/04/2026",
    time: "8:30 AM",
    address: "Trichy",
    status: "Delivered",
    eta: "Delivered",
    phone: "9876543214",
  },
  {
    name: "Paracetamol",
    date: "07/04/2026",
    time: "12:00 PM",
    address: "Erode",
    status: "Packed",
    eta: "5:00 PM",
    phone: "9876543215",
  },
  {
    name: "Ibuprofen",
    date: "07/04/2026",
    time: "11:20 AM",
    address: "Tirunelveli",
    status: "Out for Delivery",
    eta: "2:30 PM",
    phone: "9876543216",
  },
  {
    name: "Vitamin D3",
    date: "07/04/2026",
    time: "7:45 AM",
    address: "Vellore",
    status: "Delivered",
    eta: "Delivered",
    phone: "9876543217",
  },
  {
    name: "Cetirizine",
    date: "07/04/2026",
    time: "9:15 AM",
    address: "Kanchipuram",
    status: "Packed",
    eta: "4:30 PM",
    phone: "9876543218",
  },
  {
    name: "ORS Solution",
    date: "07/04/2026",
    time: "10:50 AM",
    address: "Thanjavur",
    status: "Out for Delivery",
    eta: "1:50 PM",
    phone: "9876543219",
  },
  {
    name: "Crocin Drops",
    date: "07/04/2026",
    time: "8:10 AM",
    address: "Karur",
    status: "Delivered",
    eta: "Delivered",
    phone: "9876543220",
  },
  {
    name: "Pantoprazole",
    date: "07/04/2026",
    time: "12:20 PM",
    address: "Dindigul",
    status: "Packed",
    eta: "6:00 PM",
    phone: "9876543221",
  },
  {
    name: "Lisinopril",
    date: "07/04/2026",
    time: "9:40 AM",
    address: "Thoothukudi",
    status: "Out for Delivery",
    eta: "2:10 PM",
    phone: "9876543222",
  },
  {
    name: "Dog Deworming",
    date: "07/04/2026",
    time: "11:10 AM",
    address: "Nagapattinam",
    status: "Packed",
    eta: "5:45 PM",
    phone: "9876543223",
  },
  {
    name: "Antacid Syrup",
    date: "07/04/2026",
    time: "10:05 AM",
    address: "Cuddalore",
    status: "Out for Delivery",
    eta: "1:20 PM",
    phone: "9876543224",
  }
];
    setOrders(sampleOrders);
  }, []);

  return (
    <div className="delivery-page">

      <h1>📦 My Deliveries</h1>

      <div className="delivery-grid">

        {orders.map((o, i) => (
          <div key={i} className="delivery-card">

            <h3>{o.name}</h3>

            <p>📅 {o.date}</p>
            <p>⏰ {o.time}</p>

            <p>📍 {o.address}</p>
            <iframe title="map" src={`https://www.google.com/maps?q=${o.address}&output=embed`}
            className="map"></iframe>

            <p className={`status ${o.status}`}>
              🚚 {o.status}
            </p>

            <p>ETA: {o.eta}</p>

            {o.status !== "Delivered" && (
              <button
                className="call-btn"
                onClick={() => alert(`Calling ${o.phone}`)}
              >
                📞 Call Delivery
              </button>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}