import Sidebar from '../components/Sidebar';
import ChatInterface from '../components/ChatInterface';

const Home = (): JSX.Element => {
  return (
    <main className='h-screen flex'>
      <Sidebar />
      <div className='flex-1 flex flex-col'>
        <header className='h-12 border-b flex items-center px-4 text-sm text-gray-600'>
          ChatGPT
        </header>
        <ChatInterface />
      </div>
    </main>
  );
};

export default Home;
