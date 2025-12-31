import React, { useState } from 'react';
import Sidebar from './Sidebar';
import InputCard from './InputCard';
import TradesTable from './TradesTable';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('SLTP');

    const inputData = [
        {
            title: 'Spot',
            values: { p1: '1.25', p2: '8', p3: '12', sl: '12' }
        },
        {
            title: 'Futures',
            values: { p1: '5.25', p2: '10', p3: '15', sl: '10' }
        },
        {
            title: 'Options',
            values: { p1: '7.5', p2: '17.5', p3: '27.5', sl: '30' }
        },
        {
            title: 'MT Copy',
            values: { p1: '5.25', p2: '5.25', p3: '5.25', sl: '5.25' }
        }
    ];

    return (
        <div className="flex min-h-screen bg-background font-sans">
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 ml-[260px] p-8">

                {/* Header */}
                <div className="flex justify-center mb-10 mt-2">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Zerodha TPSL and MT Copy Bot</h1>
                </div>

                {/* Inputs Section */}
                <div className="bg-white rounded-2xl shadow-card p-8 mb-8 border border-gray-100/50">
                    <div className="mb-6">
                        <h2 className="text-base font-bold text-gray-900">Inputs</h2>
                        <p className="text-xs text-gray-500 mt-1">Inputs for spot, futures and options</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {inputData.map((data, index) => (
                            <InputCard key={index} title={data.title} values={data.values} />
                        ))}
                    </div>

                    <div className="mt-10 flex justify-center">
                        <button className="bg-black text-white px-10 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-black/20">
                            Save
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-6">
                    <div className="bg-gray-100/80 p-1 rounded-full flex gap-1 w-full max-w-4xl">
                        <button
                            className={`flex-1 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'SLTP' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab('SLTP')}
                        >
                            SLTP Trades
                        </button>
                        <button
                            className={`flex-1 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'MT' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'
                                }`}
                            onClick={() => setActiveTab('MT')}
                        >
                            MT Copy Trades
                        </button>
                    </div>
                </div>

                {/* Trades Table */}
                <div className="mb-4">
                    {activeTab === 'SLTP' ? (
                        <TradesTable />
                    ) : (
                        <div className="bg-white rounded-lg shadow-card p-10 text-center text-gray-500 text-sm">
                            MT Copy Trades Content
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
