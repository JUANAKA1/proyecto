import { Router } from "express";
const routerCourses = Router();
import coursesController from "../controllers/coursesController.js";


routerCourses.get("/", coursesController.consultCourses);
routerCourses.post("/", coursesController.createCourse);
routerCourses.post("/registerStudent", coursesController.associatedCoursesStudent);

routerCourses
  .route("/:id")
  .get(coursesController.consultCourseById)
  .put(coursesController.updateCourse)
  .delete(coursesController.deleteCourse);

export default routerCourses;
