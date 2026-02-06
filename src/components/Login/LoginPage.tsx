import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store';
import { useLoginForm, useRegisterForm } from '../../hooks';
import {
  Container,
  LoginCard,
  LogoContainer,
  Title,
  Subtitle,
  Form,
  InputGroup,
  Label,
  InputWrapper,
  InputIcon,
  Input,
  PasswordToggle,
  RememberMeContainer,
  Checkbox,
  CheckboxLabel,
  ErrorMessage,
  SubmitButton,
  RegisterLink,
  Separator,
  SeparatorLine,
  SeparatorText,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
} from './LoginPage.styles';

import FrameLogoSvg from '../../assets/Frame 1.svg';
import MailIcon from '../../assets/mail-01.svg';
import LockIcon from '../../assets/Icon.svg';
import VisionIcon from '../../assets/vision.svg';

const LoginPage: React.FC = () => {
  const { t } = useTranslation();
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, checkAuth } = useAuthStore();

  const {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    loading,
    error,
    handleSubmit,
  } = useLoginForm();

  const {
    registerData,
    registerLoading,
    registerError,
    handleRegisterChange,
    handleRegisterSubmit,
  } = useRegisterForm(() => setShowRegister(false));

  useEffect(() => {
    checkAuth();
    if (isAuthenticated) {
      navigate('/products');
    }
  }, [isAuthenticated, navigate, checkAuth]);

  return (
    <Container>
      <LoginCard>
        <LogoContainer>
          <img src={FrameLogoSvg} alt="Logo" width="64" height="64" />
        </LogoContainer>

        <Title>{t('auth.welcome')}</Title>
        <Subtitle>{t('auth.pleaseAuth')}</Subtitle>

        <Form onSubmit={handleSubmit}>
          <InputGroup>
            <Label>{t('auth.email')}</Label>
            <InputWrapper>
              <InputIcon>
                <img src={MailIcon} alt="Email" width="20" height="20" />
              </InputIcon>
              <Input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('auth.usernamePlaceholder')}
                $hasIcon={true}
              />
            </InputWrapper>
          </InputGroup>

          <InputGroup>
            <Label>{t('auth.password')}</Label>
            <InputWrapper>
              <InputIcon>
                <img src={LockIcon} alt="Lock" width="18" height="20" />
              </InputIcon>
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                $hasIcon={true}
              />
              <PasswordToggle type="button" onClick={() => setShowPassword(!showPassword)}>
                <img src={VisionIcon} alt={showPassword ? 'Hide' : 'Show'} width="22" height="20" />
              </PasswordToggle>
            </InputWrapper>
          </InputGroup>

          {error && <ErrorMessage>{error}</ErrorMessage>}

          <RememberMeContainer>
            <Checkbox
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <CheckboxLabel htmlFor="remember">{t('auth.rememberMe')}</CheckboxLabel>
          </RememberMeContainer>

          <SubmitButton type="submit" disabled={loading}>
            {loading ? t('auth.loggingIn') : t('auth.login')}
          </SubmitButton>

          <Separator>
            <SeparatorLine />
            <SeparatorText>или</SeparatorText>
            <SeparatorLine />
          </Separator>

          <RegisterLink type="button" onClick={() => setShowRegister(true)}>
            {t('auth.noAccount')} {t('auth.create')}
          </RegisterLink>
        </Form>
      </LoginCard>

      {showRegister && (
        <ModalOverlay onClick={() => setShowRegister(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>{t('auth.createAccount')}</ModalTitle>
              <CloseButton onClick={() => setShowRegister(false)}>✕</CloseButton>
            </ModalHeader>

            <Form onSubmit={handleRegisterSubmit}>
              <InputGroup>
                <Label>{t('auth.username')} *</Label>
                <Input
                  type="text"
                  value={registerData.username}
                  onChange={(e) => handleRegisterChange('username', e.target.value)}
                  placeholder={t('auth.usernamePlaceholder')}
                  $hasIcon={false}
                />
              </InputGroup>

              <InputGroup>
                <Label>{t('auth.email')} *</Label>
                <Input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => handleRegisterChange('email', e.target.value)}
                  placeholder={t('auth.emailPlaceholder')}
                  $hasIcon={false}
                />
              </InputGroup>

              <InputGroup>
                <Label>{t('auth.password')} *</Label>
                <InputWrapper>
                  <InputIcon>
                    <img src={LockIcon} alt="Lock" width="18" height="20" />
                  </InputIcon>
                  <Input
                    type="password"
                    value={registerData.password}
                    onChange={(e) => handleRegisterChange('password', e.target.value)}
                    placeholder={t('auth.passwordPlaceholder')}
                    $hasIcon={true}
                  />
                </InputWrapper>
              </InputGroup>

              <InputGroup>
                <Label>{t('auth.firstName')} *</Label>
                <Input
                  type="text"
                  value={registerData.firstName}
                  onChange={(e) => handleRegisterChange('firstName', e.target.value)}
                  placeholder={t('auth.firstNamePlaceholder')}
                  $hasIcon={false}
                />
              </InputGroup>

              <InputGroup>
                <Label>{t('auth.lastName')} *</Label>
                <Input
                  type="text"
                  value={registerData.lastName}
                  onChange={(e) => handleRegisterChange('lastName', e.target.value)}
                  placeholder={t('auth.lastNamePlaceholder')}
                  $hasIcon={false}
                />
              </InputGroup>

              {registerError && <ErrorMessage>{registerError}</ErrorMessage>}

              <SubmitButton type="submit" disabled={registerLoading}>
                {registerLoading ? t('auth.registering') : t('auth.register')}
              </SubmitButton>

              <RegisterLink type="button" onClick={() => setShowRegister(false)}>
                {t('auth.alreadyHaveAccount')} {t('auth.loginLink')}
              </RegisterLink>
            </Form>
          </ModalContent>
        </ModalOverlay>
      )}
    </Container>
  );
};

export default LoginPage;
