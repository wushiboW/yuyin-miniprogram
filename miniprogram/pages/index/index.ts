// index.ts
Component({
  data: {
    bannerList: [
      { id: 1, image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80' },
      { id: 2, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
    ] as Array<{id: number; image: string}>,
    categories: [
      { id: 1, name: '服装' },
      { id: 2, name: '家居' },
      { id: 3, name: '文房' },
      { id: 4, name: '茶道' },
    ] as Array<{id: number; name: string}>,
    products: [
      [
        { id: 1, name: '禅意新中式衬衫', price: '1280', image: '' },
        { id: 2, name: '棉麻阔腿裤', price: '980', image: '' },
      ],
      [
        { id: 3, name: '黑檀木茶盘', price: '3200', image: '' },
        { id: 4, name: '青瓷茶具套装', price: '2800', image: '' },
      ],
      [
        { id: 5, name: '手工宣纸信笺', price: '180', image: '' },
        { id: 6, name: '铜制香炉', price: '880', image: '' },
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
      wx.navigateTo({ url: '/pages/product/product?id=' + id })
    },
  },
  lifetimes: {
    attached() {
      // heights set via CSS, no systemInfo needed for custom nav
    },
  },
})