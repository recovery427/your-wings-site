(function () {
  var KEY = 'yw-path', d;
  try { d = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  d = d || {};
  d.guides = d.guides || [];

  var q = new URLSearchParams(location.search);
  var tag = (q.get('v') || q.get('utm_campaign') || q.get('utm_source') || '').replace(/[^\w가-힣.-]/g, '').slice(0, 40);
  var ref = '';
  try { if (document.referrer) ref = new URL(document.referrer).hostname; } catch (e) {}
  if (ref === location.hostname) ref = '';
  if (tag) d.from = tag;
  else if (!d.from) d.from = ref || '직접 방문';
  if (!d.first) d.first = location.pathname;

  var g = location.pathname.match(/\/guide\/(\d{3})\//);
  if (g && d.guides.indexOf(g[1]) < 0) d.guides.push(g[1]);
  try { sessionStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}

  var text = '들어온 곳 ' + d.from + ' / 처음 본 페이지 ' + (d.first === '/' ? '첫 화면' : d.first) +
             ' / 본 자료 ' + (d.guides.length ? d.guides.join(', ') : '없음');
  document.querySelectorAll('form.form, form.quickform, form.inquiry').forEach(function (f) {
    var i = document.createElement('input');
    i.type = 'hidden'; i.name = '방문 경로'; i.value = text;
    f.appendChild(i);
  });
})();
