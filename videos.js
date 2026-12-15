// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = ""; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "KMGzJjwXAcM", mp4: "", duration: "9:51", sections: [6, 83.4, 161.1, 226.9, 284, 358.3, 436.5], noVoice: "", short: "" },
  u02: { youtube: "CHg2E6HnqqE", mp4: "", duration: "9:36", sections: [6, 67.3, 141.5, 221, 303.8, 397.8, 475], noVoice: "", short: "" },
  u03: { youtube: "zrFlOfU1vGI", mp4: "", duration: "9:51", sections: [6, 79, 182.3, 298.9, 384.9, 474.6, 535.3], noVoice: "", short: "" }
};
