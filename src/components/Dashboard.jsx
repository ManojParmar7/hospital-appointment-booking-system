import { useEffect, useState } from "react";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';

function Dashboard() {
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);

    // when the dashboard component renders, run this block once
    useEffect(() => {
        // Check if user is authenticated
        if (!db.isAuthenticated() || !db.isAdmin()) {
            navigate('/login');
            return;
        }

        const fetchAppointments = async () => {
            try {
                const data = await db.getAppointments();
                setAppointments(data);
            } catch (error) {
                console.error("Error fetching appointments:", error);
            }
        };

        fetchAppointments();
    }, [navigate]);

    // function to delete appointment
    const handleDelete = async (id) => {
        try {
            await db.deleteAppointment(id);
            setAppointments(appointments.filter(item => item.id !== id));
            toast.success("Appointment deleted successfully!");
        } catch (error) {
            console.error("Error deleting:", error);
            toast.error("Failed to delete appointment.");
        }
    };

    // function to mark appointment as attended
    const markAsAttended = async (id) => {
        try {
            await db.updateAppointment(id, { status: "attended" });
            setAppointments(prev =>
                prev.map(item => item.id === id ? { ...item, status: "attended" } : item)
            );
            toast.success("Appointment marked as attended!");
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Failed to update appointment status.");
        }
    };

    // logout function
    const handleLogout = async () => {
        await db.logoutUser();
        navigate('/');
    };


    return (
        <div className="p-4 bg-gray-100 min-h-screen">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">All Appointments</h2>
                <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                    Logout
                </button>
            </div>
            {appointments.length === 0 ? (
                <p>No appointments yet.</p>
            ) : (
                <ul className="space-y-4">
                    {appointments.map((item) => (
                        <li key={item.id} className="bg-white p-4 rounded shadow">
                            <p><strong>Name:</strong> {item.name}</p>
                            <p><strong>Email:</strong> {item.email}</p>
                            <p><strong>Date:</strong> {item.date}</p>
                            <p><strong>Time:</strong> {item.time}</p>
                            <p><strong>Service:</strong> {item.service}</p>
                            <p>
                                <strong>Status:</strong>
                                {" "}
                                <span className={item.status === "attended" ? "text-green-600" : "text-yellow-600"}>
                                    {item.status}
                                </span>
                            </p>
                            <div className="mt-3 flex gap-3">
                                {item.status !== "attended" && (
                                    <button
                                        onClick={() => markAsAttended(item.id)}
                                        className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                                    >
                                        Mark as Attended
                                    </button>
                                )}
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Dashboard;