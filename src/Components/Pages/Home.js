import AllVideos from "../AllVideos";
import SearchBar from "../SearchBar";
import {useState} from "react";
import VIDEOS from "./../../videos.json";


const Home = () => {

    /**
     * Uvodimo state (sejt menadzment) u Home.js jer moramo manipulisati prikazom videa
     * prilikom pretrage
     * Ne odgovara nam direktan uvoz podeljen po komponentama jer ne mozemo manipulisati prikazom
     * Iz SearchBar modifikujemo state i on refresh-uje rezultate na Home.js
     */
    const [videos, setVideos] = useState(VIDEOS); // prikaz svih video klipova
    const [filteredVideos, setFilteredVideos] = useState(VIDEOS); // deo koji se menja

    // callback funkcija -> prosledjuje kod kao funkciju a nazad dobijamo odgovor,
    // jer ne mozemo direktno da uticemo na filter videos - bice most izmedju searchBar-a i naseg state-a
    const handleSearchVideo = (results) => {
        setFilteredVideos(results);
    }

    console.log(filteredVideos);

    return (
        <>
            <SearchBar videos={videos} onSearchVideo={handleSearchVideo} />
            <AllVideos videos={filteredVideos} />
        </>
    )
};

export default Home;