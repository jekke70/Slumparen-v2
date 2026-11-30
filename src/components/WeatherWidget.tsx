import React, { useEffect, useState } from 'react';
import { Sun, Cloud, CloudRain, Wind, Snowflake, CloudLightning, Umbrella, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface WeatherWidgetProps {
  lat: number;
  lng: number;
}

interface DailyForecast {
  date: string;
  maxTemp: number;
  minTemp: number;
  weatherCode: number;
  precipProb: number;
}

interface WeatherData {
  currentTemp: number;
  currentWindSpeed: number;
  currentWeatherCode: number;
  daily: DailyForecast[];
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ lat, lng }) => {
  const { t } = useLanguage();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setHasError(false);

    const fetchWeather = async () => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather fetch failed');
        const data = await res.json();

        if (!isMounted) return;

        const currentTemp = data.current?.temperature_2m ?? 20;
        const currentWindSpeed = data.current?.wind_speed_10m ?? 3;
        const currentWeatherCode = data.current?.weather_code ?? 0;

        const dailyTimes = data.daily?.time || [];
        const maxTemps = data.daily?.temperature_2m_max || [];
        const minTemps = data.daily?.temperature_2m_min || [];
        const codes = data.daily?.weather_code || [];
        const precips = data.daily?.precipitation_probability_max || [];

        const daily: DailyForecast[] = [];
        for (let i = 0; i < Math.min(3, dailyTimes.length); i++) {
          daily.push({
            date: dailyTimes[i],
            maxTemp: Math.round(maxTemps[i] ?? 22),
            minTemp: Math.round(minTemps[i] ?? 12),
            weatherCode: codes[i] ?? 0,
            precipProb: precips[i] ?? 0,
          });
        }

        setWeather({
          currentTemp: Math.round(currentTemp),
          currentWindSpeed: Math.round(currentWindSpeed * 10) / 10,
          currentWeatherCode,
          daily,
        });
        setLoading(false);
      } catch (err) {
        if (!isMounted) return;
        console.error(err);
        setHasError(true);
        setLoading(false);
      }
    };

    fetchWeather();

    return () => {
      isMounted = false;
    };
  }, [lat, lng]);

  const getWeatherIcon = (code: number, className = 'w-6 h-6') => {
    if (code === 0) return <Sun className={`${className} text-amber-500`} />;
    if ([1, 2, 3].includes(code)) return <Cloud className={`${className} text-slate-400`} />;
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
      return <CloudRain className={`${className} text-blue-500`} />;
    }
    if ([71, 73, 75, 77].includes(code)) return <Snowflake className={`${className} text-sky-300`} />;
    if ([95, 96, 99].includes(code)) return <CloudLightning className={`${className} text-amber-600`} />;
    return <Sun className={`${className} text-amber-500`} />;
  };

  const getWeatherText = (code: number) => {
    if (code === 0) return t.weather.conditions.sunny;
    if ([1, 2, 3].includes(code)) return t.weather.conditions.partlyCloudy;
    if ([51, 53, 55, 61, 63, 80].includes(code)) return t.weather.conditions.lightRain;
    if ([65, 81, 82].includes(code)) return t.weather.conditions.rainShowers;
    if ([71, 73, 75].includes(code)) return t.weather.conditions.snow;
    if ([95, 96, 99].includes(code)) return t.weather.conditions.thunder;
    return t.weather.conditions.changeable;
  };

  const getDayName = (dateStr: string, index: number) => {
    if (index === 0) return t.weather.today;
    if (index === 1) return t.weather.tomorrow;
    try {
      const date = new Date(dateStr);
      return t.weather.weekdays[date.getDay()];
    } catch {
      return t.weather.dayFallback(index + 1);
    }
  };

  const getCampingComment = (temp: number, wind: number, code: number) => {
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return t.weather.comments.rain;
    }
    if (wind > 10) {
      return t.weather.comments.wind;
    }
    if (temp >= 20 && code === 0) {
      return t.weather.comments.sunnyWarm;
    }
    if (temp < 10) {
      return t.weather.comments.chilly;
    }
    return t.weather.comments.default;
  };

  if (loading) {
    return (
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 animate-pulse flex items-center justify-center gap-3">
        <Sun className="w-5 h-5 text-amber-500 animate-spin" />
        <span className="text-xs font-bold text-slate-500">{t.weather.loading}</span>
      </div>
    );
  }

  if (hasError || !weather) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
        <span className="text-xs font-semibold text-amber-900">
          {hasError ? t.weather.offlineError : t.weather.missing}
        </span>
      </div>
    );
  }

  const comment = getCampingComment(weather.currentTemp, weather.currentWindSpeed, weather.currentWeatherCode);

  return (
    <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-3xl p-5 shadow-xl border border-slate-800 space-y-4">
      
      {/* Header & Current Temp */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
            {getWeatherIcon(weather.currentWeatherCode, 'w-8 h-8')}
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">{t.weather.liveTitle}</div>
            <div className="text-2xl font-black">
              {weather.currentTemp}°C{' '}
              <span className="text-xs font-normal text-slate-300">
                ({getWeatherText(weather.currentWeatherCode)})
              </span>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-400 flex items-center gap-1 justify-end">
            <Wind className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.weather.windSpeed}</span>
          </div>
          <div className="text-base font-extrabold text-cyan-200">
            {weather.currentWindSpeed} m/s
          </div>
        </div>
      </div>

      {/* 3-Day Forecast */}
      <div className="grid grid-cols-3 gap-2">
        {weather.daily.map((day, idx) => (
          <div key={day.date} className="bg-white/5 rounded-2xl p-3 text-center border border-white/10">
            <div className="text-xs font-bold text-slate-300">{getDayName(day.date, idx)}</div>
            <div className="my-1.5 flex justify-center">
              {getWeatherIcon(day.weatherCode, 'w-6 h-6')}
            </div>
            <div className="text-xs font-black">
              <span className="text-white">{day.maxTemp}°</span>{' '}
              <span className="text-slate-400 font-semibold">{day.minTemp}°</span>
            </div>
            {day.precipProb > 30 && (
              <div className="mt-1 text-[10px] text-blue-300 flex items-center justify-center gap-0.5">
                <Umbrella className="w-3 h-3" />
                <span>{day.precipProb}%</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Camping Weather Comment */}
      <div className="bg-amber-400/10 border border-amber-400/30 rounded-2xl p-3.5 flex items-start gap-3">
        <div className="text-lg">🚐</div>
        <div>
          <div className="text-xs font-black text-amber-300 uppercase tracking-wider">{t.weather.campingCommentTitle}</div>
          <p className="text-xs font-medium text-amber-100 mt-0.5">
            {comment}
          </p>
        </div>
      </div>

    </div>
  );
};
