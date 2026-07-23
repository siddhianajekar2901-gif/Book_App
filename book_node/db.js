const express = require('express');
const mysql=require('mysql2');
const multer=require("multer");
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const storage=multer.diskStorage({
    destination:"./uploads",

    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname);
    }
});
const upload=multer({storage});


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'book_exchange',
  dateStrings:'true'
}).promise();

console.log("Database connected successfully!");

/*START SERVER*/
app.listen(3005, () => {
  console.log('Server is running on port 3005');
});
//==================== # STUDENT REGISTRATION # =================================
app.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check if email already exists
        const checkSql = "SELECT * FROM student WHERE email = ?";
        const [result] = await db.query(checkSql, [email]);

        if (result.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Insert new student
        const sql = "INSERT INTO student(name, email, password) VALUES(?,?,?)";

        await db.query(sql, [name, email, password]);

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

//==================== # STUDENT LOGIN # =================================
app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const sql = "SELECT * FROM student WHERE email = ? AND password = ?";

        const [result] = await db.query(sql, [email, password]);

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.status(200).json({
            message: "Login Successful",
            student: result[0]
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

//==================== # GET ALL STUDENTS # ========================
app.get("/students", async (req, res) => {

    try {

        const sql = "SELECT * FROM student";

        const [result] = await db.query(sql);

        res.status(200).json(result);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

//==================== # GET STUDENT BY ID # ====================
app.get("/student/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const sql = "SELECT * FROM student WHERE id = ?";

        const [result] = await db.query(sql, [id]);

        if (result.length === 0) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json(result[0]);

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error"
        });
    }

});

//======================== # GET ALL BOOKS #==================================

app.get("/books", async (req, res) => {

    try {

        const sql = "SELECT * FROM books";

        const [result] = await db.query(sql);

        res.status(200).json(result);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

//================================ # Upload Images #============================
app.post("/upload", upload.single("image"), (req, res) => {
    console.log(req.file);

    res.json({
        message: "Image Uploaded",
        image: req.file.filename
    });
});

app.use("/uploads", express.static("uploads"));


//=========================== # ADD BOOKS # =====================================

app.post("/addbook", upload.single("image"), async (req, res) => {

    try {

        const {
            book_name,
            author,
            category,
            type,
            rent_price,
            
        } = req.body;

        const image = req.file ? req.file.filename : null;

        const sql = `
        INSERT INTO books
        (book_name, author, category, image, type, rent_price)
        VALUES (?, ?, ?, ?, ?, ?)
        `;

        await db.query(sql, [
            book_name,
            author,
            category,
            image,
            type,
            rent_price
        ]);

        res.status(201).json({
            message: "Book Added Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error",
            error: err.message
        });

    }

});
//===================== # RENT BOOK # =====================================
app.put("/rentbook/:id", async (req, res) => {

    try {

        const { id } = req.params;
        const { rent_date, due_date } = req.body;

        const sql = `
        UPDATE books
        SET
            rent_date = ?,
            due_date = ?,
            status = 'Rented'
        WHERE id = ?
        `;

        await db.query(sql, [
            rent_date,
            due_date,
            id
        ]);

        res.json({
            message: "Book Rented Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error",
            error: err.message
        });

    }

});
//============================= # EXCHNAGE BOOK # =================================
app.put("/exchangebook/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const sql = `
        UPDATE books
        SET status = 'Exchanged'
        WHERE id = ?
        `;

        await db.query(sql, [id]);

        res.json({
            message: "Book Exchanged Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});

//=========================== # SEARCH BOOK # =====================================
app.post("/searchbook", async (req, res) => {

    try {

        const { book_name, author, category } = req.body;

        let sql = "SELECT * FROM books WHERE 1=1";

        let values = [];

        if (book_name) {
            sql += " AND book_name LIKE ?";
            values.push(`%${book_name}%`);
        }

        if (author) {
            sql += " AND author LIKE ?";
            values.push(`%${author}%`);
        }

        if (category) {
            sql += " AND category LIKE ?";
            values.push(`%${category}%`);
        }

        const [result] = await db.query(sql, values);

        res.json({
            message: result.length > 0 ? "Books Found" : "No Books Found",
            data: result
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

});