"use client";

import dynamic from "next/dynamic";

// Lazy-load widgetu czatu — bez SSR, minimalny JS na starcie strony.
const ChatWidget = dynamic(() => import("@/components/chat/ChatWidget"), {
  ssr: false,
});

export default function ChatWidgetLoader() {
  return <ChatWidget />;
}
