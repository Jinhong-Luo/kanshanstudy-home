/* 数据访问层：页面只通过 SiteApi 取数据。
 * 现在返回演示数据（带 300ms 延迟，方便看到加载态）。
 * 接真实后端时，只需要把下面每个函数换成 fetch('/api/...')，页面代码不用动。
 */
window.SiteApi = (function () {
  const M = window.SiteMock;
  const delay = (v, ms = 300) => new Promise((r) => setTimeout(() => r(structuredClone(v)), ms));
  const MY_KEY = 'kanshan-site-my-rooms-v1';
  const readMine = () => { try { return JSON.parse(localStorage.getItem(MY_KEY) || '[]'); } catch (e) { return []; } };
  const genCode = () => Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

  return {
    getSiteStats: () => delay({ ...M.stats, updatedAt: Date.now() }),
    getLiveFeed: (limit = 20) => delay(M.liveFeed.slice(0, limit)),
    listRooms(q = {}) {
      const kw = (q.keyword || '').trim().toLowerCase();
      let list = M.rooms.concat(readMine().filter((r) => r.visibility === 'public'));
      if (q.featured) list = list.filter((r) => r.featured);
      if (q.tag) list = list.filter((r) => r.tags.includes(q.tag));
      if (kw) list = list.filter((r) => [r.name, r.code, ...r.tags].join(' ').toLowerCase().includes(kw));
      return delay(list);
    },
    findRoomByProtoId: (id) => delay(M.rooms.find((r) => r.protoId === id) || null, 50),
    findRoom: (code) => delay(M.rooms.concat(readMine()).find((r) => r.code === String(code || '').toUpperCase()) || null, 150),
    getMyRooms: () => delay(readMine()),
    createRoom(input) {
      const capacity = { small: 4, medium: 12, large: 25 }[input.scale];
      const room = { ...input, code: genCode(), capacity, occupied: 1, featured: false, members: [] };
      localStorage.setItem(MY_KEY, JSON.stringify([room, ...readMine()]));
      return delay(room);
    },
    listDeskNotes: () => delay(M.deskNotes),
    getReviewSample: () => delay(M.reviewSample),
    listFaq: () => delay(M.faq),
    hotTags: () => delay(Array.from(new Set(M.rooms.flatMap((r) => r.tags)))),
  };
})();
