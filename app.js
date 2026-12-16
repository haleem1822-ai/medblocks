/* المنصة: توجيه بسيط بالهاش، عربي وإنجليزي، ومحتوى من content.js */
(function () {
  const data = window.MEDBLOCKS;
  const blocks = data.blocks;
  const config = data.config;
  const app = document.getElementById('app');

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
        freeBody: 'اتفرج عليهم كامل من غير تسجيل. لو الشرح عجبك، كل بلوك بيتفتح لوحده بـ%price%، دفعة واحدة.',
        blocksHeading: 'البلوكات',
        blocksBody: 'كل بلوك فيه الأناتومي والهستولوجي والفسيولوجي اللي بتخصه، %total% درس في المجموع.',
        howLabel: 'طريقة الشغل',
        howHeading: 'إزاي بتشتغل',
        steps: ['اختار البلوك اللي بتدرسه دلوقتي.', 'شوف الفيديوهين المجانيين، وشوف عناوين باقي دروس البلوك من غير ما تفتحها.', 'افتح البلوك، وتفتح كل فيديوهاته وملفات الأسئلة، وتخش جروب تليجرام للبلوك.'],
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
        calloutBody: 'بتفتح كل دروس البلوك، وملفات الأسئلة، وجروب تليجرام. ولو لسه بتفكر، الفيديوهين المجانيين بيوروك طريقة الشرح.',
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
      closing: 'الفيديوهان المجانيان شغالين من غير تسجيل. باقي الدروس لسه بتتصور، وأول ما تنزل بتفتح للي فاتح البلوك.',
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
        freeBody: 'Watch both in full, no sign-up. If the teaching works for you, each block opens on its own for %price%, paid once.',
        blocksHeading: 'Blocks',
        blocksBody: 'Each block holds the anatomy, histology and physiology that belong to it, %total% lessons in all.',
        howLabel: 'How it works',
        howHeading: 'How it works',
        steps: ['Pick the block you are studying right now.', 'Watch the two free videos and read the lesson titles you have not opened yet.', 'Open the block to get every video, the question files and the block’s Telegram group.'],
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
        calloutBody: 'It opens every lesson in the block, the question files and the Telegram group. If you are still deciding, the two free videos show you how the teaching works.',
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
      closing: 'The two free videos are live without sign-up. The rest are still being filmed, and open to anyone holding the block as soon as they land.',
    },
  };

  let lang = 'ar';
  try { lang = localStorage.getItem('medblocks-lang') === 'en' ? 'en' : 'ar'; } catch (e) { lang = 'ar'; }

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

  function videoHref(video) {
    if (video.provider === 'youtube') return `https://www.youtube.com/watch?v=${video.id}`;
    if (video.provider === 'vimeo') return `https://vimeo.com/${video.id}`;
    return video.id;
  }

  function player(lesson, t) {
    if (lesson.video) {
      return `<a class="mb-player mb-player-link" href="${esc(videoHref(lesson.video))}" target="_blank" rel="noreferrer">
        <span class="mb-play" aria-hidden="true"></span>
        <span class="mb-player-label">${t.videoPlay}</span>
        <span class="mb-player-hint">${t.videoOn[lesson.video.provider]}</span>
      </a>`;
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
      <div class="mb-lesson-head"><span class="mb-chip mb-chip-free">${t.chipFree}</span><span class="mb-kind">${t.kind[lesson.kind]}</span></div>
      <h3 class="mb-lesson-title">${esc(lessonTitle(lesson))}</h3>
      ${term ? `<p class="mb-lesson-term">${esc(term)}</p>` : ''}
      ${player(lesson, t)}
    </article>`;
  }

  function lockedLessonCard(lesson, t) {
    const term = lessonTerm(lesson);
    return `<article class="mb-lesson mb-lesson-locked">
      <div class="mb-lesson-head"><span class="mb-chip">${t.chipLocked}</span><span class="mb-kind">${t.kind[lesson.kind]}</span></div>
      <h3 class="mb-lesson-title">${esc(lessonTitle(lesson))}</h3>
      ${term ? `<p class="mb-lesson-term">${esc(term)}</p>` : ''}
      <p class="mb-lesson-note">${t.lockedNote}</p>
    </article>`;
  }

  function blockCard(block, t) {
    const place = where(block);
    return `<a class="mb-block-card" href="#/blocks/${block.slug}">
      <div class="mb-block-top">
        <span class="mb-chip${block.free ? ' mb-chip-free' : ''}">${block.free ? t.chipFree : t.price}</span>
        <span class="mb-block-count">${t.lessonCount(block.lessons.length)}</span>
      </div>
      <h3 class="mb-block-title">${esc(name(block))}</h3>
      <p class="mb-block-term">${esc(subName(block))}</p>
      ${place ? `<p class="mb-block-where">${esc(place)}</p>` : ''}
    </a>`;
  }

  function blockGrid(t, withSummary) {
    return `<div class="mb-grid">${blocks
      .map((block) => `<div class="mb-grid-item">${blockCard(block, t)}${withSummary ? `<p class="mb-block-summary">${esc(summary(block))}</p>` : ''}</div>`)
      .join('')}</div>`;
  }

  function header(t, title, fact, intro) {
    return `<header class="mb-header">
      <h1 class="mb-title">${esc(title)}</h1>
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
      header(t, t.home.title, t.home.fact, t.home.intro),
      `<figure class="mb-hero" style="margin:0"><img src="cover.png" alt="${esc(t.home.heroAlt)}" width="1600" height="900" loading="lazy"><figcaption>${t.home.heroCaption}</figcaption></figure>`,
      group(t.home.freeLabel, t.home.freeHeading,
        `<p>${esc(fill(t.home.freeBody, { price: t.price }))}</p>
         <div class="mb-grid mb-grid-free">${free.map((lesson) => freeLessonCard(lesson, t)).join('')}</div>`),
      group(t.blockCount(blocks.length), t.home.blocksHeading,
        `<p>${esc(fill(t.home.blocksBody, { total: String(totalLessons) }))}</p>${blockGrid(t, false)}`),
      group(t.home.howLabel, t.home.howHeading, steps(t.home.steps)),
      group(t.home.priceLabel, t.home.priceHeading,
        `<p>${esc(fill(t.home.priceBody, { price: t.price }))}</p>
         <a class="mb-cta" href="#/subscribe">${esc(fill(t.home.cta, { price: t.price }))}</a>`),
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
      return group('', t.blocks.title, `<a class="mb-cta mb-cta-secondary" href="#/blocks">${t.block.allBlocks}</a>`);
    }
    const free = block.lessons.filter((lesson) => lesson.free);
    const locked = block.lessons.filter((lesson) => !lesson.free);
    const place = where(block);
    const parts = [header(t, name(block), subName(block), place ? `${summary(block)} ${place}.` : summary(block))];
    if (free.length) parts.push(group(t.block.freeLabel, t.block.freeHeading, `<div class="mb-grid">${free.map((lesson) => freeLessonCard(lesson, t)).join('')}</div>`));
    if (locked.length) parts.push(group(t.lessonCount(locked.length), t.block.lockedHeading, `<p>${t.block.lockedBody}</p><div class="mb-grid">${locked.map((lesson) => lockedLessonCard(lesson, t)).join('')}</div>`));
    parts.push(block.free
      ? group(t.block.priceLabel, t.block.freeHeadingBlock,
        `<div class="mb-callout"><span class="mb-callout-title">${t.block.freeCalloutTitle}</span><p>${esc(fill(t.block.freeCalloutBody, { price: t.price }))}</p></div>
         <a class="mb-cta" href="#/subscribe">${esc(fill(t.home.cta, { price: t.price }))}</a>`)
      : group(t.block.priceLabel, t.block.openHeading,
        `<div class="mb-callout"><span class="mb-callout-title">${esc(fill(t.block.calloutTitle, { price: t.price }))}</span><p>${t.block.calloutBody}</p></div>
         <div class="mb-actions">
           <a class="mb-cta" href="#/subscribe">${esc(fill(t.block.openBlock, { name: name(block) }))}</a>
           <a class="mb-cta mb-cta-secondary" href="#/blocks">${t.block.allBlocks}</a>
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

  function topbar(path, t) {
    const links = [
      ['#/', t.nav.home, path === '/'],
      ['#/blocks', t.nav.blocks, path === '/blocks' || path.startsWith('/blocks/')],
      ['#/subscribe', t.nav.subscribe, path === '/subscribe'],
    ];
    return `<div class="mb-topbar">
      <nav class="mb-nav" aria-label="${t.nav.label}">${links
        .map(([href, label, active]) => `<a href="${href}"${active ? ' aria-current="page"' : ''}>${label}</a>`)
        .join('')}</nav>
      <div class="mb-lang" role="group" aria-label="${t.switchLabel}">
        <button type="button" data-lang="ar" aria-pressed="${lang === 'ar'}" lang="ar">عربي</button>
        <button type="button" data-lang="en" aria-pressed="${lang === 'en'}" lang="en">English</button>
      </div>
    </div>`;
  }

  function render() {
    const t = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    const path = (location.hash.replace(/^#/, '') || '/').replace(/\/+$/, '') || '/';
    let body;
    if (path === '/') body = home(t);
    else if (path === '/blocks') body = blocksPage(t);
    else if (path.startsWith('/blocks/')) body = blockPage(path.slice('/blocks/'.length), t);
    else if (path === '/subscribe') body = subscribePage(t);
    else body = group('', t.blocks.title, `<a class="mb-cta mb-cta-secondary" href="#/">${t.nav.home}</a>`);

    app.innerHTML = `${topbar(path, t)}${body}<p class="mb-closing">${t.closing}</p>`;
    app.querySelectorAll('[data-lang]').forEach((button) => {
      button.addEventListener('click', () => {
        lang = button.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
        try { localStorage.setItem('medblocks-lang', lang); } catch (e) { /* private mode */ }
        render();
      });
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
