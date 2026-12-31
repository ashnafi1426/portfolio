'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const FAQS = [
  {
    qEn: 'How is pricing structured for websites, mobile apps, or social media management?',
    qAm: 'ለድረ-ገጽ፣ ለሞባይል መተግበሪያ ወይም ለሶሻል ሚዲያ አገልግሎት ክፍያ እንዴት ይሰላል?',
    aEn: 'Pricing depends on project scope, features, or monthly deliverables. Share your goals via the contact form or Telegram/WhatsApp and I will send a clear written quote.',
    aAm: 'ክፍያው እንደ ፕሮጀክቱ ስፋት ወይም ወርሃዊ አገልግሎት ይወሰናል። ፍላጎትዎን በመላክ ግልጽ የዋጋ ዝርዝር ማግኘት ይችላሉ።',
  },
  {
    qEn: 'How long does it take to launch a website, app, or marketing campaign?',
    qAm: 'አንድ ድረ-ገጽ፣ መተግበሪያ ወይም የማስታወቂያ ዘመቻ ለመጀመር ምን ያህል ጊዜ ይወስዳል?',
    aEn: 'Landing pages and ad campaigns launch in 1–2 weeks; full-stack SaaS platforms and mobile apps typically take 3–8 weeks depending on integrations.',
    aAm: 'ቀላል ድረ-ገጾች እና የማስታወቂያ ዘመቻዎች በ1–2 ሳምንት ውስጥ ይጀምራሉ፤ ሙሉ ሲስተሞች እና መተግበሪያዎች ደግሞ እንደ ስፋታቸው ከ3–8 ሳምንት ይወስዳሉ።',
  },
  {
    qEn: 'Do I own my code, website domain, ad accounts, and content?',
    qAm: 'የኮድ፣ የዶሜይን፣ የማስታወቂያ አካውንት እና የቪዲዮ ይዘት ባለቤትነት የማን ነው?',
    aEn: 'Yes—100%. All source code repositories, hosting accounts, ad accounts, and produced media belong directly to you.',
    aAm: 'አዎ—100% የራስዎ ነው። ሁሉም ሶርስ ኮድ፣ ዶሜይን፣ የማስታወቂያ አካውንቶች እና የተሰሩ ይዘቶች በሙሉ የእርስዎ ናቸው።',
  },
  {
    qEn: 'What reporting do I receive each month?',
    qAm: 'በየወሩ ምን ዓይነት ሪፖርት ይቀርባል?',
    aEn: 'You receive a clear monthly report covering growth metrics, ad performance, leads generated, and engineering/content milestones.',
    aAm: 'በየወሩ የዕድገት አሃዞችን፣ የማስታወቂያ ውጤቶችን እና የተሰሩ ስራዎችን የሚያሳይ ግልጽ ወርሃዊ ሪፖርት ይደርስዎታል።',
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { locale } = useLanguage();
  const isAm = locale === 'am';

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0d0d10] text-zinc-950 dark:text-white"
    >
      <div className="container-site max-w-4xl">
        <div className="mb-10">
          <span className="section-label">
            <b className="text-zinc-950 dark:text-white">FAQ</b> &middot; Common Questions
          </span>
          <h2 className="section-title">
            {isAm ? 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች' : 'Answers before we start.'}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-zinc-950 dark:text-white hover:text-accent transition-colors"
                >
                  <span>{isAm ? item.qAm : item.qEn}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-accent transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                    {isAm ? item.aAm : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
