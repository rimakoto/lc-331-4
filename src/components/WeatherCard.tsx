import React from 'react';
import { DailyWeather, EXTREME_WEATHER_TYPES } from '../types/weather';
import WeatherIcon from './WeatherIcon';
import { getWeatherLabel } from '../utils/weatherColors';

interface WeatherCardProps {
  weather: DailyWeather;
  isToday?: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, isToday = false }) => {
  const isExtreme = EXTREME_WEATHER_TYPES.includes(weather.weatherType);
  const isTyphoon = weather.weatherType === 'typhoon';

  return (
    <div
      className={`flex-shrink-0 flex flex-col items-center justify-center px-6 py-2 gap-1 relative
        ${isToday ? 'scale-110' : ''}
        ${isTyphoon ? 'animate-typhoon-red-flash border-2 rounded' : ''}
        ${isExtreme ? 'animate-extreme-highlight rounded' : ''}
      `}
      style={isTyphoon ? {
        borderWidth: '2px',
        padding: '4px 20px',
      } : {}}
    >
      {isExtreme && (
        <div
          className="absolute -top-1 left-1/2 -translate-x-1/2 font-pixel text-[5px] md:text-[7px] text-red-400 pixel-text-shadow animate-pixel-blink"
        >
          ⚠预警
        </div>
      )}
      <div
        className={`font-pixel text-[8px] md:text-[10px] pixel-text-shadow
          ${isToday ? 'text-yellow-300' : 'text-white'}
        `}
      >
        {weather.dayName}
      </div>
      <div
        className="font-pixel text-[6px] md:text-[8px] text-gray-300"
      >
        {weather.date}
      </div>
      <div className="my-1">
        <WeatherIcon type={weather.weatherType} size={2} />
      </div>
      <div className={`font-pixel text-[7px] md:text-[9px] ${isExtreme ? 'text-red-300' : 'text-white/80'}`}>
        {getWeatherLabel(weather.weatherType)}
      </div>
      <div className="flex items-center gap-1 font-pixel">
        <span className="text-[10px] md:text-[12px] text-red-300 pixel-text-shadow">
          {weather.highTemp}°
        </span>
        <span className="text-[8px] md:text-[10px] text-blue-300/70">
          {weather.lowTemp}°
        </span>
      </div>
    </div>
  );
};

export default WeatherCard;
