import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Zap, ExternalLink } from 'lucide-react'

const products = [
    {
        title: "Agentic AI Salesmen",
        probability: 95,
        roi: "60-75%",
        trend: "Up",
        description: "Autonomous agents that negotiate and close high-ticket sales without human intervention.",
        tags: ["Agentic AI", "High-Ticket"]
    },
    {
        title: "3D Product Configurators",
        probability: 88,
        roi: "94% Conv.",
        trend: "Up",
        description: "Interactive browser-based engines for luxury watch, jewelry, and furniture brands.",
        tags: ["Three.js", "E-commerce"]
    },
    {
        title: "Outcome-as-a-Service",
        probability: 82,
        roi: "15-30% Prem.",
        trend: "Neutral",
        description: "Vertical SaaS focused on delivering specific business KPIs rather than just features.",
        tags: ["Vertical SaaS", "B2B"]
    }
]

const ProfitDashboard = () => {
    return (
        <div className="grid md:grid-cols-3 gap-6">
            {products.map((p, i) => (
                <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group relative"
                >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-accent to-accent-hover rounded-xl blur opacity-20 group-hover:opacity-50 transition duration-1000"></div>
                    <div className="relative glass-morphism rounded-xl p-6 h-full flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-secondary rounded-lg text-accent border border-white/5">
                                    {i === 0 ? <Zap size={20} /> : i === 1 ? <Box size={20} /> : <BarChart3 size={20} />}
                                </div>
                                <div className="text-right">
                                    <span className="text-accent font-header text-sm font-bold">{p.roi}</span>
                                    <div className="text-[10px] text-muted uppercase">ROI Target</div>
                                </div>
                            </div>
                            <h3 className="text-xl font-header mb-3 tracking-tight group-hover:text-accent transition-colors">{p.title}</h3>
                            <p className="text-sm text-muted leading-relaxed mb-6">{p.description}</p>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs text-muted uppercase tracking-widest">Profit Probability</span>
                                <span className="text-xs font-bold text-accent">{p.probability}%</span>
                            </div>
                            <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-6">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${p.probability}%` }}
                                    transition={{ duration: 1.5, delay: i * 0.2 }}
                                    className="h-full bg-accent"
                                />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {p.tags.map(tag => (
                                    <span key={tag} className="text-[10px] bg-white/5 px-2 py-1 rounded-sm border border-white/10 uppercase tracking-tighter">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export default ProfitDashboard
