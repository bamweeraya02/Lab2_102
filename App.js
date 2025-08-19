import React from 'react';
import { StyleSheet, Text, View, FlatList, Image } from 'react-native';

const products = [
  { id: '1', name: 'Product', price: '$999' },
  { id: '2', name: 'Product', price: '$999' },
  { id: '3', name: 'Product', price: '$999' },
  { id: '4', name: 'Product', price: '$999' },
];

export default function App() {
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: 'https://reactjs.org/logo-og.png' }}
              style={styles.image}
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fef6ef',   // สีพื้นหลังอ่อน ๆ
    paddingVertical: 16,
    paddingHorizontal: 16,         // กันไม่ให้ติดขอบจอ
  },
  card: {
    width: 250,                    // กว้างคงที่
    alignSelf: 'flex-start',       // ชิดซ้าย
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 110,                   // ความสูงรูป
    resizeMode: 'cover',           // ให้เต็มกรอบ ไม่เหลือแถบขาว
    backgroundColor: '#000',       // เผื่อโหลดไม่ทันให้พื้นหลังดำเหมือนตัวอย่าง
  },
  info: {
    padding: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 14,
    color: 'gray',
  },
});
