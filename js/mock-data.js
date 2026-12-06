/* 演示数据。只允许 site-api.js 读取，组件不能直接用。
 * 房间码与自习室原型 js/config.js 的 LOBBY_ROOMS 保持一致，这样点进去能落到同一间房。
 */
window.SiteMock = {
  stats: { studyingNow: 1286, litRooms: 214, tonightHours: 3920 },

  liveFeed: [
    { id: 'a1', nickname: '小满', outfit: 'base', doing: '刷算法题', minutes: 95, isDemo: true },
    { id: 'a2', nickname: '阿青', outfit: 'scholar', doing: '读论文 · Transformer', minutes: 42, isDemo: true },
    { id: 'a3', nickname: '小周', outfit: 'hat', doing: '英语六级真题阅读', minutes: 0, isDemo: true },
    { id: 'a4', nickname: '南风', outfit: 'traveler', doing: '整理临床医学笔记', minutes: 128, isDemo: true },
    { id: 'a5', nickname: '小林', outfit: 'scholar', doing: '线性代数 · 特征值', minutes: 67, isDemo: true },
    { id: 'a6', nickname: '一一', outfit: 'base', doing: '写毕业论文第三章', minutes: 23, isDemo: true },
    { id: 'a7', nickname: '木木', outfit: 'hat', doing: '法考刑法真题', minutes: 51, isDemo: true },
  ],

  rooms: [
    { protoId: 'pub_code', code: 'CD409X', name: '深夜安静写代码 · 极光小屋', scale: 'small', capacity: 4, occupied: 2, tags: ['编程', '科研'], visibility: 'public', featured: true,
      members: [{ nickname: '阿青', outfit: 'scholar' }, { nickname: '一一', outfit: 'base' }] },
    { protoId: 'pub_kaoyan', code: 'KY26M8', name: '26 考研冲刺 · 数学/专业课', scale: 'medium', capacity: 12, occupied: 7, tags: ['考研', '数学'], visibility: 'public', featured: true,
      members: [{ nickname: '小林', outfit: 'scholar' }, { nickname: '小周', outfit: 'hat' }, { nickname: '南风', outfit: 'traveler' }, { nickname: '木木', outfit: 'hat' }] },
    { protoId: 'pub_lib', code: 'LB25N9', name: '冰原通宵图书馆 · 自由打卡', scale: 'large', capacity: 25, occupied: 15, tags: ['深夜陪伴', '自由学'], visibility: 'public', featured: true,
      members: [{ nickname: '小满', outfit: 'base' }, { nickname: '小林', outfit: 'scholar' }, { nickname: '小周', outfit: 'hat' }, { nickname: '南风', outfit: 'traveler' }] },
    { protoId: 'pub_eng', code: 'EN68R2', name: '英语六级 / 雅思阅读精读房', scale: 'medium', capacity: 12, occupied: 4, tags: ['外语', '阅读'], visibility: 'public', featured: true,
      members: [{ nickname: '小周', outfit: 'hat' }, { nickname: '一一', outfit: 'base' }] },
    { protoId: 'pub_habit', code: 'TM50K3', name: '番茄钟自律打卡 · 早晚自习', scale: 'medium', capacity: 12, occupied: 0, tags: ['自律打卡'], visibility: 'public', featured: false, members: [] },
  ],

  deskNotes: [
    { id: 'n1', nickname: '南风', outfit: 'traveler', field: '考研 · 临床医学', text: '想成为一名儿科医生，让小朋友看病时不害怕。', isDemo: true },
    { id: 'n2', nickname: '阿青', outfit: 'scholar', field: '研究生 · 机器学习', text: '想把论文里的模型真的用在家乡的农田上。', isDemo: true },
    { id: 'n3', nickname: '小周', outfit: 'hat', field: '大三 · 英语六级', text: '明年想去交换，想自己点一次咖啡不紧张。', isDemo: true },
    { id: 'n4', nickname: '木木', outfit: 'hat', field: '在职 · 法考', text: '工作三年后决定重新出发，晚上的两小时是我自己的。', isDemo: true },
    { id: 'n5', nickname: '一一', outfit: 'base', field: '大四 · 毕业论文', text: '把这篇论文写完，就可以骄傲地毕业了。', isDemo: true },
    { id: 'n6', nickname: '小满', outfit: 'base', field: '求职 · 算法', text: '每天十道题，想进一家能做开源的公司。', isDemo: true },
  ],

  reviewSample: { studyMinutes: 134, tasksDone: ['英语阅读 2 篇'], clips: 3, minutes: 1, nextAnchor: '下次从第 3 篇阅读开始' },

  faq: [
    { id: 'f1', q: '需要开摄像头吗？', a: '不需要。不开摄像头也能计时、检索、讨论和留下回顾。开了摄像头，看山才能回应你的动作，也能提醒你放松颈部和眼睛。' },
    { id: 'f2', q: '摄像头画面会上传吗？', a: '不会。动作识别全部在你自己的电脑上完成，画面不离开本机，别人也看不到。' },
    { id: 'f3', q: '免费吗？', a: '待定。' },
    { id: 'f4', q: '可以和朋友一起学吗？', a: '可以。把 6 位房间码发给朋友就能进同一间房；也可以加搭子、串门留纸条，或者一起开讨论桌。' },
    { id: 'f5', q: '「看山冰原」是什么？', a: '卡住时检索一个问题，可以一键进入看山冰原：每座冰山是一种观点，水面下是评论区里过来人的经验，看完能把原文完整摘录回笔记。' },
    { id: 'f6', q: '学习记录存在哪里？', a: '目前保存在你自己的浏览器里。正式版会在登录后同步到账号。' },
  ],
};
