import React from 'react';

const TradesTable = () => {
    return (
        <div className="bg-white rounded-lg shadow-card border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-50">
                <h3 className="font-bold text-gray-900 text-sm">SLTP Trades</h3>
                <p className="text-xs text-gray-500 mt-1">Trades and status of orders</p>
            </div>

            {/* Table Header */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <thead>
                        <tr className="text-left border-b border-gray-50">
                            <th className="px-6 py-4 text-xs font-semibold text-gray-900 w-24">Symbol</th>
                            <th className="px-4 py-4 text-xs font-semibold text-gray-900 w-20">InstrType</th>
                            <th className="px-4 py-4 text-xs font-semibold text-gray-900 w-20">Position</th>

                            {/* Grouped Headers */}
                            <th className="px-2 py-4 text-center text-xs font-semibold text-gray-900 border-l border-gray-50" colSpan={2}>Entry</th>
                            <th className="px-2 py-4 text-center text-xs font-semibold text-gray-900 border-l border-gray-50" colSpan={3}>Profit 1</th>
                            <th className="px-2 py-4 text-center text-xs font-semibold text-gray-900 border-l border-gray-50" colSpan={3}>Profit 2</th>
                            <th className="px-2 py-4 text-center text-xs font-semibold text-gray-900 border-l border-gray-50" colSpan={3}>Profit 3</th>
                            <th className="px-2 py-4 text-center text-xs font-semibold text-gray-900 border-l border-gray-50" colSpan={2}>Stop Loss</th>
                        </tr>
                        <tr className="text-center border-b border-gray-100 bg-gray-[2px]">
                            <th className="px-6 py-2"></th>
                            <th className="px-4 py-2"></th>
                            <th className="px-4 py-2"></th>

                            {/* Sub Headers */}
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500 border-l border-gray-50">Qty</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">AvgPrice</th>

                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500 border-l border-gray-50">Qty</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Price</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Status</th>

                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500 border-l border-gray-50">Qty</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Price</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Status</th>

                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500 border-l border-gray-50">Qty</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Price</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Status</th>

                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500 border-l border-gray-50">Price</th>
                            <th className="px-2 py-2 text-[10px] font-medium text-gray-500">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colSpan="18" className="px-6 py-12 text-center">
                                <p className="text-sm text-gray-500 italic">No copy trades yet.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TradesTable;
