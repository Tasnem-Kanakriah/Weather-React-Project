import i18n from 'i18next';
import {
    initReactI18next
} from 'react-i18next';
// import LanguageDetector from 'i18next-browser-languagedetector';
// import Backend from 'i18next-http-backend';

i18n
    //   .use(Backend)
    //   .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: {
                    country: "Damascus",
                    minimum: "Minimum",
                    maximum: 'Maximum',
                    "clear sky": "clear sky",
                    "few clouds": "few clouds",
                    "scattered clouds": "scattered clouds",
                    "broken clouds": "broken clouds",
                    "shower rain": "shower rain",
                    "rain": "rain",
                    "thunderstorm": "thunderstorm",
                    "snow": "snow",
                    "mist": "mist"
                },
            },
            ar: {
                translation: {
                    country: 'دمشق',
                    minimum: "الصغرى",
                    maximum: 'الكبرى',
                    "clear sky": "سماء صافية",
                    "few clouds": "غيوم قليلة",
                    "scattered clouds": "غيوم متفرقة",
                    "broken clouds": "غيوم متكسرة",
                    "shower rain": "زخات المطر",
                    "rain": "مطر",
                    "thunderstorm": "عاصفة رعدية",
                    "snow": "ثلج",
                    "mist": "ضباب"
                },
            },
        },
        lng: "en",
        debug: true,
        fallbackLng: 'en',
    });

export default i18n;