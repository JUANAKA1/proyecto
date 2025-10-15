import db from '../database/connection.js';

class CoursesController {
  constructor() {}

  consultCourses(req, res) {
    try {
      db.query(`SELECT * FROM courses`, (err, result) => {
        if (err) return res.status(400).send(err.message);
        res.status(200).json(result);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  consultCourseById(req, res) {
    const { id } = req.params;
    try {
      db.query(`SELECT * FROM courses WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(400).send(err.message);
        if (result.length === 0)
          return res.status(404).json({ msg: "Curso no encontrado" });
        res.status(200).json(result[0]);
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  createCourse(req, res) {
    try {
      const { nombre, descripcion, profesor_id } = req.body;
      if (!nombre || !descripcion || !profesor_id) {
        return res.status(400).json({ msg: "Faltan campos obligatorios" });
      }

      db.query(
        `INSERT INTO courses (nombre, descripcion, profesor_id) VALUES (?,?,?)`,
        [nombre, descripcion, profesor_id],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          res.status(201).json({ id: result.insertId });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  updateCourse(req, res) {
    const { id } = req.params;
    const { nombre, descripcion, profesor_id } = req.body;

    try {
      db.query(
        `UPDATE courses 
         SET nombre=?, descripcion=?, profesor_id=? 
         WHERE id=?`,
        [nombre, descripcion, profesor_id, id],
        (err, result) => {
          if (err) return res.status(400).send(err.message);
          if (result.affectedRows === 0)
            return res.status(404).json({ msg: "Curso no encontrado" });
          res.status(200).json({ msg: "Curso actualizado correctamente" });
        }
      );
    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  deleteCourse(req, res) {
    const { id } = req.params;
    try {
      db.query(`DELETE FROM courses WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(400).send(err.message);
        if (result.affectedRows === 0)
          return res.status(404).json({ msg: "Curso no encontrado" });
        res.status(200).json({ msg: "Curso eliminado correctamente" });
      });
    } catch (err) {
      res.status(500).send(err.message);
    }
  }
}

export default new CoursesController();
