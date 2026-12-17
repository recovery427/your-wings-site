(function () {
  'use strict';
  var doc = document;
  var vids = Array.prototype.slice.call(doc.querySelectorAll(
    '.refvid, .ref-reelvid, .gw-vid video, .sl-vid video, #ab-reel-video'));
  if (!vids.length) return;

  var P_PLAY = '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>';
  var P_PAUSE = '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>';
  var P_FS = '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>';
  function svg(p) {
    return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">' + p + '</svg>';
  }
  function load(v) {
    if (v.dataset.src && !v.getAttribute('src')) v.setAttribute('src', v.dataset.src);
  }
  function tryPlay(v) {
    load(v);
    var p;
    try { p = v.play(); } catch (err) { return; }
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }
  function fsElement() { return doc.fullscreenElement || doc.webkitFullscreenElement || null; }

  function enterFs(v) {
    load(v);
    var req = v.requestFullscreen || v.webkitRequestFullscreen || v.msRequestFullscreen;
    if (req) {

      var r;
      try { r = req.call(v); } catch (err) { return; }
      if (r && typeof r.catch === 'function') r.catch(function () {});
    } else if (v.webkitEnterFullscreen) {

      try { v.webkitEnterFullscreen(); } catch (err) {  }
    }
    v.dataset.userPaused = '0';
    if (v.paused) tryPlay(v);
  }
  function onFsChange() {
    var el = fsElement();
    vids.forEach(function (v) {
      if (v === el) { v.controls = true; v.dataset.fsCtl = '1'; }
      else if (v.dataset.fsCtl === '1') { v.controls = false; v.dataset.fsCtl = '0'; }
    });
  }
  doc.addEventListener('fullscreenchange', onFsChange);
  doc.addEventListener('webkitfullscreenchange', onFsChange);

  vids.forEach(function (v) {
    var box = v.parentElement;
    if (!box) return;
    var ownPlay = box.classList.contains('gw-vid') || box.classList.contains('sl-vid') || v.id === 'ab-reel-video';

    var fb = doc.createElement('button');
    fb.type = 'button';
    fb.className = 'vctl-btn vctl-fs';
    fb.setAttribute('aria-label', '전체화면으로 보기');
    fb.title = '전체화면';
    fb.innerHTML = svg(P_FS);
    fb.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      enterFs(v);
    });
    box.appendChild(fb);

    if (ownPlay) return;
    var pb = doc.createElement('button');
    pb.type = 'button';
    pb.className = 'vctl-btn vctl-play';
    function sync() {
      var on = !v.paused;
      pb.innerHTML = svg(on ? P_PAUSE : P_PLAY);
      pb.setAttribute('aria-label', on ? '일시정지' : '재생');
      pb.title = on ? '일시정지' : '재생';
    }
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    sync();
    pb.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (v.paused) {
        v.dataset.userPaused = '0';
        v.dataset.want = '1';
        tryPlay(v);
      } else {
        v.dataset.userPaused = '1';
        v.pause();
      }
    });
    box.appendChild(pb);
  });
})();
