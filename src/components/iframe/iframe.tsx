import React from 'react';

interface IframeProps {
  src: string;
  width: string;
  height: string;
  title: string;
  allowFullScreen?: boolean;
  sandbox?: string;
  style?: React.CSSProperties;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const Iframe: React.FC<IframeProps> = ({src, width, height, title, allowFullScreen, sandbox }) => {
  return (
    <div className='w-full h-[80vh]'>
      <iframe
      src={src}
      width={width}
      height={height}
      style={{ border: 'none', width:'100%', height:'100%' }}
      title={title}
     
      allowFullScreen ={allowFullScreen || false}
      sandbox={sandbox || 'allow-same-origin allow-scripts allow-popups allow-forms'}
      className="w-full h-full mt-5"
      loading="lazy"
      />
    </div>
  );
};

export default Iframe;
