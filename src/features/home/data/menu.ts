import { ImageSourcePropType } from 'react-native';

export type MenuItem = {
  id: number;
  label: string;
  icon: ImageSourcePropType;
  badge?: number;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 0,
    label: 'News Feed',
    icon: { uri: 'https://img.icons8.com/ios-filled/100/5a7abf/news.png' },
  },
  {
    id: 1,
    label: 'Messages',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/speech-bubble.png',
    },
  },
  {
    id: 2,
    label: 'Requests',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/add-user-male.png',
    },
  },
  {
    id: 3,
    label: 'Notifications',
    icon: { uri: 'https://img.icons8.com/ios-filled/100/5a7abf/globe--v1.png' },
    badge: 3,
  },
  {
    id: 4,
    label: 'Events',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/calendar--v1.png',
    },
  },
  {
    id: 5,
    label: 'Photos',
    icon: { uri: 'https://img.icons8.com/ios-filled/100/5a7abf/image.png' },
  },
  {
    id: 6,
    label: 'Friends',
    icon: { uri: 'https://img.icons8.com/ios-filled/100/5a7abf/friends.png' },
  },
  {
    id: 7,
    label: 'Profile',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/user-male-circle.png',
    },
  },
  {
    id: 8,
    label: 'Groups',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/conference-call.png',
    },
  },
  {
    id: 9,
    label: 'Search',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/search--v1.png',
    },
  },
  {
    id: 10,
    label: 'Pages',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/facebook-like.png',
    },
  },
  {
    id: 11,
    label: 'People',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/user-group-man-man.png',
    },
  },
  {
    id: 12,
    label: 'Settings',
    icon: {
      uri: 'https://img.icons8.com/ios-filled/100/5a7abf/settings--v1.png',
    },
  },
];
