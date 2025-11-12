import { useState } from "react";
import axios from "axios";
import VideoPlayer from "../components/VideoPlayer.jsx";

export default function AdminPage() {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(false);

    const startSession = async () => {
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/api/sessions/start-session");
            setSession(res.data);
        } catch (err) {
            console.error(err);
            alert("Error starting session");
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            {!session ? (
                <>
                    <button
                        onClick={startSession}
                        disabled={loading}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        {loading ? "Starting..." : "Start Session"}
                    </button>
                </>
            ) : (
                <div className="text-center">
                    <h2 className="text-xl font-semibold mb-2">Session Created ✅</h2>
                    <p className="mb-4">
                        Share this link with the student:
                        <br />
                        <a
                            href={session.userurl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-500 underline"
                        >
                            {session.userurl}
                        </a>
                    </p>
                    <VideoPlayer />
                    <p>Started at: {new Date(session.createdAt).toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}
