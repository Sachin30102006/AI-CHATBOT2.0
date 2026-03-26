import { Paperclip, Mic, Sparkles, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { IoIosSend } from 'react-icons/io';
import { toast } from 'sonner@2.0.3';
import { Message } from '../App';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

interface ChatAreaProps {
  messages: Message[];
  onSendMessage: (content: string) => void;
  currentView: string;
}

export function ChatArea({ messages, onSendMessage, currentView }: ChatAreaProps) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [micPermissionGranted, setMicPermissionGranted] = useState(false);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  const hasStarted = messages.length > 0;

  /* ---------------- SPEECH RECOGNITION ---------------- */
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;

      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((r: any) => r[0].transcript)
          .join('');
        setMessage(transcript);
      };

      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);

      recognitionRef.current = rec;
    }
  }, []);

  /* ---------------- SCROLL TO BOTTOM ---------------- */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /* ---------------- SEND MESSAGE ---------------- */
  const handleSend = () => {
    if (!message.trim() && attachedFiles.length === 0) return;

    let msg = message.trim();
    if (attachedFiles.length > 0) {
      msg += `\n\n📎 Attached: ${attachedFiles.map((f) => f.name).join(', ')}`;
    }

    onSendMessage(msg);
    setMessage('');
    setAttachedFiles([]);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 400);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setAttachedFiles((prev) => [...prev, ...files]);
      toast.success(`${files.length} file(s) attached`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  /* ---------------- REUSABLE INPUT RENDERER ---------------- */
  const renderChatInput = (transparent: boolean) => (
    <div className="relative bg-black border border-white/10 rounded-2xl p-4 flex items-center gap-3">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={isListening ? 'Listening…' : 'Ask Dr. RAGnarok…'}
        className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
      />

      <button
        onClick={() => fileInputRef.current?.click()}
        className="text-gray-400 hover:text-white"
      >
        <Paperclip size={20} />
      </button>

      <motion.button
        onClick={handleSend}
        disabled={!message.trim() && attachedFiles.length === 0}
        whileHover={{ scale: message.trim() ? 1.05 : 1 }}
        whileTap={{ scale: message.trim() ? 0.95 : 1 }}
        className={`p-2.5 rounded-xl ${
          message.trim()
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
            : 'bg-gray-700 text-gray-400 cursor-not-allowed'
        }`}
      >
        <IoIosSend size={18} />
      </motion.button>
    </div>
  );

  /* ---------------- RENDER ---------------- */
  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">

      {/* ----------- WELCOME SCREEN (CENTERED) ----------- */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-6"
          >
            <motion.h1
              className="text-[46px] text-center bg-gradient-to-r from-purple-400 
                via-purple-300 to-pink-400 bg-clip-text text-transparent"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7 }}
            >
              How can I help you today?
            </motion.h1>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-3xl px-4"
            >
              {/* Center input = opaque glassy style */}
              {renderChatInput(false)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------- CHAT MESSAGES AREA (SEPARATE CONTAINER) ----------- */}
      {hasStarted && (
        <div className="flex-1 px-8 py-6 overflow-y-auto pb-40">
          {/* pb-40 leaves enough space for the fixed input at bottom */}
          <div className="max-w-4xl mx-auto space-y-6">
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-2xl px-6 py-4 rounded-2xl ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-white/5 border border-white/10 text-gray-200 backdrop-blur-sm'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles size={16} className="text-purple-400" />
                        <span className="text-xs text-purple-400 font-bold">
                          Dr. RAGnarok
                        </span>
                      </div>
                    )}

                    <p className="whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <div className="text-gray-400 text-sm">Typing...</div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      )}

      {/* ----------- FIXED BOTTOM INPUT (SEPARATE CONTAINER) ----------- */}
      <AnimatePresence>
        {hasStarted && (
          <motion.div
            key="input-bottom"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0, y: 80 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-0 left-0 right-0 px-8 pb-6 pt-12 z-40"
            style={{
              background: 'linear-gradient(to top, rgb(0, 0, 0) 60%, rgba(0, 0, 0, 0) 100%)'
            }}
          >
            <div className="max-w-4xl mx-auto w-full">
              {/* Bottom input = fully transparent background */}
              {renderChatInput(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------- MIC PERMISSION POPUP ----------- */}
      <AlertDialog open={showPermissionDialog} onOpenChange={setShowPermissionDialog}>
        <AlertDialogContent className="bg-gray-900 border border-purple-500/20">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-white">
              <AlertCircle className="text-yellow-400" size={24} />
              Microphone Access Required
            </AlertDialogTitle>
          </AlertDialogHeader>
          <div className="text-gray-300 text-sm">
            Please allow microphone access in your browser settings.
          </div>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-gradient-to-r from-purple-500 to-pink-500">
              Got it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}