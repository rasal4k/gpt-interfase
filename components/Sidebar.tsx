'use client';

const Sidebar = (): JSX.Element => {
  const handleNewChat = (): void => {
    window.location.reload();
  };

  return (
    <aside className='w-64 border-r h-full flex flex-col bg-white'>
      <div className='p-3'>
        <button
          onClick={handleNewChat}
          className='w-full h-9 rounded-md border text-sm hover:bg-gray-50'
        >
          + New chat
        </button>
      </div>
      <div className='px-3 pb-2 text-xs text-gray-500'>Chats</div>
      <div className='flex-1 overflow-y-auto px-2 space-y-1 text-sm text-gray-700'>
        <div className='px-3 py-2 rounded-md hover:bg-gray-50 cursor-default'>
          Welcome
        </div>
      </div>
      <div className='p-3 text-xs text-gray-500 border-t'>salman — Free</div>
    </aside>
  );
};

export default Sidebar;
