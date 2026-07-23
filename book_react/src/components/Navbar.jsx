import { Link } from "react-router-dom";


function Navbar(){

    return(

        <nav className="navbar">


            <div className="logo">
                BookExchange 📚
            </div>


            <div className="nav-links">


                <Link to="/">
                    Home
                </Link>

                   <Link to="/register">
                    Register
                </Link>


                <Link to="/login">
                    Login
                </Link>


                <Link to="/booklist">
                    BookList
                </Link>


                <Link to="/addbook">
                    Add Book
                </Link>


                <Link to="/search">
                    Search
                </Link>


                <Link to="/rent">
                    Rent
                </Link>


                <Link to="/exchange">
                    Exchange
                </Link>


            </div>


        </nav>

    );

}


export default Navbar;