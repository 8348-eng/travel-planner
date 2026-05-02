import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";

function App() {
  const [trips, setTrips] = useState([]);
  const [destination, setDestination] = useState("");
  const [category, setCategory] = useState("Beach");
  const [filter, setFilter] = useState("All");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("trips"));
    if (saved) setTrips(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  const addOrUpdateTrip = () => {
    if (destination.trim() === "") return;

    const newTrip = { destination, category };

    if (editIndex !== null) {
      const updated = [...trips];
      updated[editIndex] = newTrip;
      setTrips(updated);
      setEditIndex(null);
    } else {
      setTrips([...trips, newTrip]);
    }

    setDestination("");
  };

  const deleteTrip = (index) => {
    if (confirm("Are you sure you want to delete this trip?")) {
      setTrips(trips.filter((_, i) => i !== index));
    }
  };

  const editTrip = (index) => {
    setDestination(trips[index].destination);
    setCategory(trips[index].category);
    setEditIndex(index);
  };

  const filteredTrips =
    filter === "All"
      ? trips
      : trips.filter((t) => t.category === filter);

  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>🌍 Travel Planner</h1>

        {/* INPUT */}
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Enter destination"
          style={{ padding: "8px", marginRight: "10px" }}
        />

        {/* CATEGORY */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        >
          <option>Beach</option>
          <option>Mountain</option>
          <option>City</option>
        </select>

        <button onClick={addOrUpdateTrip}>
          {editIndex !== null ? "Update Trip" : "Add Trip"}
        </button>

        {/* FILTER */}
        <div style={{ marginTop: "20px" }}>
          <button onClick={() => setFilter("All")}>All</button>
          <button onClick={() => setFilter("Beach")}>Beach</button>
          <button onClick={() => setFilter("Mountain")}>Mountain</button>
          <button onClick={() => setFilter("City")}>City</button>
        </div>

        {/* LIST */}
        <div style={{ marginTop: "30px" }}>
          {filteredTrips.length === 0 ? (
            <p>Start adding your travel destinations ✈️</p>
          ) : (
            filteredTrips.map((trip, index) => (
              <div key={index} style={{
                margin: "10px",
                padding: "10px",
                border: "1px solid black",
                width: "250px",
                marginLeft: "auto",
                marginRight: "auto"
              }}>
                <h3>✈️ {trip.destination}</h3>
                <p>Category: {trip.category}</p>

                <button onClick={() => editTrip(index)}>Edit</button>
                <button onClick={() => deleteTrip(index)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;