// Thuật toán Lịch Âm Việt Nam (UTC+7) 100% offline — dùng chung cho FrameNeo Web/PWA & Demo
window.FrameNeoLunar = (function () {
  const PI = Math.PI;
  function jdFromDate(dd, mm, yy) {
    const a = Math.floor((14 - mm) / 12);
    const y = yy + 4800 - a;
    const m = mm + 12 * a - 3;
    let jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    if (jd < 2299161) jd = dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - 32083;
    return jd;
  }
  function newMoon(k) {
    const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr) - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr)) - 0.0074 * Math.sin(dr * (M - Mpr));
    C1 = C1 + 0.0004 * Math.sin(dr * (2 * F + M)) - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    const deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return Jd1 + C1 - deltat;
  }
  function getNewMoonDay(k, tz) { return Math.floor(newMoon(k) + 0.5 + tz / 24); }
  function sunLongitude(jdn) {
    const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
    const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    let L = (L0 + DL) * dr;
    return L - PI * 2 * Math.floor(L / (PI * 2));
  }
  function getSunLongitude(dn, tz) { return Math.floor(sunLongitude(dn - 0.5 - tz / 24) / PI * 6); }
  function getLunarMonth11(yy, tz) {
    const off = jdFromDate(31, 12, yy) - 2415021;
    const k = Math.floor(off / 29.530588853);
    let nm = getNewMoonDay(k, tz);
    if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
    return nm;
  }
  function getLeapMonthOffset(a11, tz) {
    const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    let last = 0, i = 1, arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
    do { last = arc; i++; arc = getSunLongitude(getNewMoonDay(k + i, tz), tz); } while (arc !== last && i < 14);
    return i - 1;
  }
  function solarToLunar(dd, mm, yy) {
    const tz = 7;
    const dn = jdFromDate(dd, mm, yy);
    const k = Math.floor((dn - 2415021.076998695) / 29.530588853);
    let ms = getNewMoonDay(k + 1, tz);
    if (ms > dn) ms = getNewMoonDay(k, tz);
    let a11 = getLunarMonth11(yy, tz), b11 = a11, ly;
    if (a11 >= ms) { ly = yy; a11 = getLunarMonth11(yy - 1, tz); }
    else { ly = yy + 1; b11 = getLunarMonth11(yy + 1, tz); }
    const ld = dn - ms + 1;
    const diff = Math.floor((ms - a11) / 29);
    let leap = 0, lm = diff + 11;
    if (b11 - a11 > 365) {
      const lmo = getLeapMonthOffset(a11, tz);
      if (diff >= lmo) { lm = diff + 10; if (diff === lmo) leap = 1; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly -= 1;
    return { day: ld, month: lm, year: ly, leap: leap === 1 };
  }
  function format(date, isEn) {
    const l = solarToLunar(date.getDate(), date.getMonth() + 1, date.getFullYear());
    const d = String(l.day).padStart(2, "0"), m = String(l.month).padStart(2, "0");
    const leap = l.leap ? (isEn ? " (Leap)" : " (Nhuận)") : "";
    let note = "";
    if (l.day === 1) note = isEn ? " · New Moon" : " · Mùng 1";
    else if (l.day === 15) note = isEn ? " · Full Moon" : " · Rằm";
    return isEn ? `🌙 Lunar: ${d}/${m}${leap}${note}` : `🌙 Âm lịch: ${d}/${m}${leap}${note}`;
  }
  return { solarToLunar, format };
})();
