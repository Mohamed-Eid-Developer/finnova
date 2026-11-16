'use client'

import { useState } from 'react'
import { BookOpen, BriefcaseBusiness, Check, Compass, Globe2, HeartHandshake, Lightbulb, PiggyBank, Scale, ShieldCheck, Sparkles, Target, Wallet } from 'lucide-react'

type Props = { lang: 'en' | 'ar' }

const learningAreas = [
  { icon: Wallet, en: ['Financial Literacy', 'Explore budgeting, saving, and thoughtful everyday money decisions.'], ar: ['الثقافة المالية', 'استكشف إعداد الميزانية والادخار واتخاذ قرارات مالية يومية واعية.'] },
  { icon: Lightbulb, en: ['Decision Making', 'Practice critical thinking and consider the possibilities behind each choice.'], ar: ['اتخاذ القرارات', 'تدرّب على التفكير النقدي وتأمل الاحتمالات وراء كل خيار.'] },
  { icon: HeartHandshake, en: ['Personal Development', 'Build confidence, set meaningful goals, and grow self-awareness.'], ar: ['التطور الشخصي', 'عزّز الثقة وحدد أهدافاً ذات معنى وطوّر وعيك بذاتك.'] },
  { icon: ShieldCheck, en: ['Digital Awareness', 'Consider online safety and responsible ways to use technology.'], ar: ['الوعي الرقمي', 'تعرّف على السلامة عبر الإنترنت والاستخدام المسؤول للتقنية.'] },
  { icon: BriefcaseBusiness, en: ['Future Planning', 'Explore career awareness and ways to prepare for future opportunities.'], ar: ['التخطيط للمستقبل', 'استكشف الوعي المهني وسبل الاستعداد للفرص المستقبلية.'] },
  { icon: Scale, en: ['Social Skills', 'Strengthen communication, collaboration, and teamwork.'], ar: ['المهارات الاجتماعية', 'طوّر التواصل والتعاون والعمل بروح الفريق.'] },
]

const answers = [
  {
    en: ['Save it for a future goal.', 'Saving can bring a goal closer and gives you time to decide. Think about what you are saving for and how long it may take.'],
    ar: ['أدّخره لهدف مستقبلي.', 'قد يقرّبك الادخار من هدفك ويمنحك وقتاً للتفكير. تأمل ما الذي تدّخر من أجله والوقت الذي قد تحتاجه.'],
  },
  {
    en: ['Spend it on something I want now.', 'Enjoying something now can feel worthwhile. Consider how this choice might affect the goal you have been saving for.'],
    ar: ['أنفقه على شيء أريده الآن.', 'قد يكون الاستمتاع بشيء الآن مهماً. فكّر كيف يمكن أن يؤثر هذا الخيار على الهدف الذي تدّخر من أجله.'],
  },
  {
    en: ['Divide it between saving and spending.', 'A balance can make room for both today and later. You could decide what amount feels right for each.'],
    ar: ['أقسمه بين الادخار والإنفاق.', 'قد يتيح التوازن مساحة للحاضر والمستقبل معاً. يمكنك التفكير في المبلغ المناسب لكل منهما.'],
  },
]

const steps = [
  { icon: Compass, en: ['Choose Your Journey', 'Select a learning journey that fits your age group and needs.'], ar: ['اختر رحلتك', 'اختر رحلة تعليمية تناسب فئتك العمرية واحتياجاتك.'] },
  { icon: Globe2, en: ['Explore Real-Life Situations', 'Discover realistic situations inspired by everyday life.'], ar: ['استكشف مواقف من الحياة', 'اكتشف مواقف واقعية مستوحاة من الحياة اليومية.'] },
  { icon: Lightbulb, en: ['Make Smart Decisions', 'Make choices and explore their possible consequences.'], ar: ['اتخذ قرارات واعية', 'اختر واستكشف النتائج المحتملة لقراراتك.'] },
  { icon: Sparkles, en: ['Learn and Grow', 'Reflect on your decisions and develop practical skills.'], ar: ['تعلّم وانمُ', 'تأمل قراراتك وطوّر مهارات عملية.'] },
]

export function LearningSections({ lang }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const rtl = lang === 'ar'
  const copy = rtl ? {
    eyebrow: 'كيف تعمل فينوفا', title: 'تعلّم ينطلق من الحياة الواقعية', intro: 'رحلة بسيطة تساعدك على التفكير والتجربة والنمو، خطوة بعد خطوة.', previewEyebrow: 'جرّب تجربة تعليمية قصيرة', previewTitle: 'لديك بعض المال وتريد شراء شيء تدّخر من أجله. ماذا ستفعل؟', previewIntro: 'لا توجد إجابة واحدة صحيحة. فكّر في ما يهمك وما قد يترتب على اختيارك.', feedback: 'تأمل في خيارك', topicsEyebrow: 'مساحات للتعلّم', topicsTitle: 'ماذا ستتعلّم؟', topicsIntro: 'مجالات تساعدك على بناء مهارات عملية. بعض الأنشطة ما زالت قيد التطوير.',
  } : {
    eyebrow: 'HOW FINNOVA WORKS', title: 'Learning that starts with real life', intro: 'A simple journey to think, try, and grow—one step at a time.', previewEyebrow: 'TRY A QUICK LEARNING PREVIEW', previewTitle: 'You received some money and want to buy something you have been saving for. What would you do?', previewIntro: 'There is no single right answer. Think about what matters to you and what might follow.', feedback: 'A moment to reflect', topicsEyebrow: 'ROOM TO EXPLORE', topicsTitle: 'What will you learn?', topicsIntro: 'Explore practical areas for growth. Some learning activities are still in development.',
  }
  const options = rtl ? ['أدّخره لهدف مستقبلي.', 'أنفقه على شيء أريده الآن.', 'أقسمه بين الادخار والإنفاق.'] : ['Save it for a future goal.', 'Spend it on something I want now.', 'Divide it between saving and spending.']
  return <>
    <section className="how-section learning-how" id="how-it-works" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="wrap how-wrap">
        <div className="section-heading"><span className="eyebrow">{copy.eyebrow}</span><h2>{copy.title}</h2><p>{copy.intro}</p></div>
        <ol className="learning-steps">{steps.map(({ icon: Icon, en, ar }, index) => <li className="learning-step" key={en[0]}><span className="learning-step-icon"><Icon size={21} aria-hidden="true"/></span><span className="learning-step-number">0{index + 1}</span><h3>{(rtl ? ar : en)[0]}</h3><p>{(rtl ? ar : en)[1]}</p>{index < steps.length - 1 && <span className="learning-step-connector" aria-hidden="true"/>}</li>)}</ol>
      </div>
    </section>
    <section className="learning-preview-section" id="learning-preview" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="wrap learning-preview-wrap">
        <div className="preview-copy"><span className="eyebrow">{copy.previewEyebrow}</span><h2>{copy.previewTitle}</h2><p>{copy.previewIntro}</p><div className="preview-prompt-icon"><PiggyBank size={25}/></div></div>
        <div className="preview-card" aria-live="polite"><div className="preview-card-top"><span className="preview-badge"><BookOpen size={15}/>{rtl ? 'موقف يومي' : 'A real-life moment'}</span><span className="preview-step-label">{rtl ? 'اختر ما يناسبك' : 'Choose what feels right'}</span></div><div className="preview-options" role="group" aria-label={rtl ? 'خيارات الإنفاق' : 'Money choices'}>{options.map((option, index) => <button key={option} className={`preview-option ${selected === index ? 'selected' : ''}`} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="preview-option-number">0{index + 1}</span><span>{option}</span>{selected === index && <Check size={17} aria-hidden="true"/>}</button>)}</div>{selected !== null && <div className="preview-feedback"><span className="preview-feedback-icon"><Lightbulb size={17}/></span><div><strong>{copy.feedback}</strong><p>{(rtl ? answers[selected].ar : answers[selected].en)[1]}</p></div></div>}</div>
      </div>
    </section>
    <section className="learning-areas-section" id="learning-areas" dir={rtl ? 'rtl' : 'ltr'}><div className="wrap"><div className="section-heading"><span className="eyebrow">{copy.topicsEyebrow}</span><h2>{copy.topicsTitle}</h2><p>{copy.topicsIntro}</p></div><div className="learning-areas-grid">{learningAreas.map(({ icon: Icon, en, ar }, index) => <article className={`learning-area learning-area-${index + 1}`} key={en[0]}><span className={`learning-area-icon area-tone-${index % 3}`}><Icon size={21} aria-hidden="true"/></span><span className="learning-area-index">0{index + 1}</span><h3>{(rtl ? ar : en)[0]}</h3><p>{(rtl ? ar : en)[1]}</p></article>)}</div></div></section>
  </>
}

export function FaqSection({ lang }: Props) {
  const rtl = lang === 'ar'
  const questions = rtl ? [
    ['ما هي فينوفا؟', 'فينوفا مساحة تعليمية تساعد المتعلمين على استكشاف قرارات الحياة اليومية وبناء مهارات عملية للمستقبل.'],
    ['من يمكنه استخدام فينوفا؟', 'تضم المنصة رحلات للصغار والطلاب وما بعد ذلك، مع خيارات تراعي احتياجات المتعلمين المختلفة.'],
    ['هل فينوفا مناسبة للأطفال؟', 'نعم، تتضمن رحلة مخصصة للصغار، بمحتوى يساعدهم على الاستكشاف والتعلم والنمو.'],
    ['ما الذي يميز فينوفا عن التعلم التقليدي؟', 'تركز فينوفا على مواقف الحياة الواقعية والتفكير في الخيارات ونتائجها المحتملة، لا على تلقين إجابة واحدة.'],
    ['هل تدعم فينوفا التعلم الشامل؟', 'تقدم فينوفا رحلات شاملة وترحب بطرق وقدرات تعلم مختلفة.'],
    ['كيف أبدأ؟', 'اختر رحلة تناسبك من قسم رحلاتنا وابدأ الاستكشاف.'],
    ['هل المنصة مجانية؟', 'تفاصيل الأسعار غير متاحة حالياً. يرجى التواصل مع فريق فينوفا للحصول على معلومات محدثة.'],
  ] : [
    ['What is Finnova?', 'Finnova is a learning space where people can explore everyday decisions and build practical skills for the future.'],
    ['Who can use Finnova?', 'Finnova offers journeys for kids, students, and beyond, including options that welcome different learning needs.'],
    ['Is Finnova suitable for children?', 'Yes. The Kids Journey is designed to help younger learners explore, learn, and grow.'],
    ['What makes Finnova different from traditional learning?', 'Finnova focuses on real-life situations and thinking through possible consequences, rather than giving one answer to memorize.'],
    ['Does Finnova support inclusive learning?', 'Finnova offers inclusive journeys and welcomes different ways and abilities of learning.'],
    ['How do I get started?', 'Choose a journey that feels right in the Our Journeys section, then start exploring.'],
    ['Is the platform free?', 'Pricing details are not currently available. Please contact the Finnova team for the latest information.'],
  ]
  return <section className="faq-section" id="faq" dir={rtl ? 'rtl' : 'ltr'}><div className="wrap faq-wrap"><div className="section-heading"><span className="eyebrow">{rtl ? 'أسئلة شائعة' : 'GOOD TO KNOW'}</span><h2>{rtl ? 'الأسئلة الشائعة' : 'Frequently asked questions'}</h2><p>{rtl ? 'إجابات واضحة لمساعدتك على بدء رحلتك.' : 'A few helpful answers as you get to know Finnova.'}</p></div><div className="faq-list">{questions.map(([question, answer], index) => <details className="faq-item" key={question} open={index === 0}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></div></section>
}
