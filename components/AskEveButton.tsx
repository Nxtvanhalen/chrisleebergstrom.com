'use client';

import { useChat } from '@/context/ChatContext';

// Opens the site chat from a section (the floating button stays the main way in).
// openChat rather than toggle: pressing it while the chat is open keeps it open.
// The caller passes the button style, so this stays a leaf client component.
export default function AskEveButton({ className }: { className: string }) {
  const { openChat } = useChat();
  return (
    <button type="button" onClick={openChat} className={`${className} cursor-pointer`}>
      Ask EVE
    </button>
  );
}
