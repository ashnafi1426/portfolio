'use client';

import { motion } from 'framer-motion';
import { Smartphone, Film, CalendarCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function MadeForPhone() {
  const { locale } = useLanguage();
  const isAm = locale === 'am';

  const points = [
    {
      icon: Smartphone,
      title: isAm ? 'ለ TikTok እና Reels የተዘጋጀ (9:16)' : 'Framed for TikTok & Reels (9:16)',
      description: isAm
        ? 'በስልክ ስክሪን ላይ ትኩረት የሚስቡ ቁመታዊ (vertical) ቪዲዮዎች እና ንጹህ ጽሑፎች።'
        : 'Vertical 9:16 composition, hook-first pacing, and crisp captions built specifically for mobile feeds.',
    },
    {
      icon: CalendarCheck,
      title: isAm ? 'ከቀረጻ በፊት የተዘጋጀ ስክሪፕት' : 'Script Planned Before Filming',
      description: isAm
        ? 'እያንዳንዱ ቪዲዮ ግልጽ መልእክት፣ ጠንካራ መጀመሪያ (hook) እና Call-to-Action ይዞ ይታቀዳል።'
        : 'Every shoot starts with a structured content calendar, hook, script, and clear call-to-action.',
    },
    {
      icon: Film,
      title: isAm ? 'ቀረጻ፣ ኤዲቲንግ እና ፖስት በአንድ ቦታ' : 'One Team: Filming, Editing & Posting',
      description: isAm
        ? 'ከዕቅድ እስከ ኤዲቲንግ እና ቋሚ ፖስት ድረስ ወጥ የሆነ የብራንድ ጥራት።'
        : 'Consistent execution from shooting and 9:16 editing to scheduling, community replies, and analytics.',
    },
  ];

  return (
    <section
      id="made-for-phone"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0d10] text-zinc-950 dark:text-white"
    >
      <div className="container-site">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="section-label">
            <b className="text-zinc-950 dark:text-white">Content &amp; Social</b> &middot; Made for
            the Phone
          </span>
          <h2 className="section-title max-w-2xl">
            {isAm
              ? 'ለስልክ ተጠቃሚዎች የተሰራ ዲጂታል ይዘት እና ማርኬቲንግ።'
              : 'Vertical content & campaigns engineered for mobile attention.'}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {points.map((pt, idx) => {
              const Icon = pt.icon;
              return (
                <motion.div
                  key={pt.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#00a24b]/10 text-accent border border-[#00a24b]/25 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                      {pt.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 3 Minimalist 9:16 Phone Frames */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {[
              { tag: '9:16 Reels', label: 'Hook & Script' },
              { tag: 'TikTok Ads', label: 'Product Demo' },
              { tag: 'Meta Ads', label: 'Lead Funnel' },
            ].map((frame) => (
              <div
                key={frame.tag}
                className="aspect-[9/16] rounded-2xl border-2 border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111113] p-3 flex flex-col justify-between shadow-sm"
              >
                <div className="w-8 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto" />
                <div className="text-center space-y-1">
                  <div className="w-8 h-8 rounded-full bg-accent/15 text-accent flex items-center justify-center mx-auto">
                    <i className="bi bi-play-fill text-base"></i>
                  </div>
                  <div className="font-mono text-[10px] font-bold text-accent">{frame.tag}</div>
                  <div className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                    {frame.label}
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 w-2/3 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
