import db from '../database/connection.js'


class TeacherController {
  constructor() {}
  consultTeachers(req, res) {
    res.json({ msg: "consultar profesores desde clase" });
  }
  consultTeacherById(req, res) {
    res.json({ msg: "consultar profesor" });
  }
  createTeacher(req, res) {
    res.json({ msg: "crear profesor" });
  }
  updateTeacher(req, res) {
    res.json({ msg: "actualizar profesor" });
  }
  deleteTeacher(req, res) {
    res.json({ msg: "eliminar profesor" });
  }
}

export default new TeacherController();
