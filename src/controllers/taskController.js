const prisma = require("../config/database");
const { createTaskSchema, updateTaskSchema } = require("../validators/taskValidator");

const membershipFor = (userId, organizationId) => prisma.organizationMember.findUnique({
  where: { userId_organizationId: { userId, organizationId } }
});

const createTask = async (req, res, next) => {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });

    const data = parsed.data;
    const membership = await membershipFor(req.user.id, data.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    const project = await prisma.project.findFirst({
      where: { id: data.projectId, organizationId: data.organizationId }
    });
    if (!project) return res.status(404).json({ success: false, message: "Project not found in this organization" });

    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        organizationId: data.organizationId,
        projectId: data.projectId,
        createdById: req.user.id
      }
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { organizationId, projectId, status, priority, search } = req.query;
    if (!organizationId) return res.status(400).json({ success: false, message: "organizationId is required" });

    const membership = await membershipFor(req.user.id, organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));

    const tasks = await prisma.task.findMany({
      where: {
        organizationId,
        ...(projectId && { projectId }),
        ...(status && { status }),
        ...(priority && { priority }),
        ...(search && { title: { contains: search, mode: "insensitive" } })
      },
      include: { assignments: true, _count: { select: { comments: true, attachments: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit
    });

    res.json({ success: true, data: tasks, pagination: { page, limit } });
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await prisma.task.findUnique({
      where: { id: req.params.id },
      include: { assignments: true, comments: true, attachments: true }
    });
    if (!task) return res.status(404).json({ success: false, message: "Task not found" });

    const membership = await membershipFor(req.user.id, task.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ success: false, errors: parsed.error.flatten() });

    const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ success: false, message: "Task not found" });

    const membership = await membershipFor(req.user.id, existing.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    const data = { ...parsed.data };
    if (data.dueDate !== undefined) data.dueDate = data.dueDate ? new Date(data.dueDate) : null;

    const task = await prisma.task.update({ where: { id: req.params.id }, data });
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const existing = await prisma.task.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ success: false, message: "Task not found" });

    const membership = await membershipFor(req.user.id, existing.organizationId);
    if (!membership && !req.user.isSuperAdmin) return res.status(403).json({ success: false, message: "Organization access denied" });

    await prisma.task.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };
