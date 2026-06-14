// index.ts
Component({
  data: {
    bannerList: [
      { id: 1, video: '/videos/banner-video.mp4', image: '' },
      { id: 2, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
    ] as Array<{id: number; video?: string; image: string}>,
    categories: [
      { id: 1, name: '服装', iconClass: 'clothing' },
      { id: 2, name: '家居', iconClass: 'home' },
      { id: 3, name: '文房', iconClass: 'stationery' },
      { id: 4, name: '茶道', iconClass: 'tea' },
    ] as Array<{id: number; name: string; iconClass: string}>,
    products: [
      [
        { id: 1, name: '禅意新中式衬衫', price: '1280', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80' },
        { id: 2, name: '棉麻阔腿裤', price: '980', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&q=80' },
      ],
      [
        { id: 3, name: '黑檀木茶盘', price: '3200', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80' },
        { id: 4, name: '青瓷茶具套装', price: '2800', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80' },
      ],
      [
        { id: 5, name: '手工宣纸信笺', price: '180', image: 'https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=400&q=80' },
        { id: 6, name: '铜制香炉', price: '880', image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&q=80' },
      ],
    ] as Array<Array<{id: number; name: string; price: string; image: string}>>,
  },
  methods: {
    onCategoryTap(e: { currentTarget: { dataset: { index: number } } }) {
      const { index } = e.currentTarget.dataset
      wx.navigateTo({ url: '/pages/category/category' })
    },
    onProductTap(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset
      wx.navigateTo({ url: '/pages/product/index?id=' + id })
    },
  },
  lifetimes: {
    attached() {
      // heights set via CSS, no systemInfo needed for custom nav
    },
  },
})