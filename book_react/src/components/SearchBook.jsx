import { useState } from "react";
import axios from "axios";

function SearchBook() {

    const [search, setSearch] = useState({
        book_name: "",
        author: "",
        category: ""
    });

    const [books, setBooks] = useState([]);

    const handleChange = (e) => {

        setSearch({
            ...search,
            [e.target.name]: e.target.value
        });

    };

    const searchBook = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:3005/searchbook",
                search
            );

            setBooks(res.data.data);

        } catch (err) {

            alert(err.response?.data?.message || "Search Failed");

        }

    };

    return (

        <div className="container">

            <h2>Search Book</h2>

            <form onSubmit={searchBook}>

                <input
                    type="text"
                    name="book_name"
                    placeholder="Search by Book Name"
                    value={search.book_name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="author"
                    placeholder="Search by Author"
                    value={search.author}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Search by Category"
                    value={search.category}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Search
                </button>

            </form>

            <br />

            {
                books.length > 0 ? (

                    books.map((book) => (

                        <div
                            key={book.id}
                            style={{
                                border: "1px solid #ccc",
                                padding: "15px",
                                marginBottom: "20px",
                                borderRadius: "8px"
                            }}
                        >

                            <img
                                src={`http://localhost:3005/uploads/${book.image}`}
                                alt={book.book_name}
                                width="150"
                                height="180"
                            />

                            <h3>{book.book_name}</h3>

                            <p><b>Author:</b> {book.author}</p>

                            <p><b>Category:</b> {book.category}</p>

                            <p><b>Type:</b> {book.type}</p>

                            <p>
                                <b>Rent Price:</b>{" "}
                                {book.type === "Rent"
                                    ? `₹${book.rent_price}`
                                    : "-"
                                }
                            </p>

                            <p><b>Status:</b> {book.status}</p>

                        </div>

                    ))

                ) : (

                    <p>No Books Found</p>

                )
            }

        </div>

    );

}

export default SearchBook;