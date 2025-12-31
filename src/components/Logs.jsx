import React from 'react'
import Sidebar from './Sidebar'

const Logs = () => {
    return (
        <div className="flex min-h-screen bg-background font-sans">
            <Sidebar />
            <div className="flex-1 ml-[260px] p-8">
                {/* Header */}
                <div className="flex justify-start mb-6">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Logs</h1>
                </div>


            </div>
        </div>
    )
}

export default Logs