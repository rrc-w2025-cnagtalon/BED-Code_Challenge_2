import { Request, Response } from "express";
import *  as eventService from '../services/eventService';
import {HTTP_STATUS} from '../../../constants/httpConstants';

export const getAllEvents = (req: Request, res: Response) => {
    const data = eventService.getAllEvents()
    res.status(HTTP_STATUS.OK).json(data);
}