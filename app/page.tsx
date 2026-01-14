"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

type Country = "usa" | "spain" | "russia";

const translations = {
  usa: {
    title: "Get up to $15 for Cheap balance",
    subtitle: "We give bonuses for honest reviews.",
    subtitleNote: "Pay up to 100% of your next purchases with them",
    howToGet: "How to get bonuses:",
    step1: "Write a review:",
    step1Text: " Go to ",
    appStore: "App Store",
    or: " or ",
    googlePlay: "Google Play",
    googleReviews: "Trustpilot",
    yandex: "Yandex",
    step1End: " and rate our marketplace.",
    step2: "Confirm the action:",
    step2Text: " Enter the nickname or email you used for the review in the form below.",
    infoTitle: "Review verification",
    infoNote: "Our system checks every review. Verification takes up to 48 hours — stores publish reviews with a delay. Bonuses are credited only after confirmation.",
    formTitle: "Select platforms where you left reviews:",
    inputPlaceholder: "Nickname or email from review",
    submitButton: "Submit for verification",
    submitting: "Submitting...",
    alertSuccess: "Thank you! We will check the review and credit the bonuses.",
    verifyingTitle: "Verifying reviews",
    verifyingSubtitle: "Checking your reviews on the platforms...",
    successTitle: "Thank you!",
    successText: "Bonuses will be credited after review publication and verification. This usually takes up to 48 hours.",
    platformCardLabel: "for review in",
    currency: "$",
    reviewAmount: "5",
  },
  spain: {
    title: "Obtén hasta 15€ para el saldo de Cheap",
    subtitle: "Damos bonos por reseñas honestas.",
    subtitleNote: "Paga hasta el 100% de tus próximas compras con ellos",
    howToGet: "Cómo obtener bonos:",
    step1: "Escribe una reseña:",
    step1Text: " Ve a ",
    appStore: "App Store",
    or: " o ",
    googlePlay: "Google Play",
    googleReviews: "Trustpilot",
    yandex: "Yandex",
    step1End: " y califica nuestro marketplace.",
    step2: "Confirma la acción:",
    step2Text: " Indica el apodo o email con el que dejaste la reseña en el formulario a continuación.",
    infoTitle: "Verificación de reseñas",
    infoNote: "Nuestro sistema verifica cada reseña. La verificación toma hasta 48 horas — las tiendas publican con retraso. Los bonos se acreditan solo después de la confirmación.",
    formTitle: "Selecciona las plataformas donde dejaste reseñas:",
    inputPlaceholder: "Apodo o email de la reseña",
    submitButton: "Enviar para verificación",
    submitting: "Enviando...",
    alertSuccess: "¡Gracias! Verificaremos la reseña y acreditaremos los bonos.",
    verifyingTitle: "Verificando reseñas",
    verifyingSubtitle: "Comprobando tus reseñas en las plataformas...",
    successTitle: "¡Gracias!",
    successText: "Los bonos se acreditarán después de la publicación y verificación de las reseñas. Esto suele tardar hasta 48 horas.",
    platformCardLabel: "por reseña en",
    currency: "€",
    reviewAmount: "5",
  },
  russia: {
    title: "Получите до 600₽ на баланс SuperCheap",
    subtitle: "Дарим бонусы за честные отзывы.",
    subtitleNote: "Оплатите ими до 100% следующих покупок",
    howToGet: "Как получить бонусы:",
    step1: "Напишите отзыв:",
    step1Text: " Перейдите в ",
    appStore: "App Store",
    or: " или ",
    googlePlay: "Google Play",
    googleReviews: "Google Reviews",
    yandex: "Яндекс Отзывы",
    step1End: " и оцените работу нашего маркетплейса.",
    step2: "Подтвердите действие:",
    step2Text: " Укажите никнейм или email, под которым оставлен отзыв, в форме ниже.",
    infoTitle: "Проверка отзывов",
    infoNote: "Наша система проверяет каждый отзыв. Проверка занимает до 48 часов — магазины публикуют с задержкой. Бонусы начисляются только после подтверждения.",
    formTitle: "Выберите платформы, где вы оставили отзывы:",
    inputPlaceholder: "Никнейм или email из отзыва",
    submitButton: "Отправить на проверку",
    submitting: "Отправка...",
    alertSuccess: "Спасибо! Мы проверим отзыв и начислим бонусы.",
    verifyingTitle: "Проверяем отзывы",
    verifyingSubtitle: "Ищем ваши отзывы на платформах...",
    successTitle: "Спасибо!",
    successText: "Бонусы будут начислены после публикации и проверки отзывов. Обычно это занимает до 48 часов.",
    platformCardLabel: "за отзыв в",
    currency: "₽",
    reviewAmount: "200",
  },
};

const countryNames = {
  usa: "USA",
  spain: "Spain",
  russia: "Russia",
};

type PlatformKey = "appStore" | "googlePlay" | "googleReviews" | "yandex";

export default function Home() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<Record<PlatformKey, string>>({
    appStore: "",
    googlePlay: "",
    googleReviews: "",
    yandex: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [country, setCountry] = useState<Country>("usa");
  const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);

  const handleCountryChange = (newCountry: Country) => {
    setCountry(newCountry);
    setIsCountryMenuOpen(false);
    // Reset selected platforms when country changes
    setSelectedPlatforms({
      appStore: "",
      googlePlay: "",
      googleReviews: "",
      yandex: "",
    });
  };

  const handlePlatformToggle = (platform: PlatformKey) => {
    setSelectedPlatforms(prev => {
      const currentValue = prev[platform];
      // If currently empty, set to space to mark as "selected but empty"
      // If has any value, clear it
      return {
        ...prev,
        [platform]: currentValue === "" ? " " : "",
      };
    });
  };

  const handleNicknameChange = (platform: PlatformKey, value: string) => {
    setSelectedPlatforms(prev => ({
      ...prev,
      [platform]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise(resolve => setTimeout(resolve, 300));
    setIsSubmitting(false);
    setIsVerifying(true);

    const submittedReviews = Object.entries(selectedPlatforms)
      .filter(([_, nickname]) => nickname.trim() !== "")
      .map(([platform, nickname]) => ({ platform, nickname }));

    console.log("Submitted reviews:", submittedReviews);

    // 3 second verification animation
    await new Promise(resolve => setTimeout(resolve, 3000));

    setIsVerifying(false);
    setIsSubmitted(true);

    setSelectedPlatforms({
      appStore: "",
      googlePlay: "",
      googleReviews: "",
      yandex: "",
    });
  };

  const t = translations[country];

  // Define available platforms based on country
  const platforms: Array<{ key: PlatformKey; name: string; icon: React.ReactNode }> = [
    {
      key: "appStore",
      name: t.appStore,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor"/>
        </svg>
      ),
    },
    {
      key: "googlePlay",
      name: t.googlePlay,
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3.5 20.5V3.5C3.5 2.95 3.8 2.5 4.3 2.25L13.5 12L4.3 21.75C3.8 21.5 3.5 21.05 3.5 20.5Z" fill="#4285F4"/>
          <path d="M16.8 15.3L13.5 12L16.8 8.7L20.8 11C21.4 11.35 21.4 12.65 20.8 13L16.8 15.3Z" fill="#FBBC04"/>
          <path d="M4.3 21.75L13.5 12L16.8 15.3L5.7 21.95C5.2 22.2 4.7 22.1 4.3 21.75Z" fill="#EA4335"/>
          <path d="M4.3 2.25C4.7 1.9 5.2 1.8 5.7 2.05L16.8 8.7L13.5 12L4.3 2.25Z" fill="#34A853"/>
        </svg>
      ),
    },
    ...(country === "russia" ? [{
      key: "yandex" as PlatformKey,
      name: t.yandex,
      icon: (
        <Image
          src="/Yandex_icon.svg"
          alt="Yandex"
          width={24}
          height={24}
        />
      ),
    }] : [{
      key: "googleReviews" as PlatformKey,
      name: t.googleReviews,
      icon: (
        <Image
          src="/trustpilot.svg"
          alt="Trustpilot"
          width={24}
          height={24}
        />
      ),
    }]),
  ];

  const isFormValid = Object.values(selectedPlatforms).some(nickname => nickname.trim() !== "");

  return (
    <div className="min-h-screen px-5 py-6">
      <main className="mx-auto max-w-md">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <Image
            src="/cheapLogo.svg"
            alt="Cheap"
            width={120}
            height={35}
            className="h-auto w-[100px]"
            priority
          />

          <div className="relative">
            <button
              onClick={() => setIsCountryMenuOpen(!isCountryMenuOpen)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 cursor-pointer transition-all duration-200 hover:border-gray-300 hover:text-gray-900"
              aria-label="Change country"
            >
              {countryNames[country]}
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {isCountryMenuOpen && (
              <div className="absolute top-[calc(100%+0.5rem)] right-0 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-10 min-w-[150px]">
                {(Object.keys(countryNames) as Country[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => handleCountryChange(c)}
                    className={`block w-full px-4 py-3.5 text-left text-sm font-medium transition-colors ${
                      country === c
                        ? "bg-[#FF0850] text-white hover:bg-[#E00747]"
                        : "bg-white text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {countryNames[c]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <section className="card">
          <h1 className="main-title">{t.title}</h1>
          <p className="main-subtitle">{t.subtitle} <span className="subtitle-note">{t.subtitleNote}</span></p>

          <div className="platform-cards">
            <a href="https://apps.apple.com/app/supercheap/id6749011167" target="_blank" rel="noopener noreferrer" className="platform-card">
              <svg className="platform-card-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor"/>
              </svg>
              <span className="platform-card-label">{t.platformCardLabel}</span>
              <span className="platform-card-name">{t.appStore}</span>
              <span className="platform-card-amount">{t.currency}{t.reviewAmount}</span>
            </a>
            <a href="https://play.google.com/store/apps/details?id=app.supercheap" target="_blank" rel="noopener noreferrer" className="platform-card">
              <svg className="platform-card-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3.5 20.5V3.5C3.5 2.95 3.8 2.5 4.3 2.25L13.5 12L4.3 21.75C3.8 21.5 3.5 21.05 3.5 20.5Z" fill="#4285F4"/>
                <path d="M16.8 15.3L13.5 12L16.8 8.7L20.8 11C21.4 11.35 21.4 12.65 20.8 13L16.8 15.3Z" fill="#FBBC04"/>
                <path d="M4.3 21.75L13.5 12L16.8 15.3L5.7 21.95C5.2 22.2 4.7 22.1 4.3 21.75Z" fill="#EA4335"/>
                <path d="M4.3 2.25C4.7 1.9 5.2 1.8 5.7 2.05L16.8 8.7L13.5 12L4.3 2.25Z" fill="#34A853"/>
              </svg>
              <span className="platform-card-label">{t.platformCardLabel}</span>
              <span className="platform-card-name">{t.googlePlay}</span>
              <span className="platform-card-amount">{t.currency}{t.reviewAmount}</span>
            </a>
            {country === "russia" ? (
              <a href="https://reviews.yandex.ru/shop/supercheap.ru" target="_blank" rel="noopener noreferrer" className="platform-card">
                <Image
                  src="/Yandex_icon.svg"
                  alt="Yandex"
                  width={24}
                  height={24}
                  className="platform-card-icon"
                />
                <span className="platform-card-label">{t.platformCardLabel}</span>
                <span className="platform-card-name">{t.yandex}</span>
                <span className="platform-card-amount">{t.currency}{t.reviewAmount}</span>
              </a>
            ) : (
              <a href="https://www.trustpilot.com/" target="_blank" rel="noopener noreferrer" className="platform-card">
                <Image
                  src="/trustpilot.svg"
                  alt="Trustpilot"
                  width={24}
                  height={24}
                  className="platform-card-icon"
                />
                <span className="platform-card-label">{t.platformCardLabel}</span>
                <span className="platform-card-name">{t.googleReviews}</span>
                <span className="platform-card-amount">{t.currency}{t.reviewAmount}</span>
              </a>
            )}
          </div>

          <h2 className="how-to-title">{t.howToGet}</h2>

          <div className="steps-list">
            <div className="step-item-new">
              <span className="step-number">1</span>
              <p className="step-content">
                <strong>{t.step1}</strong>{t.step1Text}
                <a href="https://apps.apple.com/app/supercheap/id6749011167" target="_blank" rel="noopener noreferrer" className="store-link">{t.appStore}</a>
                {t.or}
                <a href="https://play.google.com/store/apps/details?id=app.supercheap" target="_blank" rel="noopener noreferrer" className="store-link">{t.googlePlay}</a>
                {t.or}
                <a href={country === "russia" ? "https://reviews.yandex.ru/shop/supercheap.ru" : "https://www.trustpilot.com/"} target="_blank" rel="noopener noreferrer" className="store-link">
                  {country === "russia" ? t.yandex : t.googleReviews}
                </a>
                {t.step1End}
              </p>
            </div>
            <div className="step-item-new">
              <span className="step-number">2</span>
              <p className="step-content">
                <strong>{t.step2}</strong>{t.step2Text}
              </p>
            </div>
          </div>

          <div className="verification-block">
            <div className="verification-header">
              <svg className="verification-icon" width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 2L12.5 4.5H16.5V8.5L19 11L16.5 13.5V17.5H12.5L10 20L7.5 17.5H3.5V13.5L1 11L3.5 8.5V4.5H7.5L10 2Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M7 10.5L9 12.5L13 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="verification-title">{t.infoTitle}</span>
            </div>
            <p className="verification-text">{t.infoNote}</p>
          </div>

          <div className="divider"></div>

          {isVerifying ? (
            <div className="verification-state">
              <div className="verification-spinner">
                <svg className="spinner-circle" viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
                </svg>
                <svg className="spinner-check" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12L11.5 14.5L15 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="verification-state-title">{t.verifyingTitle}</h3>
              <p className="verification-state-subtitle">{t.verifyingSubtitle}</p>
            </div>
          ) : isSubmitted ? (
            <div className="success-state">
              <div className="success-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#10B981" fillOpacity="0.1"/>
                  <path d="M8 12L11 15L16 9" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="success-title">{t.successTitle}</h3>
              <p className="success-text">{t.successText}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3 className="form-title">{t.formTitle}</h3>

              <div className="platform-selector-grid">
                {platforms.map((platform) => {
                  const platformValue = selectedPlatforms[platform.key];
                  const isSelected = platformValue !== "";

                  return (
                    <div key={platform.key} className={`platform-selector ${isSelected ? "active" : ""}`}>
                      <div
                        className="platform-selector-header"
                        onClick={() => handlePlatformToggle(platform.key)}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handlePlatformToggle(platform.key)}
                          className="platform-checkbox"
                          tabIndex={-1}
                        />
                        <div className="platform-info">
                          <div className="platform-icon-wrapper">
                            {platform.icon}
                          </div>
                          <span className="platform-selector-name">{platform.name}</span>
                        </div>
                        <span className="platform-selector-amount">{t.currency}{t.reviewAmount}</span>
                      </div>

                      {isSelected && (
                        <div className="platform-input-wrapper">
                          <input
                            type="text"
                            value={platformValue.trim()}
                            onChange={(e) => handleNicknameChange(platform.key, e.target.value)}
                            className="platform-input"
                            placeholder={t.inputPlaceholder}
                            required
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !isFormValid}
                className="btn-primary"
              >
                {isSubmitting ? t.submitting : t.submitButton}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
