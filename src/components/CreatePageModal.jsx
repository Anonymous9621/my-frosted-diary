import React, { useState } from 'react';

export default function CreatePageModal({ isOpen, onClose, onAddPage }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [passcode, setPasscode] = useState('');
    const [error, setError] = useState('');

    const handleSave = () => {
        if (!title || !content || !passcode) {
            setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
            return;
        }
        onAddPage({ title, content, passcode });
        setTitle('');
        setContent('');
        setPasscode('');
        setError('');
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white/50 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl w-[90vw] max-w-md text-left flex flex-col gap-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">สร้างหน้าไดอารี่ใหม่</h3>
                
                <div>
                    <label htmlFor="title" className="block text-gray-700 font-medium mb-1">หัวข้อ</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 bg-white/70 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                </div>
                
                <div>
                    <label htmlFor="content" className="block text-gray-700 font-medium mb-1">เนื้อหา</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows="4"
                        className="w-full px-4 py-2 bg-white/70 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    ></textarea>
                </div>

                <div>
                    <label htmlFor="passcode" className="block text-gray-700 font-medium mb-1">
                        รหัสผ่านสำหรับหน้านี้
                    </label>
                    <input
                        id="passcode"
                        type="text"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        className="w-full px-4 py-2 bg-white/70 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-gray-600"
                    />
                </div>

                {error && <p className="text-red-500 text-center">{error}</p>}

                <div className="flex gap-4 mt-4">
                    <button onClick={handleSave} className="flex-1 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors">บันทึก</button>
                    <button onClick={onClose} className="flex-1 py-3 bg-white/50 text-gray-800 rounded-lg hover:bg-white/70 transition-colors">ยกเลิก</button>
                </div>
            </div>
        </div>
    );
}