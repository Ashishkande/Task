import React, { useState } from 'react';
import { Share2, Copy, Check, Eye } from 'lucide-react';

export default function ShareButton({ sceneId }) {
  const [copied, setCopied] = useState(false);
  const [showViewOnly, setShowViewOnly] = useState(false);

  const getShareUrl = (viewOnly = false) => {
    const baseUrl = window.location.origin;
    const url = viewOnly 
      ? `${baseUrl}/canvas/${sceneId}?viewOnly=true`
      : `${baseUrl}/canvas/${sceneId}`;
    return url;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Solar Ladder Canvas',
          text: 'Check out this canvas I created!',
          url: getShareUrl(),
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      copyToClipboard(getShareUrl());
    }
  };

  return (
    <div className="relative group">
      <button
        onClick={handleShare}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Share2 size={18} />
        Share
        {copied && <Check size={16} className="text-green-300" />}
      </button>

      <div className="absolute right-0 top-full mt-1 w-80 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
        <div className="p-4">
          <h4 className="font-semibold text-gray-900 mb-2">Share Canvas</h4>
          
          {/* Editable Link */}
          <div className="mb-3">
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              Editable Link
            </label>
            <div className="flex gap-1">
              <input
                type="text"
                value={getShareUrl()}
                readOnly
                className="flex-1 text-sm border border-gray-300 rounded px-2 py-1 bg-gray-50"
              />
              <button
                onClick={() => copyToClipboard(getShareUrl())}
                className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm transition-colors"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          {/* View Only Link */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              View Only Link
            </label>
            <div className="flex gap-1">
              <input
                type="text"
                value={getShareUrl(true)}
                readOnly
                className="flex-1 text-sm border border-gray-300 rounded px-2 py-1 bg-gray-50"
              />
              <button
                onClick={() => copyToClipboard(getShareUrl(true))}
                className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm transition-colors"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>

          <div className="mt-3 p-2 bg-blue-50 rounded text-sm text-blue-700">
            <Eye size={14} className="inline mr-1" />
            Anyone with the link can {showViewOnly ? 'view' : 'edit'} this canvas
          </div>
        </div>
      </div>
    </div>
  );
}