import express, {Router} from "express";
import {getAllEvents} from "d:/_rrc_polytech/Term 3/backend/module_2/BED-Code_Challenge_2/src/api/v1/controllers/eventcontroller";

const router = Router();

router.get('/events', getAllEvents);

export default router;