// Mock API service cho quản lý giày
// Ưu tiên gọi MockAPI thật; nếu lỗi sẽ fallback sang dữ liệu mock cục bộ.
const API_URL = 'https://68e657ed21dd31f22cc52e6d.mockapi.io/shoes';

/** Dữ liệu mẫu để fallback khi không có mạng / mockapi lỗi */
let mockShoes = [
  {
    id: '1',
    productCode: 'GI001',
    productName: 'Giày thể thao nam Nike Air Max',
    size: 'L',
    price: '450000',
    quantity: '10',
    image: 'https://via.placeholder.com/150',
    description: 'Giày thể thao cao cấp'
  },
  {
    id: '2',
    productCode: 'GI002',
    productName: 'Giày chạy bộ Adidas Ultraboost',
    size: 'M',
    price: '550000',
    quantity: '8',
    image: 'https://via.placeholder.com/150',
    description: 'Êm chân khi chạy'
  }
];

/** Helpers */
async function tryFetch(url, options) {
  try {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { ok: true, data };
  } catch (e) {
    console.warn('MockAPI fallback:', e?.message || e);
    return { ok: false, error: e };
  }
}

/** CRUD */
async function getAllShoes() {
  const r = await tryFetch(API_URL);
  if (r.ok) return r.data;
  // fallback
  return [...mockShoes];
}

async function addShoe(payload) {
  // sanitize
  const body = {
    ...payload,
    price: String(payload.price ?? ''),
    quantity: String(payload.quantity ?? ''),
    size: String(payload.size ?? '')
  };

  const r = await tryFetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (r.ok) {
    return r.data;
  }
  // fallback
  const newItem = {
    id: String(Date.now()),
    ...body
  };
  mockShoes.push(newItem);
  return newItem;
}

async function deleteShoe(id) {
  const r = await tryFetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (r.ok) return true;
  // fallback
  const before = mockShoes.length;
  mockShoes = mockShoes.filter(s => s.id !== String(id));
  return mockShoes.length < before;
}

async function updateShoe(id, payload) {
  // (chức năng sửa chưa yêu cầu hoàn thiện — để tượng trưng)
  const r = await tryFetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (r.ok) return r.data;

  // fallback tượng trưng
  mockShoes = mockShoes.map(s => (s.id === String(id) ? { ...s, ...payload } : s));
  return mockShoes.find(s => s.id === String(id));
}

export const shoeService = {
  getAllShoes,
  addShoe,
  deleteShoe,
  updateShoe
};
