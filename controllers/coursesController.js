import db from "../database/connection.js";

class CoursesController {
  // ✅ Consultar todos los cursos
  consultCourses(req, res) {
    try {
      db.query("SELECT * FROM courses", (err, result) => {
        if (err)
          return res.status(500).json({
            error: "Error al consultar los cursos",
            details: err.message,
          });

        if (result.length === 0) {
          return res.status(404).json({ msg: "No hay cursos registrados" });
        }

        res.status(200).json(result);
      });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error interno del servidor", details: err.message });
    }
  }

  // ✅ Consultar curso por ID
  consultCourseById(req, res) {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del curso no es válido" });
    }

    try {
      db.query("SELECT * FROM courses WHERE id = ?", [id], (err, result) => {
        if (err)
          return res.status(500).json({
            error: "Error al consultar el curso",
            details: err.message,
          });

        if (result.length === 0) {
          return res.status(404).json({ msg: "Curso no encontrado" });
        }

        res.status(200).json(result[0]);
      });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error interno del servidor", details: err.message });
    }
  }

  // ✅ Crear nuevo curso
  createCourse(req, res) {
    const { nombre, descripcion, profesor_id } = req.body;

    if (!nombre || !descripcion || !profesor_id) {
      return res.status(400).json({
        error:
          "Todos los campos son obligatorios: nombre, descripción y profesor_id",
      });
    }

    try {
      db.query(
        "INSERT INTO courses (nombre, descripcion, profesor_id) VALUES (?, ?, ?)",
        [nombre, descripcion, profesor_id],
        (err, result) => {
          if (err)
            return res
              .status(500)
              .json({ error: "Error al crear el curso", details: err.message });

          res
            .status(201)
            .json({ msg: "Curso creado exitosamente", id: result.insertId });
        }
      );
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error interno del servidor", details: err.message });
    }
  }

  // ✅ Actualizar curso
  updateCourse(req, res) {
    const { id } = req.params;
    const { nombre, descripcion, profesor_id } = req.body;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del curso no es válido" });
    }

    if (!nombre || !descripcion || !profesor_id) {
      return res.status(400).json({
        error: "Todos los campos son obligatorios para la actualización",
      });
    }

    try {
      db.query(
        "UPDATE courses SET nombre=?, descripcion=?, profesor_id=? WHERE id=?",
        [nombre, descripcion, profesor_id, id],
        (err, result) => {
          if (err)
            return res.status(500).json({
              error: "Error al actualizar el curso",
              details: err.message,
            });

          if (result.affectedRows === 0) {
            return res.status(404).json({ msg: "Curso no encontrado" });
          }

          res.status(200).json({ msg: "Curso actualizado correctamente" });
        }
      );
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error interno del servidor", details: err.message });
    }
  }

  // ✅ Eliminar curso
  deleteCourse(req, res) {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "El ID del curso no es válido" });
    }

    try {
      db.query("DELETE FROM courses WHERE id = ?", [id], (err, result) => {
        if (err)
          return res.status(500).json({
            error: "Error al eliminar el curso",
            details: err.message,
          });

        if (result.affectedRows === 0) {
          return res.status(404).json({ msg: "Curso no encontrado" });
        }

        res.status(200).json({ msg: "Curso eliminado correctamente" });
      });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error interno del servidor", details: err.message });
    }
  }
  associatedCoursesStudent(req, res) {
    const { curso_id, estudiante_id } = req.body;

    if (!curso_id || !estudiante_id) {
      return res.status(400).json({
        error: "Los campos 'curso_id' y 'estudiante_id' son obligatorios",
      });
    }

    try {
      db.query(
        "INSERT INTO courses_students (curso_id, estudiante_id) VALUES (?, ?)",
        [curso_id, estudiante_id],
        (err, result) => {
          if (err) {
            return res.status(500).json({
              error: "Error al asociar el estudiante al curso",
              details: err.message,
            });
          }

          // ✅ Respuesta de éxito
          res.status(201).json({
            msg: "Estudiante asociado correctamente al curso",
            id: result.insertId,
          });
        }
      );
    } catch (err) {
      res.status(500).json({
        error: "Error interno del servidor",
        details: err.message,
      });
    }
  }
}
export default new CoursesController();
