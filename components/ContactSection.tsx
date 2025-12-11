'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ContactSectionProps {
  selectedService?: string;
}

export default function ContactSection({ selectedService }: ContactSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" ref={ref} className="py-24 px-6 bg-[#050816] relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00E08A]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#FF7A1A]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            联系我们
          </h2>
          <p className="text-lg text-gray-400">
            我们会为您提供专业的财税咨询服务
          </p>
        </motion.div>

        {/* 联系方式 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          {/* 联系信息 */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">联系方式</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="relative w-10 h-10 mr-4">
                  <Image
                    src="/icons8-rotary-dial-telephone-96.png"
                    alt="电话"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">联系电话</p>
                  <p className="text-white font-semibold">18069413066</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="relative w-10 h-10 mr-4">
                  <Image
                    src="/icons8-mailbox-96.png"
                    alt="邮箱"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">邮箱</p>
                  <p className="text-white font-semibold">1825221780@qq.com</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="relative w-10 h-10 mr-4">
                  <Image
                    src="/icons8-alarm-clock-96.png"
                    alt="工作时间"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">工作时间</p>
                  <p className="text-white font-semibold">周一至周五 9:00-18:00</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
