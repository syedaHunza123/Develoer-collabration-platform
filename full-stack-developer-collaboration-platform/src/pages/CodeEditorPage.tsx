import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Users,
  MessageSquare,
  ChevronLeft,
  Send,
  Copy,
  Check,
  Terminal,
  Maximize2,
  Minimize2,
  Download,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { languageOptions } from '@/data/mockData';
import { formatDistanceToNow } from 'date-fns';

// Simple syntax highlighter
function highlightCode(code: string, language: string): string {
  const keywords: Record<string, string[]> = {
    typescript: ['import', 'from', 'export', 'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'async', 'await', 'class', 'interface', 'type', 'extends', 'implements', 'new', 'this', 'try', 'catch', 'throw'],
    javascript: ['import', 'from', 'export', 'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'async', 'await', 'class', 'new', 'this', 'try', 'catch'],
    python: ['import', 'from', 'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'class', 'try', 'except', 'raise', 'with', 'as', 'lambda', 'yield'],
    go: ['package', 'import', 'func', 'return', 'if', 'else', 'for', 'range', 'type', 'struct', 'interface', 'var', 'const', 'defer', 'go'],
    rust: ['fn', 'let', 'mut', 'return', 'if', 'else', 'match', 'impl', 'struct', 'enum', 'use', 'mod', 'pub', 'crate'],
    java: ['import', 'public', 'private', 'class', 'interface', 'extends', 'implements', 'return', 'if', 'else', 'for', 'while', 'new', 'this', 'try', 'catch'],
    cpp: ['include', 'using', 'namespace', 'class', 'struct', 'public', 'private', 'return', 'if', 'else', 'for', 'while', 'new', 'delete', 'try', 'catch'],
  };

  const langKeywords = keywords[language] || keywords.typescript;
  const keywordRegex = new RegExp(`\\b(${langKeywords.join('|')})\\b`, 'g');
  const stringRegex = /(['"`])(?:(?!\1)[^\\]|\\.)*\1/g;
  const commentRegex = language === 'python' ? /#.*/g : /\/\/.*|\/\*[\s\S]*?\*\//g;
  const numberRegex = /\b\d+\.?\d*\b/g;
  const functionRegex = /\b([a-zA-Z_]\w*)\s*(?=\()/g;

  let highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Comments first
  highlighted = highlighted.replace(commentRegex, (m) => `<span class="syntax-comment">${m}</span>`);
  // Strings
  highlighted = highlighted.replace(stringRegex, (m) => `<span class="syntax-string">${m}</span>`);
  // Keywords
  highlighted = highlighted.replace(keywordRegex, (m) => `<span class="syntax-keyword">${m}</span>`);
  // Numbers
  highlighted = highlighted.replace(numberRegex, (m) => `<span class="syntax-number">${m}</span>`);
  // Functions
  highlighted = highlighted.replace(functionRegex, (m) => `<span class="syntax-function">${m}</span>`);

  return highlighted;
}

export default function CodeEditorPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { rooms, currentUser, users, messages, sendMessage, updateRoomCode, setActiveRoom } = useStore();
  const room = rooms.find((r) => r.id === roomId);

  const [code, setCode] = useState(room?.code || '');
  const [showChat, setShowChat] = useState(true);
  const [showConsole, setShowConsole] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [simulatedCursors, setSimulatedCursors] = useState<{ id: string; name: string; color: string; line: number }[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (room) {
      setCode(room.code);
      setActiveRoom(room.id);
      // Simulate other users' cursors
      const otherMembers = room.members.filter((m) => m !== currentUser?.id);
      const cursors = otherMembers.slice(0, 2).map((memberId, i) => {
        const member = users.find((u) => u.id === memberId);
        return {
          id: memberId,
          name: member?.name || 'User',
          color: i === 0 ? '#a371f7' : '#3fb950',
          line: Math.floor(Math.random() * 10) + 3,
        };
      });
      setSimulatedCursors(cursors);
    }
    return () => setActiveRoom(null);
  }, [room, currentUser, users, setActiveRoom]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Simulate cursor movement
  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedCursors((prev) =>
        prev.map((c) => ({
          ...c,
          line: Math.max(3, Math.min(20, c.line + (Math.random() > 0.5 ? 1 : -1))),
        }))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCodeChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newCode = e.target.value;
      setCode(newCode);
      if (roomId) {
        updateRoomCode(roomId, newCode);
      }
    },
    [roomId, updateRoomCode]
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || !roomId) return;
    sendMessage(roomId, chatMessage);
    setChatMessage('');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setShowConsole(true);
    setConsoleOutput(['> Compiling...', '> Running...']);
    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        `> ${room?.language === 'typescript' ? 'Server running on port 3000' : room?.language === 'python' ? 'Model accuracy: 0.9423' : room?.language === 'go' ? 'Server starting on :8080' : 'Execution complete'}`,
        `> Process exited with code 0`,
      ]);
      setIsRunning(false);
    }, 1500);
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${room?.name || 'code'}.${room?.language === 'typescript' ? 'ts' : room?.language || 'txt'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!room) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Terminal className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <p className="text-text-secondary">Room not found</p>
          <button
            onClick={() => navigate('/rooms')}
            className="mt-4 text-accent-blue hover:underline"
          >
            Back to Rooms
          </button>
        </div>
      </div>
    );
  }

  const roomMessages = messages.filter((m) => m.roomId === roomId);
  const langColor = languageOptions.find((l) => l.value === room.language)?.color || '#58a6ff';

  const lines = code.split('\n');
  const highlightedLines = highlightCode(code, room.language).split('\n');

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-bg-secondary border-b border-border-default">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/rooms')}
            className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-semibold">{room.name}</h2>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <span
                className="px-1.5 py-0.5 rounded"
                style={{ backgroundColor: `${langColor}20`, color: langColor }}
              >
                {room.language}
              </span>
              <span>{room.members.length} members</span>
              <span>Last active {formatDistanceToNow(new Date(room.lastActive), { addSuffix: true })}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-green/10 text-accent-green hover:bg-accent-green/20 transition-colors text-sm font-medium disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            {isRunning ? 'Running...' : 'Run'}
          </button>
          <button
            onClick={handleCopyCode}
            className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
            title="Copy code"
          >
            {copied ? <Check className="w-4 h-4 text-accent-green" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
            title="Download"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowChat(!showChat)}
            className={`p-1.5 rounded-lg transition-colors ${showChat ? 'bg-accent-blue/10 text-accent-blue' : 'hover:bg-bg-tertiary text-text-muted'}`}
            title="Toggle chat"
          >
            <MessageSquare className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted hover:text-text-primary transition-colors"
            title="Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Active Users Bar */}
      <div className="flex items-center gap-3 px-4 py-2 bg-bg-primary border-b border-border-default">
        <Users className="w-4 h-4 text-text-muted" />
        <div className="flex items-center gap-2">
          {room.members.map((memberId) => {
            const member = users.find((u) => u.id === memberId);
            return (
              <div key={memberId} className="flex items-center gap-1.5">
                <img
                  src={member?.avatar}
                  alt={member?.name}
                  className="w-6 h-6 rounded-full border-2 border-bg-primary"
                  title={member?.name}
                />
                <span className="text-xs text-text-secondary">{member?.name.split(' ')[0]}</span>
                <div className={`w-2 h-2 rounded-full ${member?.status === 'online' ? 'bg-accent-green' : 'bg-text-muted'}`} />
              </div>
            );
          })}
        </div>
        {simulatedCursors.map((cursor) => (
          <motion.div
            key={cursor.id}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-xs px-2 py-0.5 rounded"
            style={{ backgroundColor: `${cursor.color}20`, color: cursor.color }}
          >
            {cursor.name} is typing...
          </motion.div>
        ))}
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex min-h-0">
        {/* Code Editor */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 relative overflow-auto bg-bg-primary">
            <div className="flex min-h-full">
              {/* Line Numbers */}
              <div className="flex-shrink-0 py-4 pl-4 pr-2 bg-bg-primary select-none">
                {lines.map((_, i) => (
                  <div key={i} className="line-numbers relative">
                    {i + 1}
                    {simulatedCursors.map(
                      (cursor) =>
                        cursor.line === i + 1 && (
                          <motion.div
                            key={cursor.id}
                            layoutId={cursor.id}
                            className="absolute -left-1 top-0 w-0.5 h-full"
                            style={{ backgroundColor: cursor.color }}
                          />
                        )
                    )}
                  </div>
                ))}
              </div>
              {/* Code Area */}
              <div className="flex-1 relative py-4 pr-4">
                <pre className="code-editor absolute inset-0 py-4 pr-4 pointer-events-none whitespace-pre-wrap">
                  <code dangerouslySetInnerHTML={{ __html: highlightedLines.join('\n') }} />
                </pre>
                <textarea
                  ref={textareaRef}
                  value={code}
                  onChange={handleCodeChange}
                  className="code-editor absolute inset-0 w-full h-full bg-transparent text-transparent caret-white resize-none outline-none py-4 pr-4"
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  autoCorrect="off"
                />
              </div>
            </div>
          </div>

          {/* Console */}
          <AnimatePresence>
            {showConsole && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 180 }}
                exit={{ height: 0 }}
                className="border-t border-border-default bg-bg-secondary overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-2 border-b border-border-default">
                  <span className="text-sm font-medium flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-text-muted" />
                    Console
                  </span>
                  <button
                    onClick={() => setShowConsole(false)}
                    className="p-1 rounded hover:bg-bg-tertiary text-text-muted"
                  >
                    <ChevronLeft className="w-4 h-4 rotate-90" />
                  </button>
                </div>
                <div className="p-4 font-mono text-sm space-y-1 overflow-auto h-[140px]">
                  {consoleOutput.map((line, i) => (
                    <div key={i} className={line.includes('error') ? 'text-accent-red' : line.includes('complete') || line.includes('running') ? 'text-accent-green' : 'text-text-secondary'}>
                      {line}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Chat Panel */}
        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 320, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="border-l border-border-default bg-bg-secondary flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-border-default">
                <h3 className="font-medium flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-accent-blue" />
                  Room Chat
                </h3>
                <span className="text-xs text-text-muted">{roomMessages.length} messages</span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {roomMessages.map((msg) => {
                  const user = users.find((u) => u.id === msg.userId);
                  const isMe = msg.userId === currentUser?.id;
                  return (
                    <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
                      <img src={user?.avatar} alt="" className="w-7 h-7 rounded-full flex-shrink-0" />
                      <div className={`max-w-[80%] ${isMe ? 'items-end' : ''}`}>
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-medium">{isMe ? 'You' : user?.name}</span>
                          <span className="text-xs text-text-muted">
                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: false })}
                          </span>
                        </div>
                        <div
                          className={`px-3 py-2 rounded-lg text-sm ${
                            isMe
                              ? 'bg-accent-blue text-white'
                              : 'bg-bg-tertiary text-text-primary'
                          }`}
                        >
                          {msg.content}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="p-3 border-t border-border-default">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2 rounded-lg bg-bg-primary border border-border-default focus:border-accent-blue focus:ring-1 focus:ring-accent-blue outline-none transition-all text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!chatMessage.trim()}
                    className="p-2 rounded-lg bg-accent-blue text-white hover:bg-accent-blue/90 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
