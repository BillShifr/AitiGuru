import { useTranslation } from 'react-i18next';
import { LanguageSwitcherButton } from './LanguageSwitcher.styles';

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(newLang);
  };

  return (
    <LanguageSwitcherButton onClick={toggleLanguage} title={i18n.language === 'ru' ? 'EN' : 'RU'}>
      {i18n.language === 'ru' ? 'EN' : 'RU'}
    </LanguageSwitcherButton>
  );
};
