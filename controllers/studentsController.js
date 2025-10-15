import db from "../database/connection.js";

class StudentsController {
  constructor() {}

  consultStudents(req, res) {
    try {
      db.query(`SELECT * FROM students `, (err, rows) => {
        if (err) {
          res.status(400).send(err.message);
        }

        res.status(200).json(rows);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  consultStudentById(req, res) {
    const { id } = req.params;
    try {
      db.query(`SELECT * FROM students WHERE id = ?`, [id], (err, rows) => {
        if (err) {
          res.status(400).send(err.message);
        }
        res.status(200).json(rows);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  createStudent(req, res) {
    try {
      const { dni, nombre, apellido, email } = req.body;
      db.query(
        `INSERT INTO students (id, dni, nombre, apellido, email) VALUES (NULL,?,?,?,?)`,
        [dni, nombre, apellido, email],
        (err, rows) => {
          if (err) {
            res.status(400).send(err.message);
          }

          res.status(201).json({ id: rows.insertId });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  updateStudent(req, res) {
    res.json({ msg: "actualizar estudiante" });
  }

  deleteStudent(req, res) {
    res.json({ msg: "eliminar estudiante" });
  }
}

export default new StudentsController();
