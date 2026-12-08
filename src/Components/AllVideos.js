
import VIDEOS from "./../videos.json"

const GetAllVideos = () => {
    return (
        VIDEOS.map(video => {
            return (
                <>
                    <a target="_blank" rel="noopener noreferrer" href={ video.url }>
                        <img src={ video.cover } alt=""/>
                        <h3>{ video.title }</h3>
                    </a>
                </>
                )

        })
    )

};

export default GetAllVideos