import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Building2, 
  Coins, 
  BarChart3, 
  CreditCard 
} from 'lucide-react';

const UseCasesSection2 = () => {
  const { t } = useTranslation();

  const cards = [
    { label: t('useCases2.cards.personal'), icon: <Building2 size={24} className="text-[#CAFF33]" /> },
    { label: t('useCases2.cards.future'), icon: <Coins size={24} className="text-[#CAFF33]" /> },
    { label: t('useCases2.cards.home'), icon: <BarChart3 size={24} className="text-[#CAFF33]" /> },
    { label: t('useCases2.cards.education'), icon: <CreditCard size={24} className="text-[#CAFF33]" /> },
  ];

  return (
    <section className="bg-[#0f0f0f] text-white px-6 py-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10 md:gap-12 items-center">
          
          <div className="w-full md:w-1/2 text-center md:text-left order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('useCases2.forIndividuals')}</h3>
            <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed italic opacity-80">
              {t('useCases2.indDesc')}
            </p>

            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-t border-[#262626] pt-10 mb-10">
              <div className="flex flex-col items-center md:items-start">
                <span className="text-[#CAFF33] text-4xl md:text-5xl font-bold block mb-2">68%</span>
                <p className="text-xs text-gray-500 max-w-[120px]">{t('useCases.stats.planning')}</p>
              </div>
              
              <div className="hidden md:block h-16 border-l border-[#262626]"></div>
              
              <div className="flex flex-col items-center md:items-start">
                <span className="text-[#CAFF33] text-4xl md:text-5xl font-bold block mb-2">33%</span>
                <p className="text-xs text-gray-500 max-w-[120px]">{t('useCases.stats.debt')}</p>
              </div>

              <div className="hidden md:block h-16 border-l border-[#262626]"></div>

              <div className="flex flex-col items-center md:items-start">
                <span className="text-[#CAFF33] text-4xl md:text-5xl font-bold block mb-2">91%</span>
                <p className="text-xs text-gray-500 max-w-[120px]">{t('useCases.stats.freedom')}</p>
              </div>
            </div>

            <button className="w-full md:w-auto bg-[#1a1a1a] text-white border border-[#262626] px-8 py-3 rounded-full hover:bg-[#CAFF33] hover:text-black transition-all font-medium">
              {t('useCases.btn')}
            </button>
          </div>

          <div className="w-full md:w-1/2 bg-[#141414] p-6 md:p-10 rounded-[20px] border border-[#262626] relative overflow-hidden order-1 md:order-2">
            <div className="absolute top-0 left-0 w-32 h-32 bg-[#CAFF33] opacity-5 blur-[80px]"></div>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              {cards.map((card, index) => (
                <div key={index} className="bg-[#0f0f0f] border border-[#262626] p-6 md:p-8 rounded-xl text-center flex flex-col items-center justify-center gap-4 hover:border-[#CAFF33] transition-all duration-300 group">
                  <div className="bg-[#1a1a1a] p-3 md:p-4 rounded-full border border-[#262626] group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <p className="text-xs md:text-sm font-medium leading-tight">{card.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default UseCasesSection2;