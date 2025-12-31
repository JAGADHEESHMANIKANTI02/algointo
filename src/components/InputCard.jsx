import React, { useState } from 'react';

const InputField = ({ label, value }) => {
    return (
        <div className="flex items-center justify-between py-2">
            <span className="text-xs font-medium text-black">{label}</span>
            <div className="relative w-24">
                <input
                    type="number"
                    defaultValue={value}
                    className="w-full h-8 pl-3 pr-6 text-sm text-right bg-white border border-gray-200 rounded outline-none focus:border-gray-400 transition-colors"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    %
                </span>
            </div>
        </div>
    );
};


const Toggle = () => {
    const [enabled, setEnabled] = useState(true);

    return (
        <div
            className={`w-10 h-5 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer transition-colors ${enabled ? 'bg-gray-500' : 'bg-gray-300'}`}
            onClick={() => setEnabled(!enabled)}
        >
            <div
                className={`bg-white w-3 h-3 rounded-full shadow-md transform transition-transform ${enabled ? 'translate-x-[18px]' : 'translate-x-0'
                    }`}
            />
        </div>
    );
};

const InputCard = ({ title, values }) => {
    return (
        <div className="bg-white rounded-xl shadow-input p-5 border border-gray-100/50">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">{title}</h3>
                <Toggle />
            </div>

            <div className="space-y-1">
                <InputField label="Profit 1 %" value={values.p1} />
                <InputField label="Profit 2 %" value={values.p2} />
                <InputField label="Profit 3 %" value={values.p3} />
                <InputField label="Stop Loss %" value={values.sl} />
            </div>
        </div>
    );
};

export default InputCard;
