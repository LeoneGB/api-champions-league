import { PlayerModel } from "../models/player-model.js"

const database: PlayerModel[] = [
    {
        id: 1,
        name: "Lionel Messi",
        club: "Inter Miami",
        nationality: "Argentina",
        position: "Forward",
        statistics: {
            Overall: 93,
            Pace: 85,
            Shooting: 94,
            Passing: 91,
            Dribbling: 95,
            Defending: 38,
            Physical: 65,
        },
    },
        {
        id: 2,
        name: "Kylian Mbappé",
        club: "Real Madrid",
        nationality: "France",
        position: "Forward",
        statistics: {
            Overall: 92,
            Pace: 97,
            Shooting: 90,
            Passing: 81,
            Dribbling: 92,
            Defending: 36,
            Physical: 78,
        },
    },
    {
        id: 3,
        name: "Erling Haaland",
        club: "Manchester City",
        nationality: "Norway",
        position: "Striker",
        statistics: {
            Overall: 91,
            Pace: 89,
            Shooting: 94,
            Passing: 66,
            Dribbling: 81,
            Defending: 45,
            Physical: 90,
        },
    },
    {
        id: 4,
        name: "Vinícius Júnior",
        club: "Real Madrid",
        nationality: "Brazil",
        position: "Left Winger",
        statistics: {
            Overall: 90,
            Pace: 96,
            Shooting: 84,
            Passing: 79,
            Dribbling: 92,
            Defending: 30,
            Physical: 70,
        },
    },
    {
        id: 5,
        name: "Jude Bellingham",
        club: "Real Madrid",
        nationality: "England",
        position: "Midfielder",
        statistics: {
            Overall: 91,
            Pace: 82,
            Shooting: 86,
            Passing: 87,
            Dribbling: 89,
            Defending: 78,
            Physical: 84,
        },
    },
    {
        id: 6,
        name: "Kevin De Bruyne",
        club: "Manchester City",
        nationality: "Belgium",
        position: "Midfielder",
        statistics: {
            Overall: 91,
            Pace: 74,
            Shooting: 86,
            Passing: 94,
            Dribbling: 87,
            Defending: 64,
            Physical: 78,
        },
    },
    {
        id: 7,
        name: "Harry Kane",
        club: "Bayern Munich",
        nationality: "England",
        position: "Striker",
        statistics: {
            Overall: 90,
            Pace: 70,
            Shooting: 93,
            Passing: 84,
            Dribbling: 83,
            Defending: 49,
            Physical: 82,
        },
    },
    {
        id: 8,
        name: "Rodri",
        club: "Manchester City",
        nationality: "Spain",
        position: "Defensive Midfielder",
        statistics: {
            Overall: 91,
            Pace: 66,
            Shooting: 80,
            Passing: 86,
            Dribbling: 84,
            Defending: 88,
            Physical: 85,
        },
    },
    {
        id: 9,
        name: "Mohamed Salah",
        club: "Liverpool",
        nationality: "Egypt",
        position: "Right Winger",
        statistics: {
            Overall: 90,
            Pace: 91,
            Shooting: 89,
            Passing: 81,
            Dribbling: 89,
            Defending: 45,
            Physical: 75,
        },
    },
    {
        id: 10,
        name: "Lamine Yamal",
        club: "Barcelona",
        nationality: "Spain",
        position: "Right Winger",
        statistics: {
            Overall: 87,
            Pace: 90,
            Shooting: 80,
            Passing: 82,
            Dribbling: 91,
            Defending: 32,
            Physical: 60,
        },
    },
    {
        id: 11,
        name: "Florian Wirtz",
        club: "Bayer Leverkusen",
        nationality: "Germany",
        position: "Attacking Midfielder",
        statistics: {
            Overall: 88,
            Pace: 82,
            Shooting: 84,
            Passing: 87,
            Dribbling: 90,
            Defending: 50,
            Physical: 67,
        },
    },
    {
        id: 12,
        name: "Bukayo Saka",
        club: "Arsenal",
        nationality: "England",
        position: "Right Winger",
        statistics: {
            Overall: 89,
            Pace: 88,
            Shooting: 86,
            Passing: 84,
            Dribbling: 89,
            Defending: 60,
            Physical: 72,
        },
    },
    {
        id: 13,
        name: "Pedri",
        club: "Barcelona",
        nationality: "Spain",
        position: "Midfielder",
        statistics: {
            Overall: 88,
            Pace: 79,
            Shooting: 75,
            Passing: 88,
            Dribbling: 91,
            Defending: 72,
            Physical: 68,
        },
    },
    {
        id: 14,
        name: "Neymar Jr",
        club: "Santos",
        nationality: "Brazil",
        position: "Forward",
        statistics: {
            Overall: 87,
            Pace: 84,
            Shooting: 83,
            Passing: 86,
            Dribbling: 91,
            Defending: 35,
            Physical: 61,
        },
    },
    {
        id: 15,
        name: "Cristiano Ronaldo",
        club: "Al Nassr",
        nationality: "Portugal",
        position: "Striker",
        statistics: {
            Overall: 86,
            Pace: 77,
            Shooting: 90,
            Passing: 75,
            Dribbling: 82,
            Defending: 34,
            Physical: 77,
        },
    },
]

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database
}

export const findPlayerById = async (id: number):  Promise<PlayerModel | undefined>=> {
    return database.find(player => player.id === id)
}

export const insertPlayer = async (player: PlayerModel) => {
    return database.push(player)
}

export const deleteOnePlayer = async (id: number) => {
    const index = database.findIndex(player => player.id === id)

    if (index !== -1) {
        database.splice(index, 1)
        return true
    }

    return false
}

export const findAndModifyPlayer = async (id: number, player: PlayerModel) => {
    const playerIndex = database.findIndex((p) => p.id == id)

    if (playerIndex !== -1) {
        database[playerIndex] = { ...database[playerIndex], ...player }
        return database[playerIndex]
    }

    return null
}