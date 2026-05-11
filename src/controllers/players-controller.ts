import express, { Request, Response} from "express"
import * as service from "../services/players-service.js"
import { PlayerModel } from "../models/player-model.js"

export const getPlayer = async (req: Request, res: Response) => {
    const responseService = await service.getPlayerService()

    res.json(responseService)
}

export const getPlayerById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)
    const responsePlayerByIdService = await service.getPlayerByIdService(id)

    res.json(responsePlayerByIdService)
}

export const postPlayer = async (req: Request, res: Response) => {
    const bodyValue = req.body
    const responsePostPlayer = await service.createPlayerService(bodyValue)

    res.json(responsePostPlayer)
}

export const deletePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)
    const responseDeletePlayer = await service.deletePlayerService(id)

    res.json(responseDeletePlayer)
}

export const updatePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string)
    const bodyValue: PlayerModel = req.body
    const responseUpdatePlayer = await service.updatePlayerService(id, bodyValue)

    res.json(responseUpdatePlayer)
}