import { Request, Response } from "express";
import *  as eventService from '../services/eventService';
import {HTTP_STATUS} from '../../../constants/httpConstants';

export const getAllEvents = (req: Request, res: Response) => {
    const data = eventService.getAllEvents()
    res.status(HTTP_STATUS.OK).json(data);
};

// adding the angled brackets tells typescript that the req param will use a specific type.
export const getEventWithId = (req: Request<{id: string}>, res: Response) => {
    const id = parseInt(req.params.id);
    const event = eventService.getEventWithId(id);

    if  (!event) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({
            message: `Event ${id} could not be found.`
        });
    }

    res.status(HTTP_STATUS.OK).json(event)
};

export const getEventPopularity = (req: Request<{id: string}>, res: Response) => {
    const id = parseInt(req.params.id);
    const eventStatistics = eventService.getEventPopularity(id);

    if (!eventStatistics) {
        return res.status(HTTP_STATUS.NOT_FOUND).json({
            message: `Event ${id}'s popularity could not be found.`
        });
    }

    res.status(HTTP_STATUS.OK).json(eventStatistics);
}