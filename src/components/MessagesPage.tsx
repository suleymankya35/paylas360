import { useState, useRef, useEffect } from 'react';
import { Send, ArrowLeft, MessageSquarePlus } from 'lucide-react';

interface ChatContact {
  id: string;
  name: string;
  initial: string;
  lastMessage: string;
  lastTime: string;
  online: boolean;
}

interface ChatMessage {
  id: string;
  text: string;
  sent: boolean;
  time: string;
}

export default function MessagesPage() {
  const [contacts] = useState<ChatContact[]>([]);
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, selectedContact]);

  const activeMessages = selectedContact ? chatMessages[selectedContact.id] || [] : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!messageInput.trim() || !selectedContact) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      text: messageInput.trim(),
      sent: true,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg],
    }));

    setMessageInput('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 md:pb-6">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 180px)', minHeight: '400px' }}>
        <div className="flex h-full">
          {/* Thread List */}
          <div className={`w-full md:w-80 border-r border-gray-100 flex flex-col ${selectedContact ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">💬 Mesajlar</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
              {contacts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <MessageSquarePlus className="text-gray-400" size={28} />
                  </div>
                  <h3 className="font-semibold text-gray-700 mb-1">Henüz mesaj yok</h3>
                  <p className="text-sm text-gray-400">
                    Bir eşya ilanından mesaj göndererek sohbet başlatabilirsiniz.
                  </p>
                </div>
              ) : (
                contacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`w-full text-left p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-50 ${
                      selectedContact?.id === contact.id ? 'bg-emerald-50' : ''
                    }`}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-lg">
                        {contact.initial}
                      </div>
                      {contact.online && (
                        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline">
                        <p className="font-semibold text-gray-900 text-sm">{contact.name}</p>
                        <span className="text-xs text-gray-400">{contact.lastTime}</span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`flex-1 flex flex-col ${selectedContact ? 'flex' : 'hidden md:flex'}`}>
            {selectedContact ? (
              <>
                {/* Chat header */}
                <div className="flex items-center gap-3 p-4 border-b border-gray-100">
                  <button
                    onClick={() => setSelectedContact(null)}
                    className="md:hidden p-1 text-gray-500 hover:text-gray-700"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold">
                    {selectedContact.initial}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{selectedContact.name}</p>
                    <p className="text-xs text-emerald-500">
                      {selectedContact.online ? 'Çevrimiçi' : 'Çevrimdışı'}
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
                  {activeMessages.length === 0 && (
                    <div className="flex items-center justify-center h-full text-center">
                      <div>
                        <span className="text-4xl block mb-2">👋</span>
                        <p className="text-sm text-gray-400">Sohbete başlayın!</p>
                      </div>
                    </div>
                  )}
                  {activeMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                          msg.sent
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-br-md'
                            : 'bg-white border border-gray-100 text-gray-800 rounded-bl-md shadow-sm'
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sent ? 'text-emerald-100' : 'text-gray-400'}`}>
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="p-4 border-t border-gray-100 bg-white">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Mesajınızı yazın..."
                      className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                      autoComplete="off"
                    />
                    <button
                      type="submit"
                      disabled={!messageInput.trim()}
                      className="p-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <span className="text-6xl mb-4 block">💬</span>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">Mesajlarınız</h3>
                  <p className="text-gray-400 text-sm max-w-xs">
                    {contacts.length === 0
                      ? 'Bir eşya ilanından mesaj göndererek ilk sohbetinizi başlatın.'
                      : 'Sohbet başlatmak için bir kişi seçin'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
