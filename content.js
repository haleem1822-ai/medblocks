/* محتوى المنصة. عدّل هنا بس: البلوكات، الدروس، ولينكات الفيديوهات.
   الفيديو بيتحط كده جوه الدرس:
   video: { provider: 'youtube', id: 'VIDEO_ID' }
   أو
   video: { provider: 'vimeo', id: 'VIDEO_ID' }
   أو
   video: { provider: 'file', id: 'https://example.com/lesson.mp4' }
   ملف mp4 جوه الريبو بيتشغل على الصفحة نفسها (مش لينك برة):
   video: { provider: 'file', id: 'media/lesson-01.mp4', poster: 'media/lesson-01-poster.jpg' }
   لو الدرس لسه بيتصور: comingSoon: true
   سيبها فاضية وهيظهر مكان الفيديو. */

window.MEDBLOCKS = {
  config: {
    name: 'MedBlocks',
    // سعر البلوك الواحد، دفعة واحدة
    price: { amount: 200, currency: 'ريال', currencyEn: 'SAR' },
    // لينك تليجرام اللي الطالب بيكلمك عليه، مثال: 'https://t.me/yourhandle'
    telegramUrl: 'https://t.me/Ahmed_3bdelhalem',
  },

  blocks: [
    {
      slug: 'basics',
      name: 'الأساسيات',
      english: 'Foundations',
      summary: 'الحاجتين اللي كل بلوك بعدهم مبني عليهم: مصطلحات الأناتومي، والأنسجة الأساسية الأربعة.', summaryEn: 'The two things every block after it is built on: anatomy terminology and the four basic tissues.',
      free: true,
      lessons: [
        { title: 'مدخل الأناتومي: المصطلحات والاتجاهات', term: 'Anatomy: terminology and planes', kind: 'anatomy', free: true, video: { provider: 'file', id: 'media/lesson-01-anatomy-terminology.mp4', poster: 'media/lesson-01-poster.jpg' } },
        { title: 'الأنسجة الأساسية الأربعة', term: 'The four basic tissues', kind: 'histology', free: true, comingSoon: true },
      ],
    },
    {
      slug: 'msk',
      name: 'العضلي الهيكلي والجلد',
      english: 'Musculoskeletal and Skin',
      summary: 'الطرف العلوي والسفلي، العمود الفقري والحوض، العظام والغضاريف، والعضلة والجلد.', summaryEn: 'Upper and lower limb, spine and pelvis, bone and cartilage, muscle and skin.',
      where: 'سنة أولى في الفيصل', whereEn: 'Year 1 at Alfaisal',
      lessons: [
        { title: 'أناتومي الطرف العلوي', term: 'Upper limb', kind: 'anatomy' },
        { title: 'أناتومي الطرف السفلي', term: 'Lower limb', kind: 'anatomy' },
        { title: 'العمود الفقري والحوض', term: 'Spine and pelvis', kind: 'anatomy' },
        { title: 'هستولوجي العظام والغضاريف', term: 'Bone and cartilage', kind: 'histology' },
        { title: 'فسيولوجي العضلة', term: 'Muscle physiology', kind: 'physiology' },
        { title: 'الجلد وملحقاته', term: 'Skin and appendages', kind: 'histology' },
      ],
    },
    {
      slug: 'cardio',
      name: 'القلب والدورة',
      english: 'Circulation and Breathing',
      summary: 'الصدر والقلب والأوعية، هستولوجي القلب، الدورة القلبية، وتنظيم ضغط الدم وأساسيات تخطيط القلب.', summaryEn: 'Thorax, heart and vessels, cardiac histology, the cardiac cycle, blood pressure and the basics of ECG.',
      where: 'سنة أولى في الملك فيصل والراجحي، وسنة تانية في الفيصل', whereEn: 'Year 1 at King Faisal and Al-Rajhi, year 2 at Alfaisal',
      lessons: [
        { title: 'أناتومي الصدر والقلب', term: 'Thorax and heart', kind: 'anatomy' },
        { title: 'الأوعية الدموية والمنصف', term: 'Vessels and mediastinum', kind: 'anatomy' },
        { title: 'هستولوجي القلب', term: 'Cardiac histology', kind: 'histology' },
        { title: 'الدورة القلبية', term: 'The cardiac cycle', kind: 'physiology' },
        { title: 'تنظيم ضغط الدم', term: 'Blood pressure regulation', kind: 'physiology' },
        { title: 'أساسيات تخطيط القلب', term: 'ECG basics', kind: 'physiology' },
      ],
    },
    {
      slug: 'renal',
      name: 'الكلى والجهاز البولي',
      english: 'Renal and Urinary',
      summary: 'الكلى والحوض من الأناتومي للهستولوجي، والترشيح وإعادة الامتصاص، وتوازن الماء والصوديوم والأحماض.', summaryEn: 'Kidney and urinary tract from anatomy to histology, filtration and reabsorption, water, sodium and acid-base balance.',
      lessons: [
        { title: 'أناتومي الكلى والحوض', term: 'Kidney and urinary tract', kind: 'anatomy' },
        { title: 'هستولوجي الكلية', term: 'Renal histology', kind: 'histology' },
        { title: 'الترشيح وإعادة الامتصاص', term: 'Filtration and reabsorption', kind: 'physiology' },
        { title: 'توازن الماء والصوديوم', term: 'Water and sodium balance', kind: 'physiology' },
        { title: 'الأحماض والقواعد', term: 'Acid-base balance', kind: 'physiology' },
      ],
    },
    {
      slug: 'git',
      name: 'الهضمي والدفاع',
      english: 'Digestion and Defense',
      summary: 'البطن والجهاز الهضمي، هستولوجي القناة، الهضم والامتصاص، والكبد والبنكرياس.', summaryEn: 'Abdomen and gut, GI histology, digestion and absorption, liver and pancreas.',
      where: 'سنة أولى في الفيصل والراجحي', whereEn: 'Year 1 at Alfaisal and Al-Rajhi',
      lessons: [
        { title: 'أناتومي البطن', term: 'Abdomen', kind: 'anatomy' },
        { title: 'هستولوجي الجهاز الهضمي', term: 'GI histology', kind: 'histology' },
        { title: 'الهضم والامتصاص', term: 'Digestion and absorption', kind: 'physiology' },
        { title: 'الكبد والبنكرياس', term: 'Liver and pancreas', kind: 'anatomy' },
        { title: 'المناعة في الأمعاء', term: 'Gut immunity', kind: 'histology' },
      ],
    },
    {
      slug: 'neuro',
      name: 'العصبي والحس',
      english: 'Mind and Motion',
      summary: 'الدماغ والنخاع والمسارات، النسيج العصبي، وفسيولوجي الأعصاب والحس والحركة.', summaryEn: 'Brain, spinal cord and tracts, neural tissue, and the physiology of nerves, sensation and movement.',
      where: 'سنة أولى في الملك فيصل والراجحي', whereEn: 'Year 1 at King Faisal and Al-Rajhi',
      lessons: [
        { title: 'أناتومي الدماغ', term: 'Brain', kind: 'anatomy' },
        { title: 'النخاع الشوكي والمسارات', term: 'Spinal cord and tracts', kind: 'anatomy' },
        { title: 'هستولوجي النسيج العصبي', term: 'Neural tissue', kind: 'histology' },
        { title: 'فسيولوجي الأعصاب', term: 'Nerve physiology', kind: 'physiology' },
        { title: 'الحس والحركة', term: 'Sensation and movement', kind: 'physiology' },
      ],
    },
  ],
};
