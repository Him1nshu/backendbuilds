import { BrowserRouter, Routes, Route } from "react-router-dom"
import Create from "./pages/Create"
import React from "react"
import Feed from "./pages/Feed"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>HELLO WORLD</h1>} />
        <Route path="/create-posts" element={<Create />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App