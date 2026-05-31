// user.ts
Component({
  data: {
    userInfo: {
      nickname: '',
      avatar: '',
      level: '普通会员',
    },
    orderTabs: [
      { type: 'pending', name: '待付款' },
      { type: 'shipped', name: '待发货' },
      { type: 'received', name: '待收货' },
      { type: 'completed', name: '已完成' },
    ],
    funcList: [
      { id: 'favorites', name: '我的收藏', icon: 'favorites' },
      { id: 'coupons', name: '优惠券', icon: 'coupons' },
      { id: 'addresses', name: '收货地址', icon: 'addresses' },
      { id: 'settings', name: '设置', icon: 'settings' },
    ] as Array<{ id: string; name: string; icon: string }>,
  },
  methods: {
    onSeeAllOrders() {
      wx.showToast({ title: '查看全部订单', icon: 'none' });
    },
    onOrderTabTap(e: { currentTarget: { dataset: { type: string } } }) {
      const { type } = e.currentTarget.dataset;
      wx.showToast({ title: '订单类型: ' + type, icon: 'none' });
    },
    onFuncTap(e: { currentTarget: { dataset: { id: string } } }) {
      const { id } = e.currentTarget.dataset;
      switch (id) {
        case 'favorites':
          wx.showToast({ title: '我的收藏', icon: 'none' });
          break;
        case 'coupons':
          wx.showToast({ title: '优惠券', icon: 'none' });
          break;
        case 'addresses':
          wx.showToast({ title: '收货地址', icon: 'none' });
          break;
        case 'settings':
          wx.showToast({ title: '设置', icon: 'none' });
          break;
      }
    },
  },
});