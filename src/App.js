 import { useState, useEffect } from "react";

function App() {
  const [trip, setTrip] = useState({
    destination: "",
    startDate: "",
    endDate: ""
  }); 
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Load from localStorage
  const [trips, setTrips] = useState(() => {
    const saved = localStorage.getItem("trips");
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to localStorage whenever trips change
  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTrip((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const addTrip = () => {
  if (!trip.destination || !trip.startDate || !trip.endDate) {
    alert("Please fill all fields");
    return;
  }

  if (editIndex !== null) {
    const updatedTrips = [...trips];
    updatedTrips[editIndex] = trip;
    setTrips(updatedTrips);
    setEditIndex(null);
  } else {
    setTrips([...trips, trip]);
  }

  setTrip({
    destination: "",
    startDate: "",
    endDate: ""
  });
}; 

  const deleteTrip = (index) => {
    setTrips((prev) => prev.filter((_, i) => i !== index));
  };
  const editTrip = (index) => {
  setTrip(trips[index]);
  setEditIndex(index);
 };  
   const today = new Date();

const currentDate = today.toLocaleDateString("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>✈️ Travel Planner</h1>
             <p style={styles.today}>
              📅 {currentDate}
             </p>
      <div style={styles.card}>
        <input
          name="destination"
          placeholder="Destination"
          value={trip.destination}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="startDate"
          type="date"
          value={trip.startDate}
          onChange={handleChange}
          style={styles.input}
        />

        <input
          name="endDate"
          type="date"
          value={trip.endDate}
          onChange={handleChange}
          style={styles.input}
        />

          <button onClick={addTrip} style={styles.button}>
            ✈️{editIndex !== null ? "Update Trip" : "Add Trip"}
</button>
    
 
      </div>
        <input
  type="text"
  placeholder="🔍 Search Destination..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={styles.input}
/>
      <h2 style={styles.subtitle}>Your Trips</h2>

      {trips.length === 0 ? (
        <p style={styles.empty}>No trips added yet</p>
      ) : (
         trips
  .filter((t) =>
    t.destination.toLowerCase().includes(search.toLowerCase())
  )
  .map((t, index) => (
          <div key={index} style={styles.tripCard}>
            <h3>{t.destination}</h3>
            <p>
              {t.startDate} → {t.endDate}
            </p>
            <button
  onClick={() => editTrip(index)}
  style={styles.editBtn}
>
  Edit
</button>
            <button
              onClick={() => deleteTrip(index)}
              style={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

 const styles = {
  container: {
    maxWidth: "500px",
    margin: "auto",
    fontFamily: "Arial",
    padding: "20px",
     backgroundImage:
  "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
backgroundSize: "cover",
backgroundPosition: "center",
    minHeight: "100vh"
  },
  today: {
  textAlign: "center",
  color: "#555",
  fontSize: "16px",
  marginTop: "-10px",
  marginBottom: "20px",
  fontWeight: "500",
},

  title: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "28px",
    fontWeight: "bold"
  },

   card: {
  background: "rgba(255,255,255,0.2)",
  backdropFilter: "blur(10px)",
  padding: "20px",
  borderRadius: "20px",
  boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  marginBottom: "20px"
},

  input: {
    display: "block",
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none"
  },

   button: {
  width: "100%",
  padding: "14px",
  background: "linear-gradient(45deg,#ff6b6b,#4d96ff)",
  color: "white",
  border: "none",
  borderRadius: "12px",
  cursor: "pointer",
  fontSize: "18px",
  fontWeight: "bold"
},

  subtitle: {
    marginTop: "20px",
    fontSize: "20px",
    fontWeight: "bold"
  },

  empty: {
    color: "gray",
    textAlign: "center"
  },

  tripCard: {
    backgroundColor: "white",
    padding: "15px",
    marginTop: "12px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)"
  },
   editBtn: {
  marginTop: "5px",
  marginRight: "10px",
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer"
   },
  deleteBtn: {
    marginTop: "8px",
    backgroundColor: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default App;
 


