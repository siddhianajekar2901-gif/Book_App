import { Link } from "react-router-dom";


function Index(){

    return(

        <div className="home">
    

            <h1>
                Welcome to BookExchange
            </h1>


            <h3>
                Exchange and Rent Books from Students
            </h3>

            <h2>
                Find your Favorite Books,
                Rent Books And Exchange Your Old Books.
            </h2>


            <Link to="/register">

                <button>
                   Register
                </button>

            </Link>


        </div>

    );

}


export default Index;