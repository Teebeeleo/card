// import React from "react";
// import { useState } from "react";

// function App() {
//   const [values, setvalues] = useState({ emial: "", password: "" });
//   const handleinput = (e) => {
//     const { value, name } = e.target;
//     setvalues((prev) => ({ ...prev, [name]: value }));
//   };

//   const Handlesubmit = (e) => {
//     e.preventDefault();
//   };

//   return (
//     <>
//       <form action="">
//         <input type="text" />
//       </form>
//     </>
//   );
// }

// export default App;

// import React from "react";
// import Card from "./card";
// import Tut from "./assets/Tut.jpg";
// import { MdFavoriteBorder } from "react-icons/md";

// function App() {
//   const quranCard = [
//     {
//       image: Tut,
//       title: "buhar",
//       paragraph: "reciting quran",
//       button: "muratal",
//       icon: <MdFavoriteBorder />,
//     },
//     {
//       image: Tut,
//       title: "buhar",
//       paragraph: "reciting quran",
//       button: "muratal",
//       icon: <MdFavoriteBorder />,
//     },
//     {
//       image: Tut,
//       title: "buhar",
//       paragraph: "reciting quran",
//       button: "muratal",
//       icon: <MdFavoriteBorder />,
//     },
//     {
//       image: Tut,
//       title: "buhar",
//       paragraph: "reciting quran",
//       button: "muratal",
//       icon: <MdFavoriteBorder />,
//     },
//   ];
//   return (
//     <>
//       {quranCard.map((ade, idx) => (
//         <Card key={idx} profileCard={ade} />
//       ))}
//     </>
//   );
// }

// export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import Home from "./Home"
import Contact from "./Contact"
import About from "./About"
import Service from "./Service"

function App() {
  return (
    <BrowserRouter>
    <Nav />
      <Routes>
        <Route path="/" element={<Home/>}/> 
        <Route path="/about" element={<About/>}/> 
        <Route path="/service" element={<Service/>}/> 
        <Route path="/contact" element={<Contact/>}/> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;
