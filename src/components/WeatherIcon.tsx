import React from 'react';
import { WeatherType } from '../types/weather';

interface WeatherIconProps {
  type: WeatherType;
  size?: number;
}

const Pixel: React.FC<{ x: number; y: number; color: string; size?: number }> = ({ x, y, color, size = 3 }) => (
  <div
    style={{
      position: 'absolute',
      left: x * size,
      top: y * size,
      width: size,
      height: size,
      backgroundColor: color,
    }}
  />
);

const SunnyIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const sunPixels = [
    [7, 2], [8, 2], [9, 2],
    [6, 3], [10, 3],
    [5, 4], [11, 4],
    [2, 7], [3, 6], [4, 5], [12, 5], [13, 6], [14, 7],
    [1, 8], [15, 8],
    [2, 9], [3, 10], [4, 11], [12, 11], [13, 10], [14, 9],
    [5, 12], [11, 12],
    [6, 13], [10, 13],
    [7, 14], [8, 14], [9, 14],
  ];

  const innerPixels = [
    [6, 5], [7, 5], [8, 5], [9, 5], [10, 5],
    [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
    [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
    [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
    [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
    [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10],
    [6, 11], [7, 11], [8, 11], [9, 11], [10, 11],
  ];

  return (
    <div className="relative animate-sun-spin" style={{ width: 16 * p, height: 16 * p }}>
      {sunPixels.map(([x, y], i) => (
        <Pixel key={`sun-${i}`} x={x} y={y} color="#ffd700" size={p} />
      ))}
      {innerPixels.map(([x, y], i) => (
        <Pixel key={`inner-${i}`} x={x} y={y} color="#ffb347" size={p} />
      ))}
    </div>
  );
};

const CloudyIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const cloudPixels = [
    [4, 6], [5, 6], [6, 6],
    [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7],
    [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
    [2, 9], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [13, 9],
    [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10],
    [4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11],
  ];

  const hiPixels = [
    [5, 7], [6, 7],
    [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8],
    [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9],
    [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10],
  ];

  return (
    <div className="relative animate-cloud-float" style={{ width: 16 * p, height: 16 * p }}>
      {cloudPixels.map(([x, y], i) => (
        <Pixel key={`cloud-${i}`} x={x} y={y} color="#a0aec0" size={p} />
      ))}
      {hiPixels.map(([x, y], i) => (
        <Pixel key={`hi-${i}`} x={x} y={y} color="#d4e4ff" size={p} />
      ))}
    </div>
  );
};

const PartlyCloudyIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const sunPixels = [
    [3, 2], [4, 2], [5, 2],
    [2, 3], [6, 3],
    [1, 4], [7, 4],
    [2, 5], [6, 5],
    [2, 6], [3, 6], [4, 6], [5, 6], [6, 6],
    [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7],
    [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8],
  ];

  const cloudPixels = [
    [7, 8], [8, 8], [9, 8],
    [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
    [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10], [12, 10], [13, 10],
    [6, 11], [7, 11], [8, 11], [9, 11], [10, 11], [11, 11], [12, 11], [13, 11],
    [7, 12], [8, 12], [9, 12], [10, 12], [11, 12],
  ];

  return (
    <div className="relative" style={{ width: 16 * p, height: 16 * p }}>
      <div className="absolute animate-sun-spin" style={{ width: 16 * p, height: 16 * p }}>
        {sunPixels.map(([x, y], i) => (
          <Pixel key={`sun-${i}`} x={x} y={y} color="#ffd700" size={p} />
        ))}
      </div>
      <div className="absolute animate-cloud-float" style={{ width: 16 * p, height: 16 * p }}>
        {cloudPixels.map(([x, y], i) => (
          <Pixel key={`cloud-${i}`} x={x} y={y} color="#a8c5ff" size={p} />
        ))}
      </div>
    </div>
  );
};

const RainyIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const cloudPixels = [
    [4, 4], [5, 4], [6, 4],
    [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5],
    [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
    [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7],
    [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8],
    [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
  ];

  return (
    <div className="relative" style={{ width: 16 * p, height: 16 * p }}>
      {cloudPixels.map(([x, y], i) => (
        <Pixel key={`cloud-${i}`} x={x} y={y} color="#718096" size={p} />
      ))}
      <div className="absolute animate-rain-drop" style={{ left: 4 * p, top: 10 * p }}>
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={0} y={1} color="#63b3ed" size={p} />
        <Pixel x={-1} y={2} color="#4299e1" size={p} />
      </div>
      <div className="absolute animate-rain-drop" style={{ left: 8 * p, top: 11 * p, animationDelay: '0.3s' }}>
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={0} y={1} color="#63b3ed" size={p} />
        <Pixel x={-1} y={2} color="#4299e1" size={p} />
      </div>
      <div className="absolute animate-rain-drop" style={{ left: 11 * p, top: 10 * p, animationDelay: '0.6s' }}>
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={0} y={1} color="#63b3ed" size={p} />
        <Pixel x={-1} y={2} color="#4299e1" size={p} />
      </div>
    </div>
  );
};

const ThunderstormIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const cloudPixels = [
    [4, 3], [5, 3], [6, 3],
    [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4],
    [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5], [11, 5],
    [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6],
    [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7], [12, 7], [13, 7],
    [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8],
  ];

  const lightningPixels = [
    [8, 9], [8, 10],
    [7, 10], [7, 11], [7, 12],
    [6, 12], [6, 13],
    [7, 13], [8, 13], [9, 13],
    [8, 11], [9, 11],
    [9, 10], [9, 9],
  ];

  return (
    <div className="relative" style={{ width: 16 * p, height: 16 * p }}>
      {cloudPixels.map(([x, y], i) => (
        <Pixel key={`cloud-${i}`} x={x} y={y} color="#4a5568" size={p} />
      ))}
      <div className="absolute animate-lightning" style={{ width: 16 * p, height: 16 * p }}>
        {lightningPixels.map(([x, y], i) => (
          <Pixel key={`bolt-${i}`} x={x} y={y} color="#f6e05e" size={p} />
        ))}
      </div>
    </div>
  );
};

const TyphoonIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const typhoonCloudPixels = [
    [5, 2], [6, 2], [7, 2],
    [4, 3], [5, 3], [6, 3], [7, 3], [8, 3],
    [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4], [9, 4],
    [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5],
    [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
    [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
    [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8],
  ];
  const typhoonEyePixels = [
    [6, 5], [7, 5],
    [6, 6], [7, 6],
  ];
  const treeTrunkPixels = [
    [8, 13],
    [8, 12],
  ];
  const treeLeafPixels = [
    [6, 10], [7, 10], [8, 10],
    [5, 11], [6, 11], [7, 11], [8, 11], [9, 11],
    [5, 12], [6, 12], [7, 12], [8, 12], [9, 12],
  ];

  return (
    <div className="relative" style={{ width: 16 * p, height: 16 * p }}>
      <div className="absolute animate-typhoon-cloud-spin" style={{ width: 16 * p, height: 16 * p, transformOrigin: `${7 * p}px ${5 * p}px` }}>
        {typhoonCloudPixels.map(([x, y], i) => (
          <Pixel key={`typhoon-cloud-${i}`} x={x} y={y} color="#2d3748" size={p} />
        ))}
      </div>
      {typhoonEyePixels.map(([x, y], i) => (
        <Pixel key={`eye-${i}`} x={x} y={y} color="#63b3ed" size={p} />
      ))}
      <div className="absolute animate-tree-bend" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p }}>
        {treeTrunkPixels.map(([x, y], i) => (
          <Pixel key={`trunk-${i}`} x={x} y={y} color="#8b4513" size={p} />
        ))}
        {treeLeafPixels.map(([x, y], i) => (
          <Pixel key={`leaf-${i}`} x={x} y={y} color="#2f855a" size={p} />
        ))}
      </div>
      <div className="absolute animate-rain-drop" style={{ left: 2 * p, top: 9 * p }}>
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={-1} y={1} color="#4299e1" size={p} />
      </div>
      <div className="absolute animate-rain-drop" style={{ left: 12 * p, top: 10 * p, animationDelay: '0.2s' }}>
        <Pixel x={0} y={0} color="#63b3ed" size={p} />
        <Pixel x={-1} y={1} color="#4299e1" size={p} />
      </div>
    </div>
  );
};

const SandstormIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const sunPixels = [
    [9, 2], [10, 2],
    [8, 3], [11, 3],
    [8, 4], [11, 4],
    [9, 5], [10, 5],
  ];
  const sandWave1Pixels = [
    [1, 7], [2, 7], [3, 7], [4, 7],
    [2, 8], [3, 8], [4, 8], [5, 8],
    [1, 9], [2, 9], [3, 9],
  ];
  const sandWave2Pixels = [
    [7, 9], [8, 9], [9, 9], [10, 9], [11, 9],
    [8, 10], [9, 10], [10, 10], [11, 10], [12, 10],
    [7, 11], [8, 11], [9, 11], [10, 11], [11, 11],
  ];
  const sandWave3Pixels = [
    [2, 12], [3, 12], [4, 12], [5, 12], [6, 12],
    [3, 13], [4, 13], [5, 13], [6, 13], [7, 13],
    [2, 14], [3, 14], [4, 14], [5, 14],
  ];

  return (
    <div className="relative animate-sand-overlay" style={{ width: 16 * p, height: 16 * p }}>
      {sunPixels.map(([x, y], i) => (
        <Pixel key={`sand-sun-${i}`} x={x} y={y} color="#f6ad55" size={p} />
      ))}
      <div className="absolute animate-sand-particle" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p }}>
        {sandWave1Pixels.map(([x, y], i) => (
          <Pixel key={`wave1-${i}`} x={x} y={y} color="#d69e2e" size={p} />
        ))}
      </div>
      <div className="absolute animate-sand-particle" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p, animationDelay: '0.5s' }}>
        {sandWave2Pixels.map(([x, y], i) => (
          <Pixel key={`wave2-${i}`} x={x} y={y} color="#b7791f" size={p} />
        ))}
      </div>
      <div className="absolute animate-sand-particle" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p, animationDelay: '1s' }}>
        {sandWave3Pixels.map(([x, y], i) => (
          <Pixel key={`wave3-${i}`} x={x} y={y} color="#975a16" size={p} />
        ))}
      </div>
      <div className="absolute animate-sand-particle" style={{ left: 4 * p, top: 6 * p, animationDelay: '0.3s' }}>
        <Pixel x={0} y={0} color="#ecc94b" size={p} />
      </div>
      <div className="absolute animate-sand-particle" style={{ left: 1 * p, top: 10 * p, animationDelay: '0.7s' }}>
        <Pixel x={0} y={0} color="#f6e05e" size={p} />
      </div>
      <div className="absolute animate-sand-particle" style={{ left: 13 * p, top: 8 * p, animationDelay: '1.2s' }}>
        <Pixel x={0} y={0} color="#ecc94b" size={p} />
      </div>
    </div>
  );
};

const HailIcon: React.FC<{ size: number }> = ({ size }) => {
  const p = size;
  const cloudPixels = [
    [4, 3], [5, 3], [6, 3],
    [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4],
    [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5], [9, 5], [10, 5],
    [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6], [8, 6], [9, 6], [10, 6], [11, 6],
    [3, 7], [4, 7], [5, 7], [6, 7], [7, 7], [8, 7], [9, 7], [10, 7], [11, 7],
    [4, 8], [5, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8],
  ];
  const hail1Pixels = [
    [4, 10], [5, 10],
    [4, 11], [5, 11],
  ];
  const hail2Pixels = [
    [8, 11], [9, 11],
    [8, 12], [9, 12],
  ];
  const hail3Pixels = [
    [11, 9], [12, 9],
    [11, 10], [12, 10],
  ];
  const hail4Pixels = [
    [2, 12], [3, 12],
    [2, 13], [3, 13],
  ];

  return (
    <div className="relative" style={{ width: 16 * p, height: 16 * p }}>
      {cloudPixels.map(([x, y], i) => (
        <Pixel key={`hail-cloud-${i}`} x={x} y={y} color="#4a5568" size={p} />
      ))}
      <div className="absolute animate-hail-fall" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p }}>
        {hail1Pixels.map(([x, y], i) => (
          <Pixel key={`hail1-${i}`} x={x} y={y} color="#e6fffa" size={p} />
        ))}
      </div>
      <div className="absolute animate-hail-fall" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p, animationDelay: '0.3s' }}>
        {hail2Pixels.map(([x, y], i) => (
          <Pixel key={`hail2-${i}`} x={x} y={y} color="#c9f7f5" size={p} />
        ))}
      </div>
      <div className="absolute animate-hail-fall" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p, animationDelay: '0.6s' }}>
        {hail3Pixels.map(([x, y], i) => (
          <Pixel key={`hail3-${i}`} x={x} y={y} color="#b2f5ea" size={p} />
        ))}
      </div>
      <div className="absolute animate-hail-fall" style={{ left: 0, top: 0, width: 16 * p, height: 16 * p, animationDelay: '0.9s' }}>
        {hail4Pixels.map(([x, y], i) => (
          <Pixel key={`hail4-${i}`} x={x} y={y} color="#81e6d9" size={p} />
        ))}
      </div>
    </div>
  );
};

export const WeatherIcon: React.FC<WeatherIconProps> = ({ type, size = 3 }) => {
  const icons: Record<WeatherType, React.ReactElement> = {
    sunny: <SunnyIcon size={size} />,
    cloudy: <CloudyIcon size={size} />,
    rainy: <RainyIcon size={size} />,
    thunderstorm: <ThunderstormIcon size={size} />,
    'partly-cloudy': <PartlyCloudyIcon size={size} />,
    typhoon: <TyphoonIcon size={size} />,
    sandstorm: <SandstormIcon size={size} />,
    hail: <HailIcon size={size} />,
  };

  return icons[type];
};

export default WeatherIcon;
