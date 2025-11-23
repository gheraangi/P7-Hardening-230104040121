const { courses } = require('../data/courses.data');

const getAll = (req, res) => {
  res.status(200).json({ success: true, message: "List of courses", data: courses });
};

const getById = (req, res) => {
  const id = parseInt(req.params.id);
  const course = courses.find(c => c.id === id);
  if (!course) return res.status(404).json({ success: false, message: "Course not found" });
  res.status(200).json({ success: true, data: course });
};

const create = (req, res) => {
  const { code, title, credits } = req.body;
  const id = courses.length ? courses[courses.length - 1].id + 1 : 1;
  const newCourse = { id, code, title, credits };
  courses.push(newCourse);
  res.status(201).json({ success: true, message: "Course created", data: newCourse });
};

const update = (req, res) => {
  const id = parseInt(req.params.id);
  const index = courses.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Course not found" });

  const { code, title, credits } = req.body;
  courses[index] = { id, code, title, credits };
  res.status(200).json({ success: true, message: "Course updated", data: courses[index] });
};

const remove = (req, res) => {
  const id = parseInt(req.params.id);
  const index = courses.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: "Course not found" });
  courses.splice(index, 1);
  res.status(204).send();
};

module.exports = { getAll, getById, create, update, remove };
