'use client';

import { motion, useInView, useAnimation } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

const steps = [
  {
    number: '01',
    title: '咨询',
    description: '填写表单 / 微信沟通',
    icon: '/icons8-mailbox-96.png',
  },
  {
    number: '02',
    title: '方案',
    description: '提供注册 / 代账 / 年报方案和报价',
    icon: '/icons8-general-ledger-96.png',
  },
  {
    number: '03',
    title: '签约',
    description: '确认服务内容并签署协议',
    icon: '/icons8-broker-96.png',
  },
  {
    number: '04',
    title: '办理',
    description: '我们代办全部手续',
    icon: '/icons8-accounting-96.png',
  },
  {
    number: '05',
    title: '长期跟进',
    description: '持续记账、报税、年报提醒',
    icon: '/icons8-alarm-clock-96.png',
  },
];

export default function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  // 自动循环切换
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % steps.length);
    }, 3000); // 每3秒切换一次

    return () => clearInterval(interval);
  }, [isInView]);

  // 计算圆形位置 - 桌面端
  const getDesktopPosition = (index: number) => {
    const positions = [
      { x: '10%', y: '75%' },
      { x: '25%', y: '25%' },
      { x: '50%', y: '50%' },
      { x: '75%', y: '25%' },
      { x: '90%', y: '75%' },
    ];
    return positions[index];
  };

  // 计算圆形位置 - 移动端（循环滑动）
  const getMobilePosition = (index: number) => {
    // 计算相对于当前中心位置的偏移
    let offset = index - currentIndex;

    // 处理循环：确保偏移在 -2 到 2 之间
    if (offset > 2) offset -= steps.length;
    if (offset < -2) offset += steps.length;

    const positions: { [key: number]: { x: string; y: string; scale: number; opacity: number; zIndex: number } } = {
      '-2': { x: '5%', y: '85%', scale: 0.5, opacity: 0.2, zIndex: 1 },
      '-1': { x: '22%', y: '40%', scale: 0.75, opacity: 0.5, zIndex: 2 },
      '0': { x: '50%', y: '25%', scale: 1, opacity: 1, zIndex: 3 },
      '1': { x: '78%', y: '40%', scale: 0.75, opacity: 0.5, zIndex: 2 },
      '2': { x: '95%', y: '85%', scale: 0.5, opacity: 0.2, zIndex: 1 },
    };

    return positions[offset] || { x: '50%', y: '50%', scale: 0, opacity: 0, zIndex: 0 };
  };

  return (
    <section ref={ref} className="py-24 px-6 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            服务流程
          </h2>
          <p className="text-lg text-gray-400">
            简单五步，轻松完成企业财税服务
          </p>
        </motion.div>

        {/* 横向流程步骤 - 桌面端 */}
        <div className="hidden lg:block relative mb-16 h-[400px]">
          {/* 连接线 - 弧形路径 */}
          <svg
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 400"
            preserveAspectRatio="xMidYMid meet"
            style={{ zIndex: 0 }}
          >
            <motion.path
              d="M 100 300 Q 300 100, 500 200 T 900 300"
              stroke="url(#gradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E08A" />
                <stop offset="50%" stopColor="#00E08A" />
                <stop offset="100%" stopColor="#FF7A1A" />
              </linearGradient>
            </defs>
          </svg>

          {/* 步骤圆形卡片 - 沿弧线排列 */}
          <div className="relative z-10 h-full">
            {steps.map((step, index) => {
              // 计算每个圆形在弧线上的位置
              const positions = [
                { x: '10%', y: '75%' },
                { x: '25%', y: '25%' },
                { x: '50%', y: '50%' },
                { x: '75%', y: '25%' },
                { x: '90%', y: '75%' },
              ];

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.6, type: 'spring' }}
                  className="absolute"
                  style={{
                    left: positions[index].x,
                    top: positions[index].y,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* 圆形卡片 */}
                  <motion.div
                    whileHover={{ scale: 1.15, y: -10 }}
                    className="relative flex flex-col items-center text-center"
                  >
                    {/* 圆形容器 */}
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#00E08A]/20 to-[#FF7A1A]/20 p-1 shadow-2xl border-2 border-[#00E08A]/30">
                      <div className="w-full h-full rounded-full bg-[#1a1a2e] flex flex-col items-center justify-center p-4 relative overflow-hidden">
                        {/* 背景光效 */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[#00E08A]/10 to-[#FF7A1A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* 步骤编号 */}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-[#FF7A1A] to-[#FF7A1A]/80 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-10">
                          {step.number}
                        </div>

                        {/* 图标 */}
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className="relative mb-1"
                        >
                          <Image
                            src={step.icon}
                            alt={step.title}
                            width={36}
                            height={36}
                            className="object-contain"
                          />
                        </motion.div>

                        {/* 标题 */}
                        <h3 className="text-sm font-bold text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* 描述文字 - 显示在圆形下方 */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: index * 0.15 + 0.3, duration: 0.4 }}
                      className="mt-4 max-w-[140px]"
                    >
                      <p className="text-gray-300 text-xs leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 移动端 - 循环滑动 */}
        <div className="lg:hidden relative mb-16 h-[350px]">
          {/* 连接线 - 弧形路径 */}
          <svg
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            viewBox="0 0 1000 400"
            preserveAspectRatio="xMidYMid meet"
            style={{ zIndex: 0 }}
          >
            <motion.path
              d="M 50 340 Q 300 100, 500 100 T 950 340"
              stroke="url(#gradient-mobile)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="8 4"
              initial={{ pathLength: 0 }}
              animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="gradient-mobile" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E08A" />
                <stop offset="50%" stopColor="#00E08A" />
                <stop offset="100%" stopColor="#FF7A1A" />
              </linearGradient>
            </defs>
          </svg>

          {/* 步骤圆形卡片 - 循环滑动 */}
          <div className="relative z-10 h-full">
            {steps.map((step, index) => {
              const position = getMobilePosition(index);
              const isCurrent = index === currentIndex;

              return (
                <motion.div
                  key={step.number}
                  className="absolute"
                  initial={false}
                  animate={{
                    left: position.x,
                    top: position.y,
                    scale: position.scale,
                    opacity: position.opacity,
                    zIndex: position.zIndex,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: 'easeInOut',
                  }}
                  style={{
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {/* 圆形卡片 */}
                  <div className="relative flex flex-col items-center text-center">
                    {/* 圆形容器 */}
                    <div className={`rounded-full bg-gradient-to-br from-[#00E08A]/20 to-[#FF7A1A]/20 p-1 shadow-xl border-2 transition-all duration-300 ${isCurrent ? 'border-[#00E08A] shadow-[#00E08A]/50' : 'border-[#00E08A]/30'} ${isCurrent ? 'w-28 h-28' : 'w-20 h-20'}`}>
                      <div className="w-full h-full rounded-full bg-[#1a1a2e] flex flex-col items-center justify-center p-3 relative overflow-hidden">
                        {/* 步骤编号 */}
                        <div className={`absolute -top-1 -right-1 bg-gradient-to-br from-[#FF7A1A] to-[#FF7A1A]/80 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10 transition-all duration-300 ${isCurrent ? 'w-8 h-8 text-xs' : 'w-6 h-6 text-[10px]'}`}>
                          {step.number}
                        </div>

                        {/* 图标 */}
                        <div className="relative mb-1">
                          <Image
                            src={step.icon}
                            alt={step.title}
                            width={isCurrent ? 36 : 24}
                            height={isCurrent ? 36 : 24}
                            className="object-contain transition-all duration-300"
                          />
                        </div>

                        {/* 标题 */}
                        <h3 className={`font-bold text-white transition-all duration-300 ${isCurrent ? 'text-xs' : 'text-[10px]'}`}>
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* 描述文字 - 只在中心项显示 */}
                    {isCurrent && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-4 max-w-[200px]"
                      >
                        <p className="text-gray-300 text-sm leading-relaxed text-center">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 进度指示器 */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-[#00E08A] w-6' : 'bg-gray-600 w-2'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 底部 CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <motion.a
            href="https://claudio-api.onrender.com/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gradient-to-r from-[#00E08A] to-[#00E08A]/90 text-white px-10 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            立即开始咨询
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
