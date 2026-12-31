// 경사로 셈. 길이는 cm. 근거: 장애인등편의법 시행규칙 별표 1 제12호(현행, 2023. 12. 11. 개정)
(function (root) {
  'use strict';
  const RULE = { flat: 2, slope: 12, eased: 8, easedHeight: 100, rise: 75, space: 150, width: 120, narrow: 90, railLength: 180, railHeight: 15 };
  // 높이 h를 1/n 기울기로 오를 때
  function ramp(h, n) {
    const landings = Math.max(0, Math.ceil(h / RULE.rise - 1e-9) - 1), run = h * n;      // 0.75m 이내마다 참
    const slanted = Math.hypot(h, run);
    return { h, n, run, slanted, landings, length: run + landings * RULE.space, total: run + landings * RULE.space + 2 * RULE.space,
      rail: h >= RULE.railHeight || slanted >= RULE.railLength, angle: Math.atan(1 / n) * 180 / Math.PI };
  }
  // 한 번 꺾어 돌아오는 경사로: 절반씩 오르고 가운데 참에서 돈다. 0.75m를 두 번까지만
  function folded(h, n) { return h / 2 > RULE.rise ? null : { length: h * n / 2 + 2 * RULE.space, width: 2 * RULE.space }; }
  // 쓸 수 있는 길이(경사면이 차지하는 바닥 길이)가 정해졌을 때
  function fit(h, room) {
    const l = Math.max(0, Math.ceil(h / RULE.rise - 1e-9) - 1), n = (room - l * RULE.space) / h;
    return { n, verdict: h <= RULE.flat ? 'flat' : n >= RULE.slope - 1e-9 ? 'ok' : n >= RULE.eased - 1e-9 && h <= RULE.easedHeight ? 'eased' : 'no' };
  }
  const push = (kg, n) => kg * Math.sin(Math.atan(1 / n));    // 마찰을 뺀, 비탈을 따라 미는 힘(kg중)
  const api = { RULE, ramp, folded, fit, push };
  if (typeof module !== 'undefined') module.exports = api; else root.Ramp = api;
})(this);
