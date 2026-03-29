import React from 'react';

const StudentDashboard = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Navbar */}
            <nav className="bg-gray-800 p-4">
                <h1 className="text-white text-lg">EduBridge</h1>
            </nav>

            {/* Hero Section */}
            <section className="bg-blue-600 p-8 text-white text-center">
                <h2 className="text-2xl">Welcome to Your Dashboard</h2>
                <p className="mt-2">Your journey to success starts here!</p>
            </section>

            {/* Learning Tracks */}
            <section className="p-4">
                <h3 className="text-xl font-semibold">Learning Tracks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {/* Map through learning tracks here */}
                    <div className="border p-4 rounded shadow">
                        <h4 className="font-bold">Track 1</h4>
                        <p>Description of Track 1</p>
                    </div>
                    <div className="border p-4 rounded shadow">
                        <h4 className="font-bold">Track 2</h4>
                        <p>Description of Track 2</p>
                    </div>
                    <div className="border p-4 rounded shadow">
                        <h4 className="font-bold">Track 3</h4>
                        <p>Description of Track 3</p>
                    </div>
                </div>
            </section>

            {/* Deadlines Panel */}
            <section className="p-4">
                <h3 className="text-xl font-semibold">Upcoming Deadlines</h3>
                <ul className="list-disc list-inside mt-2">
                    <li>Assignment 1: Due on April 5, 2026</li>
                    <li>Project 1: Due on April 12, 2026</li>
                </ul>
            </section>

            {/* Achievements Section */}
            <section className="bg-gray-100 p-4">
                <h3 className="text-xl font-semibold">Achievements</h3>
                <p className="mt-2">You have completed 5 learning tracks!</p>
            </section>

            {/* Recruiter Insight Preview */}
            <section className="p-4">
                <h3 className="text-xl font-semibold">Recruiter Insights</h3>
                <p className="mt-2">Top recruiters looking for candidates with your skills!</p>
            </section>

            {/* Sidebar */}
            <aside className="bg-gray-200 p-4">
                <h3 className="text-xl font-semibold">Quick Links</h3>
                <ul className="list-disc list-inside mt-2">
                    <li><a href="#" className="text-blue-600">Profile</a></li>
                    <li><a href="#" className="text-blue-600">Courses</a></li>
                    <li><a href="#" className="text-blue-600">Resources</a></li>
                </ul>
            </aside>

            {/* Footer */}
            <footer className="bg-gray-800 p-4 text-white text-center mt-auto">
                <p>&copy; 2026 EduBridge. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default StudentDashboard;