'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const advantages = [
  {
    title: '价格透明',
    description: '明码标价，无隐藏费用，每一项收费都可追溯。',
    icon: '/icons8-cash-register-96.png',
  },
  {
    title: '快速办理',
    description: '资料齐全后，高效完成注册、年报、变更等业务。',
    icon: '/icons8-lightning-96.png',
  },
  {
    title: '资深会计团队',
    description: '10+ 年经验会计师，熟悉各类行业财税政策。',
    icon: '/icons8-broker-96.png',
  },
  {
    title: '合规保障',
    description: '严格按照最新法规操作，规避税务和工商风险。',
    icon: '/icons8-general-ledger-96.png',
  },
];

export default function AdvantagesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="advantages" ref={ref} className="py-24 px-6 relative overflow-hidden">
      {/* 背景图片 */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <Image
            src="/2.webp"
            alt="优势背景"
            fill
            className="object-contain md:object-cover"
            style={{ objectPosition: 'center 0%' }}
            quality={100}
            unoptimized
            sizes="100vw"
          />
        </div>
        {/* 浅色遮罩层 */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050816]/60 via-[#050816]/55 to-[#050816]/60" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            为什么选择我们
          </h2>
          <p className="text-lg text-gray-400">
            专业、高效、可靠的财税服务伙伴
          </p>
        </motion.div>

        {/* 优势卡片网格 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              {/* 顶部高亮线 */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-[#00E08A] to-[#FF7A1A] rounded-t-xl"
              />

              {/* 卡片内容 */}
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-xl p-8 border border-white/10 group-hover:border-[#00E08A]/50 transition-all duration-300 h-full">
                {/* 图标 */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                  className="mb-6 relative w-16 h-16"
                >
                  <Image
                    src={advantage.icon}
                    alt={advantage.title}
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                </motion.div>

                {/* 标题 */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#00E08A] transition-colors duration-300">
                  {advantage.title}
                </h3>

                {/* 描述 */}
                <p className="text-gray-400 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 底部装饰 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-[#00E08A]/20 to-[#FF7A1A]/20 rounded-full px-8 py-4 border border-[#00E08A]/30">
            <p className="text-white text-lg font-medium">
              已为 <span className="text-[#00E08A] font-bold">300+</span> 家企业提供专业财税服务
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
