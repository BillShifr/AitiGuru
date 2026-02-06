import { useTranslation } from 'react-i18next';
import { useNotificationsStore } from '../../../store/notificationsStore';
import {
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalTitle,
  CloseButton,
  NotificationsList,
  NotificationItem,
  NotificationMessage,
  NotificationTime,
  NotificationType,
  EmptyState,
  ClearButton,
  ClearAllButton,
} from './NotificationsModal.styles';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const { notifications, clearNotifications, removeNotification } = useNotificationsStore();

  if (!isOpen) return null;

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return t('notifications.justNow');
    if (minutes < 60) return `${minutes} ${t('notifications.minutesAgo')}`;
    if (hours < 24) return `${hours} ${t('notifications.hoursAgo')}`;
    if (days < 7) return `${days} ${t('notifications.daysAgo')}`;
    return date.toLocaleDateString();
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'success':
        return t('notifications.success');
      case 'error':
        return t('notifications.error');
      case 'info':
        return t('notifications.info');
      default:
        return '';
    }
  };

  const handleClearAll = () => {
    clearNotifications();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{t('notifications.title')}</ModalTitle>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {notifications.length > 0 && (
              <ClearAllButton onClick={handleClearAll}>
                {t('notifications.clearAll')}
              </ClearAllButton>
            )}
            <CloseButton onClick={onClose}>×</CloseButton>
          </div>
        </ModalHeader>

        {notifications.length === 0 ? (
          <EmptyState>{t('notifications.empty')}</EmptyState>
        ) : (
          <NotificationsList>
            {notifications.map((notification) => (
              <NotificationItem key={notification.id} $type={notification.type}>
                <NotificationType $type={notification.type}>
                  {getTypeLabel(notification.type)}
                </NotificationType>
                <NotificationMessage>{notification.message}</NotificationMessage>
                <NotificationTime>{formatTime(notification.timestamp)}</NotificationTime>
                <ClearButton onClick={() => removeNotification(notification.id)}>×</ClearButton>
              </NotificationItem>
            ))}
          </NotificationsList>
        )}
      </ModalContent>
    </ModalOverlay>
  );
};
