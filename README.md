# ChatGPT Interface with Next.js

A simple and modern ChatGPT interface built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Real-time Chat**: Interactive chat interface with ChatGPT
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **TypeScript**: Full type safety and better development experience
- **Next.js 14**: Latest Next.js with App Router
- **Auto-scroll**: Messages automatically scroll to the bottom
- **Loading States**: Visual feedback during API calls
- **Error Handling**: Graceful error handling for failed requests

## 🛠️ How It Works

### 1. **Project Structure**
```
rasal/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── chat/         # Chat API endpoint
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ChatInterface.tsx # Main chat component
│   └── Message.tsx       # Individual message component
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
└── next.config.js        # Next.js config
```

### 2. **Component Architecture**

- **`ChatInterface`**: Main component that manages chat state and handles user input
- **`Message`**: Individual message component that displays user and assistant messages
- **API Route**: Handles communication with OpenAI's API

### 3. **Data Flow**

1. User types a message and clicks send
2. `ChatInterface` component captures the input
3. Message is sent to `/api/chat` endpoint
4. API route communicates with OpenAI using the user's API key
5. Response is received and displayed in the chat
6. UI updates with new message and scrolls to bottom

### 4. **State Management**

- Uses React's `useState` for local component state
- Messages are stored in an array with timestamps
- Loading states are managed for better UX

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   **Get your API key from:** [OpenAI Platform](https://platform.openai.com/api-keys)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### OpenAI API Key
- Sign up at [OpenAI Platform](https://platform.openai.com/)
- Generate an API key
- Add it to your `.env.local` file

### Model Settings
In `app/api/chat/route.ts`, you can modify:
- **Model**: Change `gpt-3.5-turbo` to other models
- **Max Tokens**: Adjust `max_tokens` for response length
- **Temperature**: Modify `temperature` for response creativity (0.0 = focused, 1.0 = creative)

## 🎨 Customization

### Styling
- Modify `app/globals.css` for global styles
- Update Tailwind classes in components for design changes
- Add new CSS classes for custom animations

### Components
- `ChatInterface.tsx`: Main chat logic and layout
- `Message.tsx`: Individual message styling
- `page.tsx`: Page layout and title

## 🚀 Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

3. **Deploy to Vercel (recommended):**
   - Connect your GitHub repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy automatically on push

## 📚 Learning Points

### Next.js Concepts
- **App Router**: New file-based routing system
- **API Routes**: Server-side API endpoints
- **Server Components**: Default React components
- **Client Components**: Components with `'use client'` directive

### React Patterns
- **State Management**: Using `useState` for local state
- **Event Handling**: Form submission and input changes
- **useEffect**: Side effects like scrolling and API calls
- **useRef**: Accessing DOM elements for scrolling

### TypeScript
- **Interfaces**: Defining message structure
- **Type Safety**: Ensuring proper data types
- **Generic Types**: Using React's built-in types

## 🐛 Troubleshooting

### Common Issues
1. **API Key Error**: Make sure your `.env.local` file exists and has the correct API key
2. **Build Errors**: Run `npm install` to ensure all dependencies are installed
3. **Port Issues**: Change port in `package.json` scripts if 3000 is busy

### Debug Mode
- Check browser console for client-side errors
- Check terminal for server-side errors
- Verify API key is working with a simple test

## 🔒 Security Notes

- Never commit your `.env.local` file to version control
- API keys should be kept secure and not exposed to the client
- Consider rate limiting for production use
- Monitor API usage to control costs

## 📖 Next Steps

- Add user authentication
- Implement conversation history
- Add different chat models
- Create chat rooms
- Add file upload capabilities
- Implement streaming responses

---

Happy coding! 🎉
