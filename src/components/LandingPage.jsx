import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Sparkles, Wrench, ShieldCheck } from 'lucide-react';
import { PackageCheck } from 'lucide-react';
const logo = '/logo.png';

const rotatingTexts = [
  'your ideas deserve.',
  'the future demands.',
  'businesses trust.',
  'the world needs.',
];

// bubbles
const bubbleArray = [
  { size: 50, left: '5%', delay: 0, duration: 18, color: 'red-500' },
  { size: 30, left: '15%', delay: 4, duration: 12, color: 'indigo-500' },
  { size: 70, left: '25%', delay: 2, duration: 25, color: 'sky-500' },
  { size: 40, left: '40%', delay: 8, duration: 20, color: 'violet-500' },
  { size: 60, left: '55%', delay: 6, duration: 22, color: 'blue-600' },
  { size: 25, left: '70%', delay: 1, duration: 10, color: 'violet-400' },
  { size: 55, left: '85%', delay: 5, duration: 19, color: 'indigo-600' },
  { size: 35, left: '95%', delay: 3, duration: 15, color: 'blue-400' },
];

export default function LandingPage() {
  const [textIndex, setTextIndex] = useState(0);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((i) => (i + 1) % rotatingTexts.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <div
      className={`w-full min-h-screen flex flex-col justify-between relative   ${
        dark
          ? 'bg-[#0a0a0f] text-white'
          : 'bg-linear-to-br from-[#e0f2fe] via-[#f8fafc] to-[#e0f7fa] text-slate-900'
      }`}>
      {dark && (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {bubbleArray.map((bubble, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full backdrop-blur-xs border"
              style={{
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                left: bubble.left,
                bottom: '-10%',
                background:
                  'radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.2), rgba(147, 51, 234, 0.05))',
                borderColor: 'rgba(255, 255, 255, 0.1)',
                boxShadow:
                  '0 8px 32px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)',
              }}
              animate={{
                y: [0, -1200],
                opacity: [0, 0.6, 0.6, 0],
                x: [0, index % 2 === 0 ? 50 : -50, 0],
                scale: [0.8, 1.1, 0.9],
              }}
              transition={{
                duration: bubble.duration,
                delay: bubble.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] pointer-events-none blur-3xl transition-all duration-500 ${
          dark
            ? 'bg-linear-to-b from-blue-500/10 to-transparent'
            : 'bg-linear-to-b from-blue-400/20 to-transparent'
        }`}
      />

      {/* Header */}
      <header className="relative z-50 w-full">
        <nav className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center">
            <img src={logo} alt="logo" className="w-15 h-15 object-contain" />
            <span className="text-xl font-bold tracking-tight">anShake</span>
          </motion.div>

          <div className="flex items-center gap-3">
            {/* Theme toggle button */}
            <button
              onClick={() => setDark((prev) => !prev)}
              className="p-2.5 rounded-xl border cursor-pointer transition-all duration-300"
              style={{
                backgroundColor: '#00D49C',
                borderColor: '#00D49C',
                color: '#0a0a0f',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = '#00bf8a')
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = '#00D49C')
              }>
              {dark ? (
                <Moon
                  size={18}
                  color={'white'}
                  strokeWidth={3}
                  className="font-bold drop-shadow-sm"
                />
              ) : (
                <Sun
                  size={18}
                  color={'white'}
                  strokeWidth={3}
                  className="font-bold drop-shadow-sm"
                />
              )}
            </button>

            <motion.button
              onClick={() => {
                const isMobile = /iPhone|iPad|iPod|Android/i.test(
                  navigator.userAgent
                );

                if (isMobile) {
                  window.location.href = 'tel:+2341234567890';
                } else {
                  window.open(
                    'https://mail.google.com/mail/?view=cm&fs=1&to=samuelhenshaw2020@gmail.com',
                    '_blank'
                  );
                }
              }}
              className=" cursor-pointer px-5 py-2.5 rounded-xl text-sm  transition-all"
              style={{
                backgroundColor: '#00D49C',
              }}>
              <span className="text-white font-bold drop-shadow-sm">
                Get in touch
              </span>
            </motion.button>
          </div>
        </nav>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 shadow-sm border ${
            dark
              ? 'bg-blue-500/10 border-blue-500/20'
              : 'bg-blue-50 border-blue-100/70'
          }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-blue-600 font-mono">
            Next Generation Platform
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.02] max-w-4xl min-h-[160px] sm:min-h-[220px] md:min-h-[240px]">
          Engineering the software
          <AnimatePresence mode="wait">
            <motion.span
              key={textIndex}
              className="block pb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}>
              {rotatingTexts[textIndex].split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{
                    y: [40, -15, 8, -5, 0],
                    opacity: [0, 1, 1, 1, 1],
                  }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.04,
                    ease: 'easeOut',
                    times: [0, 0.4, 0.6, 0.8, 1],
                  }}
                  className="inline-block bg-linear-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent"
                  style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
                  {char}
                </motion.span>
              ))}
            </motion.span>
          </AnimatePresence>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`mt-6 max-w-xl mx-auto text-base md:text-lg leading-relaxed ${
            dark ? 'text-slate-400' : 'text-slate-500'
          }`}>
          A secure B2C Marketplace Delivery-Verified Payment Platform built on
          Sterling Bank infrastructure. Anshake manages the payment ledger to
          facilitate trusted trade between buyers and merchants.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8">
          <div
            className="relative group overflow-hidden inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold active:scale-[0.98] cursor-pointer transition-all duration-300"
            style={{ backgroundColor: '#00D49C', color: '#0a0a0f' }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#00bf8a')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#00D49C')
            }>
            <Sparkles
              className=" z-10 opacity-80 group-hover:text-white group-hover:scale-125 group-hover:opacity-100 transition"
              size={18}
              color={'white'}
            />
            <span className="relative z-10 text-white font-bold drop-shadow-sm">
              LAUNCHING SOON
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {[
            {
              title: 'Engineering',
              icon: <Wrench size={20} />,
              desc: 'Payment ledger management powered by Sterling Bank infrastructure.',
              num: '01',
              iconBg: dark ? 'bg-blue-500/10' : 'bg-blue-50',
              iconColor: 'text-blue-600',
              borderColor: dark ? 'border-blue-500/20' : 'border-blue-100',
            },
            {
              title: 'Security',
              icon: <ShieldCheck size={20} />,
              desc: 'Escrow-style transactions routed safely through Sterling Bank rails.',
              num: '02',
              iconBg: dark ? 'bg-[#00D49C]/10' : 'bg-emerald-50',
              iconColor: dark ? 'text-[#00D49C]' : 'text-emerald-600',
              borderColor: dark ? 'border-[#00D49C]/20' : 'border-emerald-100',
            },
            {
              title: 'Verification',
              icon: <PackageCheck size={20} />,
              desc: 'Delivery-verified payment release — funds held until delivery is confirmed by buyer.',
              num: '03',
              iconBg: dark ? 'bg-indigo-500/10' : 'bg-indigo-50',
              iconColor: 'text-indigo-600',
              borderColor: dark ? 'border-indigo-500/20' : 'border-indigo-100',
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: dark
                  ? '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 212, 156, 0.05)'
                  : '0 20px 40px rgba(148, 163, 184, 0.12)',
              }}
              className={`rounded-3xl p-8 text-left group relative overflow-hidden cursor-pointer border backdrop-blur-md  flex flex-col justify-between min-h-[250px] ${
                dark
                  ? `bg-[#0e0e15]/80 ${card.borderColor} text-white`
                  : `bg-white/80 ${card.borderColor} shadow-xs`
              }`}>
              <div
                className="absolute top-0 right-0 h-full w-1 transition-all duration-300 ease-out scale-y-0 group-hover:scale-y-100"
                style={{
                  backgroundColor: '#00D49C',
                  boxShadow: '0 0 12px #00D49C',
                }}
              />
              <div>
                <div
                  className={`w-12 h-12 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center font-mono text-xs font-bold mb-6`}>
                  {card.icon}
                </div>

                <h3
                  className={`font-bold text-xl tracking-tight mb-2 ${
                    dark ? 'text-slate-100' : 'text-slate-900'
                  }`}>
                  {card.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    dark ? 'text-slate-400' : 'text-slate-500'
                  }`}>
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <footer
        className={`relative z-10 w-full mt-auto border-t-[3px] ${
          dark ? 'border-slate-800/40' : 'border-slate-200/60'
        }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium tracking-wide p-5">
          <p>© 2026 anShake. All rights reserved.</p>

          <p className="flex items-center gap-1.5">
            <span>Powered by</span>
            <a
              href="https://shawtran.com/"
              target="_blank"
              className={`relative inline-block font-semibold transition-colors group tracking-normal ${
                dark
                  ? 'text-slate-300 hover:text-[#00D49C]'
                  : 'text-slate-700 hover:text-[#00D49C]'
              }`}>
              Shawtran
              <span
                className="absolute bottom-0 left-1/2 w-0 h-[1.5px] transition-all duration-300 ease-out transform -translate-x-1/2 group-hover:w-full"
                style={{ backgroundColor: '#00D49C' }}
              />
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
