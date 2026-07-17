/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        games: 'Games',
        marketplace: 'Marketplace',
        sell: 'Sell',
        blog: 'Blog',
        support: 'Support',
        login: 'Login',
        register: 'Register',
      },
      hero: {
        title1: 'Level Up Your',
        title2: 'Legacy.',
        subtitle: "The world's most secure marketplace for high-tier gaming accounts. Verified sellers, instant delivery, and zero-risk transactions.",
        buyNow: 'Explore Market',
        sellNow: 'Join as Seller',
      },
      auth: {
        roleSelection: 'Choose Your Role',
        buyer: 'Buyer',
        seller: 'Seller',
        buyerDesc: 'Buy gaming accounts safely. Secure escrow. Verified sellers. Fast delivery.',
        sellerDesc: 'Sell gaming accounts. Earn money. Receive payouts. Seller dashboard. Analytics.',
        continueAsBuyer: 'Continue as Buyer',
        continueAsSeller: 'Continue as Seller',
        loginTitle: 'Welcome Back',
        loginSubtitle: 'Log in to your TR Games account.',
        email: 'Email Address',
        password: 'Password',
        forgot: 'Forgot?',
        signIn: 'Sign In',
        orContinue: 'Or continue with',
        noAccount: "Don't have an account?",
        registerNow: 'Register now',
        buyerRegTitle: 'Create Buyer Account',
        buyerRegSubtitle: 'Sign up to start buying accounts securely.',
        fullName: 'Full Name',
        signUp: 'Sign Up',
        alreadyHaveAccount: 'Already have an account?',
        login: 'Log in',
        sellerRegTitle: 'Seller Registration',
        sellerRegSubtitle: 'Join our verified sellers program and start earning.',
        storeName: 'Store Name',
        phoneNumber: 'Phone Number',
        country: 'Country',
        verificationDoc: 'Verification Document (National ID/Passport)',
        uploadDesc: 'Click to upload or drag and drop',
        uploadNote: 'JPG, PNG or PDF (Max 5MB)',
        termsAgreement: 'I agree to the Terms of Service and Seller Agreement. I understand my account will be pending verification before I can create listings.',
        submitApp: 'Submit Application',
        secureData: 'Secure data encryption enabled',
        backHome: 'Back to Home',
        backRole: 'Back to Role Selection',
        onboarding: 'Onboarding',
        choosePath: 'Choose Your Path.',
        eliteCircle: "Join the world's most elite gaming circle",
        google: 'Google',
        facebook: 'Facebook',
      },
      marketplace: {
        title1: 'Gaming',
        title2: 'Vault.',
        subtitle: 'Browse thousands of secure gaming accounts from verified elite sellers.',
        searchPlaceholder: 'SEARCH ASSETS...',
        filter: 'Filter',
        eliteListing: 'Elite Listing',
        marketValue: 'Market Value',
        purchaseAsset: 'Purchase Asset',
        discovery: 'Discovery',
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        games: 'الألعاب',
        marketplace: 'المتجر',
        sell: 'بيع',
        blog: 'المدونة',
        support: 'الدعم',
        login: 'تسجيل الدخول',
        register: 'إنشاء حساب',
      },
      hero: {
        title1: 'ارتقِ بمستوى',
        title2: 'إرثك.',
        subtitle: 'المتجر الأكثر أماناً في العالم لحسابات الألعاب عالية المستوى. بائعون موثوقون، تسليم فوري، ومعاملات خالية من المخاطر.',
        buyNow: 'تصفح المتجر',
        sellNow: 'انضم كبائع',
      },
      auth: {
        roleSelection: 'اختر دورك',
        buyer: 'مشتري',
        seller: 'بائع',
        buyerDesc: 'اشترِ حسابات الألعاب بأمان. ضمان آمن. بائعون موثوقون. تسليم سريع.',
        sellerDesc: 'بع حسابات الألعاب. اربح المال. استلم مستحقاتك. لوحة تحكم البائع. تحليلات.',
        continueAsBuyer: 'الاستمرار كمشتري',
        continueAsSeller: 'الاستمرار كبائع',
        loginTitle: 'مرحباً بعودتك',
        loginSubtitle: 'قم بتسجيل الدخول إلى حسابك في TR Games.',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        forgot: 'نسيت؟',
        signIn: 'تسجيل الدخول',
        orContinue: 'أو الاستمرار بواسطة',
        noAccount: 'ليس لديك حساب؟',
        registerNow: 'سجل الآن',
        buyerRegTitle: 'إنشاء حساب مشتري',
        buyerRegSubtitle: 'سجل لتبدأ في شراء الحسابات بأمان.',
        fullName: 'الاسم الكامل',
        signUp: 'إنشاء حساب',
        alreadyHaveAccount: 'لديك حساب بالفعل؟',
        login: 'سجل دخول',
        sellerRegTitle: 'تسجيل البائع',
        sellerRegSubtitle: 'انضم إلى برنامج البائعين الموثوقين لدينا وابدأ في الربح.',
        storeName: 'اسم المتجر',
        phoneNumber: 'رقم الهاتف',
        country: 'البلد',
        verificationDoc: 'وثيقة التحقق (الهوية الوطنية / جواز السفر)',
        uploadDesc: 'انقر للرفع أو قم بالسحب والإفلات',
        uploadNote: 'JPG أو PNG أو PDF (بحد أقصى 5 ميجابايت)',
        termsAgreement: 'أوافق على شروط الخدمة واتفاقية البائع. أدرك أن حسابي سيكون قيد التحقق قبل أن أتمكن من إنشاء القوائم.',
        submitApp: 'إرسال الطلب',
        secureData: 'تشفير البيانات الآمن مفعل',
        backHome: 'العودة للرئيسية',
        backRole: 'العودة لاختيار الدور',
        onboarding: 'بدء الاستخدام',
        choosePath: 'اختر مسارك.',
        eliteCircle: 'انضم إلى نخبة مجتمع الألعاب في العالم',
        google: 'جوجل',
        facebook: 'فيسبوك',
      },
      marketplace: {
        title1: 'خزنة',
        title2: 'الألعاب.',
        subtitle: 'تصفح آلاف حسابات الألعاب الآمنة من بائعين موثوقين.',
        searchPlaceholder: 'ابحث عن الأصول...',
        filter: 'تصفية',
        eliteListing: 'قائمة مميزة',
        marketValue: 'القيمة السوقية',
        purchaseAsset: 'شراء الأصل',
        discovery: 'اكتشاف',
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;
