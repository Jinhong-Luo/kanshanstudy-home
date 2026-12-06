/* 首页单独发布时由 tools/build-home.cjs 写入正式自习室地址。 */
window.KanshanSiteConfig = {
  appUrl: "https://kanshan-study-room-361134-14-1552681161.sh.run.tcloudbase.com/",
  repositoryUrl: 'https://github.com/chiwei021230-sys/kanshan-study-room-hackathon'
};
window.KanshanEntryUrl = function (experience) {
  const url = new URL(window.KanshanSiteConfig.appUrl, location.href);
  url.searchParams.set('experience', experience === 'tour' ? 'tour' : 'personal');
  return url.href;
};
