import db from "../database/connection.js";

class TeacherController {
  constructor() {}

  // 📘 Consultar todos los profesores
  consultTeachers(req, res) {
    try {
      db.query(`SELECT * FROM teachers`, (err, result) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Error al consultar profesores", detalle: err.message });

        res.status(200).json(result);
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🔍 Consultar profesor por ID
  consultTeacherById(req, res) {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del profesor no es válido" });
    }

    try {
      db.query(`SELECT * FROM teachers WHERE id = ?`, [id], (err, result) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Error al consultar profesor", detalle: err.message });

        if (result.length === 0) {
          return res.status(404).json({ msg: "Profesor no encontrado" });
        }

        res.status(200).json(result[0]);
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🧾 Crear profesor
  createTeacher(req, res) {
    const { dni, nombre, apellido, email, profesion, telefono } = req.body;

    if (!dni || !nombre || !apellido || !email || !profesion || !telefono) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
      db.query(
        `INSERT INTO teachers (dni, nombre, apellido, email, profesion, telefono)
         VALUES (?,?,?,?,?,?)`,
        [dni, nombre, apellido, email, profesion, telefono],
        (err, result) => {
          if (err)
            return res
              .status(500)
              .json({ error: "Error al crear profesor", detalle: err.message });

          res.status(201).json({
            msg: "Profesor creado correctamente",
            id: result.insertId,
          });
        }
      );
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // ✏️ Actualizar profesor
  updateTeacher(req, res) {
    const { id } = req.params;
    const { dni, nombre, apellido, email, profesion, telefono } = req.body;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del profesor no es válido" });
    }

    if (!dni || !nombre || !apellido || !email || !profesion || !telefono) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
      db.query(
        `UPDATE teachers 
         SET dni=?, nombre=?, apellido=?, email=?, profesion=?, telefono=? 
         WHERE id=?`,
        [dni, nombre, apellido, email, profesion, telefono, id],
        (err, result) => {
          if (err)
            return res
              .status(500)
              .json({ error: "Error al actualizar profesor", detalle: err.message });

          if (result.affectedRows === 0)
            return res.status(404).json({ msg: "Profesor no encontrado" });

          res.status(200).json({ msg: "Profesor actualizado correctamente" });
        }
      );
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🗑️ Eliminar profesor
  deleteTeacher(req, res) {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del profesor no es válido" });
    }

    try {
      db.query(`DELETE FROM teachers WHERE id = ?`, [id], (err, result) => {
        if (err)
          return res
            .status(500)
            .json({ error: "Error al eliminar profesor", detalle: err.message });

        if (result.affectedRows === 0)
          return res.status(404).json({ msg: "Profesor no encontrado" });

        res.status(200).json({ msg: "Profesor eliminado correctamente" });
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }
}

export default new TeacherController();
