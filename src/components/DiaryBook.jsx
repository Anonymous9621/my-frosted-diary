import React from 'react';

const LockIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> );
const UnlockIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg> );
const EditIcon = () => ( <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg> );

export default function DiaryBook({ pages = [], currentPageIndex, unlockedPages, onUnlockRequest, onLockRequest, onEditRequest, editingPage, onSaveEdit, onEditTextChange, editText }) {

    if (pages.length === 0) {
        return (
            <div className="w-[90vw] h-[70vh] max-w-md bg-white/30 backdrop-blur-xl border border-white/20 rounded-2xl flex flex-col items-center justify-center text-center p-8 text-gray-700">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">ไดอารี่ของคุณยังว่างเปล่า</h2>
                <p>คลิก "เพิ่มหน้าใหม่" เพื่อเริ่มต้นการเขียนบันทึกของคุณ</p>
            </div>
        )
    }

    return (
        <div className="w-[90vw] h-[70vh] max-w-[1000px] max-h-[700px] flex items-center justify-center">
            <div className="relative w-full h-full" style={{ perspective: '2000px' }}>
                {pages.map((page, index) => {
                    const isFlipped = index < currentPageIndex;
                    const isVisible = index === currentPageIndex || index === currentPageIndex - 1;
                    const isUnlocked = unlockedPages[page.id];
                    const isEditing = editingPage && editingPage.id === page.id;

                    return (
                        <div
                            key={page.id}
                            className={`absolute w-1/2 h-full top-0 transition-transform duration-1000 ease-in-out`}
                            style={{
                                right: '0',
                                transformOrigin: 'left center',
                                transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                                transformStyle: 'preserve-3d',
                                zIndex: pages.length - index,
                                display: isVisible ? 'block' : 'none'
                            }}
                        >
                            <div className="absolute w-full h-full bg-[#f3f0e9] p-8 flex flex-col shadow-xl" style={{ backfaceVisibility: 'hidden' }}>
                                <h2 className="text-2xl font-bold text-gray-800 border-b-2 border-gray-300 pb-2 mb-4">{page.title}</h2>
                                <div className="flex-grow w-full h-full flex items-center justify-center rounded-lg overflow-hidden">
                                    <div className="w-full h-full p-6 bg-white/30 backdrop-blur-xl rounded-lg border border-white/20 flex flex-col items-center justify-center text-center">
                                        <LockIcon />
                                        <p className="mt-2 text-gray-600">เนื้อหาถูกเซ็นเซอร์</p>
                                        <button onClick={() => onUnlockRequest(page)} className="mt-4 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors">ปลดล็อกเพื่ออ่าน</button>
                                    </div>
                                </div>
                                <span className="absolute bottom-4 right-4 text-gray-400">{index + 1}</span>
                            </div>
                            <div className="absolute w-full h-full bg-[#fdfaf2] p-8 flex flex-col shadow-xl" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                                <div className="flex justify-between items-center border-b-2 border-gray-300 pb-2 mb-4">
                                    <h2 className="text-2xl font-bold text-gray-800">{page.title}</h2>
                                    <div className="flex items-center gap-2">
                                        {isEditing ? (
                                            <button onClick={() => onSaveEdit()} className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm">บันทึก</button>
                                        ) : (
                                            <button onClick={() => onEditRequest(page)} title="แก้ไขหน้านี้" className="text-gray-600 hover:text-gray-900" disabled={!isUnlocked}> <EditIcon/> </button>
                                        )}
                                        <button onClick={() => onLockRequest(page.id)} title="ล็อกหน้านี้" className="text-gray-600 hover:text-gray-900"> <UnlockIcon /> </button>
                                    </div>
                                </div>
                                <div className="flex-grow overflow-y-auto text-gray-700 leading-relaxed whitespace-pre-wrap">
                                    {isUnlocked ? (
                                        isEditing ? (
                                            <textarea 
                                                className="w-full h-full bg-transparent resize-none focus:outline-none"
                                                value={editText}
                                                onChange={(e) => onEditTextChange(e.target.value)}
                                            />
                                        ) : (
                                            page.content
                                        )
                                    ) : (
                                        "กรุณาปลดล็อกเพื่ออ่านเนื้อหา..."
                                    )}
                                </div>
                                <span className="absolute bottom-4 left-4 text-gray-400">{index + 1}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}