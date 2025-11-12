import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import VideoPlayer from "../components/VideoPlayer.jsx";

export default function SessionPage() {
    const { unique_id } = useParams();
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios
            .get(`http://localhost:5000/api/sessions/${unique_id}`)
            .then((res) => {
                setSession(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [unique_id]);

    if (loading) return <div className="text-center mt-10">Loading session...</div>;
    if (!session) return <div className="text-center mt-10 text-red-500">Session not found!</div>;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-semibold mb-4">Live Session</h2>
                <div className="flex items-center justify-center mb-2">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                    <span className="text-gray-700 font-medium">Session Active</span>
                </div>
                <VideoPlayer />
            </div>
        </div>
    );
}
