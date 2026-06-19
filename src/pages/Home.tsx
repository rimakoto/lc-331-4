import React from 'react';
import { useWeatherStore } from '../store/useWeatherStore';
import { getWeatherColors, getWeatherLabel } from '../utils/weatherColors';
import WeatherIcon from '../components/WeatherIcon';
import WeatherBar from '../components/WeatherBar';
import CitySelector from '../components/CitySelector';
import PixelBackground from '../components/PixelBackground';

const PixelParticle: React.FC<{ x: number; y: number; color: string; size?: number }> = ({ x, y, color, size = 3 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: size,
      height: size,
      backgroundColor: color,
    }}
  />
);

const SandstormOverlay: React.FC = () => {
  const particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
      size: Math.random() > 0.7 ? 4 : 2,
      color: ['#d69e2e', '#b7791f', '#ecc94b', '#f6e05e'][Math.floor(Math.random() * 4)],
    });
  }

  return (
    <div className="absolute inset-0 z-5 pointer-events-none animate-sand-overlay" style={{ backgroundColor: 'rgba(214, 158, 46, 0.35)' }}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-sand-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <PixelParticle x={0} y={0} color={p.color} size={p.size} />
        </div>
      ))}
    </div>
  );
};

const HailParticles: React.FC = () => {
  const particles = [];
  for (let i = 0; i < 12; i++) {
    particles.push({
      id: i,
      x: -40 + Math.random() * 80,
      delay: Math.random() * 1,
      size: Math.random() > 0.5 ? 5 : 3,
    });
  }

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-hail-fall"
          style={{
            left: `calc(50% + ${p.x}px)`,
            top: '30%',
            animationDelay: `${p.delay}s`,
          }}
        >
          <PixelParticle x={0} y={0} color="#e6fffa" size={p.size} />
          <PixelParticle x={p.size} y={0} color="#c9f7f5" size={p.size} />
          <PixelParticle x={0} y={p.size} color="#c9f7f5" size={p.size} />
          <PixelParticle x={p.size} y={p.size} color="#b2f5ea" size={p.size} />
        </div>
      ))}
    </div>
  );
};

export default function Home() {
  const { currentCity, isAutoScroll, toggleAutoScroll } = useWeatherStore();
  const todayWeather = currentCity.weather[0];
  const colors = getWeatherColors(todayWeather.weatherType);
  const isTyphoon = todayWeather.weatherType === 'typhoon';
  const isSandstorm = todayWeather.weatherType === 'sandstorm';
  const isHail = todayWeather.weatherType === 'hail';
  const isExtreme = isTyphoon || isSandstorm || isHail;

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <PixelBackground />

      {isSandstorm && <SandstormOverlay />}

      <div className="relative z-10 flex flex-col h-full">
        <header className="flex items-center justify-between p-4 md:p-6">
          <div className="flex items-center gap-3">
            <div className="font-pixel text-white pixel-text-shadow text-[10px] md:text-sm">
              ☁ 像素天气
            </div>
            {isExtreme && (
              <div className="font-pixel text-red-400 pixel-text-shadow text-[8px] md:text-xs animate-pixel-blink border-2 border-red-500 px-2 py-1 bg-red-900/50 rounded">
                ⚠ 极端天气预警
              </div>
            )}
          </div>
          <CitySelector />
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-4 relative">
          {isHail && <HailParticles />}

          <div className="flex flex-col items-center gap-4 md:gap-6 relative z-20">
            <div
              className="font-pixel text-white pixel-text-shadow text-xl md:text-3xl lg:text-4xl"
              style={{ color: colors.text }}
            >
              {currentCity.name}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 relative">
              <div className="scale-150 md:scale-200">
                <WeatherIcon type={todayWeather.weatherType} size={4} />
              </div>

              <div className="flex flex-col items-center md:items-start gap-2 relative">
                <div className="relative">
                  <div
                    className="font-pixel text-5xl md:text-7xl lg:text-8xl pixel-text-shadow"
                    style={{ color: colors.accent }}
                  >
                    {todayWeather.highTemp}°
                  </div>
                  {isHail && (
                    <>
                      <div
                        className="absolute animate-hail-bounce"
                        style={{ right: '-16px', top: '8px' }}
                      >
                        <PixelParticle x={0} y={0} color="#e6fffa" size={5} />
                        <PixelParticle x={5} y={0} color="#c9f7f5" size={5} />
                        <PixelParticle x={0} y={5} color="#c9f7f5" size={5} />
                        <PixelParticle x={5} y={5} color="#b2f5ea" size={5} />
                      </div>
                      <div
                        className="absolute animate-hail-bounce"
                        style={{ right: '-36px', top: '40px', animationDelay: '0.15s' }}
                      >
                        <PixelParticle x={0} y={0} color="#e6fffa" size={4} />
                        <PixelParticle x={4} y={0} color="#c9f7f5" size={4} />
                        <PixelParticle x={0} y={4} color="#c9f7f5" size={4} />
                        <PixelParticle x={4} y={4} color="#b2f5ea" size={4} />
                      </div>
                      <div
                        className="absolute animate-hail-bounce"
                        style={{ left: '-24px', top: '24px', animationDelay: '0.3s' }}
                      >
                        <PixelParticle x={0} y={0} color="#e6fffa" size={3} />
                        <PixelParticle x={3} y={0} color="#c9f7f5" size={3} />
                        <PixelParticle x={0} y={3} color="#c9f7f5" size={3} />
                        <PixelParticle x={3} y={3} color="#b2f5ea" size={3} />
                      </div>
                    </>
                  )}
                </div>
                <div
                  className={`font-pixel text-sm md:text-xl pixel-text-shadow ${isExtreme ? 'text-red-400' : ''}`}
                  style={{ color: isExtreme ? undefined : colors.text }}
                >
                  {isExtreme && '⚠ '}{getWeatherLabel(todayWeather.weatherType)}
                </div>
                <div
                  className="font-pixel text-[10px] md:text-sm opacity-80"
                  style={{ color: colors.text }}
                >
                  最低 {todayWeather.lowTemp}°
                </div>
              </div>
            </div>

            <div
              className="font-pixel text-[8px] md:text-sm opacity-70 mt-4 animate-pixel-blink"
              style={{ color: colors.text }}
            >
              ◀ 左右滑动查看未来天气 ▶
            </div>
          </div>
        </main>

        <footer className="relative">
          <div
            className="absolute inset-x-0 bottom-full h-8"
            style={{
              background: `linear-gradient(to top, ${colors.bgTo}cc, transparent)`,
            }}
          />

          <div
            className={`relative border-t-4 border-b-0 py-3 md:py-4 ${isTyphoon ? 'animate-typhoon-red-flash' : ''}`}
            style={{
              backgroundColor: '#0f3460',
              borderColor: isTyphoon ? '#e53e3e' : colors.accent,
              boxShadow: isTyphoon
                ? '0 -4px 0 #e53e3e, inset 0 2px 0 rgba(229, 62, 62, 0.33)'
                : `0 -4px 0 ${colors.accent}, inset 0 2px 0 ${colors.accent}55`,
            }}
          >
            <div className="flex items-center justify-between px-4 mb-2">
              <div
                className="font-pixel text-[8px] md:text-[10px] pixel-text-shadow"
                style={{ color: isTyphoon ? '#e53e3e' : colors.accent }}
              >
                未来天气预报
              </div>
              <button
                onClick={toggleAutoScroll}
                className={`font-pixel text-[8px] md:text-[10px] px-3 py-1 border-2 transition-all
                  ${isAutoScroll
                    ? 'bg-green-600 border-green-400 text-white'
                    : 'bg-gray-700 border-gray-500 text-gray-300'
                  }
                `}
              >
                {isAutoScroll ? '● 自动滚动' : '○ 手动模式'}
              </button>
            </div>

            <WeatherBar />

            <div
              className="absolute left-0 right-0 bottom-0 h-1"
              style={{ backgroundColor: isTyphoon ? '#e53e3e' : colors.accent }}
            />
          </div>
        </footer>
      </div>
    </div>
  );
}
