import * as repository from "../repositories/clubs-repository.js"

export const getClubService = async () => {
    const data = await repository.findAllClubs()

    return data
}