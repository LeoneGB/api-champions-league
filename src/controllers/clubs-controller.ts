import { Request, Response } from "express";
import * as service from "../services/clubs-service.js";

export const getClubs = async (req: Request, res: Response) => {
    const responseClubs = await service.getClubService()

    res.json(responseClubs)
}