export const locales = ['en', 'ar'];
export const defaultLocale = 'en';

export const dict = {
  en: {
    dir: 'ltr', brand: 'ATTARA', tagline: 'Oud, attar and bakhoor, blended in Alexandria',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'Shop', about: 'About', cart: 'Cart', admin: 'Admin' },
    hero: {
      kicker: 'Blended by hand · Alexandria',
      title: 'Oud, attar and bakhoor',
      sub: 'Eleven things only: oud oils, single attars, hand-pressed bakhoor and the brass to burn it in. Order online, pay by transfer, and the order is confirmed by hand before it ships.',
      cta: 'Shop the house',
    },
    search: { label: 'Search the shop', placeholder: 'Search oud, rose, bakhoor or brass', button: 'Search' },
    filters: { all: 'All', categories: 'Sections', results: 'items' },
    product: { add: 'Add to cart', added: 'Added', stock: 'In stock', out: 'Out of stock', specs: 'Details', back: 'Back to the shop', qty: 'Quantity' },
    cart: { title: 'Your cart', empty: 'Your cart is empty.', remove: 'Remove', total: 'Total', checkout: 'Continue to checkout', continue: 'Keep shopping', items: 'items' },
    checkout: {
      title: 'Checkout',
      intro: 'Demo checkout on a portfolio shop: the catalogue is sample stock, no transfer is expected, and any order placed here is a sample.',
      name: 'Full name', phone: 'Phone number', address: 'Address', city: 'City', note: 'Order note (optional)',
      submit: 'Place the order',
      payTitle: 'How this demo works',
      payBody: 'Nothing is charged here and no transfer is expected. The items are sample stock for a portfolio piece. 01203151804 is Ahmed\u2019s contact number if you have a question about the build, not a payment instruction for these items.',
      ref: 'Reference (optional, demo)',
      demo: 'Demo checkout: sample stock, no card, no gateway, no transfer expected. Your contact details go to Ahmed privately on WhatsApp and are not saved on this site.',
      waTitle: 'Send this sample order on WhatsApp',
      waBody: 'Your name, phone and address are not saved on this site. They go to Ahmed privately on WhatsApp with your order number, items and total, so he can see the flow working. Nothing is shipped and nothing is charged.',
      waBtn: 'Send the order on WhatsApp', waOrder: 'See the order page',
    },
    order: { title: 'Sample order placed', body: 'This is a demo order on a portfolio shop: sample stock, no transfer expected, nothing shipped. It exists so you can see the flow and the admin working.', number: 'Order number', status: 'Status', pending: 'Demo order', paid: 'Paid', fulfilled: 'Fulfilled', contact: 'Questions about the build? Call or message 01203151804.' },
    about: {
      title: 'About ATTARA',
      p1: 'ATTARA is a small oud and attar house in Alexandria, built here as a complete storefront: a searchable catalogue, item pages, a cart, a manual-transfer checkout and an admin area.',
      p2: 'Nothing is bought on credit and nothing is auto-charged. Every order is confirmed by hand after the transfer is checked, and payment is by Vodafone Cash or InstaPay on the number below, never by card.',
      built: 'Built and maintained by', contact: 'Contact and orders',
    },
    footer: { rights: 'All rights reserved', made: 'Built with Next.js and hosted free on Vercel.' },
    admin: {
      title: 'Admin (demo)', login: 'Sign in', email: 'Owner email', password: 'Password',
      products: 'Items', orders: 'Orders', add: 'Add item', save: 'Save', remove: 'Delete', logout: 'Sign out',
      markPaid: 'Mark paid', markFulfilled: 'Mark fulfilled', qty: 'Qty', total: 'Total', status: 'Status', ref: 'Reference',
      demoHint: 'Demo access: hmada12hoka@gmail.com with the demo password in the README. This admin edits sample data for this one shop only: every change is written to this project\u2019s own data files and cannot reach any other project.',
    },
  },
  ar: {
    dir: 'rtl', brand: 'عطّارة', tagline: 'عود وعطور وبخور، مخلوطة في الإسكندرية',
    fullName: 'احمد عصام محمد توفيق حسن',
    nav: { shop: 'المتجر', about: 'عن عطّارة', cart: 'السلة', admin: 'الإدارة' },
    hero: {
      kicker: 'مخلوطة بالإيد · الإسكندرية',
      title: 'عود وعطور وبخور',
      sub: 'حداشر حاجة بس: دهن عود وعطور فردية وبخور معمول بالإيد ومباخر نحاس. اطلب أونلاين، ادفع بتحويل، والطلب يتأكد بإيدينا قبل ما يتبعت.',
      cta: 'اتفرج على المتجر',
    },
    search: { label: 'ابحث في المتجر', placeholder: 'ابحث في العود أو الورد أو البخور أو النحاس', button: 'بحث' },
    filters: { all: 'الكل', categories: 'الأقسام', results: 'منتج' },
    product: { add: 'أضف للسلة', added: 'تمت الإضافة', stock: 'متوفر', out: 'غير متوفر', specs: 'التفاصيل', back: 'رجوع للمتجر', qty: 'الكمية' },
    cart: { title: 'سلة الشراء', empty: 'السلة فاضية.', remove: 'إزالة', total: 'الإجمالي', checkout: 'إتمام الطلب', continue: 'كمل تسوق', items: 'منتج' },
    checkout: {
      title: 'إتمام الطلب',
      intro: 'دفع تجريبي في متجر بورتفوليو: المنتجات نماذج، مفيش تحويل مطلوب، وأي طلب هنا نموذج.',
      name: 'الاسم بالكامل', phone: 'رقم الموبايل', address: 'العنوان', city: 'المدينة', note: 'ملاحظة على الطلب (اختياري)',
      submit: 'تأكيد الطلب',
      payTitle: 'الطلب التجريبي بيشتغل إزاي',
      payBody: 'مفيش أي مبلغ بيتخصم ومفيش تحويل مطلوب. المنتجات نماذج لمتجر بورتفوليو. رقم 01203151804 هو رقم تواصل أحمد لأي سؤال عن البناء، مش تعليمات دفع للمنتجات دي.',
      ref: 'رقم مرجعي (اختياري، تجريبي)',
      demo: 'طلب تجريبي: منتجات نماذج، مفيش كارت ولا بوابة دفع ولا تحويل مطلوب. بيانات تواصلك بتتبعت لأحمد على واتساب ومش بتتسجل على الموقع.',
      waTitle: 'ابعت الطلب التجريبي على واتساب',
      waBody: 'اسمك وتليفونك وعنوانك مش بيتسجلوا على الموقع. بيتبعتوا لأحمد على واتساب مع رقم الطلب والمنتجات والإجمالي عشان يشوف التدفق شغال. مفيش شحن ومفيش أي مبلغ.',
      waBtn: 'ابعت الطلب على واتساب', waOrder: 'صفحة الطلب',
    },
    order: { title: 'تم تسجيل طلب تجريبي', body: 'ده طلب تجريبي في متجر بورتفوليو: منتجات نماذج، مفيش تحويل مطلوب ومفيش شحن. موجود عشان تشوف التدفق ولوحة الإدارة شغالين.', number: 'رقم الطلب', status: 'الحالة', pending: 'طلب تجريبي', paid: 'تم الدفع', fulfilled: 'تم التسليم', contact: 'أي سؤال عن البناء؟ اتصل أو ابعت على 01203151804.' },
    about: {
      title: 'عن عطّارة',
      p1: 'عطّارة بيت عود وعطور صغير في الإسكندرية، مبني هنا كمتجر كامل: كتالوج فيه بحث وصفحات منتجات وسلة ودفع بتحويل وإدارة.',
      p2: 'مفيش شراء بالتقسيط ومفيش خصم أوتوماتيك. كل طلب يتأكد يدويًا بعد مراجعة التحويل، والدفع بفودافون كاش أو إنستاباي على الرقم اللي تحت، مش بكارت.',
      built: 'من صنع', contact: 'التواصل والطلبات',
    },
    footer: { rights: 'كل الحقوق محفوظة', made: 'مبني بـ Next.js ومستضاف مجانًا على Vercel.' },
    admin: {
      title: 'الإدارة (تجريبي)', login: 'دخول', email: 'إيميل المالك', password: 'كلمة السر',
      products: 'المنتجات', orders: 'الطلبات', add: 'إضافة منتج', save: 'حفظ', remove: 'حذف', logout: 'خروج',
      markPaid: 'تم الدفع', markFulfilled: 'تم التسليم', qty: 'الكمية', total: 'الإجمالي', status: 'الحالة', ref: 'التحويل',
      demoHint: 'دخول تجريبي: hmada12hoka@gmail.com بكلمة السر التجريبية في README. الإدارة دي بتعدل بيانات نماذج للمتجر ده بس: كل تعديل بيتكتب في ملفات بيانات المشروع نفسه ومش بيوصل لأي مشروع تاني.',
    },
  },
};

export const categories = [
  { id: 'oud', en: 'Oud oils', ar: 'دهن عود' },
  { id: 'attar', en: 'Attars', ar: 'عطور' },
  { id: 'incense', en: 'Bakhoor', ar: 'بخور' },
  { id: 'gifts', en: 'Gifts and brass', ar: 'هدايا ونحاس' },
];

export const t = (locale) => dict[locale] || dict.en;
export const catName = (id, locale) => { const c = categories.find((x) => x.id === id); return c ? c[locale] || c.en : id; };
export const money = (n, locale) => new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(n);
