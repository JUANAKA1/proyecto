import db from "../database/connection.js";

class TeacherController {
  constructor() {}

  consultTeachers(req, res) {
    try {
      db.query(`SELECT * FROM teachers`, (err, result) => {
        if (err) return res.status(400).send(err.message);
        res.status(200).json(result);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  consultTeacherById(req, res) {
    const { id } = req.params;
    try {
      db.query(`SELECT * FROM teachers WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(400).send(err.message);
        res.status(200).json(result[0]);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  createTeacher(req, res) {
    try {
      const { dni, nombre, apellido, email, profesion, telefono } = req.body;
      db.query(
        `INSERT INTO teachers (dni, nombre, apellido, email, profesion, telefono) VALUES (?,?,?,?,?,?)`,
        [dni, nombre, apellido, email, profesion, telefono],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          res.status(201).json({ id: result.insertId });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  updateTeacher(req, res) {
    const { id } = req.params;
    const { dni, nombre, apellido, email, profesion, telefono } = req.body;

    try {
      db.query(
        `UPDATE teachers 
         SET dni=?, nombre=?, apellido=?, email=?, profesion=?, telefono=? 
         WHERE id=?`,
        [dni, nombre, apellido, email, profesion, telefono, id],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          if (result.affectedRows === 0)
            return res.status(404).json({ msg: "Profesor no encontrado" });

          res.status(200).json({ msg: "Profesor actualizado correctamente" });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  deleteTeacher(req, res) {
    const { id } = req.params;

    db.query("DELETE FROM teachers WHERE id = ?", [id], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ msg: "Profesor no encontrado" });

      res.json({ msg: "Profesor eliminado correctamente" });
    });
  }
}

export default new TeacherController();
