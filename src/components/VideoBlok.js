const YOUTUBE_ID = "zbW_nqvKDtA"; // https://www.youtube.com/watch?v=zbW_nqvKDtA

function VideoBlok() {
    return (
        <div className="video-okvir">
            <iframe
                src={"https://www.youtube-nocookie.com/embed/" + YOUTUBE_ID + "?rel=0"}
                title="Kako izgleda postavljanje kod nas"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
            ></iframe>
        </div>
    );
}

export default VideoBlok;
