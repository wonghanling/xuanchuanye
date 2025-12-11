'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

const stats = [
  { value: 300, suffix: '+', label: '成功注册公司 / 个体工商户', icon: '/icons8-company-96.png' },
  { value: 10, suffix: '+', label: '资深会计团队服务经验', unit: '年', icon: '/icons8-team-96.png' },
  { value: 97, suffix: '%', label: '按时完成税务申报', icon: '/icons8-bar-chart-96.png' },
  { value: 99, suffix: '%', label: '客户续约率', icon: '/icons8-financial-savings-96.png' },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      setCount(Math.floor(progress * value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 px-6 bg-gradient-to-b from-[#050816] to-[#0b0f19]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-[#00E08A]/50 transition-all duration-300 group"
            >
              {/* 图标 */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5, type: 'spring' }}
                className="mb-4 group-hover:scale-110 transition-transform duration-300 relative w-16 h-16"
              >
                <Image
                  src={stat.icon}
                  alt={stat.label}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </motion.div>

              {/* 数字 */}
              <div className="text-5xl font-bold text-white mb-2 group-hover:text-[#00E08A] transition-colors duration-300">
                <Counter value={stat.value} />
                {stat.suffix}
                {stat.unit && <span className="text-3xl ml-1">{stat.unit}</span>}
              </div>

              {/* 标签 */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
