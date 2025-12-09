'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Sparkles,
  GraduationCap,
  Users,
  Heart,
  Brain,
  ArrowRight,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

const features = [
  {
    icon: Sparkles,
    title: '정통 사주명리학',
    description: '30년 경력 명리학자의 노하우를 AI에 담았습니다',
    color: 'text-purple-500',
  },
  {
    icon: GraduationCap,
    title: '학생 맞춤 상담',
    description: '학업, 진로, 친구관계 등 학생 특화 상담',
    color: 'text-blue-500',
  },
  {
    icon: Users,
    title: 'MBTI 융합 분석',
    description: '사주와 MBTI를 결합한 새로운 성격 분석',
    color: 'text-green-500',
  },
  {
    icon: Heart,
    title: '정서 케어',
    description: '학생의 마음을 이해하는 따뜻한 상담',
    color: 'text-rose-500',
  },
];

const testimonials = [
  {
    content: '사주 풀이가 이렇게 정확할 수 있다니! 아이의 성향을 더 잘 이해하게 됐어요.',
    author: '학부모 김OO',
    rating: 5,
  },
  {
    content: '진로 상담 결과를 바탕으로 학생 면담을 하니 훨씬 효과적이었습니다.',
    author: '중학교 담임 이OO',
    rating: 5,
  },
  {
    content: 'MBTI랑 사주가 이렇게 연결되는 게 신기해요! 재밌어요~',
    author: '고등학생 박OO',
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm">AI 기반 사주 상담 시스템</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              사주로 읽는
              <br />
              <span className="text-yellow-300">학생의 마음과 미래</span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              전통 명리학과 현대 AI 기술의 만남.
              <br />
              학생 상담과 진로 지도를 위한 새로운 도구를 경험하세요.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/input">
                <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
                  무료로 시작하기
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  자세히 알아보기
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#f9fafb"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* 기능 소개 */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">왜 SajuCounsel인가요?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              전통의 지혜와 첨단 기술이 만나 학생 상담의 새로운 패러다임을 만듭니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${feature.color}`}
                >
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 프로세스 */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">이렇게 진행됩니다</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: '정보 입력', desc: '생년월일시와 기본 정보를 입력합니다' },
              { step: 2, title: '사주 분석', desc: 'AI가 사주를 분석하고 해석합니다' },
              { step: 3, title: '맞춤 조정', desc: '맞지 않는 부분은 피드백으로 조정합니다' },
              { step: 4, title: '상담 활용', desc: '완성된 분석으로 맞춤 상담을 진행합니다' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-indigo-500 text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 후기 */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">사용자 후기</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">&quot;{testimonial.content}&quot;</p>
                <p className="text-sm text-gray-500">- {testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">지금 바로 시작해보세요</h2>
          <p className="text-indigo-200 mb-8">
            무료로 사주 분석을 체험하고 학생 상담에 활용해보세요
          </p>
          <Link href="/input">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
              무료 체험 시작
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-indigo-400" />
              <span className="font-bold text-white">SajuCounsel</span>
            </div>
            <p className="text-sm">
              © {new Date().getFullYear()} SajuCounsel. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
