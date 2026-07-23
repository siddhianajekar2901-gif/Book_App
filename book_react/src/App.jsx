import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import AddBook from "./components/AddBook";
import SearchBook from "./components/SearchBook";
import RentBook from "./components/RentBook";
import ExchangeBook from "./components/ExchangeBook";
import BookList from "./components/BookList";
import Index from "./components/Index";
import Navbar from "./components/Navbar";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="main-content">
        <Routes>
          
          <Route path="/register" element={<Register />} />

          <Route path="/login" element={<Login />} />

          <Route path="/addbook" element={<AddBook />} />

          <Route path="/search" element={<SearchBook />} />

          <Route path="/rent" element={<RentBook />} />

          <Route path="/exchange" element={<ExchangeBook />} />

          <Route path="/booklist" element={<BookList />} />

          <Route path="/" element={<Index />} />

        </Routes>

      </div>


    </BrowserRouter>

  );

}


export default App;