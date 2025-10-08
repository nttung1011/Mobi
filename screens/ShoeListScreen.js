import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
  Platform,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { shoeService } from '../api/shoeService';

const ShoeListScreen = ({ navigation }) => {
  const [shoes, setShoes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  // Lấy danh sách
  const fetchShoes = async () => {
    try {
      const response = await shoeService.getAllShoes();
      if (response.status === 200) setShoes(response.data);
    } catch {
      Alert.alert('Lỗi', 'Không thể tải danh sách sản phẩm');
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchShoes();
    }, [])
  );

  const reallyDelete = async (id) => {
    try {
      const res = await shoeService.deleteShoe(id);
      if (res.status === 200) {
        setShoes((prev) => prev.filter((s) => s.id !== id));
        Alert.alert('Thành công', 'Đã xóa sản phẩm');
      } else {
        Alert.alert('Lỗi', 'Không tìm thấy sản phẩm để xóa');
      }
    } catch {
      Alert.alert('Lỗi', 'Không thể xóa sản phẩm');
    }
  };

  const confirmDelete = (id, name) => {
    if (Platform.OS === 'web') {
      const ok =
        typeof window !== 'undefined'
          ? window.confirm(`Bạn có chắc muốn xóa "${name}"?`)
          : false;
      if (ok) reallyDelete(id);
    } else {
      Alert.alert('Xác nhận xóa', `Bạn có chắc muốn xóa "${name}"?`, [
        { text: 'Hủy', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: () => reallyDelete(id) },
      ]);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchShoes();
  };

  const renderShoeItem = ({ item }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/150' }}
        style={styles.image}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.productName}</Text>
        <Text style={styles.code}>Mã: {item.productCode}</Text>
        <Text style={styles.price}>
          {Number(item.price).toLocaleString('vi-VN')} đ
        </Text>
        <Text style={styles.detail}>
          Size: {item.size} | SL: {item.quantity}
        </Text>
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.btn, styles.btnEdit]}
            onPress={() => navigation.navigate('EditShoe', { shoe: item })}>
            <Text style={styles.btnText}>Sửa</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, styles.btnDelete]}
            onPress={() => confirmDelete(item.id, item.productName)}>
            <Text style={styles.btnText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Danh sách giày</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddShoe')}>
          <Text style={styles.addButtonText}>+ Thêm mới</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shoes}
        renderItem={renderShoeItem}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1e3a8a' },
  addButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    elevation: 2,
  },
  addButtonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  image: { width: 80, height: 80, borderRadius: 10, marginRight: 12 },
  name: { fontWeight: '700', fontSize: 16, color: '#111' },
  code: { color: '#555', fontSize: 13 },
  price: { color: '#16a34a', fontSize: 15, fontWeight: 'bold' },
  detail: { color: '#555', marginTop: 3 },
  btnRow: { flexDirection: 'row', marginTop: 6, gap: 8 },
  btn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  btnEdit: { backgroundColor: '#facc15' },
  btnDelete: { backgroundColor: '#ef4444' },
  btnText: { color: '#fff', fontWeight: '600' },
});

export default ShoeListScreen;
