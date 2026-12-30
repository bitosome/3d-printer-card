import {
  chartStyles,
  componentStyles,
  controlStyles,
  dialogStyles,
  familyStyles,
  fieldStyles,
  glowStyles,
  headerStyles,
  metricStyles,
  mediaControlStyles,
  mediaFullscreenStyles,
  navigationStyles,
  tileStyles,
} from "@bitosome/ha-card-ui";
import { baseSheet } from "./base";
import { cameraSheet } from "./camera";
import { controlSheet } from "./control";
import { dialogSheet } from "./dialog";
import { filamentSheet } from "./filament";
import { historySheet } from "./history";
import { overviewSheet } from "./overview";
import { printsSheet } from "./prints";

/** The library's sheets first, so the card's own rules win over them. */
export const cardStyles = [
  familyStyles,
  headerStyles,
  metricStyles,
  navigationStyles,
  dialogStyles,
  mediaFullscreenStyles,
  glowStyles,
  componentStyles,
  controlStyles,
  fieldStyles,
  tileStyles,
  chartStyles,
  mediaControlStyles,
  baseSheet,
  dialogSheet,
  overviewSheet,
  cameraSheet,
  historySheet,
  filamentSheet,
  controlSheet,
  printsSheet,
];
