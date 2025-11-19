import React, { useState, useEffect } from 'react';

export default function PasscodeModal({ isOpen, onClose, onSubmit, pageToUnlock, error }) {
    const [passcodeInput, setPasscodeInput] = useState('');

    useEffect(() => {
        if (isOpen) {
            setPasscodeInput('');
        }
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }
    
    const handleSubmit = () => {
        onSubmit(passcodeInput);
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 transition-opacity">
            <div id="passcode-modal" className="bg-white/30 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl w-96 text-center">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">ใส่รหัสผ่าน</h3>
                <p className="text-gray-700 mb-6">สำหรับหน้า "{pageToUnlock?.title}"</p>
                <input
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                    className="w-full px-4 py-3 bg-white/50 rounded-lg text-center text-xl tracking-widest border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    autoFocus
                />
                {error && <p className="text-red-500 mt-2">{error}</p>}
                <div className="flex gap-4 mt-6">
                    <button onClick={handleSubmit} className="flex-1 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">ยืนยัน</button>
                    <button onClick={onClose} className="flex-1 py-3 bg-white/50 text-gray-800 rounded-lg hover:bg-white/70 transition-colors">ยกเลิก</button>
                </div>
            </div>
        </div>
    );
}