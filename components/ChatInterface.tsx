'use client';

import { useEffect, useRef, useState } from 'react';
import { MicrophoneIcon, PaperAirplaneIcon, PlusIcon } from '@heroicons/react/24/outline';
import Message from './Message';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const ChatInterface = (): JSX.Element => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (): Promise<void> => {
    if (!input.trim() || busy) return;

    const nextUser: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((m) => [...m, nextUser]);
    setInput('');
    setBusy(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: nextUser.content }),
      });

      if (!res.ok) throw new Error('Failed');

      const data: { response: string } = await res.json();
      const nextAi: ChatMessage = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
      };
      setMessages((m) => [...m, nextAi]);
    } catch (err) {
      const fallback: ChatMessage = {
        id: String(Date.now() + 2),
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
        timestamp: new Date(),
      };
      setMessages((m) => [...m, fallback]);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    void send();
  };

  const InputBar = (
    <form onSubmit={onSubmit} className='w-full max-w-3xl mx-auto'>
      <div className='rounded-full border h-12 px-3 flex items-center gap-2 shadow-sm'>
        <button
          type='button'
          className='h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center'
          title='New'
        >
          <PlusIcon className='h-5 w-5 text-gray-500' />
        </button>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Ask anything'
          className='flex-1 bg-transparent outline-none text-sm'
        />
        <button
          type='button'
          className='h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center'
          title='Voice'
        >
          <MicrophoneIcon className='h-5 w-5 text-gray-500' />
        </button>
        <button
          type='submit'
          disabled={busy || !input.trim()}
          className='h-8 w-8 rounded-full bg-black text-white flex items-center justify-center disabled:opacity-50'
          title='Send'
        >
          <PaperAirplaneIcon className='h-4 w-4 -rotate-45' />
        </button>
      </div>
    </form>
  );

  if (messages.length === 0) {
    return (
      <div className='flex-1 overflow-y-auto'>
        <div className='h-[calc(100vh-3rem)] flex flex-col items-center justify-center gap-6 px-4'>
          <div className='text-2xl sm:text-3xl text-gray-800'>Ready when you are.</div>
          {InputBar}
        </div>
      </div>
    );
  }

  return (
    <div className='flex-1 flex flex-col'>
      <div className='flex-1 overflow-y-auto'>
        {messages.map((m) => (
          <Message key={m.id} message={m} />
        ))}
        <div ref={endRef} />
      </div>
      <div className='border-t p-4'>{InputBar}</div>
    </div>
  );
};

export default ChatInterface;
