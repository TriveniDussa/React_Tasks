import { useState } from "react";
import "./task5.css";

function App() {

  const [heroes, setHeroes] = useState([
    "Prabhas",
    "Allu Arjun",
    "Mahesh Babu",
    "Sivakarthikeyan",
    "Ram",
    "NTR",
    "Chiranjeevi",
    "Pawan Kalyan"
  ]);

  // Delete Function
  function handleDelete(indexValue) {

    const updatedHeroes = heroes.filter(
      (hero, index) => index !== indexValue
    );

    setHeroes(updatedHeroes);
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Hero Names Table</h1>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>S.No</th>
            <th>Hero Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {heroes.map((hero, index) => (
            <tr key={index}>

              <td>{index + 1}</td>

              <td>{hero}</td>

              <td>
                <button onClick={() => handleDelete(index)}>
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

      {/* Conditional Rendering */}
      {heroes.length === 0 && (
        <h2>No Heroes Available</h2>
      )}

    </div>
  );
}

export default App;