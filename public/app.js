(() => {
  'use strict';

  const REVIEW_ORIGIN = 'http://127.0.0.1:4173';
  const EDITORIAL_HERO_SRC = './media/editorial.jpg';
  const REVIEW_IMAGE_SRC = '/__review/images/facebook-profile.jpg';

  /**
   * Single Data Adapter for future client approval.
   * Public builds always start with masked defaults (publishContacts = false).
   * Private review fields are only hydrated when served from REVIEW_ORIGIN.
   */
  const PUBLIC_DEFAULTS = {
    publishContacts: false,
    isLocalReview: false,
    nameEn: 'Gawair Dental Care',
    nameBn: 'গাওয়াইর ডেন্টাল কেয়ার',
    areaEn: 'Uttara · Dhaka',
    areaBn: 'উত্তরা · ঢাকা',
    addressEn: 'Hazi Didar Box Market, Gawair Bazar, Shahid Latif Road, Uttara, Dhaka',
    addressBn: 'হাজী দিদার বক্স মার্কেট, গাওয়াইর বাজার, শহীদ লতিফ রোড, উত্তরা, ঢাকা',
    phoneDisplay: '01712 ••••••',
    phoneRole: 'masked preview',
    email: '••••••@••••.com',
    facebook: '',
    proposedDomain: 'gawairdental.com',
    reviewBeforeUse: '',
    checked: '',
    evidence: []
  };

  const state = {
    lang: 'en',
    choice: 'landmark',
    topic: 'landmark',
    heroMode: 'editorial',
    data: { ...PUBLIC_DEFAULTS }
  };

  const I18N = {
    en: {
      docTitle: 'Gawair Dental Care · Uttara, Dhaka (Independent Concept)',
      skipLink: 'Skip to main content',
      conceptBanner: 'Independent concept · No bookings',
      conceptSecondary: 'ডিজাইন ডেমো · বুকিং চালু নেই',
      brand: 'Gawair Dental Care',
      brandAria: 'Gawair Dental Care home',
      navAria: 'Primary navigation',
      navOverview: 'Overview',
      navHighlights: 'Highlights',
      navVisit: 'Visit guide',
      navFaq: 'FAQ',
      navContact: 'Contact',
      langGroupAria: 'Language switch',
      planVisit: 'Plan a visit',
      menuOpenAria: 'Open navigation menu',
      menuCloseAria: 'Close navigation menu',
      drawerAria: 'Mobile navigation',
      heroArea: 'Uttara · Dhaka',
      heroTitle: 'At the heart of<br><span>Gawair Bazar.</span>',
      heroDesc: 'Save the market name, street and clinic number together before heading out.',
      heroCta: 'Save address',
      heroPhoneAria: 'View clinic contact preview',
      heroTicketAria: 'Jump to visit guide and market address ticket',
      heroImgAltEditorial: 'Illustrative dental treatment room with dental chair and overhead lamp',
      heroImgAltClient: 'Gawair Dental Care Facebook profile reference image',
      ticketEyebrow: 'Visit guide',
      ticketLabel: 'গাওয়াইর বাজারে ডেন্টাল কেয়ার',
      choiceStripAria: 'Clinic visit topics',
      choice01: 'Landmark',
      choice02: 'Evening visit',
      choice03: 'Dental enquiries',
      footConcept: 'Concept only · No bookings',
      footMediaEditorial: 'Illustrative photo \u00a0 / \u00a0 05',
      footMediaClient: 'Private profile reference \u00a0 / \u00a0 05',
      visitEyebrow: 'VISIT GUIDE & ENQUIRY',
      visitHeading: 'Before setting out, confirm the address and visiting hours by phone.',
      marketTicketTag: 'MARKET ADDRESS TICKET',
      marketTicketTitle: 'Gawair Dental Care',
      ticketMaskNotePublic: 'Public demo hides the street unit number and direct phone until clinic approval.',
      ticketMaskNoteReview: 'Local review mode: listing details loaded from _brief/lead.json (publishContacts = false).',
      routeAria: 'Compact locality route',
      routeLabel: 'Compact locality route',
      routeStep1: 'Shahid Latif Road',
      routeStep2: 'Gawair Bazar',
      routeStep3: 'Hazi Didar Box Market',
      hoursAria: 'Visiting schedule notes',
      hoursWeekLabel: 'Saturday – Thursday',
      hoursWeekVal: '5:00 – 9:30 pm (listed; confirm by phone)',
      hoursFriLabel: 'Friday',
      hoursFriVal: 'Confirm by phone',
      hoursFootnote: 'Public listings differ on Friday availability; always verify directly by phone before visiting.',
      copyAddressBtn: 'Copy market address',
      selectTextBtn: 'Select text',
      hideTextBtn: 'Hide text',
      fallbackLabel: 'Selectable address text (Ctrl/Cmd + C)',
      enquiryEyebrow: 'COPYABLE CONTACT ENQUIRY',
      enquiryHeading: 'Prepare a clear enquiry message',
      enquirySub: 'Choose a topic below and copy the text to confirm details when contacting the clinic directly.',
      topicGroupAria: 'Enquiry topic',
      topicLandmark: 'Market landmark & floor',
      topicEvening: 'Evening visiting hours',
      topicFriday: 'Friday availability',
      topicDental: 'Dental enquiries',
      enquiryPreviewLabel: 'Ready-to-copy message',
      copyEnquiryBtn: 'Copy enquiry',
      enquiryStaticNote: 'Static demo · No messages are sent from this page',
      faqEyebrow: 'LOGISTICS FAQ',
      faqHeading: 'Three quick checks before you go',
      faq1Q: 'Where is the clinic located in Gawair Bazar?',
      faq1APublic: 'It is listed at Hazi Didar Box Market in Gawair Bazar along Shahid Latif Road, Uttara, Dhaka. Confirm the exact clinic unit number by phone before travelling.',
      faq1AReview: 'It is listed at 392, Hazi Didar Box Market in Gawair Bazar along Shahid Latif Road, Uttara, Dhaka. Confirm the exact clinic floor or entrance by phone before travelling.',
      faq2Q: 'What are the visiting hours and is it open on Fridays?',
      faq2A: 'Public directory listings mention 5:00 – 9:30 pm evening hours, while one listing indicates Friday closed. For Friday and any evening visit, confirm by phone first.',
      faq3Q: 'Can I book an appointment through this website?',
      faq3A: 'No. This is an independent bilingual concept demo for review only. There are no online bookings, forms, or live clinic portals active here.',
      contactEyebrow: 'CONTACT PREVIEW',
      contactHeading: 'Region & safe contact status',
      contactPublicNote: 'Public preview mode: region and market locality are shown while unverified direct phone, email, and social links remain masked (publishContacts = false). No outbound calling, emailing, or booking actions are enabled.',
      contactReviewNote: 'Localhost review mode: supplied listing phone, email, Facebook, and address are shown as labelled text with copy controls only (no live tel: or mailto: links; publishContacts = false).',
      contactRegionLabel: 'Region',
      contactLocalityLabel: 'Market locality',
      contactPhoneLabelPublic: 'Phone (masked preview)',
      contactPhoneLabelReview: 'Phone (listed organisation contact)',
      contactEmailLabelPublic: 'Email (masked preview)',
      contactEmailLabelReview: 'Email (listed clinic contact)',
      contactSocialLabelPublic: 'Public profile',
      contactSocialLabelReview: 'Facebook (public title: Gawair Dental Care)',
      contactSocialMasked: 'Held back pending owner verification',
      contactDomainLabel: 'Proposed domain',
      proposalTag: '(proposal only)',
      copyBtn: 'Copy',
      reviewEyebrow: 'LOCALHOST REVIEW ONLY · NOT IN PUBLIC BUILD',
      reviewHeading: 'Client verification & profile reference',
      switchToEditorial: 'Preview editorial hero',
      switchToClient: 'Preview client profile hero',
      reviewHandleRule: 'Source attribution: Gawair Dental Care Facebook profile photo. Do not assign a name from a handle or infer staff roles.',
      reviewBranchLabel: 'Source records',
      reviewCaptionEditorial: 'Editorial clinic illustration (Public build hero) · Ozkan Guner / Unsplash',
      reviewCaptionClient: 'Client Facebook profile photo (facebook-profile.jpg) · Not for public release without permission',
      creditConceptTitle: 'Concept status',
      creditConceptBody: 'Independent bilingual design concept for Gawair Dental Care (Uttara, Dhaka). Proposed domain: gawairdental.com. No bookings, patient data, trackers, or official affiliation.',
      creditMediaTitle: 'Media attribution',
      creditMediaBody: 'Illustrative hero photo: Ozkan Guner / Unsplash (NUPZa4bbi_0, Unsplash License). Illustrative only — not proof of clinic facilities.',
      creditFontTitle: 'Typography licences',
      creditFontBody: 'Manrope & Noto Sans Bengali variable fonts loaded locally under SIL Open Font License 1.1.',
      statusCopiedAddress: 'Address copied to clipboard.',
      statusCopiedEnquiry: 'Enquiry text copied to clipboard.',
      statusCopiedValue: 'Copied to clipboard.',
      statusFallbackPrompt: 'Clipboard unavailable — text selected below. Press Ctrl/Cmd + C.',
      statusPhoneMasked: 'Phone number is masked in the public demo. See Contact section below.'
    },
    bn: {
      docTitle: 'গাওয়াইর ডেন্টাল কেয়ার · উত্তরা, ঢাকা (ডিজাইন ডেমো)',
      skipLink: 'মূল বিষয়বস্তুতে যান',
      conceptBanner: 'ডিজাইন ডেমো · বুকিং চালু নেই',
      conceptSecondary: 'Independent concept · No bookings',
      brand: 'গাওয়াইর ডেন্টাল কেয়ার',
      brandAria: 'গাওয়াইর ডেন্টাল কেয়ার হোম',
      navAria: 'প্রধান নেভিগেশন',
      navOverview: 'সংক্ষিপ্ত তথ্য',
      navHighlights: 'বিবরণ',
      navVisit: 'ভিজিট গাইড',
      navFaq: 'সাধারণ প্রশ্ন',
      navContact: 'যোগাযোগ',
      langGroupAria: 'ভাষা পরিবর্তন',
      planVisit: 'ভিজিট পরিকল্পনা',
      menuOpenAria: 'নেভিগেশন মেনু খুলুন',
      menuCloseAria: 'নেভিগেশন মেনু বন্ধ করুন',
      drawerAria: 'মোবাইল নেভিগেশন',
      heroArea: 'উত্তরা · ঢাকা',
      heroTitle: 'গাওয়াইর বাজারে <span>ডেন্টাল কেয়ার</span>',
      heroDesc: 'হাজী দিদার বক্স মার্কেটে ক্লিনিক খুঁজতে ঠিকানাটি কপি করে রাখুন।',
      heroCta: 'ঠিকানা কপি করুন',
      heroPhoneAria: 'ক্লিনিকের যোগাযোগ প্রিভিউ দেখুন',
      heroTicketAria: 'ভিজিট গাইড ও মার্কেট ঠিকানা টিকিটে যান',
      heroImgAltEditorial: 'প্রতীকী ডেন্টাল চিকিৎসা কক্ষ, চেয়ার ও ওভারহেড ল্যাম্প',
      heroImgAltClient: 'গাওয়াইর ডেন্টাল কেয়ারের ফেসবুক প্রোফাইল রেফারেন্স ছবি',
      ticketEyebrow: 'ভিজিট গাইড',
      ticketLabel: 'গাওয়াইর বাজারে ডেন্টাল কেয়ার',
      choiceStripAria: 'ভিজিট বিষয়সমূহ',
      choice01: 'ল্যান্ডমার্ক',
      choice02: 'সন্ধ্যার ভিজিট',
      choice03: 'ডেন্টাল সেবা',
      footConcept: 'ডিজাইন ডেমো · বুকিং চালু নেই',
      footMediaEditorial: 'প্রতীকী ছবি \u00a0 / \u00a0 ০৫',
      footMediaClient: 'ব্যক্তিগত রিভিউ রেফারেন্স \u00a0 / \u00a0 ০৫',
      visitEyebrow: 'ভিজিট গাইড ও বার্তা',
      visitHeading: 'রওনা হওয়ার আগে ফোনে ঠিকানা ও সময় জেনে নিন।',
      marketTicketTag: 'মার্কেট ঠিকানা টিকিট',
      marketTicketTitle: 'গাওয়াইর ডেন্টাল কেয়ার',
      ticketMaskNotePublic: 'পাবলিক প্রিভিউতে হাউস নম্বর ও সরাসরি ফোন নম্বর ক্লিনিকের অনুমোদনের আগে গোপন রাখা হয়েছে।',
      ticketMaskNoteReview: 'লোকাল রিভিউ মোড: _brief/lead.json থেকে তালিকাভুক্ত তথ্য প্রদর্শিত হচ্ছে (publishContacts = false)।',
      routeAria: 'সংক্ষিপ্ত লোকালিটি রুট',
      routeLabel: 'সংক্ষিপ্ত পথনির্দেশ',
      routeStep1: 'শহীদ লতিফ রোড',
      routeStep2: 'গাওয়াইর বাজার',
      routeStep3: 'হাজী দিদার বক্স মার্কেট',
      hoursAria: 'রোগী দেখার সময়সূচি',
      hoursWeekLabel: 'শনিবার – বৃহস্পতিবার',
      hoursWeekVal: 'বিকেল ৫:০০ – রাত ৯:৩০ (তালিকাভুক্ত; ফোনে নিশ্চিত করুন)',
      hoursFriLabel: 'শুক্রবার',
      hoursFriVal: 'ফোনে নিশ্চিত করুন',
      hoursFootnote: 'পাবলিক ডিরেক্টরিতে শুক্রবারের তথ্যে ভিন্নতা রয়েছে; যাওয়ার আগে অবশ্যই ফোনে নিশ্চিত হোন।',
      copyAddressBtn: 'মার্কেট ঠিকানা কপি করুন',
      selectTextBtn: 'টেক্সট বাছাই করুন',
      hideTextBtn: 'টেক্সট লুকান',
      fallbackLabel: 'কপি করার জন্য ঠিকানা (Ctrl/Cmd + C চাপুন)',
      enquiryEyebrow: 'কপি করার যোগ্য বার্তা',
      enquiryHeading: 'যোগাযোগের জন্য স্পষ্ট বার্তা তৈরি করুন',
      enquirySub: 'নিচের যেকোনো বিষয় বেছে নিয়ে বাংলা বা ইংরেজি বার্তাটি কপি করুন এবং সরাসরি ক্লিনিকে কথা বলার সময় ব্যবহার করুন।',
      topicGroupAria: 'জিজ্ঞাসার বিষয়',
      topicLandmark: 'মার্কেট ল্যান্ডমার্ক ও ফ্লোর',
      topicEvening: 'সন্ধ্যার ভিজিটের সময়',
      topicFriday: 'শুক্রবার খোলা কি না',
      topicDental: 'ডেন্টাল সেবা',
      enquiryPreviewLabel: 'কপি করার প্রস্তুত বার্তা',
      copyEnquiryBtn: 'বার্তা কপি করুন',
      enquiryStaticNote: 'স্ট্যাটিক ডেমো · এই পেজ থেকে কোনো বার্তা পাঠানো হয় না',
      faqEyebrow: 'ভিজিট সংক্রান্ত প্রশ্নোত্তর',
      faqHeading: 'যাওয়ার আগে তিনটি প্রয়োজনীয় তথ্য',
      faq1Q: 'গাওয়াইর বাজারে ক্লিনিকটি কোথায় অবস্থিত?',
      faq1APublic: 'ক্লিনিকটি উত্তরা, ঢাকার গাওয়াইর বাজারে শহীদ লতিফ রোডের হাজী দিদার বক্স মার্কেটে তালিকাভুক্ত। যাওয়ার আগে ফোনে নির্দিষ্ট দোকান বা ইউনিট নম্বর জেনে নিন।',
      faq1AReview: 'ক্লিনিকটি উত্তরা, ঢাকার গাওয়াইর বাজারে শহীদ লতিফ রোডের ৩৯২, হাজী দিদার বক্স মার্কেটে তালিকাভুক্ত। পৌঁছানোর আগে ফোনে নির্দিষ্ট ফ্লোর ও সময় জেনে নিন।',
      faq2Q: 'রোগী দেখার সময় কখন এবং শুক্রবার কি খোলা থাকে?',
      faq2A: 'একটি ডিরেক্টরিতে বিকেল ৫:০০ থেকে রাত ৯:৩০ পর্যন্ত লেখা আছে, অন্য একটি উৎসে শুক্রবার বন্ধ দেখানো হয়েছে। শুক্রবার এবং যেকোনো সন্ধ্যার ভিজিটের আগে ফোনে নিশ্চিত হোন।',
      faq3Q: 'এই ওয়েবসাইট থেকে কি সিরিয়াল বা বুকিং দেওয়া যায়?',
      faq3A: 'না। এটি কেবল রিভিউয়ের জন্য তৈরি একটি স্বতন্ত্র ডিজাইন ডেমো। এখানে অনলাইন বুকিং, ফর্ম বা লাইভ ক্লিনিক পোর্টাল চালু নেই।',
      contactEyebrow: 'যোগাযোগ প্রিভিউ',
      contactHeading: 'অবস্থান ও নিরাপদ যোগাযোগ অবস্থা',
      contactPublicNote: 'পাবলিক প্রিভিউ মোড: এলাকা ও মার্কেটের নাম দেখানো হয়েছে; যাচাইয়ের আগে সরাসরি ফোন, ইমেইল ও সোশ্যাল লিংক গোপন রাখা হয়েছে (publishContacts = false)। এখান থেকে সরাসরি কল, ইমেইল বা বুকিং চালু নেই।',
      contactReviewNote: 'লোকালহোস্ট রিভিউ মোড: তালিকাভুক্ত ফোন, ইমেইল, ফেসবুক ও ঠিকানা লেবেলসহ কপি বাটন আকারে দেখানো হচ্ছে (সরাসরি tel: বা mailto: লিংক নেই; publishContacts = false)।',
      contactRegionLabel: 'এলাকা',
      contactLocalityLabel: 'মার্কেট ও সড়ক',
      contactPhoneLabelPublic: 'ফোন (মাস্কড প্রিভিউ)',
      contactPhoneLabelReview: 'ফোন (তালিকাভুক্ত প্রতিষ্ঠানের নম্বর)',
      contactEmailLabelPublic: 'ইমেইল (মাস্কড প্রিভিউ)',
      contactEmailLabelReview: 'ইমেইল (তালিকাভুক্ত ক্লিনিক ইমেইল)',
      contactSocialLabelPublic: 'পাবলিক প্রোফাইল',
      contactSocialLabelReview: 'ফেসবুক (পাবলিক শিরোনাম: Gawair Dental Care)',
      contactSocialMasked: 'মালিকানার অনুমোদন পর্যন্ত অপ্রকাশিত',
      contactDomainLabel: 'প্রস্তাবিত ডোমেইন',
      proposalTag: '(কেবল প্রস্তাবনা)',
      copyBtn: 'কপি',
      reviewEyebrow: 'শুধুমাত্র লোকালহোস্ট রিভিউ · পাবলিক বিল্ডে নেই',
      reviewHeading: 'ক্লিনিক যাচাই ও প্রোফাইল রেফারেন্স',
      switchToEditorial: 'এডিটোরিয়াল হিরো দেখুন',
      switchToClient: 'ক্লায়েন্ট প্রোফাইল হিরো দেখুন',
      reviewHandleRule: 'উৎস তথ্য: গাওয়াইর ডেন্টাল কেয়ারের ফেসবুক প্রোফাইল ছবি। ইউজারনেম দেখে কারো নাম বা পদবি অনুমান করবেন না।',
      reviewBranchLabel: 'তথ্যের উৎসসমূহ',
      reviewCaptionEditorial: 'প্রতীকী ক্লিনিক ছবি (পাবলিক বিল্ড হিরো) · Ozkan Guner / Unsplash',
      reviewCaptionClient: 'ক্লায়েন্ট ফেসবুক প্রোফাইল ছবি (facebook-profile.jpg) · অনুমতি ছাড়া পাবলিক প্রকাশ নয়',
      creditConceptTitle: 'ডেমোর অবস্থা',
      creditConceptBody: 'গাওয়াইর ডেন্টাল কেয়ার (উত্তরা, ঢাকা)-এর জন্য স্বতন্ত্র দ্বিভাষিক ডিজাইন কনসেপ্ট। প্রস্তাবিত ডোমেইন: gawairdental.com। বুকিং, রোগীর তথ্য, ট্র্যাকার বা অফিসিয়াল সংযুক্তি নেই।',
      creditMediaTitle: 'ছবির স্বীকৃতি',
      creditMediaBody: 'প্রতীকী হিরো ছবি: Ozkan Guner / Unsplash (NUPZa4bbi_0, Unsplash License)। এটি কেবল উদাহরণ — ক্লিনিকের নিজস্ব সরঞ্জামের প্রমাণ নয়।',
      creditFontTitle: 'ফন্ট লাইসেন্স',
      creditFontBody: 'SIL Open Font License 1.1-এর অধীনে স্থানীয়ভাবে যুক্ত Manrope এবং Noto Sans Bengali ফন্ট।',
      statusCopiedAddress: 'ঠিকানা ক্লিপবোর্ডে কপি হয়েছে।',
      statusCopiedEnquiry: 'বার্তা ক্লিপবোর্ডে কপি হয়েছে।',
      statusCopiedValue: 'ক্লিপবোর্ডে কপি হয়েছে।',
      statusFallbackPrompt: 'ক্লিপবোর্ড পাওয়া যায়নি — নিচের লেখাটি নির্বাচন করা হয়েছে, Ctrl/Cmd + C চাপুন।',
      statusPhoneMasked: 'পাবলিক ডেমোতে ফোন নম্বর গোপন রাখা হয়েছে। নিচে যোগাযোগ অংশ দেখুন।'
    }
  };

  const CHOICE_DETAILS = {
    landmark: {
      en: {
        index: '01 · LANDMARK',
        title: 'Hazi Didar Box Market along Shahid Latif Road',
        body: 'The clinic is listed inside Hazi Didar Box Market at Gawair Bazar on Shahid Latif Road in Uttara, Dhaka. Keep the market name and road together when asking locally.',
        facts: [
          ['Named road', 'Shahid Latif Road'],
          ['Market landmark', 'Hazi Didar Box Market · Gawair Bazar'],
          ['Before arriving', 'Confirm unit number and timing by phone first.']
        ]
      },
      bn: {
        index: '০১ · ল্যান্ডমার্ক',
        title: 'শহীদ লতিফ রোডের হাজী দিদার বক্স মার্কেট',
        body: 'উত্তরা, ঢাকার গাওয়াইর বাজারে শহীদ লতিফ রোডের পাশে হাজী দিদার বক্স মার্কেটে ক্লিনিকটি তালিকাভুক্ত। এলাকায় জিজ্ঞেস করার সময় মার্কেট ও সড়কের নাম একসাথে বলুন।',
        facts: [
          ['নির্ধারিত সড়ক', 'শহীদ লতিফ রোড'],
          ['মার্কেট ল্যান্ডমার্ক', 'হাজী দিদার বক্স মার্কেট · গাওয়াইর বাজার'],
          ['পৌঁছানোর আগে', 'আগে ফোনে দোকান নম্বর ও সময় নিশ্চিত করে নিন।']
        ]
      }
    },
    evening: {
      en: {
        index: '02 · EVENING VISIT',
        title: 'Evening hours & Friday confirmation',
        body: 'Public directory records cite 5:00 – 9:30 pm daily, while another directory marks Friday closed. Confirm same-day opening hours by phone before leaving.',
        facts: [
          ['Listed evening window', '5:00 – 9:30 pm (directory listing)'],
          ['Friday status', 'Confirm by phone'],
          ['Source note', 'MAWbiz & BizSouthAsia differ on Friday opening.']
        ]
      },
      bn: {
        index: '০২ · সন্ধ্যার ভিজিট',
        title: 'সন্ধ্যার সময়সূচি ও শুক্রবারের তথ্য',
        body: 'একটি পাবলিক ডিরেক্টরিতে প্রতিদিন বিকেল ৫:০০ – রাত ৯:৩০ লেখা থাকলেও অন্যটিতে শুক্রবার বন্ধ বলা হয়েছে। রওনা হওয়ার আগে ফোনে সময় যাচাই করুন।',
        facts: [
          ['তালিকাভুক্ত সন্ধ্যা সময়', 'বিকেল ৫:০০ – রাত ৯:৩০'],
          ['শুক্রবার', 'ফোনে নিশ্চিত করুন'],
          ['উৎস নোট', 'শুক্রবারের বিষয়ে দুই ডিরেক্টরিতে ভিন্ন তথ্য আছে।']
        ]
      }
    },
    enquiries: {
      en: {
        index: '03 · DENTAL ENQUIRIES',
        title: 'Clear pre-visit enquiry without online forms',
        body: 'This concept site does not collect patient details or offer clinical advice. Use the enquiry builder below to copy a concise location or timing question.',
        facts: [
          ['Enquiry scope', 'Location, market floor, and visiting hours'],
          ['Privacy state', 'No forms, trackers, or patient data stored'],
          ['Next step', 'Use the Visit Guide ticket or copy an enquiry below.']
        ]
      },
      bn: {
        index: '০৩ · ডেন্টাল সেবা',
        title: 'অনলাইন ফর্ম ছাড়াই সংক্ষিপ্ত ভিজিট জিজ্ঞাসা',
        body: 'এই ডেমো সাইটে রোগীর কোনো তথ্য সংগ্রহ করা হয় না বা চিকিৎসা পরামর্শ দেওয়া হয় না। নিচের অংশ থেকে অবস্থান ও সময় জানতে সহজ বার্তা কপি করতে পারেন।',
        facts: [
          ['জিজ্ঞাসার বিষয়', 'অবস্থান, ফ্লোর ও রোগী দেখার সময়'],
          ['গোপনীয়তা', 'কোনো ফর্ম, ট্র্যাকার বা রোগীর ডেটা সংরক্ষিত হয় না'],
          ['পরবর্তী ধাপ', 'নিচের ভিজিট গাইড থেকে ঠিকানা বা বার্তা কপি করুন।']
        ]
      }
    }
  };

  const ENQUIRY_TOPICS = {
    landmark: {
      en: 'market landmark and floor details',
      bn: 'মার্কেট ল্যান্ডমার্ক ও ক্লিনিকের অবস্থান'
    },
    evening: {
      en: 'evening visiting hours',
      bn: 'সন্ধ্যার ভিজিটের সময়'
    },
    friday: {
      en: 'Friday availability',
      bn: 'শুক্রবার খোলা থাকে কি না'
    },
    dental: {
      en: 'general dental visit enquiries',
      bn: 'সাধারণ ডেন্টাল ভিজিট'
    }
  };

  const el = (id) => document.getElementById(id);

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getAddressText() {
    const d = state.data;
    if (state.lang === 'bn') {
      return `${d.nameBn} — ${d.addressBn} (${d.areaBn})`;
    }
    return `${d.nameEn} — ${d.addressEn} (${d.areaEn})`;
  }

  function getEnquiryText() {
    const topicLabel = ENQUIRY_TOPICS[state.topic][state.lang];
    if (state.lang === 'bn') {
      return `আসসালামু আলাইকুম। গাওয়াইর ডেন্টাল কেয়ার-এ ${topicLabel} সম্পর্কে জানতে চাই। কখন এবং কোথায় যোগাযোগ করব?`;
    }
    return `Hello, I would like to ask Gawair Dental Care about ${topicLabel}. Which location and time should I confirm?`;
  }

  async function copyTextWithFallback(text, statusEl, onFallback) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fall through to selectable fallback
    }

    if (typeof onFallback === 'function') {
      onFallback(text);
    }
    if (statusEl) {
      statusEl.textContent = I18N[state.lang].statusFallbackPrompt;
    }
    return false;
  }

  function openAddressFallback(text) {
    const box = el('address-fallback-box');
    const input = el('address-fallback-input');
    const toggle = el('toggle-address-fallback');
    if (!box || !input) return;
    box.hidden = false;
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'true');
      toggle.textContent = I18N[state.lang].hideTextBtn;
    }
    input.value = text;
    input.focus();
    input.select();
  }

  function updateDetailPanel() {
    const detail = CHOICE_DETAILS[state.choice][state.lang];
    const indexEl = el('detail-index');
    const titleEl = el('detail-title');
    const bodyEl = el('detail-body');
    const factsEl = el('detail-facts');

    if (indexEl) indexEl.textContent = detail.index;
    if (titleEl) titleEl.textContent = detail.title;
    if (bodyEl) bodyEl.textContent = detail.body;

    if (factsEl) {
      const rows = factsEl.querySelectorAll('.fact-row');
      detail.facts.forEach(([label, value], i) => {
        const row = rows[i];
        if (!row) return;
        const dt = row.querySelector('dt');
        const dd = row.querySelector('dd');
        if (dt) dt.textContent = label;
        if (dd) dd.textContent = value;
      });
    }
  }

  function updateHeroMedia() {
    const dict = I18N[state.lang];
    const heroImg = el('hero-img');
    const footMedia = el('foot-media');
    const toggleBtn = el('hero-source-toggle');
    const reviewImg = el('review-ref-img');
    const reviewCaption = el('review-figure-caption');

    if (!heroImg) return;

    const useClient = state.data.isLocalReview && state.heroMode === 'client';

    if (useClient) {
      heroImg.src = REVIEW_IMAGE_SRC;
      heroImg.width = 720;
      heroImg.height = 720;
      heroImg.classList.add('is-client-ref');
      heroImg.alt = dict.heroImgAltClient;
      if (footMedia) footMedia.textContent = dict.footMediaClient;
      if (toggleBtn) {
        toggleBtn.textContent = dict.switchToEditorial;
        toggleBtn.setAttribute('aria-pressed', 'true');
      }
      if (reviewImg && state.data.isLocalReview) {
        reviewImg.src = EDITORIAL_HERO_SRC;
        reviewImg.alt = dict.heroImgAltEditorial;
        if (reviewCaption) reviewCaption.textContent = dict.reviewCaptionEditorial;
      }
    } else {
      heroImg.src = EDITORIAL_HERO_SRC;
      heroImg.width = 1500;
      heroImg.height = 2250;
      heroImg.classList.remove('is-client-ref');
      heroImg.alt = dict.heroImgAltEditorial;
      if (footMedia) footMedia.textContent = dict.footMediaEditorial;
      if (toggleBtn) {
        toggleBtn.textContent = dict.switchToClient;
        toggleBtn.setAttribute('aria-pressed', 'false');
      }
      if (reviewImg && state.data.isLocalReview) {
        reviewImg.src = REVIEW_IMAGE_SRC;
        reviewImg.alt = dict.heroImgAltClient;
        if (reviewCaption) reviewCaption.textContent = dict.reviewCaptionClient;
      }
    }
  }

  function updateAdapterBoundUI() {
    const d = state.data;
    const dict = I18N[state.lang];

    const heroPhoneText = el('hero-phone-text');
    if (heroPhoneText) heroPhoneText.textContent = d.phoneDisplay;

    const addrEn = el('ticket-address-en');
    const addrBn = el('ticket-address-bn');
    const maskNote = el('ticket-mask-note');
    if (addrEn) addrEn.textContent = `${d.addressEn}`;
    if (addrBn) addrBn.textContent = `${d.addressBn}`;
    if (maskNote) maskNote.textContent = d.isLocalReview ? dict.ticketMaskNoteReview : dict.ticketMaskNotePublic;

    const fallbackInput = el('address-fallback-input');
    if (fallbackInput) fallbackInput.value = getAddressText();

    const faq1 = el('faq1-answer');
    if (faq1) faq1.textContent = d.isLocalReview ? dict.faq1AReview : dict.faq1APublic;

    const contactModeNote = el('contact-mode-note');
    const contactRegion = el('contact-region-val');
    const contactLocality = el('contact-locality-val');
    const phoneLabel = el('contact-phone-label');
    const phoneVal = el('contact-phone-val');
    const emailLabel = el('contact-email-label');
    const emailVal = el('contact-email-val');
    const socialLabel = el('contact-social-label');
    const socialVal = el('contact-social-val');

    const copyPhoneBtn = el('copy-phone-btn');
    const copyEmailBtn = el('copy-email-btn');
    const copySocialBtn = el('copy-social-btn');

    if (contactModeNote) contactModeNote.textContent = d.isLocalReview ? dict.contactReviewNote : dict.contactPublicNote;
    if (contactRegion) contactRegion.textContent = state.lang === 'bn' ? d.areaBn : d.areaEn;
    if (contactLocality) contactLocality.textContent = state.lang === 'bn' ? d.addressBn : d.addressEn;

    if (phoneLabel) phoneLabel.textContent = d.isLocalReview ? dict.contactPhoneLabelReview : dict.contactPhoneLabelPublic;
    if (phoneVal) phoneVal.textContent = d.phoneDisplay;
    if (emailLabel) emailLabel.textContent = d.isLocalReview ? dict.contactEmailLabelReview : dict.contactEmailLabelPublic;
    if (emailVal) emailVal.textContent = d.email;
    if (socialLabel) socialLabel.textContent = d.isLocalReview ? dict.contactSocialLabelReview : dict.contactSocialLabelPublic;
    if (socialVal) socialVal.textContent = d.isLocalReview && d.facebook ? d.facebook : dict.contactSocialMasked;

    if (copyPhoneBtn) copyPhoneBtn.hidden = !d.isLocalReview;
    if (copyEmailBtn) copyEmailBtn.hidden = !d.isLocalReview;
    if (copySocialBtn) copySocialBtn.hidden = !d.isLocalReview;

    const reviewPanel = el('review-panel');
    if (reviewPanel) {
      reviewPanel.hidden = !d.isLocalReview;
      if (d.isLocalReview) {
        const warnEn = el('review-warning-en');
        const checkedEl = el('review-checked-date');
        const evList = el('review-evidence-list');
        if (warnEn) warnEn.textContent = d.reviewBeforeUse;
        if (checkedEl) checkedEl.textContent = d.checked ? `(${d.checked})` : '';
        if (evList) {
          evList.textContent = '';
          d.evidence.forEach((url) => {
            const li = document.createElement('li');
            li.textContent = url;
            evList.appendChild(li);
          });
        }
      }
    }
  }

  function applyLanguage(nextLang) {
    if (nextLang !== 'en' && nextLang !== 'bn') return;
    const savedY = window.scrollY;
    state.lang = nextLang;
    const dict = I18N[nextLang];

    document.documentElement.lang = nextLang;
    document.title = dict.docTitle;

    const enBtn = el('lang-en');
    const bnBtn = el('lang-bn');
    if (enBtn) enBtn.setAttribute('aria-pressed', String(nextLang === 'en'));
    if (bnBtn) bnBtn.setAttribute('aria-pressed', String(nextLang === 'bn'));

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key] !== undefined) node.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) node.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
      const key = node.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) node.setAttribute('aria-label', dict[key]);
    });

    const fallbackBox = el('address-fallback-box');
    const fallbackToggle = el('toggle-address-fallback');
    if (fallbackBox && fallbackToggle) {
      fallbackToggle.textContent = fallbackBox.hidden ? dict.selectTextBtn : dict.hideTextBtn;
    }

    const enquiryPreview = el('enquiry-preview');
    if (enquiryPreview) enquiryPreview.value = getEnquiryText();

    // Clear stale live status notifications on language switch
    ['hero-status', 'copy-address-status', 'copy-enquiry-status', 'contact-copy-status'].forEach((id) => {
      const node = el(id);
      if (node) node.textContent = '';
    });

    updateDetailPanel();
    updateAdapterBoundUI();
    updateHeroMedia();

    window.scrollTo({ top: savedY, behavior: 'instant' });
  }

  function setupNavigationDrawer() {
    const toggle = el('nav-toggle');
    const drawer = el('mobile-drawer');
    const closeBtn = el('drawer-close');
    const backdrop = el('drawer-backdrop');
    if (!toggle || !drawer || !closeBtn) return;

    const getFocusable = () =>
      Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'));

    function openDrawer() {
      drawer.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    }

    function closeDrawer(restoreFocus = true) {
      if (drawer.hidden) return;
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener('click', () => {
      if (drawer.hidden) openDrawer();
      else closeDrawer(true);
    });

    closeBtn.addEventListener('click', () => closeDrawer(true));
    if (backdrop) backdrop.addEventListener('click', () => closeDrawer(true));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (drawer.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function bindEvents() {
    el('lang-en')?.addEventListener('click', () => applyLanguage('en'));
    el('lang-bn')?.addEventListener('click', () => applyLanguage('bn'));

    const choiceButtons = document.querySelectorAll('.bottom .item');
    choiceButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.getAttribute('data-choice');
        if (!choice || !CHOICE_DETAILS[choice]) return;
        state.choice = choice;
        choiceButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        updateDetailPanel();
      });
    });

    const topicButtons = document.querySelectorAll('.topic-btn');
    topicButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = btn.getAttribute('data-topic');
        if (!topic || !ENQUIRY_TOPICS[topic]) return;
        state.topic = topic;
        topicButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        const preview = el('enquiry-preview');
        if (preview) preview.value = getEnquiryText();
      });
    });

    el('hero-copy-btn')?.addEventListener('click', async () => {
      const ok = await copyTextWithFallback(getAddressText(), el('hero-status'), (txt) => {
        openAddressFallback(txt);
        el('visit-guide')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      });
      if (ok) {
        const status = el('hero-status');
        if (status) status.textContent = I18N[state.lang].statusCopiedAddress;
      }
    });

    el('hero-phone-btn')?.addEventListener('click', async () => {
      if (state.data.isLocalReview) {
        const ok = await copyTextWithFallback(state.data.phoneDisplay, el('hero-status'), null);
        const status = el('hero-status');
        if (status && ok) status.textContent = `${I18N[state.lang].statusCopiedValue} (${state.data.phoneDisplay})`;
      } else {
        const status = el('hero-status');
        if (status) status.textContent = I18N[state.lang].statusPhoneMasked;
        el('contact')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    });

    el('copy-address-btn')?.addEventListener('click', async () => {
      const status = el('copy-address-status');
      const ok = await copyTextWithFallback(getAddressText(), status, openAddressFallback);
      if (ok && status) status.textContent = I18N[state.lang].statusCopiedAddress;
    });

    el('toggle-address-fallback')?.addEventListener('click', () => {
      const box = el('address-fallback-box');
      const input = el('address-fallback-input');
      const toggle = el('toggle-address-fallback');
      if (!box || !input || !toggle) return;
      if (box.hidden) {
        openAddressFallback(getAddressText());
      } else {
        box.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = I18N[state.lang].selectTextBtn;
      }
    });

    el('copy-enquiry-btn')?.addEventListener('click', async () => {
      const preview = el('enquiry-preview');
      const status = el('copy-enquiry-status');
      const text = preview ? preview.value : getEnquiryText();
      const ok = await copyTextWithFallback(text, status, () => {
        if (preview) {
          preview.focus();
          preview.select();
        }
      });
      if (ok && status) status.textContent = I18N[state.lang].statusCopiedEnquiry;
    });

    const copyContactField = (getValue) => async () => {
      const status = el('contact-copy-status');
      const val = getValue();
      if (!val) return;
      const ok = await copyTextWithFallback(val, status, null);
      if (ok && status) status.textContent = `${I18N[state.lang].statusCopiedValue} (${val})`;
    };

    el('copy-phone-btn')?.addEventListener('click', copyContactField(() => state.data.phoneDisplay));
    el('copy-email-btn')?.addEventListener('click', copyContactField(() => state.data.email));
    el('copy-social-btn')?.addEventListener('click', copyContactField(() => state.data.facebook));

    el('hero-source-toggle')?.addEventListener('click', () => {
      if (!state.data.isLocalReview) return;
      state.heroMode = state.heroMode === 'client' ? 'editorial' : 'client';
      updateHeroMedia();
    });
  }

  async function loadReviewAdapter() {
    if (window.location.origin !== REVIEW_ORIGIN) return;
    try {
      const res = await fetch('/__review/lead.json', { cache: 'no-store' });
      if (!res.ok) return;
      const lead = await res.json();
      if (!lead || typeof lead !== 'object') return;

      state.data = {
        publishContacts: Boolean(lead.publishContacts),
        isLocalReview: true,
        nameEn: lead.name || PUBLIC_DEFAULTS.nameEn,
        nameBn: lead.bnDraftName || PUBLIC_DEFAULTS.nameBn,
        areaEn: lead.area || PUBLIC_DEFAULTS.areaEn,
        areaBn: 'উত্তরা · ঢাকা',
        addressEn: lead.addressListing
          ? `${lead.addressListing}, ${lead.area || 'Uttara · Dhaka'}`
          : PUBLIC_DEFAULTS.addressEn,
        addressBn: '৩৯২, হাজী দিদার বক্স মার্কেট, গাওয়াইর বাজার, শহীদ লতিফ রোড, উত্তরা, ঢাকা',
        phoneDisplay: lead.phoneDisplay || PUBLIC_DEFAULTS.phoneDisplay,
        phoneRole: lead.phoneRole || 'listed organisation contact',
        email: lead.email || PUBLIC_DEFAULTS.email,
        facebook: lead.facebook || '',
        proposedDomain: lead.proposedDomainOnly || PUBLIC_DEFAULTS.proposedDomain,
        reviewBeforeUse: lead.reviewBeforeUse || '',
        checked: lead.checked || '',
        evidence: Array.isArray(lead.evidence) ? lead.evidence : []
      };
      state.heroMode = 'client';
      applyLanguage(state.lang);
    } catch (_) {
      // Silently retain safe public defaults if loopback endpoint is unavailable
    }
  }

  function init() {
    setupNavigationDrawer();
    bindEvents();
    applyLanguage('en');
    loadReviewAdapter();
  }

  init();
})();
