/* المنصة: صفحات ثابتة على مسارات حقيقية (عربي على الأصل، وإنجليزي تحت /en/)،
   المحتوى من content.js، والصفحات بتتولد بـ build.mjs.
   لو غيّرت content.js شغّل: node build.mjs  عشان الصفحات الثابتة تتحدّث. */
(function () {
  const data = window.MEDBLOCKS;
  const blocks = data.blocks;
  const config = data.config;

  /* عنوان الموقع على النت. لو ربط دومين جديد: غيّر origin و base هنا وفي build.mjs. */
  const SITE = { origin: 'https://haleem1822-ai.github.io', base: '/medblocks/' };

  const sitePath = (route, l) => `${SITE.base}${l === 'en' ? 'en/' : ''}${route}`;
  const siteUrl = (route, l) => `${SITE.origin}${sitePath(route, l)}`;
  const asset = (file) => (/^https?:/i.test(file) ? file : `${SITE.base}${file}`);

  let lang = 'ar';

  const T = {
    ar: {
      dir: 'rtl',
      price: `${config.price.amount} ${config.price.currency}`,
      lessonCount: (n) => (n === 2 ? 'درسان' : `${n} دروس`),
      blockCount: (n) => `${n} بلوكات`,
      kind: { anatomy: 'أناتومي', histology: 'هستولوجي', physiology: 'فسيولوجي' },
      nav: { label: 'صفحات المنصة', home: 'الرئيسية', blocks: 'البلوكات', subscribe: 'افتح بلوك' },
      switchLabel: 'اللغة',
      chipFree: 'مجاني',
      chipLocked: 'مقفل',
      lockedNote: 'بيتفتح لما تفتح البلوك',
      videoSlot: 'مكان الفيديو',
      videoHint: 'الفيديو بيتحط هنا',
      videoSoon: 'قريب',
      videoSoonHint: 'الفيديو لسه بيتصور، وهينزل هنا أول ما يخلص.',
      videoPlay: 'اتفرج على الدرس',
      videoOn: { youtube: 'على يوتيوب', vimeo: 'على فيميو', file: 'الفيديو' },
      home: {
        title: 'بلوكات الطب، مشروحة بالعربي',
        fact: 'سنة أولى وتانية طب',
        intro: 'شرح عربي للبلوكات اللي بتدرسها في أول سنتين، والمصطلح الإنجليزي على الشاشة زي ما هو في المحاضرة والامتحان.',
        heroAlt: 'رسم توضيحي لصدر بشري بخط رفيع، والقلب والرئتين متحددين جواه',
        heroCaption: 'رسم توضيحي',
        freeLabel: 'ابدأ من غير ما تدفع',
        freeHeading: 'الفيديوهان المجانيان',
        freeBody: 'اتفرج على الفيديو الأول كامل من غير تسجيل، والتاني بيتصور وهينزل هنا. لو الشرح عجبك، كل بلوك بيتفتح لوحده بـ%price%، دفعة واحدة.',
        blocksHeading: 'البلوكات',
        blocksBody: 'كل بلوك فيه الأناتومي والهستولوجي والفسيولوجي اللي بتخصه، %total% درس في المجموع.',
        howLabel: 'طريقة الشغل',
        howHeading: 'إزاي بتشتغل',
        steps: ['اختار البلوك اللي بتدرسه دلوقتي.', 'شوف الفيديو المجاني، وشوف عناوين باقي دروس البلوك من غير ما تفتحها.', 'افتح البلوك، وتفتح كل فيديوهاته وملفات الأسئلة، وتخش جروب تليجرام للبلوك.'],
        priceLabel: 'السعر',
        priceHeading: 'افتح البلوك',
        priceBody: 'الدفع مرة واحدة للبلوك، مش اشتراك شهري. %price% بتفتح فيديوهات البلوك كلها، وملفات الأسئلة، وجروب تليجرام.',
        cta: 'افتح بلوك بـ%price%',
      },
      blocks: { title: 'البلوكات', intro: 'اختار البلوك اللي بتدرسه. الأساسيات مجاني بالكامل، والباقي بيتفتح بـ%price% للبلوك.', groupLabel: 'كل البلوكات' },
      block: {
        freeHeading: 'دروس مجانية', freeLabel: 'مجاني', lockedHeading: 'دروس البلوك',
        lockedBody: 'دي عناوين الدروس اللي في البلوك. بتتفتح كلها لما تفتح البلوك.',
        priceLabel: 'السعر', openHeading: 'افتح البلوك',
        calloutTitle: '%price% للبلوك، دفعة واحدة',
        calloutBody: 'بتفتح كل دروس البلوك، وملفات الأسئلة، وجروب تليجرام. ولو لسه بتفكر، الفيديو المجاني بيوريك طريقة الشرح.',
        openBlock: 'افتح %name%', allBlocks: 'كل البلوكات',
        question: 'أي سؤال قبل ما تفتح: %handle% على تليجرام.',
        freeHeadingBlock: 'البلوك ده مجاني', freeCalloutTitle: 'من غير ما تدفع',
        freeCalloutBody: 'دروس البلوك ده كلها مفتوحة. لو عايز تفتح بلوك تاني، كل بلوك بـ%price%، دفعة واحدة.',
      },
      subscribe: {
        title: 'افتح بلوك', fact: '%price% للبلوك',
        intro: 'دفعة واحدة للبلوك، مش اشتراك شهري. بتفتح كل فيديوهات البلوك، وملفات الأسئلة، وجروب تليجرام.',
        priceNote: 'للبلوك الواحد، دفعة واحدة', getLabel: 'اللي بتاخده',
        get: ['كل فيديوهات البلوك، من أول درس لآخره.', 'ملف أسئلة آخر كل درس، بالإجابات مشروحة.', 'جروب تليجرام للبلوك، للأسئلة والمتابعة.', 'أي درس جديد يتضاف للبلوك بتفتحه من غير ما تدفع تاني.'],
        howLabel: 'إزاي تفتح البلوك',
        how: ['اختار البلوك اللي محتاجه من صفحة البلوكات.', 'ابعت على تليجرام وقولنا البلوك والجامعة.', 'حوّل %price% على الرقم أو المحفظة اللي هنبعتهالك، وبعد ما التحويل يوصل بنفتحلك البلوك وبتخش جروب تليجرام.'],
        payLabel: 'الدفع', payBody: 'الدفع مرة واحدة، وبيتظبط على تليجرام. مفيش تجديد ومفيش اشتراك شهري.',
        tgLabel: 'تليجرام', tgHeading: 'كلّمنا على تليجرام',
        tgBody: 'أي سؤال قبل ما تدفع، أو بعد ما تفتح البلوك، ابعت على %handle%.', tgCta: 'افتح تليجرام',
      },
      closing: 'الفيديو المجاني شغال من غير تسجيل. باقي الدروس لسه بتتصور، وأول ما تنزل بتفتح للي فاتح البلوك.',
    },
    en: {
      dir: 'ltr',
      price: `${config.price.amount} ${config.price.currencyEn || 'SAR'}`,
      lessonCount: (n) => (n === 1 ? '1 lesson' : `${n} lessons`),
      blockCount: (n) => (n === 1 ? '1 block' : `${n} blocks`),
      kind: { anatomy: 'Anatomy', histology: 'Histology', physiology: 'Physiology' },
      nav: { label: 'Site pages', home: 'Home', blocks: 'Blocks', subscribe: 'Open a block' },
      switchLabel: 'Language',
      chipFree: 'Free',
      chipLocked: 'Locked',
      lockedNote: 'Opens with the block',
      videoSlot: 'Video slot',
      videoHint: 'The lesson video goes here',
      videoSoon: 'Coming soon',
      videoSoonHint: 'Still being filmed. It goes up here as soon as it is ready.',
      videoPlay: 'Watch the lesson',
      videoOn: { youtube: 'on YouTube', vimeo: 'on Vimeo', file: 'Video' },
      home: {
        title: 'Preclinical blocks, explained',
        fact: 'First and second year medicine',
        intro: 'Arabic explanations of the blocks you take in your first two years, with the English term kept on screen exactly as it appears in the lecture and the exam.',
        heroAlt: 'A thin line illustration of a human torso with the heart and lungs marked',
        heroCaption: 'Illustration',
        freeLabel: 'Start free',
        freeHeading: 'The two free videos',
        freeBody: 'Watch the first video in full, no sign-up. The second is still being filmed and goes up here. If the teaching works for you, each block opens on its own for %price%, paid once.',
        blocksHeading: 'Blocks',
        blocksBody: 'Each block holds the anatomy, histology and physiology that belong to it, %total% lessons in all.',
        howLabel: 'How it works',
        howHeading: 'How it works',
        steps: ['Pick the block you are studying right now.', 'Watch the free video and read the lesson titles you have not opened yet.', 'Open the block to get every video, the question files and the block’s Telegram group.'],
        priceLabel: 'Price',
        priceHeading: 'Open a block',
        priceBody: 'One payment per block, not a monthly subscription. %price% opens every video in the block, the question files and the Telegram group.',
        cta: 'Open a block for %price%',
      },
      blocks: { title: 'Blocks', intro: 'Pick the block you are studying. Foundations is free in full; every other block opens for %price%.', groupLabel: 'All blocks' },
      block: {
        freeHeading: 'Free lessons', freeLabel: 'Free', lockedHeading: 'Lessons in this block',
        lockedBody: 'These are the lessons in the block. They all open once you open the block.',
        priceLabel: 'Price', openHeading: 'Open the block',
        calloutTitle: '%price% per block, paid once',
        calloutBody: 'It opens every lesson in the block, the question files and the Telegram group. If you are still deciding, the free video shows you how the teaching works.',
        openBlock: 'Open %name%', allBlocks: 'All blocks',
        question: 'Any question before you open it: %handle% on Telegram.',
        freeHeadingBlock: 'This block is free', freeCalloutTitle: 'Nothing to pay',
        freeCalloutBody: 'Every lesson in this block is open. If you want another block, each one is %price%, paid once.',
      },
      subscribe: {
        title: 'Open a block', fact: '%price% per block',
        intro: 'One payment per block, not a monthly subscription. It opens every video in the block, the question files and the Telegram group.',
        priceNote: 'for one block, paid once', getLabel: 'What you get',
        get: ['Every video in the block, start to finish.', 'A question file at the end of each lesson, with worked answers.', 'The block’s Telegram group, for questions and follow-up.', 'Any lesson added to the block later opens for you at no extra cost.'],
        howLabel: 'How to open a block',
        how: ['Pick the block you need from the blocks page.', 'Message us on Telegram with the block and your university.', 'Send %price% to the number or wallet we give you. Once it arrives we open the block and add you to the Telegram group.'],
        payLabel: 'Payment', payBody: 'One payment, arranged on Telegram. No renewal, no monthly subscription.',
        tgLabel: 'Telegram', tgHeading: 'Message us on Telegram',
        tgBody: 'Any question before you pay, or after you open the block, message %handle%.', tgCta: 'Open Telegram',
      },
      closing: 'The free video is live without sign-up. The rest are still being filmed, and open to anyone holding the block as soon as they land.',
    },
  };

  const ICON_ATTR = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';
  const ICONS = {
    basics: `<svg ${ICON_ATTR}><path d="M12 3.2l8 4.3-8 4.3-8-4.3 8-4.3z"/><path d="M4 12l8 4.3 8-4.3"/><path d="M4 16.4l8 4.3 8-4.3"/></svg>`,
    msk: `<svg ${ICON_ATTR}><path d="M16.9 10.1c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-7 7c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z"/></svg>`,
    cardio: `<svg ${ICON_ATTR}><path d="M12 20.2c-1.2-.8-7-4.4-7-9.1A3.9 3.9 0 0 1 12 8.3a3.9 3.9 0 0 1 7 2.8c0 4.7-5.8 8.3-7 9.1z"/><path d="M7.4 12.6h2.2l1.2-2.4 1.7 4.4 1.2-2h2.9"/></svg>`,
    renal: `<svg ${ICON_ATTR}><path d="M15.1 4.3c2.6 0 4.6 2.3 4.6 5.5 0 3.9-2.9 6.1-5.3 8-1.1.9-2.6 1-3.5.2-1-.8-1-2.3-.3-3.6.7-1.3.6-2.4 0-3.8-.8-1.8-.3-3.4 1-4.5 1-.9 2.4-1.8 3.5-1.8z"/><path d="M13.4 17.6c0 1.3.6 2.2 1.7 2.8"/></svg>`,
    git: `<svg ${ICON_ATTR}><path d="M12.2 12.4a1.8 1.8 0 1 1-1.8 1.8 3.6 3.6 0 0 0 3.6 3.6 5.4 5.4 0 0 0 5.4-5.4 7.2 7.2 0 0 0-7.2-7.2A9 9 0 0 0 3.2 14.2"/></svg>`,
    neuro: `<svg ${ICON_ATTR}><path d="M12 6a3 3 0 0 0-5.2 1.5 3 3 0 0 0-1.5 4.7 3 3 0 0 0 1.3 4.3A3 3 0 0 0 12 18.5"/><path d="M12 6a3 3 0 0 1 5.2 1.5 3 3 0 0 1 1.5 4.7 3 3 0 0 1-1.3 4.3A3 3 0 0 1 12 18.5"/><path d="M12 6v12.5"/><path d="M12 18.5v2.3"/><path d="M9.4 9.6h1.4M9.7 13.4h1.3M13.2 9.6h1.4M13 13.4h1.3"/></svg>`,
  };

  const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fill = (template, values) => Object.keys(values).reduce((text, key) => text.split(`%${key}%`).join(values[key]), template);
  const totalLessons = blocks.reduce((total, block) => total + block.lessons.length, 0);
  const findBlock = (slug) => blocks.find((block) => block.slug === slug);

  const name = (block) => (lang === 'ar' ? block.name : block.english);
  const subName = (block) => (lang === 'ar' ? block.english : block.name);
  const summary = (block) => (lang === 'ar' ? block.summary : block.summaryEn);
  const where = (block) => (lang === 'ar' ? block.where : block.whereEn);
  const lessonTitle = (lesson) => (lang === 'ar' ? lesson.title : lesson.term);
  const lessonTerm = (lesson) => (lang === 'ar' ? lesson.term : '');

  const icon = (slug) => `<span class="mb-block-icon">${ICONS[slug] || ''}</span>`;

  function videoHref(video) {
    if (video.provider === 'youtube') return `https://www.youtube.com/watch?v=${video.id}`;
    if (video.provider === 'vimeo') return `https://vimeo.com/${video.id}`;
    return video.id;
  }

  function player(lesson, t) {
    if (lesson.video && lesson.video.provider === 'file') {
      const poster = lesson.video.poster ? ` poster="${esc(asset(lesson.video.poster))}"` : '';
      return `<video class="mb-video" controls playsinline preload="metadata"${poster}>
        <source src="${esc(asset(lesson.video.id))}" type="video/mp4">
        <a class="mb-player-link" href="${esc(asset(lesson.video.id))}">${t.videoPlay}</a>
      </video>`;
    }
    if (lesson.video) {
      return `<a class="mb-player mb-player-link" href="${esc(videoHref(lesson.video))}" target="_blank" rel="noreferrer">
        <span class="mb-play" aria-hidden="true"></span>
        <span class="mb-player-label">${t.videoPlay}</span>
        <span class="mb-player-hint">${t.videoOn[lesson.video.provider]}</span>
      </a>`;
    }
    if (lesson.comingSoon) {
      return `<div class="mb-player mb-player-soon">
        <span class="mb-chip mb-chip-soon">${t.videoSoon}</span>
        <span class="mb-player-hint">${t.videoSoonHint}</span>
      </div>`;
    }
    return `<div class="mb-player">
      <span class="mb-play" aria-hidden="true"></span>
      <span class="mb-player-label">${t.videoSlot}</span>
      <span class="mb-player-hint">${t.videoHint}</span>
    </div>`;
  }

  function freeLessonCard(lesson, t) {
    const term = lessonTerm(lesson);
    return `<article class="mb-lesson">
      <div class="mb-lesson-head"><span class="mb-chip mb-chip-free">${t.chipFree}</span><span class="mb-kind mb-kind-${lesson.kind}">${t.kind[lesson.kind]}</span></div>
      <h3 class="mb-lesson-title">${esc(lessonTitle(lesson))}</h3>
      ${term ? `<p class="mb-lesson-term">${esc(term)}</p>` : ''}
      ${player(lesson, t)}
    </article>`;
  }

  function lockedLessonCard(lesson, t) {
    const term = lessonTerm(lesson);
    return `<article class="mb-lesson mb-lesson-locked">
      <div class="mb-lesson-head"><span class="mb-chip">${t.chipLocked}</span><span class="mb-kind mb-kind-${lesson.kind}">${t.kind[lesson.kind]}</span></div>
      <h3 class="mb-lesson-title">${esc(lessonTitle(lesson))}</h3>
      ${term ? `<p class="mb-lesson-term">${esc(term)}</p>` : ''}
      <p class="mb-lesson-note">${t.lockedNote}</p>
    </article>`;
  }

  function blockCard(block, t) {
    const place = where(block);
    return `<a class="mb-block-card mb-accent-${block.slug}" href="${sitePath(`blocks/${block.slug}/`, lang)}">
      <div class="mb-block-top">
        <span class="mb-chip${block.free ? ' mb-chip-free' : ''}">${block.free ? t.chipFree : t.price}</span>
        <span class="mb-block-count">${t.lessonCount(block.lessons.length)}</span>
      </div>
      <h3 class="mb-block-title">${icon(block.slug)}<span>${esc(name(block))}</span></h3>
      <p class="mb-block-term">${esc(subName(block))}</p>
      ${place ? `<p class="mb-block-where">${esc(place)}</p>` : ''}
    </a>`;
  }

  function blockGrid(t, withSummary) {
    return `<div class="mb-grid">${blocks
      .map((block) => `<div class="mb-grid-item">${blockCard(block, t)}${withSummary ? `<p class="mb-block-summary">${esc(summary(block))}</p>` : ''}</div>`)
      .join('')}</div>`;
  }

  function header(t, title, fact, intro, iconHtml) {
    return `<header class="mb-header">
      <h1 class="mb-title">${iconHtml || ''}<span>${esc(title)}</span></h1>
      ${fact ? `<p class="mb-fact">${esc(fact)}</p>` : ''}
      ${intro ? `<p class="mb-intro">${esc(intro)}</p>` : ''}
    </header>`;
  }

  function group(label, heading, body) {
    return `<section class="mb-group">
      ${label ? `<p class="mb-group-label">${esc(label)}</p>` : ''}
      ${heading ? `<h2 class="mb-group-heading">${esc(heading)}</h2>` : ''}
      ${body}
    </section>`;
  }

  function steps(items) {
    return `<ol class="mb-steps">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>`;
  }

  function home(t) {
    const free = blocks.flatMap((block) => block.lessons.filter((lesson) => lesson.free));
    return [
      `<section class="mb-hero-panel">
        ${header(t, t.home.title, t.home.fact, t.home.intro)}
        <figure class="mb-hero"><img src="${asset('cover-art.png')}" alt="${esc(t.home.heroAlt)}" width="1600" height="900" loading="lazy"><figcaption>${t.home.heroCaption}</figcaption></figure>
      </section>`,
      group(t.home.freeLabel, t.home.freeHeading,
        `<p>${esc(fill(t.home.freeBody, { price: t.price }))}</p>
         <div class="mb-grid mb-grid-free">${free.map((lesson) => freeLessonCard(lesson, t)).join('')}</div>`),
      group(t.blockCount(blocks.length), t.home.blocksHeading,
        `<p>${esc(fill(t.home.blocksBody, { total: String(totalLessons) }))}</p>${blockGrid(t, false)}`),
      group(t.home.howLabel, t.home.howHeading, steps(t.home.steps)),
      group(t.home.priceLabel, t.home.priceHeading,
        `<p>${esc(fill(t.home.priceBody, { price: t.price }))}</p>
         <a class="mb-cta" href="${sitePath('subscribe/', lang)}">${esc(fill(t.home.cta, { price: t.price }))}</a>`),
    ].join('');
  }

  function blocksPage(t) {
    return [
      header(t, t.blocks.title, `${t.blockCount(blocks.length)} · ${t.lessonCount(totalLessons)}`, fill(t.blocks.intro, { price: t.price })),
      group(t.blocks.groupLabel, '', blockGrid(t, true)),
    ].join('');
  }

  function blockPage(slug, t) {
    const block = findBlock(slug);
    if (!block) {
      return group('', t.blocks.title, `<a class="mb-cta mb-cta-secondary" href="${sitePath('blocks/', lang)}">${t.block.allBlocks}</a>`);
    }
    const free = block.lessons.filter((lesson) => lesson.free);
    const locked = block.lessons.filter((lesson) => !lesson.free);
    const place = where(block);
    const parts = [header(t, name(block), subName(block), place ? `${summary(block)} ${place}.` : summary(block), `<span class="mb-title-icon">${ICONS[block.slug] || ''}</span>`)];
    if (free.length) parts.push(group(t.block.freeLabel, t.block.freeHeading, `<div class="mb-grid">${free.map((lesson) => freeLessonCard(lesson, t)).join('')}</div>`));
    if (locked.length) parts.push(group(t.lessonCount(locked.length), t.block.lockedHeading, `<p>${t.block.lockedBody}</p><div class="mb-grid">${locked.map((lesson) => lockedLessonCard(lesson, t)).join('')}</div>`));
    parts.push(block.free
      ? group(t.block.priceLabel, t.block.freeHeadingBlock,
        `<div class="mb-callout"><span class="mb-callout-title">${t.block.freeCalloutTitle}</span><p>${esc(fill(t.block.freeCalloutBody, { price: t.price }))}</p></div>
         <a class="mb-cta" href="${sitePath('subscribe/', lang)}">${esc(fill(t.home.cta, { price: t.price }))}</a>`)
      : group(t.block.priceLabel, t.block.openHeading,
        `<div class="mb-callout"><span class="mb-callout-title">${esc(fill(t.block.calloutTitle, { price: t.price }))}</span><p>${t.block.calloutBody}</p></div>
         <div class="mb-actions">
           <a class="mb-cta" href="${sitePath('subscribe/', lang)}">${esc(fill(t.block.openBlock, { name: name(block) }))}</a>
           <a class="mb-cta mb-cta-secondary" href="${sitePath('blocks/', lang)}">${t.block.allBlocks}</a>
         </div>
         <p>${esc(t.block.question.split('%handle%')[0])}<bdi dir="ltr"><a href="${esc(config.telegramUrl)}" target="_blank" rel="noreferrer">${esc(config.telegramHandle || '@Ahmed_3bdelhalem')}</a></bdi>${esc(t.block.question.split('%handle%')[1] || '')}</p>`));
    return parts.join('');
  }

  function subscribePage(t) {
    return [
      header(t, t.subscribe.title, fill(t.subscribe.fact, { price: t.price }), t.subscribe.intro),
      `<div class="mb-price"><span class="mb-price-amount">${t.price}</span><span class="mb-price-note">${t.subscribe.priceNote}</span></div>`,
      group(t.subscribe.getLabel, '', steps(t.subscribe.get)),
      group(t.subscribe.howLabel, '', steps(t.subscribe.how.map((step) => fill(step, { price: t.price })))),
      group(t.subscribe.payLabel, '', `<p>${t.subscribe.payBody}</p>`),
      group(t.subscribe.tgLabel, t.subscribe.tgHeading,
        `<p>${esc(t.subscribe.tgBody.split('%handle%')[0])}<bdi dir="ltr">${esc(config.telegramHandle || '@Ahmed_3bdelhalem')}</bdi>${esc(t.subscribe.tgBody.split('%handle%')[1] || '')}</p>
         <a class="mb-cta" href="${esc(config.telegramUrl)}" target="_blank" rel="noreferrer">${t.subscribe.tgCta}</a>`),
    ].join('');
  }

  function topbar(route, t) {
    const links = [
      ['', t.nav.home, route === ''],
      ['blocks/', t.nav.blocks, route === 'blocks/' || route.startsWith('blocks/')],
      ['subscribe/', t.nav.subscribe, route === 'subscribe/'],
    ];
    return `<div class="mb-topbar">
      <nav class="mb-nav" aria-label="${t.nav.label}">${links
        .map(([target, label, active]) => `<a href="${sitePath(target, lang)}"${active ? ' aria-current="page"' : ''}>${label}</a>`)
        .join('')}</nav>
      <div class="mb-lang" role="group" aria-label="${t.switchLabel}">
        <a href="${sitePath(route, 'ar')}" hreflang="ar" lang="ar"${lang === 'ar' ? ' aria-current="true"' : ''}>عربي</a>
        <a href="${sitePath(route, 'en')}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>English</a>
      </div>
    </div>`;
  }

  /* عناوين ووصف كل صفحة، لكل لغة، عشان جوجل واللينكات المشتركة. */
  function meta(route, t) {
    const block = route.startsWith('blocks/') ? findBlock(route.slice('blocks/'.length, -1)) : null;
    if (route === '') {
      return {
        title: `MedBlocks — ${t.home.title}`,
        description: t.home.intro,
      };
    }
    if (route === 'blocks/') {
      return {
        title: `${t.blocks.title} · ${t.blockCount(blocks.length)} — MedBlocks`,
        description: `${t.blockCount(blocks.length)} · ${t.lessonCount(totalLessons)}. ${fill(t.blocks.intro, { price: t.price })}`,
      };
    }
    if (block) {
      const place = where(block);
      return {
        title: `${name(block)} (${subName(block)}) — MedBlocks`,
        description: `${summary(block)}${place ? ` ${place}.` : ''} ${t.lessonCount(block.lessons.length)}.`,
      };
    }
    if (route === 'subscribe/') {
      return {
        title: `${t.subscribe.title} · ${t.price} — MedBlocks`,
        description: t.subscribe.intro,
      };
    }
    return { title: `MedBlocks — ${t.home.title}`, description: t.home.intro };
  }

  function pageKind(route) {
    if (route === '') return { page: 'home', block: '' };
    if (route === 'blocks/') return { page: 'blocks', block: '' };
    if (route === 'subscribe/') return { page: 'subscribe', block: '' };
    if (route.startsWith('blocks/')) return { page: 'block', block: route.slice('blocks/'.length, -1) };
    return { page: 'other', block: '' };
  }

  /* بيرجّع الصفحة كاملة كبيانات: المحتوى والعنوان والوصف والكانونيكال. */
  function renderPage(pageLang, route) {
    lang = pageLang === 'en' ? 'en' : 'ar';
    const t = T[lang];
    const kind = pageKind(route);
    let body;
    if (kind.page === 'home') body = home(t);
    else if (kind.page === 'blocks') body = blocksPage(t);
    else if (kind.page === 'block') body = blockPage(kind.block, t);
    else if (kind.page === 'subscribe') body = subscribePage(t);
    else body = group('', t.blocks.title, `<a class="mb-cta mb-cta-secondary" href="${sitePath('', lang)}">${t.nav.home}</a>`);
    const info = meta(route, t);
    return {
      lang,
      dir: t.dir,
      route,
      page: kind.page,
      block: kind.block,
      title: info.title,
      description: info.description,
      canonical: siteUrl(route, lang),
      alternates: { ar: siteUrl(route, 'ar'), en: siteUrl(route, 'en') },
      body: `${topbar(route, t)}${body}<p class="mb-closing">${t.closing}</p>`,
    };
  }

  /* المسار الحالي → اللغة والصفحة */
  function parseLocation(pathname) {
    let rest = pathname.indexOf(SITE.base) === 0 ? pathname.slice(SITE.base.length) : pathname.replace(/^\/+/, '');
    let pageLang = 'ar';
    if (rest === 'en' || rest.indexOf('en/') === 0) {
      pageLang = 'en';
      rest = rest.slice(2).replace(/^\/+/, '');
    }
    rest = rest.replace(/\/+$/, '');
    return { lang: pageLang, route: rest ? `${rest}/` : '' };
  }

  /* روابط قديمة بالهاش (#/blocks/cardio) تتحول للمسار الجديد */
  function legacyHashRedirect() {
    const hash = location.hash || '';
    if (hash.indexOf('#/') !== 0) return false;
    const clean = hash.slice(1).replace(/\/+$/, '');
    const route = clean === '' ? '' : `${clean.slice(1)}/`;
    location.replace(sitePath(route, parseLocation(location.pathname).lang));
    return true;
  }

  function boot() {
    if (legacyHashRedirect()) return;
    const app = document.getElementById('app');
    if (!app) return;
    const here = parseLocation(location.pathname);
    const page = renderPage(here.lang, here.route);
    document.documentElement.lang = page.lang;
    document.documentElement.dir = page.dir;
    document.title = page.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', page.description);
    app.dataset.page = page.page;
    if (page.block) app.dataset.block = page.block; else delete app.dataset.block;
    app.innerHTML = page.body;
  }

  window.MB = { renderPage, parseLocation, sitePath, siteUrl, SITE, routes: () => ['', 'blocks/', ...blocks.map((block) => `blocks/${block.slug}/`), 'subscribe/'] };

  if (typeof document !== 'undefined' && document.getElementById && document.getElementById('app')) boot();
})();
