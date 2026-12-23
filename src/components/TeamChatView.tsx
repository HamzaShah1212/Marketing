"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Download,
  FileText,
  MessageCircle,
  Paperclip,
  Search,
  Send,
  X,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { formatFileSize } from "./badges";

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
  attachment_name: string | null;
  attachment_mime: string | null;
  attachment_size: number;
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
  const [loadedPersonId, setLoadedPersonId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [previewImg, setPreviewImg] = useState<{
    url: string;
    name: string;
  } | null>(null);
  const lastMsgIdRef = useRef<number | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const shouldAutoScrollRef = useRef(true);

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
          const msgs: ChatMessage[] = data.messages || [];
          const latest = msgs[msgs.length - 1];
          if (
            latest &&
            lastMsgIdRef.current !== null &&
            latest.id > lastMsgIdRef.current &&
            latest.sender_id !== currentUser.id
          ) {
            try {
              const audio = new Audio("/notification.wav");
              audio.volume = 0.85;
              void audio.play().catch(() => {});
            } catch {
              // ignore
            }
            if (
              typeof window !== "undefined" &&
              "Notification" in window &&
              window.Notification.permission === "granted"
            ) {
              try {
                new window.Notification("New Chat Message", {
                  body: latest.message,
                });
              } catch {
                // ignore
              }
            }
          }
          lastMsgIdRef.current = latest ? latest.id : 0;
          setMessages(msgs);
          setLoadedPersonId(withId);
        }
      } catch {
        // ignore polling error
      }
    },
    [currentUser.id, onUnreadChange]
  );

  useEffect(() => {
    shouldAutoScrollRef.current = true;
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

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container || !selectedPerson || loadedPersonId !== selectedPerson.id || messages.length === 0) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    if (shouldAutoScrollRef.current || distanceFromBottom < 120) {
      container.scrollTop = container.scrollHeight;
      shouldAutoScrollRef.current = false;
    }
  }, [messages, loadedPersonId, selectedPerson?.id]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedPerson || (!text.trim() && !selectedFile) || sending) return;
    setSending(true);
    try {
      let res: Response;
      if (selectedFile) {
        const fd = new FormData();
        fd.append("receiver_id", String(selectedPerson.id));
        fd.append("message", text.trim());
        fd.append("file", selectedFile);
        res = await fetch("/api/chat", {
          method: "POST",
          body: fd,
        });
      } else {
        res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            receiver_id: selectedPerson.id,
            message: text.trim(),
          }),
        });
      }
      if (res.ok) {
        setText("");
        setSelectedFile(null);
        shouldAutoScrollRef.current = true;
        await loadChat(selectedPerson.id);
      }
    } finally {
      setSending(false);
    }
  }

  function messageDate(createdAt: string) {
    return createdAt.slice(0, 10);
  }

  function isImageAttachment(m: ChatMessage) {
    return (
      Boolean(m.attachment_mime?.startsWith("image/")) ||
      /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(m.attachment_name || "")
    );
  }

  function formatDateSeparator(dateStr: string) {
    const d = new Date(`${dateStr}T00:00:00`);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return "Today";
    if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
    return new Intl.DateTimeFormat("en-PK", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:h-[calc(100vh-180px)] lg:min-h-[540px]">
        {/* Left People List */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden min-h-[320px] max-h-[420px] lg:max-h-none lg:h-full lg:min-h-0">
          <div className="p-4 border-b border-slate-200">
            <h3 className="font-bold text-slate-900 text-sm">People</h3>
            <p className="text-xs text-slate-500 mb-3">
              Chat and share files with your team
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
                    onClick={() => {
                      lastMsgIdRef.current = null;
                      setSelectedPerson(person);
                    }}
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
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 flex flex-col overflow-hidden min-h-[460px] lg:h-full lg:min-h-0">
          {!selectedPerson ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#0263b7]">
                Choose someone to chat with
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Your conversations and shared files are private between you and
                the selected team member.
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

              <div
                ref={messagesContainerRef}
                className="flex-1 min-h-0 p-5 overflow-y-auto space-y-3 bg-slate-50/40"
              >
                {messages.length === 0 ? (
                  <p className="text-center text-xs text-slate-400 py-12">
                    No messages yet. Say hello to {selectedPerson.name}!
                  </p>
                ) : (
                  messages.map((m, index) => {
                    const isMine = m.sender_id === currentUser.id;
                    const hasFile = Boolean(m.attachment_name);
                    const isImg = hasFile && isImageAttachment(m);
                    const inlineUrl = `/api/chat/files/${m.id}?inline=1`;
                    const downloadUrl = `/api/chat/files/${m.id}`;
                    const curDate = messageDate(m.created_at);
                    const prevDate = index > 0 ? messageDate(messages[index - 1].created_at) : null;
                    const showDateHeader = index === 0 || curDate !== prevDate;

                    return (
                      <div key={m.id} className="space-y-3">
                        {showDateHeader && (
                          <div className="flex justify-center my-2">
                            <span className="px-3 py-1 rounded-full bg-slate-200/80 text-slate-600 text-[10px] font-bold shadow-2xs">
                              {formatDateSeparator(curDate)}
                            </span>
                          </div>
                        )}
                        <div
                          className={`flex ${
                            isMine ? "justify-end" : "justify-start"
                          }`}
                        >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-2xs space-y-2 ${
                            isMine
                              ? "bg-[#0263b7] text-white rounded-br-xs"
                              : "bg-white border border-slate-200 text-slate-800 rounded-bl-xs"
                          }`}
                        >
                          {hasFile && isImg && (
                            <div className="space-y-1.5">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={inlineUrl}
                                alt={m.attachment_name || "Attachment"}
                                onClick={() =>
                                  setPreviewImg({
                                    url: inlineUrl,
                                    name: m.attachment_name || "Image",
                                  })
                                }
                                className="max-h-48 rounded-lg object-cover cursor-pointer bg-white/90"
                              />
                              <a
                                href={downloadUrl}
                                className={`inline-flex items-center gap-1 text-[11px] font-semibold underline ${
                                  isMine ? "text-blue-100" : "text-[#0263b7]"
                                }`}
                              >
                                <Download className="w-3 h-3" />
                                {m.attachment_name}
                              </a>
                            </div>
                          )}

                          {hasFile && !isImg && (
                            <a
                              href={downloadUrl}
                              className={`flex items-center gap-2.5 p-2 rounded-lg border text-xs ${
                                isMine
                                  ? "bg-white/10 border-white/20 text-white hover:bg-white/20"
                                  : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                              }`}
                            >
                              <FileText className="w-4 h-4 shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="font-semibold truncate">
                                  {m.attachment_name}
                                </p>
                                <p className="text-[10px] opacity-80">
                                  {formatFileSize(m.attachment_size)} • Click to
                                  download
                                </p>
                              </div>
                              <Download className="w-4 h-4 shrink-0" />
                            </a>
                          )}

                          {m.message &&
                            !m.message.startsWith("[Shared File]") && (
                              <p className="whitespace-pre-wrap break-words">
                                {m.message}
                              </p>
                            )}

                          <span
                            className={`text-[10px] block ${
                              isMine ? "text-blue-100" : "text-slate-400"
                            }`}
                          >
                            {new Intl.DateTimeFormat("en-PK", {
                              timeZone: "Asia/Karachi",
                              hour: "2-digit",
                              minute: "2-digit",
                            }).format(new Date(m.created_at))}
                          </span>
                        </div>
                      </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form
                onSubmit={handleSend}
                className="p-3.5 border-t border-slate-200 bg-white space-y-2"
              >
                {selectedFile && (
                  <div className="flex items-center justify-between bg-blue-50 border border-blue-200 text-[#0263b7] px-3 py-1.5 rounded-lg text-xs">
                    <span className="truncate font-semibold">
                      Attached: {selectedFile.name} (
                      {formatFileSize(selectedFile.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedFile(null)}
                      className="text-slate-500 hover:text-rose-600 ml-2 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <label
                    title="Attach File"
                    className="p-2.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer shrink-0"
                  >
                    <Paperclip className="w-4 h-4" />
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0] || null;
                        setSelectedFile(f);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                        e.preventDefault();
                        const syntheticEvent = { preventDefault: () => {} } as React.FormEvent;
                        void handleSend(syntheticEvent);
                      }
                    }}
                    rows={1}
                    placeholder={`Message ${selectedPerson.name}... (Press Enter for new line)`}
                    className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0263b7] resize-none min-h-[42px] max-h-32"
                  />
                  <button
                    type="submit"
                    disabled={sending || (!text.trim() && !selectedFile)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0263b7] hover:bg-[#025197] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Send
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>

      {previewImg && (
        <div
          onClick={() => setPreviewImg(null)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
              <span className="text-sm font-bold text-slate-900 truncate">
                {previewImg.name}
              </span>
              <button
                onClick={() => setPreviewImg(null)}
                className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-100 flex items-center justify-center overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewImg.url}
                alt={previewImg.name}
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
