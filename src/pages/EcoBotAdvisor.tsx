import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Info } from 'lucide-react';
import { CalculationModal } from '../components/ui/CalculationModal';
import { initialBreakdown } from '../data/constants';
import { BreakdownItem } from '../components/ui/BreakdownItem';
import type { Message } from '../types';

export default function EcoBotAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: "Hello Alex. Transportation contributes 58% of your emissions. Switching two weekly trips to public transport could reduce your footprint by 22kg monthly." }
  ]);
  const [input, setInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', content: "I'm processing that information to update your sustainability goals..." }]);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-100px)] flex flex-col md:flex-row gap-gutter pb-10">
      {/* Left Panel: Emission Breakdown */}
      <div className="w-full md:w-1/4 flex flex-col gap-4">
        <div className="voxel-panel-wood p-md">
          <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">BREAKDOWN</h3>
          <div className="space-y-6">
            {initialBreakdown.map((item, idx) => (
              <BreakdownItem key={idx} title={item.title} percent={item.percent} color={item.color} />
            ))}
          </div>
        </div>
      </div>

      {/* Center: Chat Interface */}
      <div className="w-full md:w-1/2 flex flex-col bg-dark-bg/50 border-4 border-black p-4 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3 }}
            className="w-20 h-20 voxel-panel-wood rounded-full flex items-center justify-center border-4 border-primary"
          >
            <Bot className="w-10 h-10 text-primary" />
          </motion.div>
        </div>

        <div className="flex-1 overflow-y-auto mt-10 space-y-4 p-4">
          {messages.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`pixel-card max-w-[80%] p-4 ${msg.role === 'user' ? 'bg-primary-dark/40 border-primary' : 'bg-stone-light'}`}>
                <p className="font-body text-lg leading-tight">{msg.content}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask EcoBot..."
            className="flex-1 bg-dark-bg border-4 border-black p-3 font-body text-xl text-white outline-none focus:border-primary transition-colors"
          />
          <button onClick={handleSend} className="voxel-button voxel-button-primary px-6">
            <Send className="w-6 h-6 text-black" />
          </button>
        </div>
      </div>

      {/* Right Panel: Recommendations */}
      <div className="w-full md:w-1/4 flex flex-col gap-4">
        <div className="voxel-panel-wood p-md h-full">
          <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">RECOMMENDED</h3>
          <div className="space-y-4">
            <div className="pixel-card p-3 bg-black/20 hover:bg-black/40 transition-colors">
              <h4 className="font-pixel text-[10px] text-primary mb-2">PUBLIC TRANSIT</h4>
              <p className="text-xs text-white/60 mb-2">Impact: High</p>
              <div className="font-pixel text-[10px] text-primary">+22kg Savings</div>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full voxel-button p-4 flex items-center justify-center gap-2 hover:bg-black/20 focus:outline-none focus:ring-4 focus:ring-primary"
              aria-label="How we calculate emissions"
            >
              <Info className="w-5 h-5 text-blue-400" />
              <span className="font-pixel text-xs text-white">HOW WE CALCULATE</span>
            </button>
          </div>
        </div>
      </div>
      
      <CalculationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
