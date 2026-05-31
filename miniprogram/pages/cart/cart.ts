// cart.ts
Component({
  data: {
    isEdit: false,
    isAllSelected: false,
    cartItems: [] as Array<{
      id: number;
      name: string;
      spec: string;
      price: string;
      count: number;
      image: string;
      selected: boolean;
    }>,
    totalPrice: '0.00',
  },
  methods: {
    onEditTap() {
      this.setData({ isEdit: !this.data.isEdit });
    },
    onGoShopping() {
      wx.switchTab({ url: '/pages/index/index' });
    },
    onSelectItem(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      const items = this.data.cartItems.map(item => {
        if (item.id === id) {
          return { ...item, selected: !item.selected };
        }
        return item;
      });
      this.setData({ cartItems: items });
      this.updateTotal();
    },
    onSelectAll() {
      const isAllSelected = !this.data.isAllSelected;
      const items = this.data.cartItems.map(item => ({
        ...item,
        selected: isAllSelected,
      }));
      this.setData({ cartItems: items, isAllSelected });
      this.updateTotal();
    },
    onMinus(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      const items = this.data.cartItems.map(item => {
        if (item.id === id && item.count > 1) {
          return { ...item, count: item.count - 1 };
        }
        return item;
      });
      this.setData({ cartItems: items });
      this.updateTotal();
    },
    onPlus(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      const items = this.data.cartItems.map(item => {
        if (item.id === id) {
          return { ...item, count: item.count + 1 };
        }
        return item;
      });
      this.setData({ cartItems: items });
      this.updateTotal();
    },
    onCheckout() {
      if (this.data.isEdit) {
        const items = this.data.cartItems.filter(item => !item.selected);
        this.setData({ cartItems: items });
        this.updateTotal();
        wx.showToast({ title: '已删除', icon: 'success' });
      } else {
        const selectedItems = this.data.cartItems.filter(item => item.selected);
        if (selectedItems.length === 0) {
          wx.showToast({ title: '请选择商品', icon: 'none' });
          return;
        }
        wx.showToast({ title: '跳转结算页', icon: 'success' });
      }
    },
    updateTotal() {
      let total = 0;
      this.data.cartItems.forEach(item => {
        if (item.selected) {
          total += parseFloat(item.price) * item.count;
        }
      });
      this.setData({ totalPrice: total.toFixed(2) });
    },
  },
});