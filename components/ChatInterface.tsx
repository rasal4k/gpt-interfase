'use client';

import { useEffect, useRef, useState } from 'react';
import { MicrophoneIcon, PaperAirplaneIcon, PlusIcon } from '@heroicons/react/24/outline';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

declare global {
  interface Window {
    webkitSpeechRecognition: any;
  }
}

const ChatInterface = (): JSX.Element => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  // Start recording
  const startRecording = () => {
    setIsRecording(true);

    recognitionRef.current = new window.webkitSpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-US';

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript;
      setInput(transcript);
    };

    recognitionRef.current.onerror = (err: any) => {
      // eslint-disable-next-line no-console
      console.error('Speech recognition error:', err);
      stopRecording();
    };

    recognitionRef.current.onend = () => {
      setIsRecording(false);
      // Optional: auto-send after stop
      // if (input.trim()) send();
    };

    recognitionRef.current.start();
  };

  // Stop recording
  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
  };

  // Toggle mic
  const handleToggleRecording = () => {
    if (!isRecording) {
      startRecording();
    } else {
      stopRecording();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Auto scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Send message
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

  return (
    <div className="flex-1 flex flex-col h-screen">
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center gap-6">
            <div className="text-2xl sm:text-3xl text-gray-800">Ready when you are.</div>
          </div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`my-2 p-3 rounded-lg max-w-xs ${
                m.role === 'user'
                  ? 'bg-blue-500 text-white self-end ml-auto'
                  : 'bg-gray-200 text-gray-800 self-start mr-auto'
              }`}
            >
              {m.content}
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      {/* Input Bar */}
      <div className="border-t p-4">
        <form onSubmit={onSubmit} className="w-full max-w-3xl mx-auto">
          <div className="rounded-full border h-12 px-3 flex items-center gap-2 shadow-sm">
            <button
              type="button"
              className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center"
              title="New"
            >
              <PlusIcon className="h-5 w-5 text-gray-500" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything"
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <button
              type="button"
              onClick={handleToggleRecording}
              className={`h-8 w-8 rounded-full flex items-center justify-center ${
                isRecording ? 'bg-red-100' : 'hover:bg-gray-100'
              }`}
              title={isRecording ? 'Stop Recording' : 'Start Recording'}
            >
              <MicrophoneIcon
                className={`h-5 w-5 ${isRecording ? 'text-red-500' : 'text-gray-500'}`}
              />
            </button>
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="h-8 w-8 rounded-full bg-black text-white flex items-center justify-center disabled:opacity-50"
              title="Send"
            >
              <PaperAirplaneIcon className="h-4 w-4 -rotate-45" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
