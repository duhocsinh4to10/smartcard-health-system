import { Router } from "express";
import prisma from '../config/prisma';
import { allow } from '../middlewares/access';
import PatientDiagnosisController from "../controllers/patientDiagnosis.controller";

class PatientDiagnosisRoute {
  private readonly patientDiagnosisController: PatientDiagnosisController;
  public readonly router: Router;

  constructor() {
    this.patientDiagnosisController = new PatientDiagnosisController();
    this.router = Router();
    this.initRoutes();
  }

  private initRoutes() {
    this.router.use(async (req, res, next) => {
      const actor = res.locals.actor;
      if (actor.role !== 'PATIENT') {
        return req.method === 'GET' ? next() : allow('DOCTOR', 'ADMIN')(req, res, next);
      }
      if (req.method !== 'GET') { res.sendStatus(403); return; }
      if (req.path === '/patient/me' || req.path === '/patient/' + actor.id) return next();
      try {
        const match = /^\/([^/]+)$/.exec(req.path);
        if (match && await prisma.patientDiagnosis.count({ where: { id: match[1], patientId: actor.id } })) return next();
        res.sendStatus(403);
      } catch (error) { next(error); }
    });
    this.router.post("/:id", this.patientDiagnosisController.create.bind(this.patientDiagnosisController)); // Create
    this.router.get("/patient/:patientId", this.patientDiagnosisController.findByPatientId.bind(this.patientDiagnosisController)); // Get all by patientId
    this.router.get("/:id", this.patientDiagnosisController.findById.bind(this.patientDiagnosisController)); // Get by ID
    this.router.put("/:id", this.patientDiagnosisController.update.bind(this.patientDiagnosisController)); // Update
    this.router.delete("/:id", this.patientDiagnosisController.delete.bind(this.patientDiagnosisController)); // Delete
  }
}

export default new PatientDiagnosisRoute().router;
