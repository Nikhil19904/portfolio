import app from "./app.js";
import pool from "./db/db.js";

const PORT = process.env.PORT || 5000;

const connectDB = async () => {
  try {
    const connection = await pool.getConnection();

    console.log("MySQL Connected ✅");

    connection.release();
  } catch (error) {
    console.log("Database Error ❌", error.message);
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
