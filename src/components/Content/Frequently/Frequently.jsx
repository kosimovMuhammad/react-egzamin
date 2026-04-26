import React from 'react';
import { useTranslation } from 'react-i18next';

const FaqSection = () => {
  const { t } = useTranslation();

  const questionKeys = ['open_account', 'loan_documents', 'online_access', 'security'];

  return (
    <section className="bg-[#0f0f0f] text-white py-16 px-4 md:px-10">
      <div className="max-w-[1150px] mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            <span className="text-[#CAFF33]">{t('faq.title').split(' ')[0]}</span> {t('faq.title').split(' ').slice(1).join(' ')}
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            {t('faq.subtitle')}
          </p>
        </div>

        <hr className="border-gray-800 mb-12" />

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {questionKeys.map((key) => (
            <div 
              key={key} 
              className="border border-gray-800 rounded-xl p-8 hover:border-[#CAFF33] transition-colors duration-300"
            >
              <h3 className="text-lg font-medium mb-6">
                {t(`faq.questions.${key}.title`)}
              </h3>
              <hr className="border-gray-800 mb-6" />
              <p className="text-gray-400 leading-relaxed text-sm">
                {t(`faq.questions.${key}.answer`)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <button className="flex items-center gap-2 bg-[#1A1A1A] border border-gray-800 px-6 py-3 rounded-full hover:bg-[#262626] transition-all">
            <span>{t('faq.load_more')}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L6 6L11 1" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;