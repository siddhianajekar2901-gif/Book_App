import { useState } from "react";
import axios from "axios";

function RentBook() {

    const [rent, setRent] = useState({
        bookId: "",
        rent_date: "",
        due_date: ""
    });

    const handleChange = (e) => {
        setRent({
            ...rent,
            [e.target.name]: e.target.value
        });
    };

    const rentBook = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.put(
                `http://localhost:3005/rentbook/${rent.bookId}`,
                {
                    rent_date: rent.rent_date,
                    due_date: rent.due_date
                }
            );

            alert(res.data.message);

            setRent({
                bookId: "",
                rent_date: "",
                due_date: ""
            });

        } catch (err) {

            alert(err.response?.data?.message || "Rent Failed");

        }

    };

    return (

        <div className="container">

            <form className="form" onSubmit={rentBook}>

                <h2>Rent Book</h2>

                <input
                    type="number"
                    name="bookId"
                    placeholder="Enter Book ID"
                    value={rent.bookId}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Rent Date</label>

                <br />

                <input
                    type="date"
                    name="rent_date"
                    value={rent.rent_date}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <label>Due Date</label>

                <br />

                <input
                    type="date"
                    name="due_date"
                    value={rent.due_date}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Rent Book
                </button>

            </form>

        </div>

    );

}

export default RentBook;