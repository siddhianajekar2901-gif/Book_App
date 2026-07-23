import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookList() {
    const [books, setBooks] = useState([]);
    const [bookName, setBookName] = useState("");
    const [author, setAuthor] = useState("");
    const [category, setCategory] = useState("");

    const navigate = useNavigate();
    useEffect(() => {
        getBooks();
    }, []);

    // Get All Books
    const getBooks = async () => {
        try {
            const res = await axios.get(
                "http://localhost:3005/books"
            );
            setBooks(res.data);
        }
        catch(err) {
            console.log(err);
        }
    };
    // Search Filter
    const searchBook = async () => {
        try {
            if(bookName === "" && author === "" && category === "")
            {
                getBooks();
                return;
            }
            const res = await axios.post(
                "http://localhost:3005/searchbook",
                {
                    book_name: bookName,
                    author: author,
                    category: category
                }
            );
            setBooks(res.data.data);
        }
        catch(err) {
            console.log(err);
        }
    };
    const logout = () => {
        sessionStorage.clear();
        alert("Logout Successfully");
        navigate("/login");
    };
    return (
        <div className="container mt-5">
            {/* Search Filters */}

            <div className="mb-4">
                <h3>Search Book</h3>
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Search by Book Name"
                    value={bookName}
                    onChange={(e)=>setBookName(e.target.value)}
                />
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Search by Author"
                    value={author}
                    onChange={(e)=>setAuthor(e.target.value)}
                />
                <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Search by Category"
                    value={category}
                    onChange={(e)=>setCategory(e.target.value)}
                />
                <button
                    className="btn btn-primary"
                    onClick={searchBook}
                >
                    Search
                </button>
            </div>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Image</th>
                        <th>Book Name</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Type</th>
                        <th>Rent Price</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                {
                    books.length > 0 ?
                    (
                        books.map((book,index)=>(
                            <tr key={book.id}>
                                <td>{index+1}</td>
                                <td>
                                    {
                                      book.image ?
                                        <img
                                            src={`http://localhost:3005/uploads/${book.image}`}
                                            width="80"
                                            height="80"
                                            alt={book.book_name}
                                        />
                                        :
                                        "No Image"
                                    }
                                </td>
                                <td>{book.book_name}</td>
                                <td>{book.author}</td>
                                <td>{book.category}</td>
                                <td>{book.type}</td>
                                <td>
                                    {
                                        book.type === "Rent"
                                        ?
                                        `₹ ${book.rent_price}`
                                        :
                                        "-"
                                    }
                                </td>
                                <td>{book.status}</td>
                            </tr>
                        ))
                    )
                    :
                    (
                        <tr>
                            <td colSpan="8" className="text-center">

                                No Books Found

                            </td>
                        </tr>
                    )
                }
                </tbody>
            </table>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Book List</h2>
                <button
                    className="btn btn-danger"
                    onClick={logout}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
export default BookList;