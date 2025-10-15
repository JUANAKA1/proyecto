import express from "express";
import cors from "cors";
import routerStudents from "./routes/studentsRoutes.js";
import routerTeacher from "./routes/teacherRoutes.js";
const app = express();

const PORT = 3000;
app.use(express.json());
app.use(cors())

app.get("/", (req, res) => {
  res.send("Hola mundo desde express");
});

app.use("/students", routerStudents);
app.use("/teachers", routerTeacher);

app.listen(PORT, () => {
  console.log(`servidor activo en el puerto ${PORT}`);
});
