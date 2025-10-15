import db from "../database/connection.js";

class StudentsController {
  constructor() {}

  // 📘 Consultar todos los estudiantes
  consultStudents(req, res) {
    try {
      db.query(`SELECT * FROM students`, (err, result) => {
        if (err) return res.status(500).json({ error: "Error en la consulta de estudiantes", detalle: err.message });

        res.status(200).json(result);
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🔍 Consultar un estudiante por ID
  consultStudentById(req, res) {
    const { id } = req.params;

    // Validar ID
    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del estudiante no es válido" });
    }

    try {
      db.query(`SELECT * FROM students WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al buscar el estudiante", detalle: err.message });

        if (result.length === 0) {
          return res.status(404).json({ msg: "Estudiante no encontrado" });
        }

        res.status(200).json(result[0]);
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🧾 Crear un nuevo estudiante
  createStudent(req, res) {
    const { dni, nombre, apellido, email } = req.body;

    // Validaciones básicas
    if (!dni || !nombre || !apellido || !email) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
      db.query(
        `INSERT INTO students (dni, nombre, apellido, email) VALUES (?,?,?,?)`,
        [dni, nombre, apellido, email],
        (err, result) => {
          if (err) return res.status(500).json({ error: "Error al crear estudiante", detalle: err.message });

          res.status(201).json({
            msg: "Estudiante creado correctamente",
            id: result.insertId,
          });
        }
      );
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // ✏️ Actualizar un estudiante existente
  updateStudent(req, res) {
    const { id } = req.params;
    const { dni, nombre, apellido, email } = req.body;

    // Validar ID
    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del estudiante no es válido" });
    }

    // Validar cuerpo
    if (!dni || !nombre || !apellido || !email) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    try {
      db.query(
        `UPDATE students SET dni=?, nombre=?, apellido=?, email=? WHERE id=?`,
        [dni, nombre, apellido, email, id],
        (err, result) => {
          if (err) return res.status(500).json({ error: "Error al actualizar estudiante", detalle: err.message });

          if (result.affectedRows === 0) {
            return res.status(404).json({ msg: "Estudiante no encontrado" });
          }

          res.status(200).json({ msg: "Estudiante actualizado correctamente" });
        }
      );
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }

  // 🗑️ Eliminar un estudiante
  deleteStudent(req, res) {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del estudiante no es válido" });
    }

    try {
      db.query(`DELETE FROM students WHERE id = ?`, [id], (err, result) => {
        if (err) return res.status(500).json({ error: "Error al eliminar estudiante", detalle: err.message });

        if (result.affectedRows === 0) {
          return res.status(404).json({ msg: "Estudiante no encontrado" });
        }

        res.status(200).json({ msg: "Estudiante eliminado correctamente" });
      });
    } catch (err) {
      res.status(500).json({ error: "Error interno del servidor", detalle: err.message });
    }
  }
}

export default new StudentsController();
