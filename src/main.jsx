import React from "react";
import ReactDOM from "react-dom/client";


function Heading() {
  return <h1>React js</h1>;
}


function Paragraph() {
  return <p>React.js (also known as React or ReactJS) is an open-source JavaScript library for building <br />user interfaces (UIs), particularly for single-page applications. It is maintained by Meta <br /> (formerly Facebook) and a large community of individual developers and companies. </p>;
}


function ImageComp() {
  return (
    <img
      src="https://reactjs.org/logo-og.png"
      alt="React Logo"
      width="200"
    />
  );
}


function ListComp() {
  return (
    <ul>
      <li>React</li>
      <li>Vite</li>
      <li>Components</li>
    </ul>
  );
}


function TableComp() {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Skill</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Umer</td>
          <td>ReactJavaScript</td>
        </tr>
     
      </tbody>
    </table>
  );
}

function App() {
  return (
    <div>
      <Heading />
      <Paragraph />
      <ImageComp />
      <ListComp />
      <TableComp />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
