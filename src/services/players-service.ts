import { PlayerModel } from "../models/player-model.js"
import * as playerRepository from "../repositories/players-repository.js"

export const getPlayerService = async () => {
    const data = await playerRepository.findAllPlayers()

    return data
}

export const getPlayerByIdService = async (id: number) => {
    const data = await playerRepository.findPlayerById(id)

    return data
}

export const createPlayerService = async (player: PlayerModel) => {
    if (Object.keys(player).length !== 0) {
        await playerRepository.insertPlayer(player)
        return {
            message: "Criado"
        }
    } else {
        return "Erro"
    }
}

export const deletePlayerService = async (id: number) => {
    let response = null
    const isDeleted = await playerRepository.deleteOnePlayer(id)

    if (isDeleted) {
        response = {
            message: "Deletado"
        }
    } else {
        response = {
            message: "Erro: Jogador não encontrado"
        }
    }


    return response
}

export const updatePlayerService = async (id: number, player: PlayerModel) => {
    const response = await playerRepository.findAndModifyPlayer(id, player)

    return response
}