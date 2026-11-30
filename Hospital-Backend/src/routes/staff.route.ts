import { Router, Request, Response } from "express";
import { allow } from '../middlewares/access';
import prisma from '../config/prisma';
import StaffController from "../controllers/staff.controller";

class StaffRoute {
  private readonly staffController: StaffController;
  public readonly router: Router;

  constructor() {
    this.staffController = new StaffController();
    this.router = Router();
    this.initRoutes();
  }

  private initRoutes() {
    this.router.use(async (req, res, next) => {
      const { role, id } = res.locals.actor;
      if (role === 'ADMIN') return next();
      if (role === 'DOCTOR' && req.method === 'PUT' && req.path === '/' + id + '/schedule') return next();
      if (req.method !== 'GET') return allow('ADMIN')(req, res, next);
      if (role !== 'PATIENT' || req.query.role === 'DOCTOR' && req.path === '/') return next();
      try {
        const target = req.path.split('/')[1];
        if (target === id || target && await prisma.staff.count({ where: { id: target, role: 'DOCTOR' } })) return next();
        res.sendStatus(403);
      } catch (error) { next(error); }
    });
    this.router.post("/", async (req: Request, res: Response) => {
      try {
        await this.staffController.create(req, res); // Create
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.get("/", async (req: Request, res: Response) => {
      try {
        await this.staffController.findAll(req, res); // Get all
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.get("/:id", async (req: Request, res: Response) => {
      try {
        await this.staffController.findById(req, res); // Get by ID
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.put("/:id", async (req: Request, res: Response) => {
      try {
        await this.staffController.update(req, res); // Update
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.delete("/:id", async (req: Request, res: Response) => {
      try {
        await this.staffController.delete(req, res); // Delete
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.get("/:staffId/schedule", async (req: Request, res: Response) => {
      try {
        await this.staffController.getSchedule(req, res); // Get schedule
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });

    this.router.put("/:staffId/schedule", async (req: Request, res: Response) => {
      try {
        await this.staffController.updateSchedule(req, res); // Update schedule
      } catch (error) {
        res.status(500).json({ message: "Máy chủ chưa xử lý được yêu cầu." });
      }
    });
  }
}

export default new StaffRoute().router;
