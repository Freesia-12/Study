(function () {
  var s = window.SITE;
  var $ = function (id) { return document.getElementById(id); };

  document.title = s.name + " · 방송 정보";
  $("name").textContent = s.name;
  $("footer-name").textContent = s.name;

  if (s.tagline) $("tagline").textContent = s.tagline;
  else $("tagline").hidden = true;

  var avatar = $("avatar");
  if (s.avatar) {
    var img = new Image();
    img.alt = "";
    img.src = s.avatar;
    img.onerror = function () { img.remove(); avatar.textContent = s.name.charAt(0); };
    avatar.appendChild(img);
  } else {
    avatar.textContent = s.name.charAt(0);
  }

  $("chzzk-btn").href = $("chzzk-card").href = s.chzzk.url;
  $("youtube-btn").href = $("youtube-card").href = s.youtube.url;
  $("chzzk-name").textContent = s.chzzk.name;
  $("youtube-name").textContent = s.youtube.name;
  $("chzzk-meta").textContent = s.chzzk.followers ? "팔로워 " + s.chzzk.followers : "치지직 생방송";
  $("youtube-meta").textContent = s.youtube.subscribers ? "구독자 " + s.youtube.subscribers : s.youtube.handle;

  if (s.notice) {
    $("notice").textContent = s.notice;
    $("notice-section").hidden = false;
  }

  if (s.schedule && s.schedule.length) {
    var list = $("schedule");
    s.schedule.forEach(function (item) {
      var li = document.createElement("li");
      var day = document.createElement("span");
      day.className = "day";
      day.textContent = item.day;
      var time = document.createElement("span");
      time.className = "time";
      time.textContent = item.time || "";
      var note = document.createElement("span");
      note.className = "note";
      note.textContent = item.note || "";
      li.append(day, time, note);
      list.appendChild(li);
    });
    $("schedule-section").hidden = false;
  }

  // 채널 ID의 "UC"를 "UU"로 바꾸면 그 채널의 전체 업로드 재생목록이 됩니다.
  if (s.youtube.hasVideos) {
    var uploads = "UU" + s.youtube.channelId.slice(2);
    $("player").src = "https://www.youtube.com/embed/videoseries?list=" + uploads;
    $("videos").hidden = false;
  } else {
    $("no-videos").hidden = false;
  }
})();
