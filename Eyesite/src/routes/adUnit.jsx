import React, { useEffect, useState } from 'react';

const AdUnit = ({ adClient, adSlot, adFormat = 'auto', responsive = 'true' }) => {
  // Automatically detect if the app is running on localhost or a private local IP
const [isLocalHost, setIsLocalHost] = useState(true);
const [hostname, setHostname] = useState('localhost');

  useEffect(() => {
    const currentHost = window.location.hostname;
    setHostname(currentHost);
  const local = 
    currentHost === 'localhost' || 
    currentHost === '127.0.0.1' ||
    currentHost.startsWith('10.') || 
    currentHost.startsWith('192.168.');

    setIsLocalHost(local);

    // Only attempt to call the real ad provider if we are on a live, public domain
    if (!local) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.error("AdSense error:", error.message);
      }
    }
  }, []);

  // Render a visual placeholder block if we are developing locally
  if (isLocalHost) {
    return (
      <div 
        className="ad-placeholder" 
        style={{ 
          margin: '20px 0', 
          minHeight: '250px', // Matches your intended ad block height
          backgroundColor: '#f0f0f0', 
          border: '2px dashed #ccc',
          borderRadius: '4px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#666',
          fontFamily: 'sans-serif'
        }}
      >
        <span style={{ fontWeight: 'bold', fontSize: '14px' }}>📢 Local Ad Placement Placeholder</span>
        <span style={{ fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>
          Slot ID: {adSlot} (Hidden on {hostname})
        </span>
      </div>
    );
  }

  // Render the real ad network code for production
  return (
    <div className="ad-container" style={{ margin: '20px 0', minHeight: '90px' }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={responsive}
      />
    </div>
  );
};

export default AdUnit;
