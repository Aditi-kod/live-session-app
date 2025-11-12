export default function VideoPlayer() {
    return (
        <div className="flex flex-col items-center">
            <video
                controls
                width="600"
                className="rounded-lg shadow-lg"
            >
                <source src="/sample.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
        </div>
    );
}
