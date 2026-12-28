// Static content for the Moniilog landing page

// Change this, and the file in public/downloads, for each Android release.
export const appVersion = '1.7.0';
export const apkDownloadUrl = `/downloads/Moniilog-v${appVersion}.apk`;
export const webAppUrl = process.env.NEXT_PUBLIC_WEB_APP_URL || 'https://web.moniilog.com';

export const navItems = [
  { id: 'ways', label: 'Ways to use it' },
  { id: 'how', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'import', label: 'Import' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'questions', label: 'Questions' }
];

// Set `live: true` only once people can really use the channel.
export const chatApps = [
  { name: 'WhatsApp', icon: 'whatsapp', live: true },
  { name: 'Telegram', icon: 'telegram', live: false },
  { name: 'Messenger', icon: 'messenger', live: false }
];

export const chatWays = [
  {
    title: 'Send a message',
    text: 'Write everything you spent or received that day, in one message.',
    image: '/landing/text.jpg',
    alt: 'WhatsApp message saying that 10,000 was received for a business, with the Moniilog reply'
  },
  {
    title: 'Send a voice note',
    text: 'Say it instead, in English, French or Pidgin.',
    image: '/landing/voice.jpg',
    alt: 'WhatsApp voice note, with the Moniilog reply showing what it heard'
  },
  {
    title: 'Send a receipt',
    text: 'Take a photo of a receipt, or send a screenshot of it. Moniilog reads the total.',
    image: '/landing/receipt.jpg',
    alt: 'WhatsApp receipt picture, with the Moniilog reply showing the amount it read'
  }
];

export const mobilePoints = [
  'Record an expense, an income or a transfer in a few taps.',
  'Manage your accounts and see your money in one place.',
  'Keep recording without internet.',
  'Get a reminder so you do not forget.'
];

export const webPoints = [
  'Record and track your money with nothing to install.',
  'View your analytics on a bigger screen.',
  'Import your old records, and export them at any time.'
];

export const steps = [
  { title: 'Add your accounts', text: 'Enter what you have now in cash, bank and Mobile Money.' },
  { title: 'Record as you go', text: 'Add each expense or income on WhatsApp, in the app or in your browser.' },
  { title: 'See where it goes', text: 'Open Analytics to see what you spend the most on.' }
];

export const mainFeatures = [
  {
    title: 'All your accounts in one place',
    text: 'See how much you have in cash, bank and Mobile Money, and the total.',
    image: '/landing/accounts.jpg',
    alt: 'Moniilog accounts list with a balance for each account'
  },
  {
    title: 'Analytics',
    text: 'See what you spent each day, and what you spend the most on.',
    image: '/landing/analytics.jpg',
    alt: 'Moniilog analytics with spending by day and by category'
  },
  {
    title: 'Budgets',
    text: 'Set a limit for a category and see how much is left.',
    image: '/landing/budgets.jpg',
    alt: 'Moniilog monthly budgets for airtime, food, transport and bills'
  }
];

// Remove `soon: true` once the feature is live for everyone.
export const moreFeatures = [
  {
    icon: 'report',
    title: 'Income and expense report',
    text: 'Choose the dates and accounts, and get a PDF with your totals by category.'
  },
  {
    icon: 'message',
    title: 'Mobile Money messages',
    text: 'Share your MTN MoMo payment SMS to the Android app. It fills in the amount and the fee, and you check before saving.'
  },
  {
    icon: 'edit',
    title: 'Correct it by chat',
    text: 'Write “use my savings account” or “it was yesterday” on WhatsApp, and Moniilog changes it.'
  },
  { icon: 'transfer', title: 'Transfers and fees', text: 'Move money between accounts and record the fee.' },
  { icon: 'categories', title: 'Your own categories', text: 'Group your spending the way you think about it.' },
  { icon: 'bell', title: 'Reminders', text: 'Get a reminder to record, at the time you choose.' },
  { icon: 'offline', title: 'Works without internet', text: 'Record in the app offline. It syncs when you connect.' },
  { icon: 'export', title: 'Export your records', text: 'Take a copy of your records with you at any time.' },
  { icon: 'lock', title: 'App lock', text: 'Open the app with your fingerprint or face.' }
];

export const importSteps = [
  'Give your sheet four columns: date, type, amount and account.',
  'Download it as a CSV file and upload it in Moniilog.',
  'Check the list, then confirm. Your records are added.'
];

export const faqs = [
  {
    q: 'What is Moniilog?',
    a: 'Moniilog is a free expense tracker and budget app. You record what you spend and receive on WhatsApp, on Android or in your browser, and see your cash, bank and Mobile Money accounts, such as MTN MoMo or Orange Money, in one place.'
  },
  { q: 'Is it free?', a: 'Yes. Moniilog is free to download and use.' },
  {
    q: 'Do I need internet?',
    a: 'Not for the app. Your records stay on your phone and sync when you connect. WhatsApp needs a connection.'
  },
  {
    q: 'Can I use it on an iPhone?',
    a: 'Yes, in your browser. Open web.moniilog.com and add it to your home screen. There is no iPhone app yet.'
  },
  {
    q: 'What if WhatsApp gets it wrong?',
    a: 'Answer No and nothing is saved. If you already saved it, write undo to remove the last entry.'
  },
  {
    q: 'Can I bring my spreadsheet?',
    a: 'Yes. Download it as a CSV file with the date, type, amount and account, then upload it in Moniilog.'
  },
  {
    q: 'Can I use Telegram or Messenger?',
    a: 'Not yet. WhatsApp works today, and Telegram and Messenger are coming.'
  }
];
