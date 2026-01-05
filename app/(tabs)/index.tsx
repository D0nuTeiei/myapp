import React, { useMemo, useState } from 'react';
import { Image } from 'expo-image';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import AppHeader from '@/components/app-header';
import CartPopup from '@/components/cart-popup';
import { useCart } from '@/context/cart';

type MenuItem = {
  id: string;
  name: string;
  price: number;
};

const MENU_ITEMS: MenuItem[] = [
  { id: '1', name: 'ก๋วยเตี๋ยวต้มยำ', price: 50 },
  { id: '2', name: 'กะเพราหมูกรอบ', price: 60 },
  { id: '3', name: 'ต้มยำกุ้ง', price: 80 },
  { id: '4', name: 'ปลากับกินข้าว', price: 120 },
  { id: '5', name: 'คอหมูย่าง', price: 60 },
  { id: '6', name: 'ก๋วยเตี๋ยวน้ำตก', price: 50 },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const layout = useMemo(() => {
    const columns = 2;
    const padding = 16;
    const gap = 14;
    const cardWidth = Math.floor((width - padding * 2 - gap) / 2);
    const imageSize = Math.min(116, Math.round(cardWidth * 0.6));
    return { columns, padding, gap, cardWidth, imageSize };
  }, [width]);
  const [cartVisible, setCartVisible] = useState(false);
  return (
    <SafeAreaView style={styles.safe}>
      <AppHeader onCartPress={() => setCartVisible(true)} />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
       

        {/* Section title */}
        <View style={styles.sectionTitleRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.sectionTitle}>รายการเมนู</Text>
            <Ionicons name="chevron-down" size={18} color="#fff" />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={styles.dineInText}>Dine In</Text>
            <Ionicons name="chevron-down" size={18} color="#9EA3A8" />
          </View>
        </View>

        {/* Search / location */}
        <View style={styles.searchBar}>
          <View style={styles.searchIconWrap}>
            <Ionicons name="search" size={14} color="#C9CDD1" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.searchPrimary}>ตำแหน่งของคุณ</Text>
            <Text style={styles.searchSecondary}>โรงอาหารคณะวิทยาศาสตร์ มหาวิทยาลัย...</Text>
          </View>
          <View style={styles.searchAction}>
            <MaterialCommunityIcons name="crosshairs-gps" size={16} color="#C9CDD1" />
          </View>
          <View style={styles.searchAction}>
            <MaterialCommunityIcons name="qrcode-scan" size={16} color="#C9CDD1" />
          </View>
        </View>

        {/* Grid of menu cards */}
        <FlatList
          data={MENU_ITEMS}
          keyExtractor={(item) => item.id}
          numColumns={layout.columns}
          contentContainerStyle={{ paddingHorizontal: layout.padding, paddingBottom: 44 }}
          columnWrapperStyle={{ justifyContent: 'center' }}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <MenuCard
              item={item}
              cardWidth={layout.cardWidth}
              imageSize={layout.imageSize}
            />
          )}
        />
      </ScrollView>

      <CartPopup visible={cartVisible} onClose={() => setCartVisible(false)} />
    </SafeAreaView>
  );
}

function MenuCard({ item, cardWidth, imageSize }: { item: MenuItem; cardWidth: number; imageSize: number }) {
  const { addItem } = useCart();

  return (
    
    

    <Link
      href={{ pathname: "/menu/[id]", params: { id: item.id, name: item.name, price: String(item.price) } }}
      asChild
    >

      
      <TouchableOpacity activeOpacity={0.9} style={[styles.card, { width: cardWidth ,margin:20,backgroundColor:'#666' }]}>
        <View style={styles.new}>
        {/* รูปอาหารลอยขึ้นเหนือพื้นหลังเล็กน้อย */}
        <View style={styles.imageWrapper}>
          <Image
            source={require('@/assets/images/react-logo.png')}
            style={styles.foodImage}
            contentFit="cover"
          />
        </View>

        {/* กล่องข้อมูล (พื้นหลังสีเทาเข้ม) */}
        <View style={styles.infoBox}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.name}
          </Text>

          <View style={styles.cardMetaRow}>
            <Text style={styles.cardRating}>5</Text>
            <Ionicons name="star" size={12} color="#FF6B3D" />
          </View>

          <Text style={styles.cardPrice}>{item.price} บาท</Text>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={(e) => {
              e.stopPropagation?.();
              addItem({
                id: `${item.id}-${Date.now()}`,
                name: item.name,
                price: item.price,
              });
            }}
          >
            <Ionicons name="add" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      
           </View>
     
      </TouchableOpacity>
      
    </Link>

    
  );
}




const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
    
  },
  container: {
    paddingBottom: 40,
    marginHorizontal:'5%'
  },

  // --------------------------
  // ส่วนหัว "รายการเมนู"
  // --------------------------
  sectionTitleRow: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 10,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
  },
  dineInText: {
    color: '#C9CDD1',
    fontSize: 14,
  },

  // --------------------------
  // Search Bar
  // --------------------------
  searchBar: {
    marginHorizontal: 16,
    backgroundColor: '#2B2F36',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  searchIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#3A3F46',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPrimary: { color: '#ECEDEE', fontWeight: '700', fontSize: 14 },
  searchSecondary: { color: '#9EA3A8', fontSize: 12 },
  searchAction: {
    backgroundColor: '#3A3F46',
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },

  // --------------------------
  // การ์ดอาหาร
  // --------------------------
  card: {
    alignItems: 'center',
    marginBottom: 28,
    marginHorizontal: 80,
  },

  // วงกลมรูปภาพลอยออกจากพื้นหลัง
  imageWrapper: {
    marginLeft:25,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#2B2F36',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    marginBottom: -25, // ทำให้รูปซ้อนทับด้านบนของกล่องข้อมูล
    zIndex: 2,
  },
  foodImage: {
    
    width: '100%',
    height: '100%',
    borderRadius: 55,
  },

  // กล่องข้อมูลใต้รูป
  infoBox: {
    backgroundColor: '#20212A',
    borderRadius: 18,
    width: '100%',
    paddingTop: 35, // เผื่อพื้นที่ให้รูปซ้อน
    paddingBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
    
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  // ข้อความและข้อมูลในกล่อง
  cardTitle: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
    textAlign: 'center',
  },
  cardMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 4,
  },
  cardRating: {
    color: '#fff',
    fontSize: 12,
  },
  cardPrice: {
    color: '#C9CDD1',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 10,
    textAlign: 'center',
  },

  // ปุ่ม "+"
  addBtn: {
    backgroundColor: '#FF6B3D',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  new:{
    marginHorizontal:'8%',
    marginBottom:20
  }
});



