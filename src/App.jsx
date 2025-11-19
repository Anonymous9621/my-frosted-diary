import React, { useState, useEffect } from 'react';
import { initialDiaryPages } from './data/diaryData.js';
import DiaryBook from './components/DiaryBook.jsx';
import PasscodeModal from './components/PasscodeModal.jsx';
import CreatePageModal from './components/CreatePageModal.jsx';

export default function App() {
    const [pages, setPages] = useState(() => {
        const savedPages = localStorage.getItem('my-frosted-diary-pages');
        return savedPages ? JSON.parse(savedPages) : initialDiaryPages;
    });

    const [currentPageIndex, setCurrentPageIndex] = useState(0);
    const [unlockedPages, setUnlockedPages] = useState({});
    
    const [editingPage, setEditingPage] = useState(null); 
    const [editText, setEditText] = useState(''); 

    const [isUnlockModalOpen, setIsUnlockModalOpen] = useState(false);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [pageToUnlock, setPageToUnlock] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        localStorage.setItem('my-frosted-diary-pages', JSON.stringify(pages));
    }, [pages]);
    
    const handleNextPage = () => { if (currentPageIndex < pages.length - 1) { setCurrentPageIndex(currentPageIndex + 1); } };
    const handlePrevPage = () => { if (currentPageIndex > 0) { setCurrentPageIndex(currentPageIndex - 1); } };

    const openUnlockModal = (page) => {
        setPageToUnlock(page);
        setIsUnlockModalOpen(true);
        setError('');
    };

    const handleUnlockAttempt = (submittedPasscode) => {
        if (pageToUnlock && submittedPasscode === pageToUnlock.passcode) {
            setUnlockedPages({ ...unlockedPages, [pageToUnlock.id]: true });
            setIsUnlockModalOpen(false);
            setPageToUnlock(null);
        } else {
            setError('รหัสผ่านไม่ถูกต้อง');
            const modal = document.getElementById('passcode-modal');
            modal?.classList.add('shake');
            setTimeout(() => modal?.classList.remove('shake'), 500);
        }
    };
    
    const handleLockPage = (pageId) => {
        const newUnlockedPages = { ...unlockedPages };
        delete newUnlockedPages[pageId];
        setUnlockedPages(newUnlockedPages);
        setEditingPage(null); 
    };

    const handleAddPage = (newPageData) => {
        const newPage = { id: Date.now(), ...newPageData };
        const updatedPages = [...pages, newPage];
        setPages(updatedPages);
        setCurrentPageIndex(updatedPages.length - 1);
        setIsCreateModalOpen(false);
    };

    const handleEditRequest = (page) => {
        setEditingPage(page);
        setEditText(page.content);
    };

    const handleSaveEdit = () => {
        const updatedPages = pages.map(p => 
            p.id === editingPage.id ? { ...p, content: editText } : p
        );
        setPages(updatedPages);
        setEditingPage(null);
    };

    return (
        <div className="font-sans w-full min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1554034483-04fda0d3507b?q=80&w=2070&auto=format&fit=crop')"}}>
            
            <div className="flex-grow w-full flex items-center justify-center">
                <DiaryBook 
                    pages={pages}
                    currentPageIndex={currentPageIndex}
                    unlockedPages={unlockedPages}
                    onUnlockRequest={openUnlockModal}
                    onLockRequest={handleLockPage}
                    onEditRequest={handleEditRequest}
                    editingPage={editingPage}
                    onSaveEdit={handleSaveEdit}
                    editText={editText}
                    onEditTextChange={setEditText}
                />
            </div>
            
            <div className="flex-shrink-0 flex items-center gap-4 py-4">
                <button onClick={handlePrevPage} disabled={currentPageIndex === 0} className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/30 transition-colors">ย้อนกลับ</button>
                <button onClick={() => setIsCreateModalOpen(true)} className="px-6 py-3 bg-blue-500/50 backdrop-blur-md rounded-lg text-white hover:bg-blue-500/70 transition-colors font-bold">เพิ่มหน้าใหม่</button>
                <button onClick={handleNextPage} disabled={currentPageIndex >= pages.length - 1} className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/30 transition-colors">หน้าถัดไป</button>
            </div>
            
            <PasscodeModal 
                isOpen={isUnlockModalOpen}
                onClose={() => setIsUnlockModalOpen(false)}
                onSubmit={handleUnlockAttempt}
                pageToUnlock={pageToUnlock}
                error={error}
            />

            <CreatePageModal 
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onAddPage={handleAddPage}
            />
            
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap');
                .font-sans { font-family: 'IBM Plex Sans Thai', sans-serif; }
                .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; transform: translate3d(0, 0, 0); }
                @keyframes shake {
                    10%, 90% { transform: translate3d(-1px, 0, 0); }
                    20%, 80% { transform: translate3d(2px, 0, 0); }
                    30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
                    40%, 60% { transform: translate3d(4px, 0, 0); }
                }
            `}</style>
        </div>
    );
}