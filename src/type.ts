import type { Language } from "./i18next.ts";

export type Weather = {
	/**
	 * See Open Weather API documentation for details
	 * https://open-meteo.com/en/docs
	 */
	temperature_2m?: number;
	apparent_temperature?: number;
	weathercode?: number;
	wind_speed_10m?: number;
	wind_direction_10m?: number;
	wind_gusts_10m?: number;
	precipitation?: number;
	rain?: number;
	showers?: number;
	snowfall?: number;
	relative_humidity_2m?: number;
	cloud_cover?: number;
	visibility?: number;
};

export interface WeatherCodeEmoji {
	/**
	 * Clear sky
	 */
	0: string;
	/**
	 * Mainly clear
	 */
	1: string;
	/**
	 * Partly cloudy
	 */
	2: string;
	/**
	 * Overcast
	 */
	3: string;
	/**
	 * Fog
	 */
	45: string;
	/**
	 * Depositing rime fog
	 */
	48: string;
	/**
	 * Drizzle: Light
	 */
	51: string;
	/**
	 * Drizzle: Moderate
	 */
	53: string;
	/**
	 * Drizzle: Dense intensity
	 */
	55: string;
	/**
	 * Freezing Drizzle: Light
	 */
	56: string;
	/**
	 * Freezing Drizzle: Dense intensity
	 */
	57: string;
	/**
	 * Rain: Slight
	 */
	61: string;
	/**
	 * Rain: Moderate
	 */
	63: string;
	/**
	 * Rain: Heavy intensity
	 */
	65: string;
	/**
	 * Freezing Rain: Light
	 */
	66: string;
	/**
	 * Freezing Rain: Heavy intensity
	 */
	67: string;
	/**
	 * Snow fall: Slight
	 */
	71: string;
	/**
	 * Snow fall: Moderate
	 */
	73: string;
	/**
	 * Snow fall: Heavy intensity
	 */
	75: string;
	/**
	 * Snow grains
	 */
	77: string;
	/**
	 * Rain showers: Slight
	 */
	80: string;
	/**
	 * Rain showers
	 */
	81: string;
	/**
	 * Rain showers: Violent
	 */
	82: string;
	/**
	 * Snow showers slight
	 */
	85: string;
	/**
	 * Snow showers heavy
	 */
	86: string;
	/**
	 * Thunderstorm: Slight or moderate
	 */
	95: string;
	/**
	 * Thunderstorm with slight hail
	 */
	96: string;
	/**
	 * Thunderstorm with heavy hail
	 */
	99: string;
}

export const WEATHER_CODE_EMOJI: WeatherCodeEmoji = {
	0: "☀️", // Clear sky
	1: "🌤️", // Mainly clear
	2: "⛅", // Partly cloudy
	3: "☁️", // Overcast
	45: "🌫️", // Fog
	48: "🌫️", // Depositing rime fog
	51: "🌦️", // Drizzle: Light
	53: "🌦️", // Drizzle: Moderate
	55: "🌧️", // Drizzle: Dense intensity
	56: "🌧️", // Freezing Drizzle: Light
	57: "🌧️", // Freezing Drizzle: Dense intensity
	61: "🌧️", // Rain: Slight
	63: "🌧️", // Rain: Moderate
	65: "🌧️", // Rain: Heavy intensity
	66: "🌨️", // Freezing Rain: Light
	67: "🌨️", // Freezing Rain: Heavy intensity
	71: "🌨️", // Snow fall: Slight
	73: "🌨️", // Snow fall: Moderate
	75: "🌨️", // Snow fall: Heavy intensity
	77: "❄️", // Snow grains
	80: "🌧️", // Rain showers: Slight
	81: "🌧️", // Rain showers
	82: "🌧️", // Rain showers: Violent
	85: "🌨️", // Snow showers slight
	86: "🌨️", // Snow showers heavy
	95: "⛈️", // Thunderstorm: Slight or moderate
	96: "⛈️", // Thunderstorm with slight hail
	99: "⛈️", // Thunderstorm with heavy hail
};

export interface WeatherDescribeOptions {
	/**
	 * Langue for the weather description
	 */
	lang?: Language;
	/**
	 * Timezone for the weather data
	 * @default auto
	 */
	timezone?: string;
	/**
	 * Default city if no location is provided
	 */
	defaultCity?: string;
	/**
	 * Cache duration in milliseconds for weather data
	 * @default 0 (no caching)
	 */
	cacheTtlMs?: number;
	/**
	 * Replace defaut emoji by yours
	 */
	emoji?: Partial<WeatherCodeEmoji>;
}

export interface WeatherDescribeResult {
	/**
	 * Emoji representing the current weather condition
	 */
	emoji: string;
	/**
	 * Textual description of the current weather
	 */
	text: string;
	/**
	 * Current weather data
	 */
	current: Weather;
}

type APIOptions = {
	/**
	 * Language for the text description
	 */
	lang?: Language;
	/**
	 * Short description without detailed info
	 * @default false
	 * @example true => `15°C, light rain, wind 10 km/h NE`
	 */
	short?: boolean;
};

export type ByCoordsOptions = APIOptions & {
	/**
	 * City name for description context (e.g., "Paris" for coordinates in Paris)
	 */
	cityName?: string;
};
export type ByCityOptions = APIOptions & {
	/**
	 * Optional country code to refine city search (e.g., "US" for United States)
	 */
	countryCode?: string;
};
