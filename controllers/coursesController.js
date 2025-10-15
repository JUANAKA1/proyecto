import db from '../database/connection.js'

class CoursesController {
    constructor(){

    }
  consultCourses(req, res) {
    res.json({ msg: "consultar cursos desde clase" });
  }

  consultCourseById(req, res) {
    const { id } = req.params;
    res.json({ msg: `consultar curso ${id}` });
  }

  createCourse(req, res) {
    res.json({ msg: "crear curso" });
  }

  updateCourse(req, res) {
    res.json({ msg: "actualizar curso" });
  }

  deleteCourse(req, res) {
    res.json({ msg: "eliminar curso" });
  }
}

export default new CoursesController();
