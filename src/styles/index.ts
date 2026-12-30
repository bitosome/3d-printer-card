import {
  chartStyles,
  componentStyles,
  controlStyles,
  dialogStyles,
  familyStyles,
  glowStyles,
  headerStyles,
  metricStyles,
  mediaControlStyles,
  mediaFullscreenStyles,
  navigationStyles,
  telemetryStyles,
} from "@bitosome/ha-card-ui";
import { baseSheet } from "./base";
import { cameraSheet } from "./camera";
import { controlSheet } from "./control";
import { dialogSheet } from "./dialog";
import { filamentSheet } from "./filament";
import { historySheet } from "./history";
import { overviewSheet } from "./overview";

/** The library's sheets first, so the card's own rules win over them. */
export const cardStyles = [
  familyStyles,
  headerStyles,
  metricStyles,
  navigationStyles,
  telemetryStyles,
  dialogStyles,
  mediaFullscreenStyles,
  glowStyles,
  componentStyles,
  controlStyles,
  chartStyles,
  mediaControlStyles,
  baseSheet,
  dialogSheet,
  overviewSheet,
  cameraSheet,
  historySheet,
  filamentSheet,
  controlSheet,
];
