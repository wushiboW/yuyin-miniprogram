// category.ts
Component({
  data: {
    activities: [
      {
        id: 1,
        title: '春季新品上市',
        subtitle: '禅意美学·自然共生',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
        tag: '新品',
      },
      {
        id: 2,
        title: '茶道生活节',
        subtitle: '以茶会友·品味东方',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        tag: '活动',
      },
    ] as Array<{
      id: number;
      title: string;
      subtitle: string;
      image: string;
      tag: string;
    }>,
    communityPosts: [
      {
        id: 1,
        title: '屿音用户穿搭分享',
        author: '草木间',
        firstChar: '草',
        avatar: '',
        likes: 128,
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80',
      },
      {
        id: 2,
        title: '家居美学心得',
        author: '木白',
        firstChar: '木',
        avatar: '',
        likes: 96,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80',
      },
      {
        id: 3,
        title: '茶器收藏记',
        author: '云初',
        firstChar: '云',
        avatar: '',
        likes: 64,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80',
      },
    ] as Array<{
      id: number;
      title: string;
      author: string;
      avatar: string;
      likes: number;
      image: string;
    }>,
  },
  methods: {
    onActivityTap(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      wx.showToast({ title: '活动' + id, icon: 'none' });
    },
    onPostTap(e: { currentTarget: { dataset: { id: number } } }) {
      const { id } = e.currentTarget.dataset;
      wx.showToast({ title: '帖子' + id, icon: 'none' });
    },
  },
});