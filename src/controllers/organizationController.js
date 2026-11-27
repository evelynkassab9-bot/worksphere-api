
const crypto = require("crypto");
const prisma = require("../config/database");
const {
  createOrganizationSchema,
  updateOrganizationSchema
} = require("../validators/organizationValidator");

const createOrganization = async (req, res, next) => {
  try {
    const validation = createOrganizationSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues
      });
    }

    const { name, description } = validation.data;

    const baseSlug = name
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "organization";

    const slug = `${baseSlug}-${crypto.randomBytes(4).toString("hex")}`;

    const organization = await prisma.$transaction(async transaction => {
      const created = await transaction.organization.create({
        data: {
          name,
          slug,
          description,
          createdById: req.user.id
        }
      });

      await transaction.organizationMember.create({
        data: {
          userId: req.user.id,
          organizationId: created.id,
          role: "ORG_ADMIN"
        }
      });

      await transaction.activityLog.create({
        data: {
          organizationId: created.id,
          actorId: req.user.id,
          action: "ORGANIZATION_CREATED",
          entityType: "Organization",
          entityId: created.id
        }
      });

      return created;
    });

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
      data: organization
    });
  } catch (error) {
    next(error);
  }
};

const getOrganizations = async (req, res, next) => {
  try {
    const organizations = await prisma.organization.findMany({
      where: {
        members: {
          some: {
            userId: req.user.id
          }
        }
      },
      include: {
        _count: {
          select: {
            members: true,
            projects: true
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return res.status(200).json({
      success: true,
      data: organizations
    });
  } catch (error) {
    next(error);
  }
};

const getOrganization = async (req, res, next) => {
  try {
    const organization = await prisma.organization.findFirst({
      where: {
        id: req.params.id,
        members: {
          some: {
            userId: req.user.id
          }
        }
      },
      include: {
        _count: {
          select: {
            members: true,
            projects: true,
            teams: true
          }
        }
      }
    });

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: organization
    });
  } catch (error) {
    next(error);
  }
};

const updateOrganization = async (req, res, next) => {
  try {
    const validation = updateOrganizationSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues
      });
    }

    const membership = await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: req.user.id,
          organizationId: req.params.id
        }
      }
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Organization not found"
      });
    }

    if (membership.role !== "ORG_ADMIN" && !req.user.isSuperAdmin) {
      return res.status(403).json({
        success: false,
        message: "Only organization admins can update this organization"
      });
    }

    const organization = await prisma.organization.update({
      where: {
        id: req.params.id
      },
      data: validation.data
    });

    await prisma.activityLog.create({
      data: {
        organizationId: organization.id,
        actorId: req.user.id,
        action: "ORGANIZATION_UPDATED",
        entityType: "Organization",
        entityId: organization.id,
        metadata: validation.data
      }
    });

    return res.status(200).json({
      success: true,
      message: "Organization updated successfully",
      data: organization
    });
  } catch (error) {
    next(error);
  }
};

const deleteOrganization = async (req, res, next) => {
  try {
    const membership = await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: req.user.id,
          organizationId: req.params.id
        }
      }
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Organization not found"
      });
    }

    if (membership.role !== "ORG_ADMIN" && !req.user.isSuperAdmin) {
      return res.status(403).json({
        success: false,
        message: "Only organization admins can delete this organization"
      });
    }

    await prisma.organization.delete({
      where: {
        id: req.params.id
      }
    });

    return res.status(200).json({
      success: true,
      message: "Organization deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

const getOrganizationMembers = async (req, res, next) => {
  try {
    const membership = await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: req.user.id,
          organizationId: req.params.id
        }
      }
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Organization not found"
      });
    }

    const members = await prisma.organizationMember.findMany({
      where: {
        organizationId: req.params.id
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      },
      orderBy: {
        joinedAt: "asc"
      }
    });

    return res.status(200).json({
      success: true,
      data: members
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrganization,
  getOrganizations,
  getOrganization,
  updateOrganization,
  deleteOrganization,
  getOrganizationMembers
};
