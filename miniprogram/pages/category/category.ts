// category.ts
Component({
  data: {
    categories: [
      {
        id: 1,
        name: '服装',
        subcategories: [
          { id: 101, name: '衬衫', image: '' },
          { id: 102, name: '裤装', image: '' },
          { id: 103, name: '外套', image: '' },
          { id: 104, name: '裙装', image: '' },
        ],
      },
      {
        id: 2,
        name: '家居',
        subcategories: [
          { id: 201, name: '床品', image: '' },
          { id: 202, name: '抱枕', image: '' },
          { id: 203, name: '地毯', image: '' },
          { id: 204, name: '窗帘', image: '' },
        ],
      },
      {
        id: 3,
        name: '文房',
        subcategories: [
          { id: 301, name: '纸品', image: '' },
          { id: 302, name: '笔墨', image: '' },
          { id: 303, name: '印章', image: '' },
          { id: 304, name: '书签', image: '' },
        ],
      },
      {
        id: 4,
        name: '茶道',
        subcategories: [
          { id: 401, name: '茶具', image: '' },
          { id: 402, name: '茶叶', image: '' },
          { id: 403, name: '香器', image: '' },
          { id: 404, name: '茶盘', image: '' },
        ],
      },
    ] as Array<{
      id: number;
      name: string;
      subcategories: Array<{ id: number; name: string; image: string }>;
    }>,
  },
  methods: {
    onSubCategoryTap(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      wx.navigateTo({ url: '/pages/product/product?id=' + id });
    },
  },
});