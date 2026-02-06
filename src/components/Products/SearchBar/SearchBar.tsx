import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchContainer, SearchIcon, SearchInput } from './SearchBar.styles';
import SearchIconSvg from '../../../assets/i-search.svg';

interface SearchBarProps {
  onSearch: (query: string) => void;
  debounceMs?: number;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, debounceMs = 500 }) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSearch = useCallback(
    (term: string) => {
      const timer = setTimeout(() => {
        onSearch(term);
      }, debounceMs);

      return () => clearTimeout(timer);
    },
    [onSearch, debounceMs]
  );

  useEffect(() => {
    const cleanup = debouncedSearch(searchTerm);
    return cleanup;
  }, [searchTerm, debouncedSearch]);

  return (
    <SearchContainer>
      <SearchIcon>
        <img src={SearchIconSvg} alt="Search" />
      </SearchIcon>
      <SearchInput
        type="text"
        placeholder={t('products.searchPlaceholder')}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </SearchContainer>
  );
};

export default SearchBar;
