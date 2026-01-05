import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '@/context/cart';

type Props = {
  title?: string;
  subtitle?: string;
  cartCount?: number;
  onCartPress?: () => void;
  style?: ViewStyle;
};

export default function AppHeader({ title = 'ผู้ใช้ 01', subtitle = 'เมนูแสนอร่อย', cartCount, onCartPress, style }: Props) {
  const cart = useCart();
  const count = cartCount ?? cart.count;
  return (
    <View style={[styles.header, style]}>
      <View style={styles.headerRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Ionicons name="menu-outline" size={35} color="#fff" />
          <View>
            <Text style={styles.headerTitle}>{title}</Text>
            <Text style={styles.headerSubtitle}>{subtitle}</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={onCartPress}
            style={{ position: 'relative', padding: 8 }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            disabled={!onCartPress}
          >
            <Ionicons name="cart-outline" size={30} color="#fff" />
            {count > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{count}</Text>
              </View>
            )}
          </TouchableOpacity>
          <Ionicons name="search" size={25} color="#fff" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#B04834',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 18,
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  headerSubtitle: { color: '#F3D1C8', marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    backgroundColor: '#FF6B3D',
    minWidth: 16,
    height: 16,
    paddingHorizontal: 2,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
});
