import React from 'react'
import Sidebar from './Sidebar'

const History = () => {
    return (
        <div className="flex min-h-screen bg-background font-sans">
            <Sidebar />
            <div className="flex-1 ml-[260px] p-8">
                {/* Header */}
                <div className="flex justify-start mb-6">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">History</h1>
                </div>

                <div className="bg-white rounded-lg shadow-card p-6 border border-gray-100">
                    <p className="text-gray-500">History content goes here.</p>
                </div>
            </div>
        </div>
    )
}

export default History