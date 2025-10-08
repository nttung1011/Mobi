import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { shoeService } from '../api/shoeService';

const AddShoeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productCode: '',
    productName: '',
    size: '',
    price: '',
    quantity: '',
    description: '',
    image: 'https://via.placeholder.com/150',
  });

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleInputChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    // Validate
    if (
      !formData.productCode||
      !formData.productName||
      !formData.size||
      !formData.price||
      !formData.quantity
    ) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    setLoading(true);
    try {
      const res = await shoeService.createShoe(formData);
      if (res.status === 201) {
       
        Alert.alert('Thành công', 'Đã thêm sản phẩm mới', [
          {
            text: 'OK',
            onPress: () => navigation.navigate('ShoeListScreen.js'), // quay về list
          },
        ]);
      } else {
        Alert.alert('Lỗi', 'Không thể thêm sản phẩm');
      }
    } catch (e) {
      Alert.alert('Lỗi', 'Không thể thêm sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Thêm sản phẩm mới</Text>

      <View style={styles.form}>
        
        {[
          {
            label: 'Mã sản phẩm *',
            field: 'productCode',
            placeholder: 'Nhập mã sản phẩm',
          },
          {
            label: 'Tên sản phẩm *',
            field: 'productName',
            placeholder: 'Nhập tên sản phẩm',
          },
          {
            label: 'Giá (VND) *',
            field: 'price',
            placeholder: 'Nhập giá',
            keyboardType: 'numeric',
          },
          {
            label: 'Số lượng *',
            field: 'quantity',
            placeholder: 'Nhập số lượng',
            keyboardType: 'numeric',
          },
        ].map((it) => (
          <View key={it.field} style={{ marginBottom: 12 }}>
            <Text style={styles.label}>{it.label}</Text>
            <TextInput
              style={[styles.input, it.multiline && { height: 80 }]}
              placeholder={it.placeholder}
              placeholderTextColor="#999"
              keyboardType={it.keyboardType || 'default'}
              multiline={!!it.multiline}
              value={formData[it.field]}
              onChangeText={(text) => handleInputChange(it.field, text)}
            />
          </View>
        ))}

        <Text style={styles.label}>Chọn size *</Text>
        <View style={styles.sizeRow}>
          {sizes.map((s) => (
            <TouchableOpacity
              key={s}
              style={[
                styles.sizeButton,
                formData.size === s && styles.sizeSelected,
              ]}
              onPress={() => handleInputChange('size', s)}>
              <Text
                style={[
                  styles.sizeText,
                  formData.size === s && styles.sizeTextSelected,
                ]}>
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && { opacity: 0.7 }]}
          onPress={handleSubmit}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>Thêm sản phẩm</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 20 },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 20,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    elevation: 3,
  },
  label: { fontWeight: '600', color: '#111', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#fafafa',
  },
  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  sizeButton: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  sizeSelected: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  sizeText: { color: '#333', fontWeight: '500' },
  sizeTextSelected: { color: '#fff', fontWeight: '700' },
  submitButton: {
    backgroundColor: '#16a34a',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
  },
  submitText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default AddShoeScreen;
