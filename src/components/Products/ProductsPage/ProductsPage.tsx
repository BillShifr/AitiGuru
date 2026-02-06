import { useEffect, useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { productsAPI } from '../../../api';
import { useProductsStore, useAuthStore, useNotificationsStore } from '../../../store';
import { ProductTable } from '../ProductTable';
import { SearchBar } from '../SearchBar';
import { LanguageSwitcher, NotificationsModal } from '../../common';
import toast from 'react-hot-toast';
import type { Product } from '../../../types';
import {
  Container,
  TopBar,
  Title,
  SearchBarContainer,
  TopBarActions,
  IconButton,
  LogoutButton,
  Content,
} from './ProductsPage.styles';

import BellIcon from '../../../assets/Bell.svg';
import MessageIcon from '../../../assets/Message.svg';
import SettingsIcon from '../../../assets/Settings.svg';

const ProductsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setProducts, setLoading, addProduct } = useProductsStore();
  const { isAuthenticated, logout } = useAuthStore();
  const { notificationsEnabled, toggleNotifications } = useNotificationsStore();
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await productsAPI.getAll(120);
      setProducts(response.products);
    } catch {
      toast.error(t('products.loadError'));
    } finally {
      setLoading(false);
    }
  }, [setProducts, setLoading, t]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = useCallback(
    async (query: string) => {
      if (!query.trim()) {
        fetchProducts();
        return;
      }

      setLoading(true);
      try {
        const response = await productsAPI.search(query);
        setProducts(response.products);
      } catch {
        toast.error(t('products.searchError'));
      } finally {
        setLoading(false);
      }
    },
    [setProducts, setLoading, fetchProducts, t]
  );

  const handleAddProduct = async (newProduct: Partial<Product>) => {
    try {
      const response = await productsAPI.add(newProduct);
      addProduct(response);
      toast.success(t('products.addSuccess'));
    } catch {
      toast.error(t('products.addError'));
      throw new Error('Failed to add product');
    }
  };

  const handleLogout = () => {
    logout();
    toast.success(t('common.logoutSuccess'));
    navigate('/');
  };

  return (
    <Container>
      <TopBar>
        <Title>{t('products.title')}</Title>
        <SearchBarContainer>
          <SearchBar onSearch={handleSearch} />
        </SearchBarContainer>
        <TopBarActions>
          <LanguageSwitcher />
          <IconButton
            title={notificationsEnabled ? t('notifications.disable') : t('notifications.enable')}
            onClick={toggleNotifications}
            $active={notificationsEnabled}
            aria-pressed={notificationsEnabled}
          >
            <img src={BellIcon} alt="Notifications" />
          </IconButton>
          <IconButton
            title={t('notifications.title')}
            onClick={() => setIsNotificationsModalOpen(true)}
          >
            <img src={MessageIcon} alt="Messages" />
          </IconButton>
          <IconButton title={t('common.settings')}>
            <img src={SettingsIcon} alt="Settings" />
          </IconButton>
          <LogoutButton onClick={handleLogout}>{t('common.logout')}</LogoutButton>
        </TopBarActions>
      </TopBar>

      <Content>
        <ProductTable onAddProduct={handleAddProduct} />
      </Content>

      <NotificationsModal
        isOpen={isNotificationsModalOpen}
        onClose={() => setIsNotificationsModalOpen(false)}
      />
    </Container>
  );
};

export default ProductsPage;
