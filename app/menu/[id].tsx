import AppHeader from '@/components/app-header';
import CartPopup from '@/components/cart-popup';
import { useCart } from '@/context/cart';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Option = { id: string; label: string; extra?: number };

const groupA: Option[] = [
  { id: 'a1', label: 'ก๋วยเตี๋ยวต้มยำ', extra: 50 },
  { id: 'a2', label: 'ก๋วยเตี๋ยวน้ำตก', extra: 50 },
  { id: 'a3', label: 'ก๋วยเตี๋ยวน้ำใส', extra: 50 },
];

const groupB: Option[] = [
  { id: 'b1', label: 'เส้นเล็ก', extra: 0 },
  { id: 'b2', label: 'เส้นหมี่', extra: 0 },
  { id: 'b3', label: 'เส้นหมี่เหลือง', extra: 0 },
  { id: 'b4', label: 'เส้นใหญ่', extra: 0 },
];

const groupC: Option[] = [
  { id: 'c1', label: 'พิเศษ', extra: 10 },
  { id: 'c2', label: 'ธรรมดา', extra: 0 },
];

export default function MenuDetail() {
  const { width } = useWindowDimensions();
  const pad = width >= 600 ? 20 : 16;
  const cardPad = width >= 600 ? 18 : 16;
  const largeImg = Math.min(200, Math.round(width * 0.5));

  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string; name?: string; price?: string }>();
  const title = params.name ?? 'เมนู';
  const basePrice = Number(params.price ?? 0);

  const [selectedA, setSelectedA] = useState<string | undefined>();
  const [selectedB, setSelectedB] = useState<string | undefined>();
  const [selectedC, setSelectedC] = useState<string | undefined>();
  const [note, setNote] = useState('');

  const totalExtra = useMemo(() => {
    const ids = [selectedA, selectedB, selectedC].filter(Boolean);
    const all = [...groupA, ...groupB, ...groupC];
    return ids.reduce((sum, id) => {
      const f = all.find((o) => o.id === id);
      return sum + (f?.extra ?? 0);
    }, 0);
  }, [selectedA, selectedB, selectedC]);

  const total = basePrice + totalExtra;
  const [cartVisible, setCartVisible] = useState(false);
  const { addItem } = useCart();

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }}>
        {/* Header (shared) with cart action */}
        <AppHeader cartCount={1} onCartPress={() => setCartVisible(true)} />

        {/* Back + section row + search pill like list page */}

        <View style={[styles.container]}>
        <View style={[styles.sectionRow, { paddingHorizontal: pad }]}>
          <Pressable onPress={() => router.back()} style={{ padding: 8, marginLeft: -8 }}>
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </Pressable>
          <Text style={styles.sectionTitle}>รายการเมนู</Text>
          <View style={{ flex: 1 }} />
          <Text style={styles.dineInText}>Dine In</Text>
          <Ionicons name="chevron-down" size={18} color="#9EA3A8" />
        </View>

        {/* Search pill */}
        <View style={[styles.searchBar, { marginHorizontal: pad }]}>
          <Ionicons name="location-outline" size={18} color="#C9CDD1" />
          <TextInput
            placeholder="ตำแหน่งของคุณ"
            placeholderTextColor="#C9CDD1"
            style={{ flex: 1, color: '#fff', paddingVertical: 0 }}
          />
          <MaterialCommunityIcons name="qrcode-scan" size={18} color="#C9CDD1" />
        </View>

        {/* Big hero image with plus */}
        <View style={{ alignItems: 'center', marginTop: 8, marginBottom: 8 }}>
          <View style={{ backgroundColor: '#2C2D36', padding: 10, borderRadius: 999 }}>
            <Image
              source={require('@/assets/images/react-logo.png')}
              style={{ width: largeImg, height: largeImg, borderRadius: largeImg / 2 }}
            />
          </View>
          <View style={styles.bigAddBtn}>
            <Ionicons name="add" size={18} color="#fff" />
          </View>
        </View>

        {/* Detail card */}
        <View style={[styles.detailCard, { marginHorizontal: pad, padding: cardPad }]}>
          <Text style={styles.dishTitle}>{title}</Text>
          <Text style={styles.shopText}>ร้านลุงชัย</Text>
            <Text style={styles.cardRating}>5 <Ionicons name="star" size={20} color="#FF6B3D" /></Text>
            
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
            
          </View>

          <Text style={[styles.sectionHeader, { marginTop: 16 }]}>รายละเอียด</Text>
          
            <OptionGroup title="ประเภทซุป *" options={groupA} selectedId={selectedA} onSelect={setSelectedA}  />
            <OptionGroup title="ประเภทเส้น *" options={groupB} selectedId={selectedB} onSelect={setSelectedB} />
            <OptionGroup title="ประเภทเมนู *" options={groupC} selectedId={selectedC} onSelect={setSelectedC} />
          
          <Text style={[styles.sectionHeader, { marginTop: 16 }]}>เพิ่มเติม</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="เช่น ไม่เอาถั่วงอก..."
            placeholderTextColor="#9EA3A8"
            style={styles.noteInput}
            multiline
          />

          <Pressable
            style={styles.primaryBtn}
            onPress={() => {
              const findLabel = (id?: string) =>
                [...groupA, ...groupB, ...groupC].find((o) => o.id === id)?.label;
              const options: string[] = [];
              const a = findLabel(selectedA);
              const b = findLabel(selectedB);
              const c = findLabel(selectedC);
              if (a) options.push(a);
              if (b) options.push(b);
              if (c) options.push(c);
              if (note.trim().length) options.push(`เพิ่มเติม: ${note.trim()}`);
              addItem({ id: `${params.id}-${Date.now()}`, name: title, price: total, optionsText: options.join(' • ') });
            }}
          >
            <Text style={styles.primaryBtnText}>เพิ่มเข้าตะกร้า • {total} บาท</Text>
          </Pressable>
        </View>
        </View>
      </ScrollView>
      {/* Shared cart popup */}
      <CartPopup visible={cartVisible} onClose={() => setCartVisible(false)} />
    </SafeAreaView>
  );
}

function OptionGroup({
  title,
  options,
  selectedId,
  onSelect,
}: {
  title: string;
  options: Option[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <View style={{ marginTop: 14 }}>
      <Text style={styles.groupTitle}>{title}</Text>
      {options.map((o) => {
        const on = o.id === selectedId;
        return (
          <View key={o.id} style={styles.optionRow}>
            <Text style={styles.optionLabel}>{o.label}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={styles.optionPrice}>{o.extra ? `+ ${o.extra}` : '+ 0'}</Text>
              <SquareToggle on={on} onPress={() => onSelect(o.id)} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function SquareToggle({ on, onPress }: { on: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.squareToggle, on && styles.squareToggleOn]}
      android_ripple={{ color: '#fff', borderless: true }}
    >
      {on && <Ionicons name="checkmark" size={14} color="#fff" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },

  container: {
    paddingBottom: 40,
    marginHorizontal:'5%'
  },
  header: {
    backgroundColor: '#B04834',
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
    paddingTop: 12,
    paddingBottom: 18,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '800' },
  headerSubtitle: { color: '#F3D1C8', marginTop: 2 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 14 },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '800' },
  dineInText: { color: '#C9CDD1', fontSize: 14 },

  bigAddBtn: {
    backgroundColor: '#FF6B3D',
    width: 30,
    height: 30,
    borderRadius: 15,
    marginTop: -16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailCard: {
    backgroundColor: '#20212A',
    borderRadius: 20,
  },
  dishTitle: { color: '#fff', fontSize: 20, fontWeight: '800', textAlign: 'center' },
  shopText: { color: '#C9CDD1' , textAlign:'center',fontWeight: '800',fontSize: 20,},
  cardRating: { color: '#C9CDD1', fontSize: 20,textAlign:'center' },

  sectionHeader: { color: '#fff', fontSize: 16, fontWeight: '800' },
  groupTitle: { color: '#C9CDD1', marginVertical: 10 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  optionLabel: { color: '#fff' },
  optionPrice: { color: '#C9CDD1' },

  squareToggle: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#B04834',
    alignItems: 'center',
    justifyContent: 'center',
  },

  type:{
    fontWeight:800,
  },

  squareToggleOn: { backgroundColor: '#B04834', borderColor: '#B04834' },

  primaryBtn: {
    backgroundColor: '#B04834',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  primaryBtnText: { color: '#fff', fontWeight: '800' },

  searchBar: {
    backgroundColor: '#2B2F36',
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  noteInput: {
    marginTop: 8,
    backgroundColor: '#2B2F36',
    color: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
  },
});
