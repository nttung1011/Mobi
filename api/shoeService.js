// Mock API service cho quản lý giày
const API_URL = 'https://mockapi.io/api/v1/shoes';

// Mock data ban đầu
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
    price: '320000',
    quantity: '15',
    image: 'https://via.placeholder.com/150',
    description: 'Giày chạy bộ êm ái'
  }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const shoeService = {
  // GET all shoes
  getAllShoes: async () => {
    await delay(500);
    return {
      data: mockShoes,
      status: 200
    };
  },

  // CREATE new shoe
  createShoe: async (shoeData) => {
    await delay(400);
    const newShoe = {
      ...shoeData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    mockShoes.push(newShoe);
    return {
      data: newShoe,
      status: 201
    };
  },

  // UPDATE shoe
  updateShoe: async (id, shoeData) => {
    await delay(400);
    const index = mockShoes.findIndex(item => item.id === id);
    if (index !== -1) {
      mockShoes[index] = { ...mockShoes[index], ...shoeData };
      return {
        data: mockShoes[index],
        status: 200
      };
    }
    return {
      data: null,
      status: 404
    };
  },

  // DELETE shoe
  deleteShoe: async (id) => {
    await delay(300);
    const index = mockShoes.findIndex(item => item.id === id);
    if (index !== -1) {
      mockShoes.splice(index, 1);
      return {
        data: { message: 'Xóa thành công' },
        status: 200
      };
    }
    return {
      data: null,
      status: 404
    };
  }
};