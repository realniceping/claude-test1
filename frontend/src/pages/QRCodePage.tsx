import { QRCodeSVG } from 'qrcode.react';
import { Download, QrCode } from 'lucide-react';
import { useRef } from 'react';

export default function QRCodePage() {
  const qrRef = useRef<HTMLDivElement>(null);
  const orderUrl = `${window.location.origin}/`;

  const handleDownload = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = 400;
      canvas.height = 400;
      ctx!.fillStyle = 'white';
      ctx!.fillRect(0, 0, 400, 400);
      ctx!.drawImage(img, 0, 0, 400, 400);
      const a = document.createElement('a');
      a.download = 'blueslice-qr-code.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center animate-fade-in">
        <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <QrCode className="w-7 h-7 text-primary-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Scan to Order</h1>
        <p className="text-gray-500 text-sm mb-8">
          Customers can scan this QR code to access the ordering page directly on their phone.
        </p>

        <div ref={qrRef} className="inline-block p-6 bg-white rounded-2xl border-2 border-gray-100 mb-6">
          <QRCodeSVG
            value={orderUrl}
            size={220}
            level="H"
            fgColor="#1e40af"
            bgColor="#ffffff"
          />
        </div>

        <p className="text-xs text-gray-400 mb-6 break-all">{orderUrl}</p>

        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-xl text-sm font-medium hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25"
        >
          <Download className="w-4 h-4" />
          Download QR Code
        </button>

        <div className="mt-8 p-4 bg-primary-50 rounded-xl text-left">
          <h3 className="text-sm font-semibold text-primary-900 mb-2">How to use</h3>
          <ul className="text-sm text-primary-700 space-y-1.5">
            <li>1. Print and place on tables or at the counter</li>
            <li>2. Customers scan with their phone camera</li>
            <li>3. They browse the menu and place orders</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
