import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "cursos",
});

// ✅ Conexión
db.connect((err) => {
  if (err) {
    console.error("❌ Error al conectar con la base de datos:", err.message);
    return;
  }
  console.log("✅ Conexión exitosa con la base de datos MySQL");
});

export default db;
