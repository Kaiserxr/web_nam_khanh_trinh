"use client";

import dynamic from "next/dynamic";

// A client-side lazy import keeps the chatbot library in its own file, fetched
// only when this component is actually rendered.
const ChatbotLoader = dynamic(() => import("./Chatbot"), { ssr: false });

export default ChatbotLoader;
