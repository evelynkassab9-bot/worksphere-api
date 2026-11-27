const prisma = require("../config/database");
const { createProjectSchema, updateProjectSchema } = require("../validators/projectValidator");

const membershipFor = (userId, organizationId) => prisma.organizationMember.findUnique({
  where: { userId_organizationId: { userId, organizationId } }
});

const canManage = (user, membership) => user.isSuperAdmin || (membership && ["ORG_ADMIN", "MANAGER"].includes(membership.role));

const createProject = async (req, res, next) => {
  try {
    const parsed = createProjectSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });

    const data = parsed.data;
    const membership = await membershipFor(req.user.id, data.organizationId);

    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });
    if (!canManage(req.user, membership)) return res.status(403).json({ success: false, message: "Insufficient permissions" });

    const project = await prisma.project.create({
      data: {
        name: data.name,
        description: data.description,
        status: data.status,
        startDate: data.startDate ? new Date(data.startDate) : null,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        organizationId: data.organizationId,
        createdById: req.user.id
      }
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

const getProjects = async (req, res, next) => {
  try {
    const { organizationId } = req.query;
    if (!organizationId) return res.status(400).json({ success: false, message: "organizationId is required" });

    const membership = await membershipFor(req.user.id, organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    const projects = await prisma.project.findMany({
      where: { organizationId },
      include: { _count: { select: { teams: true, tasks: true } } },
      orderBy: { createdAt: "desc" }
    });

    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
};

const getProject = async (req, res, next) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: { _count: { select: { teams: true, tasks: true } } }
    });

    if (!project) return res.status(404).json({ success: false, message: "Project not found" });

    const membership = await membershipFor(req.user.id, project.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const parsed = updateProjectSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });

    const existing = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ success: false, message: "Project not found" });

    const membership = await membershipFor(req.user.id, existing.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });
    if (!canManage(req.user, membership)) return res.status(403).json({ success: false, message: "Insufficient permissions" });

    const data = { ...parsed.data };
    if (data.startDate !== undefined) data.startDate = data.startDate ? new Date(data.startDate) : null;
    if (data.dueDate !== undefined) data.dueDate = data.dueDate ? new Date(data.dueDate) : null;

    const project = await prisma.project.update({ where: { id: req.params.id }, data });
    res.json({ success: true, data: project });
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const existing = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ success: false, message: "Project not found" });

    const membership = await membershipFor(req.user.id, existing.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });
    if (!canManage(req.user, membership)) return res.status(403).json({ success: false, message: "Insufficient permissions" });

    await prisma.project.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createProject, getProjects, getProject, updateProject, deleteProject };
