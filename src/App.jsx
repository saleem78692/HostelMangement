import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./componants/Navbar";
import Footer from "./componants/Footer";
import Home from "./Pages/Home";
import Room from "./Pages/Room";
import RoomDetails from "./Pages/RoomDetails";
import Booking from "./Pages/Booking";
import MyBooking from "./Pages/MyBooking";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

function App() {
  // Mock logged-in user
  const [user, setUser] = useState({
    name: "Mo Saleem",
    email: "mo.saleem@example.com",
  });

  // Mock initial bookings list
  const [bookings, setBookings] = useState([
    {
      id: "BK-8291",
      room: {
        id: 3,
        name: "Premium 4-Bed Dorm",
        type: "4-Bed Dorm",
        price: 150,
        gender: "Unisex",
        location: "North Campus",
        images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80"]
      },
      checkInDate: "2026-08-01",
      duration: 3,
      totalPayable: 675, // (150 * 3) + 225 deposit
      status: "Confirmed",
      bookingDate: "2026-07-11",
    }
  ]);

  const handleLogin = (credentials) => {
    setUser({
      name: credentials.name || "Mo Saleem",
      email: credentials.email || "mo.saleem@example.com",
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAddBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: "Cancelled" } : b))
    );
  };

  return (
    <div className="min-h-screen bg-teal-50/30 flex flex-col font-sans">
      <Navbar user={user} onLogout={handleLogout} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Room />} />
          <Route path="/room/:id" element={<RoomDetails onAddBooking={handleAddBooking} user={user} />} />
          <Route path="/booking/:id" element={<Booking onAddBooking={handleAddBooking} user={user} />} />
          <Route 
            path="/my-bookings" 
            element={user ? <MyBooking bookings={bookings} onCancel={handleCancelBooking} /> : <Navigate to="/login" />} 
          />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login onLogin={handleLogin} user={user} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;