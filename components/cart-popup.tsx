import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useCart } from '@/context/cart';

export type CartItem = { id: string; name: string; options: string; price: number; image?: any };

type Props = {
  visible: boolean;
  onClose: () => void;
  items?: CartItem[];
  title?: string;
};

export default function CartPopup({ visible, onClose, items, title = 'เมนูของฉัน' }: Props) {
  const slide = useRef(new Animated.Value(-500)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const cart = useCart();

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 280, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slide, { toValue: -500, duration: 240, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  const fallbackItems: CartItem[] = [
    { id: '1', name: 'ส้มตำร้านป้าจ๋วน', options: 'ตำลาว', price: 50 },
    { id: '2', name: 'ก๋วยเตี๋ยวลุงชัย', options: 'ก๋วยเตี๋ยวเนื้อ • ธรรมดา', price: 50 },
    { id: '3', name: 'ตามสั่งน้ารวย', options: 'ผัดกะเพราหมูสับ • ธรรมดา', price: 50 },
  ];
  const list = items && items.length ? items : cart.items.length ? cart.items : fallbackItems;
  const total = list.reduce((s, it) => s + (it.price || 0), 0);

  return (
    <Animated.View style={[styles.overlay, { opacity: fade }]} pointerEvents={visible ? 'auto' : 'none'}>
      <Pressable style={styles.backdropHit} onPress={onClose} />
      <Animated.View style={[styles.panelWrap, { transform: [{ translateY: slide }] }]}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelHeaderText}>{title}</Text>
        </View>
        <View style={styles.panelBody}>
          <View style={styles.topRow}>
            {/* <Ionicons name="chevron-back" size={22} color="#111" /> */}
            <View style={{ flex: 1 }}>
              <Text style={styles.topTitle}>{title}</Text>
              <Text style={styles.topSub}>{list.length} รายการ</Text>
            </View>
            <Text style={styles.dineIn}>Dine In</Text>
            <Ionicons name="chevron-down" size={16} color="#111" />
          </View>

          {list.map((it) => (
            <View key={it.id} style={styles.itemRow}>
              <Image source={it.image || require('@/assets/images/react-logo.png')} style={styles.itemImage} />
              <View style={{ flex: 1 }}>
                <Text style={styles.itemTitle}>{it.name}</Text>
                <Text style={styles.itemOptions}>{it.options}</Text>
                <Text style={styles.itemLabel}>ราคารวม</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Ionicons name="ellipsis-horizontal" size={18} color="#111" />
                <View style={{ flex: 1 }} />
                <Text style={styles.itemPrice}>{it.price} บาท</Text>
              </View>
            </View>
          ))}

          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>จำนวน</Text>
              <Text style={styles.summaryValue}>{list.length} รายการ</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>เวลาโดยประมาณ</Text>
              <Text style={styles.summaryValue}>5 นาที</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>ราคารวม</Text>
              <Text style={[styles.summaryValue, { fontWeight: '800' }]}>{total} บาท</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.payBtn} onPress={onClose}>
            <Text style={styles.payBtnText}>จ่ายเงิน</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-start', zIndex: 1000,
  },
  backdropHit: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  panelWrap: { alignSelf: 'center', width: '92%', borderTopLeftRadius: 18, borderTopRightRadius: 18, marginTop: 8, overflow: 'hidden' },
  panelHeader: { marginTop: 140, backgroundColor: '#B04834', paddingVertical: 12, alignItems: 'center', borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  panelHeaderText: { color: '#fff', fontWeight: 'bold', fontSize: 25 },
  panelBody: { backgroundColor: '#fff', padding:20, paddingHorizontal:30,  borderBottomLeftRadius: 18, borderBottomRightRadius: 18 },
  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  topTitle: { color: '#111', fontWeight: '800', fontSize: 16 },
  topSub: { color: '#666', marginTop: 2 },
  dineIn: { color: '#111', marginRight: 4 },
  itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 10 },
  itemImage: { width: 52, height: 52, borderRadius: 8 },
  itemTitle: { color: '#111', fontWeight: '700' },
  itemOptions: { color: '#666', marginTop: 2 },
  itemLabel: { color: '#111', fontWeight: '700', marginTop: 6 },
  itemPrice: { color: '#111', marginTop: 6 },
  summaryBox: { borderColor: '#D1D5DB', borderWidth: 1, borderRadius: 14, padding: 12, marginTop: 6 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
  summaryLabel: { color: '#111' },
  summaryValue: { color: '#111' },
  divider: { height: 1, backgroundColor: '#E5E7EB' },
  payBtn: { backgroundColor: '#B04834', borderRadius: 22, paddingVertical: 12, alignItems: 'center', marginTop: 14 },
  payBtnText: { color: '#fff', fontWeight: '800' },
});
