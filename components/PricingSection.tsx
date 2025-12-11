'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const pricingPlans = [
  {
    id: 'accounting',
    name: '年代账',
    tag: '热门',
    description: '专业会计团队为您提供全年代理记账服务',
    price: '999',
    unit: '年',
    features: [
      '全年账务处理',
      '月度税务申报',
      '季度财务报表',
      '专属会计对接',
      '税务咨询服务',
    ],
  },
  {
    id: 'annual-report',
    name: '年申报',
    tag: '',
    description: '代办企业年度申报，确保合规经营',
    price: '178',
    unit: '年',
    features: [
      '年报信息整理',
      '在线申报提交',
      '异常情况处理',
      '申报结果反馈',
    ],
  },
  {
    id: 'deregistration',
    name: '营业执照注销',
    tag: '',
    description: '专业代办营业执照注销手续',
    price: '599',
    unit: '次',
    features: [
      '注销流程咨询',
      '资料准备指导',
      '全程代办服务',
      '注销证明获取',
    ],
  },
];

interface PricingSectionProps {
  onServiceSelect?: (serviceId: string, serviceName: string) => void;
}

export default function PricingSection({ onServiceSelect }: PricingSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleSelectService = (plan: typeof pricingPlans[0]) => {
    // 滚动到表单
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 通知父组件选择了服务
    if (onServiceSelect) {
      setTimeout(() => {
        onServiceSelect(plan.id, plan.name);
      }, 800);
    }
  };

  return (
    <section id="pricing" ref={ref} className="py-24 px-6 bg-[#050816] relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#00E08A]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-[#FF7A1A]/5 rounded-full blur-3xl" />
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
            选择服务
          </h2>
          <p className="text-lg text-gray-400">
            选择您需要的服务并立即支付
          </p>
        </motion.div>

        {/* 价格卡片 */}
        <div className="grid grid-cols-3 gap-3 md:gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              onHoverStart={() => setHoveredCard(plan.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ y: -15, scale: 1.02 }}
              className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-3 md:p-8 border transition-all duration-300 ${
                hoveredCard === plan.id
                  ? 'border-[#00E08A] shadow-2xl shadow-[#00E08A]/20'
                  : 'border-white/10'
              }`}
            >
              {/* 热门标签 */}
              {plan.tag && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.15 + 0.3, type: 'spring' }}
                  className="absolute -top-2 -right-2 md:-top-3 md:-right-3 bg-gradient-to-r from-[#FF7A1A] to-[#FF7A1A]/80 text-white px-2 py-0.5 md:px-4 md:py-1 rounded-full text-xs md:text-sm font-semibold shadow-lg"
                >
                  {plan.tag}
                </motion.div>
              )}

              {/* 服务名称 */}
              <h3 className="text-sm md:text-2xl font-bold text-white mb-1 md:mb-2">
                {plan.name}
              </h3>

              {/* 描述 */}
              <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-6 leading-relaxed">
                {plan.description}
              </p>

              {/* 价格 */}
              <div className="mb-3 md:mb-8">
                <div className="flex items-baseline">
                  <span className="text-2xl md:text-5xl font-bold text-white">¥{plan.price}</span>
                  <span className="text-gray-400 ml-1 md:ml-2 text-xs md:text-base">/ {plan.unit}</span>
                </div>
              </div>

              {/* 功能列表 */}
              <ul className="space-y-1 md:space-y-4 mb-3 md:mb-8">
                {plan.features.map((feature, idx) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.15 + idx * 0.1 + 0.4, duration: 0.4 }}
                    className="flex items-start text-gray-300 text-xs md:text-base"
                  >
                    <svg
                      className="w-3 h-3 md:w-5 md:h-5 text-[#00E08A] mr-1.5 md:mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA 按钮 */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectService(plan)}
                className={`w-full py-2 md:py-4 rounded-lg font-semibold text-xs md:text-lg transition-all duration-300 ${
                  hoveredCard === plan.id
                    ? 'bg-[#00E08A] text-[#050816] shadow-lg shadow-[#00E08A]/30'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                选择此服务
              </motion.button>

              {/* 悬浮光晕效果 */}
              {hoveredCard === plan.id && (
                <motion.div
                  layoutId="hoverGlow"
                  className="absolute inset-0 bg-gradient-to-br from-[#00E08A]/10 to-[#FF7A1A]/10 rounded-2xl -z-10"
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
