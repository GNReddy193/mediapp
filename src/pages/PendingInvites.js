import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PendingInvites() {
  const navigate = useNavigate();
  
  // Sample pending invites data (in production, this would come from props or API)
  const [pendingInvites, setPendingInvites] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      sentDate: 'May 15, 2024',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9mAA6eRFcXagSk4peZGupvzsimpYHGIwSJSV1zL_FycLkcBVemOPowjfrIJJwebyJKR8tehtJ9TVWDBwa0XNcnzxUCuPjiR0W22tZtxhh6KKM-71TLD5KWx8HswrmXEBXn5GiCbsCMHKELqxvauwR8gwppF3b8EMrc-HLCH4P6Z0bQq725TuPq72rabpy4CzuHwo4Ywj9pzOwe0ZmrqTbRV8wWXGVwGPqDdn9f_rhuxoM3rJKXZT1kWSDpSCBILew-9IMlzGiu5U'
    },
    {
      id: 2,
      name: null,
      email: 'john.d@email.com',
      sentDate: 'May 12, 2024',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Xn6yHJuBgfpO-jT45cQfky0xaW8uDyj1ukgQvFTGtjzfXY0mpVqEJvNxIcvPft9-2_J9im_Zxx2nPxQiYumVQngQTCMQylPbJVyrnmiQN1fuKk9OK4GHcZI3aHryLs61nnUBLzBGLMTX3DpkVWXE07KJhtgrr7ZRfpmrKEURFeqgwnnJJBCV45dBo4dgQjQ9sKy7b7_FRZcC48VojRxNK7fQI9Wm8f4ZzP_hiNzi6A_KWLOl74yoVTD8w6oYQsKQgTFJmcW9eRQ'
    }
  ]);

  const handleCancelInvite = (inviteId) => {
    if (window.confirm('Are you sure you want to cancel this invitation?')) {
      setPendingInvites(pendingInvites.filter(invite => invite.id !== inviteId));
    }
  };

  const handleResendInvite = (invite) => {
    alert(`Resending invitation to ${invite.name || invite.email}`);
    // In production, this would call an API to resend the invitation
  };

  const handleInviteNewCaregiver = () => {
    navigate('/add-caregiver');
  };

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col bg-background-light dark:bg-background-dark">
      {/* Top App Bar */}
      <header className="flex items-center bg-background-light dark:bg-background-dark p-4 pb-3 justify-between sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800">
        <button 
          onClick={() => navigate(-1)}
          className="flex size-12 shrink-0 items-center justify-center text-[#18181B] dark:text-gray-100"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-[#18181B] dark:text-gray-100 text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">
          Pending Invites
        </h1>
        <div className="w-12"></div>
      </header>

      <main className="flex-1 p-4 space-y-4">
        {pendingInvites.length > 0 ? (
          pendingInvites.map((invite) => (
            <div 
              key={invite.id}
              className="flex flex-col gap-3 rounded-xl bg-white dark:bg-[#1C2C21] p-4 shadow-sm"
            >
              <div className="flex items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                  <div 
                    className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-14 w-14 shrink-0"
                    style={{ backgroundImage: `url("${invite.avatar}")` }}
                  ></div>
                  <div className="flex flex-col justify-center">
                    <p className="text-[#18181B] dark:text-gray-100 text-lg font-medium leading-normal line-clamp-1">
                      {invite.name || invite.email}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal line-clamp-2">
                      Sent: {invite.sentDate}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleCancelInvite(invite.id)}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-gray-200 dark:bg-gray-700 text-[#18181B] dark:text-gray-100 gap-2 text-base font-bold leading-normal tracking-[0.015em] transition-transform active:scale-95"
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    delete
                  </span>
                  <span className="truncate">Cancel</span>
                </button>
                <button 
                  onClick={() => handleResendInvite(invite)}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-primary text-[#111813] gap-2 text-base font-bold leading-normal tracking-[0.015em] transition-transform active:scale-95"
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    refresh
                  </span>
                  <span className="truncate">Resend Invite</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center text-center py-16 px-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary mb-6">
              <span 
                className="material-symbols-outlined" 
                style={{ fontSize: '48px', fontVariationSettings: "'FILL' 1" }}
              >
                mark_email_unread
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[#18181B] dark:text-gray-100 mb-2">
              No Pending Invites
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mb-8 max-w-xs">
              Once you send an invitation to a caregiver, you can manage it from here.
            </p>
            <button 
              onClick={handleInviteNewCaregiver}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-8 bg-primary text-[#111813] gap-2 text-base font-bold leading-normal tracking-[0.015em] transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                add_circle
              </span>
              <span className="truncate">Invite a New Caregiver</span>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default PendingInvites;
