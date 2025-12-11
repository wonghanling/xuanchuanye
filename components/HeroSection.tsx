'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';

const services = [
  { title: '注册公司', icon: '/icons8-company-96.png' },
  { title: '代理记账', icon: '/icons8-accounting-96.png' },
  { title: '年度申报', icon: '/icons8-graph-report-96.png' },
  { title: '营业执照注销', icon: '/icons8-general-ledger-96.png' },
];

export default function HeroSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-32 md:pt-20 px-6 relative overflow-hidden">
      {/* 背景图片 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 手机端：窄容器保持图片比例 2:1 */}
        <div className="relative w-full h-full md:w-full md:h-full">
          <Image
            src="/1.webp"
            alt="财务策略背景"
            fill
            className="object-contain md:object-cover object-center"
            quality={100}
            priority
            unoptimized
            sizes="100vw"
          />
        </div>
        {/* 深色遮罩层 - 让文字更清晰 */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050816]/70 via-[#050816]/65 to-[#050816]/70" />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* 左侧文字 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* 小标签 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block bg-[#00E08A]/20 backdrop-blur-md border border-[#00E08A]/50 rounded-full px-4 py-2 mb-6"
          >
            <span className="text-[#00E08A] text-sm font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              代注册公司 · 代理记账 · 年报报税
            </span>
          </motion.div>

          {/* 大标题 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight"
            style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.9), 0 0 20px rgba(0,0,0,0.7)' }}
          >
            让财税更简单
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight"
            style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.6)' }}
          >
            把复杂公司手续交给克劳财税
          </motion.h2>

          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-white mb-8 leading-relaxed bg-black/40 backdrop-blur-sm p-4 rounded-lg"
          >
            专业代办注册公司和个体工商户，最快 3 天拿营业执照，提供注册 + 代账 + 报税一站式服务。
          </motion.p>

          {/* 按钮组 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToContact}
              className="bg-[#00E08A] text-[#050816] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#00E08A]/90 transition-all duration-300 shadow-lg shadow-[#00E08A]/30"
            >
              立即咨询
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToServices}
              className="border-2 border-white/30 text-white bg-black/30 backdrop-blur-sm px-8 py-4 rounded-lg font-semibold text-lg hover:border-white/50 hover:bg-black/40 transition-all duration-300"
            >
              查看服务
            </motion.button>
          </motion.div>
        </motion.div>

        {/* 右侧视觉卡片 */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          className="relative"
        >
          {/* 主卡片 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="bg-gradient-to-br from-black/50 to-black/30 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.8)' }}>
              一站式企业财税服务
            </h3>

            {/* 服务网格 */}
            <div className="grid grid-cols-2 gap-4">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05, rotate: hoveredCard === index ? 2 : 0 }}
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-[#00E08A]/50 transition-all duration-300 cursor-pointer group"
                >
                  <motion.div
                    animate={{ rotate: hoveredCard === index ? 360 : 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-3 relative w-12 h-12"
                  >
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={48}
                      height={48}
                      className="object-contain"
                    />
                  </motion.div>
                  <h4 className="text-white font-semibold group-hover:text-[#00E08A] transition-colors duration-300" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)' }}>
                    {service.title}
                  </h4>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* 装饰元素 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#00E08A]/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-[#FF7A1A]/30 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
