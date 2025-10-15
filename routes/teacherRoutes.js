import { Router } from "express";
const routerTeacher = Router();
import teacherController from "../controllers/teacherController.js";


routerTeacher.get("/", teacherController.consultTeachers);
routerTeacher.post("/", teacherController.createTeacher);

routerTeacher
  .route("/:id")
  .get(teacherController.consultTeacherById)
  .put(teacherController.updateTeacher)
  .delete(teacherController.deleteTeacher);

export default routerTeacher;
