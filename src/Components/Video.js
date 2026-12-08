import {useParams} from "react-router";
import VIDEOS from "./../videos.json";

const Video = () => {

    const { id } = useParams(); // { } zagrade zato sto je hook, useParams izvlaci parametar iz url adrese

    const video = VIDEOS.find((video) => video.id === Number(id));

    if (!video) {
        return <p>Video not found!</p>
    }

    return (
        <>
            <a target="_blank" rel="noopener noreferrer" href={ video.url }>
                <img src={ video.cover } alt={ video.title } />
                <h3>{ video.title }</h3>
            </a>
        </>

    )
};

export default Video;