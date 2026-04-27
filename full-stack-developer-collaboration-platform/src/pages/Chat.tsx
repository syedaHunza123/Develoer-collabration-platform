import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Search,
  Send,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Smile,
  CheckCheck,
  Circle,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

export default function Chat() {
  const { rooms, currentUser, users, messages, sendMessage } = useStore();
  const [selectedRoom, setSelectedRoom] = useState(rooms[0]?.id || '');
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedRoomData = rooms.find((r) => r.id === selectedRoom);
  const roomMessages = messages.filter((m) => m.roomId === selectedRoom);

  const filteredRooms = rooms.filter(
    (r) =>
      r.members.includes(currentUser?.id || '') &&
      (r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedRoom) return;
    sendMessage(selectedRoom, messageInput);
    setMessageInput('');
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-border-default bg-bg-secondary flex flex-col">
        <div className="p-4 border-b border-border-default">
          <h2 className="text-lg font-bold mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredRooms.map((room) => {
            const lastMsg = messages.filter((m) => m.roomId === room.id).slice(-1)[0];
            const unreadCount = messages.filter((m) => m.roomId === room.id && m.userId !== currentUser?.id).length;
            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoom(room.id)}
                className={`w-full flex items-start gap-3 p-4 text-left transition-colors ${
                  selectedRoom === room.id ? 'bg-accent-blue/10 border-l-2 border-accent-blue' : 'hover:bg-bg-tertiary/50'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-accent-blue" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium truncate">{room.name}</h3>
                    {lastMsg && (
                      <span className="text-xs text-text-muted flex-shrink-0">
                        {formatDistanceToNow(new Date(lastMsg.timestamp), { addSuffix: false })}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary truncate">
                    {lastMsg
                      ? `${users.find((u) => u.id === lastMsg.userId)?.name.split(' ')[0]}: ${lastMsg.content}`
                      : room.description}
                  </p>
                </div>
                {unreadCount > 0 && (
                  <span className="w-5 h-5 bg-accent-blue rounded-full text-xs flex items-center justify-center text-white font-bold flex-shrink-0">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedRoomData ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-border-default bg-bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-accent-blue" />
                </div>
                <div>
                  <h3 className="font-semibold">{selectedRoomData.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    {selectedRoomData.members.map((memberId) => {
                      const member = users.find((u) => u.id === memberId);
                      return (
                        <span key={memberId} className="flex items-center gap-1">
                          <Circle className={`w-2 h-2 ${member?.status === 'online' ? 'text-accent-green fill-accent-green' : 'text-text-muted'}`} />
                          {member?.name.split(' ')[0]}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <Video className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {roomMessages.map((msg, i) => {
                const user = users.find((u) => u.id === msg.userId);
                const isMe = msg.userId === currentUser?.id;
                const showAvatar = i === 0 || roomMessages[i - 1].userId !== msg.userId;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}
                  >
                    {showAvatar ? (
                      <img src={user?.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
                    ) : (
                      <div className="w-8 flex-shrink-0" />
                    )}
                    <div className={`max-w-[70%] ${isMe ? 'items-end' : ''}`}>
                      {showAvatar && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium">{isMe ? 'You' : user?.name}</span>
                          <span className="text-xs text-text-muted">
                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                          </span>
                        </div>
                      )}
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm ${
                          isMe
                            ? 'bg-accent-blue text-white rounded-tr-sm'
                            : 'bg-bg-tertiary text-text-primary rounded-tl-sm'
                        }`}
                      >
                        {msg.content}
                      </div>
                      {isMe && (
                        <div className="flex justify-end mt-1">
                          <CheckCheck className="w-3 h-3 text-accent-blue" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
              {roomMessages.length === 0 && (
                <div className="text-center py-16 text-text-secondary">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 text-text-muted" />
                  <p>No messages yet. Start the conversation!</p>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-border-default">
              <div className="flex items-center gap-2">
                <button type="button" className="p-2 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <Paperclip className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
                />
                <button type="button" className="p-2 rounded-lg hover:bg-bg-tertiary text-text-muted">
                  <Smile className="w-5 h-5" />
                </button>
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="p-2.5 rounded-lg bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-text-muted mx-auto mb-4" />
              <p className="text-text-secondary">Select a room to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
