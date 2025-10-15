import db from "../database/connection.js";

class StudentsController {
  constructor() {}

  consultStudents(req, res) {
    try {
      db.query(`SELECT * FROM students`, (err, result) => {
        if (err) return res.status(400).send(err.message);
        res.status(200).json(result);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  consultStudentById(req, res) {
    const { id } = req.params;
    try {
      db.query(`SELECT * FROM students WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(400).send(err.message);
        if (result.length === 0)
          return res.status(404).json({ msg: "Estudiante no encontrado" });
        res.status(200).json(result[0]);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  createStudent(req, res) {
    try {
      const { dni, nombre, apellido, email } = req.body;
      db.query(
        `INSERT INTO students (dni, nombre, apellido, email) VALUES (?,?,?,?)`,
        [dni, nombre, apellido, email],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          res.status(201).json({ id: result.insertId });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  updateStudent(req, res) {
    const { id } = req.params;
    const { dni, nombre, apellido, email } = req.body;

    try {
      db.query(
        `UPDATE students SET dni=?, nombre=?, apellido=?, email=? WHERE id=?`,
        [dni, nombre, apellido, email, id],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          if (result.affectedRows === 0)
            return res.status(404).json({ msg: "Estudiante no encontrado" });
          res.status(200).json({ msg: "Estudiante actualizado correctamente" });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  deleteStudent(req, res) {
    const { id } = req.params;
    try {
      db.query(`DELETE FROM students WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(400).send(err.message);
        if (result.affectedRows === 0)
          return res.status(404).json({ msg: "Estudiante no encontrado" });
        res.status(200).json({ msg: "Estudiante eliminado correctamente" });
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
}

export default new StudentsController();
