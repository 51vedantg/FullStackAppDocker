import { useState } from "react";
import "./App.css";

import Form from "./Pages/Form/Form";
import Table from "./Pages/Table/Table";

function App() {
  const [view, setView] = useState("table"); // default view

  return (
    <div className="app-container">

      <h1 className="title">Tell us What is Your Favourite Stuff!!</h1>

      {/* Buttons */}
      <div className="button-container">
        <button
          className={view === "form" ? "active" : ""}
          onClick={() => setView("form")}
        >
          Fill Form
        </button>

        <button
          className={view === "table" ? "active" : ""}
          onClick={() => setView("table")}
        >
          View Table
        </button>
      </div>

      {/* Conditional Rendering */}
      <div className="content">
        {view === "form" && <Form />}
        {view === "table" && <Table />}
      </div>

    </div>
  );
}

export default App;