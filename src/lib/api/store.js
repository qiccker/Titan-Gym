// Mock API for Supplements Store

let supplements = [
  {
    id: "1",
    name: "Whey Protein Isolate",
    category: "Protein",
    price: 49.99,
    stock: 45,
    description: "Premium whey isolate for muscle recovery.",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: "2",
    name: "Pre-Workout Explosive",
    category: "Energy",
    price: 34.99,
    stock: 12,
    description: "High-energy pre-workout powder for intense sessions.",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: "3",
    name: "Creatine Monohydrate",
    category: "Strength",
    price: 24.99,
    stock: 0,
    description: "Pure creatine monohydrate for strength and power.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: "4",
    name: "BCAA Amino Acids",
    category: "Recovery",
    price: 29.99,
    stock: 85,
    description: "Essential amino acids to support recovery.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400&h=400"
  }
];

export const storeApi = {
  getSupplements: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...supplements]);
      }, 500);
    });
  },

  buySupplement: async (id, quantity) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const item = supplements.find((s) => s.id === id);
        if (item && item.stock >= quantity) {
          item.stock -= quantity;
          resolve({ success: true, item });
        } else {
          reject(new Error("Out of stock or invalid item"));
        }
      }, 500);
    });
  },

  addSupplement: async (item) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newItem = {
          ...item,
          id: Date.now().toString(),
          image: item.image || "https://images.unsplash.com/photo-1579722820308-d74e571900a9?auto=format&fit=crop&q=80&w=400&h=400"
        };
        supplements.push(newItem);
        resolve(newItem);
      }, 500);
    });
  },

  updateSupplement: async (id, updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        supplements = supplements.map(s => s.id === id ? { ...s, ...updates } : s);
        resolve(supplements.find(s => s.id === id));
      }, 500);
    });
  },

  deleteSupplement: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        supplements = supplements.filter(s => s.id !== id);
        resolve({ success: true });
      }, 500);
    });
  }
};
