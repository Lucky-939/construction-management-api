const Project = require("../models/Project");
const DPR = require("../models/DPR");

// Create Project (Admin/Manager only)
exports.createProject = async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      created_by: req.user.id,
    });
    res
      .status(201)
      .json({ projectId: project.id, message: "Project created successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// List all projects
exports.getProjects = async (req, res) => {
  try {
    const { status } = req.query;
    const whereClause = status ? { status } : {};
    const projects = await Project.findAll({ where: whereClause });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create DPR for a project
exports.createDPR = async (req, res) => {
  try {
    const dpr = await DPR.create({
      ...req.body,
      project_id: req.params.id,
      user_id: req.user.id,
    });
    res.status(201).json({ dprId: dpr.id, message: "DPR filed successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// List DPRs for a project
exports.getDPRs = async (req, res) => {
  try {
    const dprs = await DPR.findAll({ where: { project_id: req.params.id } });
    res.json(dprs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
