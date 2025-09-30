// import React from 'react';
// import { Download, Image, FileText } from 'lucide-react';

// export default function ExportButton({ canvas }) {
//   const exportAsPNG = () => {
//     if (!canvas) return;

//     const dataURL = canvas.toDataURL({
//       format: 'png',
//       quality: 1.0
//     });

//     const link = document.createElement('a');
//     link.download = `canvas-${Date.now()}.png`;
//     link.href = dataURL;
//     link.click();
//   };

//   const exportAsSVG = () => {
//     if (!canvas) return;

//     const svg = canvas.toSVG();
//     const blob = new Blob([svg], { type: 'image/svg+xml' });
//     const url = URL.createObjectURL(blob);

//     const link = document.createElement('a');
//     link.download = `canvas-${Date.now()}.svg`;
//     link.href = url;
//     link.click();

//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="relative group">
//       <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors">
//         <Download size={18} />
//         Export
//       </button>

//       <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
//         <button
//           onClick={exportAsPNG}
//           className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-t-lg"
//         >
//           <Image size={18} className="text-blue-600" />
//           <div>
//             <div className="font-medium text-gray-900">PNG Image</div>
//             <div className="text-sm text-gray-500">High quality PNG</div>
//           </div>
//         </button>

//         <button
//           onClick={exportAsSVG}
//           className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-b-lg"
//         >
//           <FileText size={18} className="text-green-600" />
//           <div>
//             <div className="font-medium text-gray-900">SVG Vector</div>
//             <div className="text-sm text-gray-500">Scalable vector</div>
//           </div>
//         </button>
//       </div>
//     </div>
//   );
// }

import React from 'react';
import { Download, Image, FileText } from 'lucide-react';

export default function ExportButton({ canvas }) {
  const exportAsPNG = () => {
    if (!canvas) {
      console.error('Canvas not available for export');
      alert('Canvas not ready for export');
      return;
    }

    try {
      const dataURL = canvas.toDataURL({
        format: 'png',
        quality: 1.0
      });

      const link = document.createElement('a');
      link.download = `canvas-${Date.now()}.png`;
      link.href = dataURL;
      link.click();
      console.log('📤 Exported as PNG');
    } catch (error) {
      console.error('Error exporting PNG:', error);
      alert('Error exporting as PNG');
    }
  };

  const exportAsSVG = () => {
    if (!canvas) {
      console.error('Canvas not available for export');
      alert('Canvas not ready for export');
      return;
    }

    try {
      const svg = canvas.toSVG();
      const blob = new Blob([svg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.download = `canvas-${Date.now()}.svg`;
      link.href = url;
      link.click();

      URL.revokeObjectURL(url);
      console.log('📤 Exported as SVG');
    } catch (error) {
      console.error('Error exporting SVG:', error);
      alert('Error exporting as SVG');
    }
  };

  return (
    <div className="relative group">
      <button 
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        disabled={!canvas}
      >
        <Download size={18} />
        Export
      </button>

      <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
        <button
          onClick={exportAsPNG}
          disabled={!canvas}
          className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-t-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Image size={18} className="text-blue-600" />
          <div>
            <div className="font-medium text-gray-900">PNG Image</div>
            <div className="text-sm text-gray-500">High quality PNG</div>
          </div>
        </button>

        <button
          onClick={exportAsSVG}
          disabled={!canvas}
          className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 rounded-b-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FileText size={18} className="text-green-600" />
          <div>
            <div className="font-medium text-gray-900">SVG Vector</div>
            <div className="text-sm text-gray-500">Scalable vector</div>
          </div>
        </button>
      </div>
    </div>
  );
}
