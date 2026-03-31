import React, { useEffect, useState } from "react";
import "./Table.css";

const Table = () => {
  const [people, setPeople] = useState([]);

  // Fetch data from backend
  const fetchPeople = async () => {
    try {
      const response = await fetch("http://localhost:5000/people");
      const data = await response.json();
      setPeople(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Run when page loads
  useEffect(() => {
    fetchPeople();
  }, []);

  return (
    <div className="table-container">
      <h2>People List</h2>

      <table className="styled-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Hobby</th>
            <th>Favourite Colour</th>
            <th>Age</th>
          </tr>
        </thead>

        <tbody>
          {people.length > 0 ? (
            people.map((person, index) => (
              <tr key={person.id}>
                <td>{index + 1}</td>
                <td>{person.name}</td>
                <td>{person.hobby}</td>
                <td>{person.color}</td>
                <td>{person.age}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No data found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;