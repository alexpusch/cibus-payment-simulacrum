import { Injectable } from '@angular/core';

export type Language = 'he' | 'en';

export const TRANSLATIONS = {
    he: {
        greeting: 'היי, Alex Puschinsky',
        monthlyBalance: 'יתרה חודשית: ₪61.02',
        balanceDisclaimer: '* יתרת התקציב בפועל כפופה למדיניות המעסיק',
        chargedAmountTitle: 'הסכום לחיוב בסיבוס:',
        creditCardCharge: '(הסכום שיחויב בכרטיס האשראי שלך: ₪85.28)',
        splitTitle: 'חלוקת התשלום עם חברים',
        myCharge: 'החיוב שלי',
        addFriends: 'הוספת חברים לחלוקה',
        chooseFriend: 'בחירת חבר/ה',
        confirmPayment: 'אישור התשלום באמצעות סיבוס',
        accessibility: 'הצהרת נגישות',
        logout: 'יציאה מהחשבון',
        switchLang: 'עברית'
    },
    en: {
        greeting: 'Hi, Alex Puschinsky',
        monthlyBalance: 'Monthly Balance: ₪61.02',
        balanceDisclaimer: '* Actual budget balance subject to employer policy',
        chargedAmountTitle: 'Amount to charge in Cibus:',
        creditCardCharge: '(Amount to be charged to your credit card: ₪85.28)',
        splitTitle: 'Split payment with friends',
        myCharge: 'My Charge',
        addFriends: 'Add friends to split',
        chooseFriend: 'Choose Friend',
        confirmPayment: 'Confirm payment via Cibus',
        accessibility: 'Accessibility Statement',
        logout: 'Logout',
        switchLang: 'English'
    }
};

@Injectable({
    providedIn: 'root'
})
export class LanguageService {
    currentLang: Language = 'he';

    get text() {
        return TRANSLATIONS[this.currentLang];
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'he' ? 'en' : 'he';
        document.body.dir = this.currentLang === 'he' ? 'rtl' : 'ltr';
    }
}
