'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const services = [
  {
    title: '代账 & 税务申报',
    description: '专业会计团队处理日常账务，按时准确完成税务申报，让您专注业务发展。',
    icon: '/icons8-accounting-96.png',
    features: [
      '日常账务处理',
      '月度 / 季度税务申报',
      '年度汇算清缴',
    ],
  },
  {
    title: '工商年报代理',
    description: '专业代办工商年报，避免逾期罚款和信用风险。',
    icon: '/icons8-graph-report-96.png',
    features: [
      '年报信息整理',
      '网上申报提交',
      '异常处理',
    ],
  },
  {
    title: '注册公司服务',
    description: '从公司名称核准到营业执照办理，全程代办，最快 3 天拿证。',
    icon: '/icons8-company-96.png',
    features: [
      '公司注册咨询',
      '资料准备指导',
      '全程代办服务',
    ],
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-24 px-6 bg-black relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 标题区 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-[#00E08A]/10 border border-[#00E08A]/30 rounded-full px-4 py-2 mb-4">
            <span className="text-[#00E08A] text-sm font-medium">我们的服务</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            一站式企业财税解决方案
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            从注册到记账，从年报到注销，全流程代办
          </p>
        </motion.div>

        {/* 服务卡片 */}
        <div className="grid grid-cols-3 gap-3 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-[#1e3a5f] to-[#0f172a] rounded-2xl p-3 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group border border-blue-900/50 hover:border-[#00E08A]/50"
            >
              {/* 图标 */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.6 }}
                className="mb-3 md:mb-6 inline-block relative w-8 h-8 md:w-16 md:h-16"
              >
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </motion.div>

              {/* 标题 */}
              <h3 className="text-sm md:text-2xl font-bold text-white mb-2 md:mb-4 group-hover:text-[#00E08A] transition-colors duration-300">
                {service.title}
              </h3>

              {/* 描述 */}
              <p className="text-blue-100 mb-3 md:mb-6 leading-relaxed text-xs md:text-base">
                {service.description}
              </p>

              {/* 要点列表 */}
              <ul className="space-y-1 md:space-y-3">
                {service.features.map((feature, idx) => (
                  <motion.li
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.15 + idx * 0.1 + 0.3, duration: 0.4 }}
                    className="flex items-center text-white text-xs md:text-base"
                  >
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#00E08A] rounded-full mr-2 md:mr-3 group-hover:scale-150 transition-transform duration-300 flex-shrink-0" />
                    {feature}
                  </motion.li>
                ))}
              </ul>

              {/* 装饰线 */}
              <motion.div
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.4 }}
                className="h-1 bg-gradient-to-r from-[#00E08A] to-[#FF7A1A] rounded-full mt-6"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
