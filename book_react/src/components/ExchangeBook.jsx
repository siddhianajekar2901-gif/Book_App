import { useState } from "react";
import axios from "axios";

function ExchangeBook() {

    const [bookId, setBookId] = useState("");

    const exchangeBook = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.put(
                `http://localhost:3005/exchangebook/${bookId}`
            );

            alert(res.data.message);

            setBookId("");

        } catch (err) {

            alert(err.response?.data?.message || "Exchange Failed");

        }

    };

    return (

        <div className="container">

            <form className="form" onSubmit={exchangeBook}>

                <h2>Exchange Book</h2>

                <input
                    type="number"
                    placeholder="Enter Book ID"
                    value={bookId}
                    onChange={(e) => setBookId(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Exchange Book
                </button>

            </form>

        </div>

    );

}

export default ExchangeBook;