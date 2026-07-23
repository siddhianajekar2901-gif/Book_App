import { useState } from "react";
import axios from "axios";

function AddBook() {

    const [book, setBook] = useState({
        book_name: "",
        author: "",
        category: "",
        type: "",
        rent_price: ""
    });

    const [image, setImage] = useState(null);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setBook({
            ...book,
            [name]: value,
            ...(name === "type" && value === "Exchange"
                ? { rent_price: "" }
                : {})
        });

    };

    const addBook = async (e) => {

        e.preventDefault();

        try {

            const formData = new FormData();

            formData.append("book_name", book.book_name);
            formData.append("author", book.author);
            formData.append("category", book.category);
            formData.append("type", book.type);

            if (book.type === "Rent") {
                formData.append("rent_price", book.rent_price);
            } else {
                formData.append("rent_price", "");
            }

            formData.append("image", image);

            const res = await axios.post(
                "http://localhost:3005/addbook",
                formData
            );

            alert(res.data.message);

            setBook({
                book_name: "",
                author: "",
                category: "",
                type: "",
                rent_price: ""
            });

            setImage(null);

        } catch (err) {

            alert(err.response?.data?.message || "Failed to Add Book");

        }

    };

    return (

        <div className="container">

            <form className="form" onSubmit={addBook}>

                <h2>Add Book</h2>

                <input
                    type="text"
                    name="book_name"
                    placeholder="Book Name"
                    value={book.book_name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={book.author}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={book.category}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <select
                    name="type"
                    value={book.type}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Type</option>
                    <option value="Rent">Rent</option>
                    <option value="Exchange">Exchange</option>
                </select>

                <br /><br />

                {book.type === "Rent" && (
                    <>
                        <input
                            type="number"
                            name="rent_price"
                            placeholder="Enter Rent Price"
                            value={book.rent_price}
                            onChange={handleChange}
                            required
                        />

                        <br /><br />
                    </>
                )}

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Book
                </button>

            </form>

        </div>

    );

}

export default AddBook;