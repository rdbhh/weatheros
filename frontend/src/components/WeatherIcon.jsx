import {
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudMoonIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudSunIcon,
  MoonIcon,
  SunIcon,
} from "@phosphor-icons/react";

import { kind } from "../sky";

const ICONS = {
  clear: [SunIcon, MoonIcon],
  partly: [CloudSunIcon, CloudMoonIcon],
  cloudy: [CloudIcon, CloudIcon],
  fog: [CloudFogIcon, CloudFogIcon],
  rain: [CloudRainIcon, CloudRainIcon],
  snow: [CloudSnowIcon, CloudSnowIcon],
  storm: [CloudLightningIcon, CloudLightningIcon],
};

export default function WeatherIcon({ code, isDay = true, ...props }) {
  const Icon = ICONS[kind(code)][isDay ? 0 : 1];
  return <Icon weight="duotone" aria-hidden="true" {...props} />;
}

