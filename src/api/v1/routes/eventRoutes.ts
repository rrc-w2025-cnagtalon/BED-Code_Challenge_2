import {Router} from "express";
import {getAllEvents, getEventWithId, getEventPopularity} from "d:/_rrc_polytech/Term 3/backend/module_2/BED-Code_Challenge_2/src/api/v1/controllers/eventcontroller";

const router = Router();

router.get('/', getAllEvents);

router.get('/:id', getEventWithId);

router.get('/:id/popularity', getEventPopularity);

export default router;