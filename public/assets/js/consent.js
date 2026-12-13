const REVEAL_DELAY_MS = 1400;

export function initConsent() {
  const region = document.getElementById('consent-region');
  const accept = document.getElementById('consent-accept');
  const reject = document.getElementById('consent-reject');

  if (!region || !accept || !reject) return;

  // 2026-12-13：让访客先看到工具是什么，再问是否愿意分享匿名使用情况——
  // 首屏立刻弹出横幅容易被当成"一进门就要授权"，观感差。改为淡入呈现。
  // 关键约束（不能退回 11-20 的老坑）：显示时机与 PV 埋点解耦——
  //   SDK 在 init 时对 unset 访客就发一条匿名 visit，与横幅显隐无关；
  //   且这里保留"定时兜底"，不是"只等交互"——"打开看一眼就走"的人到点仍会看到横幅。
  //   首次交互只是把同一次展示提前，不会因为它而漏掉表态机会。
  function reveal() {
    if (region.hidden) {
      region.hidden = false;
      // 两帧后再加 class，确保浏览器先绘制 opacity:0 的初态，过渡才会生效。
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () { region.classList.add('is-visible'); });
      });
    }
  }
  function hide() {
    region.classList.remove('is-visible');
    region.hidden = true;
  }

  // P1-7：未表态才自动展示；已有决定则收起，但按钮与页脚入口照旧绑定，
  // 否则"同意过的人"永远没有撤回路径。
  if (window.VR.debug().consentMode === 'unset') {
    let shown = false;
    const once = function () {
      if (shown) { return; }
      shown = true;
      reveal();
      window.removeEventListener('scroll', once);
      window.removeEventListener('pointerdown', once);
      window.removeEventListener('keydown', once);
    };
    window.setTimeout(once, REVEAL_DELAY_MS);
    window.addEventListener('scroll', once, { passive: true });
    window.addEventListener('pointerdown', once, { passive: true });
    window.addEventListener('keydown', once);
  } else {
    hide();
  }

  accept.addEventListener('click', function () {
    window.VR.setConsent(true);
    hide();
  });

  reject.addEventListener('click', function () {
    window.VR.setConsent(false);
    hide();
  });

  // P1-7：页脚 Cookie settings = 撤回入口。撤回后立刻重开区域，可以马上改主意。
  const settings = document.getElementById('gdpr-consent-settings');
  if (settings) {
    settings.addEventListener('click', function (e) {
      if (e && e.preventDefault) e.preventDefault();
      window.VR.setConsent(false);
      reveal();
    });
  }
}
