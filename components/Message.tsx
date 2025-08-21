interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MessageProps {
  message: ChatMessage;
}

const Message = ({ message }: MessageProps): JSX.Element => {
  const isUser = message.role === 'user';

  return (
    <div className='w-full flex'>
      <div className={'mx-auto w-full max-w-3xl px-5 py-6 ' + (isUser ? 'bg-white' : 'bg-gray-50')}>
        <div className='flex gap-3'>
          <div
            className={'h-8 w-8 rounded-full flex items-center justify-center text-xs ' +
              (isUser ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-700')}
          >
            {isUser ? 'U' : 'G'}
          </div>
          <div className='prose prose-sm max-w-none whitespace-pre-wrap break-words'>
            {message.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Message;
