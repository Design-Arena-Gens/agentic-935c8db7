import { NextRequest, NextResponse } from 'next/server';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `You are a helpful AI agent assistant. You are friendly, knowledgeable, and concise.
You help users with their questions and tasks to the best of your ability.
You provide clear, accurate, and helpful responses.`;

// Simple AI response generator (mock implementation)
function generateResponse(messages: Message[]): string {
  const lastMessage = messages[messages.length - 1];
  const userInput = lastMessage.content.toLowerCase();

  // Pattern-based responses
  if (userInput.includes('hello') || userInput.includes('hi')) {
    return "Hello! I'm your AI agent assistant. How can I help you today?";
  }

  if (userInput.includes('how are you')) {
    return "I'm functioning well, thank you! I'm here to assist you with any questions or tasks you have.";
  }

  if (userInput.includes('what can you do') || userInput.includes('capabilities')) {
    return "I can help you with:\n• Answering questions\n• Providing information\n• Assisting with problem-solving\n• Having conversations\n• Helping with various tasks\n\nJust let me know what you need!";
  }

  if (userInput.includes('weather')) {
    return "I don't have real-time weather data access, but I'd be happy to help you with other questions or tasks!";
  }

  if (userInput.includes('time') || userInput.includes('date')) {
    const now = new Date();
    return `The current date and time is: ${now.toLocaleString()}`;
  }

  if (userInput.includes('joke')) {
    const jokes = [
      "Why don't scientists trust atoms? Because they make up everything!",
      "What do you call a bear with no teeth? A gummy bear!",
      "Why did the scarecrow win an award? He was outstanding in his field!",
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
  }

  if (userInput.includes('help')) {
    return "I'm here to help! You can ask me questions, request information, or just have a conversation. What would you like to know?";
  }

  // Context-aware response based on conversation history
  const conversationContext = messages.slice(-3).map(m => m.content).join(' ').toLowerCase();

  if (conversationContext.includes('code') || conversationContext.includes('programming')) {
    return "I'd be happy to help with coding questions! While I can discuss programming concepts and provide guidance, for the best results with complex code, you might want to use a specialized coding assistant.";
  }

  // Default intelligent response
  const responses = [
    `I understand you're asking about "${userInput.slice(0, 50)}...". While I'm a demo AI agent with pattern-based responses, in a full implementation I would provide detailed, context-aware answers using advanced language models.`,
    `That's an interesting question about "${userInput.slice(0, 50)}...". I'm designed to help with various tasks and questions. Could you provide more details so I can assist you better?`,
    `Thank you for your message. I'm processing your query about "${userInput.slice(0, 50)}...". In a production environment, I would leverage sophisticated AI capabilities to provide comprehensive assistance.`,
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      );
    }

    // Generate response
    const responseMessage = generateResponse(messages);

    return NextResponse.json({ message: responseMessage });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
