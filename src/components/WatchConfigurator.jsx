import React, { useState, Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, MeshReflectorMaterial, Text } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, MessageSquare, Send, Zap, Shield, Sparkles } from 'lucide-react'

// --- 3D Components ---

const WatchModel = ({ config }) => {
    const group = useRef()

    // Subtle rotation
    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
        }
    })

    return (
        <group ref={group} dispose={null}>
            {/* Case / Body */}
            <mesh position={[0, 0, 0]}>
                <cylinderGeometry args={[1.5, 1.5, 0.4, 64]} />
                <meshStandardMaterial
                    color={config.case === 'gunmetal' ? '#1a1a1a' : config.case === 'gold' ? '#c5a059' : '#e5e7eb'}
                    metalness={0.9}
                    roughness={0.1}
                />
            </mesh>

            {/* Bezel */}
            <mesh position={[0, 0.2, 0]}>
                <torusGeometry args={[1.5, 0.05, 16, 100]} rotation={[Math.PI / 2, 0, 0]} />
                <meshStandardMaterial color={config.bezel === 'accent' ? '#FF2D00' : '#333333'} metalness={1} roughness={0} />
            </mesh>

            {/* Dial / Face */}
            <mesh position={[0, 0.18, 0]}>
                <cylinderGeometry args={[1.4, 1.4, 0.02, 64]} />
                <meshStandardMaterial
                    color={config.dial === 'black' ? '#000000' : config.dial === 'blue' ? '#0a1d37' : '#ffffff'}
                    metalness={0.2}
                    roughness={0.5}
                />
            </mesh>

            {/* Hands */}
            <group position={[0, 0.2, 0]}>
                {/* Hour */}
                <mesh rotation={[0, -Math.PI / 4, 0]}>
                    <boxGeometry args={[1, 0.02, 0.05]} />
                    <meshStandardMaterial color="white" emissive="white" emissiveIntensity={0.5} />
                </mesh>
                {/* Minute */}
                <mesh rotation={[0, Math.PI / 6, 0]} position={[0.2, 0, 0]}>
                    <boxGeometry args={[1.2, 0.02, 0.03]} />
                    <meshStandardMaterial color="#FF2D00" emissive="#FF2D00" emissiveIntensity={0.8} />
                </mesh>
            </group>

            {/* Strap - Left */}
            <mesh position={[-2.3, 0, 0]}>
                <boxGeometry args={[2, 0.1, 1.2]} />
                <meshStandardMaterial color={config.strap === 'leather' ? '#3d2b1f' : '#111111'} roughness={1} />
            </mesh>
            {/* Strap - Right */}
            <mesh position={[2.3, 0, 0]}>
                <boxGeometry args={[2, 0.1, 1.2]} />
                <meshStandardMaterial color={config.strap === 'leather' ? '#3d2b1f' : '#111111'} roughness={1} />
            </mesh>

            <ContactShadows opacity={0.5} scale={10} blur={24} far={10} />
        </group>
    )
}

// --- UI Components ---

const WatchConfigurator = ({ onBack }) => {
    const [config, setConfig] = useState({
        case: 'gunmetal',
        dial: 'black',
        strap: 'rubber',
        bezel: 'default'
    })

    const [messages, setMessages] = useState([
        { role: 'ai', text: "Welcome to Chronos Elite. I see you've selected the Gunmetal configuration. It's our most aggressive look—built for those who dominate. How can I help you customize your legacy?" }
    ])
    const [input, setInput] = useState('')

    const handleSend = () => {
        if (!input.trim()) return
        const newMessages = [...messages, { role: 'user', text: input }]
        setMessages(newMessages)
        setInput('')

        // Simple AI simulation (OaaS)
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'ai',
                text: "Exquisite choice. That modification would increase the perceived value by 12%. I can authorize a complimentary premium leather strap if we finalize this configuration today. Shall I secure your spot?"
            }])
        }, 1000)
    }

    return (
        <div className="flex flex-col lg:flex-row h-[calc(100vh-80px)] overflow-hidden">
            {/* Back Button */}
            <button
                onClick={onBack}
                className="absolute top-24 left-6 z-40 bg-white/5 hover:bg-accent hover:text-white p-2 rounded-full transition-all border border-white/10"
            >
                <ChevronLeft size={20} />
            </button>

            {/* 3D Visualizer */}
            <div className="flex-grow relative bg-primary">
                <Canvas shadow={true} gl={{ antialias: true }}>
                    <PerspectiveCamera makeDefault position={[0, 5, 8]} fov={35} />
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#FF2D00" />

                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                            <WatchModel config={config} />
                        </Float>
                        <Environment preset="city" />
                    </Suspense>

                    <OrbitControls enableZoom={true} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={0} />

                    <gridHelper args={[100, 100, '#111', '#050505']} position={[0, -2, 0]} />
                </Canvas>

                {/* Dynamic Badge */}
                <div className="absolute bottom-8 left-8 flex items-center gap-4 glass-morphism p-4 rounded-xl border-accent/20">
                    <div className="text-accent font-header text-4xl font-black italic">ELITE</div>
                    <div className="h-8 w-[1px] bg-white/10"></div>
                    <div>
                        <div className="text-[10px] text-muted uppercase tracking-widest font-header">Probability Score</div>
                        <div className="text-xl font-bold flex items-center gap-2">
                            <Zap size={16} className="text-accent" fill="#FF2D00" />
                            94.2%
                        </div>
                    </div>
                </div>
            </div>

            {/* Configuration & AI Panel */}
            <div className="w-full lg:w-[450px] bg-secondary border-l border-white/5 flex flex-col p-8 overflow-y-auto">
                <div className="mb-8">
                    <h2 className="text-2xl font-header mb-1 text-accent">CHRONOS ELITE v3</h2>
                    <p className="text-xs text-muted font-header tracking-widest uppercase mb-6 flex items-center gap-2">
                        <Shield size={12} /> SECURE ASSET CORE
                    </p>

                    <div className="space-y-8">
                        {/* Case Selection */}
                        <div>
                            <label className="text-[10px] text-muted uppercase tracking-[0.2em] mb-4 block font-header">Case Material</label>
                            <div className="flex gap-4">
                                {['silver', 'gunmetal', 'gold'].map(mat => (
                                    <button
                                        key={mat}
                                        onClick={() => setConfig(prev => ({ ...prev, case: mat }))}
                                        className={`w-12 h-12 rounded-full border-2 transition-all ${config.case === mat ? 'border-accent scale-110' : 'border-white/10 hover:border-white/30'}`}
                                        style={{ backgroundColor: mat === 'gunmetal' ? '#1a1a1a' : mat === 'gold' ? '#c5a059' : '#e5e7eb' }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Dial Selection */}
                        <div>
                            <label className="text-[10px] text-muted uppercase tracking-[0.2em] mb-4 block font-header">Dial Color</label>
                            <div className="flex gap-4">
                                {['black', 'blue', 'white'].map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setConfig(prev => ({ ...prev, dial: color }))}
                                        className={`flex-grow h-8 rounded-sm border-2 transition-all font-header text-[9px] uppercase tracking-tighter ${config.dial === color ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-muted'}`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Accent Toggle */}
                        <div>
                            <label className="text-[10px] text-muted uppercase tracking-[0.2em] mb-4 block font-header">Performance Accent</label>
                            <button
                                onClick={() => setConfig(prev => ({ ...prev, bezel: prev.bezel === 'accent' ? 'default' : 'accent' }))}
                                className={`w-full py-4 glass-morphism border rounded-lg transition-all flex items-center justify-center gap-3 ${config.bezel === 'accent' ? 'border-accent text-accent shadow-red-glow' : 'border-white/10 text-muted'}`}
                            >
                                <Sparkles size={16} />
                                {config.bezel === 'accent' ? 'ACCENT ACTIVE' : 'STEALTH MODE'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* AI Agent Chat */}
                <div className="mt-auto pt-8 border-t border-white/5">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                        <span className="text-[10px] text-muted uppercase font-header tracking-widest">Agent Active</span>
                    </div>

                    <div className="bg-primary/50 border border-white/5 rounded-xl p-4 min-h-[150px] mb-4 flex flex-col">
                        <div className="flex-grow space-y-4 max-h-[150px] overflow-y-auto mb-4 scrollbar-hide">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
                                    <div className={`max-w-[80%] p-3 rounded-xl text-xs leading-relaxed ${m.role === 'ai' ? 'bg-secondary border border-white/10 text-white' : 'bg-accent text-white font-bold'}`}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Negotiate configuration..."
                                className="w-full bg-secondary border border-white/10 rounded-lg py-3 pl-4 pr-12 text-xs focus:border-accent focus:outline-none transition-colors"
                            />
                            <button
                                onClick={handleSend}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-accent hover:text-white transition-colors"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>

                    <button className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-header text-sm font-black italic skew-x-[-10deg] shadow-red-glow transition-all">
                        <span className="inline-block skew-x-[10deg]">FINALIZE & PREORDER</span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default WatchConfigurator
