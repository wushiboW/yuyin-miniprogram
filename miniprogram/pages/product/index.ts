// product/index.ts
Component({
  data: {
    product: {
      id: 0,
      name: '禅意新中式衬衫',
      price: '1280',
      stock: 99,
      description: '采用优质棉麻面料，融合传统禅意美学与现代简约设计。细腻的手工缝制，彰显匠心工艺。适合多种场合穿着，舒适透气。',
      specs: [
        { name: 'S' },
        { name: 'M' },
        { name: 'L' },
        { name: 'XL' },
      ],
    } as {
      id: number;
      name: string;
      price: string;
      stock: number;
      description: string;
      specs: Array<{ name: string }>;
    },
    productImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ] as string[],
  },
  methods: {
    onBack() {
      wx.navigateBack();
    },
    onShare() {
      // 分享功能
    },
    onCollect() {
      wx.showToast({ title: '收藏成功', icon: 'success' });
    },
    onCart() {
      wx.switchTab({ url: '/pages/cart/cart' });
    },
    onAddCart() {
      wx.showToast({ title: '已加入购物车', icon: 'success' });
    },
    onBuyNow() {
      wx.showToast({ title: '立即购买', icon: 'success' });
    },
  },
  lifetimes: {
    attached() {
      const pages = getCurrentPages();
      const currentPage = pages[pages.length - 1];
      const productId = currentPage.options?.id;
      if (productId) {
        // TODO: 根据 productId 请求后端获取商品详情
        console.log('productId:', productId);
      }
    },
  },
});