import persona5Image from "../assets/games/persona5.jpg"
import minecraftImage from "../assets/games/minecraft.jpg"
import zeldaImage from "../assets/games/zelda.jpg"
import genshinImage from "../assets/games/genshin.jpg"
import fortniteImage from "../assets/games/fortnite.jpg"
import stardewImage from "../assets/games/stardew.jpg"

export const games = [
    {
        id: 1,
        title: "Minecraft",
        genre: "Adventure",
        rating: 10,
        year: 2011,
        image: minecraftImage,
    },
    {
        id: 2,
        title: "The Legend of Zelda: Breath of the Wild",
        genre: "Adventure",
        rating: 9.5,
        year: 2017,
        image: zeldaImage,
    },
    {
        id: 3,
        title: "Genshin Impact",
        genre: "Gacha",
        rating: 10,
        year: 2020,
        image: genshinImage,
    },
    {
        id: 4,
        title: "Fortnite",
        genre: "Action",
        rating: 8.5,
        year: 2017,
        image: fortniteImage,
    },
    {
        id: 5,
        title: "Stardew Valley",
        genre: "Simulation",
        rating: 9.0,
        year: 2016,
        image: stardewImage,
    },
    {
        id: 6,
        title: "Persona 5 Royal",
        genre: "RPG",
        rating: 9.5,
        year: 2022,
        image: persona5Image,
    },
];