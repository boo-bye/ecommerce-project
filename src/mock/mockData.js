// export const products = Array.from({length: 12}).map((_, i) => ({
//   id: i + 1,
//   name: `商品 ${i+1}`,
//   price: (Math.random() * 100).toFixed(2),
//   img: `https://picsum.photos/seed/${i+1}/200/150`
// }))
export const products = [
  {
    id: 1,
    name: '苹果 iPhone 15',
    category: 'electronics',
    price: 799.99,
    sales: 120,
    img: '/images/1.jpg',
    description: '最新款 iPhone，配备强大 A17 芯片，流畅性能，拍照出色。',
    specs: '颜色: 黑色 | 存储: 128GB | 尺寸: 6.1 英寸'
  },
  {
    id: 2,
    name: '三星 Galaxy S24',
    category: 'electronics',
    price: 699.99,
    sales: 95,
    img: '/images/2.jpg',
    description: '高性能安卓旗舰手机，拥有出色的屏幕显示与相机表现。',
    specs: '颜色: 银色 | 存储: 256GB | 尺寸: 6.2 英寸'
  },
  {
    id: 3,
    name: '耐克跑鞋',
    category: 'clothing',
    price: 120.0,
    sales: 200,
    img: '/images/3.jpg',
    description: '舒适透气的运动鞋，适合跑步与日常穿着。',
    specs: '颜色: 白色 | 尺码: 40-44'
  },
  {
    id: 4,
    name: '优衣库羽绒服',
    category: 'clothing',
    price: 89.99,
    sales: 150,
    img: '/images/4.jpg',
    description: '轻便保暖羽绒服，适合冬季日常穿着。',
    specs: '颜色: 蓝色 | 尺码: S-XL'
  },
  {
    id: 5,
    name: '宜家台灯',
    category: 'home',
    price: 29.99,
    sales: 80,
    img: '/images/5.jpg',
    description: '简约现代台灯，适合卧室和书房使用。',
    specs: '颜色: 白色 | 高度: 40cm'
  },
  {
    id: 6,
    name: '小米空气净化器',
    category: 'home',
    price: 199.99,
    sales: 60,
    img: '/images/6.jpg',
    description: '高效空气净化器，适合中小型房间使用。',
    specs: '适用面积: 20-40㎡ | 风量: 400m³/h'
  },
  {
    id: 7,
    name: '兰蔻粉底液',
    category: 'beauty',
    price: 68.0,
    sales: 130,
    img: '/images/7.jpg',
    description: '持久服帖，打造自然裸妆效果。',
    specs: '色号: 01 | 规格: 30ml'
  },
  {
    id: 8,
    name: '雅诗兰黛口红',
    category: 'beauty',
    price: 55.0,
    sales: 110,
    img: '/images/8.jpg',
    description: '色彩饱满，滋润双唇。',
    specs: '色号: 320 | 规格: 3.5g'
  },
  {
    id: 9,
    name: '华为 MatePad',
    category: 'electronics',
    price: 499.99,
    sales: 75,
    img: '/images/9.jpg',
    description: '轻薄平板电脑，适合办公和娱乐使用。',
    specs: '颜色: 灰色 | 存储: 128GB | 屏幕: 10.4 英寸'
  },
  {
    id: 10,
    name: "Levi's 牛仔裤",
    category: 'clothing',
    price: 79.99,
    sales: 140,
    img: '/images/10.jpg',
    description: '经典直筒牛仔裤，百搭耐穿。',
    specs: '颜色: 深蓝 | 尺码: 30-36'
  },
  {
    id: 11,
    name: '飞利浦电饭煲',
    category: 'home',
    price: 129.99,
    sales: 90,
    img: '/images/11.jpg',
    description: '多功能智能电饭煲，煮饭更省心。',
    specs: '容量: 3L | 功率: 800W'
  },
  {
    id: 12,
    name: '资生堂洗面奶',
    category: 'beauty',
    price: 35.0,
    sales: 160,
    img: '/images/12.jpg',
    description: '温和洁面，适合各种肤质使用。',
    specs: '容量: 100ml'
  }
]
