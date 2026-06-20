/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { MENU_ITEMS, MenuItem } from '../data/menu';
import GradientBorderCell from '../components/gradient-border-cell';

const { width } = Dimensions.get('window');
const CELL_SIZE = (width - 8) / 3;

const NotifBadge: React.FC<{ count: number }> = ({ count }) => (
  <View style={s.badge}>
    <Text style={s.badgeText}>{count}</Text>
  </View>
);

type GridCellProps = {
  item: MenuItem;
  active: boolean;
  onPress: () => void;
};

const GridCell: React.FC<GridCellProps> = ({ item, active, onPress }) => (
  <GradientBorderCell
    active={active}
    onPress={onPress}
    size={CELL_SIZE}
    borderWidth={1.5}
    gradientColors={['#bb974f', '', '']}
    activeBackground="##ffea6d"
    inactiveBackground="#eef0f7"
  >
    <View style={s.iconWrap}>
      <Image
        source={item.icon}
        style={[s.icon, active && s.iconActive]}
        resizeMode="contain"
      />
      {item.badge ? <NotifBadge count={item.badge} /> : null}
    </View>
    <Text style={[s.iconLabel, active && s.iconLabelActive]} numberOfLines={1}>
      {item.label}
    </Text>
  </GradientBorderCell>
);
// ── Main Screen ──────

const FacebookHomePage: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(0);

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5b7ec9" />

      {/* Top Bar */}
      <View style={s.topBar}>
        <Text style={s.topBarTitle}>News Feed</Text>
      </View>

      {/* Status Row */}
      <View style={s.statusRow}>
        <View style={s.avatar} />
        <View style={s.statusInput}>
          <Text style={s.statusPlaceholder}>Status</Text>
        </View>
        <View style={s.statusActions}>
          {['📷', '+', '⚙'].map((icon, i) => (
            <TouchableOpacity key={i} style={s.statusBtn} activeOpacity={0.7}>
              <Text style={s.statusBtnIcon}>{icon}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={s.divider} />

      {/* Grid */}
      <ScrollView style={s.scroll} contentContainerStyle={s.gridWrap}>
        <View style={s.grid}>
          {MENU_ITEMS.map(item => (
            <GridCell
              key={item.id}
              item={item}
              active={item.id === activeId}
              onPress={() => setActiveId(item.id)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={s.bottomBar}>
        <Text style={s.menuText}>Menu</Text>
      </View>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#d8dde8' },

  // Top bar
  topBar: {
    height: 44,
    backgroundColor: '#5b7ec9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 4,
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.3,
  },

  // Status row
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f2f8',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#c8cdd8',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: '#7090c0',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#7a95c5',
  },
  statusInput: {
    flex: 1,
    height: 32,
    backgroundColor: '#fff',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#c0c8d8',
    justifyContent: 'center',
    paddingLeft: 10,
  },
  statusPlaceholder: { color: '#aaa', fontSize: 14 },
  statusActions: { flexDirection: 'row', marginLeft: 4 },
  statusBtn: {
    width: 30,
    height: 30,
    backgroundColor: '#e0e4ee',
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#c0c8d8',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 3,
  },
  statusBtnIcon: { fontSize: 13 },

  divider: { height: 1, backgroundColor: '#b8bfcc' },

  // Grid
  scroll: { flex: 1 },
  gridWrap: { padding: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  gridCell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    backgroundColor: '#eeeaf2',
    borderColor: '#c8cdd8',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  gridCellActive: {
    backgroundColor: '#ffe86a',
    borderColor: '#bb974f',

    borderWidth: 2,
  },

  // Icon
  iconWrap: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
    tintColor: '#5a7abf',
  },
  iconActive: {
    tintColor: '#2d4a8a',
  },
  iconLabel: {
    fontSize: 11,
    color: '#5a7abf',
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  iconLabelActive: {
    color: '#2d4a8a',
    fontWeight: '600',
  },

  // Badge
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },

  // Bottom bar
  bottomBar: {
    height: 38,
    backgroundColor: '#5b7ec9',
    justifyContent: 'center',
    paddingLeft: 14,
    borderTopWidth: 1,
    borderTopColor: '#4a6ab5',
  },
  menuText: { color: '#fff', fontSize: 15, fontWeight: '500' },
});

export default FacebookHomePage;
