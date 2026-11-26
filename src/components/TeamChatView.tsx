"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle, Search, Send } from "lucide-react";
import type { SessionUser } from "@/lib/auth";

interface ChatPerson {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string | null;
  last_message: string | null;
  last_message_at: string | null;
  unread_count: number;
}

interface ChatMessage {
  id: number;
  sender_id: number;
  receiver_id: number;
  message: string;
  is_read: number;
  created_at: string;
}

export default function TeamChatView({
  currentUser,
  onUnreadChange,
}: {
  currentUser: SessionUser;
  onUnreadChange?: (count: number) => void;
}) {
  const [people, setPeople] = useState<ChatPerson[]>([]);
  const [selectedPerson, setSelectedPerson] = useState<ChatPerson | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  const loadChat = useCallback(
    async (withId?: number) => {
      try {
        const url = withId ? `/api/chat?withUserId=${withId}` : "/api/chat";
        const res = await fetch(url);
        if (!res.ok) return;
        const data = await res.json();
        const list: ChatPerson[] = data.people || [];
        setPeople(list);
        if (onUnreadChange) {
          const totalUnread = list.reduce(
            (sum, p) => sum + (p.unread_count || 0),
            0
          );
          onUnreadChange(totalUnread);
        }
        if (withId) {
          setMessages(data.messages || []);
        }
      } catch {
        // ignore polling error
      }
    },
    [onUnreadChange]
  );

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await loadChat(selectedPerson?.id);
    };
    void run();
    const timer = setInterval(() => void run(), 5000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [loadChat, selectedPerson?.id]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPerson || !text.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiver_id: selectedPerson.id,
          message: text.trim(),
        }),
      });
      if (res.ok) {
        setText("");
        await loadChat(selectedPerson.id);
      }
    } finally {
      setSending(false);
    }
  }

  const filteredPeople = people.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <MessageCircle className="w-5 h-5 text-[#0263b7]" />
          <h2 className="text-lg font-bold text-slate-900">Team Chat</h2>
        </div>
        <div className="text-xs text-slate-500">
          <span className="font-semibold text-slate-800">
            {currentUser.name}
          </span>{" "}
          • {currentUser.role}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[540px]">
        {/* Left People List */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm">People</h3>
            <p className="text-xs text-slate-500 mb-3">
              Chat with users in SafeCity TaskFlow
            </p>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search people..."
                className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredPeople.length === 0 ? (
              <p className="p-6 text-center text-xs text-slate-400">
                No team members found.
              </p>
            ) : (
              filteredPeople.map((person) => {
                const isSelected = selectedPerson?.id === person.id;
                const initials = person.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <button
                    key={person.id}
                    onClick={() => setSelectedPerson(person)}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-slate-50 transition cursor-pointer ${
                      isSelected ? "bg-blue-50/70" : ""
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#0263b7] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {person.name}
                        </p>
                        {person.unread_count > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#0263b7] text-white text-[10px] font-bold">
                            {person.unread_count}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">{person.role}</p>
                      {person.last_message && (
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {person.last_message}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Conversation Panel */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden">
          {!selectedPerson ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#0263b7]">
                Choose someone to chat with
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Your conversations are private between you and the selected
                team member.
              </p>
            </div>
          ) : (
            <>
              <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {selectedPerson.name}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedPerson.role} •{" "}
                    {selectedPerson.department || "Team"}
                  </p>
                </div>
              </div>

              <div className="flex-1 p-5 overflow-y-auto space-y-3 max-h-[400px] bg-slate-50/40">
                {messages.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 py-12">
                    No messages yet. Say hello to {selectedPerson.name}!
                  </p>
                ) : (
                  messages.map((m) => {
                    const isMine = m.sender_id === currentUser.id;
                    return (
                      <div
                        key={m.id}
                        className={`flex ${
                          isMine ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-2xs ${
                            isMine
                              ? "bg-[#0263b7] text-white rounded-br-xs"
                              : "bg-white border border-slate-200 text-slate-800 rounded-bl-xs"
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words">
                            {m.message}
                          </p>
                          <span
                            className={`text-[10px] block mt-1 ${
                              isMine ? "text-blue-100" : "text-slate-400"
                            }`}
                          >
                            {new Date(m.created_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2"
              >
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={`Message ${selectedPerson.name}...`}
                  className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7]"
                />
                <button
                  type="submit"
                  disabled={sending || !text.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0263b7] hover:bg-[#025197] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
