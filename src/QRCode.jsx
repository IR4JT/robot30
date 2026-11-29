import React, { useMemo } from 'react';
import qrcode from 'qrcode-generator';

// Renders a QR code as crisp SVG so students can scan it with their phone.
export default function QRCode({ value, size = 132, label }) {
  const path = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const n = qr.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 2} ${r + 2}h1v1h-1z`;
    return { d, n: n + 4 };
  }, [value]);
  return <svg className="qr-code" width={size} height={size} viewBox={`0 0 ${path.n} ${path.n}`} role="img" aria-label={label} shapeRendering="crispEdges"><rect width={path.n} height={path.n} fill="#fff" /><path d={path.d} fill="#18453b" /></svg>;
}
