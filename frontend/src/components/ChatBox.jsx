import { useEffect, useRef, useState } from "react";
import { Actions } from "../Action";
import { Avatar, Button, Input } from "@nextui-org/react";
import { LuSendHorizonal } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { PiChatFill } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";

const ChatBox = ({
  socketRef,
  socketReady,
  roomId,
  username,
  isOpen,
  onClose,
  onUnreadChange,
}) => {
  const [messages, setMessages] = useState([]);
  const [toSendMessage, setToSendMessage] = useState("");
  const messagesEndRef = useRef(null);
  const isOpenRef = useRef(isOpen);

  useEffect(() => {
    isOpenRef.current = isOpen;
    if (isOpen) {
      onUnreadChange?.(0);
    }
  }, [isOpen, onUnreadChange]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    const handleChatMessage = (message) => {
      const incoming = {
        ...message,
        time:
          message.time ||
          new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
      };
      setMessages((prev) => [...prev, incoming]);
      if (!isOpenRef.current) {
        onUnreadChange?.((prev) => prev + 1);
      }
    };

    socket.on(Actions.CHAT, handleChatMessage);
    return () => {
      socket.off(Actions.CHAT, handleChatMessage);
    };
  }, [socketRef, socketReady, onUnreadChange]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendChat = (e) => {
    e.preventDefault();
    const trimmed = toSendMessage.trim();
    if (!trimmed || !socketRef.current) return;

    const outgoing = {
      roomId,
      message: trimmed,
      username,
    };

    socketRef.current.emit(Actions.SEND_CHAT, outgoing);
    setMessages((prev) => [
      ...prev,
      {
        message: trimmed,
        username,
        isSelf: true,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setToSendMessage("");
  };

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 340, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="shrink-0 overflow-hidden self-stretch"
        >
          <div className="relative w-[340px] h-full min-h-[420px]">
            <div className="absolute inset-0 border-1 border-zinc-600 rounded-xl bg-neutral-900 flex flex-col overflow-hidden">
            <div className="px-4 py-3 border-b border-zinc-700 flex items-center justify-between bg-neutral-900/90">
              <div className="flex items-center gap-2">
                <PiChatFill className="text-secondary" size={20} />
                <h2 className="font-semibold text-base text-white">Room Chat</h2>
              </div>
              <Button
                isIconOnly
                size="sm"
                variant="light"
                aria-label="Close chat"
                onPress={onClose}
              >
                <IoClose size={18} />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
              {messages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-zinc-500 px-4">
                  <PiChatFill size={32} className="mb-2 opacity-40" />
                  <p className="text-sm font-medium text-zinc-400">
                    No messages yet
                  </p>
                  <p className="text-xs mt-1">
                    Send a message to start chatting with everyone in the room.
                  </p>
                </div>
              ) : (
                messages.map((msg, index) => {
                  const isSelf = msg.isSelf || msg.username === username;
                  return (
                    <div
                      key={index}
                      className={`flex gap-2 ${
                        isSelf ? "flex-row-reverse" : "flex-row"
                      }`}
                    >
                      <Avatar
                        size="sm"
                        name={msg.username?.charAt(0)?.toUpperCase() || "?"}
                        className="shrink-0 mt-1"
                      />
                      <div
                        className={`flex flex-col max-w-[78%] ${
                          isSelf ? "items-end" : "items-start"
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-0.5 px-1">
                          <span className="text-xs font-medium text-zinc-400">
                            {isSelf ? "You" : msg.username}
                          </span>
                          {msg.time && (
                            <span className="text-[10px] text-zinc-500">
                              {msg.time}
                            </span>
                          )}
                        </div>
                        <div
                          className={`px-3 py-2 rounded-2xl text-sm break-words ${
                            isSelf
                              ? "bg-secondary/30 border border-secondary/50 text-white rounded-tr-sm"
                              : "bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-tl-sm"
                          }`}
                        >
                          {msg.message}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSendChat}
              className="p-2.5 border-t border-zinc-700 bg-neutral-900"
            >
              <Input
                type="text"
                variant="faded"
                placeholder="Type a message..."
                onValueChange={setToSendMessage}
                value={toSendMessage}
                size="md"
                className="text-white"
                endContent={
                  <Button
                    type="submit"
                    isIconOnly
                    size="sm"
                    color="secondary"
                    variant="flat"
                    isDisabled={!toSendMessage.trim()}
                    aria-label="Send message"
                  >
                    <LuSendHorizonal size={16} />
                  </Button>
                }
              />
            </form>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default ChatBox;
