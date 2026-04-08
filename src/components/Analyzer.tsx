import React, { useState } from 'react';
import { parseLog, AnalysisResult } from '../utils/parser';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const RefArea = ReferenceArea as any;

const Analyzer = () => {
  const [csvInput, setCsvInput] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    const analysis = parseLog(csvInput);
    setResult(analysis);
  };

  const handlePasteExample = () => {
    const example = `"Time","Event",""
"00:01.020","Kwazaar Flame Shock Gruul the Dragonkiller 541",""
"00:03.041","Kwazaar Melee Gruul the Dragonkiller *491*",""
"00:03.068","Kwazaar Windfury Attack Gruul the Dragonkiller *991*",""
"00:03.068","Kwazaar Windfury Attack Gruul the Dragonkiller *977*",""
"00:03.260","Kwazaar Melee Gruul the Dragonkiller 388 Glancing",""
"00:03.305","Kwazaar Stormstrike Gruul the Dragonkiller 527",""
"00:03.305","Kwazaar Stormstrike Gruul the Dragonkiller 272",""
"00:04.019","Kwazaar Flame Shock Gruul the Dragonkiller Tick  189",""
"00:04.954","Kwazaar Melee Gruul the Dragonkiller *581*",""
"00:05.143","Kwazaar Melee Gruul the Dragonkiller Miss",""
"00:06.773","Kwazaar Melee Gruul the Dragonkiller 204 Glancing",""
"00:06.803","Kwazaar Windfury Attack Gruul the Dragonkiller 566",""
"00:06.804","Kwazaar Windfury Attack Gruul the Dragonkiller *1250*",""
"00:06.925","Kwazaar Melee Gruul the Dragonkiller *1241*",""
"00:07.022","Kwazaar Flame Shock Gruul the Dragonkiller Tick  189",""
"00:08.213","Kwazaar Earth Shock Gruul the Dragonkiller 1104",""
"00:08.245","Kwazaar Melee Gruul the Dragonkiller *692*",""
"00:08.388","Kwazaar Melee Gruul the Dragonkiller 533 Glancing",""
"00:09.720","Kwazaar Melee Gruul the Dragonkiller *711*",""
"00:09.861","Kwazaar Melee Gruul the Dragonkiller *1571*",""
"00:09.877","Kwazaar Windfury Attack Gruul the Dragonkiller Dodge",""
"00:09.888","Kwazaar Windfury Attack Gruul the Dragonkiller *2351*",""
"00:10.032","Kwazaar Flame Shock Gruul the Dragonkiller Tick  189",""
"00:11.330","Kwazaar Melee Gruul the Dragonkiller 626 Glancing",""
"00:11.459","Kwazaar Melee Gruul the Dragonkiller 362",""
"00:12.801","Kwazaar Melee Gruul the Dragonkiller *1632*",""
"00:12.933","Kwazaar Melee Gruul the Dragonkiller *804*",""
"00:12.964","Kwazaar Windfury Attack Gruul the Dragonkiller *1404*",""
"00:12.964","Kwazaar Windfury Attack Gruul the Dragonkiller 696",""
"00:13.026","Kwazaar Flame Shock Gruul the Dragonkiller Tick  95 (R: 90)",""
"00:14.259","Kwazaar Melee Gruul the Dragonkiller 771",""
"00:14.412","Kwazaar Melee Gruul the Dragonkiller *846*",""
"00:15.225","Kwazaar Stormstrike Gruul the Dragonkiller 743",""
"00:15.225","Kwazaar Stormstrike Gruul the Dragonkiller 350",""
"00:15.738","Kwazaar Melee Gruul the Dragonkiller 543 Glancing",""
"00:15.868","Kwazaar Melee Gruul the Dragonkiller 301 (B: 54)",""
"00:16.066","Searing Totem VII 1 (Kwazaar) Attack Gruul the Dragonkiller *275* (R: 56)",""
"00:16.746","Kwazaar Earth Shock Gruul the Dragonkiller 1134",""
"00:17.207","Kwazaar Melee Gruul the Dragonkiller *1503*",""
"00:17.324","Kwazaar Melee Gruul the Dragonkiller 310 Glancing",""
"00:18.644","Searing Totem VII 1 (Kwazaar) Attack Gruul the Dragonkiller 237",""
"00:18.662","Kwazaar Melee Gruul the Dragonkiller *1578*",""
"00:18.789","Kwazaar Melee Gruul the Dragonkiller *789*",""
"00:18.813","Kwazaar Windfury Attack Gruul the Dragonkiller 679",""
"00:18.814","Kwazaar Windfury Attack Gruul the Dragonkiller 677",""
"00:20.132","Kwazaar Melee Gruul the Dragonkiller 835",""
"00:20.266","Kwazaar Melee Gruul the Dragonkiller *859*",""
"00:21.063","Searing Totem VII 1 (Kwazaar) Attack Gruul the Dragonkiller 242",""
"00:21.604","Kwazaar Melee Gruul the Dragonkiller 623 Glancing",""
"00:21.737","Kwazaar Melee Gruul the Dragonkiller 413",""
"00:23.067","Kwazaar Melee Gruul the Dragonkiller *1535*",""
"00:23.193","Kwazaar Melee Gruul the Dragonkiller 289 Glancing",""
"00:23.420","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller *271*",""
"00:23.502","Kwazaar Flame Shock Gruul the Dragonkiller Resist",""
"00:24.545","Kwazaar Melee Gruul the Dragonkiller *1533*",""
"00:24.674","Kwazaar Melee Gruul the Dragonkiller 281 Glancing",""
"00:25.244","Kwazaar Stormstrike Gruul the Dragonkiller 794",""
"00:25.244","Kwazaar Stormstrike Gruul the Dragonkiller *769*",""
"00:25.260","Kwazaar Windfury Attack Gruul the Dragonkiller *2610*",""
"00:25.260","Kwazaar Windfury Attack Gruul the Dragonkiller 1261",""
"00:25.402","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"00:25.898","Kwazaar Melee Gruul the Dragonkiller 694 Glancing",""
"00:26.005","Kwazaar Melee Gruul the Dragonkiller 296 Glancing",""
"00:27.038","Kwazaar Melee Gruul the Dragonkiller 734",""
"00:27.124","Kwazaar Melee Gruul the Dragonkiller 340",""
"00:27.401","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"00:28.113","Kwazaar Melee Gruul the Dragonkiller *1348*",""
"00:28.185","Kwazaar Melee Gruul the Dragonkiller 307 Glancing",""
"00:29.185","Kwazaar Melee Gruul the Dragonkiller 535 Glancing",""
"00:29.250","Kwazaar Melee Gruul the Dragonkiller *731*",""
"00:29.398","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"00:29.514","Kwazaar Frost Shock Gruul the Dragonkiller 1075",""
"00:30.243","Kwazaar Melee Gruul the Dragonkiller 618 Glancing",""
"00:30.322","Kwazaar Melee Gruul the Dragonkiller 358",""
"00:31.311","Kwazaar Melee Gruul the Dragonkiller *1382*",""
"00:31.379","Kwazaar Melee Gruul the Dragonkiller 294 Glancing",""
"00:31.411","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller *256*",""
"00:32.380","Kwazaar Melee Gruul the Dragonkiller 689",""
"00:32.395","Kwazaar Windfury Attack Gruul the Dragonkiller 1142",""
"00:32.395","Kwazaar Windfury Attack Gruul the Dragonkiller 1063",""
"00:32.452","Kwazaar Melee Gruul the Dragonkiller *709*",""
"00:33.403","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller 165",""
"00:33.458","Kwazaar Melee Gruul the Dragonkiller *1497*",""
"00:33.528","Kwazaar Melee Gruul the Dragonkiller 348",""
"00:34.512","Kwazaar Melee Gruul the Dragonkiller *1383*",""
"00:34.581","Kwazaar Melee Gruul the Dragonkiller Miss",""
"00:35.243","Kwazaar Stormstrike Gruul the Dragonkiller 698",""
"00:35.243","Kwazaar Stormstrike Gruul the Dragonkiller 376",""
"00:35.413","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller 165",""
"00:35.564","Kwazaar Melee Gruul the Dragonkiller 723",""
"00:35.649","Kwazaar Melee Gruul the Dragonkiller 380",""
"00:35.673","Kwazaar Windfury Attack Gruul the Dragonkiller 657",""
"00:35.673","Kwazaar Windfury Attack Gruul the Dragonkiller 627",""
"00:36.635","Kwazaar Melee Gruul the Dragonkiller 466 Glancing",""
"00:36.718","Kwazaar Melee Gruul the Dragonkiller 292 Glancing",""
"00:36.756","Kwazaar Flame Shock Gruul the Dragonkiller 301 (R: 286)",""
"00:37.404","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"00:37.832","Kwazaar Melee Gruul the Dragonkiller *1556*",""
"00:37.927","Kwazaar Melee Gruul the Dragonkiller *772*",""
"00:39.052","Kwazaar Melee Gruul the Dragonkiller 794",""
"00:39.122","Kwazaar Melee Gruul the Dragonkiller 376",""
"00:39.149","Kwazaar Windfury Attack Gruul the Dragonkiller 680",""
"00:39.149","Kwazaar Windfury Attack Gruul the Dragonkiller *1323*",""
"00:39.396","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller 169",""
"00:39.759","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"00:40.256","Kwazaar Melee Gruul the Dragonkiller *1155*",""
"00:40.344","Kwazaar Melee Gruul the Dragonkiller 290",""
"00:41.402","Magma Totem V 1 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"00:41.713","Kwazaar Melee Gruul the Dragonkiller Miss",""
"00:41.835","Kwazaar Melee Gruul the Dragonkiller 207 Glancing",""
"00:42.757","Kwazaar Frost Shock Gruul the Dragonkiller Resist",""
"00:42.773","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"00:43.251","Kwazaar Melee Gruul the Dragonkiller *1451*",""
"00:43.265","Kwazaar Windfury Attack Gruul the Dragonkiller 1078",""
"00:43.265","Kwazaar Windfury Attack Gruul the Dragonkiller 1066",""
"00:43.359","Kwazaar Melee Gruul the Dragonkiller 343",""
"00:45.751","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"00:48.761","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"00:56.134","Kwazaar Flame Shock Gruul the Dragonkiller 557",""
"00:58.886","Kwazaar Melee Gruul the Dragonkiller 623",""
"00:59.033","Kwazaar Melee Gruul the Dragonkiller 243 Glancing",""
"00:59.060","Kwazaar Windfury Attack Gruul the Dragonkiller *1207*",""
"00:59.060","Kwazaar Windfury Attack Gruul the Dragonkiller *1195*",""
"00:59.151","Kwazaar Flame Shock Gruul the Dragonkiller Tick  186",""
"01:00.662","Kwazaar Stormstrike Gruul the Dragonkiller 701",""
"01:00.662","Kwazaar Stormstrike Gruul the Dragonkiller *698*",""
"01:00.923","Kwazaar Melee Gruul the Dragonkiller *1290*",""
"01:01.045","Kwazaar Melee Gruul the Dragonkiller 319",""
"01:02.142","Kwazaar Flame Shock Gruul the Dragonkiller Tick  185",""
"01:02.935","Kwazaar Melee Gruul the Dragonkiller 501 Glancing",""
"01:03.048","Kwazaar Melee Gruul the Dragonkiller 336",""
"01:03.061","Kwazaar Windfury Attack Gruul the Dragonkiller Dodge",""
"01:03.078","Kwazaar Windfury Attack Gruul the Dragonkiller 602",""
"01:03.677","Kwazaar Frost Shock Gruul the Dragonkiller *1653*",""
"01:04.943","Kwazaar Melee Gruul the Dragonkiller 562 Glancing",""
"01:05.051","Kwazaar Melee Gruul the Dragonkiller *711*",""
"01:05.152","Kwazaar Flame Shock Gruul the Dragonkiller Tick  186",""
"01:06.946","Kwazaar Melee Gruul the Dragonkiller 716",""
"01:06.974","Kwazaar Windfury Attack Gruul the Dragonkiller 1151",""
"01:06.974","Kwazaar Windfury Attack Gruul the Dragonkiller *2130*",""
"01:07.057","Kwazaar Melee Gruul the Dragonkiller 334",""
"01:07.680","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 221",""
"01:08.143","Kwazaar Flame Shock Gruul the Dragonkiller Tick  186",""
"01:08.938","Kwazaar Melee Gruul the Dragonkiller 654",""
"01:09.057","Kwazaar Melee Gruul the Dragonkiller 315",""
"01:10.083","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 167 (R: 53)",""
"01:10.949","Kwazaar Melee Gruul the Dragonkiller 639",""
"01:11.060","Kwazaar Melee Gruul the Dragonkiller 347",""
"01:12.517","Kwazaar Flame Shock Gruul the Dragonkiller 451 (R: 143)",""
"01:12.958","Kwazaar Melee Gruul the Dragonkiller 564",""
"01:13.104","Kwazaar Melee Gruul the Dragonkiller 208 Glancing",""
"01:13.315","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 213",""
"01:14.014","Kwazaar Stormstrike Gruul the Dragonkiller 637",""
"01:14.014","Kwazaar Stormstrike Gruul the Dragonkiller 344",""
"01:14.050","Kwazaar Windfury Attack Gruul the Dragonkiller 630",""
"01:14.050","Kwazaar Windfury Attack Gruul the Dragonkiller 566",""
"01:15.512","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:15.567","Kwazaar Melee Gruul the Dragonkiller *1441*",""
"01:15.684","Kwazaar Melee Gruul the Dragonkiller 372",""
"01:16.555","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 221",""
"01:17.576","Kwazaar Melee Gruul the Dragonkiller 531 Glancing",""
"01:17.685","Kwazaar Melee Gruul the Dragonkiller *729*",""
"01:18.520","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"01:18.521","Kwazaar Frost Shock Gruul the Dragonkiller 1064",""
"01:19.573","Kwazaar Melee Gruul the Dragonkiller 682",""
"01:19.681","Kwazaar Melee Gruul the Dragonkiller Dodge",""
"01:20.582","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 216",""
"01:21.521","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:21.570","Kwazaar Melee Gruul the Dragonkiller 517 Glancing",""
"01:21.681","Kwazaar Melee Gruul the Dragonkiller *725*",""
"01:21.709","Kwazaar Windfury Attack Gruul the Dragonkiller *1376*",""
"01:21.709","Kwazaar Windfury Attack Gruul the Dragonkiller *1301*",""
"01:23.588","Kwazaar Melee Gruul the Dragonkiller *1389*",""
"01:23.682","Kwazaar Melee Gruul the Dragonkiller 360",""
"01:23.827","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 223",""
"01:24.017","Kwazaar Stormstrike Gruul the Dragonkiller 653",""
"01:24.017","Kwazaar Stormstrike Gruul the Dragonkiller 361",""
"01:24.514","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:25.525","Kwazaar Flame Shock Gruul the Dragonkiller 601",""
"01:25.587","Kwazaar Melee Gruul the Dragonkiller 634",""
"01:25.690","Kwazaar Melee Gruul the Dragonkiller 279 Glancing",""
"01:27.591","Kwazaar Melee Gruul the Dragonkiller *1508*",""
"01:27.637","Kwazaar Windfury Attack Gruul the Dragonkiller 1180",""
"01:27.637","Kwazaar Windfury Attack Gruul the Dragonkiller 1141",""
"01:27.694","Kwazaar Melee Gruul the Dragonkiller *731*",""
"01:27.879","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 166 (R: 52)",""
"01:28.531","Kwazaar Flame Shock Gruul the Dragonkiller Tick  103 (R: 97)",""
"01:29.553","Kwazaar Melee Gruul the Dragonkiller *1442*",""
"01:29.660","Kwazaar Melee Gruul the Dragonkiller *722*",""
"01:31.098","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 215",""
"01:31.521","Kwazaar Melee Gruul the Dragonkiller 622 Glancing",""
"01:31.521","Kwazaar Frost Shock Gruul the Dragonkiller 1058",""
"01:31.521","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:31.630","Kwazaar Melee Gruul the Dragonkiller 221 Glancing",""
"01:33.493","Kwazaar Melee Gruul the Dragonkiller 626",""
"01:33.513","Kwazaar Windfury Attack Gruul the Dragonkiller 1152",""
"01:33.513","Kwazaar Windfury Attack Gruul the Dragonkiller *2299*",""
"01:33.540","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 112 (R: 106)",""
"01:33.594","Kwazaar Melee Gruul the Dragonkiller 278 Glancing",""
"01:34.524","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:34.524","Kwazaar Stormstrike Gruul the Dragonkiller 714",""
"01:34.524","Kwazaar Stormstrike Gruul the Dragonkiller *711*",""
"01:35.475","Kwazaar Melee Gruul the Dragonkiller 572 Glancing",""
"01:35.554","Kwazaar Melee Gruul the Dragonkiller *702*",""
"01:35.947","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 166 (R: 53)",""
"01:37.435","Kwazaar Melee Gruul the Dragonkiller *1536*",""
"01:37.521","Kwazaar Melee Gruul the Dragonkiller 343",""
"01:37.534","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:37.534","Kwazaar Flame Shock Gruul the Dragonkiller 601",""
"01:39.178","Searing Totem VII 2 (Kwazaar) Attack Gruul the Dragonkiller 216",""
"01:39.399","Kwazaar Melee Gruul the Dragonkiller *1545*",""
"01:39.485","Kwazaar Melee Gruul the Dragonkiller 270 Glancing",""
"01:40.541","Kwazaar Flame Shock Gruul the Dragonkiller Tick  103 (R: 97)",""
"01:41.038","Magma Totem V 2 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"01:41.368","Kwazaar Melee Gruul the Dragonkiller 652",""
"01:41.438","Kwazaar Melee Gruul the Dragonkiller 341",""
"01:43.046","Magma Totem V 2 (Kwazaar) Magma Totem Gruul the Dragonkiller 165",""
"01:43.331","Kwazaar Melee Gruul the Dragonkiller 679",""
"01:43.373","Kwazaar Windfury Attack Gruul the Dragonkiller *2233*",""
"01:43.373","Kwazaar Windfury Attack Gruul the Dragonkiller *2204*",""
"01:43.439","Kwazaar Melee Gruul the Dragonkiller *754*",""
"01:43.545","Kwazaar Frost Shock Gruul the Dragonkiller 1063",""
"01:43.546","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:45.039","Kwazaar Stormstrike Gruul the Dragonkiller 756",""
"01:45.039","Kwazaar Stormstrike Gruul the Dragonkiller *759*",""
"01:45.061","Magma Totem V 2 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"01:45.351","Kwazaar Melee Gruul the Dragonkiller 574 Glancing",""
"01:45.419","Kwazaar Melee Gruul the Dragonkiller Dodge",""
"01:46.526","Kwazaar Flame Shock Gruul the Dragonkiller Tick  103 (R: 97)",""
"01:47.043","Magma Totem V 2 (Kwazaar) Magma Totem Gruul the Dragonkiller 165",""
"01:47.312","Kwazaar Melee Gruul the Dragonkiller 557 Glancing",""
"01:47.321","Kwazaar Windfury Attack Gruul the Dragonkiller Dodge",""
"01:47.330","Kwazaar Windfury Attack Gruul the Dragonkiller 1201",""
"01:47.381","Kwazaar Melee Gruul the Dragonkiller 361",""
"01:49.050","Magma Totem V 2 (Kwazaar) Magma Totem Gruul the Dragonkiller 42 (R: 118)",""
"01:49.283","Kwazaar Melee Gruul the Dragonkiller 714",""
"01:49.368","Kwazaar Melee Gruul the Dragonkiller 337",""
"01:49.538","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"01:50.621","Kwazaar Flame Shock Gruul the Dragonkiller 601",""
"01:51.613","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"01:51.841","Kwazaar Melee Gruul the Dragonkiller 720",""
"01:51.862","Kwazaar Windfury Attack Gruul the Dragonkiller *2457*",""
"01:51.862","Kwazaar Windfury Attack Gruul the Dragonkiller 1184",""
"01:51.910","Kwazaar Melee Gruul the Dragonkiller *758*",""
"01:53.623","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""
"01:53.623","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"01:53.807","Kwazaar Melee Gruul the Dragonkiller 591 Glancing",""
"01:53.880","Kwazaar Melee Gruul the Dragonkiller 299 Glancing",""
"01:55.618","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 83 (R: 79)",""
"01:55.631","Kwazaar Stormstrike Gruul the Dragonkiller 690",""
"01:55.631","Kwazaar Stormstrike Gruul the Dragonkiller *765*",""
"01:55.651","Kwazaar Windfury Attack Gruul the Dragonkiller 1080",""
"01:55.652","Kwazaar Windfury Attack Gruul the Dragonkiller *2473*",""
"01:55.784","Kwazaar Melee Gruul the Dragonkiller *1542*",""
"01:55.841","Kwazaar Melee Gruul the Dragonkiller *700*",""
"01:56.625","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"01:57.133","Kwazaar Frost Shock Gruul the Dragonkiller 1081",""
"01:57.601","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"01:57.764","Kwazaar Melee Gruul the Dragonkiller *1573*",""
"01:57.809","Kwazaar Melee Gruul the Dragonkiller *732*",""
"01:59.606","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"01:59.615","Kwazaar Flame Shock Gruul the Dragonkiller Tick  205",""
"01:59.707","Kwazaar Melee Gruul the Dragonkiller *1356*",""
"01:59.782","Kwazaar Melee Gruul the Dragonkiller 252 Glancing",""
"02:01.604","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller *256*",""
"02:01.663","Kwazaar Melee Gruul the Dragonkiller 766",""
"02:01.729","Kwazaar Melee Gruul the Dragonkiller 341",""
"02:01.760","Kwazaar Windfury Attack Gruul the Dragonkiller 648",""
"02:01.760","Kwazaar Windfury Attack Gruul the Dragonkiller *1339*",""
"02:02.616","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"02:03.608","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"02:03.645","Kwazaar Melee Gruul the Dragonkiller *1406*",""
"02:03.706","Kwazaar Melee Gruul the Dragonkiller *729*",""
"02:05.109","Kwazaar Flame Shock Gruul the Dragonkiller 601",""
"02:05.610","Kwazaar Melee Gruul the Dragonkiller 579 Glancing",""
"02:05.611","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller 166",""
"02:05.678","Kwazaar Melee Gruul the Dragonkiller *694*",""
"02:06.618","Kwazaar Stormstrike Gruul the Dragonkiller 706",""
"02:06.618","Kwazaar Stormstrike Gruul the Dragonkiller *676*",""
"02:06.645","Kwazaar Windfury Attack Gruul the Dragonkiller *2282*",""
"02:06.645","Kwazaar Windfury Attack Gruul the Dragonkiller *2257*",""
"02:07.562","Kwazaar Melee Gruul the Dragonkiller 694",""
"02:07.614","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller *256*",""
"02:07.646","Kwazaar Melee Gruul the Dragonkiller 200 Glancing",""
"02:08.110","Kwazaar Flame Shock Gruul the Dragonkiller Tick  204",""
"02:09.619","Magma Totem V 3 (Kwazaar) Magma Totem Gruul the Dragonkiller Resist",""`;
    setCsvInput(example);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCsvInput(text);
      const analysis = parseLog(text);
      setResult(analysis);
    };
    reader.readAsText(file);
  };

  const stormstrikeData = result ? result.entries
    .filter(e => e.event.includes('Stormstrike'))
    .map(e => ({...e, y: 1.5}))
    .sort((a, b) => (a.isOnICD === b.isOnICD ? 0 : a.isOnICD ? -1 : 1)) : [];

  const meleeData = result ? result.entries
    .filter(e => e.event.includes('Melee'))
    .map(e => ({...e, y: 1}))
    .sort((a, b) => (a.isOnICD === b.isOnICD ? 0 : a.isOnICD ? -1 : 1)) : [];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="space-y-4 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Windfury Efficiency Analyzer</h1>
      </div>

      {result ? (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-sm text-gray-500 mb-1">Total Fight Time</div>
              <div className="text-2xl font-bold text-gray-900">
                {result.totalTime.toFixed(2)}s
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-sm text-gray-500 mb-1">Windfury Procs</div>
              <div className="text-2xl font-bold text-gray-900">
                {result.windfuryProcs}
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-sm text-gray-500 mb-1">ICD Uptime</div>
              <div className="text-2xl font-bold text-gray-900">
                {result.icdTime.toFixed(2)}s
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-sm text-gray-500 mb-1">Efficiency</div>
              <div className={cn(
                "text-2xl font-bold",
                result.efficiency > 0.3 ? "text-green-600" : "text-yellow-600"
              )}>
                {(result.efficiency * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-[500px]">
            <h3 className="text-lg font-medium text-gray-900 mb-4 text-center">Timeline Analysis</h3>
            <ResponsiveContainer width="100%" height="90%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} />
                 <XAxis 
                   type="number" 
                   dataKey="time" 
                   name="Time" 
                   unit="s" 
                   domain={[0, 'auto']} 
                 />
                 <YAxis 
                    type="number" 
                    dataKey="y" 
                    name="Event" 
                    domain={[0, 2.5]} 
                    ticks={[0.5, 1, 1.5, 2]}
                    tickFormatter={(value) => {
                      if (value === 0.5) return "Other";
                      if (value === 1) return "Melee";
                      if (value === 1.5) return "SS";
                      if (value === 2) return "WF";
                      return "";
                    }}
                    width={60}
                    tick={{ fontSize: 12 }}
                 />
                 <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    content={({ payload }) => {
                        if (payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                                <div className="bg-white p-2 border border-gray-200 shadow-lg rounded text-xs z-50">
                                    <p className="font-bold">{data.originalTime}</p>
                                    <p>{data.event}</p>
                                    <p className="text-gray-500 mt-1">
                                      {data.proccedWF ? 'Procced WF' : (data.isOnICD ? 'On ICD' : 'No Proc')}
                                    </p>
                                </div>
                            );
                        }
                        return null;
                    }}
                 />
                 <Legend verticalAlign="top" height={36}/>
                 
                 {/* Render ICD Intervals as ReferenceAreas */}
                 {result.icdIntervals.map((interval, index) => (
                    <RefArea
                        key={index}
                        x1={interval.start}
                        x2={interval.end}
                        y1={0}
                        y2={2.5}
                        fill="#818cf8"
                        fillOpacity={0.2}
                        ifOverflow="extendDomain"
                    />
                 ))}

                 {/* Render SS Cooldown Intervals */}
                 {Array.from(new Set(stormstrikeData.map(e => e.time))).map((time: number, index) => (
                    <RefArea
                        key={`ss-cd-${index}`}
                        x1={time}
                        x2={time + 10}
                        y1={1.45}
                        y2={1.55}
                        fill="#f97316"
                        fillOpacity={0.4}
                        ifOverflow="extendDomain"
                    />
                 ))}

                 <Scatter 
                    name="Windfury Proc" 
                    data={result.entries.filter(e => result.icdIntervals.some(i => Math.abs(i.start - e.time) < 0.01)).map(e => ({...e, y: 2}))} 
                    fill="#4f46e5" 
                    shape="star"
                    dataKey="y"
                 />

                 <Scatter 
                    name="Stormstrike" 
                    data={stormstrikeData}
                    shape="circle"
                    dataKey="y"
                 >
                    {stormstrikeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.proccedWF ? '#22c55e' : (entry.isOnICD ? '#ef4444' : '#3b82f6')} />
                    ))}
                 </Scatter>

                 <Scatter 
                    name="Melee" 
                    data={meleeData}
                    shape="circle"
                    dataKey="y"
                 >
                    {meleeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.proccedWF ? '#22c55e' : (entry.isOnICD ? '#9ca3af' : '#3b82f6')} />
                    ))}
                 </Scatter>
                 
                 <Scatter 
                    name="Other Events" 
                    data={result.entries.filter(e => !e.event.includes('Windfury Attack') && !e.event.includes('Stormstrike') && !e.event.includes('Melee')).map(e => ({...e, y: 0.5}))} 
                    fill="#9ca3af" 
                    shape="circle"
                    dataKey="y"
                 />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
         <div className="h-[200px] flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
            Upload a file or paste data to see analysis
         </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
        
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-600">
          <h4 className="font-medium text-gray-900 mb-2">Color Legend</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Windfury Proc (Triggered)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>No Proc (Off Cooldown)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span>Stormstrike (On Cooldown)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <span>Melee (On Cooldown)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div className="w-full md:w-auto">
            <input
              type="file"
              accept=".csv"
              id="csv-upload"
              onChange={handleFileUpload}
              className="hidden"
            />
            <label
              htmlFor="csv-upload"
              className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Upload CSV File
            </label>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
             <button
              onClick={handlePasteExample}
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium px-4 py-2"
            >
              Load Example Data
            </button>
            <button
              onClick={handleAnalyze}
              className="bg-indigo-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Analyze Text Input
            </button>
          </div>
        </div>
        
        <div className="relative">
            <textarea
                className="w-full h-[150px] p-4 border border-gray-300 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder={`"Time","Event",""\n"00:01.020","Kwazaar Flame Shock..."`}
                value={csvInput}
                onChange={(e) => setCsvInput(e.target.value)}
            />
            <div className="absolute bottom-2 right-2 text-xs text-gray-400 pointer-events-none">
                Paste CSV content here if not uploading
            </div>
        </div>
      </div>
    </div>
  );
};

export default Analyzer;
