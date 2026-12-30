import { useState } from 'react'
import {
  MessageCircle, Users, Compass, Settings, Search,
  Plus, Send, Hash, MoreHorizontal, Phone, Video,
  Smile, Paperclip, Bell, Zap
} from 'lucide-react'
import './App.css'

const initialChats = [
  { name: 'Alex Morgan', message: 'See you later!', time: '14:32', avatar: 'A', color: '#8257e5', online: true },
  { name: 'Gaming Group', message: 'Jordan: anyone online?', time: '13:48', avatar: 'G', color: '#bd63e8', online: true },
  { name: 'Sarah Williams', message: 'That looks amazing', time: 'Yesterday', avatar: 'S', color: '#db719e', online: false },
  { name: 'Development Team', message: 'Project update posted', time: 'Yesterday', avatar: 'D', color: '#527ee8', online: false },
]

function App() {
  const [activeChat, setActiveChat] = useState('Alex Morgan')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { from: 'them', text: 'Hey! How are you doing?', time: '14:25' },
    { from: 'me', text: 'I am good! Working on something exciting.', time: '14:27' },
    { from: 'them', text: 'Oh nice, what are you building?', time: '14:29' },
    { from: 'me', text: 'Apex Chat. It is going to be amazing!', time: '14:30' },
    { from: 'them', text: 'See you later!', time: '14:32' },
  ])

  function sendMessage() {
    if (!message.trim()) return
    setMessages([...messages, { from: 'me', text: message.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])
    setMessage('')
  }

  const selected = initialChats.find(chat => chat.name === activeChat)

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon"><Zap size={23} fill="white" /></div>
          <span>APEX<span className="purple">CHAT</span></span>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav>
          <button className="nav-item active"><MessageCircle size={19}/> Messages</button>
          <button className="nav-item"><Users size={19}/> Friends</button>
          <button className="nav-item"><Compass size={19}/> Discover</button>
        </nav>

        <div className="section-heading">
          <span>DIRECT MESSAGES</span>
          <button className="icon-button"><Plus size={17}/></button>
        </div>

        <div className="chat-list">
          {initialChats.map(chat => (
            <button key={chat.name} className={`chat-item ${activeChat === chat.name ? 'selected' : ''}`} onClick={() => setActiveChat(chat.name)}>
              <div className="avatar" style={{ background: chat.color }}>{chat.avatar}
                {chat.online && <span className="online-dot"/>}
              </div>
              <div className="chat-info">
                <strong>{chat.name}</strong>
                <small>{chat.message}</small>
              </div>
              <span className="chat-time">{chat.time}</span>
            </button>
          ))}
        </div>

        <div className="profile">
          <div className="avatar profile-avatar">A<span className="online-dot"/></div>
          <div className="profile-info"><strong>Your Account</strong><small>Online</small></div>
          <button className="icon-button"><Settings size={19}/></button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="top-title"><MessageCircle size={21}/><strong>{activeChat}</strong><span className="status">{selected?.online ? 'Online' : 'Offline'}</span></div>
          <div className="top-actions">
            <button className="icon-button"><Phone size={19}/></button>
            <button className="icon-button"><Video size={20}/></button>
            <button className="icon-button"><Bell size={19}/></button>
            <button className="icon-button"><Search size={19}/></button>
            <button className="icon-button"><MoreHorizontal size={21}/></button>
          </div>
        </header>

        <div className="messages">
          <div className="welcome">
            <div className="welcome-icon"><Zap size={25}/></div>
            <h2>{activeChat}</h2>
            <p>This is the beginning of your conversation.</p>
          </div>

          {messages.map((item, index) => (
            <div key={index} className={`message-row ${item.from === 'me' ? 'mine' : ''}`}>
              {item.from === 'them' && <div className="avatar message-avatar" style={{ background: selected?.color }}>{selected?.avatar}</div>}
              <div className="message-content">
                <div className="message-meta">{item.from === 'me' ? 'You' : activeChat}<span>{item.time}</span></div>
                <div className="bubble">{item.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="composer-wrap">
          <div className="composer">
            <button className="icon-button"><Plus size={21}/></button>
            <button className="icon-button"><Paperclip size={19}/></button>
            <input value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder={`Message ${activeChat}...`} />
            <button className="icon-button"><Smile size={20}/></button>
            <button className="send-button" onClick={sendMessage}><Send size={18}/></button>
          </div>
          <p className="composer-hint">Your conversations, your space. Welcome to Apex Chat.</p>
        </div>
      </main>
    </div>
  )
}

export default App
